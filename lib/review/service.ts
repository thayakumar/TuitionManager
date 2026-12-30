import type { InValue } from "@libsql/client";
import { queryAll, queryOne, withTransaction } from "../db";
import { getStudentSession, verifyAdminSession } from "../auth";
import {
  availableForms,
  curriculumFor,
  findChapter,
  findCheckpoint,
  itemIndex,
  parseForm,
} from "./curriculum";
import { loadEffectiveCurriculum } from "./bank";
import {
  computeUnlockMap,
  describeResponse,
  gradeItem,
  selectAttemptItems,
  starsForScore,
  toClientItem,
  type CheckpointProgressSummary,
} from "./engine";
import { englishItem } from "./english";
import { GAMES, PASS_PERCENT } from "./games";
import { gridLetters, isCrosswordItemId, itemMarks, roundMarks } from "./crossword";
import type {
  Checkpoint,
  ClientItem,
  Confidence,
  Curriculum,
  FormLevel,
  GradeResult,
  ItemKind,
  ItemResponse,
  RoundItem,
  Skill,
  GameId,
  ThemeId,
} from "./types";

export class ReviewError extends Error {
  status: number;
  code: string;
  constructor(status: number, message: string, code = "REVIEW_ERROR") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

type StudentRow = {
  id: number;
  name: string;
  grade_level: string | null;
  active: number;
};

type AttemptRow = {
  id: number;
  student_id: number;
  form_level: number;
  checkpoint_id: string;
  curriculum_version: string;
  attempt_number: number;
  status: "in_progress" | "completed" | "abandoned";
  item_ids_json: string;
  seed: number;
  score_pct: number | null;
  points_earned: number;
  points_max: number;
  passed: number;
  duration_ms: number;
  started_at: string;
  completed_at: string | null;
};

type ResponseRow = {
  id: number;
  attempt_id: number;
  student_id: number;
  form_level: number;
  checkpoint_id: string;
  item_id: string;
  position: number;
  skill: Skill;
  response_json: string;
  score: number;
  correct: number;
  confidence: Confidence | null;
  misconception: string | null;
  time_ms: number;
  answered_at: string;
};

/** Every question a round on this level can contain, crossword included. */
function roundItems(checkpoint: Checkpoint): RoundItem[] {
  return checkpoint.crossword ? [...checkpoint.items, checkpoint.crossword] : checkpoint.items;
}

/**
 * Rounds that count as a try. A round the student restarted counts as soon as
 * one question was answered: otherwise restarting after a few wrong answers
 * would hide them. A round the app itself retired (its questions were changed)
 * has its question list emptied and never counts.
 */
function countedRounds(rounds: readonly AttemptRow[]): AttemptRow[] {
  return rounds.filter(
    (a) =>
      a.status === "completed" ||
      (a.status === "abandoned" && Number(a.duration_ms) > 0 && a.item_ids_json !== "[]"),
  );
}

/** Score of a counted round. Unanswered questions of a restarted round earn nothing. */
function roundScore(a: AttemptRow): number {
  if (a.score_pct !== null) return Number(a.score_pct);
  return Math.floor((Number(a.points_earned) / Number(a.points_max)) * 100);
}

/** Tries and playing time up to and including the first pass, or null when not passed yet. */
function passJourney(rounds: readonly AttemptRow[]): { tries: number; timeMs: number } | null {
  const counted = countedRounds(rounds);
  const at = counted.findIndex((a) => a.status === "completed" && roundScore(a) >= PASS_PERCENT);
  if (at < 0) return null;
  return {
    tries: at + 1,
    timeMs: counted.slice(0, at + 1).reduce((sum, a) => sum + (Number(a.duration_ms) || 0), 0),
  };
}

function safeStudentId(value: unknown): number {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 1) {
    throw new ReviewError(400, "Invalid student ID", "INVALID_STUDENT");
  }
  return n;
}

async function requireStudentActor(expectedStudentId?: number): Promise<StudentRow> {
  const sessionStudentId = await getStudentSession();
  if (!sessionStudentId) {
    throw new ReviewError(401, "Please sign in as a student to play Review Quest.", "UNAUTHENTICATED");
  }
  if (expectedStudentId !== undefined && sessionStudentId !== expectedStudentId) {
    throw new ReviewError(403, "You can only access your own Review Quest.", "FORBIDDEN");
  }
  const student = await queryOne<StudentRow>(
    "SELECT id, name, grade_level, active FROM students WHERE id = ? AND active = 1",
    [sessionStudentId],
  );
  if (!student) {
    throw new ReviewError(403, "Student account is inactive or unavailable.", "INACTIVE_STUDENT");
  }
  return student;
}

async function requireAdminActor(): Promise<void> {
  if (!(await verifyAdminSession())) {
    throw new ReviewError(403, "Tutor access required.", "FORBIDDEN");
  }
}

export type StudentMapPayload = {
  student: { id: number; name: string; gradeLevel: string | null; form: FormLevel | null };
  status: "ready" | "unset_form" | "coming_soon";
  availableForms: FormLevel[];
  curriculum: null | {
    form: FormLevel;
    subject: string;
    version: string;
    passPercent: number;
    totalCheckpoints: number;
    passedCheckpoints: number;
    totalStars: number;
    maxStars: number;
    nextCheckpoint: { chapterId: string; checkpointId: string; code: string; title: string } | null;
    chapters: Array<{
      id: string;
      number: number;
      title: string;
      titleMs: string;
      theme: ThemeId;
      blurb: string;
      unlocked: boolean;
      completed: boolean;
      passedCount: number;
      totalCount: number;
      stars: number;
      maxStars: number;
      checkpoints: Array<
        CheckpointProgressSummary & {
          code: string;
          title: string;
          titleMs: string;
          boss: boolean;
          game: string;
          gameName: string;
          gameNameMs: string;
          gameTagline: string;
          gameIcon: string;
          draw: number;
        }
      >;
    }>;
  };
};

async function buildCurriculumProgress(
  studentId: number,
  curriculum: Curriculum,
): Promise<NonNullable<StudentMapPayload["curriculum"]>> {
  const [attempts, unlocks] = await Promise.all([
    queryAll<AttemptRow>(
      "SELECT * FROM review_attempts WHERE student_id = ? AND form_level = ? ORDER BY attempt_number ASC",
      [studentId, curriculum.form],
    ),
    queryAll<{ checkpoint_id: string }>(
      "SELECT checkpoint_id FROM review_unlocks WHERE student_id = ? AND form_level = ?",
      [studentId, curriculum.form],
    ),
  ]);

  const tutorSet = new Set(unlocks.map((u) => u.checkpoint_id));
  const byCp = new Map<string, AttemptRow[]>();
  for (const a of attempts) {
    const list = byCp.get(a.checkpoint_id) ?? [];
    list.push(a);
    byCp.set(a.checkpoint_id, list);
  }

  const passedIds = new Set<string>();
  for (const [cpId, list] of byCp.entries()) {
    if (list.some((a) => a.status === "completed" && (a.score_pct ?? 0) >= PASS_PERCENT)) {
      passedIds.add(cpId);
    }
  }

  const unlockMap = computeUnlockMap(curriculum, passedIds, tutorSet);

  let passedCheckpoints = 0;
  let totalCheckpoints = 0;
  let totalStars = 0;
  let maxStars = 0;
  let nextCheckpoint: NonNullable<StudentMapPayload["curriculum"]>["nextCheckpoint"] = null;

  const chapters = curriculum.chapters.map((ch) => {
    let chPassed = 0;
    let chStars = 0;
    const chMaxStars = ch.checkpoints.length * 3;
    const checkpoints = ch.checkpoints.map((cp) => {
      totalCheckpoints++;
      maxStars += 3;
      const list = byCp.get(cp.id) ?? [];
      const completed = list.filter((a) => a.status === "completed");
      const counted = countedRounds(list);
      const journey = passJourney(list);
      const inProg = list.find((a) => a.status === "in_progress") ?? null;
      const bestScore = completed.length
        ? Math.max(...completed.map((a) => a.score_pct ?? 0))
        : null;
      const firstScore = counted.length ? roundScore(counted[0]) : null;
      const lastScore = completed.length
        ? (completed[completed.length - 1].score_pct ?? 0)
        : null;
      const passed = bestScore !== null && bestScore >= PASS_PERCENT;
      const stars = starsForScore(bestScore);
      const unlocked = unlockMap.get(cp.id) ?? false;
      if (passed) {
        passedCheckpoints++;
        chPassed++;
      }
      chStars += stars;
      totalStars += stars;
      if (!nextCheckpoint && unlocked && !passed) {
        nextCheckpoint = {
          chapterId: ch.id,
          checkpointId: cp.id,
          code: cp.code,
          title: cp.title,
        };
      }
      const durations = completed.map((a) => a.duration_ms).filter((d) => d > 0);
      const bestDurationMs = durations.length ? Math.min(...durations) : null;
      const avgDurationMs = durations.length
        ? Math.round(durations.reduce((s, d) => s + d, 0) / durations.length)
        : null;
      const lastPlayedAt = completed.length
        ? completed[completed.length - 1].completed_at
        : inProg?.started_at ?? null;
      const g = GAMES[cp.game];
      return {
        checkpointId: cp.id,
        code: cp.code,
        title: cp.title,
        titleMs: cp.titleMs,
        boss: !!cp.boss,
        game: cp.game,
        gameName: g.name,
        gameNameMs: g.nameMs,
        gameTagline: g.tagline,
        gameIcon: g.icon,
        draw: cp.draw,
        attempts: counted.length,
        restarts: counted.length - completed.length,
        triesToPass: journey?.tries ?? null,
        timeToPassMs: journey?.timeMs ?? null,
        crosswordWords: cp.crossword?.words.length ?? 0,
        bestScore,
        firstScore,
        lastScore,
        passed,
        stars,
        unlocked,
        tutorUnlocked: tutorSet.has(cp.id),
        inProgressAttemptId: inProg?.id ?? null,
        bestDurationMs,
        avgDurationMs,
        lastPlayedAt,
      };
    });

    const chUnlocked = checkpoints.some((c) => c.unlocked);
    const chCompleted = checkpoints.length > 0 && chPassed === checkpoints.length;
    return {
      id: ch.id,
      number: ch.number,
      title: ch.title,
      titleMs: ch.titleMs,
      theme: ch.theme,
      blurb: ch.blurb,
      unlocked: chUnlocked,
      completed: chCompleted,
      passedCount: chPassed,
      totalCount: ch.checkpoints.length,
      stars: chStars,
      maxStars: chMaxStars,
      checkpoints,
    };
  });

  return {
    form: curriculum.form,
    subject: curriculum.subject,
    version: curriculum.version,
    passPercent: PASS_PERCENT,
    totalCheckpoints,
    passedCheckpoints,
    totalStars,
    maxStars,
    nextCheckpoint,
    chapters,
  };
}

/** Student's own Review Quest world map — strictly scoped to their current Form. */
export async function getStudentReviewMap(studentId: number): Promise<StudentMapPayload> {
  const sid = safeStudentId(studentId);
  const student = await requireStudentActor(sid);
  const form = parseForm(student.grade_level);
  const forms = availableForms();
  if (!form) {
    return {
      student: { id: student.id, name: student.name, gradeLevel: student.grade_level, form: null },
      status: "unset_form",
      availableForms: forms,
      curriculum: null,
    };
  }
  const curriculum = await loadEffectiveCurriculum(form);
  if (!curriculum) {
    return {
      student: { id: student.id, name: student.name, gradeLevel: student.grade_level, form },
      status: "coming_soon",
      availableForms: forms,
      curriculum: null,
    };
  }
  return {
    student: { id: student.id, name: student.name, gradeLevel: student.grade_level, form },
    status: "ready",
    availableForms: forms,
    curriculum: await buildCurriculumProgress(student.id, curriculum),
  };
}

export type ActiveSessionPayload = {
  attemptId: number;
  attemptNumber: number;
  status: "in_progress" | "completed";
  chapter: { id: string; number: number; title: string; titleMs: string; theme: ThemeId };
  checkpoint: {
    id: string;
    code: string;
    title: string;
    titleMs: string;
    boss: boolean;
    objective: string;
    passPercent: number;
    bestScore: number | null;
    previousAttempts: number;
  };
  game: {
    id: GameId;
    nameMs: string;
    /** The question kind that `howTo` describes. */
    mainKind: ItemKind;
    tagline: string;
    howTo: string;
    icon: string;
  };
  items: ClientItem[];
  answered: Record<
    string,
    {
      response: ItemResponse;
      confidence: Confidence | null;
      result: GradeResult;
      timeMs: number;
    }
  >;
  summary: null | {
    scorePct: number;
    passed: boolean;
    stars: 0 | 1 | 2 | 3;
    pointsEarned: number;
    pointsMax: number;
    durationMs: number;
    nextCheckpoint: { chapterId: string; checkpointId: string; code: string; title: string } | null;
  };
};

function findNextCheckpointAfter(
  curriculum: Curriculum,
  checkpointId: string,
): { chapterId: string; checkpointId: string; code: string; title: string } | null {
  const flat: Array<{ chapterId: string; id: string; code: string; title: string }> = [];
  for (const ch of curriculum.chapters) {
    for (const cp of ch.checkpoints) {
      flat.push({ chapterId: ch.id, id: cp.id, code: cp.code, title: cp.title });
    }
  }
  const idx = flat.findIndex((c) => c.id === checkpointId);
  if (idx < 0 || idx + 1 >= flat.length) return null;
  const next = flat[idx + 1];
  return {
    chapterId: next.chapterId,
    checkpointId: next.id,
    code: next.code,
    title: next.title,
  };
}

/** Start or resume an attempt on a checkpoint (strictly enforcing student's Form & 80% lock gate). */
export async function startOrResumeCheckpoint(
  studentId: number,
  checkpointId: string,
  options: { forceRestart?: boolean } = {},
): Promise<ActiveSessionPayload> {
  const sid = safeStudentId(studentId);
  const student = await requireStudentActor(sid);
  const form = parseForm(student.grade_level);
  if (!form) {
    throw new ReviewError(400, "Your tutor has not assigned your Form level yet.", "FORM_NOT_SET");
  }
  const curriculum = await loadEffectiveCurriculum(form);
  if (!curriculum) {
    throw new ReviewError(404, `Form ${form} Review Quest is coming soon.`, "FORM_UNAVAILABLE");
  }
  const located = findCheckpoint(curriculum, checkpointId);
  if (!located) {
    throw new ReviewError(403, "That checkpoint does not belong to your Form.", "WRONG_FORM_CHECKPOINT");
  }
  const { chapter, checkpoint } = located;
  const poolMap = new Map(roundItems(checkpoint).map((i) => [i.id, i]));

  return withTransaction(async (tx) => {
    const completedRows = (
      await tx.execute({
        sql: "SELECT checkpoint_id, score_pct FROM review_attempts WHERE student_id = ? AND form_level = ? AND status = 'completed'",
        args: [sid, form],
      })
    ).rows;
    const passedIds = new Set<string>();
    let cpBest: number | null = null;
    let cpCompletedCount = 0;
    for (const r of completedRows) {
      const pct = Number(r.score_pct ?? 0);
      if (pct >= PASS_PERCENT) passedIds.add(String(r.checkpoint_id));
      if (String(r.checkpoint_id) === checkpoint.id) {
        cpCompletedCount++;
        cpBest = cpBest === null ? pct : Math.max(cpBest, pct);
      }
    }
    const unlockRows = (
      await tx.execute({
        sql: "SELECT checkpoint_id FROM review_unlocks WHERE student_id = ? AND form_level = ?",
        args: [sid, form],
      })
    ).rows;
    const tutorSet = new Set(unlockRows.map((r) => String(r.checkpoint_id)));
    const unlockMap = computeUnlockMap(curriculum, passedIds, tutorSet);
    if (!unlockMap.get(checkpoint.id)) {
      throw new ReviewError(
        403,
        `This checkpoint is locked. Score at least ${PASS_PERCENT}% on the previous checkpoint to unlock it!`,
        "CHECKPOINT_LOCKED",
      );
    }

    const now = new Date().toISOString();
    if (options.forceRestart) {
      await tx.execute({
        sql: "UPDATE review_attempts SET status = 'abandoned' WHERE student_id = ? AND checkpoint_id = ? AND status = 'in_progress'",
        args: [sid, checkpoint.id],
      });
    }

    let activeRow = (
      await tx.execute({
        sql: "SELECT * FROM review_attempts WHERE student_id = ? AND checkpoint_id = ? AND status = 'in_progress' ORDER BY attempt_number DESC LIMIT 1",
        args: [sid, checkpoint.id],
      })
    ).rows[0] as unknown as AttemptRow | undefined;

    if (activeRow) {
      const ids: string[] = JSON.parse(String(activeRow.item_ids_json));
      if (!ids.length || ids.some((id) => !poolMap.has(id))) {
        // Retired by the app, not by the student: see countedRounds.
        await tx.execute({
          sql: "UPDATE review_attempts SET status = 'abandoned', item_ids_json = '[]' WHERE id = ?",
          args: [activeRow.id],
        });
        activeRow = undefined;
      }
    }

    if (!activeRow) {
      const maxRow = (
        await tx.execute({
          sql: "SELECT COALESCE(MAX(attempt_number), 0) AS m FROM review_attempts WHERE student_id = ? AND checkpoint_id = ?",
          args: [sid, checkpoint.id],
        })
      ).rows[0];
      const nextNum = Number(maxRow?.m ?? 0) + 1;

      const historyRows = (
        await tx.execute({
          sql: "SELECT item_id, correct FROM review_item_responses WHERE student_id = ? AND checkpoint_id = ? ORDER BY answered_at ASC",
          args: [sid, checkpoint.id],
        })
      ).rows;
      const seenIds = new Set<string>();
      const latestCorrect = new Map<string, boolean>();
      for (const hr of historyRows) {
        const iid = String(hr.item_id);
        seenIds.add(iid);
        latestCorrect.set(iid, Number(hr.correct) === 1);
      }
      const missedIds = new Set<string>();
      for (const [iid, ok] of latestCorrect.entries()) {
        if (!ok) missedIds.add(iid);
      }

      const seed = ((sid * 2654435761) ^ (nextNum * 40503) ^ Date.now()) >>> 0 || 1;
      const chosenIds = selectAttemptItems(
        checkpoint.items,
        checkpoint.draw,
        seed,
        missedIds,
        seenIds,
      );
      if (checkpoint.crossword) chosenIds.push(checkpoint.crossword.id);
      const marks = roundMarks(chosenIds);
      const ins = await tx.execute({
        sql: `INSERT INTO review_attempts(
          student_id, form_level, checkpoint_id, curriculum_version, attempt_number,
          status, item_ids_json, seed, points_max, started_at
        ) VALUES (?, ?, ?, ?, ?, 'in_progress', ?, ?, ?, ?)`,
        args: [
          sid,
          form,
          checkpoint.id,
          curriculum.version,
          nextNum,
          JSON.stringify(chosenIds),
          seed,
          marks,
          now,
        ],
      });
      activeRow = {
        id: Number(ins.lastInsertRowid),
        student_id: sid,
        form_level: form,
        checkpoint_id: checkpoint.id,
        curriculum_version: curriculum.version,
        attempt_number: nextNum,
        status: "in_progress",
        item_ids_json: JSON.stringify(chosenIds),
        seed,
        score_pct: null,
        points_earned: 0,
        points_max: marks,
        passed: 0,
        duration_ms: 0,
        started_at: now,
        completed_at: null,
      };
    }

    const itemIds: string[] = JSON.parse(String(activeRow.item_ids_json));
    const seed = Number(activeRow.seed) || 1;
    const clientItems = itemIds.map((iid, idx) =>
      toClientItem(poolMap.get(iid)!, (seed + idx * 7919) >>> 0),
    );

    const savedRows = (
      await tx.execute({
        sql: "SELECT * FROM review_item_responses WHERE attempt_id = ? ORDER BY position ASC",
        args: [activeRow.id],
      })
    ).rows as unknown as ResponseRow[];

    const answered: ActiveSessionPayload["answered"] = {};
    for (const sr of savedRows) {
      const item = poolMap.get(String(sr.item_id));
      if (!item) continue;
      const resp = JSON.parse(String(sr.response_json)) as ItemResponse;
      answered[item.id] = {
        response: resp,
        confidence: (sr.confidence as Confidence | null) ?? null,
        result: gradeItem(item, resp, chapter.misconceptions),
        timeMs: Number(sr.time_ms) || 0,
      };
    }

    const g = GAMES[checkpoint.game];
    return {
      attemptId: Number(activeRow.id),
      attemptNumber: Number(activeRow.attempt_number),
      status: activeRow.status === "completed" ? "completed" : "in_progress",
      chapter: {
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        titleMs: chapter.titleMs,
        theme: chapter.theme,
      },
      checkpoint: {
        id: checkpoint.id,
        code: checkpoint.code,
        title: checkpoint.title,
        titleMs: checkpoint.titleMs,
        boss: !!checkpoint.boss,
        objective: checkpoint.objective,
        passPercent: PASS_PERCENT,
        bestScore: cpBest,
        previousAttempts: cpCompletedCount,
      },
      game: {
        id: g.id,
        nameMs: g.nameMs,
        mainKind: g.kinds[0],
        tagline: g.tagline,
        howTo: g.howTo,
        icon: g.icon,
      },
      items: clientItems,
      answered,
      summary: null,
    };
  });
}

export type SubmitAnswerResult = {
  itemId: string;
  result: GradeResult;
  completed: boolean;
  summary: ActiveSessionPayload["summary"];
};

export async function submitCheckpointAnswer(input: {
  studentId: number;
  attemptId: number;
  itemId: string;
  response: ItemResponse;
  confidence?: Confidence | null;
  timeMs?: number;
}): Promise<SubmitAnswerResult> {
  const sid = safeStudentId(input.studentId);
  const student = await requireStudentActor(sid);
  const attemptId = Number(input.attemptId);
  if (!Number.isSafeInteger(attemptId) || attemptId < 1) {
    throw new ReviewError(400, "Invalid attempt ID", "INVALID_ATTEMPT");
  }
  const activeForm = parseForm(student.grade_level);
  if (!activeForm) {
    throw new ReviewError(400, "Your Form level is not configured.", "FORM_NOT_SET");
  }
  const reportedTimeMs = Math.max(0, Math.round(Number(input.timeMs) || 0));
  const confidence: Confidence | null =
    input.confidence === "sure" || input.confidence === "unsure"
      ? input.confidence
      : null;

  const effectiveCurriculum = await loadEffectiveCurriculum(activeForm);
  const baseCurriculum = curriculumFor(activeForm);

  return withTransaction(async (tx) => {
    const attempt = (
      await tx.execute({
        sql: "SELECT * FROM review_attempts WHERE id = ? AND student_id = ?",
        args: [attemptId, sid],
      })
    ).rows[0] as unknown as AttemptRow | undefined;

    if (!attempt) {
      throw new ReviewError(404, "Attempt not found.", "ATTEMPT_NOT_FOUND");
    }
    if (Number(attempt.form_level) !== activeForm) {
      throw new ReviewError(
        403,
        "Your Form level has changed; return to your Review Quest map.",
        "FORM_CHANGED",
      );
    }
    if (attempt.status === "abandoned") {
      throw new ReviewError(409, "This attempt was restarted. Start a fresh round.", "ATTEMPT_ABANDONED");
    }

    const curriculum = effectiveCurriculum;
    const located = curriculum ? findCheckpoint(curriculum, String(attempt.checkpoint_id)) : null;
    if (!curriculum || !located) {
      throw new ReviewError(404, "Checkpoint definition not found.", "CHECKPOINT_MISSING");
    }
    const { chapter, checkpoint } = located;
    const itemIds: string[] = JSON.parse(String(attempt.item_ids_json));
    const position = itemIds.indexOf(input.itemId);
    if (position < 0) {
      throw new ReviewError(400, "Question does not belong to this attempt.", "INVALID_ITEM");
    }
    const baseLocated = baseCurriculum
      ? findCheckpoint(baseCurriculum, String(attempt.checkpoint_id))
      : null;
    const item =
      roundItems(checkpoint).find((i) => i.id === input.itemId) ??
      (baseLocated ? roundItems(baseLocated.checkpoint) : []).find((i) => i.id === input.itemId);
    if (!item) {
      throw new ReviewError(404, "Question definition missing.", "ITEM_MISSING");
    }

    const existing = (
      await tx.execute({
        sql: "SELECT * FROM review_item_responses WHERE attempt_id = ? AND item_id = ?",
        args: [attemptId, item.id],
      })
    ).rows[0] as unknown as ResponseRow | undefined;

    let graded: GradeResult;
    if (existing) {
      graded = gradeItem(
        item,
        JSON.parse(String(existing.response_json)) as ItemResponse,
        chapter.misconceptions,
      );
    } else {
      if (attempt.status !== "in_progress") {
        throw new ReviewError(409, "This attempt is already completed.", "ALREADY_COMPLETED");
      }
      if (item.kind === "crossword" && input.response?.kind === "crossword") {
        // Keep only this grid's words, so the stored answer stays small and clean.
        const typed = input.response.words ?? {};
        input.response = {
          kind: "crossword",
          words: Object.fromEntries(
            item.words.map((w) => [w.id, String(typed[w.id] ?? "").toUpperCase().replace(/[^A-Z_]/g, "").slice(0, 24)]),
          ),
        };
      }
      try {
        graded = gradeItem(item, input.response, chapter.misconceptions);
      } catch (e) {
        throw new ReviewError(400, e instanceof Error ? e.message : "Invalid answer format");
      }
      const now = new Date().toISOString();
      // The browser reports the time, so cap it: per question, and never more
      // than has really passed since the round started. A crossword takes longer.
      const roundAgeMs = Math.max(0, Date.parse(now) - Date.parse(String(attempt.started_at)));
      const boundedTimeMs = Math.min(
        reportedTimeMs,
        item.kind === "crossword" ? 3_600_000 : 300_000,
        Number.isFinite(roundAgeMs) ? Math.max(500, roundAgeMs) : 300_000,
      );
      await tx.execute({
        sql: `INSERT INTO review_item_responses(
          attempt_id, student_id, form_level, checkpoint_id, item_id, position,
          skill, response_json, score, correct, confidence, misconception, time_ms, answered_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          attemptId,
          sid,
          activeForm,
          checkpoint.id,
          item.id,
          position,
          item.skill,
          JSON.stringify(input.response),
          graded.score,
          graded.correct ? 1 : 0,
          confidence,
          graded.misconception,
          boundedTimeMs,
          now,
        ],
      });
    }

    const totals = (
      await tx.execute({
        sql: "SELECT item_id, score, time_ms FROM review_item_responses WHERE attempt_id = ?",
        args: [attemptId],
      })
    ).rows;
    const answeredCount = totals.length;
    const pointsEarned =
      Math.round(
        totals.reduce(
          (sum, r) => sum + Number(r.score) * itemMarks(String(r.item_id), itemIds),
          0,
        ) * 100,
      ) / 100;
    const durationMs = totals.reduce((sum, r) => sum + (Number(r.time_ms) || 0), 0);
    const pointsMax = roundMarks(itemIds);
    const isComplete = answeredCount >= itemIds.length;

    if (isComplete && attempt.status === "in_progress") {
      const scorePct = Math.round((pointsEarned / pointsMax) * 100);
      const passed = scorePct >= PASS_PERCENT ? 1 : 0;
      const now = new Date().toISOString();
      await tx.execute({
        sql: `UPDATE review_attempts
              SET status = 'completed', score_pct = ?, points_earned = ?, duration_ms = ?, passed = ?, completed_at = ?
              WHERE id = ?`,
        args: [scorePct, pointsEarned, durationMs, passed, now, attemptId],
      });
      return {
        itemId: item.id,
        result: graded,
        completed: true,
        summary: {
          scorePct,
          passed: passed === 1,
          stars: starsForScore(scorePct),
          pointsEarned,
          pointsMax,
          durationMs,
          nextCheckpoint:
            passed === 1 ? findNextCheckpointAfter(curriculum, checkpoint.id) : null,
        },
      };
    }

    if (attempt.status === "in_progress") {
      await tx.execute({
        sql: "UPDATE review_attempts SET points_earned = ?, duration_ms = ? WHERE id = ?",
        args: [pointsEarned, durationMs, attemptId],
      });
    }

    if (attempt.status === "completed") {
      const pct = Number(attempt.score_pct ?? Math.round((pointsEarned / pointsMax) * 100));
      return {
        itemId: item.id,
        result: graded,
        completed: true,
        summary: {
          scorePct: pct,
          passed: pct >= PASS_PERCENT,
          stars: starsForScore(pct),
          pointsEarned,
          pointsMax,
          durationMs,
          nextCheckpoint:
            pct >= PASS_PERCENT ? findNextCheckpointAfter(curriculum, checkpoint.id) : null,
        },
      };
    }

    return {
      itemId: item.id,
      result: graded,
      completed: false,
      summary: null,
    };
  });
}

/** Tutor action: grant or revoke an explicit unlock on a station/checkpoint. */
export async function setTutorCheckpointUnlock(input: {
  studentId: number;
  formLevel: FormLevel;
  checkpointId: string;
  unlocked: boolean;
}) {
  await requireAdminActor();
  const sid = safeStudentId(input.studentId);
  const form = Number(input.formLevel) as FormLevel;
  if (![1, 2, 3, 4, 5].includes(form)) {
    throw new ReviewError(400, "Form level must be between 1 and 5.");
  }
  const curriculum = curriculumFor(form);
  if (!curriculum || !findCheckpoint(curriculum, input.checkpointId)) {
    throw new ReviewError(400, "Unknown checkpoint for that Form.");
  }
  return withTransaction(async (tx) => {
    const stu = (
      await tx.execute({ sql: "SELECT id FROM students WHERE id = ?", args: [sid] })
    ).rows[0];
    if (!stu) throw new ReviewError(404, "Student not found.");
    if (input.unlocked) {
      await tx.execute({
        sql: "INSERT OR REPLACE INTO review_unlocks(student_id, form_level, checkpoint_id, unlocked_at) VALUES (?, ?, ?, ?)",
        args: [sid, form, input.checkpointId, new Date().toISOString()],
      });
    } else {
      await tx.execute({
        sql: "DELETE FROM review_unlocks WHERE student_id = ? AND form_level = ? AND checkpoint_id = ?",
        args: [sid, form, input.checkpointId],
      });
    }
    return { success: true };
  });
}

/** Tutor action: assign or promote a student's Form (`Form 1`..`Form 5`), keeping historical progress intact. */
export async function setStudentReviewForm(input: {
  studentId: number;
  formLevel: FormLevel;
}) {
  await requireAdminActor();
  const sid = safeStudentId(input.studentId);
  const form = Number(input.formLevel) as FormLevel;
  if (![1, 2, 3, 4, 5].includes(form)) {
    throw new ReviewError(400, "Form level must be between 1 and 5.");
  }
  const label = `Form ${form}`;
  return withTransaction(async (tx) => {
    const stu = (
      await tx.execute({ sql: "SELECT id FROM students WHERE id = ?", args: [sid] })
    ).rows[0];
    if (!stu) throw new ReviewError(404, "Student not found.");
    await tx.execute({
      sql: "UPDATE students SET grade_level = ? WHERE id = ?",
      args: [label, sid],
    });
    return { success: true, gradeLevel: label, form };
  });
}

// ============================================================================
// TEACHER ANALYTICS & LEARNER INTELLIGENCE
// ============================================================================

export type TeacherOverviewRow = {
  studentId: number;
  studentName: string;
  active: boolean;
  gradeLevel: string | null;
  form: FormLevel | null;
  curriculumReady: boolean;
  passedCheckpoints: number;
  totalCheckpoints: number;
  masteryPct: number;
  completedAttempts: number;
  accuracyPct: number | null;
  studyDurationMs: number;
  struggleCount: number;
  /** Questions whose latest answer is "sure" but wrong. */
  blindSpotCount: number;
  /** Latest crossword result per level: does the student remember the terms? */
  theoryPct: number | null;
  /** Latest result on questions that need more than recall. */
  understandingPct: number | null;
  lastActiveAt: string | null;
};

function asPercent(value: number | null | undefined): number | null {
  return value === null || value === undefined ? null : Math.round(Number(value) * 100);
}

export async function getTeacherReviewOverview(): Promise<{
  students: TeacherOverviewRow[];
  availableForms: FormLevel[];
}> {
  await requireAdminActor();
  const [students, attemptAgg, respAgg, latestAgg, crosswordRows] = await Promise.all([
    queryAll<StudentRow>(
      "SELECT id, name, grade_level, active FROM students ORDER BY active DESC, name ASC",
    ),
    queryAll<{
      student_id: number;
      form_level: number;
      checkpoint_id: string;
      attempts: number;
      best_pct: number | null;
      dur_ms: number;
      last_at: string | null;
    }>(
      `SELECT student_id, form_level, checkpoint_id,
              COUNT(*) AS attempts,
              MAX(score_pct) AS best_pct,
              COALESCE(SUM(duration_ms), 0) AS dur_ms,
              MAX(completed_at) AS last_at
       FROM review_attempts
       WHERE status = 'completed'
          OR (status = 'abandoned' AND duration_ms > 0 AND item_ids_json <> '[]')
       GROUP BY student_id, form_level, checkpoint_id`,
    ),
    queryAll<{
      student_id: number;
      form_level: number;
      total_q: number;
      correct_q: number;
    }>(
      `SELECT student_id, form_level,
              COUNT(*) AS total_q,
              COALESCE(SUM(correct), 0) AS correct_q
       FROM review_item_responses
       WHERE item_id NOT LIKE '%-xw'
       GROUP BY student_id, form_level`,
    ),
    // Only the latest answer to each question says what the student knows now.
    queryAll<{
      student_id: number;
      form_level: number;
      blind_spots: number;
      understanding: number | null;
    }>(
      `SELECT student_id, form_level,
              COALESCE(SUM(CASE WHEN item_id NOT LIKE '%-xw' AND confidence = 'sure' AND correct = 0 THEN 1 ELSE 0 END), 0) AS blind_spots,
              AVG(CASE WHEN item_id NOT LIKE '%-xw' AND skill <> 'recall' THEN score END) AS understanding
       FROM (
         SELECT student_id, form_level, item_id, skill, score, correct, confidence,
                ROW_NUMBER() OVER (PARTITION BY student_id, form_level, item_id ORDER BY answered_at DESC, id DESC) AS newest
         FROM review_item_responses
       )
       WHERE newest = 1
       GROUP BY student_id, form_level`,
    ),
    // Oldest first: a word can also be asked by the boss level, and its last answer counts.
    queryAll<ResponseRow>(
      `SELECT * FROM (
         SELECT *, ROW_NUMBER() OVER (PARTITION BY student_id, form_level, item_id ORDER BY answered_at DESC, id DESC) AS newest
         FROM review_item_responses
         WHERE item_id LIKE '%-xw'
       )
       WHERE newest = 1
       ORDER BY answered_at, id`,
    ),
  ]);

  const forms = availableForms();
  const rows: TeacherOverviewRow[] = students.map((s) => {
    const form = parseForm(s.grade_level);
    const curriculum = curriculumFor(form);
    const totalCheckpoints = curriculum
      ? curriculum.chapters.reduce((sum, c) => sum + c.checkpoints.length, 0)
      : 0;
    const cpRows = form
      ? attemptAgg.filter((a) => Number(a.student_id) === s.id && Number(a.form_level) === form)
      : [];
    const passedCheckpoints = cpRows.filter((c) => Number(c.best_pct ?? 0) >= PASS_PERCENT).length;
    const struggleCount = cpRows.filter(
      (c) => Number(c.attempts) >= 2 && Number(c.best_pct ?? 0) < PASS_PERCENT,
    ).length;
    const completedAttempts = cpRows.reduce((sum, c) => sum + Number(c.attempts), 0);
    const studyDurationMs = cpRows.reduce((sum, c) => sum + Number(c.dur_ms), 0);
    const lastActiveAt = cpRows
      .map((c) => c.last_at)
      .filter((x): x is string => !!x)
      .sort()
      .at(-1) ?? null;
    const rq = form
      ? respAgg.find((r) => Number(r.student_id) === s.id && Number(r.form_level) === form)
      : undefined;
    const now = form
      ? latestAgg.find((r) => Number(r.student_id) === s.id && Number(r.form_level) === form)
      : undefined;
    const accuracyPct =
      rq && Number(rq.total_q) > 0
        ? Math.round((Number(rq.correct_q) / Number(rq.total_q)) * 100)
        : null;
    return {
      studentId: s.id,
      studentName: s.name,
      active: !!s.active,
      gradeLevel: s.grade_level,
      form,
      curriculumReady: !!curriculum,
      passedCheckpoints,
      totalCheckpoints,
      masteryPct: totalCheckpoints
        ? Math.round((passedCheckpoints / totalCheckpoints) * 100)
        : 0,
      completedAttempts,
      accuracyPct,
      studyDurationMs,
      struggleCount,
      blindSpotCount: Number(now?.blind_spots ?? 0),
      theoryPct: curriculum
        ? theoryReport(
            curriculum,
            crosswordRows.filter((r) => Number(r.student_id) === s.id && Number(r.form_level) === form),
          ).theoryPct
        : null,
      understandingPct: asPercent(now?.understanding),
      lastActiveAt,
    };
  });

  return { students: rows, availableForms: forms };
}

export type TutorRecommendation = {
  severity: "critical" | "focus" | "spaced" | "strength";
  title: string;
  detail: string;
  action: string;
  checkpointCode?: string;
};

export type SkillMetric = {
  skill: Skill;
  label: string;
  attempts: number;
  correct: number;
  accuracyPct: number | null;
  firstTryAccuracyPct: number | null;
  avgTimeMs: number | null;
  blindSpots: number;
};

export type MisconceptionInsight = {
  tag: string;
  description: string;
  chapterTitle: string;
  occurrences: number;
  unresolvedItems: number;
  resolvedItems: number;
  affectedCodes: string[];
};

/** The teacher's English for a question. Null when there is none or the teacher edited it. */
export type EnglishView = { prompt: string; solution: string } | null;

function englishView(form: FormLevel, item: RoundItem, response: ItemResponse): (EnglishView & { given: string }) | null {
  const en = item.kind === "crossword" ? null : englishItem(form, item);
  if (!en) return null;
  return {
    prompt: en.prompt,
    solution: gradeItem(en, response, {}).solution,
    given: describeResponse(en, response),
  };
}

export type ItemDeepDive = {
  itemId: string;
  checkpointId: string;
  checkpointCode: string;
  checkpointTitle: string;
  chapterNumber: number;
  skill: Skill;
  kind: string;
  prompt: string;
  code?: string;
  solution: string;
  english: EnglishView;
  totalAttempts: number;
  wrongAttempts: number;
  /** Number of tries taken to get it right for the first time (null = never got right yet!). */
  attemptsToFirstCorrect: number | null;
  currentlyMastered: boolean;
  latestConfidence: Confidence | null;
  blindSpot: boolean;
  fragile: boolean;
  firstTimeMs: number;
  latestTimeMs: number;
  misconceptionTag: string | null;
  misconceptionDesc: string | null;
  history: Array<{
    attemptNumber: number;
    answeredAt: string;
    correct: boolean;
    score: number;
    responseSummary: string;
    confidence: Confidence | null;
    timeMs: number;
    misconception: string | null;
  }>;
};

/**
 * Theory recall (crossword) against understanding (questions that need more than
 * recall). Kept apart because a student can memorise every term and still not
 * be able to use one.
 */
export type TheoryReport = {
  /** Latest crossword answer per word. */
  theoryPct: number | null;
  /** Each word's very first answer. */
  theoryFirstTryPct: number | null;
  wordsKnown: number;
  wordsAsked: number;
  wordsInForm: number;
  understandingPct: number | null;
  understandingQuestions: number;
  verdict: "memorises" | "understands" | "secure" | "developing" | null;
  /** Words whose latest answer is wrong, most missed first. */
  weakWords: Array<{
    wordId: string;
    code: string;
    page: number;
    answer: string;
    answerEn: string;
    clue: string;
    clueEn: string;
    timesWrong: number;
    timesAsked: number;
    lastTyped: string;
  }>;
};

export type TeacherStudentReport = {
  student: {
    id: number;
    name: string;
    active: boolean;
    gradeLevel: string | null;
    assignedForm: FormLevel | null;
  };
  viewingForm: FormLevel | null;
  historicalForms: FormLevel[];
  availableForms: FormLevel[];
  curriculumReady: boolean;
  overview: null | {
    subject: string;
    passedCheckpoints: number;
    totalCheckpoints: number;
    masteryPct: number;
    totalStars: number;
    maxStars: number;
    completedAttempts: number;
    /** Rounds the student restarted after answering at least one question. */
    restartedAttempts: number;
    inProgressAttempts: number;
    firstTryPassRatePct: number | null;
    avgNormalisedGainPct: number | null;
    overallItemAccuracyPct: number | null;
    totalStudyTimeMs: number;
    avgCheckpointTimeMs: number | null;
    calibration: {
      totalWithConfidence: number;
      sureCorrect: number;
      sureWrong: number;
      unsureCorrect: number;
      unsureWrong: number;
    };
  };
  recommendations: TutorRecommendation[];
  skills: SkillMetric[];
  misconceptions: MisconceptionInsight[];
  chapters: Array<{
    id: string;
    number: number;
    title: string;
    titleMs: string;
    theme: ThemeId;
    unlocked: boolean;
    passedCount: number;
    totalCount: number;
    checkpoints: Array<
      CheckpointProgressSummary & {
        code: string;
        title: string;
        titleMs: string;
        boss: boolean;
        gameName: string;
        objective: string;
        normalisedGainPct: number | null;
        /** Latest crossword on this level, and latest score on its other questions. */
        theoryPct: number | null;
        questionsPct: number | null;
        attemptHistory: Array<{
          id: number;
          attemptNumber: number;
          status: string;
          scorePct: number | null;
          passed: boolean;
          pointsEarned: number;
          pointsMax: number;
          durationMs: number;
          startedAt: string;
          completedAt: string | null;
          answered: number;
          total: number;
          /** What went wrong in this round. */
          wrong: Array<{
            itemId: string;
            prompt: string;
            given: string;
            solution: string;
            english: (NonNullable<EnglishView> & { given: string }) | null;
          }>;
        }>;
      }
    >;
  }>;
  items: ItemDeepDive[];
  theory: TheoryReport;
};

const EMPTY_THEORY: TheoryReport = {
  theoryPct: null,
  theoryFirstTryPct: null,
  wordsKnown: 0,
  wordsAsked: 0,
  wordsInForm: 0,
  understandingPct: null,
  understandingQuestions: 0,
  verdict: null,
  weakWords: [],
};

/** What to do about a weak skill, and what to try once it is strong. */
const SKILL_MOVES: Record<Skill, { reteach: string; stretch: string }> = {
  recall: {
    reteach: "Practise the terms from memory: the student says or writes each meaning before looking, then repeats it a few days later.",
    stretch: "Ask the student to explain two easily confused terms and give a new example of each.",
  },
  understand: {
    reteach: "Compare one correct example with one that does not fit, and ask the student to explain the difference in their own words.",
    stretch: "Ask the student to sort new examples of their own and defend each choice.",
  },
  apply: {
    reteach: "Work one full example aloud, do the next one together, then let the student do a third alone, showing every step.",
    stretch: "Give the same method in an unfamiliar situation, without saying which method to use.",
  },
  trace: {
    reteach: "Fill in a trace table line by line together. The student predicts each value before you confirm it.",
    stretch: "Ask what the output becomes if one line or one input changes.",
  },
  debug: {
    reteach: "Give a short program with one error. The student says what it should do, what it does, and which line causes the difference.",
    stretch: "Ask the student to plant one error in a correct program and write a test that reveals it.",
  },
  analyse: {
    reteach: "Take one everyday problem and break it into parts together, asking which details matter and which do not.",
    stretch: "Give an open problem and ask the student to compare two possible solutions.",
  },
};

/** Different questions needed before the report calls something a pattern or a skill gap. */
const PATTERN_MIN_QUESTIONS = 2;
const SKILL_MIN_QUESTIONS = 5;

const THEORY_STRONG = 80;
const UNDERSTANDING_STRONG = 70;

function theoryReport(
  curriculum: Curriculum,
  responses: readonly ResponseRow[],
): TheoryReport {
  const words = new Map<string, { code: string; word: NonNullable<Checkpoint["crossword"]>["words"][number] }>();
  for (const chapter of curriculum.chapters)
    for (const cp of chapter.checkpoints)
      if (!cp.boss) for (const word of cp.crossword?.words ?? []) words.set(word.id, { code: cp.code, word });

  // A word's history runs through its own level and the boss level.
  const history = new Map<string, string[]>();
  const latestQuestion = new Map<string, number>();
  for (const r of responses) {
    if (!isCrosswordItemId(r.item_id)) {
      if (r.skill !== "recall") latestQuestion.set(r.item_id, Number(r.score));
      continue;
    }
    const typed = (JSON.parse(String(r.response_json)) as Extract<ItemResponse, { kind: "crossword" }>).words ?? {};
    const asked =
      curriculum.chapters
        .flatMap((c) => c.checkpoints)
        .find((cp) => cp.crossword?.id === r.item_id)?.crossword?.words ?? [];
    for (const w of asked) {
      const list = history.get(w.id) ?? [];
      list.push(gridLetters(typed[w.id]));
      history.set(w.id, list);
    }
  }

  let known = 0;
  let firstKnown = 0;
  const weakWords: TheoryReport["weakWords"] = [];
  for (const [id, typed] of history) {
    const found = words.get(id);
    if (!found) continue;
    const { word, code } = found;
    const target = gridLetters(word.answer);
    if (typed[0] === target) firstKnown++;
    if (typed[typed.length - 1] === target) known++;
    else
      weakWords.push({
        wordId: id,
        code,
        page: word.page,
        answer: word.answer,
        answerEn: word.answerEn,
        clue: word.clue,
        clueEn: word.clueEn,
        timesWrong: typed.filter((t) => t !== target).length,
        timesAsked: typed.length,
        lastTyped: typed[typed.length - 1],
      });
  }
  weakWords.sort((a, b) => b.timesWrong - a.timesWrong || a.code.localeCompare(b.code));

  const asked = known + weakWords.length;
  const theoryPct = asked ? Math.round((known / asked) * 100) : null;
  const understandingPct = latestQuestion.size
    ? Math.round(([...latestQuestion.values()].reduce((a, b) => a + b, 0) / latestQuestion.size) * 100)
    : null;
  let verdict: TheoryReport["verdict"] = null;
  if (theoryPct !== null && understandingPct !== null) {
    const recalls = theoryPct >= THEORY_STRONG;
    const applies = understandingPct >= UNDERSTANDING_STRONG;
    verdict = recalls ? (applies ? "secure" : "memorises") : applies ? "understands" : "developing";
  }
  return {
    theoryPct,
    theoryFirstTryPct: asked ? Math.round((firstKnown / asked) * 100) : null,
    wordsKnown: known,
    wordsAsked: asked,
    wordsInForm: words.size,
    understandingPct,
    understandingQuestions: latestQuestion.size,
    verdict,
    weakWords,
  };
}

const SKILL_LABELS: Record<Skill, string> = {
  recall: "Recall (Facts & Terms)",
  understand: "Understand (Classify & Explain)",
  apply: "Apply (Convert & Calculate)",
  trace: "Trace (Predict Output)",
  debug: "Debug (Find & Fix Errors)",
  analyse: "Analyse (Decompose & Design)",
};

export async function getTeacherStudentReviewReport(
  studentId: number,
  requestedForm?: FormLevel | null,
): Promise<TeacherStudentReport> {
  await requireAdminActor();
  const sid = safeStudentId(studentId);
  const student = await queryOne<StudentRow>(
    "SELECT id, name, grade_level, active FROM students WHERE id = ?",
    [sid],
  );
  if (!student) {
    throw new ReviewError(404, "Student not found.", "STUDENT_NOT_FOUND");
  }

  const assignedForm = parseForm(student.grade_level);
  const distinctForms = await queryAll<{ form_level: number }>(
    "SELECT DISTINCT form_level FROM review_attempts WHERE student_id = ? ORDER BY form_level ASC",
    [sid],
  );
  const formSet = new Set<FormLevel>();
  if (assignedForm) formSet.add(assignedForm);
  for (const r of distinctForms) {
    if ([1, 2, 3, 4, 5].includes(Number(r.form_level))) {
      formSet.add(Number(r.form_level) as FormLevel);
    }
  }
  const historicalForms = [...formSet].sort() as FormLevel[];
  const viewingForm =
    requestedForm && [1, 2, 3, 4, 5].includes(requestedForm)
      ? requestedForm
      : assignedForm ?? historicalForms.at(-1) ?? null;

  const forms = availableForms();
  const curriculum = await loadEffectiveCurriculum(viewingForm);
  if (!viewingForm || !curriculum) {
    return {
      student: {
        id: student.id,
        name: student.name,
        active: !!student.active,
        gradeLevel: student.grade_level,
        assignedForm,
      },
      viewingForm,
      historicalForms,
      availableForms: forms,
      curriculumReady: false,
      overview: null,
      recommendations: [],
      skills: [],
      misconceptions: [],
      chapters: [],
      items: [],
      theory: EMPTY_THEORY,
    };
  }

  const [mapView, allAttempts, allResponses] = await Promise.all([
    buildCurriculumProgress(sid, curriculum),
    queryAll<AttemptRow>(
      "SELECT * FROM review_attempts WHERE student_id = ? AND form_level = ? ORDER BY attempt_number ASC, id ASC",
      [sid, viewingForm],
    ),
    queryAll<ResponseRow & { attempt_number: number }>(
      `SELECT r.*, a.attempt_number
       FROM review_item_responses r
       JOIN review_attempts a ON a.id = r.attempt_id
       WHERE r.student_id = ? AND r.form_level = ?
       ORDER BY r.answered_at ASC, r.id ASC`,
      [sid, viewingForm] as InValue[],
    ),
  ]);

  // The crossword is reported on its own (see TheoryReport), so it never mixes
  // into question accuracy, skills or calibration.
  const questionResponses = allResponses.filter((r) => !isCrosswordItemId(r.item_id));
  const responsesByAttempt = new Map<number, typeof allResponses>();
  for (const r of allResponses) {
    const list = responsesByAttempt.get(Number(r.attempt_id)) ?? [];
    list.push(r);
    responsesByAttempt.set(Number(r.attempt_id), list);
  }

  const baseCurr = curriculumFor(viewingForm);
  const idxMap = baseCurr ? itemIndex(baseCurr) : new Map();
  for (const [k, v] of itemIndex(curriculum).entries()) idxMap.set(k, v);
  const attemptsByCp = new Map<string, AttemptRow[]>();
  for (const a of allAttempts) {
    const list = attemptsByCp.get(a.checkpoint_id) ?? [];
    list.push(a);
    attemptsByCp.set(a.checkpoint_id, list);
  }

  const completedAttempts = allAttempts.filter((a) => a.status === "completed");
  const inProgressAttempts = allAttempts.filter((a) => a.status === "in_progress");
  const totalStudyTimeMs = allResponses.reduce((s, r) => s + (Number(r.time_ms) || 0), 0);
  const avgCheckpointTimeMs = completedAttempts.length
    ? Math.round(
        completedAttempts.reduce((s, a) => s + (Number(a.duration_ms) || 0), 0) /
          completedAttempts.length,
      )
    : null;

  // First-try pass rate & normalised learning gain on retried checkpoints
  let cpsAttempted = 0;
  let cpsPassedFirstTry = 0;
  const gains: number[] = [];

  const chapters = mapView.chapters.map((ch) => {
    const rawChapter = findChapter(curriculum, ch.id)!;
    return {
      id: ch.id,
      number: ch.number,
      title: ch.title,
      titleMs: ch.titleMs,
      theme: ch.theme,
      unlocked: ch.unlocked,
      passedCount: ch.passedCount,
      totalCount: ch.totalCount,
      checkpoints: ch.checkpoints.map((cp) => {
        const rawCp = rawChapter.checkpoints.find((x) => x.id === cp.checkpointId)!;
        const list = attemptsByCp.get(cp.checkpointId) ?? [];
        const comp = countedRounds(list);
        let normalisedGainPct: number | null = null;
        if (comp.length >= 1) {
          cpsAttempted++;
          if (passJourney(list)?.tries === 1) cpsPassedFirstTry++;
        }
        if (comp.length >= 2) {
          const pre = roundScore(comp[0]);
          const post = Math.max(...comp.map(roundScore));
          if (pre < 100) {
            normalisedGainPct = Math.round(((post - pre) / (100 - pre)) * 100);
            gains.push(normalisedGainPct);
          }
        }
        const latestScores = new Map<string, number>();
        for (const a of list)
          for (const r of responsesByAttempt.get(Number(a.id)) ?? [])
            latestScores.set(r.item_id, Number(r.score));
        const crosswordScore = rawCp.crossword ? latestScores.get(rawCp.crossword.id) : undefined;
        const questionScores = [...latestScores].filter(([id]) => !isCrosswordItemId(id)).map(([, v]) => v);
        const known = new Map(roundItems(rawCp).map((i) => [i.id, i]));
        return {
          ...cp,
          objective: rawCp.objective,
          normalisedGainPct,
          theoryPct: asPercent(crosswordScore),
          questionsPct: questionScores.length
            ? asPercent(questionScores.reduce((x, y) => x + y, 0) / questionScores.length)
            : null,
          attemptHistory: list.filter((a) => a.item_ids_json !== "[]").map((a) => ({
            id: Number(a.id),
            attemptNumber: Number(a.attempt_number),
            status: a.status,
            scorePct: a.score_pct !== null ? Number(a.score_pct) : null,
            passed: Number(a.passed) === 1,
            pointsEarned: Number(a.points_earned),
            pointsMax: Number(a.points_max),
            durationMs: Number(a.duration_ms),
            startedAt: a.started_at,
            completedAt: a.completed_at,
            answered: responsesByAttempt.get(Number(a.id))?.length ?? 0,
            total: (JSON.parse(String(a.item_ids_json)) as string[]).length,
            wrong: (responsesByAttempt.get(Number(a.id)) ?? [])
              .filter((r) => Number(r.correct) !== 1)
              .map((r) => {
                const item = known.get(r.item_id) ?? idxMap.get(r.item_id)?.item;
                if (!item)
                  return { itemId: r.item_id, prompt: "(question no longer in the bank)", given: "", solution: "", english: null };
                const response = JSON.parse(String(r.response_json)) as ItemResponse;
                return {
                  itemId: r.item_id,
                  prompt: item.prompt,
                  given: describeResponse(item, response),
                  solution: gradeItem(item, response, rawChapter.misconceptions).solution,
                  english: englishView(curriculum.form, item, response),
                };
              }),
          })),
        };
      }),
    };
  });

  // Calibration & per-skill & per-item deep-dive
  const calibration = {
    totalWithConfidence: 0,
    sureCorrect: 0,
    sureWrong: 0,
    unsureCorrect: 0,
    unsureWrong: 0,
  };

  const skillOrder: Skill[] = ["recall", "understand", "apply", "trace", "debug", "analyse"];
  const skillAcc = new Map<
    Skill,
    { attempts: number; correct: number; firstTotal: number; firstCorrect: number; timeSum: number; blindSpots: number }
  >();
  for (const sk of skillOrder) {
    skillAcc.set(sk, { attempts: 0, correct: 0, firstTotal: 0, firstCorrect: 0, timeSum: 0, blindSpots: 0 });
  }

  const byItem = new Map<string, Array<ResponseRow & { attempt_number: number }>>();
  for (const r of questionResponses) {
    const ok = Number(r.correct) === 1;
    const sk = (r.skill as Skill) in SKILL_LABELS ? (r.skill as Skill) : "apply";
    const bucket = skillAcc.get(sk)!;
    bucket.attempts++;
    if (ok) bucket.correct++;
    bucket.timeSum += Number(r.time_ms) || 0;

    const arr = byItem.get(r.item_id) ?? [];
    arr.push(r);
    byItem.set(r.item_id, arr);
  }

  const misconceptionMap = new Map<
    string,
    {
      tag: string;
      description: string;
      chapterTitle: string;
      occurrences: number;
      unresolvedItems: Set<string>;
      resolvedItems: Set<string>;
      codes: Set<string>;
    }
  >();

  const items: ItemDeepDive[] = [];
  for (const [itemId, timeline] of byItem.entries()) {
    const meta = idxMap.get(itemId);
    if (!meta) continue;
    const { item, checkpoint, chapter } = meta;

    const first = timeline[0];
    const latest = timeline[timeline.length - 1];
    const skBucket = skillAcc.get(item.skill);
    if (skBucket) {
      skBucket.firstTotal++;
      if (Number(first.correct) === 1) skBucket.firstCorrect++;
    }

    const firstCorrectIdx = timeline.findIndex((t) => Number(t.correct) === 1);
    const attemptsToFirstCorrect = firstCorrectIdx >= 0 ? firstCorrectIdx + 1 : null;
    const currentlyMastered = Number(latest.correct) === 1;
    if (skBucket && !currentlyMastered && latest.confidence === "sure") skBucket.blindSpots++;
    // Latest answer only: a mistake the student has since fixed is not a blind spot.
    if (latest.confidence === "sure" || latest.confidence === "unsure") {
      calibration.totalWithConfidence++;
      if (latest.confidence === "sure") calibration[currentlyMastered ? "sureCorrect" : "sureWrong"]++;
      else calibration[currentlyMastered ? "unsureCorrect" : "unsureWrong"]++;
    }
    const wrongAttempts = timeline.filter((t) => Number(t.correct) === 0).length;

    let latestMisconceptionTag: string | null = null;
    for (const t of timeline) {
      if (t.misconception) {
        latestMisconceptionTag = t.misconception;
        const desc =
          chapter.misconceptions[t.misconception] ??
          "Specific conceptual error detected on this topic.";
        let rec = misconceptionMap.get(t.misconception);
        if (!rec) {
          rec = {
            tag: t.misconception,
            description: desc,
            chapterTitle: `Ch ${chapter.number}: ${chapter.title}`,
            occurrences: 0,
            unresolvedItems: new Set(),
            resolvedItems: new Set(),
            codes: new Set(),
          };
          misconceptionMap.set(t.misconception, rec);
        }
        rec.occurrences++;
        rec.codes.add(checkpoint.code);
        if (currentlyMastered) rec.resolvedItems.add(itemId);
        else rec.unresolvedItems.add(itemId);
      }
    }

    const sampleGrade = gradeItem(
      item,
      JSON.parse(String(latest.response_json)) as ItemResponse,
      chapter.misconceptions,
    );

    items.push({
      itemId,
      checkpointId: checkpoint.id,
      checkpointCode: checkpoint.code,
      checkpointTitle: checkpoint.title,
      chapterNumber: chapter.number,
      skill: item.skill,
      kind: item.kind,
      prompt: item.prompt,
      code: item.code,
      solution: sampleGrade.solution,
      english: englishView(curriculum.form, item, JSON.parse(String(latest.response_json)) as ItemResponse),
      totalAttempts: timeline.length,
      wrongAttempts,
      attemptsToFirstCorrect,
      currentlyMastered,
      latestConfidence: (latest.confidence as Confidence | null) ?? null,
      blindSpot: !currentlyMastered && latest.confidence === "sure",
      fragile: currentlyMastered && latest.confidence === "unsure",
      firstTimeMs: Number(first.time_ms) || 0,
      latestTimeMs: Number(latest.time_ms) || 0,
      misconceptionTag: latestMisconceptionTag,
      misconceptionDesc: latestMisconceptionTag
        ? (chapter.misconceptions[latestMisconceptionTag] ?? null)
        : null,
      history: timeline.map((t) => ({
        attemptNumber: Number(t.attempt_number),
        answeredAt: t.answered_at,
        correct: Number(t.correct) === 1,
        score: Number(t.score),
        responseSummary: describeResponse(
          item,
          JSON.parse(String(t.response_json)) as ItemResponse,
        ),
        confidence: (t.confidence as Confidence | null) ?? null,
        timeMs: Number(t.time_ms) || 0,
        misconception: t.misconception ?? null,
      })),
    });
  }

  // Sort items so unresolved & multi-attempt struggles surface right at the top
  items.sort((a, b) => {
    if (a.currentlyMastered !== b.currentlyMastered) return a.currentlyMastered ? 1 : -1;
    if (a.blindSpot !== b.blindSpot) return a.blindSpot ? -1 : 1;
    if (b.wrongAttempts !== a.wrongAttempts) return b.wrongAttempts - a.wrongAttempts;
    return b.totalAttempts - a.totalAttempts;
  });

  const misconceptions: MisconceptionInsight[] = [...misconceptionMap.values()]
    .map((m) => ({
      tag: m.tag,
      description: m.description,
      chapterTitle: m.chapterTitle,
      occurrences: m.occurrences,
      unresolvedItems: m.unresolvedItems.size,
      resolvedItems: [...m.resolvedItems].filter((x) => !m.unresolvedItems.has(x)).length,
      affectedCodes: [...m.codes].sort(),
    }))
    .sort((a, b) => b.unresolvedItems - a.unresolvedItems || b.occurrences - a.occurrences);

  const skills: SkillMetric[] = skillOrder.map((sk) => {
    const b = skillAcc.get(sk)!;
    return {
      skill: sk,
      label: SKILL_LABELS[sk],
      attempts: b.attempts,
      correct: b.correct,
      accuracyPct: b.attempts ? Math.round((b.correct / b.attempts) * 100) : null,
      firstTryAccuracyPct: b.firstTotal
        ? Math.round((b.firstCorrect / b.firstTotal) * 100)
        : null,
      avgTimeMs: b.attempts ? Math.round(b.timeSum / b.attempts) : null,
      blindSpots: b.blindSpots,
    };
  });

  // Synthesise ranked teacher action recommendations
  const recommendations: TutorRecommendation[] = [];
  for (const ch of chapters) {
    for (const cp of ch.checkpoints) {
      if (cp.attempts >= 2 && !cp.passed) {
        recommendations.push({
          severity: "critical",
          checkpointCode: cp.code,
          title: `Blocked at ${cp.code} ${cp.title} (${cp.attempts} attempts, best ${cp.bestScore ?? 0}%)`,
          detail: `Student is stuck below the ${PASS_PERCENT}% pass gate and cannot unlock the next checkpoint.`,
          action: `Co-play 2–3 missed questions from ${cp.code} using verbal "explain your thinking" before their next retry.`,
        });
      }
    }
  }

  // One wrong answer can be a slip. Call it a pattern only when different questions agree.
  for (const m of misconceptions.slice(0, 3)) {
    const questions = m.unresolvedItems + m.resolvedItems;
    const pattern = questions >= PATTERN_MIN_QUESTIONS;
    if (m.unresolvedItems === 0 && !pattern) continue;
    const where = m.affectedCodes.join(", ");
    recommendations.push({
      severity: m.unresolvedItems >= PATTERN_MIN_QUESTIONS ? "critical" : "focus",
      checkpointCode: m.affectedCodes[0],
      title: pattern
        ? `Misconception pattern (${questions} questions in ${where})`
        : `Possible misconception (1 question in ${where})`,
      detail: m.description,
      action:
        m.unresolvedItems === 0
          ? "The student corrected these on a retry. Revisit briefly next week to check it has stayed."
          : pattern
            ? `${m.unresolvedItems} question(s) still wrong. Work through a counter-example that shows why the idea fails.`
            : "One question is not enough to be sure. Ask the student to explain their answer before you reteach.",
    });
  }

  const blindSpotItems = items.filter((i) => i.blindSpot);
  if (blindSpotItems.length > 0) {
    const several = blindSpotItems.length >= PATTERN_MIN_QUESTIONS;
    recommendations.push({
      severity: "focus",
      checkpointCode: blindSpotItems[0].checkpointCode,
      title: `${blindSpotItems.length} high-confidence error${several ? "s" : ""} ("I'm sure" + wrong)`,
      detail: `The student was sure but not fully correct on ${[...new Set(blindSpotItems.map((i) => i.checkpointCode))]
        .slice(0, 3)
        .join(", ")}. ${several ? "Repeated confident errors often point to a wrong idea, not a slip." : "This could be a slip or a wrong idea."}`,
      action: "Ask the student to justify the answer out loud before showing why the rule differs.",
    });
  }

  // Judge a skill by the latest answer to each question, with partial marks, so fixed mistakes stop counting.
  const skillNow = skillOrder
    .map((skill) => {
      const scores = items.filter((i) => i.skill === skill).map((i) => i.history[i.history.length - 1].score);
      return {
        skill,
        questions: scores.length,
        pct: scores.length ? Math.round((scores.reduce((sum, n) => sum + n, 0) / scores.length) * 100) : 0,
      };
    })
    .filter((s) => s.questions >= SKILL_MIN_QUESTIONS);
  const weakestSkill = skillNow.filter((s) => s.pct < 70).sort((a, b) => a.pct - b.pct)[0];
  if (weakestSkill) {
    recommendations.push({
      severity: "focus",
      title: `Skill gap in ${SKILL_LABELS[weakestSkill.skill]} (${weakestSkill.pct}%)`,
      detail: `Average marks on the latest answer to ${weakestSkill.questions} different questions.`,
      action: SKILL_MOVES[weakestSkill.skill].reteach,
    });
  }

  const nowMs = Date.now();
  const stalePassed = chapters
    .flatMap((c) => c.checkpoints)
    .filter((cp) => {
      if (!cp.passed || !cp.lastPlayedAt) return false;
      const days = (nowMs - new Date(cp.lastPlayedAt).getTime()) / 86_400_000;
      return days >= 7;
    });
  if (stalePassed.length > 0) {
    recommendations.push({
      severity: "spaced",
      checkpointCode: stalePassed[0].code,
      title: `${stalePassed.length} mastered checkpoint${stalePassed.length > 1 ? "s" : ""} ready for weekly spaced retrieval`,
      detail: `Last practised ≥ 7 days ago (${stalePassed
        .slice(0, 3)
        .map((c) => c.code)
        .join(", ")}). Distributed practice cements long-term exam retention.`,
      action: "Assign a quick 5-minute replay warm-up to beat their personal best time/stars.",
    });
  }

  const strongestSkill = skillNow.filter((s) => s.pct >= 85).sort((a, b) => b.pct - a.pct)[0];
  if (strongestSkill) {
    recommendations.push({
      severity: "strength",
      title: `Strong in ${SKILL_LABELS[strongestSkill.skill]} (${strongestSkill.pct}%)`,
      detail: `Average marks on the latest answer to ${strongestSkill.questions} different questions.`,
      action: SKILL_MOVES[strongestSkill.skill].stretch,
    });
  }

  // Most urgent first. The sort is stable, so each group keeps its own order.
  const urgency: Record<TutorRecommendation["severity"], number> = { critical: 0, focus: 1, spaced: 2, strength: 3 };
  recommendations.sort((a, b) => urgency[a.severity] - urgency[b.severity]);

  const theory = theoryReport(curriculum, allResponses);
  if (theory.verdict === "memorises") {
    recommendations.unshift({
      severity: "focus",
      title: `Knows the terms (${theory.theoryPct}%) but struggles to use them (${theory.understandingPct}%)`,
      detail: "High crossword score, low score on questions that need more than recall. This is memorising, not understanding.",
      action: "Ask for an example of each term from daily life, then work through one question together before the next round.",
    });
  } else if (theory.verdict === "understands") {
    recommendations.unshift({
      severity: "focus",
      title: `Can apply ideas (${theory.understandingPct}%) but forgets the terms (${theory.theoryPct}%)`,
      detail: "Understands the topic but would lose marks where the exam asks for the textbook term or definition.",
      action: `Drill the weak words below${theory.weakWords[0] ? `, starting with ${theory.weakWords[0].answer}` : ""}.`,
    });
  }

  const totalAnswered = questionResponses.length;
  const totalCorrect = questionResponses.filter((r) => Number(r.correct) === 1).length;

  return {
    student: {
      id: student.id,
      name: student.name,
      active: !!student.active,
      gradeLevel: student.grade_level,
      assignedForm,
    },
    viewingForm,
    historicalForms,
    availableForms: forms,
    curriculumReady: true,
    overview: {
      subject: curriculum.subject,
      passedCheckpoints: mapView.passedCheckpoints,
      totalCheckpoints: mapView.totalCheckpoints,
      masteryPct: mapView.totalCheckpoints
        ? Math.round((mapView.passedCheckpoints / mapView.totalCheckpoints) * 100)
        : 0,
      totalStars: mapView.totalStars,
      maxStars: mapView.maxStars,
      completedAttempts: completedAttempts.length,
      restartedAttempts: countedRounds(allAttempts).length - completedAttempts.length,
      inProgressAttempts: inProgressAttempts.length,
      firstTryPassRatePct: cpsAttempted
        ? Math.round((cpsPassedFirstTry / cpsAttempted) * 100)
        : null,
      avgNormalisedGainPct: gains.length
        ? Math.round(gains.reduce((s, g) => s + g, 0) / gains.length)
        : null,
      overallItemAccuracyPct: totalAnswered
        ? Math.round((totalCorrect / totalAnswered) * 100)
        : null,
      totalStudyTimeMs,
      avgCheckpointTimeMs,
      calibration,
    },
    recommendations,
    skills,
    misconceptions,
    chapters,
    items,
    theory,
  };
}

/** One question's record across every student of a form. */
export type HardQuestion = {
  itemId: string;
  code: string;
  chapterNumber: number;
  prompt: string;
  solution: string;
  english: EnglishView;
  students: number;
  firstTryWrongPct: number;
  stillWrong: number;
  /** Average tries before the first correct answer, over students who got there. */
  avgTriesToCorrect: number | null;
};

export type FormInsights = {
  form: FormLevel;
  studentsPlayed: number;
  hardest: HardQuestion[];
  weakestWords: Array<{ wordId: string; code: string; page: number; answer: string; answerEn: string; clue: string; students: number; missedPct: number }>;
};

/** Class view for one form: which questions and which terms trip up the most students. */
export async function getTeacherFormInsights(form: FormLevel): Promise<FormInsights> {
  await requireAdminActor();
  const curriculum = await loadEffectiveCurriculum(form);
  if (!curriculum) return { form, studentsPlayed: 0, hardest: [], weakestWords: [] };
  const rows = await queryAll<ResponseRow>(
    "SELECT * FROM review_item_responses WHERE form_level = ? ORDER BY answered_at ASC, id ASC",
    [form],
  );
  const index = itemIndex(curriculum);
  const timelines = new Map<string, Map<number, ResponseRow[]>>();
  for (const r of rows) {
    const students = timelines.get(r.item_id) ?? new Map<number, ResponseRow[]>();
    const list = students.get(Number(r.student_id)) ?? [];
    list.push(r);
    students.set(Number(r.student_id), list);
    timelines.set(r.item_id, students);
  }

  const hardest: HardQuestion[] = [];
  for (const [itemId, students] of timelines) {
    const meta = index.get(itemId);
    if (!meta) continue;
    const runs = [...students.values()];
    const firstWrong = runs.filter((t) => Number(t[0].correct) !== 1).length;
    if (!firstWrong) continue;
    const tries = runs
      .map((t) => t.findIndex((r) => Number(r.correct) === 1))
      .filter((i) => i >= 0)
      .map((i) => i + 1);
    const sample = JSON.parse(String(runs[0][0].response_json)) as ItemResponse;
    hardest.push({
      itemId,
      code: meta.checkpoint.code,
      chapterNumber: meta.chapter.number,
      prompt: meta.item.prompt,
      solution: gradeItem(meta.item, sample, {}).solution,
      english: englishView(form, meta.item, sample),
      students: runs.length,
      firstTryWrongPct: Math.round((firstWrong / runs.length) * 100),
      stillWrong: runs.filter((t) => Number(t[t.length - 1].correct) !== 1).length,
      avgTriesToCorrect: tries.length
        ? Math.round((tries.reduce((a, b) => a + b, 0) / tries.length) * 10) / 10
        : null,
    });
  }
  // More students missing it outranks one student missing it.
  hardest.sort(
    (a, b) =>
      b.students * b.firstTryWrongPct - a.students * a.firstTryWrongPct ||
      b.stillWrong - a.stillWrong ||
      a.itemId.localeCompare(b.itemId),
  );

  const byStudent = new Map<number, ResponseRow[]>();
  for (const r of rows) {
    const list = byStudent.get(Number(r.student_id)) ?? [];
    list.push(r);
    byStudent.set(Number(r.student_id), list);
  }
  const askedBy = new Map<string, Set<number>>();
  const missedBy = new Map<string, FormInsights["weakestWords"][number] & { missed: number }>();
  for (const [studentId, list] of byStudent) {
    for (const w of theoryReport(curriculum, list).weakWords) {
      const entry = missedBy.get(w.wordId) ?? {
        wordId: w.wordId, code: w.code, page: w.page, answer: w.answer, answerEn: w.answerEn, clue: w.clue,
        students: 0, missedPct: 0, missed: 0,
      };
      entry.missed++;
      missedBy.set(w.wordId, entry);
    }
    for (const r of list) {
      if (!isCrosswordItemId(r.item_id)) continue;
      for (const id of Object.keys(
        (JSON.parse(String(r.response_json)) as Extract<ItemResponse, { kind: "crossword" }>).words ?? {},
      )) {
        const set = askedBy.get(id) ?? new Set<number>();
        set.add(studentId);
        askedBy.set(id, set);
      }
    }
  }
  const weakestWords = [...missedBy.values()]
    .map(({ missed, ...w }) => {
      const students = Math.max(missed, askedBy.get(w.wordId)?.size ?? 0);
      return { ...w, students, missedPct: Math.round((missed / students) * 100), missed };
    })
    .sort((a, b) => b.missed - a.missed || b.missedPct - a.missedPct || a.code.localeCompare(b.code))
    .slice(0, 20)
    .map(({ missed: _missed, ...w }) => w);

  return { form, studentsPlayed: byStudent.size, hardest: hardest.slice(0, 25), weakestWords };
}

import { queryAll } from "./db";
import { curriculumFor, parseForm } from "./review/curriculum";
import type { FormLevel } from "./review/types";

export type LessonPlanSubchapter = {
  id: string;
  code: string;
  titleMs: string;
  title: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitleMs: string;
};

export type LessonPlanChapterGroup = {
  chapterId: string;
  chapterNumber: number;
  chapterTitleMs: string;
  subchapters: LessonPlanSubchapter[];
};

export type FormLessonPlan = {
  form: FormLevel;
  subject: string;
  chapters: LessonPlanChapterGroup[];
  subchapters: LessonPlanSubchapter[];
};

export type ClassReportLessonPlanPayload = {
  studentId: number;
  form: FormLevel | null;
  subject: string | null;
  totalCount: number;
  completedBeforeCount: number;
  /** Subchapters not completed in earlier classes (includes any checked in THIS classId). */
  availableSubchapters: LessonPlanSubchapter[];
  /** Subchapter IDs already linked to THIS classId (pre-checked when editing an existing report). */
  checkedIdsForThisClass: string[];
};

export type DashboardStudentLessonPlan = {
  studentId: number;
  studentName: string;
  gradeLevel: string | null;
  form: FormLevel | null;
  subject: string | null;
  completedCount: number;
  totalCount: number;
  progressPct: number;
  allCompleted: boolean;
  /** Next 2 uncompleted subchapters in textbook sequence. */
  nextSubchapters: LessonPlanSubchapter[];
  nextClass: { id: number; scheduledAt: string } | null;
};

export type StudentLessonPlanDetail = {
  studentId: number;
  form: FormLevel | null;
  subject: string | null;
  completedCount: number;
  totalCount: number;
  progressPct: number;
  nextSubchapters: LessonPlanSubchapter[];
  chapters: Array<{
    chapterId: string;
    chapterNumber: number;
    chapterTitleMs: string;
    items: Array<
      LessonPlanSubchapter & {
        completed: boolean;
        classId: number | null;
        completedAt: string | null;
      }
    >;
  }>;
};

/**
 * Build the ordered textbook subchapter list for a Form (1–5) from its KSSM curriculum,
 * excluding Review Quest boss/mastery gate checkpoints (`cp.boss === true`).
 */
export function getFormLessonPlan(form: FormLevel | null): FormLessonPlan | null {
  const curriculum = curriculumFor(form);
  if (!curriculum) return null;

  const chapters: LessonPlanChapterGroup[] = [];
  const subchapters: LessonPlanSubchapter[] = [];

  for (const ch of curriculum.chapters) {
    const chSubs: LessonPlanSubchapter[] = [];
    for (const cp of ch.checkpoints) {
      if (cp.boss) continue;
      const item: LessonPlanSubchapter = {
        id: cp.id,
        code: cp.code,
        titleMs: cp.titleMs,
        title: cp.title,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitleMs: ch.titleMs,
      };
      chSubs.push(item);
      subchapters.push(item);
    }
    if (chSubs.length > 0) {
      chapters.push({
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitleMs: ch.titleMs,
        subchapters: chSubs,
      });
    }
  }

  return {
    form: curriculum.form,
    subject: curriculum.subject,
    chapters,
    subchapters,
  };
}

/**
 * Load remaining uncompleted subchapters for a specific class report.
 * Subchapters completed in earlier/other classes are omitted so they do not
 * repopulate in future lessons; subchapters checked on THIS class report stay
 * visible and pre-checked so editing the same report remains reversible.
 */
export async function getClassReportLessonPlan(
  studentId: number,
  gradeLevel: string | null | undefined,
  classId: number,
): Promise<ClassReportLessonPlanPayload> {
  const form = parseForm(gradeLevel);
  const plan = getFormLessonPlan(form);
  if (!form || !plan) {
    return {
      studentId,
      form: null,
      subject: null,
      totalCount: 0,
      completedBeforeCount: 0,
      availableSubchapters: [],
      checkedIdsForThisClass: [],
    };
  }

  const rows = await queryAll<{
    subchapter_id: string;
    class_id: number | null;
  }>(
    "SELECT subchapter_id, class_id FROM student_lesson_progress WHERE student_id = ? AND form_level = ?",
    [studentId, form],
  );

  const completedElsewhere = new Set<string>();
  const checkedHere = new Set<string>();
  const validIds = new Set(plan.subchapters.map((s) => s.id));

  for (const row of rows) {
    if (!validIds.has(row.subchapter_id)) continue;
    if (row.class_id !== null && Number(row.class_id) === classId) {
      checkedHere.add(row.subchapter_id);
    } else {
      completedElsewhere.add(row.subchapter_id);
    }
  }

  const availableSubchapters = plan.subchapters.filter(
    (sub) => !completedElsewhere.has(sub.id),
  );

  return {
    studentId,
    form,
    subject: plan.subject,
    totalCount: plan.subchapters.length,
    completedBeforeCount: completedElsewhere.size,
    availableSubchapters,
    checkedIdsForThisClass: Array.from(checkedHere),
  };
}

/**
 * Batched Dashboard summary across all active students: returns each student's
 * Form progress and the next 2 uncompleted subchapters in syllabus sequence.
 */
export async function getDashboardLessonPlans(
  nowIso: string,
): Promise<DashboardStudentLessonPlan[]> {
  const [students, progressRows, upcomingRows] = await Promise.all([
    queryAll<{
      id: number;
      name: string;
      grade_level: string | null;
    }>(
      "SELECT id, name, grade_level FROM students WHERE active = 1 ORDER BY name",
    ),
    queryAll<{
      student_id: number;
      form_level: number;
      subchapter_id: string;
    }>(
      `SELECT p.student_id, p.form_level, p.subchapter_id
       FROM student_lesson_progress p
       JOIN students s ON s.id = p.student_id
       WHERE s.active = 1`,
    ),
    queryAll<{
      id: number;
      student_id: number;
      scheduled_at: string;
    }>(
      `SELECT c.id, c.student_id, c.scheduled_at
       FROM classes c
       JOIN students s ON s.id = c.student_id
       WHERE s.active = 1
         AND c.status = 'scheduled'
         AND julianday(c.scheduled_at) >= julianday(?)
       ORDER BY julianday(c.scheduled_at) ASC`,
      [nowIso],
    ),
  ]);

  const progressByStudentForm = new Map<string, Set<string>>();
  for (const row of progressRows) {
    const key = `${row.student_id}:${row.form_level}`;
    let set = progressByStudentForm.get(key);
    if (!set) {
      set = new Set<string>();
      progressByStudentForm.set(key, set);
    }
    set.add(row.subchapter_id);
  }

  const nextClassByStudent = new Map<number, { id: number; scheduledAt: string }>();
  for (const row of upcomingRows) {
    if (!nextClassByStudent.has(row.student_id)) {
      nextClassByStudent.set(row.student_id, {
        id: Number(row.id),
        scheduledAt: row.scheduled_at,
      });
    }
  }

  return students.map((student) => {
    const form = parseForm(student.grade_level);
    const plan = getFormLessonPlan(form);
    const nextClass = nextClassByStudent.get(student.id) ?? null;

    if (!form || !plan) {
      return {
        studentId: student.id,
        studentName: student.name,
        gradeLevel: student.grade_level,
        form: null,
        subject: null,
        completedCount: 0,
        totalCount: 0,
        progressPct: 0,
        allCompleted: false,
        nextSubchapters: [],
        nextClass,
      };
    }

    const doneSet =
      progressByStudentForm.get(`${student.id}:${form}`) ?? new Set<string>();
    const remaining: LessonPlanSubchapter[] = [];
    let completedCount = 0;

    for (const sub of plan.subchapters) {
      if (doneSet.has(sub.id)) {
        completedCount++;
      } else {
        remaining.push(sub);
      }
    }

    const totalCount = plan.subchapters.length;
    const progressPct =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return {
      studentId: student.id,
      studentName: student.name,
      gradeLevel: student.grade_level,
      form,
      subject: plan.subject,
      completedCount,
      totalCount,
      progressPct,
      allCompleted: totalCount > 0 && remaining.length === 0,
      nextSubchapters: remaining.slice(0, 2),
      nextClass,
    };
  });
}

/**
 * Full chapter-by-chapter lesson plan status for a single student's profile page.
 */
export async function getStudentFullLessonPlan(
  studentId: number,
  gradeLevel: string | null | undefined,
): Promise<StudentLessonPlanDetail> {
  const form = parseForm(gradeLevel);
  const plan = getFormLessonPlan(form);
  if (!form || !plan) {
    return {
      studentId,
      form: null,
      subject: null,
      completedCount: 0,
      totalCount: 0,
      progressPct: 0,
      nextSubchapters: [],
      chapters: [],
    };
  }

  const rows = await queryAll<{
    subchapter_id: string;
    class_id: number | null;
    completed_at: string;
  }>(
    "SELECT subchapter_id, class_id, completed_at FROM student_lesson_progress WHERE student_id = ? AND form_level = ?",
    [studentId, form],
  );

  const byId = new Map(
    rows.map((r) => [
      r.subchapter_id,
      {
        classId: r.class_id !== null ? Number(r.class_id) : null,
        completedAt: r.completed_at,
      },
    ]),
  );

  let completedCount = 0;
  const remaining: LessonPlanSubchapter[] = [];

  const chapters = plan.chapters.map((ch) => ({
    chapterId: ch.chapterId,
    chapterNumber: ch.chapterNumber,
    chapterTitleMs: ch.chapterTitleMs,
    items: ch.subchapters.map((sub) => {
      const hit = byId.get(sub.id);
      if (hit) {
        completedCount++;
      } else {
        remaining.push(sub);
      }
      return {
        ...sub,
        completed: Boolean(hit),
        classId: hit?.classId ?? null,
        completedAt: hit?.completedAt ?? null,
      };
    }),
  }));

  const totalCount = plan.subchapters.length;
  const progressPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    studentId,
    form,
    subject: plan.subject,
    completedCount,
    totalCount,
    progressPct,
    nextSubchapters: remaining.slice(0, 2),
    chapters,
  };
}

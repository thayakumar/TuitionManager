"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Bug,
  CheckCircle2,
  Flame,
  Grid3x3,
  HelpCircle,
  Lightbulb,
  LightbulbOff,
  LoaderCircle,
  RotateCcw,
  ShieldAlert,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import {
  Gem3D,
  QuestCompanion,
  StarTrio3D,
  TreasureChest3D,
  VictoryConfetti,
} from "./quest-art";
import { questSfx } from "@/lib/review/sfx";
import {
  CrosswordBoard,
  cellsFromWords,
  emptySquares,
  wordsFromCells,
  type CrosswordCells,
} from "@/components/review/crossword-board";
import {
  CodeWithBlank,
  GAME_LOOK,
  GameStrip,
  PAIR_COLOURS,
  TraceTable,
  splitBlank,
  tracedNames,
} from "@/components/review/game-look";
import { QuestText } from "@/components/review/quest-text";
import type {
  ActiveSessionPayload,
  SubmitAnswerResult,
} from "@/lib/review/service";
import type {
  ClientItem,
  Confidence,
  GradeResult,
  ItemResponse,
  Skill,
} from "@/lib/review/types";

const SKILL_LABELS_BM: Record<Skill, string> = {
  recall: "Ingat Kembali",
  understand: "Kefahaman",
  apply: "Aplikasi",
  analyse: "Analisis",
  trace: "Semakan Meja",
  debug: "Kesan Ralat",
};

function formatDuration(ms: number): string {
  const totalSec = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m}m ${String(s).padStart(2, "0")}s` : `${s}s`;
}

/** Unfinished crosswords survive a closed tab: boss grids can take a while. */
function draftKey(attemptId: number): string {
  return `review-crossword-${attemptId}`;
}

function readDraft(attemptId: number): CrosswordCells {
  try {
    const saved = JSON.parse(window.localStorage.getItem(draftKey(attemptId)) ?? "{}");
    return saved && typeof saved === "object" ? (saved as CrosswordCells) : {};
  } catch {
    return {};
  }
}

function writeDraft(attemptId: number, cells: CrosswordCells | null) {
  try {
    if (cells) window.localStorage.setItem(draftKey(attemptId), JSON.stringify(cells));
    else window.localStorage.removeItem(draftKey(attemptId));
  } catch {
    // Private browsing or full storage: the crossword still works, without a draft.
  }
}

export function GamePlayer({
  studentId,
  session: initialSession,
  muted,
  onToggleMute,
  onExitToTrail,
  onStartCheckpoint,
}: {
  studentId: number;
  session: ActiveSessionPayload;
  muted: boolean;
  onToggleMute: () => void;
  onExitToTrail: () => void;
  onStartCheckpoint: (checkpointId: string, forceRestart?: boolean) => Promise<void>;
}) {
  const [session, setSession] = useState<ActiveSessionPayload>(initialSession);
  const firstUnansweredIdx = initialSession.items.findIndex(
    (it) => !(it.id in initialSession.answered),
  );
  const [index, setIndex] = useState<number>(
    firstUnansweredIdx >= 0 ? firstUnansweredIdx : 0,
  );
  const [summary, setSummary] = useState<ActiveSessionPayload["summary"]>(
    initialSession.summary,
  );
  const [streak, setStreak] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [restarting, setRestarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [mcqChoice, setMcqChoice] = useState<string>("");
  const [multiChoices, setMultiChoices] = useState<string[]>([]);
  const [orderList, setOrderList] = useState<string[]>([]);
  const [swapPick, setSwapPick] = useState<number | null>(null);
  const [matchLeft, setMatchLeft] = useState<string | null>(null);
  const [matchPairs, setMatchPairs] = useState<Record<string, string>>({});
  const [sortPick, setSortPick] = useState<string | null>(null);
  const [sortPlacement, setSortPlacement] = useState<Record<string, string>>({});
  const [inputValue, setInputValue] = useState<string>("");
  const [bugLine, setBugLine] = useState<number | null>(null);
  const [bitsValue, setBitsValue] = useState<string>("");
  const [crosswordCells, setCrosswordCells] = useState<CrosswordCells>({});
  const [confirmGaps, setConfirmGaps] = useState(false);

  const itemStartRef = useRef<number>(Date.now());
  const boardRef = useRef<HTMLElement>(null);
  const shownIndexRef = useRef<number | null>(null);

  useEffect(() => {
    setSession(initialSession);
    setSummary(initialSession.summary);
    setStreak(0);
    const nextIdx = initialSession.items.findIndex(
      (it) => !(it.id in initialSession.answered),
    );
    setIndex(nextIdx >= 0 ? nextIdx : 0);
  }, [initialSession]);

  const currentItem: ClientItem | undefined = session.items[index];
  const savedAnswer = currentItem ? session.answered[currentItem.id] : undefined;

  useEffect(() => {
    if (!currentItem) return;
    itemStartRef.current = Date.now();
    setError(null);
    setSwapPick(null);
    setMatchLeft(null);
    setSortPick(null);
    setConfirmGaps(false);

    const prev = session.answered[currentItem.id]?.response;
    switch (currentItem.kind) {
      case "mcq":
        setMcqChoice(prev?.kind === "mcq" ? prev.choice : "");
        break;
      case "multi":
        setMultiChoices(prev?.kind === "multi" ? prev.choices : []);
        break;
      case "order":
        setOrderList(
          prev?.kind === "order"
            ? prev.order
            : currentItem.steps.map((s) => s.id),
        );
        break;
      case "match":
        setMatchPairs(prev?.kind === "match" ? prev.pairs : {});
        break;
      case "sort":
        setSortPlacement(prev?.kind === "sort" ? prev.placement : {});
        break;
      case "input":
        setInputValue(prev?.kind === "input" ? prev.value : "");
        break;
      case "bug":
        setBugLine(prev?.kind === "bug" ? prev.line : null);
        break;
      case "crossword":
        setCrosswordCells(
          prev?.kind === "crossword"
            ? cellsFromWords(currentItem, prev.words)
            : readDraft(session.attemptId),
        );
        break;
      case "binary":
        setBitsValue(
          prev?.kind === "binary"
            ? prev.value
            : "0".repeat(currentItem.bits),
        );
        break;
    }
  }, [currentItem?.id, session.attemptId]);

  // A level opens at its top; every later question opens at the top of the board.
  useEffect(() => {
    if (shownIndexRef.current === null) window.scrollTo({ top: 0 });
    else if (shownIndexRef.current !== index) boardRef.current?.scrollIntoView({ block: "start" });
    shownIndexRef.current = index;
  }, [index]);

  function buildResponse(item: ClientItem): ItemResponse | null {
    switch (item.kind) {
      case "mcq":
        return mcqChoice ? { kind: "mcq", choice: mcqChoice } : null;
      case "multi":
        return multiChoices.length > 0
          ? { kind: "multi", choices: multiChoices }
          : null;
      case "order":
        return orderList.length === item.steps.length
          ? { kind: "order", order: orderList }
          : null;
      case "match":
        return Object.keys(matchPairs).length === item.left.length
          ? { kind: "match", pairs: matchPairs }
          : null;
      case "sort":
        return Object.keys(sortPlacement).length === item.cards.length
          ? { kind: "sort", placement: sortPlacement }
          : null;
      case "input":
        return inputValue.trim().length > 0
          ? { kind: "input", value: inputValue }
          : null;
      case "bug":
        return bugLine !== null ? { kind: "bug", line: bugLine } : null;
      case "crossword":
        return Object.keys(crosswordCells).length > 0
          ? { kind: "crossword", words: wordsFromCells(item, crosswordCells) }
          : null;
      case "binary":
        return bitsValue.length === item.bits
          ? { kind: "binary", value: bitsValue }
          : null;
    }
  }

  const readyToSubmit = currentItem ? buildResponse(currentItem) !== null : false;

  /** `null` when the student did not say how sure they are (Enter key, crossword). */
  async function handleCheck(confidence: Confidence | null) {
    if (!currentItem || savedAnswer || submitting) return;
    const response = buildResponse(currentItem);
    if (!response) {
      setError("Sila lengkapkan jawapan anda di atas sebelum menyemak.");
      return;
    }
    if (
      currentItem.kind === "crossword" &&
      !confirmGaps &&
      emptySquares(currentItem, crosswordCells) > 0
    ) {
      setConfirmGaps(true);
      return;
    }
    setSubmitting(true);
    setError(null);
    const elapsed = Math.max(500, Date.now() - itemStartRef.current);
    try {
      const res = await fetch(`/api/review/${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "answer",
          attemptId: session.attemptId,
          itemId: currentItem.id,
          response,
          confidence,
          timeMs: elapsed,
        }),
      });
      const data = (await res.json()) as SubmitAnswerResult & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghantar jawapan anda.");
      }

      if (currentItem.kind === "crossword") writeDraft(session.attemptId, null);
      const nextStreak = data.result.correct ? streak + 1 : 0;
      setStreak(nextStreak);
      if (data.result.correct) {
        questSfx.correct(nextStreak);
      } else {
        questSfx.gentleMiss();
      }

      setSession((prev) => ({
        ...prev,
        answered: {
          ...prev.answered,
          [currentItem.id]: {
            response,
            confidence,
            result: data.result,
            timeMs: elapsed,
          },
        },
        summary: data.summary ?? prev.summary,
      }));
      if (data.completed && data.summary) {
        setSummary(data.summary);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ralat rangkaian semasa menyimpan jawapan.");
    } finally {
      setSubmitting(false);
    }
  }

  const [showSummaryScreen, setShowSummaryScreen] = useState(
    initialSession.status === "completed" && !!initialSession.summary,
  );

  function openSummaryWithSound() {
    setShowSummaryScreen(true);
    if (summary?.passed) questSfx.victory();
    else questSfx.encourage();
  }

  async function handleRestart() {
    questSfx.tap();
    setRestarting(true);
    setError(null);
    try {
      await onStartCheckpoint(session.checkpoint.id, true);
      setShowSummaryScreen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Tidak dapat memulakan pusingan baharu.");
    } finally {
      setRestarting(false);
    }
  }

  const crosswordScore = session.items
    .filter((it) => it.kind === "crossword")
    .map((it) => session.answered[it.id]?.result.score)[0];
  const answeredCount = Object.keys(session.answered).length;
  const totalCount = session.items.length;
  const allAnswered = answeredCount >= totalCount;

  // =========================================================================
  // SKRIN KEPUTUSAN & GANJARAN BINTANG
  // =========================================================================
  if (showSummaryScreen && summary) {
    const earnedGems = summary.passed
      ? 100 + summary.stars * 50
      : Math.max(15, Math.round(summary.pointsEarned * 10));

    return (
      <div className="quest-ocean-stage p-4 sm:p-8" data-theme={session.chapter.theme}>
        <div className="quest-ocean-caustics" aria-hidden="true" />
        <section
          className="quest-parchment-board relative z-10 mx-auto max-w-2xl overflow-hidden p-6 sm:p-9"
          aria-labelledby="quest-result-heading"
        >
          {summary.passed && <VictoryConfetti />}

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-amber-300/60 pb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#9f3cff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
              <Trophy size={14} aria-hidden="true" />
              Tahap {session.checkpoint.code} • Cubaan #{session.attemptNumber}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-cyan-300/50 bg-sky-950/85 px-3 py-1 text-xs font-extrabold text-cyan-100">
              <Gem3D size={16} />+{earnedGems} XP
            </span>
          </div>

          <div className="relative z-10 mt-6 flex flex-col items-center text-center">
            {session.checkpoint.boss ? (
              <TreasureChest3D
                state={summary.passed ? "opened" : "ready"}
                size={84}
              />
            ) : (
              <div className="mb-1">
                <StarTrio3D stars={summary.stars} size={38} pop />
              </div>
            )}

            {session.checkpoint.boss && (
              <div className="mt-2">
                <StarTrio3D stars={summary.stars} size={30} pop />
              </div>
            )}

            <h1
              id="quest-result-heading"
              className="quest-title-gold mt-4 text-3xl sm:text-4xl"
            >
              {summary.passed
                ? summary.scorePct === 100
                  ? "Syabas! 3 Bintang Penuh!"
                  : "Tahniah! Pulau Dibuka!"
                : "Cuba Satu Pusingan Lagi!"}
            </h1>
            <p className="mt-2.5 max-w-md text-sm font-medium text-slate-700">
              {summary.passed
                ? `Hebat! Anda memperoleh ${summary.scorePct}% (sasaran lulus ${session.checkpoint.passPercent}%) dan membuka batu loncatan seterusnya.`
                : `Anda mencapai ${summary.scorePct}%. Capai sekurang-kurangnya ${session.checkpoint.passPercent}% untuk membuka tahap seterusnya. Setiap cubaan baharu mendahulukan soalan yang belum anda jumpa.`}
            </p>
          </div>

          <div className="relative z-10 mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border-2 border-amber-300 bg-white/95 p-3 shadow-2xs">
              <div className="text-xs font-bold text-amber-900">Skor</div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">
                {summary.scorePct}%
              </div>
            </div>
            <div className="rounded-xl border-2 border-amber-300 bg-white/95 p-3 shadow-2xs">
              <div className="text-xs font-bold text-amber-900">Mata</div>
              <div className="mt-1 whitespace-nowrap text-lg font-extrabold leading-8 tabular-nums text-slate-900 sm:text-2xl">
                {Math.round(summary.pointsEarned * 10) / 10} / {summary.pointsMax}
              </div>
            </div>
            <div className="rounded-xl border-2 border-amber-300 bg-white/95 p-3 shadow-2xs">
              <div className="text-xs font-bold text-amber-900">Masa</div>
              <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">
                {formatDuration(summary.durationMs)}
              </div>
            </div>
          </div>

          {crosswordScore !== undefined && (
            <p className="relative z-10 mt-3 text-center text-sm font-medium text-slate-700">
              Teka silang kata: <strong>{Math.round(crosswordScore * 100)}%</strong> istilah betul.
              Ia menyumbang sekurang-kurangnya suku markah tahap ini.
            </p>
          )}

          {error && (
            <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}

          <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {summary.passed && summary.nextCheckpoint && (
              <button
                type="button"
                onClick={() =>
                  onStartCheckpoint(summary.nextCheckpoint!.checkpointId)
                }
                disabled={restarting}
                className="quest-3d-btn quest-3d-btn-emerald inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold"
              >
                Tahap Seterusnya: {summary.nextCheckpoint.code}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleRestart}
              disabled={restarting}
              className={`quest-3d-btn inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold ${
                summary.passed ? "quest-3d-btn-purple" : "quest-3d-btn-primary"
              }`}
            >
              {restarting ? (
                <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <RotateCcw size={16} aria-hidden="true" />
              )}
              {summary.passed ? "Main Semula (Kejar 3 Bintang)" : "Cuba Lagi!"}
            </button>
            <button
              type="button"
              onClick={onExitToTrail}
              className="quest-3d-btn quest-3d-btn-gold inline-flex cursor-pointer items-center justify-center gap-1.5 px-4 py-3 text-sm font-extrabold"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Peta Laluan
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (!currentItem) return null;

  const look = GAME_LOOK[session.game.id];
  // The rules appear once, on the first question that plays the way they describe.
  const howToIndex = session.checkpoint.boss
    ? 0
    : session.items.findIndex((it) => it.kind === session.game.mainKind);
  // Short choices in "Cari yang Ganjil" are laid out as a grid of cards to compare.
  const tiles =
    session.game.id === "odd-one-out" &&
    currentItem.kind === "mcq" &&
    currentItem.options.length === 4 &&
    currentItem.options.every((o) => o.text.length <= 60);
  const tracing =
    session.game.id === "trace-predict" &&
    (currentItem.kind === "input" || currentItem.kind === "mcq");

  // Code with exactly one blank is answered inside the code itself.
  const hasBlank = splitBlank(currentItem.code) !== null;
  const answerInput = currentItem.kind === "input" && (
    <input
      id={`quest-input-${currentItem.id}`}
      type="text"
      aria-label={hasBlank ? "Isi tempat kosong dalam kod" : undefined}
      inputMode={currentItem.inputMode === "numeric" ? "decimal" : "text"}
      autoCapitalize="off"
      autoCorrect="off"
      autoComplete="off"
      spellCheck={false}
      aria-describedby={currentItem.caseSensitive ? `quest-input-case-${currentItem.id}` : undefined}
      disabled={!!savedAnswer}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && readyToSubmit && !savedAnswer) {
          e.preventDefault();
          void handleCheck(null);
        }
      }}
      placeholder={hasBlank ? "?" : currentItem.placeholder ?? "Taip jawapan anda…"}
      size={hasBlank ? Math.max(8, inputValue.length + 1) : undefined}
      className={
        hasBlank
          ? "mx-1.5 max-w-full rounded-md border-2 border-amber-300 bg-amber-50 px-2 py-0.5 text-center font-mono text-base font-bold text-slate-900 focus-visible:outline-3 focus-visible:outline-amber-400"
          : "quest-answer-input w-full rounded-xl border-2 bg-white px-4 py-3 font-mono text-lg font-bold text-stone-900 shadow-inner focus-visible:outline-3"
      }
    />
  );
  const chosenText =
    currentItem.kind === "mcq"
      ? currentItem.options.find((o) => o.id === mcqChoice)?.text.replace(/`/g, "")
      : undefined;
  const blankSlot = !hasBlank ? null : answerInput ? (
    answerInput
  ) : currentItem.kind === "mcq" ? (
    <span className="mx-0.5 inline-block min-w-16 rounded-md border-2 border-dashed border-amber-300 bg-amber-300/15 px-2 text-center font-bold text-amber-200">
      {chosenText && chosenText.length <= 40 ? chosenText : "?"}
    </span>
  ) : null;

  const companionMood = savedAnswer
    ? savedAnswer.result.correct
      ? streak >= 2
        ? "streak"
        : "happy"
      : "coach"
    : streak >= 2
      ? "streak"
      : "ready";

  return (
    <div className="quest-ocean-stage p-4 sm:p-7" data-theme={session.chapter.theme}>
      <div className="quest-ocean-caustics" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-3xl space-y-4" data-game={session.game.id}>
        {/* Bar HUD Lautan & Papan Kayu */}
        <div className="quest-wood-signboard flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToTrail}
              aria-label="Kembali ke laluan"
              className="quest-3d-btn quest-3d-btn-gold inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 px-2.5 py-1.5 text-xs font-extrabold sm:px-3"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Laluan</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-start gap-2">
                <span className="shrink-0 rounded-md bg-[#ffd426] px-1.5 py-0.5 font-mono text-xs font-extrabold text-amber-950">
                  {session.checkpoint.code}
                </span>
                <span className="line-clamp-2 text-xs font-extrabold leading-snug text-white sm:text-sm">
                  {session.checkpoint.title}
                </span>
              </div>
              <p className="truncate text-[11px] font-medium text-amber-100/90">
                Cubaan {session.attemptNumber} • Lulus {session.checkpoint.passPercent}%
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {streak >= 2 && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border-2 border-amber-200 bg-gradient-to-r from-[#f53565] to-[#ff7a00] px-2.5 py-1 text-xs font-extrabold text-white shadow-xs">
                <Flame size={13} aria-hidden="true" />
                {streak}× Kombo!
              </span>
            )}
            <button
              type="button"
              onClick={handleRestart}
              disabled={restarting}
              title="Mulakan pusingan baharu dengan soalan dikocok"
              aria-label="Mulakan pusingan baharu dengan soalan dikocok"
              className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center gap-1 rounded-full border border-amber-200/45 bg-black/25 px-2 text-xs font-bold text-amber-100 hover:bg-black/40 sm:px-2.5"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Kocok</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Hidupkan kesan bunyi" : "Senyapkan kesan bunyi"}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-amber-200/45 bg-black/25 text-amber-100 hover:bg-black/40"
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>

        {/* Teman Kembara + Penunjuk Soalan */}
        <div className={companionMood === "ready" ? "hidden px-1 sm:block" : "px-1"}>
          <QuestCompanion mood={companionMood} />
        </div>

        <GameStrip
          game={session.game.id}
          items={session.items}
          answered={session.answered}
          index={index}
          onPick={(i) => {
            questSfx.tap();
            setIndex(i);
          }}
        />

        {/* Pentas Soalan 3D */}
        <article
          ref={boardRef}
          className="quest-parchment-board quest-game-board [overflow-wrap:anywhere] scroll-mt-32 p-4 sm:p-7 md:scroll-mt-24"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="quest-game-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold">
              {currentItem.kind === "crossword" ? (
                <Grid3x3 size={14} aria-hidden="true" />
              ) : (
                <look.icon size={14} aria-hidden="true" />
              )}
              {currentItem.kind === "crossword" ? "Teka Silang Kata" : session.game.nameMs}
            </span>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">
              {SKILL_LABELS_BM[currentItem.skill] ?? currentItem.skill}
            </span>
          </div>

          {!savedAnswer && index === howToIndex && (
            <p className="quest-game-howto mb-4 rounded-xl px-3.5 py-2.5 text-xs font-semibold leading-relaxed sm:text-sm">
              <strong className="font-extrabold">Cara main: </strong>
              {session.game.howTo}
            </p>
          )}

          <h2 className="text-base font-extrabold leading-relaxed text-slate-900 sm:text-lg">
            <QuestText text={currentItem.prompt} />
          </h2>

          {currentItem.code && blankSlot && (
            <CodeWithBlank code={currentItem.code} slot={blankSlot} />
          )}
          {currentItem.code && !blankSlot && (
            <pre className="quest-editor mt-3.5 overflow-x-auto rounded-xl p-4 pt-9 font-mono text-xs leading-relaxed sm:text-sm">
              <code>{currentItem.code}</code>
            </pre>
          )}

          {/* Mekanik Permainan Interaktif */}
          <div className="mt-5">
            {currentItem.kind === "mcq" && (
              <div
                className={`grid gap-3 ${tiles ? "grid-cols-2" : ""}`}
                role="radiogroup"
                aria-label="Pilihan jawapan"
              >
                {currentItem.options.map((opt, oi) => {
                  const selected = mcqChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={!!savedAnswer}
                      onClick={() => {
                        questSfx.tap();
                        setMcqChoice(opt.id);
                      }}
                      className={`quest-3d-btn flex w-full cursor-pointer gap-3 p-3.5 text-sm focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default ${
                        tiles ? "min-h-28 flex-col items-center justify-center text-center" : "items-start text-left"
                      } ${
                        selected
                          ? "border-[#9f3cff] bg-purple-50 font-bold text-slate-950"
                          : "border-amber-200 bg-white text-slate-800 hover:border-purple-300"
                      }`}
                    >
                      <span
                        className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                          selected
                            ? "bg-[#9f3cff] text-white"
                            : "bg-amber-100 text-amber-950"
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="min-w-0 pt-0.5 leading-snug"><QuestText text={opt.text} /></span>
                    </button>
                  );
                })}
              </div>
            )}

          {currentItem.kind === "multi" && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#7c3415]">
                Pilih {currentItem.pick} jawapan yang betul ({multiChoices.length} dipilih):
              </p>
              {currentItem.options.map((opt) => {
                const checked = multiChoices.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    disabled={!!savedAnswer}
                    onClick={() => {
                      questSfx.tap();
                      setMultiChoices((prev) =>
                        prev.includes(opt.id)
                          ? prev.filter((x) => x !== opt.id)
                          : [...prev, opt.id],
                      );
                    }}
                    className={`quest-3d-btn flex w-full cursor-pointer items-start gap-3 p-3.5 text-left text-sm focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default ${
                      checked
                        ? "border-[#0f766e] bg-[#f0fdfa] font-bold text-stone-900"
                        : "border-[#d4b499] bg-[#fffdf9] text-stone-800"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border-2 text-xs font-extrabold ${
                        checked
                          ? "border-[#0f766e] bg-[#0f766e] text-white"
                          : "border-stone-400 bg-white"
                      }`}
                    >
                      {checked ? "✓" : ""}
                    </span>
                    <span className="min-w-0 leading-snug"><QuestText text={opt.text} /></span>
                  </button>
                );
              })}
            </div>
          )}

          {currentItem.kind === "order" && (
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-[#7c3415]">
                {session.game.id === "rank-order"
                  ? "Bina tangga dari yang pertama di atas. Tekan dua anak tangga untuk menukarnya, atau guna anak panah."
                  : "Tekan dua keping untuk menukar kedudukan, atau guna anak panah."}
              </p>
              {orderList.map((stepId, pos) => {
                const step = currentItem.steps.find((s) => s.id === stepId);
                if (!step) return null;
                const pickedForSwap = swapPick === pos;
                return (
                  <div
                    key={step.id}
                    style={{ "--step": pos } as CSSProperties}
                    className={`quest-order-row quest-3d-btn flex items-center gap-2.5 p-2.5 ${
                      pickedForSwap
                        ? "border-[#0f766e] bg-[#f0fdfa]"
                        : "border-[#d4b499] bg-[#fffdf9]"
                    }`}
                  >
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-200 font-mono text-xs font-extrabold text-amber-950">
                      {pos + 1}
                    </span>
                    <button
                      type="button"
                      disabled={!!savedAnswer}
                      onClick={() => {
                        if (swapPick === null) {
                          questSfx.tap();
                          setSwapPick(pos);
                        } else if (swapPick === pos) {
                          questSfx.tap();
                          setSwapPick(null);
                        } else {
                          questSfx.flip(true);
                          setOrderList((prev) => {
                            const copy = [...prev];
                            [copy[swapPick], copy[pos]] = [copy[pos], copy[swapPick]];
                            return copy;
                          });
                          setSwapPick(null);
                        }
                      }}
                      className="min-w-0 flex-1 cursor-pointer text-left font-mono text-xs font-semibold leading-snug text-stone-900 sm:text-sm disabled:cursor-default"
                    >
                      <QuestText text={step.text} />
                    </button>
                    {!savedAnswer && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Gerakkan blok ${pos + 1} ke atas`}
                          disabled={pos === 0}
                          onClick={() => {
                            questSfx.flip(true);
                            setOrderList((prev) => {
                              const copy = [...prev];
                              [copy[pos - 1], copy[pos]] = [copy[pos], copy[pos - 1]];
                              return copy;
                            });
                          }}
                          className="cursor-pointer rounded-lg border-2 border-[#d4b499] bg-white p-1.5 hover:bg-amber-50 disabled:opacity-35"
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Gerakkan blok ${pos + 1} ke bawah`}
                          disabled={pos === orderList.length - 1}
                          onClick={() => {
                            questSfx.flip(false);
                            setOrderList((prev) => {
                              const copy = [...prev];
                              [copy[pos + 1], copy[pos]] = [copy[pos], copy[pos + 1]];
                              return copy;
                            });
                          }}
                          className="cursor-pointer rounded-lg border-2 border-[#d4b499] bg-white p-1.5 hover:bg-amber-50 disabled:opacity-35"
                        >
                          <ArrowDown size={14} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {currentItem.kind === "match" && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#7c3415]">
                Tekan kad di sebelah kiri, kemudian tekan pasangannya di sebelah kanan (
                {Object.keys(matchPairs).length}/{currentItem.left.length} dipadankan):
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2.5">
                  {currentItem.left.map((l, li) => {
                    const pairedRight = matchPairs[l.id];
                    const active = matchLeft === l.id;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        disabled={!!savedAnswer}
                        onClick={() => {
                          questSfx.tap();
                          if (pairedRight) {
                            setMatchPairs((prev) => {
                              const next = { ...prev };
                              delete next[l.id];
                              return next;
                            });
                          }
                          setMatchLeft(active ? null : l.id);
                        }}
                        className={`quest-3d-btn flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left text-xs sm:text-sm ${
                          active
                            ? "border-[#0f766e] bg-[#f0fdfa] font-extrabold ring-3 ring-[#0f766e]/35"
                            : pairedRight
                              ? `${PAIR_COLOURS[li % PAIR_COLOURS.length]} font-semibold`
                              : "border-[#d4b499] bg-[#fffdf9]"
                        }`}
                      >
                        <span className="min-w-0 text-stone-900"><QuestText text={l.text} /></span>
                        <span className="shrink-0 rounded-full bg-amber-200 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-950">
                          {pairedRight ? `#${li + 1}` : "Pilih"}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2.5">
                  {currentItem.right.map((r) => {
                    const ownerEntry = Object.entries(matchPairs).find(
                      ([, rid]) => rid === r.id,
                    );
                    const ownerIdx = ownerEntry
                      ? currentItem.left.findIndex((l) => l.id === ownerEntry[0])
                      : -1;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        disabled={!!savedAnswer}
                        onClick={() => {
                          if (matchLeft) {
                            questSfx.flip(true);
                            setMatchPairs((prev) => {
                              const next: Record<string, string> = {};
                              for (const [k, v] of Object.entries(prev)) {
                                if (v !== r.id && k !== matchLeft) next[k] = v;
                              }
                              next[matchLeft] = r.id;
                              return next;
                            });
                            setMatchLeft(null);
                          } else if (ownerEntry) {
                            questSfx.tap();
                            setMatchPairs((prev) => {
                              const next = { ...prev };
                              delete next[ownerEntry[0]];
                              return next;
                            });
                          }
                        }}
                        className={`quest-3d-btn flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left text-xs sm:text-sm ${
                          ownerIdx >= 0
                            ? `${PAIR_COLOURS[ownerIdx % PAIR_COLOURS.length]} font-semibold`
                            : matchLeft
                              ? "border-dashed border-[#0f766e] bg-[#fffdf9]"
                              : "border-[#d4b499] bg-[#fffdf9]"
                        }`}
                      >
                        <span className="min-w-0 text-stone-900"><QuestText text={r.text} /></span>
                        {ownerIdx >= 0 && (
                          <span className="shrink-0 rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                            #{ownerIdx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {currentItem.kind === "sort" && (
            <div className="space-y-4">
              <p className="text-xs font-bold text-[#7c3415]">
                Tekan kad di dalam dulang, kemudian tekan bakul kategori yang sepadan (
                {Object.keys(sortPlacement).length}/{currentItem.cards.length} diasingkan):
              </p>

              <div className="flex flex-wrap gap-2 rounded-xl border-2 border-dashed border-[#c2783e]/60 bg-[#fff8ea]/80 p-3">
                {currentItem.cards.filter((c) => !sortPlacement[c.id]).length === 0 ? (
                  <span className="text-xs font-semibold text-[#7c3415]">
                    Semua kad telah dimasukkan ke dalam bakul! Tekan mana-mana kad di dalam bakul jika mahu memindahkannya.
                  </span>
                ) : (
                  currentItem.cards
                    .filter((c) => !sortPlacement[c.id])
                    .map((card) => {
                      const active = sortPick === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          disabled={!!savedAnswer}
                          onClick={() => {
                            questSfx.tap();
                            setSortPick(active ? null : card.id);
                          }}
                          className={`quest-3d-btn cursor-pointer px-3 py-2 text-left text-xs font-bold sm:text-sm ${
                            active
                              ? "quest-3d-btn-primary"
                              : "border-[#d4b499] bg-white text-stone-900"
                          }`}
                        >
                          <QuestText text={card.text} />
                        </button>
                      );
                    })
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {currentItem.buckets.map((b) => {
                  const inside = currentItem.cards.filter(
                    (c) => sortPlacement[c.id] === b.id,
                  );
                  return (
                    <div
                      key={b.id}
                      className={`rounded-xl border-2 p-3.5 transition-colors duration-150 ${
                        sortPick
                          ? "border-[#0f766e] bg-[#f0fdfa]/70"
                          : "border-[#c2783e] bg-[#fffdf9]"
                      }`}
                    >
                      <button
                        type="button"
                        disabled={!!savedAnswer || !sortPick}
                        onClick={() => {
                          if (!sortPick) return;
                          questSfx.flip(true);
                          setSortPlacement((prev) => ({ ...prev, [sortPick]: b.id }));
                          setSortPick(null);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 border-b border-amber-300/70 pb-2 text-left text-sm font-extrabold text-stone-900 disabled:cursor-default"
                      >
                        <span>{b.label}</span>
                        <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-extrabold text-amber-950">
                          {sortPick ? "Letak Sini +" : inside.length}
                        </span>
                      </button>
                      <div className="mt-2.5 flex min-h-10 flex-wrap gap-1.5">
                        {inside.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            disabled={!!savedAnswer}
                            onClick={() => {
                              questSfx.tap();
                              setSortPick((prev) => (prev === c.id ? null : c.id));
                            }}
                            className={`cursor-pointer rounded-lg border-2 px-2.5 py-1.5 text-left text-xs font-bold ${
                              sortPick === c.id
                                ? "border-[#0f766e] bg-[#0f766e] text-white"
                                : "border-emerald-500 bg-emerald-50 text-emerald-950"
                            }`}
                          >
                            <QuestText text={c.text} />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {currentItem.kind === "input" && (
            <div className="max-w-md space-y-2">
              {!hasBlank && (
                <>
                  <label
                    htmlFor={`quest-input-${currentItem.id}`}
                    className="block text-xs font-extrabold text-[#7c3415]"
                  >
                    Jawapan anda
                  </label>
                  {answerInput}
                </>
              )}
              {currentItem.caseSensitive && (
                <p id={`quest-input-case-${currentItem.id}`} className="text-xs font-semibold text-[#7c3415]">
                  Huruf besar dan huruf kecil diambil kira.
                </p>
              )}
            </div>
          )}

          {tracing && !savedAnswer && (
            <TraceTable key={currentItem.id} names={tracedNames(currentItem.code)} />
          )}

          {currentItem.kind === "bug" && (
            <div className="space-y-2" role="radiogroup" aria-label="Tekan baris yang mengandungi ralat">
              <p className="mb-2 text-xs font-bold text-[#7c3415]">
                Kesan ralat! Tekan SATU baris yang mengandungi kesilapan di bawah:
              </p>
              {currentItem.lines.map((line, li) => {
                const picked = bugLine === li;
                return (
                  <button
                    key={li}
                    type="button"
                    role="radio"
                    aria-checked={picked}
                    disabled={!!savedAnswer}
                    onClick={() => {
                      questSfx.tap();
                      setBugLine(li);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left font-mono text-xs transition-colors duration-120 sm:text-sm ${
                      picked
                        ? "border-red-600 bg-red-50 font-extrabold text-red-950 shadow-sm"
                        : "border-stone-700 bg-stone-900 text-stone-100 hover:border-amber-400"
                    }`}
                  >
                    <span
                      className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                        picked ? "bg-red-600 text-white" : "bg-stone-800 text-stone-400"
                      }`}
                    >
                      {li + 1}
                    </span>
                    <span className="min-w-0 flex-1 whitespace-pre-wrap">{line}</span>
                    {picked && <Bug size={17} className="shrink-0 text-red-600" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          {currentItem.kind === "crossword" && (
            <CrosswordBoard
              item={currentItem}
              cells={crosswordCells}
              result={savedAnswer?.result}
              onChange={(cells) => {
                setCrosswordCells(cells);
                setConfirmGaps(false);
                writeDraft(session.attemptId, cells);
              }}
            />
          )}

          {currentItem.kind === "binary" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#c2783e] bg-[#fff8ea] px-4 py-2.5 text-sm">
                <span className="font-bold text-stone-800">
                  Sasaran Perpuluhan:{" "}
                  <strong className="font-mono text-lg text-[#0f766e]">
                    {currentItem.target}₁₀
                  </strong>
                </span>
                <span className="font-mono text-xs font-bold text-stone-600">
                  Suis Perduaan: <strong className="text-stone-900">{bitsValue}₂</strong>
                </span>
              </div>
              <div
                className="grid gap-1.5 sm:gap-2.5"
                style={{
                  gridTemplateColumns: `repeat(${currentItem.bits > 6 ? 4 : currentItem.bits}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: currentItem.bits }).map((_, bi) => {
                  const weight = 2 ** (currentItem.bits - 1 - bi);
                  const on = bitsValue[bi] === "1";
                  return (
                    <button
                      key={bi}
                      type="button"
                      disabled={!!savedAnswer}
                      aria-pressed={on}
                      aria-label={`Nilai tempat ${weight} (${on ? "1, HIDUP" : "0, MATI"})`}
                      onClick={() => {
                        questSfx.flip(!on);
                        setBitsValue((prev) => {
                          const chars = prev.split("");
                          chars[bi] = chars[bi] === "1" ? "0" : "1";
                          return chars.join("");
                        });
                      }}
                      className={`quest-3d-btn flex cursor-pointer flex-col items-center justify-center px-1 py-3 focus-visible:outline-2 focus-visible:outline-ring ${
                        on
                          ? "quest-3d-btn-emerald"
                          : "border-[#c2783e] bg-[#fffdf9] text-stone-800"
                      }`}
                    >
                      {on ? (
                        <Lightbulb size={24} className="fill-yellow-200" aria-hidden="true" />
                      ) : (
                        <LightbulbOff size={24} className="opacity-45" aria-hidden="true" />
                      )}
                      <span className="mt-1 text-xs font-bold">
                        2<sup>{currentItem.bits - 1 - bi}</sup> = {weight}
                      </span>
                      <span className="mt-1 font-mono text-2xl font-extrabold">
                        {on ? "1" : "0"}
                      </span>
                      <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                        {on ? "HIDUP" : "MATI"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">
            {error}
          </p>
        )}

        {/* Butang Semak 3D ATAU Maklum Balas Pengajaran */}
        {!savedAnswer && currentItem.kind === "crossword" ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#d4a373]/50 pt-4">
            <span className="text-xs font-bold text-[#7c3415]" role="status">
              {confirmGaps
                ? `Masih ada ${emptySquares(currentItem, crosswordCells)} kotak kosong. Tekan sekali lagi untuk hantar.`
                : "Kemajuan anda disimpan pada peranti ini."}
            </span>
            <button
              type="button"
              disabled={!readyToSubmit || submitting}
              onClick={() => handleCheck(null)}
              className="quest-3d-btn quest-3d-btn-primary inline-flex cursor-pointer items-center gap-1.5 px-5 py-2.5 text-xs font-extrabold disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              {submitting ? (
                <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 size={15} aria-hidden="true" />
              )}
              {confirmGaps ? "Hantar Juga" : "Semak Teka Silang Kata"}
            </button>
          </div>
        ) : !savedAnswer ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#d4a373]/50 pt-4">
            <span className="text-xs font-bold text-[#7c3415]">
              Sudah sedia? Kunci jawapan anda:
            </span>
            <div className="grid w-full gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
              <button
                type="button"
                disabled={!readyToSubmit || submitting}
                onClick={() => handleCheck("unsure")}
                className="quest-3d-btn quest-3d-btn-gold inline-flex cursor-pointer items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-extrabold disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                <HelpCircle size={15} aria-hidden="true" />
                Cuba Jawab (Kurang Pasti)
              </button>
              <button
                type="button"
                disabled={!readyToSubmit || submitting}
                onClick={() => handleCheck("sure")}
                className="quest-3d-btn quest-3d-btn-primary inline-flex cursor-pointer items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-extrabold disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                {submitting ? (
                  <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={15} aria-hidden="true" />
                )}
                Kunci Jawapan (Yakin!)
              </button>
            </div>
          </div>
        ) : (
          <FeedbackBanner
            result={savedAnswer.result}
            look={currentItem.kind === "crossword" ? null : look}
            isLast={index === totalCount - 1}
            allAnswered={allAnswered}
            onNext={() => {
              questSfx.tap();
              if (allAnswered && index === totalCount - 1) {
                openSummaryWithSound();
              } else {
                const nextUnanswered = session.items.findIndex(
                  (it, idx) => idx > index && !(it.id in session.answered),
                );
                setIndex(
                  nextUnanswered >= 0
                    ? nextUnanswered
                    : Math.min(totalCount - 1, index + 1),
                );
              }
            }}
            onShowResults={openSummaryWithSound}
          />
        )}
      </article>
      </div>
    </div>
  );
}

function FeedbackBanner({
  result,
  look,
  isLast,
  allAnswered,
  onNext,
  onShowResults,
}: {
  result: GradeResult;
  look: { right: string; miss: string } | null;
  isLast: boolean;
  allAnswered: boolean;
  onNext: () => void;
  onShowResults: () => void;
}) {
  const tone = result.correct
    ? "border-emerald-500 bg-emerald-50 text-emerald-950"
    : result.score > 0
      ? "border-amber-500 bg-amber-50 text-amber-950"
      : "border-orange-400 bg-orange-50 text-stone-900";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mt-6 rounded-xl border-2 p-4 shadow-xs ${tone}`}
    >
      <div className="flex items-start gap-3">
        {result.correct ? (
          <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
        ) : result.score > 0 ? (
          <ShieldAlert size={24} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
        ) : (
          <XCircle size={24} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />
        )}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="text-sm font-extrabold sm:text-base">
            {result.correct
              ? look?.right ?? "Mantap! Semua istilah betul!"
              : result.score > 0
                ? `Hampir Tepat! Separa Betul (${Math.round(result.score * 100)}%)`
                : look?.miss ?? "Belum tepat. Semak penerangan ini:"}
          </div>
          {!result.correct && (
            <p className="text-xs sm:text-sm">
              {result.words ? (
                <span className="font-bold">{result.solution} istilah betul. Semak yang merah di atas.</span>
              ) : (
                <>
                  <span className="font-bold">Jawapan Sebenar: </span>
                  <span className="font-mono font-semibold"><QuestText text={result.solution} /></span>
                </>
              )}
            </p>
          )}
          <p className="text-xs leading-relaxed sm:text-sm">
            <QuestText text={result.explanation} />
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2.5">
        {allAnswered && (
          <button
            type="button"
            onClick={onShowResults}
            className="quest-3d-btn quest-3d-btn-emerald inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-extrabold sm:text-sm"
          >
            Tebus Bintang & Skor!
            <Award size={16} aria-hidden="true" />
          </button>
        )}
        {(!allAnswered || !isLast) && (
          <button
            type="button"
            onClick={onNext}
            className="quest-3d-btn quest-3d-btn-primary inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-extrabold sm:text-sm"
          >
            Soalan Seterusnya
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

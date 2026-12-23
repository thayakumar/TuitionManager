"use client";

import { useEffect, useRef } from "react";
import { Crown, MapPin } from "lucide-react";
import type { StudentMapPayload } from "@/lib/review/service";
import { LevelPuck3D, StarTrio3D, TreasureChest3D } from "./quest-art";
import type { QuestTheme } from "./quest-themes";

type Checkpoint = NonNullable<StudentMapPayload["curriculum"]>["chapters"][number]["checkpoints"][number];

/** Horizontal place of each level, in percent. Two on the left, then two on the right. */
const LANES = [18, 31, 82, 69];
const lane = (i: number) => LANES[i % LANES.length];

/** One curve through the centre of rows 0..last. Every row is 100 units tall. */
export function trailPath(last: number): string {
  let d = `M ${lane(0)} 50`;
  for (let i = 1; i <= last; i++) {
    const y = i * 100 + 50;
    d += ` C ${lane(i - 1)} ${y - 45}, ${lane(i)} ${y - 55}, ${lane(i)} ${y}`;
  }
  return d;
}

/** The levels of one chapter, top to bottom, joined by one winding trail. */
export function LevelPath({
  checkpoints,
  theme,
  passPercent,
  loadingId,
  onStart,
}: {
  checkpoints: Checkpoint[];
  theme: QuestTheme;
  passPercent: number;
  loadingId: string | null;
  onStart: (checkpointId: string) => void;
}) {
  const currentRef = useRef<HTMLLIElement>(null);
  const current = checkpoints.findIndex((c) => c.unlocked && !c.passed);
  const reached = current >= 0 ? current : checkpoints.filter((c) => c.passed).length - 1;
  const rows = checkpoints.length;

  useEffect(() => {
    // Open on the level to play next, or at the top when that is where it is.
    if (current > 1) currentRef.current?.scrollIntoView({ block: "center" });
    else window.scrollTo({ top: 0 });
  }, [current]);

  return (
    <div className="relative mx-auto max-w-3xl">
      <svg
        aria-hidden="true"
        viewBox={`0 0 100 ${rows * 100}`}
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        strokeLinecap="round"
      >
        {[
          { d: trailPath(rows - 1), stroke: theme.trail.edge, width: 22, opacity: 0.55 },
          { d: trailPath(rows - 1), stroke: theme.trail.base, width: 15, opacity: 0.95 },
          ...(reached > 0 ? [{ d: trailPath(reached), stroke: theme.trail.walked, width: 15, opacity: 1 }] : []),
          { d: trailPath(rows - 1), stroke: theme.trail.edge, width: 3, dash: "1 13", opacity: 0.7 },
        ].map((p, i) => (
          <path
            key={i}
            d={p.d}
            stroke={p.stroke}
            strokeWidth={p.width}
            strokeDasharray={"dash" in p ? p.dash : undefined}
            opacity={p.opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <ol className="relative">
        {checkpoints.map((cp, i) => {
          const x = lane(i);
          const onLeft = x < 50;
          const isCurrent = i === current;
          const variant = !cp.unlocked ? "locked" : cp.passed ? "purple" : "coral";
          return (
            <li
              key={cp.checkpointId}
              ref={isCurrent ? currentRef : undefined}
              className="relative h-[8.75rem] sm:h-36"
            >
              <span
                aria-hidden="true"
                className="quest-sprite absolute size-9 sm:size-12"
                style={{
                  [onLeft ? "right" : "left"]: `${(i * 7) % 12}%`,
                  bottom: "-1.1rem",
                }}
              >
                {theme.sprites[i % 2]}
              </span>
              <button
                type="button"
                disabled={!cp.unlocked || loadingId === cp.checkpointId}
                onClick={() => onStart(cp.checkpointId)}
                className="quest-step-node group absolute inset-0 w-full cursor-pointer text-left focus-visible:rounded-2xl focus-visible:outline-3 focus-visible:outline-amber-300 disabled:cursor-not-allowed"
              >
                <span
                  className="absolute top-1/2 flex w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:w-36"
                  style={{ left: `${x}%` }}
                >
                  {isCurrent && (
                    <span className="quest-pin-marker absolute -top-7 z-20 inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-amber-950 bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-amber-950 shadow-md">
                      <MapPin size={12} aria-hidden="true" />
                      Anda di sini
                    </span>
                  )}
                  <span className="relative flex h-20 w-full items-center justify-center">
                    <img
                      src={theme.stone}
                      alt=""
                      draggable={false}
                      className={`pointer-events-none absolute inset-x-0 top-1 mx-auto w-full select-none object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.28)] ${
                        cp.unlocked ? "" : "saturate-50"
                      }`}
                    />
                    <span className="relative z-10 flex -translate-y-1.5 items-center">
                      <LevelPuck3D
                        number={i + 1}
                        variant={variant}
                        isCurrent={isCurrent}
                        loading={loadingId === cp.checkpointId}
                        size="md"
                      />
                      {cp.boss && (
                        <span className="-ml-3 translate-y-2">
                          <TreasureChest3D
                            state={!cp.unlocked ? "locked" : cp.passed ? "opened" : "ready"}
                            size={42}
                          />
                        </span>
                      )}
                    </span>
                  </span>
                  {cp.unlocked && (
                    <span className="relative z-10 -mt-1">
                      <StarTrio3D stars={cp.stars} size={17} />
                    </span>
                  )}
                </span>

                <span
                  className={`absolute top-1/2 block max-w-80 -translate-y-1/2 rounded-2xl border-2 px-3 py-2 shadow-md transition-transform duration-150 group-enabled:group-hover:scale-[1.02] ${
                    onLeft ? "mr-auto" : "ml-auto"
                  } ${
                    !cp.unlocked
                      ? "border-white/35 bg-slate-900/80 text-slate-100"
                      : cp.boss
                        ? "border-amber-300 bg-gradient-to-b from-[#fffef5] to-[#fde68a] text-amber-950"
                        : "border-white bg-white/95 text-slate-900"
                  }`}
                  style={
                    onLeft
                      ? { left: `calc(${x}% + 4.1rem)`, right: 0 }
                      : { right: `calc(${100 - x}% + 4.1rem)`, left: 0 }
                  }
                >
                  <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-extrabold">
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-mono ${
                        !cp.unlocked
                          ? "bg-slate-600 text-white"
                          : cp.passed
                            ? "bg-[#7d1fe8] text-white"
                            : "bg-[#d41647] text-white"
                      }`}
                    >
                      {cp.boss && <Crown size={11} aria-hidden="true" />}
                      {cp.code}
                    </span>
                    <span className={cp.unlocked ? "text-sky-900" : "text-slate-200"}>
                      {cp.gameNameMs}
                    </span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-xs font-extrabold leading-snug sm:text-sm">
                    {cp.title}
                  </span>
                  <span
                    className={`mt-0.5 block text-[11px] font-bold tabular-nums ${
                      !cp.unlocked ? "text-slate-300" : cp.passed ? "text-purple-800" : "text-rose-700"
                    }`}
                  >
                    {!cp.unlocked
                      ? "Terkunci"
                      : cp.bestScore !== null
                        ? cp.passed
                          ? `Terbaik ${cp.bestScore}%`
                          : `Terbaik ${cp.bestScore}%, perlu ${passPercent}%`
                        : cp.inProgressAttemptId
                          ? "Sambung cabaran"
                          : "Mula!"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import {
  Bug,
  BugOff,
  Check,
  Eye,
  Flag,
  Footprints,
  Grid3x3,
  Lightbulb,
  LightbulbOff,
  Link2,
  Lock,
  LockOpen,
  Package,
  PackageCheck,
  PersonStanding,
  Plus,
  Puzzle,
  SquareTerminal,
  TrendingUp,
  Unlink,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ClientItem, GameId, GradeResult } from "@/lib/review/types";

/** What makes each game look and sound like itself. The rules live in lib/review/games.ts. */
type GameLook = {
  icon: LucideIcon;
  /** Progress token before and after a correct answer. */
  todo: LucideIcon;
  done: LucideIcon;
  /** Name of the progress strip, and what one finished question is called. */
  strip: string;
  right: string;
  miss: string;
};

export const GAME_LOOK: Record<GameId, GameLook> = {
  "recall-blast": { icon: Zap, todo: Zap, done: Zap, strip: "Tenaga ingatan", right: "Zap! Ingatan anda bercahaya!", miss: "Tenaga turun sekejap. Baca penerangan dan cas semula." },
  "odd-one-out": { icon: Eye, todo: Eye, done: Check, strip: "Yang ganjil dijumpai", right: "Mata tajam! Yang ganjil sudah dijumpai.", miss: "Ia menyamar dengan baik. Lihat apa yang dikongsi oleh yang lain." },
  "group-sort": { icon: PackageCheck, todo: Package, done: PackageCheck, strip: "Bakul siap", right: "Semua masuk bakul yang betul!", miss: "Ada kad tersalah bakul. Semak ciri setiap kumpulan." },
  "match-up": { icon: Link2, todo: Unlink, done: Link2, strip: "Pasangan bertaut", right: "Klik! Semua bertaut.", miss: "Ada pasangan yang belum serasi. Cuba baca maksudnya semula." },
  "bit-flipper": { icon: Lightbulb, todo: LightbulbOff, done: Lightbulb, strip: "Mentol menyala", right: "Mentol menyala! Nilai bit tepat.", miss: "Litar belum lengkap. Jumlahkan nilai tempat sekali lagi." },
  "conversion-sprint": { icon: PersonStanding, todo: Flag, done: Flag, strip: "Trek larian", right: "Satu pusingan lagi ditamatkan!", miss: "Tersandung sedikit. Semak jalan kira di bawah." },
  "rank-order": { icon: TrendingUp, todo: TrendingUp, done: Check, strip: "Anak tangga", right: "Tangga tersusun kemas!", miss: "Ada anak tangga yang tertukar. Bandingkan satu demi satu." },
  parsons: { icon: Puzzle, todo: Puzzle, done: Puzzle, strip: "Kepingan kod", right: "Kepingan kod bercantum!", miss: "Kod belum bercantum. Fikir apa yang mesti berlaku dahulu." },
  "trace-predict": { icon: Footprints, todo: Footprints, done: Footprints, strip: "Jejak langkah", right: "Ramalan tepat! Jejak anda betul.", miss: "Jejak terputus. Catat nilai setiap pemboleh ubah pada setiap langkah." },
  "bug-hunt": { icon: Bug, todo: Bug, done: BugOff, strip: "Pepijat ditangkap", right: "Tangkap! Seekor pepijat kurang.", miss: "Pepijat terlepas. Lihat di mana ia bersembunyi." },
  "code-complete": { icon: SquareTerminal, todo: SquareTerminal, done: Check, strip: "Baris kod lengkap", right: "Kod lengkap dan boleh dilaksanakan!", miss: "Masih ada ruang yang belum betul. Semak sintaksnya." },
  "escape-room": { icon: LockOpen, todo: Lock, done: LockOpen, strip: "Kunci dibuka", right: "Klak! Satu kunci terbuka.", miss: "Kunci ini masih ketat. Penerangan di bawah ialah petunjuknya." },
};

type Answered = Record<string, { result: GradeResult }>;

/** Progress in the language of the game: locks, bulbs, bugs, stairs or a running track. */
export function GameStrip({
  game,
  items,
  answered,
  index,
  onPick,
}: {
  game: GameId;
  items: ClientItem[];
  answered: Answered;
  index: number;
  onPick: (index: number) => void;
}) {
  const look = GAME_LOOK[game];
  const right = items.filter((it) => answered[it.id]?.result.correct).length;
  const stairs = game === "rank-order";
  const track = game === "conversion-sprint" || game === "trace-predict";
  return (
    <div className="quest-game-strip px-2.5 pt-2 pb-2.5 sm:px-3">
      <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-extrabold">
        <span className="tabular-nums">
          Soalan {index + 1} / {items.length}
        </span>
        <span className="tabular-nums">
          {look.strip}: {right}
        </span>
      </div>
      <div
        className={`relative grid items-end gap-1 ${track ? "quest-strip-track" : ""}`}
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        role="list"
        aria-label="Senarai soalan"
      >
        {items.map((it, i) => {
          const result = answered[it.id]?.result;
          const state = !result ? "todo" : result.correct ? "right" : result.score > 0 ? "part" : "miss";
          const Icon =
            it.kind === "crossword" ? Grid3x3 : state === "right" ? look.done : i === index && track ? look.icon : look.todo;
          const label = !result ? "" : result.correct ? " (betul)" : result.score > 0 ? " (separa betul)" : " (belum betul)";
          return (
            <div key={it.id} role="listitem" className="min-w-0">
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-current={i === index ? "step" : undefined}
                aria-label={`${it.kind === "crossword" ? "Teka silang kata" : `Soalan ${i + 1}`}${label}`}
                data-state={state}
                className="quest-token flex w-full cursor-pointer items-center justify-center focus-visible:outline-3 focus-visible:outline-amber-300"
                style={stairs ? { height: `${1.6 + (i / Math.max(1, items.length - 1)) * 1.3}rem` } : undefined}
              >
                <Icon size={15} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Code with its single blank filled by `slot`, so the answer is typed where it belongs. */
export function CodeWithBlank({ code, slot }: { code: string; slot: ReactNode }) {
  const [before, after] = splitBlank(code)!;
  return (
    <div className="quest-editor mt-3.5 rounded-xl p-4 pt-9 font-mono text-xs leading-loose [overflow-wrap:anywhere] sm:text-sm">
      <span className="whitespace-pre-wrap">{before}</span>
      {slot}
      <span className="whitespace-pre-wrap">{after}</span>
    </div>
  );
}

/** The code around a single blank (three or more underscores), or null when there is not exactly one. */
export function splitBlank(code: string | undefined): [string, string] | null {
  const parts = code?.split(/_{3,}/) ?? [];
  return parts.length === 2 ? [parts[0], parts[1]] : null;
}

/** Names that the program gives a value, for the headings of the trace table. */
export function tracedNames(code: string | undefined): string[] {
  const names = new Set<string>();
  for (const line of (code ?? "").split("\n")) {
    const m = /^\s*(?:\d+\.\s+)?(?:for\s+([A-Za-z_]\w*)\s+in\b|([A-Za-z_]\w*)\s*(?:[+\-*/%]?=)(?!=))/.exec(line);
    const name = m?.[1] ?? m?.[2];
    if (name) names.add(name);
  }
  return [...names].slice(0, 4);
}

/** Scratch paper for tracing. It is never graded and never sent. */
export function TraceTable({ names }: { names: string[] }) {
  const heads = names.length ? names : ["", "", ""];
  const [rows, setRows] = useState(3);
  return (
    <details className="quest-scratch mt-4 rounded-xl border-2 p-3 [overflow-wrap:normal]">
      <summary className="cursor-pointer text-xs font-extrabold sm:text-sm">
        Buka jadual semakan meja (kertas conteng, tidak dinilai)
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-64 border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-10 p-1 text-left text-[11px] font-bold">Langkah</th>
              {heads.map((name, c) => (
                <th key={c} className="p-1">
                  <input
                    defaultValue={name}
                    placeholder="nama"
                    aria-label={`Nama pemboleh ubah ${c + 1}`}
                    className="w-full rounded-md border border-slate-400 bg-white px-1.5 py-1 text-center font-mono text-base font-bold text-slate-900 sm:text-sm"
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, r) => (
              <tr key={r}>
                <td className="p-1 text-center font-mono text-xs font-bold">{r + 1}</td>
                {heads.map((_, c) => (
                  <td key={c} className="p-1">
                    <input
                      aria-label={`Langkah ${r + 1}, lajur ${c + 1}`}
                      autoComplete="off"
                      className="w-full rounded-md border border-slate-300 bg-white px-1.5 py-1 text-center font-mono text-base text-slate-900 sm:text-sm"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        onClick={() => setRows((n) => Math.min(20, n + 1))}
        className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-400 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800"
      >
        <Plus size={13} aria-hidden="true" />
        Tambah langkah
      </button>
    </details>
  );
}

/** One colour per matched pair, so each pair can be seen at a glance. */
export const PAIR_COLOURS = [
  "border-sky-600 bg-sky-100 text-sky-950",
  "border-fuchsia-600 bg-fuchsia-100 text-fuchsia-950",
  "border-amber-600 bg-amber-100 text-amber-950",
  "border-emerald-600 bg-emerald-100 text-emerald-950",
  "border-rose-600 bg-rose-100 text-rose-950",
  "border-indigo-600 bg-indigo-100 text-indigo-950",
];

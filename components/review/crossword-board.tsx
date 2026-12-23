"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eraser } from "lucide-react";
import type { ClientItem, GradeResult } from "@/lib/review/types";

export type ClientCrossword = Extract<ClientItem, { kind: "crossword" }>;
/** "row,col" -> one letter. */
export type CrosswordCells = Record<string, string>;
type Entry = ClientCrossword["entries"][number];

const BAR_BUTTON =
  "flex h-9 w-11 cursor-pointer items-center justify-center rounded-lg bg-white text-purple-900 hover:bg-purple-100";

const DIR_MS = { across: "Melintang", down: "Menegak" } as const;

function cellKeys(entry: Entry): string[] {
  return Array.from({ length: entry.length }, (_, i) =>
    entry.dir === "across" ? `${entry.row},${entry.col + i}` : `${entry.row + i},${entry.col}`,
  );
}

export function wordsFromCells(item: ClientCrossword, cells: CrosswordCells): Record<string, string> {
  // Empty squares become "_" so a half-filled word cannot match by accident.
  return Object.fromEntries(
    item.entries.map((e) => {
      const letters = cellKeys(e).map((k) => cells[k] ?? "");
      return [e.id, letters.some(Boolean) ? letters.map((l) => l || "_").join("") : ""];
    }),
  );
}

export function cellsFromWords(item: ClientCrossword, words: Record<string, string>): CrosswordCells {
  const cells: CrosswordCells = {};
  for (const e of item.entries)
    cellKeys(e).forEach((k, i) => {
      const letter = (words[e.id] ?? "")[i];
      if (letter && letter !== "_") cells[k] = letter;
    });
  return cells;
}

export function emptySquares(item: ClientCrossword, cells: CrosswordCells): number {
  return new Set(item.entries.flatMap(cellKeys).filter((k) => !cells[k])).size;
}

export function CrosswordBoard({
  item,
  cells,
  onChange,
  result,
}: {
  item: ClientCrossword;
  cells: CrosswordCells;
  onChange: (cells: CrosswordCells) => void;
  /** Set once graded: the board becomes read-only and shows each word's result. */
  result?: GradeResult;
}) {
  const [active, setActive] = useState<{ id: string; at: number }>({
    id: item.entries[0]?.id ?? "",
    at: 0,
  });
  const inputs = useRef(new Map<string, HTMLInputElement>());

  const grid = useMemo(() => {
    const at = new Map<string, { across?: Entry; down?: Entry; number?: number }>();
    for (const e of item.entries)
      cellKeys(e).forEach((k, i) => {
        const cell = at.get(k) ?? {};
        cell[e.dir] = e;
        if (i === 0) cell.number = e.number;
        at.set(k, cell);
      });
    return at;
  }, [item]);

  useEffect(() => {
    setActive({ id: item.entries[0]?.id ?? "", at: 0 });
  }, [item]);

  const entry = item.entries.find((e) => e.id === active.id) ?? item.entries[0];
  if (!entry) return null;
  const activeKeys = cellKeys(entry);
  const inWord = new Set(activeKeys);

  function go(next: Entry, at: number, focus = true) {
    const keys = cellKeys(next);
    const pos = Math.max(0, Math.min(keys.length - 1, at));
    setActive({ id: next.id, at: pos });
    if (focus) inputs.current.get(keys[pos])?.focus();
  }

  function goWord(step: 1 | -1) {
    const i = item.entries.findIndex((e) => e.id === entry!.id);
    const next = item.entries[(i + step + item.entries.length) % item.entries.length];
    const firstEmpty = cellKeys(next).findIndex((k) => !cells[k]);
    go(next, Math.max(0, firstEmpty));
  }

  /** Select the word under a square, keeping the direction when both words cross here. */
  function selectAt(k: string, toggle: boolean) {
    const cell = grid.get(k);
    if (!cell) return;
    let dir = entry!.dir;
    if (toggle && cell.across && cell.down) dir = dir === "across" ? "down" : "across";
    const next = cell[dir] ?? cell.across ?? cell.down!;
    setActive({ id: next.id, at: cellKeys(next).indexOf(k) });
  }

  function type(k: string, raw: string) {
    const letters = raw.toUpperCase().replace(/[^A-Z]/g, "");
    const before = cells[k] ?? "";
    // The square may hold the old letter plus the new one: keep the new one.
    const letter =
      letters.length > 1 && before ? letters.replace(before, "").slice(-1) : letters.slice(-1);
    if (raw && !letters) return;
    const next = { ...cells };
    if (letter) next[k] = letter;
    else delete next[k];
    onChange(next);
    if (letter) {
      const pos = activeKeys.indexOf(k);
      if (pos >= 0 && pos < activeKeys.length - 1) go(entry!, pos + 1);
    }
  }

  function onKey(k: string, ev: React.KeyboardEvent<HTMLInputElement>) {
    const [row, col] = k.split(",").map(Number);
    const move = (r: number, c: number, dir: "across" | "down") => {
      ev.preventDefault();
      const target = `${row + r},${col + c}`;
      const cell = grid.get(target);
      if (!cell) return;
      const next = cell[dir] ?? cell.across ?? cell.down!;
      go(next, cellKeys(next).indexOf(target));
    };
    if (ev.key === "ArrowRight") move(0, 1, "across");
    else if (ev.key === "ArrowLeft") move(0, -1, "across");
    else if (ev.key === "ArrowDown") move(1, 0, "down");
    else if (ev.key === "ArrowUp") move(-1, 0, "down");
    else if (ev.key === "Enter") {
      ev.preventDefault();
      goWord(1);
    } else if (ev.key === "Backspace" && !cells[k]) {
      const pos = activeKeys.indexOf(k);
      if (pos > 0) {
        ev.preventDefault();
        const next = { ...cells };
        delete next[activeKeys[pos - 1]];
        onChange(next);
        go(entry!, pos - 1);
      }
    }
  }

  const sizes = (e: Entry) => e.parts.join(", ");
  const wrongSquares = new Set<string>();
  const rightSquares = new Set<string>();
  if (result?.words)
    for (const e of item.entries)
      for (const k of cellKeys(e)) (result.words[e.id]?.correct ? rightSquares : wrongSquares).add(k);

  return (
    <div className="space-y-4">
      {!result && (
        <div className="sticky top-[5.6rem] md:top-[4.5rem] z-20 rounded-xl border-2 border-purple-300 bg-purple-50 p-2 shadow-sm sm:flex sm:items-center sm:gap-2">
          <p className="min-w-0 px-1 text-sm font-semibold leading-snug text-purple-950 sm:flex-1" aria-live="polite">
            <span className="mr-1.5 font-extrabold">
              {entry.number} {DIR_MS[entry.dir]}
            </span>
            {entry.clue} <span className="whitespace-nowrap text-purple-800">({sizes(entry)})</span>
          </p>
          <div className="mt-1.5 flex shrink-0 justify-end gap-1.5 sm:mt-0">
            <button type="button" onClick={() => goWord(-1)} aria-label="Petunjuk sebelumnya" className={BAR_BUTTON}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                const next = { ...cells };
                // Keep letters that belong to a finished crossing word.
                for (const k of activeKeys) {
                  const cell = grid.get(k)!;
                  const other = entry.dir === "across" ? cell.down : cell.across;
                  if (!other || cellKeys(other).some((x) => !cells[x])) delete next[k];
                }
                onChange(next);
                go(entry, 0);
              }}
              aria-label="Padam perkataan ini"
              title="Padam perkataan ini"
              className={BAR_BUTTON}
            >
              <Eraser size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => goWord(1)} aria-label="Petunjuk seterusnya" className={BAR_BUTTON}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto pb-1">
        <div
          role="group"
          aria-label="Grid teka silang kata"
          className="mx-auto grid w-full gap-px"
          style={{
            gridTemplateColumns: `repeat(${item.cols}, minmax(1.35rem, 1fr))`,
            maxWidth: `${item.cols * 2.4}rem`,
          }}
        >
          {Array.from({ length: item.rows * item.cols }, (_, i) => {
            const row = Math.floor(i / item.cols);
            const col = i % item.cols;
            const k = `${row},${col}`;
            const cell = grid.get(k);
            if (!cell) return <span key={k} aria-hidden="true" className="aspect-square" />;
            const current = !result && activeKeys[active.at] === k;
            const tone = result
              ? wrongSquares.has(k)
                ? rightSquares.has(k)
                  ? "border-amber-500 bg-amber-50 text-amber-950"
                  : "border-red-400 bg-red-50 text-red-800"
                : "border-emerald-500 bg-emerald-50 text-emerald-900"
              : current
                ? "border-purple-700 bg-amber-200 text-slate-950"
                : inWord.has(k)
                  ? "border-purple-400 bg-purple-100 text-slate-950"
                  : "border-slate-400 bg-white text-slate-950";
            const label = [cell.across, cell.down]
              .filter((e): e is Entry => !!e)
              .map((e) => `${e.number} ${DIR_MS[e.dir]}, huruf ${cellKeys(e).indexOf(k) + 1} daripada ${e.length}`)
              .join("; ");
            return (
              <span key={k} className="relative block aspect-square">
                {cell.number !== undefined && (
                  <span className="pointer-events-none absolute left-0.5 top-0 z-10 text-[9px] font-bold leading-none text-slate-600">
                    {cell.number}
                  </span>
                )}
                <input
                  ref={(el) => {
                    if (el) inputs.current.set(k, el);
                    else inputs.current.delete(k);
                  }}
                  value={cells[k] ?? ""}
                  readOnly={!!result}
                  onChange={(ev) => type(k, ev.target.value)}
                  onKeyDown={(ev) => !result && onKey(k, ev)}
                  onFocus={(ev) => {
                    if (!result && !inWord.has(k)) selectAt(k, false);
                    else if (!result) setActive({ id: entry.id, at: activeKeys.indexOf(k) });
                    ev.target.select();
                  }}
                  onMouseDown={(ev) => {
                    if (!result && document.activeElement === ev.currentTarget) selectAt(k, true);
                  }}
                  aria-label={label}
                  autoCapitalize="characters"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  inputMode="text"
                  className={`absolute inset-0 !min-h-0 size-full min-w-0 rounded-[3px] border-2 p-0 pt-0.5 text-center text-base font-extrabold uppercase leading-none caret-transparent outline-none focus-visible:outline-2 focus-visible:outline-purple-700 ${tone}`}
                />
              </span>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {(["across", "down"] as const).map((dir) => {
          const list = item.entries.filter((e) => e.dir === dir);
          if (!list.length) return null;
          return (
            <section key={dir} aria-label={DIR_MS[dir]}>
              <h3 className="mb-1.5 text-sm font-extrabold text-purple-950">{DIR_MS[dir]}</h3>
              <ol className="space-y-1">
                {list.map((e) => {
                  const graded = result?.words?.[e.id];
                  const typed = cellKeys(e).map((k) => cells[k] ?? "").join("");
                  const full = typed.length === e.length;
                  return (
                    <li key={e.id}>
                      <button
                        type="button"
                        disabled={!!result}
                        onClick={() => go(e, Math.max(0, cellKeys(e).findIndex((k) => !cells[k])))}
                        className={`flex w-full gap-2 rounded-lg px-2 py-1.5 text-left text-sm leading-snug ${
                          graded
                            ? graded.correct
                              ? "bg-emerald-50 text-emerald-950"
                              : "bg-red-50 text-red-950"
                            : e.id === entry.id
                              ? "cursor-pointer bg-purple-100 font-semibold text-purple-950"
                              : `cursor-pointer hover:bg-purple-50 ${full ? "text-slate-500" : "text-slate-900"}`
                        }`}
                      >
                        <span className="w-6 shrink-0 text-right font-extrabold tabular-nums">{e.number}</span>
                        <span className="min-w-0">
                          {e.clue} <span className="whitespace-nowrap opacity-80">({sizes(e)})</span>
                          {graded && (
                            <span className="mt-0.5 block font-bold">
                              {graded.correct ? "✓ " : "✗ "}
                              {graded.answer}
                              {!graded.correct && (
                                <span className="font-medium"> (jawapan anda: {typed || "kosong"})</span>
                              )}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}

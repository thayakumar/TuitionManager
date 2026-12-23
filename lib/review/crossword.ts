import type {
  Checkpoint,
  ClientCrosswordEntry,
  CrosswordItem,
  CrosswordWord,
  Curriculum,
} from "./types";
import { rng, shuffleWith } from "./random";

/**
 * Theory crossword: the last question of every round.
 *
 * - A leaf level asks every theory term the textbook teaches in that subtopic.
 * - A boss level asks every term of its whole section again (spaced repetition).
 * - It counts towards the 80% gate but is reported to the teacher on its own,
 *   because it measures recall of terms, not understanding.
 */

const ITEM_SUFFIX = "-xw";

export function crosswordItemId(checkpointId: string): string {
  return checkpointId + ITEM_SUFFIX;
}

export function isCrosswordItemId(itemId: string): boolean {
  return itemId.endsWith(ITEM_SUFFIX);
}

/**
 * Marks for the crossword in a round of `questionCount` questions: one third of
 * the question marks, rounded up. That is always at least 25% of the total, so
 * nobody reaches 80% by skipping it, and nobody gets there on memory alone.
 */
export function crosswordMarks(questionCount: number): number {
  return Math.max(1, Math.ceil(questionCount / 3));
}

/** Highest possible marks for a stored round, whether or not it has a crossword. */
export function roundMarks(itemIds: readonly string[]): number {
  const questions = itemIds.filter((id) => !isCrosswordItemId(id)).length;
  return questions + (questions < itemIds.length ? crosswordMarks(questions) : 0);
}

/** Marks one graded item is worth inside a stored round. */
export function itemMarks(itemId: string, itemIds: readonly string[]): number {
  if (!isCrosswordItemId(itemId)) return 1;
  return crosswordMarks(itemIds.filter((id) => !isCrosswordItemId(id)).length);
}

/** Letters that go into the grid: "TEKNIK LERAIAN" -> "TEKNIKLERAIAN". */
export function gridLetters(raw: unknown): string {
  return String(raw ?? "").toUpperCase().replace(/[^A-Z]/g, "");
}

// ---------- layout ----------

export type PlacedWord = {
  id: string;
  number: number;
  dir: "across" | "down";
  row: number;
  col: number;
};

export type CrosswordLayout = { rows: number; cols: number; words: PlacedWord[] };

type Spot = { id: string; text: string; dir: "across" | "down"; row: number; col: number };

/** Widest grid we lay out, so cells stay large enough to tap on a phone. */
const MAX_COLS = 13;

function key(row: number, col: number): string {
  return row + "," + col;
}

function buildLayout(words: { id: string; text: string }[], rand: () => number, maxCols: number) {
  const cells = new Map<string, { ch: string; across: boolean; down: boolean }>();
  const byLetter = new Map<string, { row: number; col: number }[]>();
  const spots: Spot[] = [];
  let minRow = 0;
  let maxRow = -1;
  let minCol = 0;
  let maxCol = 0;
  let crossings = 0;
  let islands = 0;

  const put = (spot: Spot) => {
    for (let i = 0; i < spot.text.length; i++) {
      const row = spot.row + (spot.dir === "down" ? i : 0);
      const col = spot.col + (spot.dir === "across" ? i : 0);
      const at = cells.get(key(row, col));
      if (at) {
        crossings++;
        at[spot.dir] = true;
      } else {
        cells.set(key(row, col), {
          ch: spot.text[i],
          across: spot.dir === "across",
          down: spot.dir === "down",
        });
        const list = byLetter.get(spot.text[i]) ?? [];
        list.push({ row, col });
        byLetter.set(spot.text[i], list);
      }
      minRow = Math.min(minRow, row);
      maxRow = Math.max(maxRow, row);
      minCol = Math.min(minCol, col);
      maxCol = Math.max(maxCol, col);
    }
    spots.push(spot);
  };

  /** Number of crossings if the word fits here, or -1 when it would touch or clash. */
  const fit = (text: string, dir: "across" | "down", row: number, col: number): number => {
    const dr = dir === "down" ? 1 : 0;
    const dc = dir === "across" ? 1 : 0;
    const left = Math.min(minCol, col);
    const right = Math.max(maxCol, col + dc * (text.length - 1));
    if (right - left + 1 > maxCols) return -1;
    if (cells.has(key(row - dr, col - dc))) return -1;
    if (cells.has(key(row + dr * text.length, col + dc * text.length))) return -1;
    let hits = 0;
    for (let i = 0; i < text.length; i++) {
      const r = row + dr * i;
      const c = col + dc * i;
      const at = cells.get(key(r, c));
      if (at) {
        if (at.ch !== text[i] || at[dir]) return -1;
        hits++;
      } else if (cells.has(key(r + dc, c + dr)) || cells.has(key(r - dc, c - dr))) {
        return -1;
      }
    }
    return hits;
  };

  let waiting = words;
  while (waiting.length) {
    // Nothing on the grid can take the next word: start a new block underneath.
    const [first, ...rest] = waiting;
    put({
      id: first.id,
      text: first.text,
      dir: "across",
      row: islands === 0 ? 0 : maxRow + 2,
      col: islands === 0 ? 0 : minCol,
    });
    islands++;
    waiting = rest;
    let placedOne = true;
    while (placedOne && waiting.length) {
      placedOne = false;
      const later: typeof waiting = [];
      for (const word of waiting) {
        let best: { spot: Spot; value: number } | null = null;
        for (let i = 0; i < word.text.length; i++) {
          for (const at of byLetter.get(word.text[i]) ?? []) {
            for (const dir of ["across", "down"] as const) {
              const row = at.row - (dir === "down" ? i : 0);
              const col = at.col - (dir === "across" ? i : 0);
              const hits = fit(word.text, dir, row, col);
              if (hits < 1) continue;
              const endRow = row + (dir === "down" ? word.text.length - 1 : 0);
              const growth = Math.max(0, minRow - row) + Math.max(0, endRow - maxRow);
              const value = hits * 12 - growth * 3 + rand();
              if (!best || value > best.value)
                best = { spot: { id: word.id, text: word.text, dir, row, col }, value };
            }
          }
        }
        if (best) {
          put(best.spot);
          placedOne = true;
        } else {
          later.push(word);
        }
      }
      waiting = later;
    }
  }
  return { spots, islands, crossings, minRow, minCol, rows: maxRow - minRow + 1, cols: maxCol - minCol + 1 };
}

/** Lay the words out on one grid. The same words and seed always give the same grid. */
export function layoutCrossword(
  words: readonly { id: string; answer: string }[],
  seed: number,
): CrosswordLayout {
  const list = words
    .map((w) => ({ id: w.id, text: gridLetters(w.answer) }))
    .filter((w) => w.text.length > 0);
  if (!list.length) return { rows: 0, cols: 0, words: [] };
  const rand = rng(seed);
  const maxCols = Math.max(MAX_COLS, ...list.map((w) => w.text.length));
  const tries = list.length > 30 ? 6 : 16;
  let best: ReturnType<typeof buildLayout> | null = null;
  for (let t = 0; t < tries; t++) {
    const order = shuffleWith(list, rand).sort((a, b) => b.text.length - a.text.length);
    const made = buildLayout(order, rand, maxCols);
    const better =
      !best ||
      made.islands < best.islands ||
      (made.islands === best.islands &&
        (made.rows < best.rows || (made.rows === best.rows && made.crossings > best.crossings)));
    if (better) best = made;
  }
  const { spots, minRow, minCol, rows, cols } = best!;
  const starts = [...new Set(spots.map((s) => key(s.row, s.col)))]
    .map((k) => k.split(",").map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const numbers = new Map(starts.map(([r, c], i) => [key(r, c), i + 1]));
  return {
    rows,
    cols,
    words: spots
      .map((s) => ({
        id: s.id,
        number: numbers.get(key(s.row, s.col))!,
        dir: s.dir,
        row: s.row - minRow,
        col: s.col - minCol,
      }))
      .sort((a, b) => a.number - b.number || (a.dir === "across" ? -1 : 1)),
  };
}

/** Grid and clues for the browser. Holds word lengths, never the answers. */
export function clientCrossword(item: CrosswordItem, seed: number) {
  const layout = layoutCrossword(item.words, seed);
  const byId = new Map(item.words.map((w) => [w.id, w]));
  const entries: ClientCrosswordEntry[] = layout.words.map((p) => {
    const word = byId.get(p.id)!;
    return {
      id: p.id,
      number: p.number,
      dir: p.dir,
      row: p.row,
      col: p.col,
      length: gridLetters(word.answer).length,
      parts: word.answer.trim().split(/\s+/).map((part) => gridLetters(part).length),
      clue: word.clue,
    };
  });
  return { rows: layout.rows, cols: layout.cols, entries };
}

// ---------- attaching words to levels ----------

/** "2.1.3" -> "2.1", "1.1.1(ii)" -> "1.1": the section a level belongs to. */
export function sectionOf(code: string): string {
  return code.split(".").slice(0, 2).join(".");
}

function crosswordFor(cp: Checkpoint, words: CrosswordWord[]): CrosswordItem {
  return {
    id: crosswordItemId(cp.id),
    kind: "crossword",
    skill: "recall",
    prompt: cp.boss
      ? `**Teka Silang Kata Bos ${cp.code}.** Isi semua istilah teori dalam bahagian ini.`
      : `**Teka Silang Kata ${cp.code}.** Baca petunjuk dan isi istilah teori yang betul.`,
    explanation: "Istilah ini akan muncul lagi. Ulang kaji istilah yang salah sebelum cubaan seterusnya.",
    words,
  };
}

/**
 * Give each level its crossword. `terms` is keyed by leaf level code. A boss
 * gets every term of its section once, even if two levels teach the same term.
 */
export function withCrosswords(
  curriculum: Curriculum,
  terms: Readonly<Record<string, readonly CrosswordWord[]>>,
): Curriculum {
  return {
    ...curriculum,
    chapters: curriculum.chapters.map((chapter) => ({
      ...chapter,
      checkpoints: chapter.checkpoints.map((cp) => {
        let words: CrosswordWord[];
        if (cp.boss) {
          const seen = new Set<string>();
          words = chapter.checkpoints
            .filter((leaf) => !leaf.boss && sectionOf(leaf.code) === sectionOf(cp.code))
            .flatMap((leaf) => terms[leaf.code] ?? [])
            .filter((w) => {
              const text = gridLetters(w.answer);
              if (seen.has(text)) return false;
              seen.add(text);
              return true;
            });
        } else {
          words = [...(terms[cp.code] ?? [])];
        }
        return words.length ? { ...cp, crossword: crosswordFor(cp, words) } : cp;
      }),
    })),
  };
}

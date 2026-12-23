import type { Checkpoint, CrosswordWord, Item } from "./types";
import { GAMES, SECONDS_PER_KIND } from "./games";
import { gridLetters } from "./crossword";
import { inputMatchOptions, normInput } from "./engine";

/**
 * A step that opens with its own position ("1. ", "Fasa 2:", "Langkah 3 -") or
 * its normal-form stage ("2NF:") gives the order away once the steps are shuffled.
 */
const STEP_POSITION_LABEL = /^\s*(?:\d+\s*[.):](?=\s)|(?:langkah|fasa|bahagian|lelaran|peringkat|step)\s*\d+\s*[.):-]|\d\s*NF\s*[.):-])/i;

/** A format example in a prompt, such as "(contoh: `2,4,3,1`)" or "seperti `1,1`". */
const PROMPT_FORMAT_EXAMPLE = /(?:contoh|seperti)\s*:?\s*`([^`]+)`/gi;

/** The example part of a placeholder such as "Contoh: 1011" or "jawapan perduaan, contoh: 1111". */
function placeholderExample(placeholder: string): string {
  const m = /contoh\s*:\s*(.+)$/i.exec(placeholder);
  return m ? m[1] : placeholder;
}

/** Estimated seconds for one attempt: average item time in the pool × draw. */
export function estimateSeconds(checkpoint: Checkpoint): number {
  if (!checkpoint.items.length) return 0;
  const total = checkpoint.items.reduce((sum, item) => sum + SECONDS_PER_KIND[item.kind], 0);
  return Math.round((total / checkpoint.items.length) * checkpoint.draw);
}

/** `$...\command...$` maths; the player renders markdown-style code and bold, not LaTeX. */
const LATEX_MATH = /\$[^$\n]*\\[A-Za-z]+[^$\n]*\$/;

/** Every student-visible text of an item, labelled for error messages. */
function itemTexts(item: Item): [string, string][] {
  const out: [string, string][] = [["prompt", item.prompt ?? ""], ["explanation", item.explanation ?? ""]];
  if (item.code) out.push(["code", item.code]);
  switch (item.kind) {
    case "mcq":
    case "multi":
      for (const o of item.options) out.push([`option ${o.id}`, o.text]);
      break;
    case "order":
      for (const s of item.steps) out.push([`step ${s.id}`, s.text]);
      break;
    case "match":
      for (const p of item.pairs) out.push([`pair ${p.id}`, `${p.left} ${p.right}`]);
      break;
    case "sort":
      for (const c of item.cards) out.push([`card ${c.id}`, c.text]);
      for (const b of item.buckets) out.push([`bucket ${b.id}`, b.label]);
      break;
    case "bug":
      item.lines.forEach((l, i) => out.push([`line ${i}`, l]));
      break;
  }
  return out;
}

function uniq(values: string[]) {
  return new Set(values).size === values.length;
}

function itemErrors(item: Item, misconceptions: Record<string, string>): string[] {
  const errors: string[] = [];
  const tag = (t: string | undefined, where: string) => {
    if (t !== undefined && !(t in misconceptions)) errors.push(`${item.id}: unknown misconception "${t}" (${where})`);
  };
  if (!item.prompt?.trim()) errors.push(`${item.id}: empty prompt`);
  for (const [where, text] of itemTexts(item))
    if (LATEX_MATH.test(text)) errors.push(`${item.id}: ${where} uses LaTeX, which the player shows as raw text (write it with Unicode, e.g. ⌈√n⌉)`);
  if (!item.explanation?.trim()) errors.push(`${item.id}: empty explanation`);
  switch (item.kind) {
    case "mcq":
      if (item.options.length < 3 || item.options.length > 5) errors.push(`${item.id}: mcq needs 3-5 options`);
      if (!uniq(item.options.map((o) => o.id))) errors.push(`${item.id}: duplicate option ids`);
      if (!uniq(item.options.map((o) => o.text.trim()))) errors.push(`${item.id}: duplicate option text`);
      if (!item.options.some((o) => o.id === item.answer)) errors.push(`${item.id}: answer not in options`);
      item.options.forEach((o) => tag(o.misconception, `option ${o.id}`));
      if (item.options.find((o) => o.id === item.answer)?.misconception) errors.push(`${item.id}: correct option must not carry a misconception`);
      break;
    case "multi":
      if (item.options.length < 4 || item.options.length > 7) errors.push(`${item.id}: multi needs 4-7 options`);
      if (!uniq(item.options.map((o) => o.id))) errors.push(`${item.id}: duplicate option ids`);
      if (!item.answer.length || item.answer.length >= item.options.length) errors.push(`${item.id}: multi needs 1..options-1 answers`);
      if (!item.answer.every((a) => item.options.some((o) => o.id === a))) errors.push(`${item.id}: answer not in options`);
      item.options.forEach((o) => tag(o.misconception, `option ${o.id}`));
      break;
    case "order":
      if (item.steps.length < 3 || item.steps.length > 9) errors.push(`${item.id}: order needs 3-9 steps`);
      if (!uniq(item.steps.map((s) => s.id))) errors.push(`${item.id}: duplicate step ids`);
      if (!uniq(item.steps.map((s) => s.text.trim()))) errors.push(`${item.id}: duplicate step text makes order ambiguous`);
      for (const s of item.steps)
        if (STEP_POSITION_LABEL.test(s.text)) errors.push(`${item.id}: step ${s.id} starts with a position label, which gives the order away`);
      {
        const ids = item.steps.map((s) => s.id);
        const orders = new Set([ids.join("\u0000")]);
        for (const alt of item.altOrders ?? []) {
          if (!Array.isArray(alt) || alt.length !== ids.length || !uniq(alt) || !ids.every((id) => alt.includes(id)))
            errors.push(`${item.id}: each altOrders entry must list every step id exactly once`);
          else if (orders.has(alt.join("\u0000"))) errors.push(`${item.id}: altOrders repeats an accepted order`);
          else orders.add(alt.join("\u0000"));
        }
      }
      tag(item.misconception, "order");
      break;
    case "match":
      if (item.pairs.length < 3 || item.pairs.length > 6) errors.push(`${item.id}: match needs 3-6 pairs`);
      if (!uniq(item.pairs.map((p) => p.id))) errors.push(`${item.id}: duplicate pair ids`);
      if (!uniq(item.pairs.map((p) => p.left.trim())) || !uniq(item.pairs.map((p) => p.right.trim())))
        errors.push(`${item.id}: duplicate pair text`);
      item.pairs.forEach((p) => tag(p.misconception, `pair ${p.id}`));
      break;
    case "sort":
      if (item.buckets.length < 2 || item.buckets.length > 4) errors.push(`${item.id}: sort needs 2-4 buckets`);
      if (item.cards.length < 4 || item.cards.length > 10) errors.push(`${item.id}: sort needs 4-10 cards`);
      if (!uniq(item.buckets.map((b) => b.id)) || !uniq(item.cards.map((c) => c.id))) errors.push(`${item.id}: duplicate ids`);
      if (!uniq(item.cards.map((c) => c.text.trim()))) errors.push(`${item.id}: duplicate card text`);
      for (const c of item.cards) {
        if (!item.buckets.some((b) => b.id === c.bucket)) errors.push(`${item.id}: card ${c.id} has unknown bucket`);
        tag(c.misconception, `card ${c.id}`);
      }
      break;
    case "input": {
      if (!item.accept.length || item.accept.some((a) => !a.trim())) errors.push(`${item.id}: input needs accepted answers`);
      const opts = inputMatchOptions(item);
      const keys = item.accept.map((a) => normInput(a, opts));
      for (const t of item.traps ?? []) {
        tag(t.misconception, `trap ${t.answer}`);
        if (keys.includes(normInput(t.answer, opts))) errors.push(`${item.id}: trap equals an accepted answer`);
      }
      // Compare hints case-insensitively even on case-sensitive items: a hint that
      // differs from the key only in case still hands the answer over.
      const loose = { numeric: opts.numeric };
      const looseKeys = item.accept.map((a) => normInput(a, loose));
      if (item.placeholder !== undefined) {
        const shown = [item.placeholder, placeholderExample(item.placeholder)].map((p) => normInput(p, loose));
        if (shown.some((p) => looseKeys.includes(p))) errors.push(`${item.id}: placeholder shows an accepted answer`);
      }
      for (const m of (item.prompt ?? "").matchAll(PROMPT_FORMAT_EXAMPLE))
        if (looseKeys.includes(normInput(m[1], loose))) errors.push(`${item.id}: prompt format example shows an accepted answer`);
      if (opts.numeric && item.accept.some((a) => /^\s*[-\u2212]/.test(a)))
        errors.push(`${item.id}: numeric input has a negative answer, but the decimal keypad has no minus key (use inputMode "text")`);
      break;
    }
    case "bug":
      if (item.lines.length < 3 || item.lines.length > 14) errors.push(`${item.id}: bug needs 3-14 lines`);
      if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= item.lines.length) errors.push(`${item.id}: bug answer out of range`);
      for (const [index, t] of Object.entries(item.lineTraps ?? {})) {
        tag(t, `line ${index}`);
        if (Number(index) === item.answer) errors.push(`${item.id}: lineTrap on the correct line`);
      }
      break;
    case "binary":
      if (item.bits < 3 || item.bits > 8) errors.push(`${item.id}: binary needs 3-8 bits`);
      if (!Number.isInteger(item.target) || item.target < 0 || item.target >= 2 ** item.bits) errors.push(`${item.id}: binary target does not fit`);
      break;
  }
  return errors;
}

/** Validate checkpoints authored for one chapter part. Returns human-readable errors. */
export function validateCheckpoints(
  checkpoints: Checkpoint[],
  misconceptions: Record<string, string>,
  seenItemIds: Set<string> = new Set(),
): string[] {
  const errors: string[] = [];
  const seenCheckpoints = new Set<string>();
  for (const cp of checkpoints) {
    if (seenCheckpoints.has(cp.id)) errors.push(`duplicate checkpoint ${cp.id}`);
    seenCheckpoints.add(cp.id);
    const game = GAMES[cp.game];
    if (!game) {
      errors.push(`${cp.id}: unknown game ${cp.game}`);
      continue;
    }
    if (!cp.title?.trim() || !cp.titleMs?.trim() || !cp.objective?.trim()) errors.push(`${cp.id}: missing title/titleMs/objective`);
    if (!Number.isInteger(cp.draw) || cp.draw < 5) errors.push(`${cp.id}: draw must be an integer >= 5`);
    if (cp.items.length < cp.draw + 2) errors.push(`${cp.id}: pool (${cp.items.length}) must be at least draw + 2 (${cp.draw + 2})`);
    for (const item of cp.items) {
      if (seenItemIds.has(item.id)) errors.push(`duplicate item id ${item.id}`);
      seenItemIds.add(item.id);
      if (!game.kinds.includes(item.kind)) errors.push(`${item.id}: kind "${item.kind}" not allowed in game ${cp.game}`);
      errors.push(...itemErrors(item, misconceptions));
    }
    const skills = new Set(cp.items.map((i) => i.skill));
    if (cp.items.length >= 10 && skills.size < 2) errors.push(`${cp.id}: use at least two skills so the teacher sees depth, not just recall`);
  }
  return errors;
}

/** Problems in one form's crossword terms, keyed by leaf level code. */
export function validateCrosswordTerms(
  terms: Readonly<Record<string, readonly CrosswordWord[]>>,
  leafCodes: ReadonlySet<string>,
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const [code, words] of Object.entries(terms)) {
    if (!leafCodes.has(code)) errors.push(`crossword ${code}: not a leaf level of this form`);
    const answers = new Set<string>();
    for (const w of words) {
      const letters = gridLetters(w.answer);
      if (ids.has(w.id)) errors.push(`crossword: duplicate word id ${w.id}`);
      ids.add(w.id);
      if (!/^[A-Z]+( [A-Z]+)*$/.test(w.answer)) errors.push(`${w.id}: answer must be capitals A-Z with single spaces`);
      if (letters.length < 3 || letters.length > 18) errors.push(`${w.id}: answer has ${letters.length} letters (3 to 18 allowed)`);
      if (answers.has(letters)) errors.push(`${w.id}: ${w.answer} appears twice in ${code}`);
      answers.add(letters);
      if (!w.clue?.trim() || !w.clueEn?.trim() || !w.answerEn?.trim()) errors.push(`${w.id}: clue, clueEn and answerEn are required`);
      if (gridLetters(w.clue).includes(letters)) errors.push(`${w.id}: the clue contains the answer`);
      if (!Number.isInteger(w.page) || w.page < 1) errors.push(`${w.id}: needs the textbook page`);
    }
  }
  return errors;
}

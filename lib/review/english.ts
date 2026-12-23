import { englishText } from "./content/english";
import { curriculumFor } from "./curriculum";
import type { FormLevel, Item } from "./types";

/**
 * The teacher's English for one question. Students read Malay only, so this
 * module and the text behind it must never reach a student page or payload.
 * Anything that reads the same in both languages (numbers, code) is left out.
 */
export type ItemEnglish = {
  prompt: string;
  explanation: string;
  options?: Record<string, string>;
  steps?: Record<string, string>;
  pairs?: Record<string, { left?: string; right?: string }>;
  buckets?: Record<string, string>;
  cards?: Record<string, string>;
  /** Bug lines by 0-based index, only where a line holds Malay words. */
  lines?: Record<string, string>;
  accept?: string[];
};

const originals = new Map<FormLevel, Map<string, Item>>();

function original(form: FormLevel, id: string): Item | undefined {
  let byId = originals.get(form);
  if (!byId) {
    const chapters = curriculumFor(form)?.chapters ?? [];
    byId = new Map(chapters.flatMap((ch) => ch.checkpoints.flatMap((cp) => cp.items.map((i) => [i.id, i] as const))));
    originals.set(form, byId);
  }
  return byId.get(id);
}

/** The same question with its English text: ids, answers and code are unchanged. */
export function applyEnglish(item: Item, en: ItemEnglish): Item {
  const text = { prompt: en.prompt, explanation: en.explanation };
  switch (item.kind) {
    case "mcq":
    case "multi":
      return { ...item, ...text, options: item.options.map((o) => ({ ...o, text: en.options?.[o.id] ?? o.text })) };
    case "order":
      return { ...item, ...text, steps: item.steps.map((s) => ({ ...s, text: en.steps?.[s.id] ?? s.text })) };
    case "match":
      return { ...item, ...text, pairs: item.pairs.map((p) => ({ ...p, ...en.pairs?.[p.id] })) };
    case "sort":
      return {
        ...item,
        ...text,
        buckets: item.buckets.map((b) => ({ ...b, label: en.buckets?.[b.id] ?? b.label })),
        cards: item.cards.map((c) => ({ ...c, text: en.cards?.[c.id] ?? c.text })),
      };
    case "bug":
      return { ...item, ...text, lines: item.lines.map((line, i) => en.lines?.[i] ?? line) };
    case "input":
      return { ...item, ...text, accept: en.accept ?? item.accept };
    case "binary":
      return { ...item, ...text };
  }
}

/**
 * English for a question in the bank, or null when there is none. A question
 * the teacher has edited gets null too: its stored English no longer matches.
 */
export function englishItem(form: FormLevel, item: Item): Item | null {
  const en = englishText[form][item.id];
  const base = original(form, item.id);
  if (!en || !base) return null;
  if (base !== item && JSON.stringify(base) !== JSON.stringify(item)) return null;
  return applyEnglish(item, en);
}

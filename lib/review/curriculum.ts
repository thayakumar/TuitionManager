import type { Chapter, Checkpoint, Curriculum, FormLevel } from "./types";
import { form1 } from "./content/form1/index";
import { form2 } from "./content/form2/index";
import { form3 } from "./content/form3/index";
import { form4 } from "./content/form4/index";
import { form5 } from "./content/form5/index";
import { crosswordTerms } from "./content/crossword/index";
import { withCrosswords } from "./crossword";

export { parseForm } from "./form-level";

/** Authored KSSM Computer Science curricula across Forms 1–5 (ASK Tingkatan 1–3 & SK Tingkatan 4–5). */
const CURRICULA: Partial<Record<FormLevel, Curriculum>> = {
  1: withCrosswords(form1, crosswordTerms[1]),
  2: withCrosswords(form2, crosswordTerms[2]),
  3: withCrosswords(form3, crosswordTerms[3]),
  4: withCrosswords(form4, crosswordTerms[4]),
  5: withCrosswords(form5, crosswordTerms[5]),
};

export function curriculumFor(form: FormLevel | null): Curriculum | null {
  return form ? (CURRICULA[form] ?? null) : null;
}

export function availableForms(): FormLevel[] {
  return (Object.keys(CURRICULA).map(Number) as FormLevel[]).sort();
}

export type Located = { curriculum: Curriculum; chapter: Chapter; checkpoint: Checkpoint; index: number };

export function findCheckpoint(curriculum: Curriculum, checkpointId: string): Located | null {
  for (const chapter of curriculum.chapters) {
    const index = chapter.checkpoints.findIndex((c) => c.id === checkpointId);
    if (index >= 0) return { curriculum, chapter, checkpoint: chapter.checkpoints[index], index };
  }
  return null;
}

export function findChapter(curriculum: Curriculum, chapterId: string): Chapter | null {
  return curriculum.chapters.find((c) => c.id === chapterId) ?? null;
}

/** Item lookup across a curriculum (for analytics on historical answers). */
export function itemIndex(curriculum: Curriculum) {
  const map = new Map<string, { item: Checkpoint["items"][number]; checkpoint: Checkpoint; chapter: Chapter }>();
  for (const chapter of curriculum.chapters)
    for (const checkpoint of chapter.checkpoints)
      for (const item of checkpoint.items) map.set(item.id, { item, checkpoint, chapter });
  return map;
}

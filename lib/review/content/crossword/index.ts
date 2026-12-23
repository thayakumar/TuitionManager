import type { CrosswordWord, FormLevel } from "../../types";
import { terms as form1 } from "./form1";
import { terms as form2 } from "./form2";

/** Theory terms per leaf level code. Boss levels collect them (lib/review/crossword.ts). */
export type FormTerms = Readonly<Record<string, readonly CrosswordWord[]>>;

export const crosswordTerms: Record<FormLevel, FormTerms> = {
  1: form1,
  2: form2,
  // Forms 3 to 5 wait for the full textbooks: see docs/REVIEW-QUEST-PLAN.md.
  3: {},
  4: {},
  5: {},
};

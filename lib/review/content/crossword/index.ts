import type { CrosswordWord, FormLevel } from "../../types";
import { terms as form1 } from "./form1";
import { terms as form2 } from "./form2";
import { terms as form3 } from "./form3";
import { terms as form4 } from "./form4";
import { terms as form5 } from "./form5";

/** Theory terms per leaf level code. Boss levels collect them (lib/review/crossword.ts). */
export type FormTerms = Readonly<Record<string, readonly CrosswordWord[]>>;

export const crosswordTerms: Record<FormLevel, FormTerms> = {
  1: form1,
  2: form2,
  3: form3,
  4: form4,
  5: form5,
};

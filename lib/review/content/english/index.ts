import type { ItemEnglish } from "../../english";
import type { FormLevel } from "../../types";
import { english as form1 } from "./form1";
import { english as form2 } from "./form2";
import { english as form3 } from "./form3";
import { english as form4 } from "./form4";
import { english as form5 } from "./form5";

/** Teacher-only English by question id. Read it through lib/review/english.ts. */
export const englishText: Record<FormLevel, Readonly<Record<string, ItemEnglish>>> = {
  1: form1,
  2: form2,
  3: form3,
  4: form4,
  5: form5,
};

import type { FormLevel } from "./types";

/** The only levels the app teaches. Kept apart from the question bank so screens can import it safely. */
export const FORM_LEVELS: readonly FormLevel[] = [1, 2, 3, 4, 5];

/**
 * The student's form comes from their profile's level field ("Form 1",
 * "Tingkatan 2", "F3", "3"). It is read fresh on every request, so moving a
 * student to the next form immediately switches their map while old progress
 * stays stored against the old form.
 */
export function parseForm(gradeLevel: string | null | undefined): FormLevel | null {
  if (!gradeLevel) return null;
  const text = gradeLevel.trim().toLowerCase();
  // The leading \b keeps "Part 2" and "Adult 1" from reading as Form 2 and Form 1.
  const match =
    text.match(/\b(?:form|tingkatan|ting\.?|f|t)\s*-?\s*([1-5])\b/) ?? text.match(/^([1-5])$/);
  return match ? (Number(match[1]) as FormLevel) : null;
}

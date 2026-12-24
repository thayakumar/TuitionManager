# Review Quest: plan and progress

Last updated: 24 December 2026. Update the status table when something changes.

## Where we are

| # | Work | Status |
|---|---|---|
| 1 | Teacher answer keys open only with a real teacher login | Done |
| 2 | Crossword of textbook theory words at the end of every level | Done for Forms 1 and 2 (757 words) |
| 3 | A retry gives new questions | Done for Forms 1 and 2 (505 new questions) |
| 4 | Correct and richer teacher numbers | Done |
| 5 | Form 1 to 5 dropdown when adding or editing a student | Done |
| 6 | Textbook check: how much is used, and is it right | Done for Forms 1 and 2 |
| 7 | English beside the Malay, for the teacher only | Done for all 3,189 questions and all crossword words |
| 8 | A theme for each chapter, a joined path, games that feel different | Done |
| 9 | Rows 2, 3 and 6 for Forms 3, 4 and 5 | In progress. The full textbooks are now open and the textbook check has started |

## Decisions

1. No question is cut. The bank only grows.
2. Time is recorded but never limited.
3. Levels stay as they are: 3.1.1 and 3.1.2 are separate levels, and 3.1 is their boss. 247 levels in total.
4. There is no limit on crossword words.
5. A boss crossword holds every word of its section. The repetition is on purpose.
6. The crossword counts towards the 80% pass mark. The teacher report also shows it as its own measure.
7. Students see Malay only. English is shown only on teacher pages.
8. The teacher moves students to the next form by hand.

## Questions in the bank

| | Form 1 | Form 2 | Form 3 | Form 4 | Form 5 | Total |
|---|---|---|---|---|---|---|
| Before | 471 | 404 | 480 | 695 | 634 | 2,684 |
| Now | 715 | 665 | 480 | 695 | 634 | 3,189 |

**Retries.** A new round takes questions the student has not seen, then the ones they got wrong, then the ones they know. Every level in Forms 1 and 2 now holds at least two full rounds, so the second round has no repeated question. Levels in Forms 3 to 5 hold less than two rounds, so some questions still repeat there.

## How the crossword counts

- A crossword only shows that a student remembers the terms. It does not show understanding, so the report never mixes the two.
- It is worth 25% to 30% of the marks. A student cannot pass by skipping it, and cannot pass on memorised words alone.
- Each word earns its own share of the marks.
- The student report has a panel called **Memorised vs Understood**:

| Theory recall | Understanding | What it says |
|---|---|---|
| 80% or more | 70% or more | Secure |
| 80% or more | below 70% | Memorising: knows the words, cannot use them yet |
| below 80% | 70% or more | Understands, but forgets the terms |
| below 80% | below 70% | Still developing |

The weight is `crosswordMarks` in `lib/review/crossword.ts`. The 80 and 70 limits are `THEORY_STRONG` and `UNDERSTANDING_STRONG` in `lib/review/service.ts`.

## Textbook check: Forms 1 and 2

**How much of the textbook is used?** Every definition, rule, list and procedure in the two books was listed first. Then each one was matched to the questions that test it.

| | Form 1 | Form 2 | Total |
|---|---|---|---|
| Points found in the textbook | 469 | 414 | 883 |
| Tested before the new questions | 279 (59%) | 263 (64%) | 542 (61%) |
| Tested now | 423 (90%) | 386 (93%) | 809 (92%) |
| Main points (definitions, concepts, rules) | 356 | 312 | 668 |
| Main points tested before | 254 (71%) | 223 (71%) | 477 (71%) |
| Main points tested now | 356 (100%) | 312 (100%) | 668 (100%) |

The 74 points without a question are small details. The coverage files list them.

**Is it accurate, or did the first agent make things up?** All 875 first questions were checked against the page that teaches them.

| | Form 1 | Form 2 | Total |
|---|---|---|---|
| Questions checked | 471 | 404 | 875 |
| Answer stated in the book, or follows from a rule in the book | 420 | 372 | 792 (91%) |
| Correct, but the fact is not in the chapter text | 42 | 17 | 59 (7%) |
| Said something the book does not say, or cited the wrong page. All fixed | 9 | 15 | 24 (3%) |

- No answer key was wrong.
- The worst cases claimed to follow the book but did not. Examples: the capati machine, the lamp flowchart, and "14 states" when the book has 13 states and 3 federal territories.
- The 59 "not in the chapter" questions stay, because no question is cut. About 17 of them may be taught in a picture that could not be read, such as Rajah 3.15 on `range()`. Please look through them.

**The 505 new questions** were written from the points that had no question, each with the page and the exact line it comes from. Then:

- A separate AI checker, who did not see the answers, answered all of them. Its answers matched the answer key every time.
- Another checker compared each one with the book: 240 are stated in the book and 265 follow from a rule in it. None conflicts with it.

**How to check this yourself.** The files are in `docs/textbook-check/`:

1. Open `spot-check.csv`. It has 40 questions picked at random: 20 for each form, half first questions and half new ones.
2. Open the textbook at the page shown and read the question and answer.
3. Write yes or no in the `agree_yes_no` column.
4. If you disagree with 2 or more out of 40, tell us which ones and the whole set gets checked again.

`form1-questions.csv` and `form2-questions.csv` list the result and page for every question. `form1-coverage.csv` and `form2-coverage.csv` list every textbook point and the questions that test it.

**Limits of the check.** It was done by AI reading the text of the books. A script confirmed that the quoted lines really are in the book. Pictures and screenshots could not be read in this first pass. The pages can now be opened as pictures, so the 59 questions above are being looked at again. The Form 1 pages after 146 hold only answers, the glossary and the index. A teacher should still do the spot check.

## Next steps, in order

1. **Forms 3, 4 and 5**: textbook check, crosswords, then about 300, 435 and 398 new questions.
2. **Watch real students.** After two or three weeks, look at the questions most students get wrong in the class view. A question that nearly everyone fails may be unclear.

## What is needed from the teacher

- **Make this repository private.** It is public now, so anyone can read every question and answer there without logging in. Only the repository owner can change it: GitHub, Settings, General, Danger Zone, Change visibility. Then check that the website still updates.
- **The spot check** above.

# Review Quest: plan and progress

Last updated: 23 December 2026. Update the status table when something changes.

## Where we are

| # | Work | Status |
|---|---|---|
| 1 | Teacher answer keys open only with a real teacher login | Done |
| 2 | Crossword of textbook theory words at the end of every level | Done for Forms 1 and 2 (757 words). Forms 3 to 5 need the full textbooks |
| 3 | Retries give new questions | Partly done. Unseen questions now come first. New questions still have to be written (see below) |
| 4 | Correct and richer teacher numbers | Done |
| 5 | Form 1 to 5 dropdown when adding or editing a student | Done |
| 6 | Textbook check: how much is used, and is it right | Done for Forms 1 and 2. Forms 3 to 5 need the full textbooks |
| 7 | English beside the Malay, for the teacher only | Done for crossword words. Not started for questions and answers |
| 8 | A theme for each chapter, a joined path, games that feel different | Not started |

## Decisions

1. No question is cut. The bank only grows.
2. Time is recorded but never limited.
3. Levels stay as they are: 3.1.1 and 3.1.2 are separate levels, and 3.1 is their boss. 247 levels in total.
4. There is no limit on crossword words.
5. A boss crossword holds every word of its section. The repetition is on purpose.
6. The crossword counts towards the 80% pass mark. The teacher report also shows it as its own measure.
7. Students see Malay only. English is shown only on teacher pages.
8. The teacher moves students to the next form by hand.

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

| | Form 1 | Form 2 |
|---|---|---|
| Points found in the textbook | 469 | 414 |
| Tested by at least one question | 279 (59%) | 263 (64%) |
| Main points (definitions, concepts, rules) | 356 | 312 |
| Main points tested | 254 (71%) | 223 (71%) |

So 191 main points have no question yet: 102 in Form 1 and 89 in Form 2. Many of their terms are now in the crossword, but they still need questions.

**Is it accurate, or did the first agent make things up?** All 875 questions were checked against the page that teaches them.

| | Form 1 | Form 2 | Total |
|---|---|---|---|
| Questions checked | 471 | 404 | 875 |
| Answer stated in the book, or follows from a rule in the book | 420 | 372 | 792 (91%) |
| Correct, but the fact is not in the chapter text | 42 | 17 | 59 (7%) |
| Said something the book does not say, or cited the wrong page. All fixed | 9 | 15 | 24 (3%) |

- No answer key was wrong.
- Five more questions had small wording fixes, 29 in total.
- The worst cases claimed to follow the book but did not. Examples: the capati machine, the lamp flowchart, and "14 states" when the book has 13 states and 3 federal territories.
- The 59 "not in the chapter" questions stay, because no question is cut. About 17 of them may be taught in a picture that could not be read, such as Rajah 3.15 on `range()`. Please look through them.

**How to check this yourself.** The files are in `docs/textbook-check/`:

1. Open `spot-check.csv`. It has 40 questions picked at random, 20 for each form.
2. Open the textbook at the page shown and read the question and answer.
3. Write yes or no in the `agree_yes_no` column.
4. If you disagree with 2 or more out of 40, tell us which ones and the whole set gets checked again.

`form1-questions.csv` and `form2-questions.csv` list the result and page for every question. `form1-coverage.csv` and `form2-coverage.csv` list every textbook point and the questions that test it.

**Limits of the check.** It was done by AI reading the text of the books. A script confirmed that every quoted line really is on the page named. Pictures, screenshots and pages after Form 1 page 146 could not be read. A teacher should still do the spot check.

## Next steps, in order

1. **New questions for Forms 1 and 2.** About 239 for Form 1 and 260 for Form 2, so a second try has no repeated question. They are written from the untested textbook points first, so this also raises the coverage.
2. **English for the teacher** on every question, option, answer and explanation.
3. **Themes and games.** Each chapter gets its own look, the levels join into one path, and each game type plays differently.
4. **Forms 3, 4 and 5.** Textbook check, crosswords, then about 300, 435 and 398 new questions.

## What is needed from the teacher

- **Make this repository private.** It is public now, so anyone can read every question and answer here without logging in. Only the repository owner can change it: GitHub, Settings, General, Danger Zone, Change visibility. Then check that the website still updates.
- **Full Form 3, 4 and 5 textbooks.** The Drive connection gives only about 72 pages of Forms 4 and 5 and nothing readable for Form 3. Splitting each PDF into parts under 10 MB works.
- **The spot check** above.

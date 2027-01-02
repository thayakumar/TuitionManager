# Review Quest: plan and progress

Last updated: 24 December 2026. Update the status table when something changes.

## Where we are

| # | Work | Status |
|---|---|---|
| 1 | Teacher answer keys open only with a real teacher login | Done |
| 2 | Crossword of textbook theory words at the end of every level | Done for all five forms (2,627 words) |
| 3 | A retry gives new questions | Done for all five forms (1,795 new questions) |
| 4 | Correct and richer teacher numbers | Done |
| 5 | Form 1 to 5 dropdown when adding or editing a student | Done |
| 6 | Textbook check: how much is used, and is it right | Done for all five forms |
| 7 | English beside the Malay, for the teacher only | Done for all 4,555 questions and all crossword words |
| 8 | A theme for each chapter, a joined path, games that feel different | Done |

## Decisions

1. ~~No question is cut. The bank only grows.~~ Replaced on 30 December 2026: see section 0 of `docs/HANDOFF.md`.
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
| Now | 715 | 683 | 820 | 1,231 | 1,106 | 4,555 |
| Crossword words | 384 | 373 | 429 | 658 | 783 | 2,627 |

**Formats.** A level mixes question formats, and each round spreads them out. Every level in Forms 2 to 5 has at least three.

**Retries.** A new round takes questions the student has not seen, then the ones they got wrong, then the ones they know. Every level holds at least two full rounds, so the second round has no repeated question.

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

## Textbook check

**How much of the textbook is used?** Every definition, rule, list and procedure in the five books was listed first. Then each one was matched to the questions that test it.

| | Form 1 | Form 2 | Form 3 | Form 4 | Form 5 | Total |
|---|---|---|---|---|---|---|
| Points found in the textbook | 469 | 414 | 588 | 1,062 | 941 | 3,474 |
| Tested before the new questions | 279 (59%) | 263 (64%) | 429 (73%) | 764 (72%) | 683 (73%) | 2,418 (70%) |
| Tested now | 423 (90%) | 386 (93%) | 563 (96%) | 992 (93%) | 894 (95%) | 3,258 (94%) |
| Main points (definitions, concepts, rules) | 356 | 312 | 467 | 826 | 798 | 2,759 |
| Main points tested before | 254 (71%) | 223 (71%) | 363 (78%) | 648 (78%) | 620 (78%) | 2,108 (76%) |
| Main points tested now | 356 (100%) | 312 (100%) | 466 (over 99%) | 825 (over 99%) | 798 (100%) | 2,757 (over 99%) |

The points without a question are small details, except 2 main points left out on purpose:

- Form 3, 4.2.2 p174: Built-in functions need arguments, user-defined ones may have none
- Form 4, 1.3.5 p68: The book's rule that arithmetic is read from left to right only

The coverage files list them all.

**Is it accurate, or did the first agent make things up?** All 2,684 first questions were checked against the page that teaches them.

| | Form 1 | Form 2 | Form 3 | Form 4 | Form 5 | Total |
|---|---|---|---|---|---|---|
| Questions checked | 471 | 404 | 480 | 695 | 634 | 2,684 |
| Answer stated in the book, or follows from a rule in the book | 439 | 386 | 461 | 640 | 571 | 2,497 |
| Correct, but not in the book | 22 | 3 | 10 | 34 | 27 | 96 |
| Disagreed with the book, or cited the wrong page. All fixed or explained | 10 | 15 | 9 | 21 | 36 | 91 |

- Three answers had to change: one card in `f4-1.2.1-q01` was in the wrong group, the 2NF table in `f4-2.2.5-q03` was wrong, and `f5-1.3.5-q09` described a different circuit from the one on page 57. No other answer was wrong.
- Most of the last row is small: a wrong page number, a wrong figure number, or a detail the book prints differently.
- The worst cases claimed to follow the book but did not. Examples: the capati machine and the lamp flowchart in Form 1, and the circuit in Form 5.
- The questions that are not in the book are correct, so they stay, because no question is cut. The question files mark them BEYOND.

**The 1,795 new questions** were written from the textbook, each with the page and the exact line it comes from. Then:

- A separate AI checker, who did not see the answers, answered all of them. Its answers matched the answer key every time.
- Another checker compared each one with the book: 799 are stated in the book, 992 follow from a rule in it, and 4 differ from the book because the book is wrong there: 3 about the order of arithmetic in Java, 1 about a size limit in MySQL. Those 4 now have brackets or a note, so students are not confused.

**Mistakes in the textbooks.** Where the book is wrong, the question keeps the right answer and its explanation says what the book prints. Tell the students about these:

| Book | Page | What is wrong |
|---|---|---|
| Form 3 | 78 | The binary search stops too early and never finds 11 of the 26 letters: `while i < j` must be `while i <= j` |
| Form 3 | 82 to 83 | Contoh 3.9 asks for descending order, but its code sorts in ascending order: `Lj > Lj + 1` must be `Lj < Lj + 1` |
| Form 3 | 134 to 135 | MURID and MARKAH are shown as 1:1, then as 1:M |
| Form 3 | 169 and 174 | The two pages contradict each other on whether functions need arguments |
| Form 4 | 60 | The largest `int` value is printed as 2147483648; page 57 has the right one, 2147483647 |
| Form 4 | 68 | Arithmetic is said to run only from left to right; Java does `*` and `/` first |
| Form 4 | 235 | It says the BUKU table has no 3NF form; page 236 lists it as 3NF, which is right |
| Form 4 | 237 | Aktiviti 39: the heading "Tarikh Pinjam" should be the test date, and "Tarikh Hantar" should be the marks |
| Form 4 | 297 | It says each IC number and course code pair appears once, but its own table shows one pair twice |
| Form 5 | 17 | China's Cybersecurity Law is dated 1997; it was passed in 2016 and took effect in 2017 |
| Form 5 | 78 | The size limits of TINYTEXT and TEXT are given in words; MySQL counts characters |
| Form 5 | 145 | The binary search flowchart sets the end index to middle + 1 |
| Form 5 | 190 to 191 | `continue` is described as finishing the block; JavaScript skips the rest of that round |
| Form 5 | 261 and 263 | `mysq1i_close` is printed with the number 1 instead of the letter l |
| Form 5 | 263, 270 and 272 | The PHP code uses names that do not match: `Ahli` for `jenis`, `$nomurid` without a value, `$noP` for `$noM` |
| Form 5 | 323 | Table `padding` is called the distance between cells; the space is inside each cell |
| Form 5 | 347 | The code shown for Senarai.php is a copy of Papar.php |

**How to check this yourself.** The files are in `docs/textbook-check/`:

1. Open `spot-check.csv`. It has 100 questions picked at random: 20 for each form, half first questions and half new ones.
2. Open the textbook at the page shown and read the question and answer.
3. Write yes or no in the `agree_yes_no` column.
4. If you disagree with 2 or more in one form, tell us which ones and that whole form gets checked again.

`form1-questions.csv` to `form5-questions.csv` list the result and page for every question. `form1-coverage.csv` to `form5-coverage.csv` list every textbook point and the questions that test it.

**Limits of the check.** It was done by AI. A script confirmed that the quoted lines really are in the book, and pages with pictures were opened as pictures where the text was not enough. The Form 1 pages after 146 hold only answers, the glossary and the index. A teacher should still do the spot check.

## Next steps, in order

1. **Watch real students.** After two or three weeks, look at the questions most students get wrong in the class view. A question that nearly everyone fails may be unclear.

## What is needed from the teacher

- **Make this repository private.** It is public now, so anyone can read every question and answer there without logging in. Only the repository owner can change it: GitHub, Settings, General, Danger Zone, Change visibility. Then check that the website still updates.
- **The spot check** above.

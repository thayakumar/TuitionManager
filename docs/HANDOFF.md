# Handoff: TuitionHub and Review Quest

Written 30 December 2026 for the next agent or developer picking up this repository.
Read this first, then `CLAUDE.md`, `README.md` and `docs/REVIEW-QUEST-PLAN.md`.

## 0. Owner decisions, 30 December 2026 (these override anything below)

- **Commit straight to `main`.** No branches and no PRs. `main` is the live site, so the checks in section 6 still run before every push.
- **The rule for keeping a question (owner, 1 January 2027).** It replaces the earlier ban on textbook boxes, activities and worked examples.
  - **Keep** a question that has all its context in itself, even if it is copied from, or mentions, an Aktiviti, Contoh or Rajah.
  - **Rewrite** it if it has a mistake or typo, or if a missing piece is easy to add.
  - **Remove** it if students must open a specific example or activity in the textbook.
  - No question may need an ASCII table, figure or table that the student does not have.
- **Done on 1 January 2027 under that rule:** 70 questions rewritten, 23 removed and 17 new ones written, so every level still holds two full rounds. `MULA_JIKA` and `MULA_JIKA_TIDAK` were taken out of every question at the owner's request. The owner's answers are on a private page (artifact `6f17cae0-62f3-49ee-8982-0b939be8c183`).
- **Done on 2 January 2027: levels mix question formats.** Every game in `lib/review/games.ts` now accepts all 8 formats (its main format comes first, because the "Cara main" text appears on that one). `selectAttemptItems` in `lib/review/engine.ts` spreads the formats inside each round. Every level in Forms 2 to 5 holds at least three formats. 28 Form 1 levels still have only two, because the owner asked to leave Form 1 questions alone. When you write a question, choose the format that best tests the idea.
- **Done on 2 January 2027: the owner's answers on the 269 optional questions.** Form 1: leave all 100 as they are. Forms 2 to 5: the 56 questions in group D (could be sharper) were written again, and the 113 in group E (beyond the textbook) were removed and replaced one for one. 82 more questions were added to levels that had only two formats. All of them have new ids.
- **The teaching audit** has one file per chapter in `docs/teaching-audit/`. Result for 4,555 questions: 4,217 keep, 126 rewritten, 212 new, none waiting for a decision. For the questions of 2 January, the textbook page is that of the closest question in the same level, not a page opened again for that question. The owner's private page is artifact `fc236c88-b10b-4382-a363-781dea8b163f`.
- **Recommended Next Teaching Moves** was corrected: one wrong answer is no longer called a pattern, and the advice fits the weak skill.

## 1. Short version

- All Review Quest work (the question bank audit and rounds 1 to 4) is finished, merged to `main` and deployed on Vercel. Nothing is half done.
- `main` was at `8384918` when this was written. `npm test` passes 205 of 205 on that commit.
- Two things are waiting on the owner, not on code (section 5):
  1. **The GitHub repository is public**, so every question and answer key can be read by anyone.
  2. **The 100-question teacher spot check** in `docs/textbook-check/spot-check.csv` has not been started (0 of 100 answered).
- No branch, PR or job is in progress. The only leftover is the merged branch `claude/review-quest-fixes`, which can be deleted.

## 2. The project in one paragraph

TuitionHub is a single-tutor tuition business app: students, schedule and recurring lessons, attendance, invoices, a classroom, parent share links and a student portal. It is Next.js 15 (App Router), React, TypeScript, Tailwind 4 and libSQL/Turso. `main` deploys to Vercel production. Review Quest is the student revision game inside it: levels follow the Malaysian KSSM Asas Sains Komputer (Form 1 to 3) and Sains Komputer (Form 4 and 5) textbooks, with questions in Malay, English shown to the teacher only, a crossword at the end of each level and a teacher report.

## 3. What was done (December 2026)

All of these are on `main` and their Vercel deployments succeeded.

| Round | Commits on main | What it did |
|---|---|---|
| Audit | `4736293` | Per-question audit of the original 2,684 questions: `docs/review-quest-audit/`, `docs/REVIEW-QUEST-AUDIT-GUIDE.md` |
| 1 | PR #1, merge `236e073` (`e2de039`, `23b209b`) | 5 wrong answer keys fixed. Typed answers can be `caseSensitive` (18 Java/ASCII items). Curly quotes accepted. 30 placeholders and 3 prompt examples that gave away the answer rewritten. Validator rules for answer leaks, negative numeric keys and step labels. Bank Studio "Match case" checkbox. |
| 2 | `d6aa747`, `e02f832` | The remaining 377 audit findings handled (366 fixed, 11 already fixed). MCQ answers no longer give themselves away by being the longest option (63% down to 16%). `altOrders` for order items, misconceptions on match pairs, subscript number bases accepted. Light markdown (bold, code, code blocks) rendered everywhere. Validator rejects LaTeX and normal-form labels in order steps. |
| 3 | `b691dfb`, `d1bbc63`, `700eadf` | Teacher guides (answer keys) moved out of `public/` and served only to a logged-in teacher. Crosswords for Forms 1 and 2. Teacher report reworked (theory recall vs understanding, tries, time). Retries show unseen questions first, and the time limit was removed. Form 1 to 5 dropdown. 505 new Form 1 and 2 questions. English for teachers. A theme for each chapter. |
| 3 fixes | `771b6de` to `b5db432` | Questions matched to the textbook page by page for Forms 3 to 5, textbook misprints noted, page numbers corrected. |
| 4 | `dc049a0`, `698a359`, `9328895` | Forms 3 to 5: crosswords and 1,290 new questions, so every level holds two full rounds. Textbook check across all five forms. |

The question bank now holds **4,555 questions and 2,627 crossword words across 247 levels** (see the table in `docs/REVIEW-QUEST-PLAN.md`).

Later commits on `main` are not Review Quest work, but they are live: `3ac5def` (reversible student access controls), `16865f5` (lesson planning around recurring series) and `8384918` (admins change student portal passwords).

### Corrections to earlier notes

- An earlier handoff said markdown/LaTeX in prompts and the 0NF to 3NF prefixes on 5 order items were still open. **Round 2 fixed both.** Prompts render light markdown, the validator rejects LaTeX, and the normal-form labels were removed.

## 4. Where things live

| What | Where |
|---|---|
| Plan, decisions, status table | `docs/REVIEW-QUEST-PLAN.md` (keep its status table current) |
| How the audit works, rules for questions | `docs/REVIEW-QUEST-AUDIT-GUIDE.md` |
| Audit dossiers per form, all items | `docs/review-quest-audit/` (`items.csv`, `form1/` to `form5/`) |
| Textbook check results | `docs/textbook-check/` (`formN-questions.csv`, `formN-coverage.csv`, `spot-check.csv`) |
| Question content | `lib/review/content/form1/` to `form5/`, `crossword/`, `english/` |
| Types, grading, validation | `lib/review/types.ts`, `engine.ts`, `validate.ts`, `bank.ts` |
| Crossword marks and weights | `lib/review/crossword.ts` (`crosswordMarks`), `lib/review/service.ts` (`THEORY_STRONG`, `UNDERSTANDING_STRONG`) |
| Curriculum versions | `lib/review/curriculum.ts` and each form's `index.ts`. Bump the version when items change, so analytics keep old and new items apart. |
| Player and Bank Studio UI | `components/review/game-player.tsx`, `components/review/question-bank-manager.tsx` |
| Teacher guide PDFs | generated by `scripts/generate-teacher-guide-pdfs.cjs`. Served only to a teacher session, not from `public/`. |
| Tests | `tests/review-quest.test.cjs` and the rest of `tests/` |

## 5. Open items

### Waiting on the owner (not code)

1. **Make the repository private.** `thayakumar/TuitionManager` is public, and all questions and answer keys are in it. Only the owner can change this: GitHub, Settings, General, Danger Zone, Change visibility. After that, check that Vercel still deploys from `main`, and that the Claude GitHub App still has access to the repo, because private repos need the app installed.
2. **Teacher spot check.** Open `docs/textbook-check/spot-check.csv` (100 questions, 0 answered). For each row, open the textbook at `open_textbook_page` and write yes or no in `agree_yes_no`. If there are 2 or more "no" answers in one form, that whole form should be checked again. The textbook check was done by AI, so this is the human check on it.

### Next steps (from the plan)

3. **Watch real students.** After two or three weeks of use, look at the class view for the questions most students get wrong. A question that nearly everyone fails may be unclear and should be reviewed against its textbook page.
4. **Check the app in a browser.** The new Form 3 to 5 questions and crosswords were tested by `npm test` only, not clicked through on a phone. A quick pass on a 390px wide screen is worth doing.

### Optional tidy-ups

5. Delete the merged branch: `git push origin --delete claude/review-quest-fixes`.
6. A tigerlane card for PR #1 and the later rounds, for traceability (org practice, not required).

## 6. How to work on this safely

- **Before every push:** `npm run typecheck`, `npm test` and `npm run build`. Also run the content validator:
  `node scripts/validate-review.cjs $(ls lib/review/content/form*/*.ts | grep -v index.ts)` (0 errors expected).
- **`main` is production.** Pushing to `main` deploys to Vercel. Prefer a branch and a PR, and check the Vercel status on the head commit before merging.
- **When questions change:** bump the curriculum version, regenerate the teacher guides (`node scripts/generate-teacher-guide-pdfs.cjs`) and the audit docs (`node scripts/generate-review-quest-audit.cjs`, with `KSSM_TEXTBOOK_DIR` pointing at the textbook PDFs), then run `graphify update .` as `CLAUDE.md` asks.
  - In a Claude cloud container, the font setup prefers Inter, while the committed guides use Liberation Sans. Render with a fontconfig that leaves out `56-prefer-inter.conf`, and keep only the guides whose text changed.
  - Without the textbook PDFs, the audit generator leaves the textbook pages empty. Earlier rounds copied those fields across from the committed docs by checkpoint and item id. Check that nothing was lost before committing.
- **Decisions that must hold** (from the plan): a question is removed only under the rule in section 0. Time is recorded but never limited. Students see Malay only, and English is for the teacher. The crossword counts towards the 80% pass mark. The teacher moves students to the next form by hand.
- Follow `CLAUDE.md` for the rest of the app (auth on every private page, Asia/Kuala_Lumpur time handling, invoice rules, no Late attendance state).

- **On Windows,** many tests fail only because a temporary database file is still locked when the test deletes it (`EPERM` from `fs.rmSync`). Load a small script with `node --require` that ignores that one error for `tuition-*` temp folders, then read the real results. CI and Linux are not affected.

## 7. History of the agent sessions

The work was done in Claude Code cloud sessions. A new cloud session can read their transcripts with the `list_events` tool if more detail is needed.

- Audit and planning: `session_019BNWus728HcDUpJSmV3wtc` ("Review Quest question bank audit")
- Landing sessions: round 1 `session_019BNWupwnwoHeVJPT7rqyiJ`, round 2 `session_019BNWuqvkxucmppypSJqhxt`, round 3 `session_019BNWuqpmZDdTtCQ9XFhV2b`, round 4 `session_019BNWuqpmYaWeKhMQaGgsHY`

Lesson from round 1: Claude's push to the repo was refused until the Claude GitHub App was installed on `thayakumar/TuitionManager`. If the repo is made private or moved, that app access has to be set up again.

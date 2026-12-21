# Review Quest Progression Engine

> 61 nodes

## Key Concepts

- **service.ts** (70 connections) — `lib/review/service.ts`
- **A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)** (34 connections) — `docs/REVIEW-QUEST-AUDIT-GUIDE.md`
- **getTeacherStudentReviewReport()** (20 connections) — `lib/review/service.ts`
- **engine.ts** (19 connections) — `lib/review/engine.ts`
- **review/[studentId]/route.ts** (18 connections) — `app/api/review/[studentId]/route.ts`
- **startOrResumeCheckpoint()** (15 connections) — `lib/review/service.ts`
- **submitCheckpointAnswer()** (15 connections) — `lib/review/service.ts`
- **ReviewError** (13 connections) — `lib/review/service.ts`
- **parseForm()** (12 connections) — `lib/review/curriculum.ts`
- **getStudentReviewMap()** (11 connections) — `lib/review/service.ts`
- **selectAttemptItems()** (10 connections) — `lib/review/engine.ts`
- **Skill** (9 connections) — `lib/review/types.ts`
- **findCheckpoint()** (9 connections) — `lib/review/curriculum.ts`
- **gradeItem()** (9 connections) — `lib/review/engine.ts`
- **setTutorCheckpointUnlock()** (9 connections) — `lib/review/service.ts`
- **A. Structured Misconception Taxonomy (338 Chapter-Scoped Tags)** (9 connections) — `docs/REVIEW-QUEST-AUDIT-GUIDE.md`
- **safeStudentId()** (8 connections) — `lib/review/service.ts`
- **POST()** (7 connections) — `app/api/review/[studentId]/route.ts`
- **availableForms()** (7 connections) — `lib/review/curriculum.ts`
- **toClientItem()** (7 connections) — `lib/review/engine.ts`
- **requireAdminActor()** (7 connections) — `lib/review/service.ts`
- **setStudentReviewForm()** (7 connections) — `lib/review/service.ts`
- **buildCurriculumProgress()** (6 connections) — `lib/review/service.ts`
- **requireStudentActor()** (6 connections) — `lib/review/service.ts`
- **B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`)** (6 connections) — `docs/REVIEW-QUEST-AUDIT-GUIDE.md`
- *... and 36 more nodes in this community*

## Relationships

- [KSSM Tingkatan 1 Curriculum Bank](KSSM_Tingkatan_1_Curriculum_Bank.md) (28 shared connections)
- [Question Bank & Teacher Guides](Question_Bank_&_Teacher_Guides.md) (23 shared connections)
- [3D Review Quest Game UI](3D_Review_Quest_Game_UI.md) (15 shared connections)
- [Community 7](Community_7.md) (10 shared connections)
- [Teacher Learner Intelligence Analytics](Teacher_Learner_Intelligence_Analytics.md) (6 shared connections)
- [Community 63](Community_63.md) (6 shared connections)
- [Community 58](Community_58.md) (5 shared connections)
- [Community 20](Community_20.md) (5 shared connections)
- [Community 36](Community_36.md) (4 shared connections)
- [Community 34](Community_34.md) (3 shared connections)
- [Community 100](Community_100.md) (2 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (2 shared connections)

## Source Files

- `app/api/review/[studentId]/route.ts`
- `docs/REVIEW-QUEST-AUDIT-GUIDE.md`
- `lib/review/curriculum.ts`
- `lib/review/engine.ts`
- `lib/review/games.ts`
- `lib/review/service.ts`
- `lib/review/types.ts`

## Audit Trail

- EXTRACTED: 224 (80%)
- INFERRED: 56 (20%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
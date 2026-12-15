# Review Quest Progression Engine

> 48 nodes

## Key Concepts

- **service.ts** (70 connections) — `lib/review/service.ts`
- **engine.ts** (19 connections) — `lib/review/engine.ts`
- **getTeacherStudentReviewReport()** (18 connections) — `lib/review/service.ts`
- **review/[studentId]/route.ts** (18 connections) — `app/api/review/[studentId]/route.ts`
- **startOrResumeCheckpoint()** (14 connections) — `lib/review/service.ts`
- **submitCheckpointAnswer()** (14 connections) — `lib/review/service.ts`
- **ReviewError** (13 connections) — `lib/review/service.ts`
- **curriculumFor()** (13 connections) — `lib/review/curriculum.ts`
- **parseForm()** (11 connections) — `lib/review/curriculum.ts`
- **getStudentReviewMap()** (11 connections) — `lib/review/service.ts`
- **loadEffectiveCurriculum()** (10 connections) — `lib/review/bank.ts`
- **setTutorCheckpointUnlock()** (9 connections) — `lib/review/service.ts`
- **getTeacherReviewOverview()** (8 connections) — `lib/review/service.ts`
- **safeStudentId()** (8 connections) — `lib/review/service.ts`
- **POST()** (7 connections) — `app/api/review/[studentId]/route.ts`
- **availableForms()** (7 connections) — `lib/review/curriculum.ts`
- **requireAdminActor()** (7 connections) — `lib/review/service.ts`
- **setStudentReviewForm()** (7 connections) — `lib/review/service.ts`
- **gradeItem()** (6 connections) — `lib/review/engine.ts`
- **buildCurriculumProgress()** (6 connections) — `lib/review/service.ts`
- **requireStudentActor()** (6 connections) — `lib/review/service.ts`
- **selectAttemptItems()** (5 connections) — `lib/review/engine.ts`
- **toClientItem()** (5 connections) — `lib/review/engine.ts`
- **ClientItem** (4 connections) — `lib/review/types.ts`
- **GradeResult** (4 connections) — `lib/review/types.ts`
- *... and 23 more nodes in this community*

## Relationships

- [Question Bank & Teacher Guides](Question_Bank_&_Teacher_Guides.md) (18 shared connections)
- [3D Review Quest Game UI](3D_Review_Quest_Game_UI.md) (16 shared connections)
- [KSSM Tingkatan 1 Curriculum Bank](KSSM_Tingkatan_1_Curriculum_Bank.md) (15 shared connections)
- [Teacher Learner Intelligence Analytics](Teacher_Learner_Intelligence_Analytics.md) (8 shared connections)
- [Community 81](Community_81.md) (6 shared connections)
- [Community 98](Community_98.md) (5 shared connections)
- [Community 20](Community_20.md) (5 shared connections)
- [Review Game Modes & Timing](Review_Game_Modes_&_Timing.md) (4 shared connections)
- [Community 58](Community_58.md) (3 shared connections)
- [Community 45](Community_45.md) (3 shared connections)
- [Community 101](Community_101.md) (2 shared connections)
- [Community 27](Community_27.md) (1 shared connections)

## Source Files

- `app/api/review/[studentId]/route.ts`
- `lib/review/bank.ts`
- `lib/review/curriculum.ts`
- `lib/review/engine.ts`
- `lib/review/games.ts`
- `lib/review/service.ts`
- `lib/review/types.ts`

## Audit Trail

- EXTRACTED: 217 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
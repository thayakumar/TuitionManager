# Review Quest Progression Engine

> 47 nodes

## Key Concepts

- **service.ts** (70 connections) — `lib/review/service.ts`
- **engine.ts** (19 connections) — `lib/review/engine.ts`
- **getTeacherStudentReviewReport()** (18 connections) — `lib/review/service.ts`
- **review/[studentId]/route.ts** (18 connections) — `app/api/review/[studentId]/route.ts`
- **startOrResumeCheckpoint()** (14 connections) — `lib/review/service.ts`
- **submitCheckpointAnswer()** (14 connections) — `lib/review/service.ts`
- **ReviewError** (13 connections) — `lib/review/service.ts`
- **getStudentReviewMap()** (11 connections) — `lib/review/service.ts`
- **setTutorCheckpointUnlock()** (9 connections) — `lib/review/service.ts`
- **findCheckpoint()** (8 connections) — `lib/review/curriculum.ts`
- **safeStudentId()** (8 connections) — `lib/review/service.ts`
- **POST()** (7 connections) — `app/api/review/[studentId]/route.ts`
- **parseForm()** (7 connections) — `lib/review/curriculum.ts`
- **requireAdminActor()** (7 connections) — `lib/review/service.ts`
- **setStudentReviewForm()** (7 connections) — `lib/review/service.ts`
- **gradeItem()** (6 connections) — `lib/review/engine.ts`
- **buildCurriculumProgress()** (6 connections) — `lib/review/service.ts`
- **requireStudentActor()** (6 connections) — `lib/review/service.ts`
- **ItemResponse** (5 connections) — `lib/review/types.ts`
- **availableForms()** (5 connections) — `lib/review/curriculum.ts`
- **selectAttemptItems()** (5 connections) — `lib/review/engine.ts`
- **toClientItem()** (5 connections) — `lib/review/engine.ts`
- **ClientItem** (4 connections) — `lib/review/types.ts`
- **GradeResult** (4 connections) — `lib/review/types.ts`
- **GET()** (4 connections) — `app/api/review/[studentId]/route.ts`
- *... and 22 more nodes in this community*

## Relationships

- [Question Bank & Teacher Guides](Question_Bank_&_Teacher_Guides.md) (17 shared connections)
- [KSSM Tingkatan 1 Curriculum Bank](KSSM_Tingkatan_1_Curriculum_Bank.md) (16 shared connections)
- [3D Review Quest Game UI](3D_Review_Quest_Game_UI.md) (15 shared connections)
- [Teacher Learner Intelligence Analytics](Teacher_Learner_Intelligence_Analytics.md) (6 shared connections)
- [Admin Review Overview Page](Admin_Review_Overview_Page.md) (5 shared connections)
- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (5 shared connections)
- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (4 shared connections)
- [Review Game Modes & Timing](Review_Game_Modes_&_Timing.md) (4 shared connections)
- [Storage Secrets & Chunked Uploads](Storage_Secrets_&_Chunked_Uploads.md) (2 shared connections)
- [Scoped File Byte-Stream Route](Scoped_File_Byte-Stream_Route.md) (2 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (1 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (1 shared connections)

## Source Files

- `app/api/review/[studentId]/route.ts`
- `lib/review/curriculum.ts`
- `lib/review/engine.ts`
- `lib/review/games.ts`
- `lib/review/service.ts`
- `lib/review/types.ts`

## Audit Trail

- EXTRACTED: 201 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
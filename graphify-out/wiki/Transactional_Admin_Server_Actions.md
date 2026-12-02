# Transactional Admin Server Actions

> 37 nodes

## Key Concepts

- **withTransaction()** (82 connections) — `lib/db.ts`
- **requireAdmin()** (47 connections) — `lib/actions.ts`
- **refresh()** (40 connections) — `lib/actions.ts`
- **studentNotice()** (31 connections) — `lib/actions.ts`
- **createClassQuick()** (17 connections) — `lib/actions.ts`
- **approveRescheduleRequest()** (16 connections) — `lib/actions.ts`
- **createTopic()** (15 connections) — `lib/actions.ts`
- **moveClassQuick()** (15 connections) — `lib/actions.ts`
- **lesson()** (14 connections) — `lib/actions.ts`
- **patchClassAtomic()** (14 connections) — `lib/actions.ts`
- **rejectRescheduleRequest()** (14 connections) — `lib/actions.ts`
- **cancelClass()** (13 connections) — `lib/actions.ts`
- **extendRecurrence()** (13 connections) — `lib/actions.ts`
- **updateClass()** (13 connections) — `lib/actions.ts`
- **deletePostAction()** (12 connections) — `lib/actions.ts`
- **deleteTopic()** (12 connections) — `lib/actions.ts`
- **markAttendance()** (12 connections) — `lib/actions.ts`
- **renameTopic()** (12 connections) — `lib/actions.ts`
- **patchStudentAtomic()** (11 connections) — `lib/actions.ts`
- **report()** (11 connections) — `lib/actions.ts`
- **rescheduleClassQuick()** (11 connections) — `lib/actions.ts`
- **setInvoiceStatus()** (11 connections) — `lib/actions.ts`
- **stopRecurrence()** (11 connections) — `lib/actions.ts`
- **updateStudentQuick()** (11 connections) — `lib/actions.ts`
- **changed()** (9 connections) — `lib/actions.ts`
- *... and 12 more nodes in this community*

## Relationships

- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (69 shared connections)
- [Submission & Comment Rich-Text Validation](Submission_&_Comment_Rich-Text_Validation.md) (46 shared connections)
- [Classroom Post Validation & Mutations](Classroom_Post_Validation_&_Mutations.md) (44 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (22 shared connections)
- [Calendar Wrapper & Reschedule Flows](Calendar_Wrapper_&_Reschedule_Flows.md) (17 shared connections)
- [Invoice Generation & Business Time](Invoice_Generation_&_Business_Time.md) (15 shared connections)
- [Classroom Tabs & Preview Dialogs](Classroom_Tabs_&_Preview_Dialogs.md) (14 shared connections)
- [Collaborative Document Service & API](Collaborative_Document_Service_&_API.md) (9 shared connections)
- [Error Boundary & Classroom Reordering](Error_Boundary_&_Classroom_Reordering.md) (5 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (5 shared connections)
- [Password Hashing & Portal Logins](Password_Hashing_&_Portal_Logins.md) (5 shared connections)
- [MCP Auth & OAuth Consent](MCP_Auth_&_OAuth_Consent.md) (5 shared connections)

## Source Files

- `components/classroom/topic-manager.tsx`
- `components/recurrence-manager.tsx`
- `components/reschedule-actions.tsx`
- `lib/actions.ts`
- `lib/db.ts`

## Audit Trail

- EXTRACTED: 413 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
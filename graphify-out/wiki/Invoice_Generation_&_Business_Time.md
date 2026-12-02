# Invoice Generation & Business Time

> 28 nodes

## Key Concepts

- **invoice-generation.ts** (25 connections) — `lib/invoice-generation.ts`
- **businessDateTime()** (21 connections) — `lib/domain/business-time.ts`
- **business-time.ts** (14 connections) — `lib/domain/business-time.ts`
- **generateMonthlyDrafts()** (13 connections) — `lib/invoice-generation.ts`
- **monthBounds()** (11 connections) — `lib/domain/business-time.ts`
- **generateRangeDrafts()** (11 connections) — `lib/invoice-generation.ts`
- **generateInvoiceQuick()** (10 connections) — `lib/actions.ts`
- **businessDate()** (10 connections) — `lib/domain/business-time.ts`
- **monthly-invoices/route.ts** (9 connections) — `app/api/cron/monthly-invoices/route.ts`
- **nextDate()** (8 connections) — `lib/domain/business-time.ts`
- **generateMonthlyDraftsAction()** (7 connections) — `lib/actions.ts`
- **writeGroups()** (6 connections) — `lib/invoice-generation.ts`
- **monthly-invoices.ts** (6 connections) — `lib/monthly-invoices.ts`
- **Automatic Monthly Draft Invoices Guide** (5 connections) — `docs/MONTHLY-DRAFT-INVOICES.md`
- **Unified Invoice Generation Seam** (5 connections) — `docs/ARCHITECTURE-REFACTOR.md`
- **dueInvoiceMonth()** (4 connections) — `lib/monthly-invoices.ts`
- **GET()** (3 connections) — `app/api/cron/monthly-invoices/route.ts`
- **billingMonth()** (3 connections) — `lib/domain/business-time.ts`
- **createDraftInvoice()** (3 connections) — `lib/invoice-generation.ts`
- **unclaimedLessons()** (3 connections) — `lib/invoice-generation.ts`
- **Malaysia Month-End Cron Window and Atomic Completion Marker** (3 connections) — `docs/MONTHLY-DRAFT-INVOICES.md`
- **run()** (2 connections) — `components/monthly-drafts-button.tsx`
- **roundedItems()** (2 connections) — `lib/invoice-generation.ts`
- **vercel.json** (2 connections) — `vercel.json`
- **InvoiceEligibleLesson** (1 connections) — `lib/invoice-generation.ts`
- *... and 3 more nodes in this community*

## Relationships

- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (15 shared connections)
- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (14 shared connections)
- [Submission & Comment Rich-Text Validation](Submission_&_Comment_Rich-Text_Validation.md) (8 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (7 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (6 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (6 shared connections)
- [Architecture Policy & Domain Glossary](Architecture_Policy_&_Domain_Glossary.md) (5 shared connections)
- [Classroom Post Validation & Mutations](Classroom_Post_Validation_&_Mutations.md) (4 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (3 shared connections)
- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (3 shared connections)
- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (1 shared connections)
- [Monthly Draft Invoice Tests](Monthly_Draft_Invoice_Tests.md) (1 shared connections)

## Source Files

- `app/api/cron/monthly-invoices/route.ts`
- `components/monthly-drafts-button.tsx`
- `docs/ARCHITECTURE-REFACTOR.md`
- `docs/MONTHLY-DRAFT-INVOICES.md`
- `lib/actions.ts`
- `lib/domain/business-time.ts`
- `lib/invoice-generation.ts`
- `lib/monthly-invoices.ts`
- `vercel.json`

## Audit Trail

- EXTRACTED: 128 (97%)
- INFERRED: 4 (3%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
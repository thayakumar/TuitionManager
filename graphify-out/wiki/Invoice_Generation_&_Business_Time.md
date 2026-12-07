# Invoice Generation & Business Time

> 33 nodes

## Key Concepts

- **ActionValidationError** (80 connections) — `lib/action-errors.ts`
- **invoice-generation.ts** (25 connections) — `lib/invoice-generation.ts`
- **businessDateTime()** (21 connections) — `lib/domain/business-time.ts`
- **business-time.ts** (14 connections) — `lib/domain/business-time.ts`
- **extendRecurrence()** (13 connections) — `lib/actions.ts`
- **generateMonthlyDrafts()** (13 connections) — `lib/invoice-generation.ts`
- **monthBounds()** (11 connections) — `lib/domain/business-time.ts`
- **generateRangeDrafts()** (11 connections) — `lib/invoice-generation.ts`
- **generateInvoiceQuick()** (10 connections) — `lib/actions.ts`
- **businessDate()** (10 connections) — `lib/domain/business-time.ts`
- **generateRecurrence()** (9 connections) — `lib/actions.ts`
- **monthly-invoices/route.ts** (9 connections) — `app/api/cron/monthly-invoices/route.ts`
- **nextDate()** (8 connections) — `lib/domain/business-time.ts`
- **generateMonthlyDraftsAction()** (7 connections) — `lib/actions.ts`
- **writeGroups()** (6 connections) — `lib/invoice-generation.ts`
- **monthly-invoices.ts** (6 connections) — `lib/monthly-invoices.ts`
- **Automatic Monthly Draft Invoices Guide** (5 connections) — `docs/MONTHLY-DRAFT-INVOICES.md`
- **Unified Invoice Generation Seam** (5 connections) — `docs/ARCHITECTURE-REFACTOR.md`
- **save()** (4 connections) — `components/recurrence-manager.tsx`
- **dueInvoiceMonth()** (4 connections) — `lib/monthly-invoices.ts`
- **GET()** (3 connections) — `app/api/cron/monthly-invoices/route.ts`
- **billingMonth()** (3 connections) — `lib/domain/business-time.ts`
- **createDraftInvoice()** (3 connections) — `lib/invoice-generation.ts`
- **unclaimedLessons()** (3 connections) — `lib/invoice-generation.ts`
- **Malaysia Month-End Cron Window and Atomic Completion Marker** (3 connections) — `docs/MONTHLY-DRAFT-INVOICES.md`
- *... and 8 more nodes in this community*

## Relationships

- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (41 shared connections)
- [Community 23](Community_23.md) (27 shared connections)
- [Community 37](Community_37.md) (15 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (12 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (10 shared connections)
- [Community 56](Community_56.md) (8 shared connections)
- [Student & Parent Portal Pages](Student_&_Parent_Portal_Pages.md) (7 shared connections)
- [Community 87](Community_87.md) (6 shared connections)
- [Family Chat & Submission Uploader](Family_Chat_&_Submission_Uploader.md) (5 shared connections)
- [Community 11](Community_11.md) (4 shared connections)
- [Community 30](Community_30.md) (4 shared connections)
- [Community 98](Community_98.md) (2 shared connections)

## Source Files

- `app/api/cron/monthly-invoices/route.ts`
- `components/monthly-drafts-button.tsx`
- `components/recurrence-manager.tsx`
- `docs/ARCHITECTURE-REFACTOR.md`
- `docs/MONTHLY-DRAFT-INVOICES.md`
- `lib/action-errors.ts`
- `lib/actions.ts`
- `lib/domain/business-time.ts`
- `lib/invoice-generation.ts`
- `lib/monthly-invoices.ts`
- `vercel.json`

## Audit Trail

- EXTRACTED: 220 (98%)
- INFERRED: 4 (2%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
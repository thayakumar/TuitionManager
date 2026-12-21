# Invoice Generation & Business Time

> 26 nodes

## Key Concepts

- **invoice-generation.ts** (25 connections) — `lib/invoice-generation.ts`
- **business-time.ts** (14 connections) — `lib/domain/business-time.ts`
- **generateMonthlyDrafts()** (13 connections) — `lib/invoice-generation.ts`
- **businessDate()** (11 connections) — `lib/domain/business-time.ts`
- **generateRangeDrafts()** (11 connections) — `lib/invoice-generation.ts`
- **generateInvoiceQuick()** (10 connections) — `lib/actions.ts`
- **monthBounds()** (9 connections) — `lib/domain/business-time.ts`
- **monthly-invoices/route.ts** (9 connections) — `app/api/cron/monthly-invoices/route.ts`
- **nextDate()** (8 connections) — `lib/domain/business-time.ts`
- **generateInvoiceResult()** (7 connections) — `lib/actions.ts`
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
- **roundedItems()** (2 connections) — `lib/invoice-generation.ts`
- **vercel.json** (2 connections) — `vercel.json`
- **InvoiceEligibleLesson** (1 connections) — `lib/invoice-generation.ts`
- **dynamic** (1 connections) — `app/api/cron/monthly-invoices/route.ts`
- **maxDuration** (1 connections) — `app/api/cron/monthly-invoices/route.ts`
- *... and 1 more nodes in this community*

## Relationships

- [Community 20](Community_20.md) (8 shared connections)
- [Community 120](Community_120.md) (8 shared connections)
- [Community 47](Community_47.md) (8 shared connections)
- [Community 114](Community_114.md) (6 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (5 shared connections)
- [Community 115](Community_115.md) (5 shared connections)
- [Community 32](Community_32.md) (4 shared connections)
- [Community 27](Community_27.md) (3 shared connections)
- [Community 81](Community_81.md) (3 shared connections)
- [Community 76](Community_76.md) (3 shared connections)
- [Community 2](Community_2.md) (2 shared connections)
- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (2 shared connections)

## Source Files

- `app/api/cron/monthly-invoices/route.ts`
- `docs/ARCHITECTURE-REFACTOR.md`
- `docs/MONTHLY-DRAFT-INVOICES.md`
- `lib/actions.ts`
- `lib/domain/business-time.ts`
- `lib/invoice-generation.ts`
- `lib/monthly-invoices.ts`
- `vercel.json`

## Audit Trail

- EXTRACTED: 110 (96%)
- INFERRED: 4 (4%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
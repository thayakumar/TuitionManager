# Turso libSQL Database & Migrations

> 27 nodes

## Key Concepts

- **db.ts** (97 connections) — `lib/db.ts`
- **queryAll()** (73 connections) — `lib/db.ts`
- **ensureMigrated()** (8 connections) — `lib/db.ts`
- **getClient()** (8 connections) — `lib/db.ts`
- **initialize()** (5 connections) — `lib/db.ts`
- **migrate.mjs** (5 connections) — `scripts/migrate.mjs`
- **applyMigration()** (3 connections) — `lib/db.ts`
- **migrate()** (3 connections) — `lib/db.ts`
- **paged()** (3 connections) — `lib/mcp/catalog.ts`
- **readSchemaVersion()** (2 connections) — `lib/db.ts`
- **rowToObject()** (2 connections) — `lib/db.ts`
- **writeSchemaVersion()** (2 connections) — `lib/db.ts`
- **SCHEMA_VERSION** (2 connections) — `lib/db.ts`
- **migrateClassroomConversation()** (1 connections) — `lib/db.ts`
- **migrateDiagnostics()** (1 connections) — `lib/db.ts`
- **migrateDocuments()** (1 connections) — `lib/db.ts`
- **migrateFamilyChat()** (1 connections) — `lib/db.ts`
- **migrateMcp()** (1 connections) — `lib/db.ts`
- **migratePostOrder()** (1 connections) — `lib/db.ts`
- **migrateReviewBankItems()** (1 connections) — `lib/db.ts`
- **migrateReviewQuest()** (1 connections) — `lib/db.ts`
- **migrateSecurityAndIndexes()** (1 connections) — `lib/db.ts`
- **migrateStudentProfile()** (1 connections) — `lib/db.ts`
- **migrateWhiteboards()** (1 connections) — `lib/db.ts`
- **ADDED_COLUMNS** (1 connections) — `lib/db.ts`
- *... and 2 more nodes in this community*

## Relationships

- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (16 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (14 shared connections)
- [Student & Parent Portal Pages](Student_&_Parent_Portal_Pages.md) (13 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (9 shared connections)
- [Student Directory & Parent Invoices](Student_Directory_&_Parent_Invoices.md) (9 shared connections)
- [Student Records & KL Formatting](Student_Records_&_KL_Formatting.md) (9 shared connections)
- [Invoices & Financial History Pages](Invoices_&_Financial_History_Pages.md) (8 shared connections)
- [Classroom Scoped Access Guard](Classroom_Scoped_Access_Guard.md) (6 shared connections)
- [Classroom Domain Types & Views](Classroom_Domain_Types_&_Views.md) (6 shared connections)
- [Password Hashing & Portal Logins](Password_Hashing_&_Portal_Logins.md) (5 shared connections)
- [Classroom Assignment Detail & RichText](Classroom_Assignment_Detail_&_RichText.md) (5 shared connections)
- [Scheduling & Billing Action Dialogs](Scheduling_&_Billing_Action_Dialogs.md) (5 shared connections)

## Source Files

- `lib/db.ts`
- `lib/mcp/catalog.ts`
- `scripts/migrate.mjs`

## Audit Trail

- EXTRACTED: 178 (94%)
- INFERRED: 11 (6%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
# Turso libSQL Database & Migrations

> 25 nodes

## Key Concepts

- **db.ts** (97 connections) — `lib/db.ts`
- **ensureMigrated()** (8 connections) — `lib/db.ts`
- **getClient()** (8 connections) — `lib/db.ts`
- **initialize()** (5 connections) — `lib/db.ts`
- **migrate.mjs** (5 connections) — `scripts/migrate.mjs`
- **applyMigration()** (3 connections) — `lib/db.ts`
- **migrate()** (3 connections) — `lib/db.ts`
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
- **INCREMENTAL_MIGRATIONS** (1 connections) — `lib/db.ts`
- **writeQueue** (1 connections) — `lib/db.ts`

## Relationships

- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (7 shared connections)
- [Admin & Student Notification Pages](Admin_&_Student_Notification_Pages.md) (6 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (6 shared connections)
- [Student & Parent Portal Pages](Student_&_Parent_Portal_Pages.md) (6 shared connections)
- [Password Hashing & Portal Logins](Password_Hashing_&_Portal_Logins.md) (5 shared connections)
- [Community 11](Community_11.md) (4 shared connections)
- [Classroom Assignment Detail & RichText](Classroom_Assignment_Detail_&_RichText.md) (4 shared connections)
- [Invoices & Financial History Pages](Invoices_&_Financial_History_Pages.md) (4 shared connections)
- [Student Directory & Parent Invoices](Student_Directory_&_Parent_Invoices.md) (4 shared connections)
- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (3 shared connections)
- [Classroom Scoped Access Guard](Classroom_Scoped_Access_Guard.md) (3 shared connections)
- [Community 82](Community_82.md) (3 shared connections)

## Source Files

- `lib/db.ts`
- `scripts/migrate.mjs`

## Audit Trail

- EXTRACTED: 107 (91%)
- INFERRED: 11 (9%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
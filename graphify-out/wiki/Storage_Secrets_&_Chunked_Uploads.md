# Storage Secrets & Chunked Uploads

> 20 nodes

## Key Concepts

- **verifyAdminSession()** (41 connections) — `lib/auth.ts`
- **getStorageSecret()** (15 connections) — `lib/storage-config.ts`
- **storage-config.ts** (13 connections) — `lib/storage-config.ts`
- **export.ts** (12 connections) — `lib/export.ts`
- **chunk/route.ts** (11 connections) — `app/api/upload/chunk/route.ts`
- **setup/route.ts** (9 connections) — `app/api/storage/setup/route.ts`
- **PUT()** (5 connections) — `app/api/upload/chunk/route.ts`
- **exportClassesCsv()** (5 connections) — `lib/export.ts`
- **exportInvoicesCsv()** (5 connections) — `lib/export.ts`
- **exportStudentsCsv()** (5 connections) — `lib/export.ts`
- **requireAdmin()** (4 connections) — `lib/auth.ts`
- **toCsv()** (4 connections) — `lib/export.ts`
- **GET()** (3 connections) — `app/api/storage/setup/route.ts`
- **drive-connector-script.ts** (3 connections) — `lib/drive-connector-script.ts`
- **DRIVE_CONNECTOR_SCRIPT** (3 connections) — `lib/drive-connector-script.ts`
- **failure()** (2 connections) — `app/api/upload/chunk/route.ts`
- **dynamic** (1 connections) — `app/api/storage/setup/route.ts`
- **dynamic** (1 connections) — `app/api/upload/chunk/route.ts`
- **headers** (1 connections) — `app/api/upload/chunk/route.ts`
- **maxDuration** (1 connections) — `app/api/upload/chunk/route.ts`

## Relationships

- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (10 shared connections)
- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (9 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (7 shared connections)
- [Recent Upload Polling Route](Recent_Upload_Polling_Route.md) (6 shared connections)
- [Scoped File Byte-Stream Route](Scoped_File_Byte-Stream_Route.md) (5 shared connections)
- [Student Directory & Parent Invoices](Student_Directory_&_Parent_Invoices.md) (4 shared connections)
- [Collaborative Document Service & API](Collaborative_Document_Service_&_API.md) (3 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (3 shared connections)
- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (3 shared connections)
- [Student Records & KL Formatting](Student_Records_&_KL_Formatting.md) (2 shared connections)
- [Submission & Comment Rich-Text Validation](Submission_&_Comment_Rich-Text_Validation.md) (2 shared connections)
- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (2 shared connections)

## Source Files

- `app/api/storage/setup/route.ts`
- `app/api/upload/chunk/route.ts`
- `lib/auth.ts`
- `lib/drive-connector-script.ts`
- `lib/export.ts`
- `lib/storage-config.ts`

## Audit Trail

- EXTRACTED: 107 (97%)
- INFERRED: 3 (3%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
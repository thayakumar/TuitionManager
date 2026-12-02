# Scoped File Byte-Stream Route

> 11 nodes

## Key Concepts

- **getStudentSession()** (34 connections) — `lib/auth.ts`
- **[fileId]/route.ts** (24 connections) — `app/api/files/[fileId]/route.ts`
- **serveFile()** (9 connections) — `app/api/files/[fileId]/route.ts`
- **LegacyConnectorError** (2 connections) — `app/api/files/[fileId]/route.ts`
- **read()** (2 connections) — `app/api/files/[fileId]/route.ts`
- **requireStudent()** (2 connections) — `lib/auth.ts`
- **GET** (2 connections) — `app/api/files/[fileId]/route.ts`
- **dynamic** (1 connections) — `app/api/files/[fileId]/route.ts`
- **HEAD** (1 connections) — `app/api/files/[fileId]/route.ts`
- **headers** (1 connections) — `app/api/files/[fileId]/route.ts`
- **maxDuration** (1 connections) — `app/api/files/[fileId]/route.ts`

## Relationships

- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (9 shared connections)
- [Storage Secrets & Chunked Uploads](Storage_Secrets_&_Chunked_Uploads.md) (5 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (5 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (4 shared connections)
- [Recent Upload Polling Route](Recent_Upload_Polling_Route.md) (3 shared connections)
- [Collaborative Document Service & API](Collaborative_Document_Service_&_API.md) (3 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (2 shared connections)
- [JaaS Live Meeting & Notes](JaaS_Live_Meeting_&_Notes.md) (2 shared connections)
- [Student Records & KL Formatting](Student_Records_&_KL_Formatting.md) (2 shared connections)
- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (2 shared connections)
- [Classroom Scoped Access Guard](Classroom_Scoped_Access_Guard.md) (2 shared connections)
- [Student Diagnostics Engine](Student_Diagnostics_Engine.md) (2 shared connections)

## Source Files

- `app/api/files/[fileId]/route.ts`
- `lib/auth.ts`

## Audit Trail

- EXTRACTED: 67 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
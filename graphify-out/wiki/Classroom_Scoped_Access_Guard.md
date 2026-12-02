# Classroom Scoped Access Guard

> 10 nodes

## Key Concepts

- **classroom-access.ts** (11 connections) — `lib/classroom-access.ts`
- **classroomAccess()** (8 connections) — `lib/classroom-access.ts`
- **attachments/route.ts** (8 connections) — `app/api/classroom/posts/[postId]/attachments/route.ts`
- **comments/route.ts** (8 connections) — `app/api/classroom/posts/[postId]/comments/route.ts`
- **ClassroomAccessError** (6 connections) — `lib/classroom-access.ts`
- **GET()** (3 connections) — `app/api/classroom/posts/[postId]/attachments/route.ts`
- **GET()** (2 connections) — `app/api/classroom/posts/[postId]/comments/route.ts`
- **.constructor()** (1 connections) — `lib/classroom-access.ts`
- **dynamic** (1 connections) — `app/api/classroom/posts/[postId]/attachments/route.ts`
- **dynamic** (1 connections) — `app/api/classroom/posts/[postId]/comments/route.ts`

## Relationships

- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (6 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (3 shared connections)
- [MCP Server & Scoped Agent Context](MCP_Server_&_Scoped_Agent_Context.md) (2 shared connections)
- [Storage Secrets & Chunked Uploads](Storage_Secrets_&_Chunked_Uploads.md) (2 shared connections)
- [Scoped File Byte-Stream Route](Scoped_File_Byte-Stream_Route.md) (2 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (1 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (1 shared connections)

## Source Files

- `app/api/classroom/posts/[postId]/attachments/route.ts`
- `app/api/classroom/posts/[postId]/comments/route.ts`
- `lib/classroom-access.ts`

## Audit Trail

- EXTRACTED: 33 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
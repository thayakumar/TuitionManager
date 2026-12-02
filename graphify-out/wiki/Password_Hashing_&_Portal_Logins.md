# Password Hashing & Portal Logins

> 23 nodes

## Key Concepts

- **execute()** (31 connections) — `lib/db.ts`
- **password.ts** (14 connections) — `lib/password.ts`
- **loginAdmin()** (12 connections) — `lib/actions.ts`
- **loginStudent()** (10 connections) — `lib/actions.ts`
- **changeAdminPasswordAction()** (9 connections) — `lib/actions.ts`
- **hashToken()** (7 connections) — `lib/auth.ts`
- **clearLoginFailures()** (6 connections) — `lib/password.ts`
- **recordLoginFailure()** (6 connections) — `lib/password.ts`
- **verifyPassword()** (6 connections) — `lib/password.ts`
- **createAdminSession()** (5 connections) — `lib/auth.ts`
- **createStudentSession()** (5 connections) — `lib/auth.ts`
- **destroyAdminSession()** (5 connections) — `lib/auth.ts`
- **destroyStudentSession()** (5 connections) — `lib/auth.ts`
- **isLoginRateLimited()** (5 connections) — `lib/password.ts`
- **loginLimitKey()** (5 connections) — `lib/password.ts`
- **hashPassword()** (4 connections) — `lib/password.ts`
- **logoutAdmin()** (3 connections) — `lib/actions.ts`
- **logoutStudent()** (3 connections) — `lib/actions.ts`
- **queuedWrite()** (3 connections) — `lib/db.ts`
- **handleSubmit()** (2 connections) — `app/portal/admin/page.tsx`
- **handleSubmit()** (2 connections) — `app/portal/student/page.tsx`
- **sha256Hex()** (2 connections) — `lib/password.ts`
- **timingSafeTextEqual()** (2 connections) — `lib/password.ts`

## Relationships

- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (19 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (6 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (6 shared connections)
- [MCP Auth & OAuth Consent](MCP_Auth_&_OAuth_Consent.md) (6 shared connections)
- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (5 shared connections)
- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (5 shared connections)
- [Class & Invoice Detail Pages](Class_&_Invoice_Detail_Pages.md) (4 shared connections)
- [Submission & Comment Rich-Text Validation](Submission_&_Comment_Rich-Text_Validation.md) (3 shared connections)
- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (3 shared connections)
- [Portal Shells & Notification Toasts](Portal_Shells_&_Notification_Toasts.md) (2 shared connections)
- [Recent Upload Polling Route](Recent_Upload_Polling_Route.md) (2 shared connections)
- [Storage Secrets & Chunked Uploads](Storage_Secrets_&_Chunked_Uploads.md) (2 shared connections)

## Source Files

- `app/portal/admin/page.tsx`
- `app/portal/student/page.tsx`
- `lib/actions.ts`
- `lib/auth.ts`
- `lib/db.ts`
- `lib/password.ts`

## Audit Trail

- EXTRACTED: 109 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
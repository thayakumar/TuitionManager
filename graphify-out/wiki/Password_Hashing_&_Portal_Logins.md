# Password Hashing & Portal Logins

> 24 nodes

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
- **onSubmit()** (2 connections) — `components/change-password-form.tsx`
- **sha256Hex()** (2 connections) — `lib/password.ts`
- **timingSafeTextEqual()** (2 connections) — `lib/password.ts`

## Relationships

- [Core Mutations & Grading Actions](Core_Mutations_&_Grading_Actions.md) (19 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (7 shared connections)
- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (7 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (6 shared connections)
- [Turso libSQL Database & Migrations](Turso_libSQL_Database_&_Migrations.md) (5 shared connections)
- [Community 82](Community_82.md) (4 shared connections)
- [Attachment Transfer & Upload Authority](Attachment_Transfer_&_Upload_Authority.md) (3 shared connections)
- [Community 78](Community_78.md) (3 shared connections)
- [Community 11](Community_11.md) (2 shared connections)
- [Portal Shells & Notification Toasts](Portal_Shells_&_Notification_Toasts.md) (2 shared connections)
- [MCP Auth & OAuth Consent](MCP_Auth_&_OAuth_Consent.md) (2 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (2 shared connections)

## Source Files

- `app/portal/admin/page.tsx`
- `app/portal/student/page.tsx`
- `components/change-password-form.tsx`
- `lib/actions.ts`
- `lib/auth.ts`
- `lib/db.ts`
- `lib/password.ts`

## Audit Trail

- EXTRACTED: 110 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
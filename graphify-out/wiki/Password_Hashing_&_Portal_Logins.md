# Password Hashing & Portal Logins

> 25 nodes

## Key Concepts

- **execute()** (31 connections) — `lib/db.ts`
- **password.ts** (14 connections) — `lib/password.ts`
- **loginAdmin()** (12 connections) — `lib/actions.ts`
- **loginStudent()** (10 connections) — `lib/actions.ts`
- **changeAdminPasswordAction()** (9 connections) — `lib/actions.ts`
- **getClient()** (8 connections) — `lib/db.ts`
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

- [Community 40](Community_40.md) (17 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (7 shared connections)
- [Transactional Admin Server Actions](Transactional_Admin_Server_Actions.md) (7 shared connections)
- [Community 30](Community_30.md) (7 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (6 shared connections)
- [Community 82](Community_82.md) (4 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (3 shared connections)
- [MCP Auth & OAuth Consent](MCP_Auth_&_OAuth_Consent.md) (3 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (3 shared connections)
- [Community 38](Community_38.md) (3 shared connections)
- [Student & Parent Portal Pages](Student_&_Parent_Portal_Pages.md) (2 shared connections)
- [Portal Shells & Notification Toasts](Portal_Shells_&_Notification_Toasts.md) (2 shared connections)

## Source Files

- `app/portal/admin/page.tsx`
- `app/portal/student/page.tsx`
- `components/change-password-form.tsx`
- `lib/actions.ts`
- `lib/auth.ts`
- `lib/db.ts`
- `lib/password.ts`

## Audit Trail

- EXTRACTED: 117 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*
# Graph Report - TuitionManager  (2026-12-03)

## Corpus Check
- 365 files · ~377,100 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2550 nodes · 8785 edges · 121 communities (110 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `01cc9a32`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Portal Shells & Notification Toasts
- Classroom Tabs & Preview Dialogs
- Calendar Grid & Month Views
- Shared UI Button & Routing
- diagnostics.ts
- classroom-tabs.tsx
- Page Authorization & Schedule Shell
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- admin-actions.ts
- Collaborative Document Service & API
- fmtDateTime
- KSSM Tingkatan 1 Curriculum Bank
- Family Chat & Submission Uploader
- 3D Review Quest Game UI
- generate-invoice-dialog.tsx
- Question Bank & Teacher Guides
- Student & Parent Portal Pages
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- updatePost
- Attachment Transfer & Upload Authority
- Student Directory & Parent Invoices
- lib/types.ts
- Calendar Wrapper & Reschedule Flows
- Invoice Generation & Business Time
- authorize/page.tsx
- db.ts
- Isolated Office Editor Package
- MCP OAuth 2.1 Token Endpoints
- Invoices & Financial History Pages
- MCP Streamable HTTP & Discovery
- workspace.tsx
- JaaS Live Meeting & Notes
- Password Hashing & Portal Logins
- ActionValidationError
- MCP Admin Operation Catalog
- actions.ts
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- diagnostic-scoring.ts
- Current User Capabilities and Business Test Guide
- document-library.tsx
- MCP Server & Scoped Agent Context
- whiteboards.test.cjs
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- getStudentSession
- Student Diagnostics Test Suite
- ActionValidationError
- Icon Stack & Checkbox Primitives
- upload/route.ts
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- event-calendar-lib.tsx
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- ref_node_assert
- Audit Regression Test Suite
- Core Business Logic Tests
- Classroom View Authorization Tests
- Monthly Draft Invoice Tests
- Portal UI Page Stress Tests
- Submitted Work Lineage Tests
- main.tsx
- Office Editor TypeScript Config
- Review Question Bank Validator
- HTTP Input Validation Stress Tests
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- classes/[id]/page.tsx
- verifyAdminSession
- security.test.cjs
- Question Bank Studio Manager
- admin.ts
- MCP Setup Guide & Stdio Bridge
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- Documents and Spreadsheets Subsystem Guide
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- Optimistic Chat Outbox Reconciliation
- NPM Workspace Lifecycle Scripts
- devDependencies
- actionError
- @tiptap/extension-image
- src/sheet.tsx
- diagnostics/[studentId]/route.ts
- Next.js Route Redirect Middleware
- scripts
- Next.js Framework Configuration
- ref_typescript
- @libsql/client
- id
- package.json
- date-fns
- react-day-picker
- DiagnosticQuestionnaire
- Sanitize-HTML Security Dependency
- verifyAdminSession
- switch.tsx
- zod
- jose
- @radix-ui/react-popover
- @tiptap/extension-link

## God Nodes (most connected - your core abstractions)
1. `Button` - 169 edges
2. `next` - 115 edges
3. `lucide-react` - 110 edges
4. `actionError()` - 83 edges
5. `withTransaction()` - 82 edges
6. `ActionValidationError` - 80 edges
7. `queryAll()` - 73 edges
8. `PageHeader()` - 73 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (121 total, 11 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (58): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+50 more)

### Community 1 - "Portal Shells & Notification Toasts"
Cohesion: 0.05
Nodes (65): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+57 more)

### Community 2 - "Classroom Tabs & Preview Dialogs"
Cohesion: 0.15
Nodes (37): ImagePreviewDialog(), CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog() (+29 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+53 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.10
Nodes (26): GlobalError(), AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), GradeSubmissionForm(), JitsiMeeting(), Window (+18 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.14
Nodes (27): dynamic, GET(), dynamic, POST(), DIAGNOSTIC_VERSION, DiagnosticBank, loadDiagnosticBank(), publicQuestions() (+19 more)

### Community 6 - "classroom-tabs.tsx"
Cohesion: 0.07
Nodes (66): dynamic, StudentClassroomPage(), AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage() (+58 more)

### Community 7 - "Page Authorization & Schedule Shell"
Cohesion: 0.08
Nodes (37): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), Documents(), dynamic, dynamic, iconForType() (+29 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.04
Nodes (51): assert, crypto, fixture(), load(), fs, Module, os, path (+43 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.09
Nodes (50): dynamic, failure(), GET(), NO_STORE, POST(), AdminReviewOverviewPage(), dynamic, fmtDuration() (+42 more)

### Community 11 - "admin-actions.ts"
Cohesion: 0.32
Nodes (9): AgentsPage(), dynamic, AgentConnections(), Connection, browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+1 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "fmtDateTime"
Cohesion: 0.13
Nodes (21): dynamic, LessonWhiteboard(), dynamic, ParentReportsPage(), dynamic, ReportRecord, sections, StudentHistory() (+13 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.04
Nodes (56): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+48 more)

### Community 15 - "Family Chat & Submission Uploader"
Cohesion: 0.09
Nodes (32): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+24 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.11
Nodes (28): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+20 more)

### Community 17 - "generate-invoice-dialog.tsx"
Cohesion: 0.17
Nodes (21): dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), DashboardQuickActions(), DashboardScheduleEmpty(), StudentOption, Field() (+13 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.12
Nodes (34): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+26 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.19
Nodes (27): ClassDetailPage(), ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, dynamic, NewInvoicePage() (+19 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.24
Nodes (33): save(), resolve(), addPostAttachment(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick() (+25 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.14
Nodes (25): dynamic, fail(), GET(), POST(), ensureMigrated(), getClient(), initialize(), migrate() (+17 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.14
Nodes (17): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+9 more)

### Community 23 - "updatePost"
Cohesion: 0.20
Nodes (14): remove(), errorMessage(), submit(), create(), attachFiles(), createPostAction(), generateInvoiceResult(), moveClassworkPost() (+6 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.15
Nodes (23): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+15 more)

### Community 25 - "Student Directory & Parent Invoices"
Cohesion: 0.17
Nodes (24): dynamic, ParentInvoicesPage(), dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), dynamic, StudentsPage() (+16 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.08
Nodes (33): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), FormBusy(), PrintButton(), WhatsAppShare() (+25 more)

### Community 27 - "Calendar Wrapper & Reschedule Flows"
Cohesion: 0.12
Nodes (27): dynamic, SchedulePage(), dynamic, NewRecurringPage(), ExportButton(), DAYS, RecurringScheduleDialog(), submit() (+19 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (20): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateMonthlyDraftsAction(), billingMonth() (+12 more)

### Community 29 - "authorize/page.tsx"
Cohesion: 0.33
Nodes (7): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), Authorization, authorization(), client()

### Community 30 - "db.ts"
Cohesion: 0.10
Nodes (10): dynamic, StudentNoteRow, ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS, queryAll(), rowToObject(), writeQueue (+2 more)

### Community 31 - "Isolated Office Editor Package"
Cohesion: 0.14
Nodes (19): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31 (+11 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.24
Nodes (13): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+5 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.22
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+9 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.15
Nodes (17): dynamic, GET(), DELETE, dynamic, maxDuration, POST(), runtime, dynamic (+9 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (23): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), DiagnosticReportView(), strandNames (+15 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "Password Hashing & Portal Logins"
Cohesion: 0.23
Nodes (17): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), createAdminSession(), execute() (+9 more)

### Community 38 - "ActionValidationError"
Cohesion: 0.21
Nodes (19): handleSubmit(), markRead(), PostComments(), remove(), submit(), addStudentNote(), deletePostComment(), markAllNotificationsRead() (+11 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.11
Nodes (16): deleteStudentNote(), saveReportQuick(), checked(), Context, date, empty, fields, file (+8 more)

### Community 40 - "actions.ts"
Cohesion: 0.11
Nodes (31): handleSubmit(), activeStudent(), ClassroomPost, createParentRescheduleRequest(), createRescheduleRequest(), createStudent(), createStudentQuick(), deactivateStudent() (+23 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, lucide-react@^0.417.0, next@15.5.29 (+17 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "diagnostic-scoring.ts"
Cohesion: 0.15
Nodes (20): ACTION_TEMPLATES, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer(), computeDiagnosticReport(), diagnosticBand() (+12 more)

### Community 45 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.17
Nodes (12): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Excaliflow Personal and Lesson Whiteboards (+4 more)

### Community 46 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.16
Nodes (13): DomainError, agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal() (+5 more)

### Community 48 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "Database Write Serialization Tests"
Cohesion: 0.10
Nodes (17): script, assert, fs, Module, os, path, test, ts (+9 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.11
Nodes (22): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, { form2 }, { form3 } (+14 more)

### Community 52 - "Concurrent State Stress Tests"
Cohesion: 0.12
Nodes (15): admin, assert, {AsyncLocalStorage}, configure(), fixture(), load(), fs, Module (+7 more)

### Community 53 - "Root TypeScript Compiler Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 54 - "getStudentSession"
Cohesion: 0.18
Nodes (14): dynamic, dynamic, GET(), getStudentSession(), requireStudent(), ChatActor, chatActor(), ChatError (+6 more)

### Community 55 - "Student Diagnostics Test Suite"
Cohesion: 0.12
Nodes (14): admin, assert, configure(), fixture(), load(), fs, Module, os (+6 more)

### Community 56 - "ActionValidationError"
Cohesion: 0.17
Nodes (14): handleSubmit(), ActionValidationError, deleteInvoice(), getNotifications(), gradeSubmissionAction(), gradeSubmissionResult(), saveDuitNowQR(), setInvoiceStatus() (+6 more)

### Community 57 - "Icon Stack & Checkbox Primitives"
Cohesion: 0.09
Nodes (15): EVENT_CALENDAR_COLORS, EventCalendarChipContext, EventCalendarChipContextValue, EventCalendarEventProps, EventCalendarWeekRow, EventCalendarMoreIndicatorProps, EventCalendarSegment, IconStack() (+7 more)

### Community 58 - "upload/route.ts"
Cohesion: 0.22
Nodes (12): connect(), dynamic, GET(), headers, POST(), matchesType(), POST(), currentUploadActor() (+4 more)

### Community 59 - "Family Chat Integration Tests"
Cohesion: 0.13
Nodes (13): admin, assert, fixture(), load(), fs, Module, os, parent (+5 more)

### Community 60 - "Business Rules Stress Tests"
Cohesion: 0.14
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 61 - "Review Quest Engine Tests"
Cohesion: 0.16
Nodes (11): assert, fixture(), load(), resolveTs(), fs, Module, os, path (+3 more)

### Community 62 - "Teacher Learner Intelligence Analytics"
Cohesion: 0.24
Nodes (11): AdminStudentReviewDetailPage(), dynamic, fmtDate(), fmtDuration(), ItemFilter, TeacherStudentAnalytics(), handleSaveStudentForm(), handleSwitchViewingForm() (+3 more)

### Community 63 - "event-calendar-lib.tsx"
Cohesion: 0.09
Nodes (29): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, defaultEventOrder(), eventsOverlap(), getViewDateRange(), isBarOccurrence() (+21 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.22
Nodes (12): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, PASS_PERCENT, SECONDS_PER_KIND, GameId, ItemKind (+4 more)

### Community 66 - "ref_node_assert"
Cohesion: 0.18
Nodes (9): assert, file, fs, m, Module, path, sample, test (+1 more)

### Community 67 - "Audit Regression Test Suite"
Cohesion: 0.12
Nodes (12): require, assert, createHarness(), load(), crypto, fs, Module, os (+4 more)

### Community 68 - "Core Business Logic Tests"
Cohesion: 0.17
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 69 - "Classroom View Authorization Tests"
Cohesion: 0.17
Nodes (12): assert, fixture(), load(), fs, Module, path, props, React (+4 more)

### Community 70 - "Monthly Draft Invoice Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), fs, loader(), Module, os, path, root (+2 more)

### Community 71 - "Portal UI Page Stress Tests"
Cohesion: 0.18
Nodes (12): assert, fixture(), fs, load(), Module, os, path, React (+4 more)

### Community 72 - "Submitted Work Lineage Tests"
Cohesion: 0.17
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 73 - "main.tsx"
Cohesion: 0.21
Nodes (5): api(), App(), clientId, blank(), Editor()

### Community 74 - "Office Editor TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, skipLibCheck (+3 more)

### Community 75 - "Review Question Bank Validator"
Cohesion: 0.20
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

### Community 76 - "HTTP Input Validation Stress Tests"
Cohesion: 0.18
Nodes (9): assert, fs, InputError, load(), Module, path, root, test (+1 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.18
Nodes (11): assert, fs, load(), Module, os, path, React, { renderToStaticMarkup } (+3 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.28
Nodes (18): audit(), Client, createApiKey(), createConsent(), decideConsent(), digest(), exchangeToken(), limited() (+10 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "classes/[id]/page.tsx"
Cohesion: 0.14
Nodes (26): dynamic, dynamic, dynamic, statusIcon(), StudentSchedulePage(), dynamic, ParentAttendancePage(), ChatPage() (+18 more)

### Community 82 - "verifyAdminSession"
Cohesion: 0.22
Nodes (10): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), requireAdmin() (+2 more)

### Community 83 - "security.test.cjs"
Cohesion: 0.20
Nodes (11): assert, crypto, fixture(), fs, load(), Module, os, path (+3 more)

### Community 84 - "Question Bank Studio Manager"
Cohesion: 0.24
Nodes (9): blankItemForKind(), KIND_LABELS, QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank() (+1 more)

### Community 85 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "MCP Setup Guide & Stdio Bridge"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 87 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), classroomAccess(), ClassroomAccessError

### Community 90 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.47
Nodes (6): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 91 - "Radix Select UI Primitive"
Cohesion: 0.24
Nodes (9): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, @radix-ui/react-select@^2.4.1 (+1 more)

### Community 92 - "Web App Manifest Metadata"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 93 - "Meeting Note Save Queue Tests"
Cohesion: 0.20
Nodes (7): assert, filename, fs, m, Module, test, ts

### Community 94 - "Portal Loading Workspace Skeletons"
Cohesion: 0.46
Nodes (4): Loading(), StudentPortalLoading(), ParentPortalLoading(), WorkspaceSkeleton()

### Community 95 - "Optimistic Chat Outbox Reconciliation"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "actionError"
Cohesion: 0.22
Nodes (11): handleSubmit(), create(), confirm(), handleSubmit(), confirmDelete(), handleSubmit(), run(), StudentProfileForm() (+3 more)

### Community 100 - "src/sheet.tsx"
Cohesion: 0.36
Nodes (6): jszip@3.10.2, blank(), Editor(), Editor(), GridcraftEditor(), jszip

### Community 101 - "diagnostics/[studentId]/route.ts"
Cohesion: 0.60
Nodes (4): dynamic, failure(), GET(), POST()

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 106 - "ref_typescript"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

### Community 108 - "id"
Cohesion: 0.29
Nodes (10): save(), updateAccess(), createRecurrenceQuick(), extendRecurrence(), generateRecurrence(), generateShareToken(), Lesson, revokeShareToken() (+2 more)

### Community 109 - "package.json"
Cohesion: 0.10
Nodes (19): @radix-ui/react-slot@^1.5.0, @radix-ui/react-tabs@^1.2.1, react@^18.3.1, react-dom@^18.3.1, @tiptap/extension-highlight@^3.34.0, @tiptap/extension-text-align@^3.34.0, @tiptap/extension-underline@^3.34.0, react (+11 more)

### Community 110 - "date-fns"
Cohesion: 0.25
Nodes (8): DEFAULT_EVENT_CALENDAR_I18N, DEFAULT_FORMATS, DEFAULT_LABELS, DEFAULT_VIEW_NAMES, EventCalendarI18nOverrides, makeDefaultFunctions(), mergeEventCalendarI18n(), date-fns

### Community 112 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

### Community 114 - "verifyAdminSession"
Cohesion: 0.73
Nodes (5): verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv(), exportStudentsCsv(), toCsv()

### Community 115 - "switch.tsx"
Cohesion: 0.50
Nodes (3): Switch, @radix-ui/react-switch@^1.4.1, @radix-ui/react-switch

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 836 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `diagnostics.ts`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Review Quest Progression Engine`, `admin-actions.ts`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `generate-invoice-dialog.tsx`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `Invoice Generation & Business Time`, `authorize/page.tsx`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `MCP Admin Operation Catalog`, `actions.ts`, `dependencies`, `Lesson Whiteboard Storage Service`, `document-library.tsx`, `whiteboards.test.cjs`, `getStudentSession`, `ActionValidationError`, `upload/route.ts`, `Teacher Learner Intelligence Analytics`, `classes/[id]/page.tsx`, `verifyAdminSession`, `Question Bank Studio Manager`, `Classroom Scoped Access Guard`, `diagnostics/[studentId]/route.ts`, `Next.js Route Redirect Middleware`, `package.json`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.04095172729352551 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Review Quest Progression Engine`, `admin-actions.ts`, `fmtDateTime`, `Family Chat & Submission Uploader`, `generate-invoice-dialog.tsx`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `authorize/page.tsx`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `ActionValidationError`, `Lesson Whiteboard Storage Service`, `document-library.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `classes/[id]/page.tsx`, `Question Bank Studio Manager`, `actionError`, `DiagnosticQuestionnaire`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Portal Shells & Notification Toasts` be split into smaller, more focused modules?**
  _Cohesion score 0.052795031055900624 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Calendar Grid & Month Views`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `3D Review Quest Game UI`, `generate-invoice-dialog.tsx`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `dependencies`, `document-library.tsx`, `Icon Stack & Checkbox Primitives`, `Teacher Learner Intelligence Analytics`, `classes/[id]/page.tsx`, `Question Bank Studio Manager`, `Radix Select UI Primitive`, `package.json`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
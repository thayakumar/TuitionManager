# Graph Report - TuitionManager  (2026-12-09)

## Corpus Check
- 384 files · ~561,763 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2632 nodes · 8979 edges · 110 communities (107 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `7f9361ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- Shared UI Button & Routing
- diagnostics.ts
- classroom-tabs.tsx
- lib/auth.ts
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- dropdown-menu.tsx
- Collaborative Document Service & API
- parent-report-table.tsx
- KSSM Tingkatan 1 Curriculum Bank
- PageHeader
- 3D Review Quest Game UI
- event-calendar-recurrence.tsx
- Question Bank & Teacher Guides
- Student & Parent Portal Pages
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- admin-actions.ts
- Attachment Transfer & Upload Authority
- students/[id]/page.tsx
- lib/types.ts
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- main.tsx
- db.ts
- office-editor/package.json
- MCP OAuth 2.1 Token Endpoints
- Invoices & Financial History Pages
- MCP Streamable HTTP & Discovery
- workspace.tsx
- JaaS Live Meeting & Notes
- actions.ts
- Button
- MCP Admin Operation Catalog
- mcp.test.cjs
- package.json
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- [fileId]/route.ts
- students/[id]/page.tsx
- Hermes and Remote MCP Agent Setup Guide
- MCP Server & Scoped Agent Context
- whiteboards.test.cjs
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- ActionValidationError
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- event-calendar-lib.tsx
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- command-palette.tsx
- ref_node_module
- Core Business Logic Tests
- Classroom View Authorization Tests
- Monthly Draft Invoice Tests
- Portal UI Page Stress Tests
- Submitted Work Lineage Tests
- http-input-stress.test.cjs
- Office Editor TypeScript Config
- ref_node_fs
- WhiteboardCanvas
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- students/[id]/page.tsx
- verifyAdminSession
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text.ts
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- use-chat-outbox.ts
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- devDependencies
- recurring-schedule-dialog.tsx
- overview/page.tsx
- ensureMigrated
- getStorageSecret
- Next.js Route Redirect Middleware
- app/review/page.tsx
- Next.js Framework Configuration
- ref_typescript
- Documents and Spreadsheets Subsystem Guide
- scripts

## God Nodes (most connected - your core abstractions)
1. `Button` - 167 edges
2. `next` - 118 edges
3. `lucide-react` - 112 edges
4. `withTransaction()` - 83 edges
5. `actionError()` - 83 edges
6. `ActionValidationError` - 81 edges
7. `PageHeader()` - 75 edges
8. `queryAll()` - 75 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `Server-Side Session and Scoped Bearer Authorization Model` --references--> `ownStudentContext()`  [EXTRACTED]
  CLAUDE.md → lib/portal-context.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (110 total, 3 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (62): ALL_VIEWS, BASE_VIEWS, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET, EMPTY_RESOURCES (+54 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.06
Nodes (54): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+46 more)

### Community 2 - "DialogContent"
Cohesion: 0.12
Nodes (43): CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor (+35 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.14
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarContentProps, useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+53 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.10
Nodes (21): AdminLoginPage(), StudentLoginPage(), dynamic, BusyContext, useActionBusy(), AgentConnections(), Connection, GradeSubmissionForm() (+13 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.07
Nodes (54): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+46 more)

### Community 6 - "classroom-tabs.tsx"
Cohesion: 0.09
Nodes (52): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+44 more)

### Community 7 - "lib/auth.ts"
Cohesion: 0.14
Nodes (16): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, Documents(), dynamic (+8 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.13
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (46): dynamic, failure(), GET(), NO_STORE, POST(), availableForms(), findChapter(), findCheckpoint() (+38 more)

### Community 11 - "dropdown-menu.tsx"
Cohesion: 0.12
Nodes (12): DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSubContent, DropdownMenuSubTrigger, Switch, @radix-ui/react-dropdown-menu@^2.2.1, @radix-ui/react-switch@^1.4.1 (+4 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "parent-report-table.tsx"
Cohesion: 0.27
Nodes (9): dynamic, ParentReportsPage(), ParentReport, ParentReportTable(), RatingBadge(), ReportDetails(), ReportDetailsData, ReportData (+1 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "PageHeader"
Cohesion: 0.12
Nodes (25): ChatPage(), dynamic, dynamic, StudentDiagnosticPage(), Documents(), dynamic, dynamic, StudentNoteRow (+17 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (30): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+22 more)

### Community 17 - "event-calendar-recurrence.tsx"
Cohesion: 0.12
Nodes (18): DEFAULT_EVENT_CALENDAR_I18N, DEFAULT_FORMATS, DEFAULT_LABELS, DEFAULT_VIEW_NAMES, EventCalendarI18nOverrides, makeDefaultFunctions(), mergeEventCalendarI18n(), EventCalendarRecurrenceError (+10 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (37): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+29 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.16
Nodes (31): ClassDetailPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, ACTIVE_STATUSES, dynamic, InvoiceDetailPage() (+23 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.20
Nodes (39): save(), save(), resolve(), handleToggle(), addPostAttachment(), approveRescheduleRequest(), cancelClass(), cancelClassQuick() (+31 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.14
Nodes (28): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), sendFamilyChat() (+20 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.14
Nodes (17): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+9 more)

### Community 23 - "admin-actions.ts"
Cohesion: 0.28
Nodes (10): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+2 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.16
Nodes (24): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, 23 Nov 2026 Deep-Module Architecture Refactor, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget() (+16 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.16
Nodes (23): dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), StudentHistory(), dynamic, StudentsPage(), EmptyState() (+15 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.08
Nodes (26): dynamic, ReportRecord, sections, Attendance, ClassNote, ClassStatus, ClassWithStudent, ClassWithTeacherNotes (+18 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.15
Nodes (21): dynamic, SchedulePage(), NewRecurringPage(), ExportButton(), DAYS, RecurringScheduleDialog(), RecurringScheduleFields(), StudentOption (+13 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (22): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateMonthlyDraftsAction(), generateRecurrence() (+14 more)

### Community 29 - "main.tsx"
Cohesion: 0.21
Nodes (5): api(), App(), clientId, blank(), Editor()

### Community 30 - "db.ts"
Cohesion: 0.08
Nodes (24): dynamic, StudentClassroomPage(), dynamic, iconForType(), NotificationsPage(), dynamic, StudentClassroomPage(), dynamic (+16 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.14
Nodes (19): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31 (+11 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.24
Nodes (13): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+5 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.22
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+9 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.14
Nodes (17): DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage(), dynamic, dynamic (+9 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.12
Nodes (21): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+13 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "actions.ts"
Cohesion: 0.08
Nodes (53): handleSubmit(), handleSubmit(), onSubmit(), handleSubmit(), markRead(), changeAdminPasswordAction(), ClassroomPost, createStudent() (+45 more)

### Community 38 - "Button"
Cohesion: 0.11
Nodes (32): GlobalError(), AddStudentDialog(), handleSubmit(), remove(), errorMessage(), create(), ConfirmAction(), confirm() (+24 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.10
Nodes (17): saveReportQuick(), checked(), Context, date, empty, fields, file, id (+9 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "package.json"
Cohesion: 0.06
Nodes (47): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, jose@^6.2.17, @libsql/client@^0.18.0 (+39 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "[fileId]/route.ts"
Cohesion: 0.22
Nodes (10): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+2 more)

### Community 45 - "students/[id]/page.tsx"
Cohesion: 0.16
Nodes (18): dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), CopyLoginButton(), Avatar, AvatarFallback, AvatarImage (+10 more)

### Community 46 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.21
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 48 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "Database Write Serialization Tests"
Cohesion: 0.11
Nodes (16): assert, fs, Module, os, path, test, ts, assert (+8 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.10
Nodes (24): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, { form2 }, { form3 } (+16 more)

### Community 52 - "Concurrent State Stress Tests"
Cohesion: 0.11
Nodes (15): admin, assert, {AsyncLocalStorage}, configure(), fixture(), load(), fs, Module (+7 more)

### Community 53 - "Root TypeScript Compiler Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 54 - "lesson-plans.test.cjs"
Cohesion: 0.17
Nodes (12): assert, createFixture(), load(), fs, Module, os, path, React (+4 more)

### Community 55 - "Student Diagnostics Test Suite"
Cohesion: 0.12
Nodes (14): admin, assert, configure(), fixture(), load(), fs, Module, os (+6 more)

### Community 56 - "ActionValidationError"
Cohesion: 0.13
Nodes (39): submit(), create(), handleSubmit(), submit(), updateAccess(), ActionValidationError, activeStudent(), addStudentNote() (+31 more)

### Community 57 - "cn"
Cohesion: 0.11
Nodes (11): EventCalendarAgendaViewProps, EVENT_CALENDAR_COLORS, EventCalendarChipContext, IconStack(), IconStackLayer(), IconStackProps, Progress(), ProgressIndicator() (+3 more)

### Community 58 - "question-bank-manager.tsx"
Cohesion: 0.24
Nodes (9): blankItemForKind(), KIND_LABELS, QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank() (+1 more)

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
Cohesion: 0.14
Nodes (18): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, defaultEventOrder(), eventsOverlap(), getViewDateRange(), isBarOccurrence() (+10 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.23
Nodes (11): GameInfo, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, PASS_PERCENT, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

### Community 66 - "command-palette.tsx"
Cohesion: 0.31
Nodes (6): CommandItem, CommandPalette(), handleKeyDown(), selectItem(), itemsForRole(), labels

### Community 67 - "ref_node_module"
Cohesion: 0.08
Nodes (23): require, assert, createHarness(), load(), crypto, fs, Module, os (+15 more)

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

### Community 73 - "http-input-stress.test.cjs"
Cohesion: 0.20
Nodes (9): assert, fs, InputError, load(), Module, path, root, test (+1 more)

### Community 74 - "Office Editor TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, skipLibCheck (+3 more)

### Community 75 - "ref_node_fs"
Cohesion: 0.08
Nodes (23): dynamic, GET(), Embedded MCP Apps Read Result Panel, script, cache, files, fs, load() (+15 more)

### Community 76 - "WhiteboardCanvas"
Cohesion: 0.22
Nodes (13): dynamic, LessonWhiteboard(), WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save() (+5 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.26
Nodes (20): audit(), authenticateAgent(), authorization(), Client, client(), createApiKey(), createConsent(), decideConsent() (+12 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.17
Nodes (23): DashboardPage(), dynamic, dynamic, StudentDashboardPage(), dynamic, statusIcon(), StudentSchedulePage(), dynamic (+15 more)

### Community 82 - "verifyAdminSession"
Cohesion: 0.27
Nodes (11): connect(), dynamic, GET(), headers, POST(), verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv() (+3 more)

### Community 83 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.24
Nodes (7): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 84 - "src/sheet.tsx"
Cohesion: 0.36
Nodes (6): jszip@3.10.2, blank(), Editor(), Editor(), GridcraftEditor(), jszip

### Community 85 - "admin.ts"
Cohesion: 0.40
Nodes (3): app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.15
Nodes (13): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Excaliflow Personal and Lesson Whiteboards (+5 more)

### Community 87 - "rich-text.ts"
Cohesion: 0.15
Nodes (19): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+11 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

### Community 90 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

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

### Community 95 - "family-chat.tsx"
Cohesion: 0.10
Nodes (28): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+20 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "recurring-schedule-dialog.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EditStudentPage(), NewStudentPage(), Field(), SelectField(), TextAreaField(), LessonActionForm(), LessonPlanReportChecklist() (+7 more)

### Community 99 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 100 - "ensureMigrated"
Cohesion: 0.32
Nodes (7): ensureMigrated(), getClient(), initialize(), migrate(), readSchemaVersion(), SCHEMA_VERSION, withChatRead()

### Community 101 - "getStorageSecret"
Cohesion: 0.22
Nodes (10): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), requireAdmin() (+2 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 106 - "ref_typescript"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

### Community 107 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.47
Nodes (6): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 108 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 882 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `diagnostics.ts`, `classroom-tabs.tsx`, `lib/auth.ts`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `parent-report-table.tsx`, `PageHeader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `admin-actions.ts`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `actions.ts`, `Button`, `MCP Admin Operation Catalog`, `package.json`, `Lesson Whiteboard Storage Service`, `[fileId]/route.ts`, `students/[id]/page.tsx`, `whiteboards.test.cjs`, `ActionValidationError`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `command-palette.tsx`, `WhiteboardCanvas`, `students/[id]/page.tsx`, `verifyAdminSession`, `Classroom Scoped Access Guard`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`, `overview/page.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `app/review/page.tsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.039167182024324884 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Nav.tsx`, `DialogContent`, `Shared UI Button & Routing`, `classroom-tabs.tsx`, `lib/auth.ts`, `Calendar Navigation & View Switcher`, `PageHeader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `admin-actions.ts`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `Lesson Whiteboard Storage Service`, `students/[id]/page.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `WhiteboardCanvas`, `students/[id]/page.tsx`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06493506493506493 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `diagnostics.ts`, `classroom-tabs.tsx`, `Calendar Navigation & View Switcher`, `dropdown-menu.tsx`, `Collaborative Document Service & API`, `parent-report-table.tsx`, `PageHeader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `students/[id]/page.tsx`, `recurring-schedule-dialog.tsx`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `Button`, `package.json`, `students/[id]/page.tsx`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `command-palette.tsx`, `students/[id]/page.tsx`, `rich-text.ts`, `Radix Select UI Primitive`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`, `overview/page.tsx`, `app/review/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
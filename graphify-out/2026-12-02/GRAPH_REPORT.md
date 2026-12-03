# Graph Report - TuitionManager  (2026-12-02)

## Corpus Check
- 353 files · ~278,865 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2507 nodes · 8705 edges · 114 communities (107 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `78910227`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Portal Shells & Notification Toasts
- Classroom Tabs & Preview Dialogs
- Calendar Grid & Month Views
- Shared UI Button & Routing
- Student Diagnostics Engine
- Classroom Assignment Detail & RichText
- Page Authorization & Schedule Shell
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- classes/[id]/page.tsx
- Collaborative Document Service & API
- fmtDateTime
- KSSM Tingkatan 1 Curriculum Bank
- Family Chat & Submission Uploader
- 3D Review Quest Game UI
- Button
- Question Bank & Teacher Guides
- Student & Parent Portal Pages
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- Core Mutations & Grading Actions
- Attachment Transfer & Upload Authority
- Student Directory & Parent Invoices
- Classroom Domain Types & Views
- Calendar Wrapper & Reschedule Flows
- Invoice Generation & Business Time
- MCP Auth & OAuth Consent
- Turso libSQL Database & Migrations
- Isolated Office Editor Package
- MCP OAuth 2.1 Token Endpoints
- Invoices & Financial History Pages
- MCP Streamable HTTP & Discovery
- DiagnosticWorkspace
- JaaS Live Meeting & Notes
- Password Hashing & Portal Logins
- ActionValidationError
- MCP Admin Operation Catalog
- workspace.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- document-library.tsx
- System Capabilities & Office Docs
- EventCalendarApi
- MCP Server & Scoped Agent Context
- Whiteboard Tests & Office Build
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- Core React & Calendar Packages
- Student Diagnostics Test Suite
- diagnostic-scoring.ts
- Icon Stack & Checkbox Primitives
- MCP OAuth & Tooling Tests
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- event-calendar-lib.tsx
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- ref_node_fs
- Audit Regression Test Suite
- Core Business Logic Tests
- Classroom View Authorization Tests
- Monthly Draft Invoice Tests
- Portal UI Page Stress Tests
- Submitted Work Lineage Tests
- Isolated Office Editor Entrypoint
- Office Editor TypeScript Config
- Review Question Bank Validator
- HTTP Input Validation Stress Tests
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- portal-context.ts
- verifyAdminSession
- Admin & Student Notification Pages
- Question Bank Studio Manager
- Interactive Lesson Whiteboard Canvas
- MCP Setup Guide & Stdio Bridge
- dashboard/page.tsx
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- word.tsx
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- Optimistic Chat Outbox Reconciliation
- NPM Workspace Lifecycle Scripts
- Office Editor Vite Build Config
- Admin Directory Overview Landing
- Documents and Spreadsheets Subsystem Guide
- Gridcraft & CasualOffice Sheet Editors
- documents/new/page.tsx
- Next.js Route Redirect Middleware
- Connected MCP Agents Settings Page
- Next.js Framework Configuration
- scripts
- @tiptap/extension-text-align
- @tiptap/extension-underline
- @tiptap/starter-kit
- switch.tsx
- Sanitize-HTML Security Dependency
- rich-text-editor.tsx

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
- `Server-Side Session and Scoped Bearer Authorization Model` --references--> `ownStudentContext()`  [EXTRACTED]
  CLAUDE.md → lib/portal-context.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (114 total, 7 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (67): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS (+59 more)

### Community 1 - "Portal Shells & Notification Toasts"
Cohesion: 0.06
Nodes (56): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+48 more)

### Community 2 - "Classroom Tabs & Preview Dialogs"
Cohesion: 0.13
Nodes (42): CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor (+34 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+53 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.10
Nodes (24): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), AgentConnections(), Connection, GradeSubmissionForm(), JitsiMeeting() (+16 more)

### Community 5 - "Student Diagnostics Engine"
Cohesion: 0.14
Nodes (29): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+21 more)

### Community 6 - "Classroom Assignment Detail & RichText"
Cohesion: 0.08
Nodes (58): dynamic, StudentClassroomPage(), AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage() (+50 more)

### Community 7 - "Page Authorization & Schedule Shell"
Cohesion: 0.13
Nodes (24): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), ClassroomPage(), dynamic, StudentClassroom, Documents() (+16 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (47): dynamic, failure(), GET(), NO_STORE, POST(), AdminReviewOverviewPage(), dynamic, fmtDuration() (+39 more)

### Community 11 - "classes/[id]/page.tsx"
Cohesion: 0.24
Nodes (17): ClassDetailPage(), dynamic, ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, NewInvoicePage(), dynamic (+9 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "fmtDateTime"
Cohesion: 0.14
Nodes (20): dynamic, ParentReportsPage(), dynamic, ReportRecord, sections, StudentHistory(), dynamic, WhiteboardPage() (+12 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.07
Nodes (34): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+26 more)

### Community 15 - "Family Chat & Submission Uploader"
Cohesion: 0.08
Nodes (33): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+25 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.11
Nodes (29): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+21 more)

### Community 17 - "Button"
Cohesion: 0.11
Nodes (37): GlobalError(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), handleSubmit(), create(), confirm() (+29 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.13
Nodes (32): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+24 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.18
Nodes (28): dynamic, StudentDashboardPage(), dynamic, statusIcon(), StudentSchedulePage(), dynamic, ParentAttendancePage(), dynamic (+20 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.20
Nodes (39): save(), resolve(), addPostAttachment(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick() (+31 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.13
Nodes (30): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), getStudentSession() (+22 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (24): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+16 more)

### Community 23 - "Core Mutations & Grading Actions"
Cohesion: 0.11
Nodes (30): markRead(), ClassroomPost, createStudent(), createStudentQuick(), deactivateStudent(), deleteInvoice(), deleteStudent(), generateInvoiceResult() (+22 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.13
Nodes (26): dynamic, failure(), headers, maxDuration, PUT(), matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler (+18 more)

### Community 25 - "Student Directory & Parent Invoices"
Cohesion: 0.15
Nodes (26): dynamic, ParentInvoiceDetailPage(), dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), dynamic, StudentsPage() (+18 more)

### Community 26 - "Classroom Domain Types & Views"
Cohesion: 0.07
Nodes (29): dynamic, SchedulePage(), ExportButton(), exportClassesCsv(), exportInvoicesCsv(), exportStudentsCsv(), toCsv(), AppNotification (+21 more)

### Community 27 - "Calendar Wrapper & Reschedule Flows"
Cohesion: 0.15
Nodes (23): DAYS, RecurringScheduleFields(), StudentOption, ClassData, ScheduleCalendarWrapper(), run(), slot(), Student (+15 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.09
Nodes (32): dynamic, GET(), maxDuration, TuitionHub Project Architecture & Policy Guide (CLAUDE.md), run(), save(), 23 Nov 2026 Deep-Module Architecture Refactor, Automatic Monthly Draft Invoices Guide (+24 more)

### Community 29 - "MCP Auth & OAuth Consent"
Cohesion: 0.24
Nodes (13): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+5 more)

### Community 30 - "Turso libSQL Database & Migrations"
Cohesion: 0.11
Nodes (12): ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS, initialize(), migrate(), readSchemaVersion() (+4 more)

### Community 31 - "Isolated Office Editor Package"
Cohesion: 0.15
Nodes (17): dependencies, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31, react (+9 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.25
Nodes (12): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+4 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.18
Nodes (20): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), dynamic, ParentShareLayout(), formatMonth() (+12 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.17
Nodes (15): DELETE, dynamic, maxDuration, POST(), runtime, dynamic, GET(), dynamic (+7 more)

### Community 35 - "DiagnosticWorkspace"
Cohesion: 0.28
Nodes (6): DiagnosticPage(), dynamic, DiagnosticWorkspace(), control(), mutate(), EmptyState()

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "Password Hashing & Portal Logins"
Cohesion: 0.16
Nodes (23): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), logoutAdmin(), logoutStudent() (+15 more)

### Community 38 - "ActionValidationError"
Cohesion: 0.13
Nodes (35): handleSubmit(), remove(), errorMessage(), submit(), create(), handleSubmit(), submit(), updateAccess() (+27 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): deleteStudentNote(), saveDuitNowQR(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "workspace.tsx"
Cohesion: 0.11
Nodes (22): DiagnosticsPage(), dynamic, DiagnosticReportView(), strandNames, strands, strandStyles, date(), DiagnosticList() (+14 more)

### Community 41 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @libsql/client@^0.18.0, lucide-react@^0.417.0, @modelcontextprotocol/ext-apps@^2.0.4 (+20 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 45 - "System Capabilities & Office Docs"
Cohesion: 0.15
Nodes (13): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Excaliflow Personal and Lesson Whiteboards (+5 more)

### Community 46 - "EventCalendarApi"
Cohesion: 0.12
Nodes (4): EventCalendarApi, midnightTicker, CalendarEvent, EventCalendarEventId

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.18
Nodes (13): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), runMutation(), validatePrincipal() (+5 more)

### Community 48 - "Whiteboard Tests & Office Build"
Cohesion: 0.08
Nodes (24): require, assert, crypto, fixture(), fs, load(), Module, os (+16 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "Database Write Serialization Tests"
Cohesion: 0.11
Nodes (16): assert, fs, Module, os, path, test, ts, assert (+8 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.14
Nodes (18): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, fs, { GAMES, PASS_PERCENT } (+10 more)

### Community 52 - "Concurrent State Stress Tests"
Cohesion: 0.12
Nodes (15): admin, assert, {AsyncLocalStorage}, configure(), fixture(), load(), fs, Module (+7 more)

### Community 53 - "Root TypeScript Compiler Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 54 - "Core React & Calendar Packages"
Cohesion: 0.09
Nodes (21): @date-fns/tz@^1.5.0, jose@^6.2.17, @modelcontextprotocol/sdk@^1.32.2, @radix-ui/react-avatar@^1.3.1, @radix-ui/react-slot@^1.5.0, @radix-ui/react-tabs@^1.2.1, react-day-picker@^10.0.2, react-dom@^18.3.1 (+13 more)

### Community 55 - "Student Diagnostics Test Suite"
Cohesion: 0.12
Nodes (14): admin, assert, configure(), fixture(), load(), fs, Module, os (+6 more)

### Community 56 - "diagnostic-scoring.ts"
Cohesion: 0.20
Nodes (15): ACTION_TEMPLATES, DIAGNOSTIC_VERSION, DiagnosticBank, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer() (+7 more)

### Community 57 - "Icon Stack & Checkbox Primitives"
Cohesion: 0.16
Nodes (8): IconStack(), IconStackLayer(), IconStackProps, Progress(), ProgressIndicator(), ProgressTrack(), @base-ui/react, cn

### Community 58 - "MCP OAuth & Tooling Tests"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 59 - "Family Chat Integration Tests"
Cohesion: 0.13
Nodes (13): admin, assert, fixture(), load(), fs, Module, os, parent (+5 more)

### Community 60 - "Business Rules Stress Tests"
Cohesion: 0.13
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 61 - "Review Quest Engine Tests"
Cohesion: 0.16
Nodes (11): assert, fixture(), load(), resolveTs(), fs, Module, os, path (+3 more)

### Community 62 - "Teacher Learner Intelligence Analytics"
Cohesion: 0.24
Nodes (11): AdminStudentReviewDetailPage(), dynamic, fmtDate(), fmtDuration(), ItemFilter, TeacherStudentAnalytics(), handleSaveStudentForm(), handleSwitchViewingForm() (+3 more)

### Community 63 - "event-calendar-lib.tsx"
Cohesion: 0.11
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packWeekRowLanes(), rangesIntersect(), segmentOccurrence() (+15 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.22
Nodes (12): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, PASS_PERCENT, SECONDS_PER_KIND, GameId, ItemKind (+4 more)

### Community 66 - "ref_node_fs"
Cohesion: 0.08
Nodes (20): dynamic, GET(), script, assert, file, fs, m, Module (+12 more)

### Community 67 - "Audit Regression Test Suite"
Cohesion: 0.17
Nodes (11): assert, createHarness(), load(), crypto, fs, Module, os, path (+3 more)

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

### Community 73 - "Isolated Office Editor Entrypoint"
Cohesion: 0.25
Nodes (3): api(), App(), clientId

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
Cohesion: 0.27
Nodes (16): audit(), authorization(), Client, client(), digest(), exchangeToken(), limited(), now() (+8 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "portal-context.ts"
Cohesion: 0.19
Nodes (11): ChatPage(), dynamic, dynamic, StudentDiagnosticPage(), Documents(), dynamic, dynamic, StudentNoteRow (+3 more)

### Community 82 - "verifyAdminSession"
Cohesion: 0.13
Nodes (22): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+14 more)

### Community 83 - "Admin & Student Notification Pages"
Cohesion: 0.31
Nodes (11): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), NotificationReadAction(), NotificationReadLink(), getNotificationSummary() (+3 more)

### Community 84 - "Question Bank Studio Manager"
Cohesion: 0.39
Nodes (7): blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank()

### Community 85 - "Interactive Lesson Whiteboard Canvas"
Cohesion: 0.25
Nodes (11): dynamic, LessonWhiteboard(), WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save() (+3 more)

### Community 86 - "MCP Setup Guide & Stdio Bridge"
Cohesion: 0.15
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Embedded MCP Apps Read Result Panel, Scoped Family Chat with Optimistic Send and Retry Recovery, app, local, remote

### Community 87 - "dashboard/page.tsx"
Cohesion: 0.23
Nodes (10): DashboardPage(), dynamic, dynamic, InfoRow(), StudentProfilePage(), AttendanceChart(), AttendanceData, fmtTime() (+2 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

### Community 90 - "word.tsx"
Cohesion: 0.33
Nodes (6): @casualoffice/docs@1.4.2, jszip@3.10.2, blank(), Editor(), @casualoffice/docs, jszip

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

### Community 97 - "Office Editor Vite Build Config"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "Admin Directory Overview Landing"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 99 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.47
Nodes (6): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 100 - "Gridcraft & CasualOffice Sheet Editors"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 101 - "documents/new/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, NewDocument(), DocumentCreation(), create()

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "Connected MCP Agents Settings Page"
Cohesion: 0.67
Nodes (3): AgentsPage(), dynamic, listConnections()

### Community 106 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 110 - "switch.tsx"
Cohesion: 0.50
Nodes (3): Switch, @radix-ui/react-switch@^1.4.1, @radix-ui/react-switch

### Community 114 - "rich-text-editor.tsx"
Cohesion: 0.17
Nodes (17): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+9 more)

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 807 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Student Diagnostics Engine`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Review Quest Progression Engine`, `classes/[id]/page.tsx`, `Collaborative Document Service & API`, `fmtDateTime`, `Button`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `Core Mutations & Grading Actions`, `Attachment Transfer & Upload Authority`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `Invoice Generation & Business Time`, `MCP Auth & OAuth Consent`, `Invoices & Financial History Pages`, `DiagnosticWorkspace`, `JaaS Live Meeting & Notes`, `ActionValidationError`, `MCP Admin Operation Catalog`, `workspace.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `document-library.tsx`, `Whiteboard Tests & Office Build`, `Core React & Calendar Packages`, `Teacher Learner Intelligence Analytics`, `portal-context.ts`, `verifyAdminSession`, `Interactive Lesson Whiteboard Canvas`, `dashboard/page.tsx`, `Classroom Scoped Access Guard`, `Admin Directory Overview Landing`, `documents/new/page.tsx`, `Next.js Route Redirect Middleware`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.04362591431556949 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Calendar Grid & Month Views`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Review Quest Progression Engine`, `classes/[id]/page.tsx`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `3D Review Quest Game UI`, `Button`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Calendar Drag-and-Drop Gestures`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `Invoices & Financial History Pages`, `workspace.tsx`, `dependencies`, `document-library.tsx`, `Core React & Calendar Packages`, `Icon Stack & Checkbox Primitives`, `Teacher Learner Intelligence Analytics`, `portal-context.ts`, `Admin & Student Notification Pages`, `dashboard/page.tsx`, `Radix Select UI Primitive`, `Admin Directory Overview Landing`, `rich-text-editor.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Portal Shells & Notification Toasts` be split into smaller, more focused modules?**
  _Cohesion score 0.06139240506329114 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Shared UI Button & Routing`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Review Quest Progression Engine`, `classes/[id]/page.tsx`, `fmtDateTime`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `MCP Auth & OAuth Consent`, `Invoices & Financial History Pages`, `DiagnosticWorkspace`, `JaaS Live Meeting & Notes`, `workspace.tsx`, `document-library.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `Admin & Student Notification Pages`, `Question Bank Studio Manager`, `Interactive Lesson Whiteboard Canvas`, `documents/new/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
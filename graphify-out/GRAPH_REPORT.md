# Graph Report - TuitionManager  (2026-12-07)

## Corpus Check
- 372 files · ~471,515 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2573 nodes · 8824 edges · 118 communities (96 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `700d127e`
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
- mcp.test.cjs
- Question Bank & Teacher Guides
- Student & Parent Portal Pages
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- id
- Attachment Transfer & Upload Authority
- Student Directory & Parent Invoices
- lib/types.ts
- Calendar Wrapper & Reschedule Flows
- Invoice Generation & Business Time
- documents/route.ts
- db.ts
- Isolated Office Editor Package
- MCP OAuth 2.1 Token Endpoints
- Invoices & Financial History Pages
- MCP Streamable HTTP & Discovery
- workspace.tsx
- JaaS Live Meeting & Notes
- actions.ts
- command-palette.tsx
- MCP Admin Operation Catalog
- app/review/page.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- documents/[id]/page.tsx
- Current User Capabilities and Business Test Guide
- document-library.tsx
- MCP Server & Scoped Agent Context
- whiteboards.test.cjs
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- calendar.tsx
- Student Diagnostics Test Suite
- ActionValidationError
- Icon Stack & Checkbox Primitives
- @radix-ui/react-dropdown-menu
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- event-calendar-lib.tsx
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- @radix-ui/react-scroll-area
- Audit Regression Test Suite
- Core Business Logic Tests
- Classroom View Authorization Tests
- Monthly Draft Invoice Tests
- Portal UI Page Stress Tests
- Submitted Work Lineage Tests
- main.tsx
- Office Editor TypeScript Config
- ref_node_fs
- HTTP Input Validation Stress Tests
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- students/[id]/page.tsx
- verifyAdminSession
- security.test.cjs
- Question Bank Studio Manager
- @modelcontextprotocol/ext-apps
- MCP Setup Guide & Stdio Bridge
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- @radix-ui/react-tabs
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- Optimistic Chat Outbox Reconciliation
- NPM Workspace Lifecycle Scripts
- @radix-ui/react-tooltip
- actionError
- @tiptap/extension-image
- @tiptap/extension-highlight
- @tiptap/extension-text-align
- Next.js Route Redirect Middleware
- @tiptap/react
- Next.js Framework Configuration
- ref_typescript
- @libsql/client
- @tiptap/starter-kit
- @radix-ui/react-slot
- tw-animate-css@^1.4.0
- Sanitize-HTML Security Dependency
- @radix-ui/react-switch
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
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (118 total, 22 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (67): ALL_VIEWS, BASE_VIEWS, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET, EMPTY_RESOURCES (+59 more)

### Community 1 - "Portal Shells & Notification Toasts"
Cohesion: 0.05
Nodes (64): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+56 more)

### Community 2 - "Classroom Tabs & Preview Dialogs"
Cohesion: 0.21
Nodes (34): AddStudentDialog(), CancelClassDialog(), MovePostDialog(), MovePostForm(), DeletePostButton(), CreateTopicButton(), ConfirmAction(), CopyLinkButton() (+26 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.16
Nodes (56): EventCalendarAgendaItem(), EventCalendarAgendaView(), DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarContentProps, useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+48 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.10
Nodes (26): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), GradeSubmissionForm(), SelectField(), JitsiMeeting(), Window (+18 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.08
Nodes (51): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+43 more)

### Community 6 - "classroom-tabs.tsx"
Cohesion: 0.07
Nodes (68): dynamic, StudentClassroomPage(), AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage() (+60 more)

### Community 7 - "Page Authorization & Schedule Shell"
Cohesion: 0.07
Nodes (38): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic (+30 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): midnightTicker, EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.11
Nodes (44): dynamic, failure(), GET(), NO_STORE, POST(), findChapter(), findCheckpoint(), itemIndex() (+36 more)

### Community 11 - "admin-actions.ts"
Cohesion: 0.19
Nodes (15): Authorize(), dynamic, AgentsPage(), dynamic, AgentConnections(), Connection, AgentConsentButtons(), verifyBrowserAdminSession() (+7 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.22
Nodes (24): C, dynamic, GET(), POST(), dynamic, LessonDocuments(), access(), admin() (+16 more)

### Community 13 - "fmtDateTime"
Cohesion: 0.18
Nodes (16): dynamic, LessonWhiteboard(), dynamic, ParentReportsPage(), StudentHistory(), ParentReport, ParentReportTable(), RatingBadge() (+8 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (69): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+61 more)

### Community 15 - "Family Chat & Submission Uploader"
Cohesion: 0.08
Nodes (34): POST_TYPES, PostDialog(), RichTextEditor, TopicSelector(), SubmissionForm(), selectFile(), ChatMessage, ChatRole (+26 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (31): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+23 more)

### Community 17 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (35): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+27 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.12
Nodes (41): ClassDetailPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, dynamic (+33 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.22
Nodes (34): save(), resolve(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick(), createRecurrenceQuick() (+26 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.14
Nodes (29): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), getStudentSession() (+21 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.14
Nodes (17): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+9 more)

### Community 23 - "id"
Cohesion: 0.10
Nodes (42): submit(), create(), handleSubmit(), submit(), handleSubmit(), updateAccess(), activeStudent(), addPostAttachment() (+34 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.15
Nodes (25): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+17 more)

### Community 25 - "Student Directory & Parent Invoices"
Cohesion: 0.16
Nodes (28): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic (+20 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.06
Nodes (40): dynamic, StudentDiagnosticPage(), dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, ParentShareLayout() (+32 more)

### Community 27 - "Calendar Wrapper & Reschedule Flows"
Cohesion: 0.11
Nodes (31): dynamic, NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), EmptyState(), Field(), LessonActionForm() (+23 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.14
Nodes (25): dynamic, GET(), maxDuration, run(), save(), Automatic Monthly Draft Invoices Guide, ActionValidationError, extendRecurrence() (+17 more)

### Community 29 - "documents/route.ts"
Cohesion: 0.40
Nodes (8): dynamic, GET(), POST(), documentBody(), documentFailure(), documentHeaders, documentOrigin(), listDocuments()

### Community 30 - "db.ts"
Cohesion: 0.08
Nodes (23): dynamic, dynamic, SchedulePage(), ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS (+15 more)

### Community 31 - "Isolated Office Editor Package"
Cohesion: 0.08
Nodes (29): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+21 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.24
Nodes (13): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+5 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.21
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), ExportButton(), formatMonth(), MonthData (+9 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.18
Nodes (14): DELETE, dynamic, maxDuration, POST(), runtime, dynamic, GET(), dynamic (+6 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.12
Nodes (22): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit(), DiagnosticReportView(), strandNames (+14 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "actions.ts"
Cohesion: 0.10
Nodes (42): handleSubmit(), handleSubmit(), onSubmit(), markRead(), changeAdminPasswordAction(), ClassroomPost, createStudent(), createStudentQuick() (+34 more)

### Community 38 - "command-palette.tsx"
Cohesion: 0.31
Nodes (6): CommandItem, CommandPalette(), handleKeyDown(), selectItem(), itemsForRole(), labels

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): deactivateStudent(), deleteStudent(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "app/review/page.tsx"
Cohesion: 0.60
Nodes (5): AdminReviewOverviewPage(), dynamic, fmtDuration(), availableForms(), getTeacherReviewOverview()

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, lucide-react@^0.417.0, @modelcontextprotocol/sdk@^1.32.2 (+16 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "documents/[id]/page.tsx"
Cohesion: 0.60
Nodes (3): dynamic, Editor(), DocumentTitle()

### Community 45 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.14
Nodes (15): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Documents and Spreadsheets Subsystem Guide, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer (+7 more)

### Community 46 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.19
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 48 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (24): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+16 more)

### Community 50 - "Database Write Serialization Tests"
Cohesion: 0.11
Nodes (16): assert, fs, Module, os, path, test, ts, assert (+8 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.11
Nodes (23): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, { form2 }, { form3 } (+15 more)

### Community 52 - "Concurrent State Stress Tests"
Cohesion: 0.12
Nodes (15): admin, assert, {AsyncLocalStorage}, configure(), fixture(), load(), fs, Module (+7 more)

### Community 53 - "Root TypeScript Compiler Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 54 - "calendar.tsx"
Cohesion: 0.83
Nodes (3): buttonVariants, Calendar(), CalendarDayButton()

### Community 55 - "Student Diagnostics Test Suite"
Cohesion: 0.12
Nodes (14): admin, assert, configure(), fixture(), load(), fs, Module, os (+6 more)

### Community 56 - "ActionValidationError"
Cohesion: 0.29
Nodes (8): handleSubmit(), getNotifications(), gradeSubmissionAction(), gradeSubmissionResult(), studentValues(), numberIn(), text(), updateStudentProfile()

### Community 57 - "Icon Stack & Checkbox Primitives"
Cohesion: 0.09
Nodes (23): EventCalendarAgendaViewProps, EVENT_CALENDAR_COLORS, EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT, EventCalendarChipContext, EventCalendarEventProps, EventCalendarViewContext, EventCalendarWeekRow (+15 more)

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
Cohesion: 0.10
Nodes (24): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, eventsOverlap(), getViewDateRange(), isBarOccurrence(), lastDayOfZonedMonth() (+16 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.24
Nodes (11): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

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
Cohesion: 0.13
Nodes (13): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), blank(), Editor(), api(), App() (+5 more)

### Community 74 - "Office Editor TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, skipLibCheck (+3 more)

### Community 75 - "ref_node_fs"
Cohesion: 0.08
Nodes (22): dynamic, GET(), script, cache, files, fs, load(), Module (+14 more)

### Community 76 - "HTTP Input Validation Stress Tests"
Cohesion: 0.18
Nodes (9): assert, fs, InputError, load(), Module, path, root, test (+1 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.18
Nodes (11): assert, fs, load(), Module, os, path, React, { renderToStaticMarkup } (+3 more)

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
Nodes (20): dynamic, statusIcon(), StudentSchedulePage(), dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), FormBusy() (+12 more)

### Community 82 - "verifyAdminSession"
Cohesion: 0.11
Nodes (27): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+19 more)

### Community 83 - "security.test.cjs"
Cohesion: 0.20
Nodes (11): assert, crypto, fixture(), fs, load(), Module, os, path (+3 more)

### Community 84 - "Question Bank Studio Manager"
Cohesion: 0.33
Nodes (7): blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank()

### Community 86 - "MCP Setup Guide & Stdio Bridge"
Cohesion: 0.15
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Embedded MCP Apps Read Result Panel, Scoped Family Chat with Optimistic Send and Retry Recovery, app, local, remote

### Community 87 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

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

### Community 98 - "actionError"
Cohesion: 0.14
Nodes (16): GlobalError(), handleSubmit(), remove(), errorMessage(), create(), confirm(), handleSubmit(), generate() (+8 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 106 - "ref_typescript"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 851 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `diagnostics.ts`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Review Quest Progression Engine`, `admin-actions.ts`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `Invoice Generation & Business Time`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `actions.ts`, `command-palette.tsx`, `MCP Admin Operation Catalog`, `app/review/page.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `documents/[id]/page.tsx`, `document-library.tsx`, `whiteboards.test.cjs`, `Tailwind & Esbuild Build Tooling`, `ActionValidationError`, `Teacher Learner Intelligence Analytics`, `students/[id]/page.tsx`, `verifyAdminSession`, `Classroom Scoped Access Guard`, `Next.js Route Redirect Middleware`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.037341299477221805 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Classroom Tabs & Preview Dialogs` to `Portal Shells & Notification Toasts`, `Shared UI Button & Routing`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `admin-actions.ts`, `fmtDateTime`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `app/review/page.tsx`, `document-library.tsx`, `calendar.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `students/[id]/page.tsx`, `Question Bank Studio Manager`, `actionError`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `Portal Shells & Notification Toasts` be split into smaller, more focused modules?**
  _Cohesion score 0.05388151174668029 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `classroom-tabs.tsx`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `lib/types.ts`, `Calendar Wrapper & Reschedule Flows`, `db.ts`, `Invoices & Financial History Pages`, `workspace.tsx`, `command-palette.tsx`, `app/review/page.tsx`, `dependencies`, `documents/[id]/page.tsx`, `document-library.tsx`, `Tailwind & Esbuild Build Tooling`, `calendar.tsx`, `Icon Stack & Checkbox Primitives`, `Teacher Learner Intelligence Analytics`, `students/[id]/page.tsx`, `Radix Select UI Primitive`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
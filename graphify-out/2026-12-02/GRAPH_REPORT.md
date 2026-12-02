# Graph Report - TuitionManager  (2026-11-27)

## Corpus Check
- 355 files · ~278,753 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .css 3, .example 1)

## Summary
- 2504 nodes · 8700 edges · 118 communities (104 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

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
- Class & Invoice Detail Pages
- Collaborative Document Service & API
- Student Records & KL Formatting
- KSSM Tingkatan 1 Curriculum Bank
- Family Chat & Submission Uploader
- 3D Review Quest Game UI
- Scheduling & Billing Action Dialogs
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
- Diagnostic Workspace & Reports UI
- JaaS Live Meeting & Notes
- Password Hashing & Portal Logins
- Classroom Post Validation & Mutations
- MCP Admin Operation Catalog
- Calendar Event Store & Packing
- Radix & TipTap UI Dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- Storage Secrets & Chunked Uploads
- System Capabilities & Office Docs
- Submission & Comment Rich-Text Validation
- MCP Server & Scoped Agent Context
- Whiteboard Tests & Office Build
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- Core React & Calendar Packages
- Student Diagnostics Test Suite
- Error Boundary & Classroom Reordering
- Icon Stack & Checkbox Primitives
- MCP OAuth & Tooling Tests
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- Calendar Recurrence Rule Expansion
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- MCP App Bundler & Outbox Tests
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
- Session & Bearer Security Tests
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- Scoped File Byte-Stream Route
- Recent Upload Polling Route
- Admin & Student Notification Pages
- Question Bank Studio Manager
- Interactive Lesson Whiteboard Canvas
- MCP Setup Guide & Stdio Bridge
- Financial Billing Calculations Tests
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- Architecture Policy & Domain Glossary
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- Optimistic Chat Outbox Reconciliation
- NPM Workspace Lifecycle Scripts
- Office Editor Vite Build Config
- Admin Directory Overview Landing
- Embedded MCP Read Result App
- Gridcraft & CasualOffice Sheet Editors
- Admin Review Overview Page
- Next.js Route Redirect Middleware
- Connected MCP Agents Settings Page
- Next.js Framework Configuration
- Date-fns Timezone Dependency
- JOSE JWT Cryptography Dependency
- Radix Popover Dependency
- Radix Slot Dependency
- Radix Switch Dependency
- Radix Tooltip Dependency
- React Core Runtime Dependency
- Sanitize-HTML Security Dependency
- TipTap Image Extension Dependency
- Tailwind Animate CSS Dependency
- Zod Schema Validation Dependency

## God Nodes (most connected - your core abstractions)
1. `Button` - 169 edges
2. `next` - 115 edges
3. `lucide-react` - 109 edges
4. `actionError()` - 83 edges
5. `withTransaction()` - 82 edges
6. `ActionValidationError` - 80 edges
7. `PageHeader()` - 73 edges
8. `queryAll()` - 73 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `create()` --indirect_call--> `classId()`  [INFERRED]
  components/document-creation.tsx → lib/whiteboards.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]

## Communities (118 total, 14 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (63): ALL_VIEWS, BASE_VIEWS, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET, EMPTY_RESOURCES (+55 more)

### Community 1 - "Portal Shells & Notification Toasts"
Cohesion: 0.06
Nodes (55): bricolage, inter, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout(), BusyProvider() (+47 more)

### Community 2 - "Classroom Tabs & Preview Dialogs"
Cohesion: 0.10
Nodes (48): AttachmentCard(), imageAttachment(), ImagePreviewDialog(), ClassworkPanel(), MovePostDialog(), MovePostForm(), ordered(), POST_TYPE_CONFIG (+40 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarContentProps, useEventCalendarGestures(), wasRecentChipPress() (+53 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.08
Nodes (29): dynamic, NewDocument(), AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), AgentConnections(), Connection (+21 more)

### Community 5 - "Student Diagnostics Engine"
Cohesion: 0.07
Nodes (56): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+48 more)

### Community 6 - "Classroom Assignment Detail & RichText"
Cohesion: 0.09
Nodes (46): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+38 more)

### Community 7 - "Page Authorization & Schedule Shell"
Cohesion: 0.08
Nodes (35): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, Documents(), dynamic (+27 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.08
Nodes (34): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarTitle(), EventCalendarTitleProps (+26 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.11
Nodes (43): dynamic, failure(), GET(), NO_STORE, POST(), availableForms(), findCheckpoint(), parseForm() (+35 more)

### Community 11 - "Class & Invoice Detail Pages"
Cohesion: 0.16
Nodes (33): ClassDetailPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, ACTIVE_STATUSES (+25 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "Student Records & KL Formatting"
Cohesion: 0.10
Nodes (31): dynamic, LessonWhiteboard(), dynamic, StudentNoteRow, StudentNotesPage(), dynamic, ReportRecord, sections (+23 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.07
Nodes (33): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+25 more)

### Community 15 - "Family Chat & Submission Uploader"
Cohesion: 0.09
Nodes (30): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+22 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (30): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+22 more)

### Community 17 - "Scheduling & Billing Action Dialogs"
Cohesion: 0.15
Nodes (27): dynamic, NewRecurringPage(), dynamic, RecurringSeriesPage(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog() (+19 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.13
Nodes (31): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+23 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.15
Nodes (26): dynamic, StudentDiagnosticPage(), dynamic, StudentDashboardPage(), dynamic, statusIcon(), StudentSchedulePage(), dynamic (+18 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.19
Nodes (37): save(), save(), resolve(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick() (+29 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.14
Nodes (28): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), sendFamilyChat() (+20 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.08
Nodes (27): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+19 more)

### Community 23 - "Core Mutations & Grading Actions"
Cohesion: 0.10
Nodes (33): handleSubmit(), markRead(), ClassroomPost, createRecurrenceQuick(), createStudent(), createStudentQuick(), deactivateStudent(), deleteInvoice() (+25 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.15
Nodes (25): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, 23 Nov 2026 Deep-Module Architecture Refactor, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget() (+17 more)

### Community 25 - "Student Directory & Parent Invoices"
Cohesion: 0.18
Nodes (21): dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic, StudentsPage(), InvoiceDocument(), invoiceStatusBadgeClass() (+13 more)

### Community 26 - "Classroom Domain Types & Views"
Cohesion: 0.09
Nodes (25): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), ClassNote, ClassStatus, ClassWithStudent (+17 more)

### Community 27 - "Calendar Wrapper & Reschedule Flows"
Cohesion: 0.15
Nodes (22): CancelClassDialog(), RescheduleActions(), ClassData, ScheduleCalendarWrapper(), run(), slot(), Student, DateControl() (+14 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (21): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateMonthlyDraftsAction(), billingMonth() (+13 more)

### Community 29 - "MCP Auth & OAuth Consent"
Cohesion: 0.19
Nodes (23): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+15 more)

### Community 30 - "Turso libSQL Database & Migrations"
Cohesion: 0.11
Nodes (14): ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS, initialize(), migrate(), queryAll() (+6 more)

### Community 31 - "Isolated Office Editor Package"
Cohesion: 0.11
Nodes (24): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+16 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.19
Nodes (19): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+11 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.18
Nodes (19): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), dynamic, ParentShareLayout(), formatMonth() (+11 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.15
Nodes (17): dynamic, GET(), DELETE, dynamic, maxDuration, POST(), runtime, dynamic (+9 more)

### Community 35 - "Diagnostic Workspace & Reports UI"
Cohesion: 0.13
Nodes (19): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+11 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "Password Hashing & Portal Logins"
Cohesion: 0.17
Nodes (22): handleSubmit(), handleSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), logoutAdmin(), logoutStudent(), createAdminSession() (+14 more)

### Community 38 - "Classroom Post Validation & Mutations"
Cohesion: 0.15
Nodes (23): remove(), errorMessage(), submit(), create(), handleSubmit(), updateAccess(), activeStudent(), attachFiles() (+15 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): handleSubmit(), deleteStudentNote(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "Calendar Event Store & Packing"
Cohesion: 0.13
Nodes (19): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, defaultEventOrder(), eventsOverlap(), getViewDateRange(), isBarOccurrence() (+11 more)

### Community 41 - "Radix & TipTap UI Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @libsql/client@^0.18.0, lucide-react@^0.417.0, next@15.5.29 (+15 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "Storage Secrets & Chunked Uploads"
Cohesion: 0.18
Nodes (15): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), requireAdmin() (+7 more)

### Community 45 - "System Capabilities & Office Docs"
Cohesion: 0.13
Nodes (19): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard (+11 more)

### Community 46 - "Submission & Comment Rich-Text Validation"
Cohesion: 0.27
Nodes (17): handleSubmit(), submit(), ActionValidationError, addPostAttachment(), addStudentNote(), deletePostComment(), ownPost(), post() (+9 more)

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.16
Nodes (13): DomainError, agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal() (+5 more)

### Community 48 - "Whiteboard Tests & Office Build"
Cohesion: 0.12
Nodes (13): require, assert, crypto, fixture(), load(), fs, Module, { NextRequest } (+5 more)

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
Cohesion: 0.11
Nodes (17): @radix-ui/react-avatar@^1.3.1, @radix-ui/react-scroll-area@^1.4.0, react-day-picker@^10.0.2, react-dom@^18.3.1, @tiptap/extension-link@^3.34.0, @tiptap/react@^3.34.0, react-dom, name (+9 more)

### Community 55 - "Student Diagnostics Test Suite"
Cohesion: 0.12
Nodes (14): admin, assert, configure(), fixture(), load(), fs, Module, os (+6 more)

### Community 56 - "Error Boundary & Classroom Reordering"
Cohesion: 0.15
Nodes (16): GlobalError(), handleSubmit(), drop(), move(), create(), confirm(), handleSubmit(), confirmDelete() (+8 more)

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
Cohesion: 0.14
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 61 - "Review Quest Engine Tests"
Cohesion: 0.16
Nodes (11): assert, fixture(), load(), resolveTs(), fs, Module, os, path (+3 more)

### Community 62 - "Teacher Learner Intelligence Analytics"
Cohesion: 0.24
Nodes (11): AdminStudentReviewDetailPage(), dynamic, fmtDate(), fmtDuration(), ItemFilter, TeacherStudentAnalytics(), handleSaveStudentForm(), handleSwitchViewingForm() (+3 more)

### Community 63 - "Calendar Recurrence Rule Expansion"
Cohesion: 0.23
Nodes (10): EventCalendarRecurrenceError, expandRecurrence(), parseRRuleDate(), parseRRuleString(), PERIOD_MS, resolveRule(), WEEKDAYS, EventCalendarRecurrenceRule (+2 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.24
Nodes (11): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

### Community 66 - "MCP App Bundler & Outbox Tests"
Cohesion: 0.15
Nodes (10): script, assert, file, fs, m, Module, path, sample (+2 more)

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
Cohesion: 0.21
Nodes (5): api(), App(), clientId, blank(), Editor()

### Community 74 - "Office Editor TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, skipLibCheck (+3 more)

### Community 75 - "Review Question Bank Validator"
Cohesion: 0.18
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

### Community 76 - "HTTP Input Validation Stress Tests"
Cohesion: 0.18
Nodes (9): assert, fs, InputError, load(), Module, path, root, test (+1 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.18
Nodes (11): assert, fs, load(), Module, os, path, React, { renderToStaticMarkup } (+3 more)

### Community 78 - "Session & Bearer Security Tests"
Cohesion: 0.20
Nodes (11): assert, crypto, fixture(), fs, load(), Module, os, path (+3 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "Scoped File Byte-Stream Route"
Cohesion: 0.22
Nodes (10): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+2 more)

### Community 82 - "Recent Upload Polling Route"
Cohesion: 0.29
Nodes (8): connect(), dynamic, GET(), headers, POST(), open(), driveFileId(), storageFile()

### Community 83 - "Admin & Student Notification Pages"
Cohesion: 0.31
Nodes (9): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), NotificationReadAction(), NotificationReadLink(), getNotificationSummary() (+1 more)

### Community 84 - "Question Bank Studio Manager"
Cohesion: 0.27
Nodes (9): blankItemForKind(), KIND_LABELS, QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank() (+1 more)

### Community 85 - "Interactive Lesson Whiteboard Canvas"
Cohesion: 0.35
Nodes (9): WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save(), schedule(), storeDraft() (+1 more)

### Community 86 - "MCP Setup Guide & Stdio Bridge"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 87 - "Financial Billing Calculations Tests"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), classroomAccess(), ClassroomAccessError

### Community 90 - "Architecture Policy & Domain Glossary"
Cohesion: 0.24
Nodes (7): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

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

### Community 99 - "Embedded MCP Read Result App"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 100 - "Gridcraft & CasualOffice Sheet Editors"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 101 - "Admin Review Overview Page"
Cohesion: 0.60
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), getTeacherReviewOverview()

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "Connected MCP Agents Settings Page"
Cohesion: 0.67
Nodes (3): AgentsPage(), dynamic, listConnections()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `Monochrome Palette and Mobile Responsive Layout Checks`, `In-App Notification Popups and Audio Chime Guide`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 805 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Student Diagnostics Engine`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Review Quest Progression Engine`, `Class & Invoice Detail Pages`, `Collaborative Document Service & API`, `Student Records & KL Formatting`, `Family Chat & Submission Uploader`, `Scheduling & Billing Action Dialogs`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `Core Mutations & Grading Actions`, `Attachment Transfer & Upload Authority`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `Invoice Generation & Business Time`, `MCP Auth & OAuth Consent`, `Invoices & Financial History Pages`, `Diagnostic Workspace & Reports UI`, `JaaS Live Meeting & Notes`, `MCP Admin Operation Catalog`, `Radix & TipTap UI Dependencies`, `Lesson Whiteboard Storage Service`, `Storage Secrets & Chunked Uploads`, `Submission & Comment Rich-Text Validation`, `Whiteboard Tests & Office Build`, `Core React & Calendar Packages`, `Teacher Learner Intelligence Analytics`, `Scoped File Byte-Stream Route`, `Recent Upload Polling Route`, `Question Bank Studio Manager`, `Classroom Scoped Access Guard`, `Admin Directory Overview Landing`, `Admin Review Overview Page`, `Next.js Route Redirect Middleware`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `Monochrome Palette and Mobile Responsive Layout Checks`, `In-App Notification Popups and Audio Chime Guide` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.03997475278771302 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Scheduling & Billing Action Dialogs` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Calendar Grid & Month Views`, `Shared UI Button & Routing`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Class & Invoice Detail Pages`, `Student Records & KL Formatting`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `MCP Auth & OAuth Consent`, `Invoices & Financial History Pages`, `Diagnostic Workspace & Reports UI`, `JaaS Live Meeting & Notes`, `Error Boundary & Classroom Reordering`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `Admin & Student Notification Pages`, `Question Bank Studio Manager`, `Interactive Lesson Whiteboard Canvas`, `Admin Review Overview Page`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Portal Shells & Notification Toasts` be split into smaller, more focused modules?**
  _Cohesion score 0.06296656929568321 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Portal Shells & Notification Toasts`, `Classroom Tabs & Preview Dialogs`, `Calendar Grid & Month Views`, `Student Diagnostics Engine`, `Classroom Assignment Detail & RichText`, `Page Authorization & Schedule Shell`, `Calendar Navigation & View Switcher`, `Class & Invoice Detail Pages`, `Collaborative Document Service & API`, `Student Records & KL Formatting`, `Family Chat & Submission Uploader`, `3D Review Quest Game UI`, `Scheduling & Billing Action Dialogs`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Calendar Drag-and-Drop Gestures`, `Student Directory & Parent Invoices`, `Classroom Domain Types & Views`, `Calendar Wrapper & Reschedule Flows`, `Diagnostic Workspace & Reports UI`, `Radix & TipTap UI Dependencies`, `Core React & Calendar Packages`, `Icon Stack & Checkbox Primitives`, `Teacher Learner Intelligence Analytics`, `Admin & Student Notification Pages`, `Question Bank Studio Manager`, `Radix Select UI Primitive`, `Admin Directory Overview Landing`, `Admin Review Overview Page`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
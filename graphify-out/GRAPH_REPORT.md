# Graph Report - TuitionManager  (2026-12-08)

## Corpus Check
- 384 files · ~561,798 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2632 nodes · 8984 edges · 119 communities (105 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `110cfb0d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- Shared UI Button & Routing
- diagnostics.ts
- [studentId]/post/[postId]/page.tsx
- PageHeader
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- document-library.tsx
- Collaborative Document Service & API
- fmtDateTime
- KSSM Tingkatan 1 Curriculum Bank
- Family Chat & Submission Uploader
- 3D Review Quest Game UI
- execute
- Question Bank & Teacher Guides
- Student & Parent Portal Pages
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- Button
- Attachment Transfer & Upload Authority
- students/[id]/page.tsx
- lib/types.ts
- schedule-calendar-wrapper.tsx
- Invoice Generation & Business Time
- classroom/post/[postId]/page.tsx
- db.ts
- Isolated Office Editor Package
- MCP OAuth 2.1 Token Endpoints
- Invoices & Financial History Pages
- MCP Streamable HTTP & Discovery
- workspace.tsx
- JaaS Live Meeting & Notes
- actions.ts
- actionError
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- queryAll
- lesson-plans.ts
- classroom-tabs.tsx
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
- app/notifications/page.tsx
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
- createRecurrenceQuick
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
- package.json
- recurring-schedule-dialog.tsx
- overview/page.tsx
- ensureMigrated
- chunk/route.ts
- Next.js Route Redirect Middleware
- app/review/page.tsx
- Next.js Framework Configuration
- ref_typescript
- @radix-ui/react-slot
- @date-fns/tz
- react@^18.3.1
- @tiptap/extension-image
- react-day-picker
- @tiptap/extension-text-align
- @tiptap/react
- tw-animate-css@^1.4.0
- @radix-ui/react-switch
- zod
- @tiptap/extension-link

## God Nodes (most connected - your core abstractions)
1. `Button` - 167 edges
2. `next` - 118 edges
3. `lucide-react` - 112 edges
4. `withTransaction()` - 83 edges
5. `actionError()` - 83 edges
6. `ActionValidationError` - 81 edges
7. `queryAll()` - 75 edges
8. `PageHeader()` - 75 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 60 edges

## Surprising Connections (you probably didn't know these)
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `getSettings()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (119 total, 14 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (69): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+61 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.06
Nodes (56): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+48 more)

### Community 2 - "DialogContent"
Cohesion: 0.16
Nodes (39): AddStudentDialog(), AttachmentCard(), imageAttachment(), ImagePreviewDialog(), CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions() (+31 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (60): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+52 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.11
Nodes (21): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), AgentConnections(), Connection, GradeSubmissionForm(), JitsiMeeting() (+13 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.07
Nodes (54): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+46 more)

### Community 6 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.16
Nodes (20): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, SubmissionCard() (+12 more)

### Community 7 - "PageHeader"
Cohesion: 0.08
Nodes (38): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, Documents(), dynamic (+30 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (27): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+19 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (48): dynamic, failure(), GET(), NO_STORE, POST(), loadEffectiveCurriculum(), availableForms(), curriculumFor() (+40 more)

### Community 11 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "fmtDateTime"
Cohesion: 0.12
Nodes (22): dynamic, LessonWhiteboard(), dynamic, ParentReportsPage(), dynamic, ReportRecord, sections, StudentHistory() (+14 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "Family Chat & Submission Uploader"
Cohesion: 0.22
Nodes (14): SubmissionForm(), selectFile(), upload(), RichTextEditor(), insertImages(), UploadedFile, UploadFailure, uploadFile() (+6 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (30): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+22 more)

### Community 17 - "execute"
Cohesion: 0.16
Nodes (23): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), logoutAdmin(), logoutStudent() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (35): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+27 more)

### Community 19 - "Student & Parent Portal Pages"
Cohesion: 0.22
Nodes (26): ClassDetailPage(), dynamic, ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, NewInvoicePage(), StudentDashboardPage() (+18 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.19
Nodes (38): save(), save(), resolve(), updateAccess(), handleToggle(), addPostAttachment(), approveRescheduleRequest(), cancelClass() (+30 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.13
Nodes (31): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), getStudentSession() (+23 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.08
Nodes (24): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+16 more)

### Community 23 - "Button"
Cohesion: 0.18
Nodes (13): dynamic, NewDocument(), DashboardQuickActions(), DashboardScheduleEmpty(), StudentOption, DocumentCreation(), create(), ScheduleClassDialog() (+5 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.16
Nodes (23): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, 23 Nov 2026 Deep-Module Architecture Refactor, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget() (+15 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.17
Nodes (24): dynamic, ParentInvoicesPage(), dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), dynamic, StudentsPage() (+16 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.07
Nodes (35): dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, dynamic, PrintButton(), attendanceSummary() (+27 more)

### Community 27 - "schedule-calendar-wrapper.tsx"
Cohesion: 0.20
Nodes (16): ClassData, ScheduleCalendarWrapper(), slot(), Student, DateControl(), moveMonth(), dateLabel(), DateTimeField() (+8 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (22): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateMonthlyDraftsAction(), generateRecurrence() (+14 more)

### Community 29 - "classroom/post/[postId]/page.tsx"
Cohesion: 0.24
Nodes (15): dynamic, POST_TYPE_CONFIG, StudentPostDetailPage(), SubmissionStatus(), AssignmentState, assignmentState(), AssignmentStatus(), colors (+7 more)

### Community 30 - "db.ts"
Cohesion: 0.11
Nodes (6): ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS, rowToObject(), writeQueue, writeSchemaVersion()

### Community 31 - "Isolated Office Editor Package"
Cohesion: 0.05
Nodes (44): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html), dependencies, @casualoffice/docs@1.4.2 (+36 more)

### Community 32 - "MCP OAuth 2.1 Token Endpoints"
Cohesion: 0.19
Nodes (18): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+10 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.20
Nodes (20): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), ParentInvoiceDetailPage(), formatMonth(), MonthData (+12 more)

### Community 34 - "MCP Streamable HTTP & Discovery"
Cohesion: 0.14
Nodes (18): DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage(), dynamic, dynamic (+10 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.12
Nodes (21): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+13 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 37 - "actions.ts"
Cohesion: 0.10
Nodes (31): handleSubmit(), markRead(), handleSubmit(), ClassroomPost, createParentRescheduleRequest(), createRescheduleRequest(), createStudent(), createStudentQuick() (+23 more)

### Community 38 - "actionError"
Cohesion: 0.14
Nodes (16): GlobalError(), handleSubmit(), create(), confirm(), handleSubmit(), generate(), confirmDelete(), handleSubmit() (+8 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (20): deleteStudentNote(), saveDuitNowQR(), saveReportQuick(), saveTeacherNotes(), checked(), Context, date, empty (+12 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, jose@^6.2.17, @libsql/client@^0.18.0, lucide-react@^0.417.0 (+16 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "queryAll"
Cohesion: 0.23
Nodes (11): ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, AttendanceChart(), AttendanceData, queryAll() (+3 more)

### Community 45 - "lesson-plans.ts"
Cohesion: 0.19
Nodes (10): LessonPlanReportChecklist(), ClassReportLessonPlanPayload, DashboardStudentLessonPlan, FormLessonPlan, getClassReportLessonPlan(), getFormLessonPlan(), getStudentFullLessonPlan(), LessonPlanChapterGroup (+2 more)

### Community 46 - "classroom-tabs.tsx"
Cohesion: 0.17
Nodes (19): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), ClassroomTabs(), ClassworkPanel(), drop() (+11 more)

### Community 47 - "MCP Server & Scoped Agent Context"
Cohesion: 0.22
Nodes (11): context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog(), operations (+3 more)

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
Cohesion: 0.16
Nodes (31): remove(), errorMessage(), submit(), create(), handleSubmit(), submit(), ActionValidationError, activeStudent() (+23 more)

### Community 57 - "cn"
Cohesion: 0.16
Nodes (8): IconStack(), IconStackLayer(), IconStackProps, Progress(), ProgressIndicator(), ProgressTrack(), @base-ui/react, cn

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
Cohesion: 0.09
Nodes (26): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, eventsOverlap(), flattenResources(), getViewDateRange(), isBarOccurrence() (+18 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.24
Nodes (11): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

### Community 66 - "app/notifications/page.tsx"
Cohesion: 0.31
Nodes (9): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), NotificationReadAction(), NotificationReadLink(), getNotificationSummary() (+1 more)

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
Cohesion: 0.35
Nodes (9): WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save(), schedule(), storeDraft() (+1 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.18
Nodes (24): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+16 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.28
Nodes (13): dynamic, dynamic, statusIcon(), StudentSchedulePage(), dynamic, ParentSchedulePage(), LessonStatusBadge(), ClassItem (+5 more)

### Community 82 - "verifyAdminSession"
Cohesion: 0.12
Nodes (26): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+18 more)

### Community 83 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.24
Nodes (7): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 84 - "createRecurrenceQuick"
Cohesion: 0.39
Nodes (9): changed(), createRecurrenceQuick(), duration(), moveClassQuick(), overlap(), patchClassAtomic(), saveClassNotes(), updateClass() (+1 more)

### Community 85 - "admin.ts"
Cohesion: 0.40
Nodes (3): app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.09
Nodes (17): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Hermes and Remote MCP Agent Setup Guide, Current User Capabilities and Business Test Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow (+9 more)

### Community 87 - "rich-text.ts"
Cohesion: 0.31
Nodes (10): Comment, editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText() (+2 more)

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
Cohesion: 0.15
Nodes (16): ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat(), attach(), older() (+8 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "package.json"
Cohesion: 0.10
Nodes (19): @radix-ui/react-avatar@^1.3.1, @radix-ui/react-dropdown-menu@^2.2.1, @radix-ui/react-label@^2.1.17, @radix-ui/react-tabs@^1.2.1, @radix-ui/react-tooltip@^1.4.1, sanitize-html@^2.18.2, @tiptap/extension-highlight@^3.34.0, name (+11 more)

### Community 98 - "recurring-schedule-dialog.tsx"
Cohesion: 0.17
Nodes (20): dynamic, EditStudentPage(), NewStudentPage(), Field(), SelectField(), TextAreaField(), GenerateInvoiceDialog(), monthRange() (+12 more)

### Community 99 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 100 - "ensureMigrated"
Cohesion: 0.32
Nodes (7): ensureMigrated(), getClient(), initialize(), migrate(), readSchemaVersion(), SCHEMA_VERSION, withChatRead()

### Community 101 - "chunk/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, failure(), headers, maxDuration, PUT()

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 106 - "ref_typescript"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 882 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `diagnostics.ts`, `[studentId]/post/[postId]/page.tsx`, `PageHeader`, `Review Quest Progression Engine`, `document-library.tsx`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Family Chat & Notification Feed`, `Button`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `lib/types.ts`, `schedule-calendar-wrapper.tsx`, `Invoice Generation & Business Time`, `classroom/post/[postId]/page.tsx`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `actions.ts`, `MCP Admin Operation Catalog`, `dependencies`, `Lesson Whiteboard Storage Service`, `queryAll`, `lesson-plans.ts`, `classroom-tabs.tsx`, `whiteboards.test.cjs`, `ActionValidationError`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `mcp/auth.ts`, `students/[id]/page.tsx`, `verifyAdminSession`, `Classroom Scoped Access Guard`, `package.json`, `recurring-schedule-dialog.tsx`, `overview/page.tsx`, `chunk/route.ts`, `Next.js Route Redirect Middleware`, `app/review/page.tsx`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.036996336996337 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Nav.tsx`, `DialogContent`, `Shared UI Button & Routing`, `[studentId]/post/[postId]/page.tsx`, `PageHeader`, `Calendar Navigation & View Switcher`, `document-library.tsx`, `fmtDateTime`, `Family Chat & Submission Uploader`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `students/[id]/page.tsx`, `lib/types.ts`, `schedule-calendar-wrapper.tsx`, `classroom/post/[postId]/page.tsx`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `actionError`, `queryAll`, `classroom-tabs.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `app/notifications/page.tsx`, `WhiteboardCanvas`, `mcp/auth.ts`, `students/[id]/page.tsx`, `rich-text.ts`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.062037037037037036 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `diagnostics.ts`, `[studentId]/post/[postId]/page.tsx`, `PageHeader`, `Calendar Navigation & View Switcher`, `document-library.tsx`, `Collaborative Document Service & API`, `fmtDateTime`, `Family Chat & Submission Uploader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Student & Parent Portal Pages`, `Calendar Drag-and-Drop Gestures`, `Button`, `students/[id]/page.tsx`, `lib/types.ts`, `schedule-calendar-wrapper.tsx`, `classroom/post/[postId]/page.tsx`, `Invoices & Financial History Pages`, `workspace.tsx`, `dependencies`, `queryAll`, `lesson-plans.ts`, `classroom-tabs.tsx`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `app/notifications/page.tsx`, `students/[id]/page.tsx`, `rich-text.ts`, `Radix Select UI Primitive`, `family-chat.tsx`, `package.json`, `recurring-schedule-dialog.tsx`, `overview/page.tsx`, `app/review/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
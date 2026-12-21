# Graph Report - TuitionManager  (2026-12-21)

## Corpus Check
- 391 files · ~584,828 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2779 nodes · 9381 edges · 133 communities (117 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.91)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `62d200bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- fmtDateTime
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- classroom-tabs.tsx
- DiagnosticError
- actionError
- A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- event-calendar-lib.tsx
- Collaborative Document Service & API
- generate-review-quest-audit.cjs
- KSSM Tingkatan 1 Curriculum Bank
- PageHeader
- 3D Review Quest Game UI
- event-calendar-recurrence.tsx
- Question Bank & Teacher Guides
- verifyAdminSession
- withTransaction
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- event-calendar-types.tsx
- Attachment Transfer & Upload Authority
- students/page.tsx
- lib/types.ts
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- id
- ref_node_assert
- queryAll
- workspace.tsx
- classes/[id]/page.tsx
- execute
- package.json
- MCP Admin Operation Catalog
- notification-provider.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- OAuthError
- app/invoices/page.tsx
- scripts
- actions.ts
- diagnostics.ts
- Tailwind & Esbuild Build Tooling
- ref_typescript
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- [token]/layout.tsx
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- games.ts
- Alert Dialog UI Primitive
- mcp/auth.ts
- command-palette.tsx
- ref_node_module
- Core Business Logic Tests
- Classroom View Authorization Tests
- Monthly Draft Invoice Tests
- Portal UI Page Stress Tests
- Submitted Work Lineage Tests
- http-input-stress.test.cjs
- Office Editor TypeScript Config
- validate-review.cjs
- next
- Admin Dashboard Metrics Tests
- app/api/mcp/route.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- students/[id]/page.tsx
- meeting-room.tsx
- verifyAdminSession
- src/sheet.tsx
- Hermes and Remote MCP Agent Setup Guide
- Current User Capabilities and Business Test Guide
- @tiptap/extension-highlight
- PDF & File Handling Tests
- server.ts
- WhiteboardCanvas
- Radix Select UI Primitive
- Web App Manifest Metadata
- ref_node_fs
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- devDependencies
- student-detail-tabs.tsx
- diagnostic-types.ts
- verifyAdminSession
- getStorageSecret
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- admin-actions.ts
- app/layout.tsx
- diagnostic-scoring.ts
- word.tsx
- [classId]/page.tsx
- attendance-chart.tsx
- queryOne
- whiteboards.test.cjs
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- businessDateTime
- overview/page.tsx
- use-chat-outbox.ts
- documents/new/page.tsx
- ActionValidationError
- DiagnosticQuestionnaire
- @date-fns/tz
- jose
- @tiptap/extension-underline
- @radix-ui/react-scroll-area
- @radix-ui/react-tabs
- @radix-ui/react-tooltip
- react@^18.3.1
- react-day-picker
- @tiptap/extension-link
- @tiptap/extension-text-align
- @tiptap/starter-kit

## God Nodes (most connected - your core abstractions)
1. `Button` - 170 edges
2. `next` - 119 edges
3. `lucide-react` - 114 edges
4. `withTransaction()` - 85 edges
5. `ActionValidationError` - 83 edges
6. `actionError()` - 83 edges
7. `queryAll()` - 76 edges
8. `PageHeader()` - 75 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 64 edges

## Surprising Connections (you probably didn't know these)
- `Verified Corpus Totals (Static Authored Baseline)` --references--> `Item`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/types.ts
- `Distribution by Cognitive Demand (`Skill`)` --references--> `Skill`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/types.ts
- `Anatomy of Every Per-Question Audit Card` --references--> `formatItemAnswerKey()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/standards.ts
- `Mapping Cognitive `Skill` Tags to Bloom's Taxonomy & Indicative DSKP *Tahap Penguasaan*` --references--> `Skill`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/types.ts
- `Q6. "If my student gets a question wrong, what should I do next?"` --references--> `selectAttemptItems()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/engine.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (133 total, 16 thin omitted)

### Community 0 - "fmtDateTime"
Cohesion: 0.11
Nodes (25): dynamic, StudentNoteRow, StudentNotesPage(), dynamic, RescheduleRequestsPage(), dynamic, ParentReportsPage(), dynamic (+17 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.18
Nodes (21): BrandHomeLink(), useUnreadFamilyChats(), AdminNavigation(), contents(), NotificationBell(), UnreadBadge(), useUnreadNotifications(), useNotificationCounts() (+13 more)

### Community 2 - "DialogContent"
Cohesion: 0.14
Nodes (47): AddStudentDialog(), CancelClassDialog(), ClassroomActions(), DeletePostButton(), PostDialog(), TopicSelector(), CreateTopicButton(), TopicActions() (+39 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.16
Nodes (56): EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag(), EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT, EventCalendarEvent(), EventCalendarViewContext (+48 more)

### Community 4 - "classroom-tabs.tsx"
Cohesion: 0.06
Nodes (73): dynamic, StudentClassroomPage(), AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage() (+65 more)

### Community 5 - "DiagnosticError"
Cohesion: 0.18
Nodes (15): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+7 more)

### Community 6 - "actionError"
Cohesion: 0.12
Nodes (18): GlobalError(), handleSubmit(), create(), confirm(), handleSubmit(), generate(), confirmDelete(), handleSubmit() (+10 more)

### Community 7 - "A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)"
Cohesion: 0.05
Nodes (42): 10. Research & Pedagogy Traceability: Toolkit Lines → All 12 Game Modes, 11. Teacher's Pedagogical Q&A (Answering Every Classroom Review Question), 12. Direct Navigation Index to All 17 Chapter Dossiers & 36 Section Audits, 1. Executive Summary & Corpus Inventory, 2. Exact Repository File Map (Where Everything Lives), 3. Source Material & Language Fidelity Policy, 4. Why Each Question Format (`ItemKind`) & Game Mode (`GameId`) Was Chosen, 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*) (+34 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.04
Nodes (51): assert, crypto, fixture(), load(), fs, Module, os, path (+43 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.09
Nodes (32): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+24 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.09
Nodes (57): dynamic, failure(), GET(), NO_STORE, POST(), A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`), A. Structured Misconception Taxonomy (338 Chapter-Scoped Tags), B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`) (+49 more)

### Community 11 - "event-calendar-lib.tsx"
Cohesion: 0.14
Nodes (18): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, defaultEventOrder(), eventsOverlap(), getViewDateRange(), isBarOccurrence() (+10 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "generate-review-quest-audit.cjs"
Cohesion: 0.08
Nodes (41): answerText(), block(), BOOKS, cache, checkpointSection(), contentFiles(), contextOf(), corroborate() (+33 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (77): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+69 more)

### Community 15 - "PageHeader"
Cohesion: 0.10
Nodes (27): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), ClassroomPage(), dynamic, StudentClassroom, Documents() (+19 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (31): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+23 more)

### Community 17 - "event-calendar-recurrence.tsx"
Cohesion: 0.23
Nodes (10): EventCalendarRecurrenceError, expandRecurrence(), parseRRuleDate(), parseRRuleString(), PERIOD_MS, resolveRule(), WEEKDAYS, EventCalendarRecurrenceRule (+2 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (35): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+27 more)

### Community 19 - "verifyAdminSession"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

### Community 20 - "withTransaction"
Cohesion: 0.18
Nodes (31): save(), run(), updateAccess(), handleToggle(), cancelClassQuick(), createClassQuick(), createTopic(), deactivateStudent() (+23 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.12
Nodes (32): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), getStudentSession() (+24 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.08
Nodes (25): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+17 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.04
Nodes (65): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+57 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.13
Nodes (28): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+20 more)

### Community 25 - "students/page.tsx"
Cohesion: 0.28
Nodes (13): dynamic, StudentsPage(), InvoiceDocument(), invoiceStatusBadgeClass(), Avatar, AvatarFallback, Table(), TableBody() (+5 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.08
Nodes (27): dynamic, ParentAttendancePage(), normalizedAttendance(), PortalStudent, PUBLIC_INVOICE_COLUMNS, PUBLIC_LESSON_COLUMNS, Attendance, ClassNote (+19 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.11
Nodes (34): dynamic, SchedulePage(), dynamic, NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), ExportButton() (+26 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.16
Nodes (19): dynamic, GET(), maxDuration, Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateInvoiceResult(), billingMonth(), businessDate() (+11 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.32
Nodes (7): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Excaliflow Personal and Lesson Whiteboards, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 30 - "db.ts"
Cohesion: 0.09
Nodes (14): ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS, initialize(), migrate(), queuedWrite() (+6 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.15
Nodes (17): dependencies, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31, react (+9 more)

### Community 32 - "id"
Cohesion: 0.19
Nodes (19): save(), resolve(), activeStudent(), approveRescheduleRequest(), createRescheduleRequest(), extendRecurrence(), generateRecurrence(), gradeSubmissionResult() (+11 more)

### Community 33 - "ref_node_assert"
Cohesion: 0.07
Nodes (23): assert, file, fs, m, Module, path, sample, test (+15 more)

### Community 34 - "queryAll"
Cohesion: 0.20
Nodes (23): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), InvoicesPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage() (+15 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.13
Nodes (18): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), date(), DiagnosticList() (+10 more)

### Community 36 - "classes/[id]/page.tsx"
Cohesion: 0.15
Nodes (15): ClassDetailPage(), dynamic, LessonPlanReportChecklist(), Separator(), WhatsAppShare(), ClassReportLessonPlanPayload, DashboardStudentLessonPlan, FormLessonPlan (+7 more)

### Community 37 - "execute"
Cohesion: 0.26
Nodes (14): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), clearLoginFailures(), hashPassword() (+6 more)

### Community 38 - "package.json"
Cohesion: 0.10
Nodes (19): @radix-ui/react-dropdown-menu@^2.2.1, @radix-ui/react-label@^2.1.17, @radix-ui/react-popover@^1.3.1, @radix-ui/react-slot@^1.5.0, @radix-ui/react-switch@^1.4.1, tw-animate-css@^1.4.0, zod@^4.6.7, name (+11 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.10
Nodes (17): deleteStudentNote(), checked(), Context, date, empty, fields, file, id (+9 more)

### Community 40 - "notification-provider.tsx"
Cohesion: 0.17
Nodes (17): NotificationCountContext, NotificationCounts, claim(), memory, NotificationProvider(), refresh(), show(), targetFor() (+9 more)

### Community 41 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @libsql/client@^0.18.0, lucide-react@^0.417.0, @modelcontextprotocol/ext-apps@^2.0.4 (+15 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "OAuthError"
Cohesion: 0.20
Nodes (16): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+8 more)

### Community 45 - "app/invoices/page.tsx"
Cohesion: 0.23
Nodes (14): dynamic, Filters, FinancialHistoryPage(), dynamic, formatMonth(), MonthData, RevenueChart(), RevenueTrend() (+6 more)

### Community 46 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 47 - "actions.ts"
Cohesion: 0.12
Nodes (34): handleSubmit(), markRead(), submit(), addStudentNote(), ClassroomPost, createStudent(), createStudentQuick(), deleteInvoice() (+26 more)

### Community 48 - "diagnostics.ts"
Cohesion: 0.22
Nodes (15): publicQuestions(), checkDiagnosticAnswer(), computeDiagnosticReport(), diagnosticBand(), normalizeDiagnosticAnswers(), percent(), Actor, answersOf() (+7 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "ref_typescript"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.10
Nodes (24): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, { form2 }, { form3 } (+16 more)

### Community 52 - "Concurrent State Stress Tests"
Cohesion: 0.12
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

### Community 56 - "[token]/layout.tsx"
Cohesion: 0.31
Nodes (7): dynamic, StudentPortalLayout(), dynamic, ParentShareLayout(), PortalNav(), labels, WorkspaceHeader()

### Community 57 - "cn"
Cohesion: 0.14
Nodes (13): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, getRangeKey(), IconStack(), IconStackLayer(), IconStackProps (+5 more)

### Community 58 - "question-bank-manager.tsx"
Cohesion: 0.19
Nodes (12): AdminReviewOverviewPage(), dynamic, fmtDuration(), blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft() (+4 more)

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

### Community 63 - "games.ts"
Cohesion: 0.31
Nodes (9): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, estimateSeconds(), itemErrors(), uniq() (+1 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "mcp/auth.ts"
Cohesion: 0.21
Nodes (20): Authorize(), dynamic, AgentConsentButtons(), audit(), Authorization, authorization(), Client, client() (+12 more)

### Community 66 - "command-palette.tsx"
Cohesion: 0.38
Nodes (5): CommandItem, CommandPalette(), handleKeyDown(), selectItem(), itemsForRole()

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
Cohesion: 0.18
Nodes (9): assert, fs, InputError, load(), Module, path, root, test (+1 more)

### Community 74 - "Office Editor TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, skipLibCheck (+3 more)

### Community 75 - "validate-review.cjs"
Cohesion: 0.20
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

### Community 76 - "next"
Cohesion: 0.09
Nodes (26): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), GradeSubmissionForm(), JitsiMeeting(), Window, MonthlyDraftsButton() (+18 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "app/api/mcp/route.ts"
Cohesion: 0.15
Nodes (17): dynamic, GET(), DELETE, dynamic, maxDuration, POST(), runtime, dynamic (+9 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.17
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.17
Nodes (38): DashboardPage(), dynamic, dynamic, NewInvoicePage(), dynamic, StudentDashboardPage(), StudentProfilePage(), dynamic (+30 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.17
Nodes (4): MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue

### Community 83 - "verifyAdminSession"
Cohesion: 0.29
Nodes (8): connect(), dynamic, GET(), headers, POST(), driveFileId(), storageFile(), updateStudentProfile()

### Community 84 - "src/sheet.tsx"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 85 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.15
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Embedded MCP Apps Read Result Panel, Scoped Family Chat with Optimistic Send and Retry Recovery, app, local, remote

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.18
Nodes (12): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Isolated Local SQLite and Turso Development Workflow (+4 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "server.ts"
Cohesion: 0.20
Nodes (11): context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog(), operations (+3 more)

### Community 90 - "WhiteboardCanvas"
Cohesion: 0.35
Nodes (9): WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save(), schedule(), storeDraft() (+1 more)

### Community 91 - "Radix Select UI Primitive"
Cohesion: 0.24
Nodes (9): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, @radix-ui/react-select@^2.4.1 (+1 more)

### Community 92 - "Web App Manifest Metadata"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 93 - "ref_node_fs"
Cohesion: 0.15
Nodes (9): script, assert, filename, fs, mod, Module, path, test (+1 more)

### Community 94 - "Portal Loading Workspace Skeletons"
Cohesion: 0.46
Nodes (4): Loading(), StudentPortalLoading(), ParentPortalLoading(), WorkspaceSkeleton()

### Community 95 - "family-chat.tsx"
Cohesion: 0.08
Nodes (34): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+26 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "diagnostic-types.ts"
Cohesion: 0.15
Nodes (13): DiagnosticReportView(), strandNames, strands, strandStyles, DiagnosticAnswer, DiagnosticAnswers, DiagnosticBand, DiagnosticBilingual (+5 more)

### Community 100 - "verifyAdminSession"
Cohesion: 0.36
Nodes (8): dynamic, LessonWhiteboard(), agentAdminAuthorized(), verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv(), exportStudentsCsv(), toCsv()

### Community 101 - "getStorageSecret"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), cookieOptions (+10 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 106 - "admin-actions.ts"
Cohesion: 0.29
Nodes (10): AgentsPage(), dynamic, AgentConnections(), Connection, browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+2 more)

### Community 107 - "app/layout.tsx"
Cohesion: 0.15
Nodes (15): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, BusyProvider(), LayoutShell() (+7 more)

### Community 108 - "diagnostic-scoring.ts"
Cohesion: 0.23
Nodes (12): ACTION_TEMPLATES, DIAGNOSTIC_VERSION, DiagnosticBank, DiagnosticBankQuestion, loadDiagnosticBank(), RISK_RULES, STRAND_ORDER, STRANDS (+4 more)

### Community 109 - "word.tsx"
Cohesion: 0.33
Nodes (6): @casualoffice/docs@1.4.2, jszip@3.10.2, blank(), Editor(), @casualoffice/docs, jszip

### Community 110 - "[classId]/page.tsx"
Cohesion: 0.40
Nodes (8): dynamic, MeetingPage(), isAdminRequest(), generateJaasJwt(), getJaasAppId(), getPrivateKey(), isJaasConfigured(), jaasRoomName()

### Community 112 - "queryOne"
Cohesion: 0.27
Nodes (11): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), NotificationReadAction(), NotificationReadLink(), getNotificationSummary() (+3 more)

### Community 113 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 114 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 115 - "businessDateTime"
Cohesion: 0.50
Nodes (9): cancelClass(), changed(), duration(), lesson(), moveClassQuick(), overlap(), patchClassAtomic(), updateClass() (+1 more)

### Community 116 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

### Community 119 - "documents/new/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, NewDocument(), DocumentCreation(), create()

### Community 120 - "ActionValidationError"
Cohesion: 0.21
Nodes (20): handleSubmit(), remove(), errorMessage(), submit(), create(), ActionValidationError, addPostAttachment(), attachFiles() (+12 more)

### Community 121 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 925 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `classroom-tabs.tsx`, `DiagnosticError`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `PageHeader`, `Question Bank & Teacher Guides`, `verifyAdminSession`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `queryAll`, `workspace.tsx`, `classes/[id]/page.tsx`, `package.json`, `MCP Admin Operation Catalog`, `notification-provider.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `app/invoices/page.tsx`, `actions.ts`, `[token]/layout.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `mcp/auth.ts`, `command-palette.tsx`, `students/[id]/page.tsx`, `verifyAdminSession`, `family-chat.tsx`, `verifyAdminSession`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `admin-actions.ts`, `app/layout.tsx`, `[classId]/page.tsx`, `whiteboards.test.cjs`, `overview/page.tsx`, `documents/new/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `fmtDateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `classroom-tabs.tsx`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `PageHeader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Calendar Drag-and-Drop Gestures`, `students/page.tsx`, `recurring-schedule-dialog.tsx`, `queryAll`, `workspace.tsx`, `classes/[id]/page.tsx`, `package.json`, `notification-provider.tsx`, `dependencies`, `[token]/layout.tsx`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `students/[id]/page.tsx`, `Radix Select UI Primitive`, `family-chat.tsx`, `diagnostic-types.ts`, `app/layout.tsx`, `queryOne`, `overview/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `DialogContent` be split into smaller, more focused modules?**
  _Cohesion score 0.13513513513513514 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `DialogContent` to `fmtDateTime`, `Nav.tsx`, `classroom-tabs.tsx`, `actionError`, `Calendar Navigation & View Switcher`, `PageHeader`, `Question Bank & Teacher Guides`, `recurring-schedule-dialog.tsx`, `queryAll`, `workspace.tsx`, `classes/[id]/page.tsx`, `app/invoices/page.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `mcp/auth.ts`, `next`, `students/[id]/page.tsx`, `meeting-room.tsx`, `WhiteboardCanvas`, `family-chat.tsx`, `admin-actions.ts`, `app/layout.tsx`, `queryOne`, `documents/new/page.tsx`, `DiagnosticQuestionnaire`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
# Graph Report - TuitionManager  (2026-12-23)

## Corpus Check
- 391 files · ~586,047 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2782 nodes · 9392 edges · 122 communities (107 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.91)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `e2de039d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- parent-report-table.tsx
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- [studentId]/post/[postId]/page.tsx
- diagnostics.ts
- Button
- A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- EventCalendarApi
- Collaborative Document Service & API
- generate-review-quest-audit.cjs
- KSSM Tingkatan 1 Curriculum Bank
- lib/auth.ts
- 3D Review Quest Game UI
- event-calendar-lib.tsx
- Question Bank & Teacher Guides
- verifyAdminSession
- withTransaction
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- event-calendar-types.tsx
- Attachment Transfer & Upload Authority
- classroom-tabs.tsx
- queryAll
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- id
- ref_node_assert
- format.ts
- workspace.tsx
- PostClassReportDialog
- execute
- package.json
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- OAuthError
- app/invoices/page.tsx
- audit-regressions.test.cjs
- actions.ts
- profile/page.tsx
- Tailwind & Esbuild Build Tooling
- ref_node_assert
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- [classId]/documents/page.tsx
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- engine.ts
- Alert Dialog UI Primitive
- mcp/auth.ts
- documents/route.ts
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
- rich-text.ts
- Hermes and Remote MCP Agent Setup Guide
- Current User Capabilities and Business Test Guide
- @tiptap/extension-highlight
- PDF & File Handling Tests
- server.ts
- B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)
- Radix Select UI Primitive
- Web App Manifest Metadata
- ref_node_fs
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- ensureMigrated
- student-detail-tabs.tsx
- admin.ts
- errorMessage
- chunk/route.ts
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- admin-actions.ts
- @libsql/client
- @radix-ui/react-popover
- sanitize-html
- @tiptap/react
- attendance-chart.tsx
- tw-animate-css@^1.4.0
- zod
- overview/page.tsx
- use-chat-outbox.ts
- ActionValidationError
- @radix-ui/react-scroll-area
- @radix-ui/react-tabs
- react-day-picker
- @tiptap/extension-link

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
- `Q6. "If my student gets a question wrong, what should I do next?"` --references--> `selectAttemptItems()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/engine.ts
- `Anatomy of Every Per-Question Audit Card` --references--> `formatItemAnswerKey()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/standards.ts
- `Verified Corpus Totals (Static Authored Baseline)` --references--> `Item`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/types.ts
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)` --references--> `loadEffectiveCurriculum()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/bank.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (122 total, 15 thin omitted)

### Community 0 - "parent-report-table.tsx"
Cohesion: 0.27
Nodes (9): dynamic, ParentReportsPage(), ParentReport, ParentReportTable(), RatingBadge(), ReportDetails(), ReportDetailsData, ReportData (+1 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.05
Nodes (67): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+59 more)

### Community 2 - "DialogContent"
Cohesion: 0.16
Nodes (38): AddStudentDialog(), AttachmentCard(), imageAttachment(), ImagePreviewDialog(), CancelClassDialog(), MovePostDialog(), ClassroomActions(), DeletePostButton() (+30 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.19
Nodes (52): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag(), EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT (+44 more)

### Community 4 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.10
Nodes (44): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+36 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.08
Nodes (47): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+39 more)

### Community 6 - "Button"
Cohesion: 0.11
Nodes (30): GlobalError(), handleSubmit(), AgentConnections(), Connection, create(), ConfirmAction(), confirm(), DashboardQuickActions() (+22 more)

### Community 7 - "A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)"
Cohesion: 0.06
Nodes (35): 10. Research & Pedagogy Traceability: Toolkit Lines → All 12 Game Modes, 11. Teacher's Pedagogical Q&A (Answering Every Classroom Review Question), 12. Direct Navigation Index to All 17 Chapter Dossiers & 36 Section Audits, 1. Executive Summary & Corpus Inventory, 3. Source Material & Language Fidelity Policy, 4. Why Each Question Format (`ItemKind`) & Game Mode (`GameId`) Was Chosen, 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*), 6. Misconception Diagnostics, Grading Formulas & Anti-Memorisation Rules (+27 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.09
Nodes (32): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+24 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.09
Nodes (50): dynamic, failure(), GET(), NO_STORE, POST(), DashboardStudentLessonPlan, FormLessonPlan, getClassReportLessonPlan() (+42 more)

### Community 11 - "EventCalendarApi"
Cohesion: 0.07
Nodes (10): EventCalendarApi, EventCalendarInternals, BuildIndexOptions, EventCalendarIndex, ViewDateRanges, midnightTicker, CalendarEvent, EventCalendarDateRange (+2 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.30
Nodes (19): C, dynamic, POST(), access(), admin(), createDocument(), documentActor(), DocumentError (+11 more)

### Community 13 - "generate-review-quest-audit.cjs"
Cohesion: 0.08
Nodes (41): answerText(), block(), BOOKS, cache, checkpointSection(), contentFiles(), contextOf(), corroborate() (+33 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (89): A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`), A. Structured Misconception Taxonomy (338 Chapter-Scoped Tags), C. Recommended 10-Point Content & Answer-Key Audit Rubric, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints (+81 more)

### Community 15 - "lib/auth.ts"
Cohesion: 0.08
Nodes (39): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, Documents(), dynamic (+31 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.11
Nodes (28): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+20 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.12
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, flattenResources(), isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packTimedSegments(), packWeekRowLanes() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.10
Nodes (34): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+26 more)

### Community 19 - "verifyAdminSession"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), classroomAccess(), ClassroomAccessError

### Community 20 - "withTransaction"
Cohesion: 0.20
Nodes (36): save(), resolve(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick(), createRecurrenceQuick() (+28 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.13
Nodes (30): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), DomainError (+22 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (25): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+17 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.05
Nodes (64): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS (+56 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.15
Nodes (25): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+17 more)

### Community 25 - "classroom-tabs.tsx"
Cohesion: 0.11
Nodes (17): ClassworkPanel(), drop(), move(), MovePostForm(), normalise(), ordered(), POST_TYPE_CONFIG, SearchEmpty() (+9 more)

### Community 26 - "queryAll"
Cohesion: 0.08
Nodes (33): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), dynamic, ReportRecord, sections, ClassroomBanner() (+25 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.15
Nodes (24): dynamic, EditStudentPage(), NewStudentPage(), Field(), TextAreaField(), LessonActionForm(), DAYS, RecurringScheduleFields() (+16 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.14
Nodes (24): dynamic, GET(), maxDuration, run(), save(), Automatic Monthly Draft Invoices Guide, extendRecurrence(), generateInvoiceQuick() (+16 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.17
Nodes (13): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Excaliflow Personal and Lesson Whiteboards, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html), blank() (+5 more)

### Community 30 - "db.ts"
Cohesion: 0.09
Nodes (8): dynamic, LessonWhiteboard(), ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS, rowToObject(), writeQueue, writeSchemaVersion()

### Community 31 - "office-editor/package.json"
Cohesion: 0.08
Nodes (29): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+21 more)

### Community 32 - "id"
Cohesion: 0.13
Nodes (29): NotificationReadAction(), markRead(), PostComments(), remove(), submit(), handleSubmit(), updateAccess(), activeStudent() (+21 more)

### Community 33 - "ref_node_assert"
Cohesion: 0.10
Nodes (16): assert, file, fs, m, Module, path, sample, test (+8 more)

### Community 34 - "format.ts"
Cohesion: 0.12
Nodes (38): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), ChatPage(), dynamic, dynamic, ParentInvoiceDetailPage(), dynamic (+30 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (28): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+20 more)

### Community 36 - "PostClassReportDialog"
Cohesion: 0.29
Nodes (4): SelectField(), LessonPlanReportChecklist(), PostClassReportDialog(), handleSubmit()

### Community 37 - "execute"
Cohesion: 0.16
Nodes (23): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), logoutAdmin(), logoutStudent() (+15 more)

### Community 38 - "package.json"
Cohesion: 0.11
Nodes (17): @date-fns/tz@^1.5.0, @radix-ui/react-switch@^1.4.1, react-dom@^18.3.1, @tiptap/extension-image@^3.34.0, @tiptap/extension-underline@^3.34.0, @tiptap/starter-kit@^3.34.0, react-dom, name (+9 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): removeDuitNowQR(), saveDuitNowQR(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, jose@^6.2.17, lucide-react@^0.417.0, next@15.5.29 (+16 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "OAuthError"
Cohesion: 0.25
Nodes (12): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+4 more)

### Community 45 - "app/invoices/page.tsx"
Cohesion: 0.21
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), ExportButton(), formatMonth(), MonthData (+9 more)

### Community 46 - "audit-regressions.test.cjs"
Cohesion: 0.17
Nodes (11): assert, createHarness(), load(), crypto, fs, Module, os, path (+3 more)

### Community 47 - "actions.ts"
Cohesion: 0.12
Nodes (30): submit(), addStudentNote(), attachFiles(), ClassroomPost, createPostAction(), createStudent(), createStudentQuick(), deleteInvoice() (+22 more)

### Community 48 - "profile/page.tsx"
Cohesion: 0.27
Nodes (8): ClassroomPage(), dynamic, StudentClassroom, dynamic, InfoRow(), StudentProfilePage(), Separator(), getInitials()

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "ref_node_assert"
Cohesion: 0.11
Nodes (16): assert, fs, Module, os, path, test, ts, assert (+8 more)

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

### Community 56 - "[classId]/documents/page.tsx"
Cohesion: 0.24
Nodes (8): GET(), dynamic, Editor(), dynamic, LessonDocuments(), DocumentTitle(), DocumentActor, readDocument()

### Community 57 - "cn"
Cohesion: 0.11
Nodes (13): DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarDaysView(), EventCalendarDayView(), EventCalendarWeekView(), IconStack(), IconStackLayer(), IconStackProps (+5 more)

### Community 58 - "question-bank-manager.tsx"
Cohesion: 0.18
Nodes (13): AdminReviewOverviewPage(), dynamic, fmtDuration(), blankItemForKind(), KIND_LABELS, QuestionBankManager(), handleDelete(), handleRestore() (+5 more)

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

### Community 63 - "engine.ts"
Cohesion: 0.16
Nodes (21): B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`), CheckpointProgressSummary, describeResponse(), InputMatchOptions, inputMatchOptions(), normInput(), rng(), selectAttemptItems() (+13 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "mcp/auth.ts"
Cohesion: 0.28
Nodes (16): audit(), authorization(), Client, client(), digest(), exchangeToken(), limited(), now() (+8 more)

### Community 66 - "documents/route.ts"
Cohesion: 0.40
Nodes (8): dynamic, GET(), POST(), documentBody(), documentFailure(), documentHeaders, documentOrigin(), listDocuments()

### Community 67 - "ref_node_module"
Cohesion: 0.08
Nodes (24): require, assert, crypto, fixture(), fs, load(), Module, os (+16 more)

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
Cohesion: 0.18
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

### Community 76 - "next"
Cohesion: 0.09
Nodes (27): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), GradeSubmissionForm(), JitsiMeeting(), Window, MonthlyDraftsButton() (+19 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "app/api/mcp/route.ts"
Cohesion: 0.12
Nodes (20): dynamic, GET(), DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage() (+12 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.15
Nodes (45): ClassDetailPage(), dynamic, DashboardPage(), dynamic, dynamic, NewInvoicePage(), dynamic, StudentDashboardPage() (+37 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 83 - "verifyAdminSession"
Cohesion: 0.12
Nodes (25): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+17 more)

### Community 84 - "rich-text.ts"
Cohesion: 0.38
Nodes (9): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+1 more)

### Community 85 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.11
Nodes (20): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow (+12 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "server.ts"
Cohesion: 0.19
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 90 - "B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)"
Cohesion: 0.25
Nodes (8): 2. Exact Repository File Map (Where Everything Lives), B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`), C. UI Views, Printable Teacher's Guides & Automated Test Suite, Form 1 — *Asas Sains Komputer Tingkatan 1* (`lib/review/content/form1/`), Form 2 — *Asas Sains Komputer Tingkatan 2* (`lib/review/content/form2/`), Form 3 — *Asas Sains Komputer Tingkatan 3* (`lib/review/content/form3/`), Form 4 — *Sains Komputer Tingkatan 4* (`lib/review/content/form4/`), Form 5 — *Sains Komputer Tingkatan 5* (`lib/review/content/form5/`)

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
Nodes (34): EditPostButton(), POST_TYPES, PostDialog(), RichTextEditor, TopicSelector(), SubmissionForm(), selectFile(), ChatMessage (+26 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "ensureMigrated"
Cohesion: 0.32
Nodes (7): ensureMigrated(), getClient(), initialize(), migrate(), readSchemaVersion(), SCHEMA_VERSION, withChatRead()

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 100 - "errorMessage"
Cohesion: 0.67
Nodes (3): remove(), errorMessage(), create()

### Community 101 - "chunk/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, failure(), headers, maxDuration, PUT()

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 106 - "admin-actions.ts"
Cohesion: 0.23
Nodes (14): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+6 more)

### Community 116 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

### Community 120 - "ActionValidationError"
Cohesion: 0.25
Nodes (15): handleSubmit(), handleSubmit(), handleToggle(), ActionValidationError, addPostAttachment(), gradeSubmissionAction(), postFiles(), saveStudentExam() (+7 more)

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 925 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `Button`, `Review Quest Progression Engine`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `verifyAdminSession`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `classroom-tabs.tsx`, `queryAll`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `db.ts`, `format.ts`, `workspace.tsx`, `package.json`, `MCP Admin Operation Catalog`, `dependencies`, `Lesson Whiteboard Storage Service`, `app/invoices/page.tsx`, `actions.ts`, `profile/page.tsx`, `[classId]/documents/page.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `ref_node_module`, `students/[id]/page.tsx`, `meeting-room.tsx`, `verifyAdminSession`, `family-chat.tsx`, `chunk/route.ts`, `Next.js Route Redirect Middleware`, `admin-actions.ts`, `overview/page.tsx`, `ActionValidationError`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05078929306794784 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `Calendar Navigation & View Switcher`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `classroom-tabs.tsx`, `queryAll`, `recurring-schedule-dialog.tsx`, `id`, `format.ts`, `workspace.tsx`, `PostClassReportDialog`, `Lesson Whiteboard Storage Service`, `app/invoices/page.tsx`, `profile/page.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `next`, `students/[id]/page.tsx`, `meeting-room.tsx`, `family-chat.tsx`, `admin-actions.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `[studentId]/post/[postId]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0957372466806429 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `[studentId]/post/[postId]/page.tsx`, `Button`, `Calendar Navigation & View Switcher`, `lib/auth.ts`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Calendar Drag-and-Drop Gestures`, `classroom-tabs.tsx`, `queryAll`, `recurring-schedule-dialog.tsx`, `format.ts`, `workspace.tsx`, `package.json`, `dependencies`, `app/invoices/page.tsx`, `profile/page.tsx`, `[classId]/documents/page.tsx`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `students/[id]/page.tsx`, `Radix Select UI Primitive`, `family-chat.tsx`, `overview/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
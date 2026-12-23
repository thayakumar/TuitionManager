# Graph Report - TuitionManager  (2026-12-23)

## Corpus Check
- 393 files · ~595,588 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2797 nodes · 9432 edges · 120 communities (105 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 139 edges (avg confidence: 0.91)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `d6aa747a`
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
- review/types.ts
- withTransaction
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- event-calendar-types.tsx
- Attachment Transfer & Upload Authority
- document-library.tsx
- queryAll
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- requireAdmin
- ref_node_assert
- students/page.tsx
- workspace.tsx
- portal-context.ts
- execute
- package.json
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Current User Capabilities and Business Test Guide
- Shadcn Component Registry Config
- OAuthError
- app/invoices/page.tsx
- audit-regressions.test.cjs
- updatePost
- hasRichTextContent
- Tailwind & Esbuild Build Tooling
- ref_node_assert
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- upload/route.ts
- cn
- QuestionBankManager
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- engine.ts
- Alert Dialog UI Primitive
- quest-text.tsx
- [fileId]/route.ts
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
- app/review/page.tsx
- Hermes and Remote MCP Agent Setup Guide
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- @tiptap/extension-highlight
- PDF & File Handling Tests
- server.ts
- agents/page.tsx
- Radix Select UI Primitive
- Web App Manifest Metadata
- ref_node_fs
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- student-detail-tabs.tsx
- admin.ts
- getStorageSecret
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

## Communities (120 total, 15 thin omitted)

### Community 0 - "parent-report-table.tsx"
Cohesion: 0.15
Nodes (18): dynamic, LessonWhiteboard(), dynamic, ParentReportsPage(), StudentHistory(), dynamic, WhiteboardPage(), ParentReport (+10 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.05
Nodes (65): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+57 more)

### Community 2 - "DialogContent"
Cohesion: 0.14
Nodes (42): ImagePreviewDialog(), CancelClassDialog(), ClassworkPanel(), MovePostDialog(), MovePostForm(), ordered(), POST_TYPE_CONFIG, SearchEmpty() (+34 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.19
Nodes (51): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag(), EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT (+43 more)

### Community 4 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.08
Nodes (49): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+41 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.07
Nodes (55): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+47 more)

### Community 6 - "Button"
Cohesion: 0.09
Nodes (28): GlobalError(), handleSubmit(), drop(), move(), create(), confirm(), DashboardScheduleEmpty(), handleSubmit() (+20 more)

### Community 7 - "A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)"
Cohesion: 0.07
Nodes (27): 12. Direct Navigation Index to All 17 Chapter Dossiers & 36 Section Audits, 1. Executive Summary & Corpus Inventory, 2. Exact Repository File Map (Where Everything Lives), 3. Source Material & Language Fidelity Policy, 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*), 6. Misconception Diagnostics, Grading Formulas & Anti-Memorisation Rules, 7. Verification Commands & Audit Checklist for the Auditing Agent, 8. Per-Question Pedagogical Audit Dossiers (`docs/review-quest-audit/`) (+19 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.12
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.14
Nodes (36): dynamic, failure(), GET(), NO_STORE, POST(), loadEffectiveCurriculum(), availableForms(), curriculumFor() (+28 more)

### Community 11 - "EventCalendarApi"
Cohesion: 0.06
Nodes (11): EventCalendarApi, EventCalendarInternals, EventCalendarRenderEventProps, BuildIndexOptions, EventCalendarIndex, ViewDateRanges, midnightTicker, CalendarEvent (+3 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.16
Nodes (33): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+25 more)

### Community 13 - "generate-review-quest-audit.cjs"
Cohesion: 0.08
Nodes (41): answerText(), block(), BOOKS, cache, checkpointSection(), contentFiles(), contextOf(), corroborate() (+33 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (73): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+65 more)

### Community 15 - "lib/auth.ts"
Cohesion: 0.07
Nodes (46): ChatsPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, DiagnosticsPage(), dynamic, Documents() (+38 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (32): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+24 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.12
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, flattenResources(), isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packTimedSegments(), packWeekRowLanes() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (36): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+28 more)

### Community 19 - "review/types.ts"
Cohesion: 0.11
Nodes (32): 10. Research & Pedagogy Traceability: Toolkit Lines → All 12 Game Modes, 11. Teacher's Pedagogical Q&A (Answering Every Classroom Review Question), 4. Why Each Question Format (`ItemKind`) & Game Mode (`GameId`) Was Chosen, A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`), A. Structured Misconception Taxonomy (378 Chapter-Scoped Tags), All 12 Game Modes Mapped to Corpus Distribution, Toolkit Lines & Primary Research, C. Recommended 10-Point Content & Answer-Key Audit Rubric, Distribution by Cognitive Demand (`Skill`) (+24 more)

### Community 20 - "withTransaction"
Cohesion: 0.13
Nodes (32): resolve(), activeStudent(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick(), deletePostAttachment() (+24 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.06
Nodes (59): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), dynamic (+51 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (24): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+16 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.05
Nodes (62): ALL_VIEWS, BASE_VIEWS, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+54 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.28
Nodes (12): attachmentTransfer(), parentUploadIdentity(), actorKey(), pendingFiles(), receiptHeader(), signUpload(), ticketAllows(), UPLOAD_RECEIPT_COOKIE (+4 more)

### Community 25 - "document-library.tsx"
Cohesion: 0.12
Nodes (13): dynamic, LessonDocuments(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent (+5 more)

### Community 26 - "queryAll"
Cohesion: 0.09
Nodes (24): dynamic, ReportRecord, sections, AppNotification, ClassNote, ClassStatus, ClassWithStudent, ClassWithTeacherNotes (+16 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.11
Nodes (35): dynamic, NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), DashboardQuickActions(), StudentOption (+27 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (24): dynamic, GET(), maxDuration, Automatic Monthly Draft Invoices Guide, ActionValidationError, createRecurrenceQuick(), extendRecurrence(), generateInvoiceQuick() (+16 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.26
Nodes (10): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html), blank(), Editor() (+2 more)

### Community 30 - "db.ts"
Cohesion: 0.09
Nodes (21): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), ClassroomTabs(), normalise(), ADDED_COLUMNS (+13 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+23 more)

### Community 32 - "requireAdmin"
Cohesion: 0.14
Nodes (28): create(), save(), run(), save(), updateAccess(), handleToggle(), createRescheduleRequest(), createTopic() (+20 more)

### Community 33 - "ref_node_assert"
Cohesion: 0.10
Nodes (16): assert, file, fs, m, Module, path, sample, test (+8 more)

### Community 34 - "students/page.tsx"
Cohesion: 0.21
Nodes (18): dynamic, ParentInvoicesPage(), dynamic, StudentsPage(), InvoiceDocument(), invoiceStatusBadgeClass(), Avatar, AvatarFallback (+10 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.12
Nodes (20): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+12 more)

### Community 36 - "portal-context.ts"
Cohesion: 0.17
Nodes (17): dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, ParentShareLayout(), dynamic, ParentDashboard() (+9 more)

### Community 37 - "execute"
Cohesion: 0.13
Nodes (34): handleSubmit(), handleSubmit(), onSubmit(), markRead(), changeAdminPasswordAction(), ClassroomPost, createStudent(), createStudentQuick() (+26 more)

### Community 38 - "package.json"
Cohesion: 0.11
Nodes (17): @date-fns/tz@^1.5.0, @radix-ui/react-switch@^1.4.1, react-dom@^18.3.1, @tiptap/extension-image@^3.34.0, @tiptap/extension-underline@^3.34.0, @tiptap/starter-kit@^3.34.0, react-dom, name (+9 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.10
Nodes (17): saveTeacherNotes(), checked(), Context, date, empty, fields, file, id (+9 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, jose@^6.2.17, lucide-react@^0.417.0, next@15.5.29 (+16 more)

### Community 42 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.14
Nodes (13): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, doPost Resumable Upload and Byte-Range Read Handler, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer (+5 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "OAuthError"
Cohesion: 0.23
Nodes (14): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+6 more)

### Community 45 - "app/invoices/page.tsx"
Cohesion: 0.14
Nodes (26): dynamic, Filters, FinancialHistoryPage(), ACTIVE_STATUSES, dynamic, dynamic, InvoicesPage(), dynamic (+18 more)

### Community 46 - "audit-regressions.test.cjs"
Cohesion: 0.17
Nodes (11): assert, createHarness(), load(), crypto, fs, Module, os, path (+3 more)

### Community 47 - "updatePost"
Cohesion: 0.29
Nodes (10): remove(), errorMessage(), submit(), attachFiles(), createPostAction(), deletePostAction(), points(), row() (+2 more)

### Community 48 - "hasRichTextContent"
Cohesion: 0.29
Nodes (14): handleSubmit(), submit(), addStudentNote(), deletePostComment(), ownPost(), post(), refreshCommentViews(), savePostComment() (+6 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "ref_node_assert"
Cohesion: 0.11
Nodes (16): assert, fs, Module, os, path, test, ts, assert (+8 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.10
Nodes (25): buildChapterHtml(), cache, esc(), { execFileSync }, fmtInline(), { form1 }, { form2 }, { form3 } (+17 more)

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

### Community 56 - "upload/route.ts"
Cohesion: 0.29
Nodes (10): matchesType(), POST(), currentUploadActor(), currentUploadSession(), uploadOrigin(), LEGACY_UPLOAD_BYTES, MATERIAL_TYPES, MAX_UPLOAD_BYTES (+2 more)

### Community 57 - "cn"
Cohesion: 0.10
Nodes (16): DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarContentProps, EventCalendarDaysView(), EventCalendarDayView(), EventCalendarTimeGridProps, EventCalendarWeekView(), CalendarView (+8 more)

### Community 58 - "QuestionBankManager"
Cohesion: 0.33
Nodes (7): blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank()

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
Nodes (23): B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`), acceptedOrders(), CheckpointProgressSummary, describeResponse(), gradeItem(), InputMatchOptions, inputMatchOptions(), normInput() (+15 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "quest-text.tsx"
Cohesion: 0.33
Nodes (8): renderSpan(), boldMarkers(), isWordChar(), parseInline(), parseQuestText(), QuestBlock, QuestSpan, questTextPlain()

### Community 66 - "[fileId]/route.ts"
Cohesion: 0.25
Nodes (8): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read()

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
Cohesion: 0.08
Nodes (34): AdminLoginPage(), StudentLoginPage(), dynamic, SchedulePage(), BusyContext, useActionBusy(), AgentConnections(), Connection (+26 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "app/api/mcp/route.ts"
Cohesion: 0.15
Nodes (17): dynamic, GET(), DELETE, dynamic, maxDuration, POST(), runtime, dynamic (+9 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.11
Nodes (52): ClassDetailPage(), dynamic, DashboardPage(), dynamic, InvoiceDetailPage(), dynamic, NewInvoicePage(), dynamic (+44 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 83 - "verifyAdminSession"
Cohesion: 0.27
Nodes (11): connect(), dynamic, GET(), headers, POST(), verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv() (+3 more)

### Community 84 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 85 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.13
Nodes (10): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, audit(), runMutation(), @modelcontextprotocol/sdk@^1.32.2, Isolated Local SQLite and Turso Development Workflow, TuitionHub Setup and Workflow Overview (README.md), @modelcontextprotocol/sdk (+2 more)

### Community 86 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "server.ts"
Cohesion: 0.19
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 90 - "agents/page.tsx"
Cohesion: 0.67
Nodes (3): AgentsPage(), dynamic, listConnections()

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
Nodes (36): dynamic, StudentChatThreadPage(), POST_TYPES, PostDialog(), RichTextEditor, TopicSelector(), SubmissionForm(), selectFile() (+28 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 101 - "getStorageSecret"
Cohesion: 0.22
Nodes (10): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), requireAdmin() (+2 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 106 - "admin-actions.ts"
Cohesion: 0.17
Nodes (26): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+18 more)

### Community 116 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

### Community 120 - "ActionValidationError"
Cohesion: 0.22
Nodes (15): handleSubmit(), addPostAttachment(), gradeSubmissionAction(), gradeSubmissionResult(), patchSettingsAtomic(), patchStudentAtomic(), postFiles(), studentValues() (+7 more)

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 927 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `Button`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `Family Chat & Notification Feed`, `document-library.tsx`, `queryAll`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `db.ts`, `students/page.tsx`, `workspace.tsx`, `portal-context.ts`, `execute`, `package.json`, `MCP Admin Operation Catalog`, `dependencies`, `app/invoices/page.tsx`, `upload/route.ts`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `[fileId]/route.ts`, `ref_node_module`, `students/[id]/page.tsx`, `meeting-room.tsx`, `verifyAdminSession`, `app/review/page.tsx`, `family-chat.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `admin-actions.ts`, `overview/page.tsx`, `ActionValidationError`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05225885225885226 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `Button`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `lib/auth.ts`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Calendar Drag-and-Drop Gestures`, `document-library.tsx`, `recurring-schedule-dialog.tsx`, `db.ts`, `students/page.tsx`, `workspace.tsx`, `portal-context.ts`, `package.json`, `dependencies`, `app/invoices/page.tsx`, `cn`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `students/[id]/page.tsx`, `app/review/page.tsx`, `Radix Select UI Primitive`, `family-chat.tsx`, `overview/page.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `DialogContent` be split into smaller, more focused modules?**
  _Cohesion score 0.13989071038251366 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `Button`, `Calendar Navigation & View Switcher`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `Family Chat & Notification Feed`, `document-library.tsx`, `queryAll`, `recurring-schedule-dialog.tsx`, `db.ts`, `workspace.tsx`, `portal-context.ts`, `app/invoices/page.tsx`, `QuestionBankManager`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `students/[id]/page.tsx`, `meeting-room.tsx`, `family-chat.tsx`, `admin-actions.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
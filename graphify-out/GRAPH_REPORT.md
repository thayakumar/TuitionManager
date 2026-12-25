# Graph Report - TuitionManager  (2026-12-25)

## Corpus Check
- 418 files · ~1,250,134 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .csv 12, (none) 7, .css 3)

## Summary
- 2928 nodes · 9816 edges · 130 communities (113 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 141 edges (avg confidence: 0.91)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `698a3597`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- parent-report-table.tsx
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- [studentId]/post/[postId]/page.tsx
- diagnostics.ts
- whiteboards.ts
- A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- EventCalendarApi
- documents.ts
- generate-review-quest-audit.cjs
- KSSM Tingkatan 1 Curriculum Bank
- PageHeader
- game-player.tsx
- event-calendar-lib.tsx
- Question Bank & Teacher Guides
- post-class-report-dialog.tsx
- withTransaction
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- event-calendar-types.tsx
- Attachment Transfer & Upload Authority
- document-library.tsx
- queryAll
- Button
- Invoice Generation & Business Time
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- english.ts
- ref_node_assert
- students/page.tsx
- workspace.tsx
- queryOne
- actions.ts
- package.json
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Current User Capabilities and Business Test Guide
- Shadcn Component Registry Config
- OAuthError
- app/invoices/page.tsx
- audit-regressions.test.cjs
- execute
- id
- Tailwind & Esbuild Build Tooling
- ref_node_assert
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- uploadFile
- cn
- QuestionBankManager
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- teacher-analytics.tsx
- crossword.ts
- Alert Dialog UI Primitive
- attachment-preview.tsx
- WhiteboardCanvas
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
- [fileId]/route.ts
- [id]/route.ts
- Hermes and Remote MCP Agent Setup Guide
- lib/auth.ts
- @tiptap/extension-highlight
- PDF & File Handling Tests
- server.ts
- crossword/index.ts
- Radix Select UI Primitive
- Web App Manifest Metadata
- DomainError
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- quest-text.tsx
- student-detail-tabs.tsx
- ref_node_assert
- recurring-schedule-dialog.tsx
- getStorageSecret
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- admin-actions.ts
- Review Quest: plan and progress
- @radix-ui/react-popover
- sanitize-html
- @tiptap/react
- attendance-chart.tsx
- tw-animate-css@^1.4.0
- zod
- rich-text-editor.tsx
- recent/route.ts
- documents/[id]/page.tsx
- use-chat-outbox.ts
- overview/page.tsx
- B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)
- documents/new/page.tsx
- RecurrenceManager
- @radix-ui/react-dropdown-menu
- @radix-ui/react-switch
- @radix-ui/react-scroll-area
- @radix-ui/react-tabs
- @radix-ui/react-tooltip
- @tiptap/extension-text-align
- @tiptap/extension-underline

## God Nodes (most connected - your core abstractions)
1. `Button` - 170 edges
2. `next` - 120 edges
3. `lucide-react` - 118 edges
4. `withTransaction()` - 85 edges
5. `ActionValidationError` - 83 edges
6. `actionError()` - 83 edges
7. `queryAll()` - 76 edges
8. `PageHeader()` - 75 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 64 edges

## Surprising Connections (you probably didn't know these)
- `Anatomy of Every Per-Question Audit Card` --references--> `formatItemAnswerKey()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/standards.ts
- `Verified Corpus Totals (Static Authored Baseline)` --references--> `Item`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/types.ts
- `A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)` --references--> `estimateSeconds()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/validate.ts
- `Q6. "If my student gets a question wrong, what should I do next?"` --references--> `selectAttemptItems()`  [INFERRED]
  docs/REVIEW-QUEST-AUDIT-GUIDE.md → lib/review/engine.ts
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (130 total, 17 thin omitted)

### Community 0 - "parent-report-table.tsx"
Cohesion: 0.14
Nodes (20): dynamic, ParentReportsPage(), dynamic, ReportRecord, sections, StudentHistory(), dynamic, WhiteboardPage() (+12 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.06
Nodes (60): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+52 more)

### Community 2 - "DialogContent"
Cohesion: 0.12
Nodes (44): ImagePreviewDialog(), CancelClassDialog(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor, TopicSelector() (+36 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.19
Nodes (52): EventCalendarAgendaItem(), EventCalendarAgendaView(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag(), EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT, EventCalendarEvent() (+44 more)

### Community 4 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.11
Nodes (37): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+29 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.07
Nodes (55): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+47 more)

### Community 6 - "whiteboards.ts"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 7 - "A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)"
Cohesion: 0.06
Nodes (36): 10. Research & Pedagogy Traceability: Toolkit Lines → All 12 Game Modes, 11. Teacher's Pedagogical Q&A (Answering Every Classroom Review Question), 12. Direct Navigation Index to All 17 Chapter Dossiers & 36 Section Audits, 1. Executive Summary & Corpus Inventory, 2. Exact Repository File Map (Where Everything Lives), 3. Source Material & Language Fidelity Policy, 4. Why Each Question Format (`ItemKind`) & Game Mode (`GameId`) Was Chosen, 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*) (+28 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.10
Nodes (28): midnightTicker, EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday() (+20 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (50): dynamic, failure(), GET(), NO_STORE, POST(), loadEffectiveCurriculum(), crosswordMarks(), gridLetters() (+42 more)

### Community 11 - "EventCalendarApi"
Cohesion: 0.05
Nodes (38): EventCalendarContentProps, EventCalendarChipContextValue, EventCalendarEventProps, EventCalendarApi, EventCalendarCallbacks, EventCalendarInternals, EventCalendarProps, EventCalendarRenderEventProps (+30 more)

### Community 12 - "documents.ts"
Cohesion: 0.30
Nodes (19): C, dynamic, POST(), access(), admin(), createDocument(), documentActor(), DocumentError (+11 more)

### Community 13 - "generate-review-quest-audit.cjs"
Cohesion: 0.08
Nodes (44): answerText(), block(), BOOKS, cache, CHECK_LABEL, checkLabel(), checkpointSection(), contentFiles() (+36 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (89): A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`), A. Structured Misconception Taxonomy (378 Chapter-Scoped Tags), C. Recommended 10-Point Content & Answer-Key Audit Rubric, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints (+81 more)

### Community 15 - "PageHeader"
Cohesion: 0.09
Nodes (32): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), ClassroomPage(), dynamic, StudentClassroom, Documents() (+24 more)

### Community 16 - "game-player.tsx"
Cohesion: 0.06
Nodes (61): dynamic, StudentReviewQuestPage(), cellKeys(), cellsFromWords(), ClientCrossword, CrosswordBoard(), go(), goWord() (+53 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.12
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, flattenResources(), isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packTimedSegments(), packWeekRowLanes() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.09
Nodes (42): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+34 more)

### Community 19 - "post-class-report-dialog.tsx"
Cohesion: 0.27
Nodes (5): LessonPlanReportChecklist(), PostClassReportDialog(), handleSubmit(), ClassReportLessonPlanPayload, LessonPlanSubchapter

### Community 20 - "withTransaction"
Cohesion: 0.21
Nodes (35): save(), resolve(), approveRescheduleRequest(), cancelClass(), cancelClassQuick(), changed(), createClassQuick(), createRecurrenceQuick() (+27 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.12
Nodes (32): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), ensureMigrated() (+24 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.14
Nodes (17): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+9 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.06
Nodes (40): ALL_VIEWS, BASE_VIEWS, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+32 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.20
Nodes (19): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+11 more)

### Community 25 - "document-library.tsx"
Cohesion: 0.09
Nodes (24): ClassworkPanel(), drop(), move(), MovePostDialog(), MovePostForm(), ordered(), POST_TYPE_CONFIG, SearchEmpty() (+16 more)

### Community 26 - "queryAll"
Cohesion: 0.07
Nodes (37): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), dynamic, NewClassPage(), dynamic, SchedulePage() (+29 more)

### Community 27 - "Button"
Cohesion: 0.13
Nodes (34): GlobalError(), NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), handleSubmit(), AgentConnections() (+26 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.09
Nodes (32): dynamic, GET(), maxDuration, TuitionHub Project Architecture & Policy Guide (CLAUDE.md), run(), save(), 23 Nov 2026 Deep-Module Architecture Refactor, Automatic Monthly Draft Invoices Guide (+24 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.17
Nodes (13): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Excaliflow Personal and Lesson Whiteboards, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html), blank() (+5 more)

### Community 30 - "db.ts"
Cohesion: 0.10
Nodes (8): ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS, initialize(), readSchemaVersion(), rowToObject(), writeQueue, writeSchemaVersion()

### Community 31 - "office-editor/package.json"
Cohesion: 0.08
Nodes (29): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+21 more)

### Community 32 - "english.ts"
Cohesion: 0.23
Nodes (10): english, english, english, english, english, englishText, ItemEnglish, originals (+2 more)

### Community 33 - "ref_node_assert"
Cohesion: 0.07
Nodes (24): assert, file, fs, m, Module, path, sample, test (+16 more)

### Community 34 - "students/page.tsx"
Cohesion: 0.15
Nodes (29): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic (+21 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (25): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), DiagnosticFlowchart(), DiagnosticQuestionnaire() (+17 more)

### Community 36 - "queryOne"
Cohesion: 0.24
Nodes (14): dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, ParentDashboard(), queryOne(), attendanceSummary() (+6 more)

### Community 37 - "actions.ts"
Cohesion: 0.11
Nodes (30): handleSubmit(), markRead(), ClassroomPost, createStudent(), createStudentQuick(), deactivateStudent(), deleteInvoice(), deleteStudent() (+22 more)

### Community 38 - "package.json"
Cohesion: 0.11
Nodes (17): @date-fns/tz@^1.5.0, @modelcontextprotocol/ext-apps@^2.0.4, @radix-ui/react-label@^2.1.17, react-day-picker@^10.0.2, react-dom@^18.3.1, @tiptap/extension-image@^3.34.0, react-dom, name (+9 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.10
Nodes (18): saveDuitNowQR(), saveReportQuick(), checked(), Context, date, empty, fields, file (+10 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, jose@^6.2.17, @libsql/client@^0.18.0, lucide-react@^0.417.0 (+14 more)

### Community 42 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.11
Nodes (16): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Hermes and Remote MCP Agent Setup Guide, Embedded MCP Apps Read Result Panel, Current User Capabilities and Business Test Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard (+8 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "OAuthError"
Cohesion: 0.20
Nodes (16): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+8 more)

### Community 45 - "app/invoices/page.tsx"
Cohesion: 0.22
Nodes (16): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+8 more)

### Community 46 - "audit-regressions.test.cjs"
Cohesion: 0.17
Nodes (11): assert, createHarness(), load(), crypto, fs, Module, os, path (+3 more)

### Community 47 - "execute"
Cohesion: 0.20
Nodes (18): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), deleteStudentNote(), loginAdmin(), loginStudent(), removeDuitNowQR() (+10 more)

### Community 48 - "id"
Cohesion: 0.13
Nodes (39): remove(), errorMessage(), submit(), create(), handleSubmit(), updateAccess(), handleToggle(), ActionValidationError (+31 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.11
Nodes (19): devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0, @types/react@^18.3.3, @types/react-dom@^18.3.0 (+11 more)

### Community 50 - "ref_node_assert"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 51 - "Teacher Guide A4 PDF Generator"
Cohesion: 0.12
Nodes (24): buildChapterHtml(), cache, crosswordHtml(), { curriculumFor }, englishHtml(), { englishItem }, esc(), { execFileSync } (+16 more)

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

### Community 56 - "uploadFile"
Cohesion: 0.22
Nodes (13): SubmissionForm(), selectFile(), upload(), UploadedFile, UploadFailure, uploadFile(), transfer(), isSupportedUpload() (+5 more)

### Community 57 - "cn"
Cohesion: 0.09
Nodes (16): EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EVENT_CALENDAR_COLORS, EventCalendarChipContext, EventCalendarDaysView(), EventCalendarDayView(), EventCalendarWeekView() (+8 more)

### Community 58 - "QuestionBankManager"
Cohesion: 0.24
Nodes (9): blankItemForKind(), KIND_LABELS, QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank() (+1 more)

### Community 59 - "Family Chat Integration Tests"
Cohesion: 0.13
Nodes (13): admin, assert, fixture(), load(), fs, Module, os, parent (+5 more)

### Community 60 - "Business Rules Stress Tests"
Cohesion: 0.13
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 61 - "Review Quest Engine Tests"
Cohesion: 0.17
Nodes (16): assert, correctResponseFor(), crosswordResponse(), fixture(), load(), resolveTs(), fs, Module (+8 more)

### Community 62 - "teacher-analytics.tsx"
Cohesion: 0.11
Nodes (23): AdminReviewOverviewPage(), dynamic, fmtDuration(), AdminStudentReviewDetailPage(), dynamic, EnglishText(), FormInsightsPanel(), ReviewSubnav() (+15 more)

### Community 63 - "crossword.ts"
Cohesion: 0.09
Nodes (38): 6. Misconception Diagnostics, Grading Formulas & Anti-Memorisation Rules, B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`), buildLayout(), clientCrossword(), crosswordFor(), crosswordItemId(), CrosswordLayout, key() (+30 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "attachment-preview.tsx"
Cohesion: 0.51
Nodes (6): AttachmentCard(), open(), imageAttachment(), safeSubmissionHref(), attachmentHref(), driveFileId()

### Community 66 - "WhiteboardCanvas"
Cohesion: 0.35
Nodes (9): WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save(), schedule(), storeDraft() (+1 more)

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
Cohesion: 0.20
Nodes (11): cache, chapterMisconceptions(), files, fs, load(), Module, path, root (+3 more)

### Community 76 - "next"
Cohesion: 0.10
Nodes (21): AdminLoginPage(), StudentLoginPage(), dynamic, BusyContext, useActionBusy(), Connection, JitsiMeeting(), Window (+13 more)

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
Cohesion: 0.12
Nodes (50): ClassDetailPage(), dynamic, DashboardPage(), dynamic, dynamic, NewInvoicePage(), dynamic, StudentDashboardPage() (+42 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 83 - "[fileId]/route.ts"
Cohesion: 0.25
Nodes (8): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read()

### Community 84 - "[id]/route.ts"
Cohesion: 0.40
Nodes (8): dynamic, GET(), POST(), documentBody(), documentFailure(), documentHeaders, documentOrigin(), listDocuments()

### Community 85 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.29
Nodes (4): @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 86 - "lib/auth.ts"
Cohesion: 0.19
Nodes (19): dynamic, LessonWhiteboard(), agentAdminAuthorized(), cookieOptions, createAdminSession(), createStudentSession(), destroyAdminSession(), destroyStudentSession() (+11 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.15
Nodes (10): script, assert, fs, loader(), Module, os, path, root (+2 more)

### Community 89 - "server.ts"
Cohesion: 0.20
Nodes (11): context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog(), operations (+3 more)

### Community 90 - "crossword/index.ts"
Cohesion: 0.28
Nodes (7): terms, terms, terms, terms, terms, crosswordTerms, FormTerms

### Community 91 - "Radix Select UI Primitive"
Cohesion: 0.24
Nodes (9): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, @radix-ui/react-select@^2.4.1 (+1 more)

### Community 92 - "Web App Manifest Metadata"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 93 - "DomainError"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

### Community 94 - "Portal Loading Workspace Skeletons"
Cohesion: 0.46
Nodes (4): Loading(), StudentPortalLoading(), ParentPortalLoading(), WorkspaceSkeleton()

### Community 95 - "family-chat.tsx"
Cohesion: 0.15
Nodes (16): ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat(), attach(), older() (+8 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "quest-text.tsx"
Cohesion: 0.33
Nodes (8): renderSpan(), boldMarkers(), isWordChar(), parseInline(), parseQuestText(), QuestBlock, QuestSpan, questTextPlain()

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "ref_node_assert"
Cohesion: 0.20
Nodes (7): assert, filename, fs, m, Module, test, ts

### Community 100 - "recurring-schedule-dialog.tsx"
Cohesion: 0.14
Nodes (23): FormLevelField(), SelectField(), DAYS, RecurringScheduleDialog(), submit(), RecurringScheduleFields(), StudentOption, DateControl() (+15 more)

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
Cohesion: 0.18
Nodes (25): Authorize(), dynamic, AgentConsentButtons(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection(), audit() (+17 more)

### Community 107 - "Review Quest: plan and progress"
Cohesion: 0.22
Nodes (8): Decisions, How the crossword counts, Next steps, in order, Questions in the bank, Review Quest: plan and progress, Textbook check, What is needed from the teacher, Where we are

### Community 114 - "rich-text-editor.tsx"
Cohesion: 0.22
Nodes (16): Comment, PostComments(), remove(), submit(), editorHtml(), RichTextEditor(), insertImages(), autoLinkHtml() (+8 more)

### Community 115 - "recent/route.ts"
Cohesion: 0.39
Nodes (6): connect(), dynamic, GET(), headers, POST(), storageFile()

### Community 116 - "documents/[id]/page.tsx"
Cohesion: 0.24
Nodes (8): GET(), dynamic, Editor(), dynamic, LessonDocuments(), DocumentTitle(), DocumentActor, readDocument()

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

### Community 119 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 120 - "B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)"
Cohesion: 0.33
Nodes (6): B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`), Form 1 — *Asas Sains Komputer Tingkatan 1* (`lib/review/content/form1/`), Form 2 — *Asas Sains Komputer Tingkatan 2* (`lib/review/content/form2/`), Form 3 — *Asas Sains Komputer Tingkatan 3* (`lib/review/content/form3/`), Form 4 — *Sains Komputer Tingkatan 4* (`lib/review/content/form4/`), Form 5 — *Sains Komputer Tingkatan 5* (`lib/review/content/form5/`)

### Community 121 - "documents/new/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, NewDocument(), DocumentCreation(), create()

### Community 122 - "RecurrenceManager"
Cohesion: 0.67
Nodes (3): dynamic, RecurringSeriesPage(), RecurrenceManager()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `Monochrome Palette and Mobile Responsive Layout Checks`, `In-App Notification Popups and Audio Chime Guide`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 943 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `whiteboards.ts`, `Review Quest Progression Engine`, `PageHeader`, `Question Bank & Teacher Guides`, `post-class-report-dialog.tsx`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `document-library.tsx`, `queryAll`, `Button`, `Invoice Generation & Business Time`, `students/page.tsx`, `workspace.tsx`, `queryOne`, `actions.ts`, `package.json`, `MCP Admin Operation Catalog`, `dependencies`, `app/invoices/page.tsx`, `id`, `QuestionBankManager`, `teacher-analytics.tsx`, `Alert Dialog UI Primitive`, `ref_node_module`, `students/[id]/page.tsx`, `meeting-room.tsx`, `[fileId]/route.ts`, `lib/auth.ts`, `DomainError`, `recurring-schedule-dialog.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `admin-actions.ts`, `recent/route.ts`, `documents/[id]/page.tsx`, `overview/page.tsx`, `documents/new/page.tsx`, `RecurrenceManager`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `Monochrome Palette and Mobile Responsive Layout Checks`, `In-App Notification Popups and Audio Chime Guide` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `parent-report-table.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1402116402116402 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `Calendar Navigation & View Switcher`, `PageHeader`, `Question Bank & Teacher Guides`, `post-class-report-dialog.tsx`, `document-library.tsx`, `queryAll`, `students/page.tsx`, `workspace.tsx`, `queryOne`, `app/invoices/page.tsx`, `uploadFile`, `QuestionBankManager`, `teacher-analytics.tsx`, `Alert Dialog UI Primitive`, `WhiteboardCanvas`, `next`, `students/[id]/page.tsx`, `meeting-room.tsx`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`, `admin-actions.ts`, `rich-text-editor.tsx`, `documents/new/page.tsx`, `RecurrenceManager`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `parent-report-table.tsx`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `Calendar Navigation & View Switcher`, `PageHeader`, `game-player.tsx`, `Question Bank & Teacher Guides`, `post-class-report-dialog.tsx`, `document-library.tsx`, `queryAll`, `Button`, `students/page.tsx`, `workspace.tsx`, `queryOne`, `package.json`, `dependencies`, `app/invoices/page.tsx`, `cn`, `QuestionBankManager`, `teacher-analytics.tsx`, `Alert Dialog UI Primitive`, `attachment-preview.tsx`, `students/[id]/page.tsx`, `Radix Select UI Primitive`, `family-chat.tsx`, `recurring-schedule-dialog.tsx`, `rich-text-editor.tsx`, `documents/[id]/page.tsx`, `overview/page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
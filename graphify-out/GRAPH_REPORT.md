# Graph Report - TuitionManager  (2026-12-16)

## Corpus Check
- 389 files · ~570,770 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2690 nodes · 9189 edges · 122 communities (109 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `a7385a8d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- fmtDateTime
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- [studentId]/post/[postId]/page.tsx
- diagnostics.ts
- actionError
- document-library.tsx
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- diagnostic-scoring.ts
- Collaborative Document Service & API
- students/[id]/page.tsx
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
- students/[id]/page.tsx
- lib/types.ts
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- text
- classroom/post/[postId]/page.tsx
- generate-invoice-dialog.tsx
- workspace.tsx
- classroom/[studentId]/page.tsx
- execute
- package.json
- MCP Admin Operation Catalog
- app/review/page.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- EventCalendarApi
- app/invoices/page.tsx
- scripts
- actions.ts
- family-chat.tsx
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- queryOne
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- games.ts
- Alert Dialog UI Primitive
- whiteboards.test.cjs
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
- next
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- students/[id]/page.tsx
- meeting-room.tsx
- verifyAdminSession
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text-editor.tsx
- PDF & File Handling Tests
- validate-review.cjs
- WhiteboardCanvas
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- uploadFile
- NPM Workspace Lifecycle Scripts
- devDependencies
- student-detail-tabs.tsx
- app/notifications/page.tsx
- post-class-report-dialog.tsx
- getStorageSecret
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- DiagnosticQuestionnaire
- diagnostics/[studentId]/route.ts
- switch.tsx
- word.tsx
- @radix-ui/react-avatar
- attendance-chart.tsx
- jose
- @radix-ui/react-label
- @radix-ui/react-slot
- @tiptap/extension-highlight
- react-day-picker
- use-chat-outbox.ts
- sanitize-html
- @tiptap/extension-link
- zod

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
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `Server-Side Session and Scoped Bearer Authorization Model` --references--> `ownStudentContext()`  [EXTRACTED]
  CLAUDE.md → lib/portal-context.ts
- `Server-Side Session and Scoped Bearer Authorization Model` --references--> `requireParent()`  [EXTRACTED]
  CLAUDE.md → lib/portal-context.ts
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (122 total, 13 thin omitted)

### Community 0 - "fmtDateTime"
Cohesion: 0.14
Nodes (20): dynamic, StudentNoteRow, StudentNotesPage(), dynamic, ParentReportsPage(), dynamic, ReportRecord, sections (+12 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.06
Nodes (57): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+49 more)

### Community 2 - "DialogContent"
Cohesion: 0.15
Nodes (40): CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor (+32 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+53 more)

### Community 4 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.18
Nodes (21): AssignmentDetail(), AssignmentState, assignmentState(), AssignmentStatus(), colors, ClassroomTabs(), ClassworkPanel(), drop() (+13 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.14
Nodes (27): dynamic, GET(), dynamic, POST(), DIAGNOSTIC_VERSION, DiagnosticBank, loadDiagnosticBank(), publicQuestions() (+19 more)

### Community 6 - "actionError"
Cohesion: 0.20
Nodes (13): GlobalError(), create(), confirmDelete(), RescheduleRequestDialog(), handleSubmit(), run(), handleSubmit(), StudentProfileForm() (+5 more)

### Community 7 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.04
Nodes (51): assert, crypto, fixture(), load(), fs, Module, os, path (+43 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.11
Nodes (44): dynamic, failure(), GET(), NO_STORE, POST(), findChapter(), findCheckpoint(), itemIndex() (+36 more)

### Community 11 - "diagnostic-scoring.ts"
Cohesion: 0.15
Nodes (20): ACTION_TEMPLATES, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer(), computeDiagnosticReport(), diagnosticBand() (+12 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "students/[id]/page.tsx"
Cohesion: 0.17
Nodes (24): dynamic, StudentDashboardPage(), dynamic, statusIcon(), StudentSchedulePage(), RescheduleRequestsPage(), ArchiveLink(), diagnosticStatusMeta() (+16 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "lib/auth.ts"
Cohesion: 0.09
Nodes (29): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), Documents(), dynamic, dynamic, groups (+21 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (31): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+23 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.11
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packWeekRowLanes(), rangesIntersect(), segmentOccurrence() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (35): dynamic, failure(), GET(), NO_STORE, POST(), ChapterTeacherGuidePage(), dynamic, renderItemBody() (+27 more)

### Community 19 - "verifyAdminSession"
Cohesion: 0.20
Nodes (11): dynamic, GET(), dynamic, GET(), dynamic, LessonWhiteboard(), getStudentSession(), requireStudent() (+3 more)

### Community 20 - "withTransaction"
Cohesion: 0.17
Nodes (46): save(), save(), resolve(), updateAccess(), handleToggle(), addPostAttachment(), approveRescheduleRequest(), cancelClass() (+38 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.13
Nodes (29): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), open() (+21 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (24): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+16 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.04
Nodes (67): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS (+59 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.17
Nodes (22): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+14 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.14
Nodes (31): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic (+23 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.07
Nodes (37): AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, EditPostButton(), Submitted Work and Gradable Current Submission (+29 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.14
Nodes (23): dynamic, SchedulePage(), dynamic, NewRecurringPage(), DAYS, RecurringScheduleDialog(), submit(), RecurringScheduleFields() (+15 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.11
Nodes (28): dynamic, GET(), maxDuration, TuitionHub Project Architecture & Policy Guide (CLAUDE.md), run(), 23 Nov 2026 Deep-Module Architecture Refactor, Automatic Monthly Draft Invoices Guide, Managed Attachment Transfer (+20 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.32
Nodes (7): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Excaliflow Personal and Lesson Whiteboards, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 30 - "db.ts"
Cohesion: 0.10
Nodes (14): ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS, initialize(), migrate(), queryAll() (+6 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.15
Nodes (17): dependencies, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31, react (+9 more)

### Community 32 - "text"
Cohesion: 0.14
Nodes (29): handleSubmit(), remove(), errorMessage(), submit(), create(), ActionValidationError, activeStudent(), attachFiles() (+21 more)

### Community 33 - "classroom/post/[postId]/page.tsx"
Cohesion: 0.23
Nodes (17): dynamic, POST_TYPE_CONFIG, StudentPostDetailPage(), SubmissionStatus(), AttachmentCard(), imageAttachment(), ImagePreviewDialog(), AttemptWork() (+9 more)

### Community 34 - "generate-invoice-dialog.tsx"
Cohesion: 0.18
Nodes (18): dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), handleSubmit(), DashboardQuickActions(), StudentOption, Field() (+10 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (23): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), DiagnosticReportView(), strandNames (+15 more)

### Community 36 - "classroom/[studentId]/page.tsx"
Cohesion: 0.36
Nodes (6): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), Topic

### Community 37 - "execute"
Cohesion: 0.15
Nodes (24): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), deleteStudentNote(), loginAdmin(), loginStudent(), logoutAdmin() (+16 more)

### Community 38 - "package.json"
Cohesion: 0.10
Nodes (19): @radix-ui/react-dropdown-menu@^2.2.1, @radix-ui/react-popover@^1.3.1, @radix-ui/react-tooltip@^1.4.1, @tiptap/extension-image@^3.34.0, @tiptap/extension-underline@^3.34.0, @tiptap/react@^3.34.0, @tiptap/starter-kit@^3.34.0, name (+11 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): removeDuitNowQR(), saveDuitNowQR(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "app/review/page.tsx"
Cohesion: 0.27
Nodes (8): dynamic, ReviewBankStudioPage(), AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav(), availableForms(), getTeacherReviewOverview()

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, @libsql/client@^0.18.0, lucide-react@^0.417.0 (+16 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "EventCalendarApi"
Cohesion: 0.12
Nodes (4): EventCalendarApi, midnightTicker, CalendarEvent, EventCalendarEventId

### Community 45 - "app/invoices/page.tsx"
Cohesion: 0.23
Nodes (15): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+7 more)

### Community 46 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 47 - "actions.ts"
Cohesion: 0.12
Nodes (35): handleSubmit(), markRead(), submit(), addStudentNote(), ClassroomPost, createRescheduleRequest(), createStudent(), createStudentQuick() (+27 more)

### Community 48 - "family-chat.tsx"
Cohesion: 0.13
Nodes (18): ChatPage(), dynamic, ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+10 more)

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

### Community 56 - "queryOne"
Cohesion: 0.25
Nodes (14): dynamic, ParentAttendancePage(), ParentShareLayout(), dynamic, ParentDashboard(), queryOne(), attendanceSummary(), normalizedAttendance() (+6 more)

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
Cohesion: 0.13
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 61 - "Review Quest Engine Tests"
Cohesion: 0.16
Nodes (11): assert, fixture(), load(), resolveTs(), fs, Module, os, path (+3 more)

### Community 62 - "Teacher Learner Intelligence Analytics"
Cohesion: 0.24
Nodes (11): AdminStudentReviewDetailPage(), dynamic, fmtDate(), fmtDuration(), ItemFilter, TeacherStudentAnalytics(), handleSaveStudentForm(), handleSwitchViewingForm() (+3 more)

### Community 63 - "games.ts"
Cohesion: 0.24
Nodes (11): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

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

### Community 75 - "ref_node_fs"
Cohesion: 0.08
Nodes (20): dynamic, GET(), script, assert, file, fs, m, Module (+12 more)

### Community 76 - "next"
Cohesion: 0.10
Nodes (29): AdminLoginPage(), StudentLoginPage(), RecurringSeriesPage(), BusyContext, useActionBusy(), AgentConnections(), Connection, GradeSubmissionForm() (+21 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.05
Nodes (76): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+68 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.15
Nodes (33): ClassDetailPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, dynamic (+25 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 83 - "verifyAdminSession"
Cohesion: 0.32
Nodes (10): connect(), dynamic, GET(), headers, POST(), verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv() (+2 more)

### Community 84 - "src/sheet.tsx"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 85 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.18
Nodes (12): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Isolated Local SQLite and Turso Development Workflow (+4 more)

### Community 87 - "rich-text-editor.tsx"
Cohesion: 0.31
Nodes (10): Comment, editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText() (+2 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "validate-review.cjs"
Cohesion: 0.20
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

### Community 90 - "WhiteboardCanvas"
Cohesion: 0.35
Nodes (9): WhiteboardCanvas(), clearDraft(), initialize(), load(), message(), save(), schedule(), storeDraft() (+1 more)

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

### Community 95 - "uploadFile"
Cohesion: 0.22
Nodes (14): SubmissionForm(), selectFile(), upload(), RichTextEditor(), insertImages(), UploadedFile, UploadFailure, uploadFile() (+6 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "app/notifications/page.tsx"
Cohesion: 0.36
Nodes (8): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), NotificationReadAction(), NotificationReadLink(), getNotificationSummary()

### Community 100 - "post-class-report-dialog.tsx"
Cohesion: 0.31
Nodes (4): LessonPlanReportChecklist(), PostClassReportDialog(), handleSubmit(), ClassReportLessonPlanPayload

### Community 101 - "getStorageSecret"
Cohesion: 0.12
Nodes (18): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+10 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 106 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

### Community 107 - "diagnostics/[studentId]/route.ts"
Cohesion: 0.60
Nodes (4): dynamic, failure(), GET(), POST()

### Community 108 - "switch.tsx"
Cohesion: 0.50
Nodes (3): Switch, @radix-ui/react-switch@^1.4.1, @radix-ui/react-switch

### Community 109 - "word.tsx"
Cohesion: 0.33
Nodes (6): @casualoffice/docs@1.4.2, jszip@3.10.2, blank(), Editor(), @casualoffice/docs, jszip

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

## Ambiguous Edges - Review These
- `UI Overhaul Manual Regression Test Cases` → `Attendance States and Lesson-Month Billing Rules`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 896 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `actionError`, `document-library.tsx`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `students/[id]/page.tsx`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `verifyAdminSession`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `text`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom/[studentId]/page.tsx`, `package.json`, `MCP Admin Operation Catalog`, `app/review/page.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `app/invoices/page.tsx`, `actions.ts`, `queryOne`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `whiteboards.test.cjs`, `command-palette.tsx`, `mcp/auth.ts`, `students/[id]/page.tsx`, `meeting-room.tsx`, `verifyAdminSession`, `uploadFile`, `post-class-report-dialog.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `diagnostics/[studentId]/route.ts`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `fmtDateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `actionError`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `students/[id]/page.tsx`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom/[studentId]/page.tsx`, `Lesson Whiteboard Storage Service`, `app/invoices/page.tsx`, `family-chat.tsx`, `queryOne`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `mcp/auth.ts`, `students/[id]/page.tsx`, `meeting-room.tsx`, `rich-text-editor.tsx`, `WhiteboardCanvas`, `uploadFile`, `app/notifications/page.tsx`, `post-class-report-dialog.tsx`, `DiagnosticQuestionnaire`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05965324713488099 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `[studentId]/post/[postId]/page.tsx`, `actionError`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `students/[id]/page.tsx`, `lib/auth.ts`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Calendar Drag-and-Drop Gestures`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom/[studentId]/page.tsx`, `package.json`, `app/review/page.tsx`, `dependencies`, `family-chat.tsx`, `queryOne`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `students/[id]/page.tsx`, `rich-text-editor.tsx`, `Radix Select UI Primitive`, `uploadFile`, `app/notifications/page.tsx`, `post-class-report-dialog.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `UI Overhaul Manual Regression Test Cases` and `Attendance States and Lesson-Month Billing Rules`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
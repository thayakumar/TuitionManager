# Graph Report - TuitionManager  (2026-12-15)

## Corpus Check
- 389 files · ~571,340 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2690 nodes · 9192 edges · 105 communities (101 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `db5602db`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- fmtDateTime
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- classroom-tabs.tsx
- diagnostics.ts
- Button
- document-library.tsx
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- actionError
- Collaborative Document Service & API
- queryOne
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
- word.tsx
- db.ts
- office-editor/package.json
- diagnostic-scoring.ts
- Invoices & Financial History Pages
- PostClassReportDialog
- workspace.tsx
- whiteboards.test.cjs
- actions.ts
- upload/route.ts
- MCP Admin Operation Catalog
- app/review/page.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- diagnostics/[studentId]/route.ts
- getStudentSession
- scripts
- id
- family-chat.tsx
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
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
- next
- Admin Dashboard Metrics Tests
- mcp/auth.ts
- Student Profile Authorization Tests
- Signed Upload v2 Transfer Tests
- queryAll
- meeting-room.tsx
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text.ts
- PDF & File Handling Tests
- validate-review.cjs
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- uploadFile
- NPM Workspace Lifecycle Scripts
- devDependencies
- students/[id]/page.tsx
- DiagnosticQuestionnaire
- getStorageSecret
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- documents/new/page.tsx
- attendance-chart.tsx
- use-chat-outbox.ts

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
- `create()` --indirect_call--> `classId()`  [INFERRED]
  components/document-creation.tsx → lib/whiteboards.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (105 total, 4 thin omitted)

### Community 0 - "fmtDateTime"
Cohesion: 0.12
Nodes (22): dynamic, LessonWhiteboard(), dynamic, StudentNoteRow, StudentNotesPage(), dynamic, ParentReportsPage(), dynamic (+14 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.05
Nodes (65): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+57 more)

### Community 2 - "DialogContent"
Cohesion: 0.15
Nodes (41): CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor (+33 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.16
Nodes (56): EventCalendarAgendaItem(), EventCalendarAgendaView(), DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), EventCalendarContentProps, useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+48 more)

### Community 4 - "classroom-tabs.tsx"
Cohesion: 0.09
Nodes (53): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, dynamic (+45 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.14
Nodes (27): dynamic, GET(), dynamic, POST(), DIAGNOSTIC_VERSION, DiagnosticBank, loadDiagnosticBank(), publicQuestions() (+19 more)

### Community 6 - "Button"
Cohesion: 0.16
Nodes (22): NewClassPage(), dynamic, NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), handleSubmit() (+14 more)

### Community 7 - "document-library.tsx"
Cohesion: 0.14
Nodes (12): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+4 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.04
Nodes (51): assert, crypto, fixture(), load(), fs, Module, os, path (+43 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): midnightTicker, EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (46): dynamic, failure(), GET(), NO_STORE, POST(), availableForms(), findChapter(), findCheckpoint() (+38 more)

### Community 11 - "actionError"
Cohesion: 0.31
Nodes (9): GlobalError(), handleSubmit(), RescheduleRequestDialog(), handleSubmit(), StudentProfileForm(), choose(), submit(), actionError() (+1 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "queryOne"
Cohesion: 0.21
Nodes (15): dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, ParentShareLayout(), dynamic, ParentDashboard() (+7 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "lib/auth.ts"
Cohesion: 0.07
Nodes (44): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), dynamic, StudentClassroom, Documents(), dynamic (+36 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (30): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+22 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.10
Nodes (24): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, eventsOverlap(), getViewDateRange(), isBarOccurrence(), lastDayOfZonedMonth() (+16 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (37): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+29 more)

### Community 19 - "verifyAdminSession"
Cohesion: 0.26
Nodes (12): connect(), dynamic, GET(), headers, POST(), open(), driveFileId(), verifyAdminSession() (+4 more)

### Community 20 - "withTransaction"
Cohesion: 0.17
Nodes (48): handleSubmit(), save(), resolve(), ActionValidationError, addPostAttachment(), approveRescheduleRequest(), cancelClass(), cancelClassQuick() (+40 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.16
Nodes (24): dynamic, dynamic, fail(), GET(), POST(), getClient(), sendFamilyChat(), ChatAttachment (+16 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.14
Nodes (17): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+9 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.04
Nodes (67): ALL_VIEWS, BASE_VIEWS, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET, EMPTY_RESOURCES (+59 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.15
Nodes (23): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+15 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.14
Nodes (32): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic (+24 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.07
Nodes (25): dynamic, Submitted Work and Gradable Current Submission, AppNotification, Attendance, ClassNote, ClassStatus, ClassWithStudent, Holiday (+17 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.21
Nodes (17): DAYS, RecurringScheduleFields(), StudentOption, DateControl(), moveMonth(), DateField(), dateLabel(), DateTimeField() (+9 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.10
Nodes (31): dynamic, GET(), maxDuration, TuitionHub Project Architecture & Policy Guide (CLAUDE.md), run(), save(), 23 Nov 2026 Deep-Module Architecture Refactor, Automatic Monthly Draft Invoices Guide (+23 more)

### Community 29 - "word.tsx"
Cohesion: 0.47
Nodes (5): Isolated CasualOffice Docs Full-Page Editor, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), blank(), Editor()

### Community 30 - "db.ts"
Cohesion: 0.07
Nodes (25): dynamic, GET(), dynamic, GET(), dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage() (+17 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.13
Nodes (21): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+13 more)

### Community 32 - "diagnostic-scoring.ts"
Cohesion: 0.15
Nodes (20): ACTION_TEMPLATES, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer(), computeDiagnosticReport(), diagnosticBand() (+12 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.23
Nodes (15): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+7 more)

### Community 34 - "PostClassReportDialog"
Cohesion: 0.25
Nodes (9): AdminLoginPage(), StudentLoginPage(), SelectField(), PostClassReportDialog(), handleSubmit(), SignInShell(), Label, labelVariants (+1 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (23): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), DiagnosticReportView(), strandNames (+15 more)

### Community 36 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 37 - "actions.ts"
Cohesion: 0.09
Nodes (45): handleSubmit(), handleSubmit(), markRead(), changeAdminPasswordAction(), ClassroomPost, createStudent(), createStudentQuick(), deleteInvoice() (+37 more)

### Community 38 - "upload/route.ts"
Cohesion: 0.52
Nodes (5): matchesType(), POST(), currentUploadActor(), uploadOrigin(), storageFile()

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (20): deactivateStudent(), deleteStudent(), saveReportQuick(), saveTeacherNotes(), checked(), Context, date, empty (+12 more)

### Community 40 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 41 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, jose@^6.2.17, lucide-react@^0.417.0 (+30 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.21
Nodes (18): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), Actor (+10 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "diagnostics/[studentId]/route.ts"
Cohesion: 0.60
Nodes (4): dynamic, failure(), GET(), POST()

### Community 45 - "getStudentSession"
Cohesion: 0.39
Nodes (7): dynamic, GET(), getStudentSession(), requireStudent(), ChatActor, chatActor(), notificationFeed()

### Community 46 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 47 - "id"
Cohesion: 0.13
Nodes (35): remove(), errorMessage(), submit(), create(), handleSubmit(), submit(), updateAccess(), activeStudent() (+27 more)

### Community 48 - "family-chat.tsx"
Cohesion: 0.13
Nodes (17): ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat(), attach(), older() (+9 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.09
Nodes (28): @libsql/client@^0.18.0, @radix-ui/react-slot@^1.5.0, devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@^20.14.0 (+20 more)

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

### Community 57 - "cn"
Cohesion: 0.09
Nodes (23): EventCalendarAgendaViewProps, EVENT_CALENDAR_COLORS, EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT, EventCalendarChipContext, EventCalendarEventProps, EventCalendarViewContext, EventCalendarWeekRow (+15 more)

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

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.10
Nodes (31): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+23 more)

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.23
Nodes (11): GameInfo, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, PASS_PERCENT, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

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
Nodes (23): dynamic, BusyContext, useActionBusy(), AgentConnections(), Connection, GradeSubmissionForm(), ConfirmAction(), confirm() (+15 more)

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

### Community 81 - "queryAll"
Cohesion: 0.14
Nodes (38): ClassDetailPage(), dynamic, ClassroomPage(), DashboardPage(), dynamic, dynamic, NewInvoicePage(), dynamic (+30 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.11
Nodes (14): dynamic, MeetingPage(), JitsiMeeting(), Window, MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue (+6 more)

### Community 84 - "src/sheet.tsx"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 85 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.15
Nodes (15): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow (+7 more)

### Community 87 - "rich-text.ts"
Cohesion: 0.11
Nodes (25): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+17 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 90 - "validate-review.cjs"
Cohesion: 0.20
Nodes (10): cache, files, fs, load(), Module, path, root, seen (+2 more)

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
Cohesion: 0.19
Nodes (16): SubmissionForm(), selectFile(), upload(), RichTextEditor(), insertImages(), UploadedFile, UploadFailure, uploadFile() (+8 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "students/[id]/page.tsx"
Cohesion: 0.11
Nodes (27): ArchiveLink(), diagnosticStatusMeta(), dynamic, formatRecurringSlot(), statusVariant(), StudentDetailPage(), WEEKDAYS, FormBusy() (+19 more)

### Community 100 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

### Community 101 - "getStorageSecret"
Cohesion: 0.22
Nodes (10): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), requireAdmin() (+2 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 107 - "documents/new/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, NewDocument(), DocumentCreation(), create()

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 896 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `classroom-tabs.tsx`, `diagnostics.ts`, `Button`, `document-library.tsx`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `queryOne`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `verifyAdminSession`, `withTransaction`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `db.ts`, `Invoices & Financial History Pages`, `PostClassReportDialog`, `workspace.tsx`, `whiteboards.test.cjs`, `actions.ts`, `upload/route.ts`, `MCP Admin Operation Catalog`, `app/review/page.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `diagnostics/[studentId]/route.ts`, `family-chat.tsx`, `Tailwind & Esbuild Build Tooling`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `mcp/auth.ts`, `queryAll`, `meeting-room.tsx`, `uploadFile`, `students/[id]/page.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `documents/new/page.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `fmtDateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `classroom-tabs.tsx`, `Button`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `queryOne`, `lib/auth.ts`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `students/[id]/page.tsx`, `recurring-schedule-dialog.tsx`, `db.ts`, `PostClassReportDialog`, `workspace.tsx`, `app/review/page.tsx`, `dependencies`, `family-chat.tsx`, `Tailwind & Esbuild Build Tooling`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `queryAll`, `meeting-room.tsx`, `rich-text.ts`, `Radix Select UI Primitive`, `uploadFile`, `students/[id]/page.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05225885225885226 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `classroom-tabs.tsx`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `actionError`, `queryOne`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `db.ts`, `Invoices & Financial History Pages`, `PostClassReportDialog`, `workspace.tsx`, `family-chat.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `next`, `mcp/auth.ts`, `queryAll`, `meeting-room.tsx`, `uploadFile`, `students/[id]/page.tsx`, `DiagnosticQuestionnaire`, `documents/new/page.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
# Graph Report - TuitionManager  (2026-12-16)

## Corpus Check
- 389 files · ~571,388 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2692 nodes · 9193 edges · 123 communities (109 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `c5317bc8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- fmtDateTime
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- [studentId]/post/[postId]/page.tsx
- diagnostics.ts
- Button
- document-library.tsx
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- app/api/mcp/route.ts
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
- Documents and Spreadsheets Subsystem Guide
- db.ts
- office-editor/package.json
- text
- classroom/post/[postId]/page.tsx
- generate-invoice-dialog.tsx
- workspace.tsx
- classroom-tabs.tsx
- execute
- package.json
- MCP Admin Operation Catalog
- app/review/page.tsx
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- http.ts
- server.ts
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
- admin-actions.ts
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- Hermes and Remote MCP Agent Setup Guide
- Alert Dialog UI Primitive
- audit-regressions.test.cjs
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
- [fileId]/route.ts
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text-editor.tsx
- PDF & File Handling Tests
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- WhiteboardCanvas
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- uploadFile
- NPM Workspace Lifecycle Scripts
- devDependencies
- student-detail-tabs.tsx
- ref_node_test
- post-class-report-dialog.tsx
- getStorageSecret
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- lesson-plans.ts
- submitted-work.ts
- ensureMigrated
- word.tsx
- class-variance-authority
- attendance-chart.tsx
- jose
- @libsql/client
- @radix-ui/react-dropdown-menu
- @radix-ui/react-tabs
- react-day-picker
- use-chat-outbox.ts
- sanitize-html
- @tiptap/extension-image
- @tiptap/extension-underline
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
- `Revocable Guardian Parent Link` --conceptually_related_to--> `requireParent()`  [INFERRED]
  GLOSSARY.md → lib/portal-context.ts
- `Request-ID Deduplicated Agent Mutations` --rationale_for--> `runMutation()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/auth.ts
- `Compact Three-Tool MCP Discovery Surface (catalog/read/action)` --conceptually_related_to--> `createMcpServer()`  [INFERRED]
  docs/MCP-SETUP.md → lib/mcp/server.ts
- `Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine` --conceptually_related_to--> `GridcraftEditor()`  [INFERRED]
  docs/DOCUMENTS.md → office-editor/src/sheet.tsx
- `Server-Side Session and Scoped Bearer Authorization Model` --references--> `requireParent()`  [EXTRACTED]
  CLAUDE.md → lib/portal-context.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (123 total, 14 thin omitted)

### Community 0 - "fmtDateTime"
Cohesion: 0.12
Nodes (25): dynamic, iconForType(), NotificationsPage(), dynamic, StudentNotificationsPage(), dynamic, ParentReportsPage(), dynamic (+17 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.06
Nodes (55): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, dynamic, StudentPortalLayout() (+47 more)

### Community 2 - "DialogContent"
Cohesion: 0.20
Nodes (32): AddStudentDialog(), ImagePreviewDialog(), CancelClassDialog(), MovePostDialog(), DeletePostButton(), CreateTopicButton(), CopyLinkButton(), EditStudentDialog() (+24 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.14
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), wasRecentChipPress(), wasRecentDrag(), EVENT_CALENDAR_GHOST (+53 more)

### Community 4 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.16
Nodes (23): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, SubmissionStatus() (+15 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.07
Nodes (56): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+48 more)

### Community 6 - "Button"
Cohesion: 0.12
Nodes (21): GlobalError(), dynamic, NewRecurringPage(), dynamic, EditStudentPage(), NewStudentPage(), ConfirmAction(), confirm() (+13 more)

### Community 7 - "document-library.tsx"
Cohesion: 0.21
Nodes (7): TopicActions(), DocumentLibrary(), actions(), openDialog(), Student, DropdownMenuContent, DropdownMenuItem

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.04
Nodes (51): assert, crypto, fixture(), load(), fs, Module, os, path (+43 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.09
Nodes (31): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+23 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.11
Nodes (45): dynamic, failure(), GET(), NO_STORE, POST(), loadEffectiveCurriculum(), availableForms(), curriculumFor() (+37 more)

### Community 11 - "app/api/mcp/route.ts"
Cohesion: 0.13
Nodes (19): GET(), DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage(), dynamic (+11 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "queryOne"
Cohesion: 0.14
Nodes (30): dynamic, StudentDiagnosticPage(), dynamic, StudentDashboardPage(), dynamic, statusIcon(), StudentSchedulePage(), dynamic (+22 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "lib/auth.ts"
Cohesion: 0.07
Nodes (37): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), DiagnosticsPage(), dynamic, Documents(), dynamic (+29 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (32): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+24 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.09
Nodes (29): createEventCalendarStore(), EventCalendarStore, buildEventIndex(), DEFAULT_WEEKEND_DAYS, defaultEventOrder(), eventsOverlap(), flattenResources(), getViewDateRange() (+21 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.08
Nodes (47): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+39 more)

### Community 19 - "verifyAdminSession"
Cohesion: 0.17
Nodes (16): dynamic, GET(), dynamic, GET(), dynamic, LessonWhiteboard(), getStudentSession(), requireStudent() (+8 more)

### Community 20 - "withTransaction"
Cohesion: 0.18
Nodes (43): handleSubmit(), create(), save(), save(), resolve(), handleToggle(), ActionValidationError, addPostAttachment() (+35 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.15
Nodes (26): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), sendFamilyChat() (+18 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (26): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+18 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.04
Nodes (65): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+57 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.18
Nodes (21): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+13 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.11
Nodes (43): dynamic, Filters, FinancialHistoryPage(), ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, InvoicesPage() (+35 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.08
Nodes (26): dynamic, dynamic, SchedulePage(), WhatsAppShare(), fmtISODate(), Attendance, ClassNote, ClassStatus (+18 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.14
Nodes (25): Field(), DAYS, RecurringScheduleFields(), StudentOption, ClassData, ScheduleCalendarWrapper(), run(), slot() (+17 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.15
Nodes (22): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), generateMonthlyDraftsAction(), generateRecurrence() (+14 more)

### Community 29 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.47
Nodes (6): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 30 - "db.ts"
Cohesion: 0.09
Nodes (13): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS (+5 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.14
Nodes (19): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31 (+11 more)

### Community 32 - "text"
Cohesion: 0.18
Nodes (21): submit(), attachFiles(), changed(), createPostAction(), createRecurrenceQuick(), duration(), moveClassQuick(), overlap() (+13 more)

### Community 33 - "classroom/post/[postId]/page.tsx"
Cohesion: 0.25
Nodes (15): dynamic, POST_TYPE_CONFIG, StudentPostDetailPage(), AttachmentCard(), imageAttachment(), AttemptWork(), safeSubmissionHref(), SubmissionHistory() (+7 more)

### Community 34 - "generate-invoice-dialog.tsx"
Cohesion: 0.20
Nodes (13): AdminLoginPage(), StudentLoginPage(), DashboardQuickActions(), DashboardScheduleEmpty(), StudentOption, GenerateInvoiceDialog(), generate(), monthRange() (+5 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.13
Nodes (19): DiagnosticPage(), dynamic, DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit() (+11 more)

### Community 36 - "classroom-tabs.tsx"
Cohesion: 0.16
Nodes (19): ClassworkPanel(), drop(), move(), MovePostForm(), ordered(), POST_TYPE_CONFIG, SearchEmpty(), SubmissionInfo (+11 more)

### Community 37 - "execute"
Cohesion: 0.16
Nodes (23): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), logoutAdmin(), logoutStudent() (+15 more)

### Community 38 - "package.json"
Cohesion: 0.10
Nodes (19): @radix-ui/react-popover@^1.3.1, @radix-ui/react-scroll-area@^1.4.0, @radix-ui/react-slot@^1.5.0, @radix-ui/react-switch@^1.4.1, @tiptap/extension-link@^3.34.0, @tiptap/react@^3.34.0, zod@^4.6.7, name (+11 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (20): updateAccess(), deleteStudentNote(), removeDuitNowQR(), revokeShareToken(), checked(), Context, date, empty (+12 more)

### Community 40 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, lucide-react@^0.417.0, next@15.5.29, @radix-ui/react-avatar@^1.3.1 (+16 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "http.ts"
Cohesion: 0.24
Nodes (13): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+5 more)

### Community 45 - "server.ts"
Cohesion: 0.19
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 46 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 47 - "actions.ts"
Cohesion: 0.10
Nodes (43): handleSubmit(), markRead(), submit(), activeStudent(), addStudentNote(), ClassroomPost, createStudent(), createStudentQuick() (+35 more)

### Community 48 - "family-chat.tsx"
Cohesion: 0.15
Nodes (16): ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat(), attach(), older() (+8 more)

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

### Community 56 - "admin-actions.ts"
Cohesion: 0.25
Nodes (12): Authorize(), dynamic, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey(), decideAgentConsent(), revokeAgentConnection() (+4 more)

### Community 57 - "cn"
Cohesion: 0.16
Nodes (8): IconStack(), IconStackLayer(), IconStackProps, Progress(), ProgressIndicator(), ProgressTrack(), @base-ui/react, cn

### Community 58 - "question-bank-manager.tsx"
Cohesion: 0.33
Nodes (7): blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft(), openNewQuestion(), refreshBank()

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

### Community 63 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.15
Nodes (8): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, Isolated Local SQLite and Turso Development Workflow, TuitionHub Setup and Workflow Overview (README.md), @modelcontextprotocol/sdk, local, remote

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.09
Nodes (32): barFillClasses(), DeltaPill(), ExamFormState, gradeBadgeClasses(), StudentExamTrackerCard(), handleConfirmDelete(), handleSave(), AlertDialog() (+24 more)

### Community 65 - "audit-regressions.test.cjs"
Cohesion: 0.17
Nodes (11): assert, createHarness(), load(), crypto, fs, Module, os, path (+3 more)

### Community 66 - "command-palette.tsx"
Cohesion: 0.31
Nodes (6): CommandItem, CommandPalette(), handleKeyDown(), selectItem(), itemsForRole(), labels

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

### Community 75 - "ref_node_fs"
Cohesion: 0.08
Nodes (20): dynamic, script, cache, files, fs, load(), Module, path (+12 more)

### Community 76 - "next"
Cohesion: 0.10
Nodes (22): BusyContext, useActionBusy(), handleSubmit(), AgentConnections(), Connection, GradeSubmissionForm(), create(), JitsiMeeting() (+14 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.24
Nodes (18): DomainError, audit(), authorization(), Client, client(), createApiKey(), digest(), exchangeToken() (+10 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "students/[id]/page.tsx"
Cohesion: 0.15
Nodes (35): ClassDetailPage(), ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, dynamic, NewInvoicePage() (+27 more)

### Community 82 - "meeting-room.tsx"
Cohesion: 0.13
Nodes (12): dynamic, MeetingPage(), MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue, isAdminRequest(), generateJaasJwt() (+4 more)

### Community 83 - "[fileId]/route.ts"
Cohesion: 0.22
Nodes (10): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+2 more)

### Community 84 - "src/sheet.tsx"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 85 - "admin.ts"
Cohesion: 0.33
Nodes (4): Embedded MCP Apps Read Result Panel, app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.17
Nodes (11): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Excaliflow Personal and Lesson Whiteboards (+3 more)

### Community 87 - "rich-text-editor.tsx"
Cohesion: 0.38
Nodes (9): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+1 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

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
Cohesion: 0.18
Nodes (16): SubmissionForm(), selectFile(), PendingAttachment, PostAttachmentsInput(), upload(), RichTextEditor(), insertImages(), UploadedFile (+8 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "student-detail-tabs.tsx"
Cohesion: 0.31
Nodes (8): isStudentTabId(), STUDENT_TAB_IDS, StudentDetailTabs(), handleKeyDown(), handlePanelClick(), selectTab(), StudentTabId, TAB_LABELS

### Community 99 - "ref_node_test"
Cohesion: 0.18
Nodes (9): assert, file, fs, m, Module, path, sample, test (+1 more)

### Community 100 - "post-class-report-dialog.tsx"
Cohesion: 0.29
Nodes (5): SelectField(), LessonPlanReportChecklist(), PostClassReportDialog(), handleSubmit(), ClassReportLessonPlanPayload

### Community 101 - "getStorageSecret"
Cohesion: 0.15
Nodes (16): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), connect() (+8 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.11
Nodes (13): api(), App(), clientId, assert, createFixture(), load(), fs, Module (+5 more)

### Community 106 - "lesson-plans.ts"
Cohesion: 0.28
Nodes (8): DashboardStudentLessonPlan, FormLessonPlan, getClassReportLessonPlan(), getFormLessonPlan(), getStudentFullLessonPlan(), LessonPlanChapterGroup, LessonPlanSubchapter, StudentLessonPlanDetail

### Community 107 - "submitted-work.ts"
Cohesion: 0.29
Nodes (6): loadPostWork(), PostWork, WorkRow, CurrentSubmission, PostAttachment, SubmissionAttempt

### Community 108 - "ensureMigrated"
Cohesion: 0.32
Nodes (7): ensureMigrated(), getClient(), initialize(), migrate(), readSchemaVersion(), SCHEMA_VERSION, withChatRead()

### Community 109 - "word.tsx"
Cohesion: 0.50
Nodes (4): jszip@3.10.2, blank(), Editor(), jszip

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 897 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `Button`, `document-library.tsx`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `queryOne`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `verifyAdminSession`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoice Generation & Business Time`, `db.ts`, `text`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom-tabs.tsx`, `package.json`, `MCP Admin Operation Catalog`, `app/review/page.tsx`, `dependencies`, `Lesson Whiteboard Storage Service`, `actions.ts`, `admin-actions.ts`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `ref_node_module`, `students/[id]/page.tsx`, `meeting-room.tsx`, `[fileId]/route.ts`, `uploadFile`, `post-class-report-dialog.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `fmtDateTime` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `[studentId]/post/[postId]/page.tsx`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `queryOne`, `lib/auth.ts`, `Question Bank & Teacher Guides`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `db.ts`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom-tabs.tsx`, `Lesson Whiteboard Storage Service`, `family-chat.tsx`, `admin-actions.ts`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `next`, `students/[id]/page.tsx`, `meeting-room.tsx`, `WhiteboardCanvas`, `uploadFile`, `post-class-report-dialog.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Nav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06296656929568321 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `fmtDateTime`, `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `[studentId]/post/[postId]/page.tsx`, `diagnostics.ts`, `document-library.tsx`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `queryOne`, `lib/auth.ts`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `Calendar Drag-and-Drop Gestures`, `students/[id]/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `db.ts`, `classroom/post/[postId]/page.tsx`, `generate-invoice-dialog.tsx`, `workspace.tsx`, `classroom-tabs.tsx`, `package.json`, `app/review/page.tsx`, `dependencies`, `family-chat.tsx`, `cn`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `command-palette.tsx`, `next`, `students/[id]/page.tsx`, `rich-text-editor.tsx`, `Radix Select UI Primitive`, `uploadFile`, `post-class-report-dialog.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
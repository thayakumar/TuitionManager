# Graph Report - TuitionManager  (2026-12-15)

## Corpus Check
- 387 files · ~566,529 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2676 nodes · 9134 edges · 120 communities (112 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `87486101`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Nav.tsx
- Button
- Calendar Grid & Month Views
- RichText
- diagnostics.ts
- classroom-tabs.tsx
- FamilyChat
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- id
- Collaborative Document Service & API
- student-exams.ts
- KSSM Tingkatan 1 Curriculum Bank
- PageHeader
- 3D Review Quest Game UI
- event-calendar-lib.tsx
- Question Bank & Teacher Guides
- [studentId]/post/[postId]/page.tsx
- withTransaction
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- event-calendar-types.tsx
- Attachment Transfer & Upload Authority
- students/[id]/page.tsx
- lib/types.ts
- next
- Invoice Generation & Business Time
- main.tsx
- db.ts
- office-editor/package.json
- diagnostic-scoring.ts
- Invoices & Financial History Pages
- notification-provider.tsx
- workspace.tsx
- MeetingRoom
- password.ts
- classroom/post/[postId]/page.tsx
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- app/layout.tsx
- lib/auth.ts
- Hermes and Remote MCP Agent Setup Guide
- ActionValidationError
- family-chat.tsx
- Tailwind & Esbuild Build Tooling
- Database Write Serialization Tests
- Teacher Guide A4 PDF Generator
- Concurrent State Stress Tests
- Root TypeScript Compiler Config
- lesson-plans.test.cjs
- Student Diagnostics Test Suite
- actions.ts
- cn
- question-bank-manager.tsx
- Family Chat Integration Tests
- Business Rules Stress Tests
- Review Quest Engine Tests
- Teacher Learner Intelligence Analytics
- security.test.cjs
- Alert Dialog UI Primitive
- Review Game Modes & Timing
- workspace-header.tsx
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
- queryAll
- [classId]/page.tsx
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text.ts
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- validate-review.cjs
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- uploadFile
- NPM Workspace Lifecycle Scripts
- devDependencies
- lesson-plans.ts
- overview/page.tsx
- DiagnosticQuestionnaire
- verifyAdminSession
- Next.js Route Redirect Middleware
- student-exams.test.cjs
- Next.js Framework Configuration
- NoteSaveQueue
- documents/new/page.tsx
- createTopic
- app/api/mcp/route.ts
- package.json
- attendance-chart.tsx
- server.ts
- http.ts
- admin-actions.ts
- sanitize-html
- @tiptap/extension-link
- use-chat-outbox.ts
- @tiptap/extension-text-align

## God Nodes (most connected - your core abstractions)
1. `Button` - 168 edges
2. `next` - 119 edges
3. `lucide-react` - 113 edges
4. `withTransaction()` - 85 edges
5. `ActionValidationError` - 83 edges
6. `actionError()` - 83 edges
7. `queryAll()` - 76 edges
8. `PageHeader()` - 75 edges
9. `requireAdminPage()` - 71 edges
10. `DialogContent()` - 62 edges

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

## Communities (120 total, 8 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.06
Nodes (40): ALL_VIEWS, BASE_VIEWS, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS, EMPTY_BUCKET (+32 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.18
Nodes (23): ParentShareLayout(), BrandHomeLink(), useUnreadFamilyChats(), AdminNavigation(), contents(), Nav(), navGroups, NotificationBell() (+15 more)

### Community 2 - "Button"
Cohesion: 0.10
Nodes (67): GlobalError(), BusyContext, useActionBusy(), AddStudentDialog(), handleSubmit(), CancelClassDialog(), ClassroomActions(), DeletePostButton() (+59 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (59): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+51 more)

### Community 4 - "RichText"
Cohesion: 0.26
Nodes (13): AttachmentCard(), imageAttachment(), ImagePreviewDialog(), AttemptWork(), safeSubmissionHref(), SubmissionHistory(), Comment, PostComments() (+5 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.14
Nodes (29): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+21 more)

### Community 6 - "classroom-tabs.tsx"
Cohesion: 0.16
Nodes (19): dynamic, StudentClassroomPage(), dynamic, StudentClassroomPage(), ClassroomBanner(), ClassroomTabs(), ClassworkPanel(), drop() (+11 more)

### Community 7 - "FamilyChat"
Cohesion: 0.15
Nodes (12): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), ChatPage(), dynamic, FamilyChat(), older() (+4 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.09
Nodes (34): actions(), openDialog(), EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps (+26 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.11
Nodes (44): dynamic, failure(), GET(), NO_STORE, POST(), loadEffectiveCurriculum(), availableForms(), curriculumFor() (+36 more)

### Community 11 - "id"
Cohesion: 0.20
Nodes (19): markRead(), handleSubmit(), createParentRescheduleRequest(), createRescheduleRequest(), deletePostAction(), deletePostComment(), Lesson, markAllNotificationsRead() (+11 more)

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (34): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+26 more)

### Community 13 - "student-exams.ts"
Cohesion: 0.16
Nodes (16): ExamFormState, AcademicYearExamGroup, buildExamEntries(), buildStudentExamSummary(), compareExamsChronologically(), computeExamPercentage(), EXAM_TYPE_META, EXAM_TYPES (+8 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (85): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+77 more)

### Community 15 - "PageHeader"
Cohesion: 0.11
Nodes (29): Documents(), dynamic, LessonDocuments(), Documents(), dynamic, dynamic, RescheduleRequestsPage(), dynamic (+21 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (32): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+24 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.11
Nodes (22): buildEventIndex(), DEFAULT_WEEKEND_DAYS, EventCalendarIndex, isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packWeekRowLanes(), rangesIntersect() (+14 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.10
Nodes (37): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+29 more)

### Community 19 - "[studentId]/post/[postId]/page.tsx"
Cohesion: 0.27
Nodes (13): AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage(), PostType, GradeSubmissionForm() (+5 more)

### Community 20 - "withTransaction"
Cohesion: 0.12
Nodes (38): save(), run(), save(), resolve(), updateAccess(), handleConfirmDelete(), handleSave(), handleToggle() (+30 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.17
Nodes (24): dynamic, dynamic, fail(), GET(), POST(), sendFamilyChat(), chatActor(), ChatAttachment (+16 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.15
Nodes (16): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+8 more)

### Community 23 - "event-calendar-types.tsx"
Cohesion: 0.05
Nodes (38): EventCalendarContentProps, EventCalendarChipContextValue, EventCalendarEventProps, EventCalendarApi, EventCalendarCallbacks, EventCalendarInternals, EventCalendarProps, EventCalendarRenderEventProps (+30 more)

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.11
Nodes (34): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+26 more)

### Community 25 - "students/[id]/page.tsx"
Cohesion: 0.08
Nodes (54): ACTIVE_STATUSES, dynamic, dynamic, StudentNoteRow, StudentNotesPage(), dynamic, ParentInvoiceDetailPage(), dynamic (+46 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.08
Nodes (27): loadPostWork(), PostWork, WorkRow, AppNotification, ClassNote, ClassStatus, ClassWithStudent, ClassWithTeacherNotes (+19 more)

### Community 27 - "next"
Cohesion: 0.09
Nodes (27): AdminLoginPage(), StudentLoginPage(), Field(), SelectField(), RecurringScheduleFields(), DateControl(), moveMonth(), DateField() (+19 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.17
Nodes (19): dynamic, GET(), maxDuration, Automatic Monthly Draft Invoices Guide, generateInvoiceQuick(), billingMonth(), businessDate(), businessDateTime() (+11 more)

### Community 29 - "main.tsx"
Cohesion: 0.21
Nodes (5): api(), App(), clientId, blank(), Editor()

### Community 30 - "db.ts"
Cohesion: 0.10
Nodes (13): ADDED_COLUMNS, applyMigration(), ensureMigrated(), getClient(), INCREMENTAL_MIGRATIONS, initialize(), migrate(), queuedWrite() (+5 more)

### Community 31 - "office-editor/package.json"
Cohesion: 0.11
Nodes (24): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, jszip@3.10.2, react@18.3.1, react-dom@18.3.1 (+16 more)

### Community 32 - "diagnostic-scoring.ts"
Cohesion: 0.14
Nodes (22): ACTION_TEMPLATES, DIAGNOSTIC_VERSION, DiagnosticBank, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer() (+14 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.21
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), MonthlyDraftsButton(), formatMonth(), MonthData (+9 more)

### Community 34 - "notification-provider.tsx"
Cohesion: 0.16
Nodes (17): NotificationCountContext, NotificationCounts, claim(), memory, NotificationProvider(), refresh(), show(), targetFor() (+9 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.10
Nodes (23): DiagnosticsPage(), dynamic, DiagnosticPage(), dynamic, dynamic, StudentDiagnosticPage(), DiagnosticReportView(), strandNames (+15 more)

### Community 36 - "MeetingRoom"
Cohesion: 0.25
Nodes (4): JitsiMeeting(), MeetingRoom(), handleHangup(), handleLeave()

### Community 37 - "password.ts"
Cohesion: 0.25
Nodes (16): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), createAdminSession(), execute() (+8 more)

### Community 38 - "classroom/post/[postId]/page.tsx"
Cohesion: 0.25
Nodes (12): dynamic, POST_TYPE_CONFIG, StudentPostDetailPage(), SubmissionStatus(), AssignmentState, assignmentState(), AssignmentStatus(), colors (+4 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.10
Nodes (17): getNotificationSummary(), checked(), Context, date, empty, fields, file, id (+9 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, jose@^6.2.17, lucide-react@^0.417.0, next@15.5.29 (+18 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.19
Nodes (19): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), handleSubmit() (+11 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "app/layout.tsx"
Cohesion: 0.18
Nodes (10): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, BusyProvider(), LayoutShell() (+2 more)

### Community 45 - "lib/auth.ts"
Cohesion: 0.18
Nodes (15): dynamic, GET(), logoutAdmin(), logoutStudent(), cookieOptions, createStudentSession(), destroyAdminSession(), destroyStudentSession() (+7 more)

### Community 46 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 47 - "ActionValidationError"
Cohesion: 0.20
Nodes (22): handleSubmit(), submit(), SubmissionForm(), handleSubmit(), submit(), ActionValidationError, addPostAttachment(), addStudentNote() (+14 more)

### Community 48 - "family-chat.tsx"
Cohesion: 0.18
Nodes (10): ChatMessage, ChatRole, ChatRoom, day(), Draft, FileAttachment, photoUrl(), plain() (+2 more)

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

### Community 56 - "actions.ts"
Cohesion: 0.13
Nodes (38): activeStudent(), cancelClass(), changed(), ClassroomPost, createRecurrenceQuick(), createStudent(), createStudentQuick(), duration() (+30 more)

### Community 57 - "cn"
Cohesion: 0.09
Nodes (13): markChipPress(), EVENT_CALENDAR_COLORS, EVENT_CALENDAR_GHOST, EVENT_CALENDAR_SLOT_DRAFT, EventCalendarChipContext, IconStack(), IconStackLayer(), IconStackProps (+5 more)

### Community 58 - "question-bank-manager.tsx"
Cohesion: 0.20
Nodes (11): AdminReviewOverviewPage(), dynamic, fmtDuration(), blankItemForKind(), QuestionBankManager(), handleDelete(), handleRestore(), handleSaveDraft() (+3 more)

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
Cohesion: 0.22
Nodes (12): AdminStudentReviewDetailPage(), dynamic, fmtDate(), fmtDuration(), ItemFilter, TeacherStudentAnalytics(), handleSaveStudentForm(), handleSwitchViewingForm() (+4 more)

### Community 63 - "security.test.cjs"
Cohesion: 0.20
Nodes (11): assert, crypto, fixture(), fs, load(), Module, os, path (+3 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.20
Nodes (14): barFillClasses(), DeltaPill(), gradeBadgeClasses(), StudentExamTrackerCard(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent() (+6 more)

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.27
Nodes (10): GameInfo, GAMES, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, SECONDS_PER_KIND, GameId, estimateSeconds(), itemErrors() (+2 more)

### Community 66 - "workspace-header.tsx"
Cohesion: 0.18
Nodes (12): dynamic, StudentPortalLayout(), dynamic, CommandPalette(), handleKeyDown(), selectItem(), itemsForRole(), MainWrapper() (+4 more)

### Community 67 - "ref_node_module"
Cohesion: 0.07
Nodes (24): require, assert, createHarness(), load(), crypto, fs, Module, os (+16 more)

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
Nodes (21): dynamic, GET(), Embedded MCP Apps Read Result Panel, script, assert, file, fs, m (+13 more)

### Community 76 - "WhiteboardCanvas"
Cohesion: 0.18
Nodes (14): dynamic, LessonWhiteboard(), Board, Draft, WhiteboardCanvas(), clearDraft(), initialize(), load() (+6 more)

### Community 77 - "Admin Dashboard Metrics Tests"
Cohesion: 0.17
Nodes (12): assert, cache, fs, load(), Module, os, path, React (+4 more)

### Community 78 - "mcp/auth.ts"
Cohesion: 0.24
Nodes (22): audit(), authenticateAgent(), authorization(), Client, client(), createApiKey(), createConsent(), decideConsent() (+14 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "queryAll"
Cohesion: 0.08
Nodes (71): ClassDetailPage(), dynamic, ClassroomPage(), dynamic, StudentClassroom, DashboardPage(), dynamic, InvoiceDetailPage() (+63 more)

### Community 82 - "[classId]/page.tsx"
Cohesion: 0.40
Nodes (8): dynamic, MeetingPage(), isAdminRequest(), generateJaasJwt(), getJaasAppId(), getPrivateKey(), isJaasConfigured(), jaasRoomName()

### Community 83 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.24
Nodes (7): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 84 - "src/sheet.tsx"
Cohesion: 0.53
Nodes (4): blank(), Editor(), Editor(), GridcraftEditor()

### Community 85 - "admin.ts"
Cohesion: 0.40
Nodes (3): app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.13
Nodes (19): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard (+11 more)

### Community 87 - "rich-text.ts"
Cohesion: 0.15
Nodes (18): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), safeInlineImage(), trimUrlPunctuation() (+10 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.29
Nodes (7): dynamic, GET(), dynamic, GET(), DomainError, classroomAccess(), ClassroomAccessError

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
Cohesion: 0.18
Nodes (12): selectFile(), attach(), upload(), RichTextEditor(), insertImages(), choose(), UploadedFile, UploadFailure (+4 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "lesson-plans.ts"
Cohesion: 0.25
Nodes (9): ClassReportLessonPlanPayload, DashboardStudentLessonPlan, FormLessonPlan, getClassReportLessonPlan(), getFormLessonPlan(), getStudentFullLessonPlan(), LessonPlanChapterGroup, LessonPlanSubchapter (+1 more)

### Community 99 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 100 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

### Community 101 - "verifyAdminSession"
Cohesion: 0.13
Nodes (22): dynamic, GET(), dynamic, failure(), headers, maxDuration, PUT(), connect() (+14 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "student-exams.test.cjs"
Cohesion: 0.20
Nodes (10): assert, createFixture(), load(), fs, Module, os, path, root (+2 more)

### Community 107 - "documents/new/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, NewDocument(), DocumentCreation(), create()

### Community 108 - "createTopic"
Cohesion: 0.50
Nodes (5): remove(), errorMessage(), TopicSelector(), create(), createTopic()

### Community 109 - "app/api/mcp/route.ts"
Cohesion: 0.14
Nodes (17): DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage(), dynamic, dynamic (+9 more)

### Community 110 - "package.json"
Cohesion: 0.09
Nodes (21): @date-fns/tz@^1.5.0, @libsql/client@^0.18.0, @radix-ui/react-switch@^1.4.1, @radix-ui/react-tooltip@^1.4.1, react@^18.3.1, react-day-picker@^10.0.2, react-dom@^18.3.1, tw-animate-css@^1.4.0 (+13 more)

### Community 112 - "server.ts"
Cohesion: 0.19
Nodes (12): agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal(), catalog() (+4 more)

### Community 113 - "http.ts"
Cohesion: 0.25
Nodes (12): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+4 more)

### Community 114 - "admin-actions.ts"
Cohesion: 0.27
Nodes (11): Authorize(), dynamic, AgentConnections(), Connection, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey() (+3 more)

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 893 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Nav.tsx`, `Button`, `diagnostics.ts`, `classroom-tabs.tsx`, `FamilyChat`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `PageHeader`, `Question Bank & Teacher Guides`, `[studentId]/post/[postId]/page.tsx`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/[id]/page.tsx`, `Invoice Generation & Business Time`, `Invoices & Financial History Pages`, `notification-provider.tsx`, `workspace.tsx`, `classroom/post/[postId]/page.tsx`, `MCP Admin Operation Catalog`, `dependencies`, `Lesson Whiteboard Storage Service`, `app/layout.tsx`, `lib/auth.ts`, `ActionValidationError`, `actions.ts`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `workspace-header.tsx`, `ref_node_module`, `WhiteboardCanvas`, `queryAll`, `[classId]/page.tsx`, `Classroom Scoped Access Guard`, `lesson-plans.ts`, `overview/page.tsx`, `verifyAdminSession`, `Next.js Route Redirect Middleware`, `documents/new/page.tsx`, `package.json`, `admin-actions.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.060129509713228495 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `Nav.tsx`, `Calendar Grid & Month Views`, `RichText`, `classroom-tabs.tsx`, `Calendar Navigation & View Switcher`, `Collaborative Document Service & API`, `PageHeader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `[studentId]/post/[postId]/page.tsx`, `students/[id]/page.tsx`, `next`, `notification-provider.tsx`, `workspace.tsx`, `classroom/post/[postId]/page.tsx`, `dependencies`, `ActionValidationError`, `family-chat.tsx`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `workspace-header.tsx`, `WhiteboardCanvas`, `queryAll`, `rich-text.ts`, `Radix Select UI Primitive`, `lesson-plans.ts`, `overview/page.tsx`, `package.json`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10044977511244378 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Nav.tsx`, `RichText`, `classroom-tabs.tsx`, `FamilyChat`, `Calendar Navigation & View Switcher`, `PageHeader`, `Question Bank & Teacher Guides`, `[studentId]/post/[postId]/page.tsx`, `students/[id]/page.tsx`, `next`, `Invoices & Financial History Pages`, `workspace.tsx`, `MeetingRoom`, `classroom/post/[postId]/page.tsx`, `ActionValidationError`, `family-chat.tsx`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `WhiteboardCanvas`, `queryAll`, `DiagnosticQuestionnaire`, `documents/new/page.tsx`, `createTopic`, `admin-actions.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
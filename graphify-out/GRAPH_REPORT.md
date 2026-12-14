# Graph Report - TuitionManager  (2026-12-14)

## Corpus Check
- 384 files · ~561,599 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 7, .css 3, .example 1)

## Summary
- 2632 nodes · 8975 edges · 120 communities (115 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.88)
- Token cost: 30,747 input · 18,341 output

## Graph Freshness
- Built from commit: `f651c173`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Event Calendar Core API
- Nav.tsx
- DialogContent
- Calendar Grid & Month Views
- Shared UI Button & Routing
- diagnostics.ts
- classroom-tabs.tsx
- actionError
- Documents & Portal Regression Tests
- Calendar Navigation & View Switcher
- Review Quest Progression Engine
- dropdown-menu.tsx
- Collaborative Document Service & API
- fmtDateTime
- KSSM Tingkatan 1 Curriculum Bank
- PageHeader
- 3D Review Quest Game UI
- event-calendar-lib.tsx
- Question Bank & Teacher Guides
- queryAll
- Transactional Admin Server Actions
- Family Chat & Notification Feed
- Calendar Drag-and-Drop Gestures
- EventCalendarApi
- Attachment Transfer & Upload Authority
- students/page.tsx
- lib/types.ts
- recurring-schedule-dialog.tsx
- Invoice Generation & Business Time
- main.tsx
- db.ts
- office-editor/package.json
- diagnostic-scoring.ts
- Invoices & Financial History Pages
- notification-provider.tsx
- workspace.tsx
- JaaS Live Meeting & Notes
- password.ts
- Button
- MCP Admin Operation Catalog
- mcp.test.cjs
- dependencies
- Lesson Whiteboard Storage Service
- Shadcn Component Registry Config
- app/layout.tsx
- lib/auth.ts
- Hermes and Remote MCP Agent Setup Guide
- updatePost
- whiteboards.test.cjs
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
- generateMonthlyDrafts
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
- Card
- [classId]/page.tsx
- TuitionHub Project Architecture & Policy Guide (CLAUDE.md)
- src/sheet.tsx
- admin.ts
- Current User Capabilities and Business Test Guide
- rich-text.ts
- PDF & File Handling Tests
- Classroom Scoped Access Guard
- DiagnosticWorkspace
- Radix Select UI Primitive
- Web App Manifest Metadata
- Meeting Note Save Queue Tests
- Portal Loading Workspace Skeletons
- family-chat.tsx
- NPM Workspace Lifecycle Scripts
- devDependencies
- students/[id]/page.tsx
- overview/page.tsx
- DiagnosticQuestionnaire
- getStorageSecret
- Next.js Route Redirect Middleware
- app/review/page.tsx
- Next.js Framework Configuration
- ref_typescript
- Documents and Spreadsheets Subsystem Guide
- scripts
- app/api/mcp/route.ts
- switch.tsx
- attendance-chart.tsx
- server.ts
- http.ts
- admin-actions.ts
- verifyAdminSession
- ensureMigrated
- use-chat-outbox.ts
- tw-animate-css@^1.4.0

## God Nodes (most connected - your core abstractions)
1. `Button` - 167 edges
2. `next` - 118 edges
3. `lucide-react` - 112 edges
4. `withTransaction()` - 83 edges
5. `actionError()` - 83 edges
6. `ActionValidationError` - 81 edges
7. `PageHeader()` - 75 edges
8. `queryAll()` - 75 edges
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
- `Turso-Compatible Schema Version and Serialized Write Strategy` --references--> `withTransaction()`  [EXTRACTED]
  CLAUDE.md → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Isolated Full-Page Office Documents and Gridcraft Spreadsheet Subsystem** — docs_documents_guide, docs_documents_single_editor_lease, docs_documents_gridcraft_sheets, office_editor_index_html, office_editor_src_main, lib_documents, scripts_build_office [EXTRACTED 1.00]
- **Authenticated Resumable Attachment Transfer and Private Drive Connector** — docs_architecture_refactor_attachment_seam, appscript_upload_connector_v2, appscript_upload_dopost, docs_user_capabilities_and_test_guide_storage_connector, lib_attachment_transfer, lib_upload_authority [EXTRACTED 1.00]
- **Unified Manual and Scheduled Monthly Invoice Generation Pipeline** — claude_attendance_billing_rules, docs_architecture_refactor_invoice_seam, docs_monthly_draft_invoices_scheduler_window, lib_invoice_generation, lib_monthly_invoices, app_api_cron_monthly_invoices_route [EXTRACTED 1.00]

## Communities (120 total, 5 thin omitted)

### Community 0 - "Event Calendar Core API"
Cohesion: 0.04
Nodes (67): ALL_VIEWS, BASE_VIEWS, EventCalendarContentProps, createEventCalendarStore(), DEFAULT_INTERACTIONS, DEFAULT_VIEW_CONFIG, DEFAULT_WEEKEND_DAYS, EMPTY_BARS (+59 more)

### Community 1 - "Nav.tsx"
Cohesion: 0.19
Nodes (22): BrandHomeLink(), useUnreadFamilyChats(), AdminNavigation(), contents(), navGroups, NotificationBell(), UnreadBadge(), useUnreadNotifications() (+14 more)

### Community 2 - "DialogContent"
Cohesion: 0.12
Nodes (39): CancelClassDialog(), MovePostDialog(), MovePostForm(), ClassroomActions(), DeletePostButton(), POST_TYPES, PostDialog(), RichTextEditor (+31 more)

### Community 3 - "Calendar Grid & Month Views"
Cohesion: 0.15
Nodes (61): EventCalendarAgendaItem(), EventCalendarAgendaView(), EventCalendarAgendaViewProps, DEFAULT_VIEW_COMPONENTS, EventCalendarContent(), useEventCalendarGestures(), wasRecentChipPress(), wasRecentDrag() (+53 more)

### Community 4 - "Shared UI Button & Routing"
Cohesion: 0.14
Nodes (16): AdminLoginPage(), StudentLoginPage(), BusyContext, useActionBusy(), GradeSubmissionForm(), MonthlyDraftsButton(), Comment, StudentOption (+8 more)

### Community 5 - "diagnostics.ts"
Cohesion: 0.14
Nodes (29): dynamic, GET(), dynamic, failure(), GET(), POST(), dynamic, POST() (+21 more)

### Community 6 - "classroom-tabs.tsx"
Cohesion: 0.08
Nodes (59): dynamic, StudentClassroomPage(), AssignmentDetail(), AttachmentsList(), dynamic, POST_TYPE_CONFIG, PostContent(), PostDetailPage() (+51 more)

### Community 7 - "actionError"
Cohesion: 0.12
Nodes (17): GlobalError(), handleSubmit(), create(), confirm(), handleSubmit(), generate(), LessonPlanReportChecklist(), confirmDelete() (+9 more)

### Community 8 - "Documents & Portal Regression Tests"
Cohesion: 0.05
Nodes (40): assert, crypto, fixture(), load(), fs, Module, os, path (+32 more)

### Community 9 - "Calendar Navigation & View Switcher"
Cohesion: 0.11
Nodes (26): EventCalendarDatePicker(), EventCalendarDatePickerProps, EventCalendarNav(), EventCalendarNavNext(), EventCalendarNavPrev(), EventCalendarNavProps, EventCalendarNavToday(), EventCalendarTitle() (+18 more)

### Community 10 - "Review Quest Progression Engine"
Cohesion: 0.10
Nodes (46): dynamic, failure(), GET(), NO_STORE, POST(), availableForms(), findChapter(), findCheckpoint() (+38 more)

### Community 11 - "dropdown-menu.tsx"
Cohesion: 0.29
Nodes (5): DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSubContent, DropdownMenuSubTrigger

### Community 12 - "Collaborative Document Service & API"
Cohesion: 0.15
Nodes (35): C, dynamic, GET(), POST(), dynamic, GET(), POST(), dynamic (+27 more)

### Community 13 - "fmtDateTime"
Cohesion: 0.14
Nodes (20): dynamic, ParentReportsPage(), dynamic, ReportRecord, sections, StudentHistory(), dynamic, WhiteboardPage() (+12 more)

### Community 14 - "KSSM Tingkatan 1 Curriculum Bank"
Cohesion: 0.03
Nodes (83): checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions, checkpoints, misconceptions (+75 more)

### Community 15 - "PageHeader"
Cohesion: 0.10
Nodes (29): ChatsPage(), dynamic, dynamic, StudentChatThreadPage(), Documents(), dynamic, dynamic, iconForType() (+21 more)

### Community 16 - "3D Review Quest Game UI"
Cohesion: 0.10
Nodes (30): dynamic, StudentReviewQuestPage(), FeedbackBanner(), formatDuration(), GamePlayer(), buildResponse(), handleCheck(), SKILL_LABELS_BM (+22 more)

### Community 17 - "event-calendar-lib.tsx"
Cohesion: 0.11
Nodes (23): buildEventIndex(), DEFAULT_WEEKEND_DAYS, isBarOccurrence(), lastDayOfZonedMonth(), PackedPosition, packWeekRowLanes(), rangesIntersect(), segmentOccurrence() (+15 more)

### Community 18 - "Question Bank & Teacher Guides"
Cohesion: 0.11
Nodes (37): dynamic, failure(), GET(), NO_STORE, POST(), dynamic, ReviewBankStudioPage(), ChapterTeacherGuidePage() (+29 more)

### Community 19 - "queryAll"
Cohesion: 0.19
Nodes (18): dynamic, ParentAttendancePage(), ChatPage(), dynamic, dynamic, ParentShareLayout(), dynamic, ParentDashboard() (+10 more)

### Community 20 - "Transactional Admin Server Actions"
Cohesion: 0.19
Nodes (44): save(), resolve(), updateAccess(), handleToggle(), addPostAttachment(), approveRescheduleRequest(), cancelClass(), cancelClassQuick() (+36 more)

### Community 21 - "Family Chat & Notification Feed"
Cohesion: 0.13
Nodes (29): dynamic, dynamic, fail(), GET(), POST(), dynamic, GET(), sendFamilyChat() (+21 more)

### Community 22 - "Calendar Drag-and-Drop Gestures"
Cohesion: 0.09
Nodes (24): activeGestureCancels, beginBlockedGesture(), beginGesture(), BeginGestureConfig, cancelActiveEventCalendarGestures(), collectSurface(), DayCellRect, EVENT_CALENDAR_ACTIVATION (+16 more)

### Community 23 - "EventCalendarApi"
Cohesion: 0.12
Nodes (4): EventCalendarApi, midnightTicker, CalendarEvent, EventCalendarEventId

### Community 24 - "Attachment Transfer & Upload Authority"
Cohesion: 0.18
Nodes (21): matchesType(), POST(), doPost Resumable Upload and Byte-Range Read Handler, attachmentTransfer(), currentUploadActor(), currentUploadSession(), googleUploadTarget(), uploadOrigin() (+13 more)

### Community 25 - "students/page.tsx"
Cohesion: 0.19
Nodes (23): ACTIVE_STATUSES, dynamic, InvoiceDetailPage(), dynamic, ParentInvoiceDetailPage(), dynamic, ParentInvoicesPage(), dynamic (+15 more)

### Community 26 - "lib/types.ts"
Cohesion: 0.07
Nodes (31): ClassDetailPage(), dynamic, dynamic, InfoRow(), StudentProfilePage(), Separator(), WhatsAppShare(), getSetting() (+23 more)

### Community 27 - "recurring-schedule-dialog.tsx"
Cohesion: 0.10
Nodes (35): dynamic, NewClassPage(), dynamic, SchedulePage(), dynamic, NewRecurringPage(), EmptyState(), ExportButton() (+27 more)

### Community 28 - "Invoice Generation & Business Time"
Cohesion: 0.25
Nodes (17): handleSubmit(), save(), ActionValidationError, extendRecurrence(), generateInvoiceQuick(), generateRecurrence(), billingMonth(), businessDate() (+9 more)

### Community 29 - "main.tsx"
Cohesion: 0.21
Nodes (5): api(), App(), clientId, blank(), Editor()

### Community 30 - "db.ts"
Cohesion: 0.11
Nodes (7): ADDED_COLUMNS, applyMigration(), INCREMENTAL_MIGRATIONS, queuedWrite(), rowToObject(), writeQueue, writeSchemaVersion()

### Community 31 - "office-editor/package.json"
Cohesion: 0.14
Nodes (19): dependencies, @casualoffice/docs@1.4.2, @casualoffice/sheets@0.20.0, @fontsource-variable/material-symbols-outlined@5.3.9, @hocuspocus/provider@2.15.3, react@18.3.1, react-dom@18.3.1, yjs@13.6.31 (+11 more)

### Community 32 - "diagnostic-scoring.ts"
Cohesion: 0.20
Nodes (15): ACTION_TEMPLATES, DIAGNOSTIC_VERSION, DiagnosticBank, DiagnosticBankQuestion, RISK_RULES, STRAND_ORDER, STRANDS, checkDiagnosticAnswer() (+7 more)

### Community 33 - "Invoices & Financial History Pages"
Cohesion: 0.22
Nodes (17): dynamic, Filters, FinancialHistoryPage(), dynamic, InvoicesPage(), formatMonth(), MonthData, RevenueChart() (+9 more)

### Community 34 - "notification-provider.tsx"
Cohesion: 0.19
Nodes (15): NotificationCountContext, NotificationCounts, claim(), memory, NotificationProvider(), refresh(), show(), targetFor() (+7 more)

### Community 35 - "workspace.tsx"
Cohesion: 0.11
Nodes (22): DiagnosticsPage(), dynamic, DiagnosticReportView(), strandNames, strands, strandStyles, date(), DiagnosticList() (+14 more)

### Community 36 - "JaaS Live Meeting & Notes"
Cohesion: 0.14
Nodes (6): JitsiMeeting(), Window, MeetingRoom(), handleHangup(), handleLeave(), NoteSaveQueue

### Community 37 - "password.ts"
Cohesion: 0.23
Nodes (15): handleSubmit(), handleSubmit(), onSubmit(), changeAdminPasswordAction(), loginAdmin(), loginStudent(), clearLoginFailures(), generateStudentPassword() (+7 more)

### Community 38 - "Button"
Cohesion: 0.16
Nodes (24): dynamic, RecurringSeriesPage(), dynamic, EditStudentPage(), NewStudentPage(), AddStudentDialog(), DashboardQuickActions(), DashboardScheduleEmpty() (+16 more)

### Community 39 - "MCP Admin Operation Catalog"
Cohesion: 0.09
Nodes (19): deleteStudentNote(), saveDuitNowQR(), saveReportQuick(), checked(), Context, date, empty, fields (+11 more)

### Community 40 - "mcp.test.cjs"
Cohesion: 0.13
Nodes (11): assert, crypto, fixture(), load(), fs, Module, os, path (+3 more)

### Community 41 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@^4.4.0, @date-fns/tz@^1.5.0, @libsql/client@^0.18.0, lucide-react@^0.417.0 (+24 more)

### Community 42 - "Lesson Whiteboard Storage Service"
Cohesion: 0.15
Nodes (22): Context, dynamic, failure(), GET(), headers, PUT(), sameOrigin(), dynamic (+14 more)

### Community 43 - "Shadcn Component Registry Config"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 44 - "app/layout.tsx"
Cohesion: 0.16
Nodes (11): bricolage, inter, lilitaOne, metadata, RootLayout(), viewport, BusyProvider(), LayoutShell() (+3 more)

### Community 45 - "lib/auth.ts"
Cohesion: 0.25
Nodes (13): dynamic, LessonWhiteboard(), logoutStudent(), cookieOptions, createAdminSession(), createStudentSession(), destroyAdminSession(), destroyStudentSession() (+5 more)

### Community 46 - "Hermes and Remote MCP Agent Setup Guide"
Cohesion: 0.18
Nodes (6): Hermes and Remote MCP Agent Setup Guide, Scoped Family Chat with Optimistic Send and Retry Recovery, @modelcontextprotocol/sdk@^1.32.2, @modelcontextprotocol/sdk, local, remote

### Community 47 - "updatePost"
Cohesion: 0.20
Nodes (15): remove(), errorMessage(), submit(), create(), activeStudent(), attachFiles(), createPostAction(), insertLesson() (+7 more)

### Community 48 - "whiteboards.test.cjs"
Cohesion: 0.17
Nodes (12): assert, crypto, fixture(), load(), fs, Module, { NextRequest }, os (+4 more)

### Community 49 - "Tailwind & Esbuild Build Tooling"
Cohesion: 0.08
Nodes (30): jose@^6.2.17, @radix-ui/react-label@^2.1.17, @radix-ui/react-slot@^1.5.0, devDependencies, esbuild@^0.28.2, postcss@^8.5.32, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5 (+22 more)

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

### Community 56 - "actions.ts"
Cohesion: 0.09
Nodes (46): handleSubmit(), markRead(), submit(), handleSubmit(), addStudentNote(), ClassroomPost, createParentRescheduleRequest(), createRescheduleRequest() (+38 more)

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

### Community 63 - "generateMonthlyDrafts"
Cohesion: 0.22
Nodes (9): dynamic, GET(), maxDuration, run(), Automatic Monthly Draft Invoices Guide, generateMonthlyDraftsAction(), generateMonthlyDrafts(), dueInvoiceMonth() (+1 more)

### Community 64 - "Alert Dialog UI Primitive"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 65 - "Review Game Modes & Timing"
Cohesion: 0.23
Nodes (11): GameInfo, MAX_PLAY_SECONDS, MIN_PLAY_SECONDS, PASS_PERCENT, SECONDS_PER_KIND, GameId, ItemKind, estimateSeconds() (+3 more)

### Community 66 - "workspace-header.tsx"
Cohesion: 0.31
Nodes (7): dynamic, StudentPortalLayout(), MainWrapper(), PortalNav(), labels, WorkspaceHeader(), isFullscreenRoute()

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
Cohesion: 0.25
Nodes (21): audit(), authenticateAgent(), authorization(), Client, client(), createApiKey(), createConsent(), decideConsent() (+13 more)

### Community 79 - "Student Profile Authorization Tests"
Cohesion: 0.18
Nodes (10): assert, fixture(), load(), fs, Module, os, path, root (+2 more)

### Community 80 - "Signed Upload v2 Transfer Tests"
Cohesion: 0.18
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 81 - "Card"
Cohesion: 0.19
Nodes (28): DashboardPage(), dynamic, dynamic, NewInvoicePage(), dynamic, StudentDashboardPage(), dynamic, statusIcon() (+20 more)

### Community 82 - "[classId]/page.tsx"
Cohesion: 0.40
Nodes (8): dynamic, MeetingPage(), isAdminRequest(), generateJaasJwt(), getJaasAppId(), getPrivateKey(), isJaasConfigured(), jaasRoomName()

### Community 83 - "TuitionHub Project Architecture & Policy Guide (CLAUDE.md)"
Cohesion: 0.22
Nodes (8): TuitionHub Project Architecture & Policy Guide (CLAUDE.md), 23 Nov 2026 Deep-Module Architecture Refactor, Managed Attachment Transfer, Malaysia-Time Billing Month, TuitionHub Business Domain Glossary, Invoice-Eligible and Billable Lesson, Revocable Guardian Parent Link, Submitted Work and Gradable Current Submission

### Community 84 - "src/sheet.tsx"
Cohesion: 0.36
Nodes (6): jszip@3.10.2, blank(), Editor(), Editor(), GridcraftEditor(), jszip

### Community 85 - "admin.ts"
Cohesion: 0.40
Nodes (3): app, @modelcontextprotocol/ext-apps@^2.0.4, @modelcontextprotocol/ext-apps

### Community 86 - "Current User Capabilities and Business Test Guide"
Cohesion: 0.17
Nodes (12): authorizeConnector Drive & UrlFetch Scope Initializer, Google Apps Script Private Drive Connector v2, Current User Capabilities and Business Test Guide, One-Time 35-Question Bilingual Readiness Diagnostic, Recurring Lesson Series and Single-Tutor Overlap Guard, Student and Parent Reschedule Request Workflow, Resumable 2 MiB Attachment Uploads and Byte-Range PDF Viewer, Excaliflow Personal and Lesson Whiteboards (+4 more)

### Community 87 - "rich-text.ts"
Cohesion: 0.11
Nodes (25): editorHtml(), autoLinkHtml(), autoLinkText(), escapeRichText(), isRichText(), richTextHtml(), richTextPlainText(), safeInlineImage() (+17 more)

### Community 88 - "PDF & File Handling Tests"
Cohesion: 0.20
Nodes (9): assert, fs, loader(), Module, os, path, root, test (+1 more)

### Community 89 - "Classroom Scoped Access Guard"
Cohesion: 0.36
Nodes (6): dynamic, GET(), dynamic, GET(), classroomAccess(), ClassroomAccessError

### Community 90 - "DiagnosticWorkspace"
Cohesion: 0.28
Nodes (6): DiagnosticPage(), dynamic, DiagnosticWorkspace(), control(), mutate(), EmptyState()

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
Cohesion: 0.08
Nodes (34): SubmissionForm(), selectFile(), ChatMessage, ChatRole, ChatRoom, day(), Draft, FamilyChat() (+26 more)

### Community 96 - "NPM Workspace Lifecycle Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, migrate, start, test, typecheck

### Community 97 - "devDependencies"
Cohesion: 0.29
Nodes (5): devDependencies, typescript@5.9.3, vite@6.4.1, typescript, vite

### Community 98 - "students/[id]/page.tsx"
Cohesion: 0.12
Nodes (23): ClassroomPage(), dynamic, StudentClassroom, dynamic, PreviewLink(), statusVariant(), StudentDetailPage(), FormBusy() (+15 more)

### Community 99 - "overview/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, groups, klGreeting(), OverviewPage(), quickActions

### Community 100 - "DiagnosticQuestionnaire"
Cohesion: 0.53
Nodes (6): DiagnosticFlowchart(), DiagnosticQuestionnaire(), choose(), flush(), move(), submit()

### Community 101 - "getStorageSecret"
Cohesion: 0.13
Nodes (18): dynamic, GET, HEAD, headers, LegacyConnectorError, maxDuration, serveFile(), read() (+10 more)

### Community 102 - "Next.js Route Redirect Middleware"
Cohesion: 0.50
Nodes (4): config, middleware(), PUBLIC_PATHS, publicDestination()

### Community 103 - "app/review/page.tsx"
Cohesion: 0.53
Nodes (4): AdminReviewOverviewPage(), dynamic, fmtDuration(), ReviewSubnav()

### Community 106 - "ref_typescript"
Cohesion: 0.18
Nodes (8): assert, filename, fs, mod, Module, path, test, ts

### Community 107 - "Documents and Spreadsheets Subsystem Guide"
Cohesion: 0.47
Nodes (6): Isolated CasualOffice Docs Full-Page Editor, Self-Hosted Gridcraft 0.19.1 WASM Spreadsheet Engine, Documents and Spreadsheets Subsystem Guide, Wordcraft Rust/WASM Word Processor Assessment, Wordcraft Same-Origin Parent Host Bridge (?host=parent), Isolated Office Editor HTML Shell (office-editor/index.html)

### Community 108 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, typecheck

### Community 109 - "app/api/mcp/route.ts"
Cohesion: 0.14
Nodes (17): DELETE, dynamic, maxDuration, POST(), runtime, AgentsPage(), dynamic, dynamic (+9 more)

### Community 110 - "switch.tsx"
Cohesion: 0.50
Nodes (3): Switch, @radix-ui/react-switch@^1.4.1, @radix-ui/react-switch

### Community 112 - "server.ts"
Cohesion: 0.18
Nodes (13): DomainError, agentAdminAuthorized(), context, withAgentAdmin(), MCP_APP_HTML, AgentPrincipal, requireScope(), validatePrincipal() (+5 more)

### Community 113 - "http.ts"
Cohesion: 0.25
Nodes (12): dynamic, POST(), runtime, dynamic, POST(), runtime, dynamic, POST() (+4 more)

### Community 114 - "admin-actions.ts"
Cohesion: 0.24
Nodes (12): Authorize(), dynamic, AgentConnections(), Connection, AgentConsentButtons(), verifyBrowserAdminSession(), browser(), createAgentKey() (+4 more)

### Community 115 - "verifyAdminSession"
Cohesion: 0.32
Nodes (10): connect(), dynamic, GET(), headers, POST(), verifyAdminSession(), exportClassesCsv(), exportInvoicesCsv() (+2 more)

### Community 116 - "ensureMigrated"
Cohesion: 0.28
Nodes (8): ensureMigrated(), getClient(), initialize(), migrate(), readSchemaVersion(), SCHEMA_VERSION, withChatRead(), Isolated Local SQLite and Turso Development Workflow

### Community 118 - "use-chat-outbox.ts"
Cohesion: 0.54
Nodes (6): useChatOutbox(), OutboxAttachment, OutboxItem, privateChatBody(), reconcileOutbox(), restoreOutbox()

## Ambiguous Edges - Review These
- `Attendance States and Lesson-Month Billing Rules` → `UI Overhaul Manual Regression Test Cases`  [AMBIGUOUS]
  REGRESSION-TESTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **3 isolated node(s):** `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 883 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `diagnostics.ts`, `classroom-tabs.tsx`, `actionError`, `Review Quest Progression Engine`, `Collaborative Document Service & API`, `fmtDateTime`, `PageHeader`, `Question Bank & Teacher Guides`, `queryAll`, `Family Chat & Notification Feed`, `Attachment Transfer & Upload Authority`, `students/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoices & Financial History Pages`, `notification-provider.tsx`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `Button`, `MCP Admin Operation Catalog`, `dependencies`, `Lesson Whiteboard Storage Service`, `app/layout.tsx`, `lib/auth.ts`, `whiteboards.test.cjs`, `Tailwind & Esbuild Build Tooling`, `actions.ts`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `generateMonthlyDrafts`, `workspace-header.tsx`, `Card`, `[classId]/page.tsx`, `Classroom Scoped Access Guard`, `DiagnosticWorkspace`, `students/[id]/page.tsx`, `overview/page.tsx`, `getStorageSecret`, `Next.js Route Redirect Middleware`, `app/review/page.tsx`, `admin-actions.ts`, `verifyAdminSession`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **What connects `RFC-5545`, `In-App Notification Popups and Audio Chime Guide`, `Monochrome Palette and Mobile Responsive Layout Checks` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Event Calendar Core API` be split into smaller, more focused modules?**
  _Cohesion score 0.04362591431556949 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Shared UI Button & Routing` to `Nav.tsx`, `DialogContent`, `Calendar Grid & Month Views`, `classroom-tabs.tsx`, `actionError`, `Calendar Navigation & View Switcher`, `dropdown-menu.tsx`, `Collaborative Document Service & API`, `fmtDateTime`, `PageHeader`, `3D Review Quest Game UI`, `Question Bank & Teacher Guides`, `queryAll`, `Calendar Drag-and-Drop Gestures`, `students/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoices & Financial History Pages`, `notification-provider.tsx`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `Button`, `dependencies`, `Tailwind & Esbuild Build Tooling`, `cn`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `workspace-header.tsx`, `Card`, `rich-text.ts`, `Radix Select UI Primitive`, `family-chat.tsx`, `students/[id]/page.tsx`, `overview/page.tsx`, `app/review/page.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `DialogContent` be split into smaller, more focused modules?**
  _Cohesion score 0.1248587570621469 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Nav.tsx`, `DialogContent`, `Shared UI Button & Routing`, `classroom-tabs.tsx`, `actionError`, `Calendar Navigation & View Switcher`, `fmtDateTime`, `PageHeader`, `Question Bank & Teacher Guides`, `queryAll`, `students/page.tsx`, `lib/types.ts`, `recurring-schedule-dialog.tsx`, `Invoices & Financial History Pages`, `workspace.tsx`, `JaaS Live Meeting & Notes`, `Lesson Whiteboard Storage Service`, `question-bank-manager.tsx`, `Teacher Learner Intelligence Analytics`, `Alert Dialog UI Primitive`, `WhiteboardCanvas`, `Card`, `DiagnosticWorkspace`, `family-chat.tsx`, `students/[id]/page.tsx`, `DiagnosticQuestionnaire`, `admin-actions.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Attendance States and Lesson-Month Billing Rules` and `UI Overhaul Manual Regression Test Cases`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookCheck,
  BookOpen,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  MessageCircle,
  MessageSquare,
  Receipt,
  Repeat2,
  StickyNote,
  TrendingDown,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { getSetting, queryAll, queryOne } from "@/lib/db";
import { addStudentNote, deleteStudentNote } from "@/lib/actions";
import { currency, fmtDate, fmtDateTime } from "@/lib/format";
import { lessonStatus } from "@/lib/lesson-status";
import { getStudentFullLessonPlan } from "@/lib/lesson-plans";
import { getStudentExamSummary } from "@/lib/student-exams";
import type { ClassRow, Invoice, Student, StudentNote } from "@/lib/types";
import { FormBusy } from "@/components/action-busy";
import { RichText } from "@/components/rich-text";
import { TableExplorer } from "@/components/table-explorer";
import { PageHeader } from "@/components/page-header";
import { ScheduleClassDialog } from "@/components/schedule-class-dialog";
import { GenerateInvoiceDialog } from "@/components/generate-invoice-dialog";
import { StudentProfileContactsDialog } from "@/components/student-profile-contacts-dialog";
import {
  StudentDetailTabs,
  type StudentTabId,
} from "@/components/student-detail-tabs";
import { LessonStatusBadge } from "@/components/lesson-status-badge";
import { ReportRow } from "@/components/report-row";
import { NotesTable } from "@/components/notes-table";
import { StudentLessonPlanCard } from "@/components/student-lesson-plan-card";
import { StudentExamTrackerCard } from "@/components/student-exam-tracker-card";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const dynamic = "force-dynamic";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function statusVariant(status: string) {
  switch (status) {
    case "paid":
    case "completed":
      return "default" as const;
    case "overdue":
    case "canceled":
      return "destructive" as const;
    case "sent":
    case "scheduled":
      return "secondary" as const;
    default:
      return "outline" as const;
  }
}

function diagnosticStatusMeta(status: string | undefined) {
  switch (status) {
    case "locked":
      return {
        label: "Report locked",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
      };
    case "submitted":
      return {
        label: "Submitted · Needs review",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
      };
    case "in_progress":
      return {
        label: "In progress",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
      };
    case "open":
      return {
        label: "Open for student",
        badgeClass: "border-teal-200 bg-teal-50 text-teal-800",
      };
    default:
      return {
        label: "Awaiting activation",
        badgeClass: "border-border bg-muted text-muted-foreground",
      };
  }
}

function formatRecurringSlot(rec: {
  day_of_week: number;
  time: string;
  duration_minutes: number;
  frequency: string;
  custom_interval_days: number | null;
}) {
  const day = WEEKDAYS[rec.day_of_week] ?? "Day";
  const prefix =
    rec.frequency === "biweekly"
      ? `Every 2 weeks · ${day}`
      : rec.frequency === "custom" && rec.custom_interval_days
        ? `Every ${rec.custom_interval_days}d · ${day}`
        : `Every ${day}`;
  return `${prefix} · ${rec.time} MYT (${rec.duration_minutes} min)`;
}

const VALID_STUDENT_TABS: readonly StudentTabId[] = [
  "overview",
  "classes",
  "progress",
  "notes",
  "reports",
  "invoices",
];

function parseStudentTab(raw: unknown): StudentTabId {
  return typeof raw === "string" &&
    (VALID_STUDENT_TABS as readonly string[]).includes(raw)
    ? (raw as StudentTabId)
    : "overview";
}

export default async function StudentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ tab?: string }>;
}) {
  await requireAdminPage();
  const [{ id: rawId }, resolvedSearch] = await Promise.all([
    params,
    searchParams ?? Promise.resolve<{ tab?: string }>({}),
  ]);
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id < 1) notFound();

  const initialTab: StudentTabId = parseStudentTab(resolvedSearch?.tab);

  const [student, currencySymbol, allStudents] = await Promise.all([
    queryOne<Student>("SELECT * FROM students WHERE id = ?", [id]),
    getSetting("currency"),
    queryAll<{ id: number; name: string; subject: string | null }>(
      "SELECT id,name,subject FROM students WHERE active=1 ORDER BY name",
    ),
  ]);
  if (!student) notFound();

  const studentOpts = allStudents.map((s) => ({
    id: s.id,
    name: s.name,
    subject: s.subject,
  }));

  const nowIso = new Date().toISOString();

  const [
    upcoming,
    past,
    invoices,
    notes,
    classNotes,
    classReports,
    missingReports,
    shareTokenRow,
    statsRow,
    recurrences,
    classroomRow,
    billingRow,
    pendingReschedules,
    familyChatRow,
    reviewStatsRow,
    topMisconceptions,
    diagnosticRow,
    sharedDocsRow,
    portalLoginRow,
    studentLessonPlan,
    studentExamSummary,
  ] = await Promise.all([
    queryAll<ClassRow>(
      "SELECT * FROM classes WHERE student_id = ? AND status = 'scheduled' AND julianday(scheduled_at) >= julianday(?) ORDER BY julianday(scheduled_at) ASC LIMIT 31",
      [id, nowIso],
    ),
    queryAll<ClassRow>(
      "SELECT * FROM classes WHERE student_id = ? AND julianday(scheduled_at) <= julianday(?) ORDER BY julianday(scheduled_at) DESC LIMIT 41",
      [id, nowIso],
    ),
    queryAll<Invoice>(
      "SELECT * FROM invoices WHERE student_id = ? ORDER BY issued_at DESC, id DESC LIMIT 31",
      [id],
    ),
    queryAll<StudentNote>(
      "SELECT * FROM student_notes WHERE student_id = ? ORDER BY created_at DESC, id DESC LIMIT 31",
      [id],
    ),
    queryAll<{
      id: number;
      scheduled_at: string;
      subject: string | null;
      teacher_content: string | null;
      student_content: string | null;
      has_whiteboard: number;
    }>(
      `SELECT c.id, c.scheduled_at, c.subject,
              cn_t.content AS teacher_content,
              cn_s.content AS student_content,
              CASE WHEN w.class_id IS NOT NULL THEN 1 ELSE 0 END AS has_whiteboard
       FROM classes c
       LEFT JOIN class_notes cn_t ON cn_t.class_id = c.id AND cn_t.scope = 'teacher'
       LEFT JOIN class_notes cn_s ON cn_s.class_id = c.id AND cn_s.scope = 'student'
       LEFT JOIN whiteboards w ON w.class_id = c.id
       WHERE c.student_id = ?
         AND (TRIM(COALESCE(cn_t.content,'')) != '' OR TRIM(COALESCE(cn_s.content,'')) != '' OR w.class_id IS NOT NULL)
       ORDER BY julianday(c.scheduled_at) DESC LIMIT 31`,
      [id],
    ),
    queryAll<{
      id: number;
      class_id: number;
      scheduled_at: string;
      subject: string | null;
      topics_covered: string | null;
      homework: string | null;
      performance: string | null;
      strengths: string | null;
      areas_to_improve: string | null;
      next_focus: string | null;
      rating: number | null;
    }>(
      `SELECT r.id, r.class_id, c.scheduled_at, c.subject,
              r.topics_covered, r.homework, r.performance,
              r.strengths, r.areas_to_improve, r.next_focus, r.rating
       FROM reports r
       JOIN classes c ON c.id = r.class_id
       WHERE c.student_id = ?
       ORDER BY julianday(c.scheduled_at) DESC LIMIT 31`,
      [id],
    ),
    queryAll<{ id: number; scheduled_at: string; subject: string | null }>(
      `SELECT c.id, c.scheduled_at, c.subject
       FROM classes c
       LEFT JOIN reports r ON r.class_id = c.id
       WHERE c.student_id = ?
         AND c.status <> 'canceled'
         AND COALESCE(c.attendance, '') IN ('present', 'late')
         AND julianday(c.scheduled_at) <= julianday(?)
         AND r.id IS NULL
       ORDER BY julianday(c.scheduled_at) DESC LIMIT 10`,
      [id, nowIso],
    ),
    queryOne<{ token: string }>(
      "SELECT token FROM share_tokens WHERE student_id = ? AND active = 1 ORDER BY id DESC LIMIT 1",
      [id],
    ),
    queryOne<{
      total_classes: number;
      completed_classes: number;
      canceled_classes: number;
      total_minutes: number;
      present_count: number;
      absent_count: number;
      completed_for_attendance: number;
      unmarked_past_count: number;
    }>(
      `SELECT
        (SELECT COUNT(*) FROM classes WHERE student_id = ?) AS total_classes,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status = 'completed' AND julianday(scheduled_at) <= julianday(?)) AS completed_classes,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status = 'canceled') AS canceled_classes,
        (SELECT COALESCE(SUM(duration_minutes), 0) FROM classes WHERE student_id = ? AND status = 'completed' AND julianday(scheduled_at) <= julianday(?)) AS total_minutes,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status <> 'canceled' AND julianday(scheduled_at) <= julianday(?) AND attendance IN ('present','late')) AS present_count,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status <> 'canceled' AND julianday(scheduled_at) <= julianday(?) AND attendance = 'absent') AS absent_count,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status <> 'canceled' AND julianday(scheduled_at) <= julianday(?) AND attendance IN ('present','late','absent')) AS completed_for_attendance,
        (SELECT COUNT(*) FROM classes WHERE student_id = ? AND status <> 'canceled' AND julianday(scheduled_at) <= julianday(?) AND (attendance IS NULL OR TRIM(attendance) = '')) AS unmarked_past_count`,
      [
        id,
        id,
        nowIso,
        id,
        id,
        nowIso,
        id,
        nowIso,
        id,
        nowIso,
        id,
        nowIso,
        id,
        nowIso,
      ],
    ),
    queryAll<{
      id: number;
      day_of_week: number;
      time: string;
      duration_minutes: number;
      subject: string | null;
      location: string | null;
      frequency: string;
      custom_interval_days: number | null;
      end_date: string | null;
    }>(
      `SELECT id, day_of_week, time, duration_minutes, subject, location, frequency, custom_interval_days, end_date
       FROM recurrences
       WHERE student_id = ? AND active = 1 AND (end_date IS NULL OR end_date >= date('now','+8 hours'))
       ORDER BY day_of_week ASC, time ASC`,
      [id],
    ),
    queryOne<{
      total_posts: number;
      work_posts: number;
      submitted_count: number;
      ungraded_count: number;
      overdue_count: number;
    }>(
      `SELECT
        COUNT(*) AS total_posts,
        COALESCE(SUM(CASE WHEN p.type IN ('assignment','quiz') THEN 1 ELSE 0 END), 0) AS work_posts,
        COALESCE(SUM(CASE WHEN p.type IN ('assignment','quiz') AND s.id IS NOT NULL THEN 1 ELSE 0 END), 0) AS submitted_count,
        COALESCE(SUM(CASE WHEN p.type IN ('assignment','quiz') AND s.id IS NOT NULL AND (s.grade IS NULL OR TRIM(s.grade) = '') THEN 1 ELSE 0 END), 0) AS ungraded_count,
        COALESCE(SUM(CASE WHEN p.type IN ('assignment','quiz') AND s.id IS NULL AND p.due_at IS NOT NULL AND TRIM(p.due_at) <> '' AND julianday(p.due_at) < julianday(?) THEN 1 ELSE 0 END), 0) AS overdue_count
       FROM posts p
       LEFT JOIN submissions s ON s.post_id = p.id AND s.student_id = p.student_id
       WHERE p.student_id = ?`,
      [nowIso, id],
    ),
    queryOne<{
      paid_total: number;
      outstanding_total: number;
      draft_total: number;
      overdue_invoices: number;
      unbilled_lessons: number;
    }>(
      `SELECT
        (SELECT COALESCE(SUM(total_amount), 0) FROM invoices WHERE student_id = ? AND status = 'paid') AS paid_total,
        (SELECT COALESCE(SUM(total_amount), 0) FROM invoices WHERE student_id = ? AND status IN ('sent', 'overdue')) AS outstanding_total,
        (SELECT COALESCE(SUM(total_amount), 0) FROM invoices WHERE student_id = ? AND status = 'draft') AS draft_total,
        (SELECT COUNT(*) FROM invoices WHERE student_id = ? AND status = 'overdue') AS overdue_invoices,
        (SELECT COUNT(*) FROM classes c
          WHERE c.student_id = ?
            AND c.status = 'completed'
            AND COALESCE(c.is_trial, 0) = 0
            AND COALESCE(c.attendance, 'present') <> 'absent'
            AND NOT EXISTS (
              SELECT 1 FROM invoice_items ii
              JOIN invoices inv ON inv.id = ii.invoice_id
              WHERE ii.class_id = c.id AND inv.status <> 'canceled'
            )
        ) AS unbilled_lessons`,
      [id, id, id, id, id],
    ),
    queryAll<{
      id: number;
      class_id: number;
      reason: string | null;
      preferred_time_1: string;
      created_at: string;
    }>(
      `SELECT id, class_id, reason, preferred_time_1, created_at
       FROM reschedule_requests
       WHERE student_id = ? AND status = 'pending'
       ORDER BY created_at DESC`,
      [id],
    ),
    queryOne<{
      unread_count: number;
      total_messages: number;
      last_message_at: string | null;
    }>(
      `SELECT
        COALESCE(SUM(CASE WHEN m.id IS NOT NULL AND m.author_key <> 'admin' AND m.deleted_at IS NULL AND m.id > COALESCE(cr.last_read_id, 0) THEN 1 ELSE 0 END), 0) AS unread_count,
        COALESCE(SUM(CASE WHEN m.id IS NOT NULL AND m.deleted_at IS NULL THEN 1 ELSE 0 END), 0) AS total_messages,
        MAX(CASE WHEN m.deleted_at IS NULL THEN m.created_at ELSE NULL END) AS last_message_at
       FROM family_chat_rooms r
       LEFT JOIN family_chat_messages m ON m.room_id = r.id
       LEFT JOIN family_chat_reads cr ON cr.room_id = r.id AND cr.actor_key = 'admin'
       WHERE r.student_id = ?`,
      [id],
    ),
    queryOne<{
      completed_attempts: number;
      passed_checkpoints: number;
      avg_score_pct: number | null;
      last_played_at: string | null;
    }>(
      `SELECT
        COUNT(*) AS completed_attempts,
        COUNT(DISTINCT CASE WHEN passed = 1 THEN checkpoint_id END) AS passed_checkpoints,
        ROUND(AVG(score_pct), 1) AS avg_score_pct,
        MAX(completed_at) AS last_played_at
       FROM review_attempts
       WHERE student_id = ? AND status = 'completed'`,
      [id],
    ),
    queryAll<{ misconception: string; hits: number }>(
      `SELECT misconception, COUNT(*) AS hits
       FROM review_item_responses
       WHERE student_id = ? AND correct = 0 AND misconception IS NOT NULL AND TRIM(misconception) <> ''
       GROUP BY misconception
       ORDER BY hits DESC
       LIMIT 3`,
      [id],
    ),
    queryOne<{
      status: string;
      submitted_at: string | null;
      locked_at: string | null;
    }>(
      "SELECT status, submitted_at, locked_at FROM diagnostics WHERE student_id = ?",
      [id],
    ),
    queryOne<{ doc_count: number }>(
      `SELECT COUNT(DISTINCT d.id) AS doc_count
       FROM office_documents d
       LEFT JOIN office_document_grants g ON g.document_id = d.id AND g.student_id = ?
       LEFT JOIN classes c ON c.id = d.class_id AND c.student_id = ?
       WHERE d.archived = 0 AND (g.student_id IS NOT NULL OR c.id IS NOT NULL)`,
      [id, id],
    ),
    queryOne<{ last_login_at: string | null }>(
      "SELECT MAX(created_at) AS last_login_at FROM student_sessions WHERE student_id = ?",
      [id],
    ),
    getStudentFullLessonPlan(id, student.grade_level),
    getStudentExamSummary(id),
  ]);

  const stats = statsRow ?? {
    total_classes: 0,
    completed_classes: 0,
    canceled_classes: 0,
    total_minutes: 0,
    present_count: 0,
    absent_count: 0,
    completed_for_attendance: 0,
    unmarked_past_count: 0,
  };

  const attendancePct =
    Number(stats.completed_for_attendance) > 0
      ? Math.round(
          (Number(stats.present_count) /
            Number(stats.completed_for_attendance)) *
            100,
        )
      : 0;
  const totalHours =
    Math.round((Number(stats.total_minutes) / 60) * 10) / 10;

  const hasMoreUpcoming = upcoming.length > 30;
  const visibleUpcoming = upcoming.slice(0, 30);
  const hasMorePast = past.length > 40;
  const visiblePast = past.slice(0, 40);
  const hasMoreInvoices = invoices.length > 30;
  const visibleInvoices = invoices.slice(0, 30);
  const hasMoreNotes = notes.length > 30;
  const visibleNotes = notes.slice(0, 30);
  const hasMoreClassNotes = classNotes.length > 30;
  const visibleClassNotes = classNotes.slice(0, 30);
  const hasMoreReports = classReports.length > 30;
  const visibleReports = classReports.slice(0, 30);

  const classroom = {
    totalPosts: Number(classroomRow?.total_posts ?? 0),
    workPosts: Number(classroomRow?.work_posts ?? 0),
    submittedCount: Number(classroomRow?.submitted_count ?? 0),
    ungradedCount: Number(classroomRow?.ungraded_count ?? 0),
    overdueCount: Number(classroomRow?.overdue_count ?? 0),
  };

  const billing = {
    paidTotal: Number(billingRow?.paid_total ?? 0),
    outstandingTotal: Number(billingRow?.outstanding_total ?? 0),
    draftTotal: Number(billingRow?.draft_total ?? 0),
    overdueInvoices: Number(billingRow?.overdue_invoices ?? 0),
    unbilledLessons: Number(billingRow?.unbilled_lessons ?? 0),
  };

  const chat = {
    unreadCount: Number(familyChatRow?.unread_count ?? 0),
    totalMessages: Number(familyChatRow?.total_messages ?? 0),
    lastMessageAt: familyChatRow?.last_message_at ?? null,
  };

  const reviewStats = {
    completedAttempts: Number(reviewStatsRow?.completed_attempts ?? 0),
    passedCheckpoints: Number(reviewStatsRow?.passed_checkpoints ?? 0),
    avgScorePct:
      reviewStatsRow?.avg_score_pct !== null &&
      reviewStatsRow?.avg_score_pct !== undefined
        ? Number(reviewStatsRow.avg_score_pct)
        : null,
    lastPlayedAt: reviewStatsRow?.last_played_at ?? null,
  };

  const diagMeta = diagnosticStatusMeta(diagnosticRow?.status);
  const sharedDocsCount = Number(sharedDocsRow?.doc_count ?? 0);
  const unmarkedPastCount = Number(stats.unmarked_past_count);

  // Actionable attention items for this specific student
  const attentionItems: Array<{
    key: string;
    label: string;
    detail: string;
    href?: string;
    tabTarget?: StudentTabId;
    tone: "amber" | "teal" | "red";
  }> = [];

  if (pendingReschedules.length > 0) {
    attentionItems.push({
      key: "reschedules",
      label: `${pendingReschedules.length} reschedule request${pendingReschedules.length === 1 ? "" : "s"} pending`,
      detail: `Preferred: ${fmtDateTime(pendingReschedules[0].preferred_time_1)}`,
      href: "/requests",
      tone: "amber",
    });
  }
  if (unmarkedPastCount > 0) {
    attentionItems.push({
      key: "unmarked",
      label: `${unmarkedPastCount} past lesson${unmarkedPastCount === 1 ? "" : "s"} unmarked`,
      detail: "Record attendance & completion status",
      tabTarget: "classes",
      tone: "amber",
    });
  }
  if (missingReports.length > 0) {
    attentionItems.push({
      key: "reports",
      label: `${missingReports.length} completed lesson${missingReports.length === 1 ? "" : "s"} missing report`,
      detail: `Latest: ${fmtDateTime(missingReports[0].scheduled_at)}`,
      tabTarget: "reports",
      tone: "teal",
    });
  }
  if (classroom.ungradedCount > 0) {
    attentionItems.push({
      key: "ungraded",
      label: `${classroom.ungradedCount} submission${classroom.ungradedCount === 1 ? "" : "s"} to grade`,
      detail: "Student work turned in on Classroom",
      href: `/classroom/${id}`,
      tone: "teal",
    });
  }
  if (classroom.overdueCount > 0) {
    attentionItems.push({
      key: "overdue-work",
      label: `${classroom.overdueCount} overdue assignment${classroom.overdueCount === 1 ? "" : "s"}`,
      detail: "Due date passed without submission",
      href: `/classroom/${id}`,
      tone: "red",
    });
  }
  if (chat.unreadCount > 0) {
    attentionItems.push({
      key: "chat",
      label: `${chat.unreadCount} unread Family Chat message${chat.unreadCount === 1 ? "" : "s"}`,
      detail: "Open tutor–student–parent thread",
      href: `/chats/${id}`,
      tone: "teal",
    });
  }
  if (billing.overdueInvoices > 0) {
    attentionItems.push({
      key: "overdue-inv",
      label: `${billing.overdueInvoices} overdue invoice${billing.overdueInvoices === 1 ? "" : "s"}`,
      detail: `${currency(billing.outstandingTotal, currencySymbol)} unpaid balance`,
      tabTarget: "invoices",
      tone: "red",
    });
  } else if (billing.unbilledLessons > 0) {
    attentionItems.push({
      key: "unbilled",
      label: `${billing.unbilledLessons} unbilled completed lesson${billing.unbilledLessons === 1 ? "" : "s"}`,
      detail: "Ready to add to a monthly invoice",
      tabTarget: "invoices",
      tone: "amber",
    });
  }
  if (diagnosticRow?.status === "submitted") {
    attentionItems.push({
      key: "diagnostic-lock",
      label: "Diagnostic submitted · Needs tutor lock",
      detail: "Review answers and publish readiness report",
      href: `/diagnostics/${id}`,
      tone: "teal",
    });
  }

  const nextLesson = visibleUpcoming[0] ?? null;

  // Panel 1: Overview (no Class Reports or Running Notes duplicated!)
  const overviewPanel = (
    <div className="space-y-6">
      {/* Attention Strip */}
      {attentionItems.length > 0 ? (
        <section aria-label="Items needing attention">
          <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Needs Attention ({attentionItems.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {attentionItems.map((item) => {
              const toneClass =
                item.tone === "red"
                  ? "border-red-200 bg-red-50/70 hover:border-red-300"
                  : item.tone === "amber"
                    ? "border-amber-200 bg-amber-50/70 hover:border-amber-300"
                    : "border-primary/25 bg-secondary/65 hover:border-primary/45";
              const inner = (
                <>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                  <ArrowRight
                    size={15}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </>
              );
              return item.tabTarget ? (
                <button
                  key={item.key}
                  type="button"
                  data-student-tab={item.tabTarget}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${toneClass}`}
                >
                  {inner}
                </button>
              ) : (
                <Link
                  key={item.key}
                  href={item.href!}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${toneClass}`}
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-medium text-emerald-900">
          <CheckCircle2
            size={16}
            className="shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          All caught up — attendance, reports, grading, and invoices are up to
          date for {student.name}.
        </div>
      )}

      {/* Asymmetric 2-Column Schedule & Syllabus Focus */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Regular Weekly Schedule + Next Upcoming Class */}
        <Card className="border shadow-none lg:col-span-7">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar size={18} className="text-primary" aria-hidden="true" />
                Schedule &amp; Regular Slot
              </CardTitle>
              <button
                type="button"
                data-student-tab="classes"
                className="cursor-pointer text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                All classes ({Number(stats.total_classes)}) →
              </button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Recurring Weekly Series */}
            <div className="rounded-lg border border-border bg-muted/25 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Repeat2 size={13} className="text-primary" aria-hidden="true" />
                  Regular Tuition Slot
                </span>
                <Link
                  href="/schedule/recurring"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Manage series
                </Link>
              </div>
              {recurrences.length === 0 ? (
                <p className="mt-1.5 text-sm text-muted-foreground">
                  No active weekly recurring schedule set.
                </p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {recurrences.map((rec) => (
                    <li
                      key={rec.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-foreground"
                    >
                      <span>{formatRecurringSlot(rec)}</span>
                      {rec.location && (
                        <span className="text-xs text-muted-foreground">
                          {rec.location}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Next Upcoming Lesson */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Next Scheduled Lesson
              </p>
              {nextLesson ? (
                <Link
                  href={`/classes/${nextLesson.id}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-primary/25 bg-secondary/45 p-3.5 transition-colors duration-150 hover:bg-secondary/80"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Clock size={16} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground tabular-nums">
                        {fmtDateTime(nextLesson.scheduled_at)}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {nextLesson.duration_minutes} min ·{" "}
                        {nextLesson.subject || student.subject || "Lesson"}
                        {nextLesson.location ? ` · ${nextLesson.location}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {nextLesson.is_trial ? (
                      <Badge variant="outline" className="text-xs">
                        TRIAL
                      </Badge>
                    ) : null}
                    <ArrowRight
                      size={16}
                      className="text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3.5 py-3 text-sm text-muted-foreground">
                  <span>No upcoming classes scheduled.</span>
                  <ScheduleClassDialog
                    students={studentOpts}
                    defaultStudentId={id}
                    trigger={
                      <Button variant="outline" size="sm">
                        <CalendarPlus size={14} aria-hidden="true" />
                        Schedule class
                      </Button>
                    }
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Up Next: Next 2 Lesson Plan Subchapters */}
        <Card className="border shadow-none lg:col-span-5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <BookCheck size={18} className="text-primary" aria-hidden="true" />
                Next Lesson Plan Focus
              </CardTitle>
              <button
                type="button"
                data-student-tab="progress"
                className="cursor-pointer text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Full plan →
              </button>
            </div>
            <CardDescription>
              {studentLessonPlan.form
                ? `Tingkatan ${studentLessonPlan.form} · ${studentLessonPlan.completedCount}/${studentLessonPlan.totalCount} subchapters covered (${studentLessonPlan.progressPct}%)`
                : "Set grade level to Form 1–5 to auto-track textbook subchapters"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!studentLessonPlan.form ? (
              <p className="rounded-lg border border-dashed border-border px-3.5 py-4 text-xs text-muted-foreground">
                Open <strong>Profile &amp; contacts → Edit</strong> and set Grade
                Level to <strong>Form 1–5</strong> to populate KSSM subchapters.
              </p>
            ) : studentLessonPlan.nextSubchapters.length === 0 ? (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3.5 py-3 text-xs font-semibold text-emerald-900">
                <CheckCircle2
                  size={16}
                  className="shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                All {studentLessonPlan.totalCount} textbook subchapters covered!
              </div>
            ) : (
              <div className="space-y-2.5">
                {studentLessonPlan.nextSubchapters.map((sub, idx) => (
                  <div
                    key={sub.id}
                    className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/25 p-3 text-xs"
                  >
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-primary tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">
                        <span className="font-mono text-primary">
                          {sub.code}
                        </span>{" "}
                        {sub.titleMs}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        Bab {sub.chapterNumber}: {sub.chapterTitleMs}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 4 Deep Student Data Point Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. Attendance & Hours Taught */}
        <Card className="border shadow-none">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                Attendance &amp; Hours
              </span>
              <TrendingUp size={16} className="text-primary" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground tabular-nums">
              {attendancePct}%
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                · {totalHours} hrs
              </span>
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
              {Number(stats.present_count)} present ·{" "}
              {Number(stats.absent_count)} absent ·{" "}
              {Number(stats.canceled_classes)} canceled
            </p>
          </CardContent>
        </Card>

        {/* 2. Syllabus & Review Quest Mastery */}
        <Card className="border shadow-none">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                Syllabus &amp; Review Quest
              </span>
              <Compass size={16} className="text-primary" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground tabular-nums">
              {studentLessonPlan.form ? `${studentLessonPlan.progressPct}%` : "—"}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                · {reviewStats.passedCheckpoints} quest
                {reviewStats.passedCheckpoints === 1 ? "" : "s"} passed
              </span>
            </p>
            <p className="mt-1.5 truncate text-xs text-muted-foreground tabular-nums">
              {reviewStats.avgScorePct !== null
                ? `Quest avg ${reviewStats.avgScorePct}%${topMisconceptions[0] ? ` · Focus: ${topMisconceptions[0].misconception}` : ""}`
                : "No Review Quest attempts completed yet"}
            </p>
          </CardContent>
        </Card>

        {/* 3. Actual School Exam & Classroom Homework */}
        <Card className="border shadow-none">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                School Exam &amp; Classwork
              </span>
              <Award size={16} className="text-primary" aria-hidden="true" />
            </div>
            {studentExamSummary.stats.latestPct !== null ? (
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                  {studentExamSummary.stats.latestPct}%
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
                  {studentExamSummary.stats.latestGrade}
                </span>
                {studentExamSummary.stats.latestDeltaPct !== null &&
                  studentExamSummary.stats.latestDeltaPct !== 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums ${
                        studentExamSummary.stats.latestDeltaPct > 0
                          ? "text-emerald-700"
                          : "text-red-700"
                      }`}
                    >
                      {studentExamSummary.stats.latestDeltaPct > 0 ? (
                        <>
                          <TrendingUp size={12} aria-hidden="true" />+
                          {studentExamSummary.stats.latestDeltaPct}%
                        </>
                      ) : (
                        <>
                          <TrendingDown size={12} aria-hidden="true" />
                          {studentExamSummary.stats.latestDeltaPct}%
                        </>
                      )}
                    </span>
                  )}
              </div>
            ) : (
              <p className="mt-2 text-lg font-semibold text-muted-foreground">
                No exams logged
              </p>
            )}
            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
              Classwork: {classroom.submittedCount}/{classroom.workPosts} turned
              in
              {classroom.overdueCount > 0
                ? ` · ${classroom.overdueCount} overdue`
                : ""}
            </p>
          </CardContent>
        </Card>

        {/* 4. Billing, Outstanding Balance & Unbilled Lessons */}
        <Card className="border shadow-none">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                Billing &amp; Balance
              </span>
              <Wallet size={16} className="text-primary" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground tabular-nums">
              {currency(billing.paidTotal, currencySymbol)}
              <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                paid
              </span>
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
              {billing.outstandingTotal > 0 ? (
                <span className="font-semibold text-amber-700">
                  {currency(billing.outstandingTotal, currencySymbol)} unpaid
                </span>
              ) : (
                "0 unpaid"
              )}
              {" · "}
              {billing.unbilledLessons} unbilled lesson
              {billing.unbilledLessons === 1 ? "" : "s"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Connected Student Workspaces Bar */}
      <section aria-label="Connected student workspaces">
        <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Connected Workspaces
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Link
            href={`/classroom/${id}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <BookOpen size={15} className="text-primary" aria-hidden="true" />
                Classroom
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">
                {classroom.totalPosts} post{classroom.totalPosts === 1 ? "" : "s"}
                {classroom.ungradedCount > 0
                  ? ` · ${classroom.ungradedCount} to grade`
                  : ""}
              </p>
            </div>
            <ArrowRight size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            href={`/chats/${id}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <MessageCircle size={15} className="text-primary" aria-hidden="true" />
                Family Chat
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">
                {chat.unreadCount > 0
                  ? `${chat.unreadCount} unread`
                  : `${chat.totalMessages} message${chat.totalMessages === 1 ? "" : "s"}`}
              </p>
            </div>
            <ArrowRight size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            href={`/review/${id}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <Compass size={15} className="text-primary" aria-hidden="true" />
                Review Quest
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">
                {reviewStats.passedCheckpoints} passed
                {reviewStats.lastPlayedAt
                  ? ` · ${fmtDate(reviewStats.lastPlayedAt)}`
                  : ""}
              </p>
            </div>
            <ArrowRight size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            href={`/diagnostics/${id}`}
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <ClipboardCheck size={15} className="text-primary" aria-hidden="true" />
                ASK Diagnostic
              </p>
              <p className="mt-1">
                <span
                  className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${diagMeta.badgeClass}`}
                >
                  {diagMeta.label}
                </span>
              </p>
            </div>
            <ArrowRight size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            href="/documents"
            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors duration-150 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <FileSpreadsheet size={15} className="text-primary" aria-hidden="true" />
                Shared Docs
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">
                {sharedDocsCount} doc{sharedDocsCount === 1 ? "" : "s"} / sheet
                {sharedDocsCount === 1 ? "" : "s"}
              </p>
            </div>
            <ArrowRight size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );

  // Panel 2: Classes
  const classesPanel = (
    <div className="space-y-6">
      {pendingReschedules.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/75 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-amber-950">
              {pendingReschedules.length} pending reschedule request
              {pendingReschedules.length === 1 ? "" : "s"}
            </p>
            <p className="text-xs text-amber-800">
              Preferred slot: {fmtDateTime(pendingReschedules[0].preferred_time_1)}
              {pendingReschedules[0].reason
                ? ` · "${pendingReschedules[0].reason}"`
                : ""}
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/requests">Review requests</Link>
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card className="border shadow-none">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar size={18} className="text-primary" aria-hidden="true" />
                  Upcoming Classes
                </CardTitle>
                <CardDescription>Confirmed scheduled lessons</CardDescription>
              </div>
              {visibleUpcoming.length > 0 && (
                <Badge variant="secondary" className="text-xs tabular-nums">
                  {visibleUpcoming.length}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {visibleUpcoming.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Calendar size={32} className="mx-auto mb-2 opacity-40" aria-hidden="true" />
                <p className="text-sm">None scheduled</p>
                <ScheduleClassDialog
                  students={studentOpts}
                  defaultStudentId={id}
                  trigger={
                    <Button variant="outline" size="sm" className="mt-3">
                      <CalendarPlus size={14} aria-hidden="true" /> Schedule a
                      class
                    </Button>
                  }
                />
              </div>
            ) : (
              <div className="space-y-2">
                {visibleUpcoming.map((c) => (
                  <Link key={c.id} href={`/classes/${c.id}`} className="block">
                    <div className="flex items-center gap-3 rounded-lg border border-border/60 p-3 transition-colors duration-150 hover:bg-secondary/60">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-secondary">
                        <Clock size={16} className="text-primary" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium tabular-nums">
                          {fmtDateTime(c.scheduled_at)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {c.duration_minutes} min ·{" "}
                          {c.subject || student.subject || "Lesson"}
                          {c.location ? ` · ${c.location}` : ""}
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        {c.is_trial ? (
                          <Badge variant="outline" className="text-xs">
                            TRIAL
                          </Badge>
                        ) : null}
                        <Badge variant="secondary" className="text-xs">
                          scheduled
                        </Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
          {hasMoreUpcoming && (
            <ArchiveLink
              href={`/students/${id}/history?section=upcoming`}
              label="View full upcoming schedule archive"
            />
          )}
        </Card>

        <Card className="border shadow-none">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600"
                    aria-hidden="true"
                  />
                  Past Classes
                </CardTitle>
                <CardDescription>
                  Attendance &amp; completion history
                </CardDescription>
              </div>
              {visiblePast.length > 0 && (
                <Badge variant="secondary" className="text-xs tabular-nums">
                  {visiblePast.length}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {visiblePast.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <BookOpen size={32} className="mx-auto mb-2 opacity-40" aria-hidden="true" />
                <p className="text-sm">No past classes yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {visiblePast.map((c) => (
                  <Link key={c.id} href={`/classes/${c.id}`} className="block">
                    <div
                      className={`flex items-center gap-3 rounded-lg border border-border/60 p-3 transition-colors duration-150 hover:bg-secondary/50 ${
                        c.status === "canceled" ? "opacity-65" : ""
                      }`}
                    >
                      <div
                        className={`flex size-9 items-center justify-center rounded-lg ${
                          lessonStatus(c.status, c.attendance).iconClassName
                        }`}
                      >
                        {c.status === "completed" ? (
                          <CheckCircle2 size={16} aria-hidden="true" />
                        ) : (
                          <XCircle size={16} aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-sm font-medium tabular-nums ${
                            c.status === "canceled" ? "line-through" : ""
                          }`}
                        >
                          {fmtDateTime(c.scheduled_at)}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {c.duration_minutes} min · {c.attendance || "unmarked"}
                          {c.cancel_reason ? ` · ${c.cancel_reason}` : ""}
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        {c.is_trial ? (
                          <Badge variant="outline" className="text-xs">
                            TRIAL
                          </Badge>
                        ) : null}
                        <LessonStatusBadge
                          status={c.status}
                          attendance={c.attendance}
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
          {hasMorePast && (
            <ArchiveLink
              href={`/students/${id}/history?section=classes`}
              label="View full past lessons archive"
            />
          )}
        </Card>
      </div>
    </div>
  );

  // Panel 3: Progress (Lesson Plan + Review Quest & Diagnostic + Actual Exam Marks at bottom)
  const progressPanel = (
    <div className="space-y-6">
      <StudentLessonPlanCard plan={studentLessonPlan} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="border shadow-none">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Compass size={18} className="text-primary" aria-hidden="true" />
                  Review Quest Mastery
                </CardTitle>
                <CardDescription className="mt-1">
                  Interactive KSSM checkpoint quizzes &amp; misconception diagnostics
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/review/${id}`}>Open analytics</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-lg border border-border bg-muted/25 p-2.5">
                <p className="text-lg font-bold text-foreground tabular-nums">
                  {reviewStats.passedCheckpoints}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Checkpoints passed
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-2.5">
                <p className="text-lg font-bold text-foreground tabular-nums">
                  {reviewStats.avgScorePct !== null
                    ? `${reviewStats.avgScorePct}%`
                    : "—"}
                </p>
                <p className="text-[11px] text-muted-foreground">Avg accuracy</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/25 p-2.5">
                <p className="text-lg font-bold text-foreground tabular-nums">
                  {reviewStats.completedAttempts}
                </p>
                <p className="text-[11px] text-muted-foreground">Attempts</p>
              </div>
            </div>
            {topMisconceptions.length > 0 && (
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Top Recorded Misconceptions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {topMisconceptions.map((m) => (
                    <span
                      key={m.misconception}
                      className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900"
                    >
                      {m.misconception} ({m.hits}×)
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border shadow-none">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ClipboardCheck
                    size={18}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  ASK Readiness Diagnostic
                </CardTitle>
                <CardDescription className="mt-1">
                  One-time baseline diagnostic assessment &amp; tutor readiness lock
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/diagnostics/${id}`}>Open diagnostic</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/25 px-3.5 py-3">
              <span className="text-xs font-medium text-muted-foreground">
                Current Status
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${diagMeta.badgeClass}`}
              >
                {diagMeta.label}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {diagnosticRow?.locked_at
                ? `Report locked on ${fmtDate(diagnosticRow.locked_at)}.`
                : diagnosticRow?.submitted_at
                  ? `Submitted on ${fmtDate(diagnosticRow.submitted_at)} — ready for tutor review and lock.`
                  : "Activate or review this student's baseline diagnostic from the diagnostic workspace."}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Actual School Exam Marks & Progress */}
      <div id="exams">
        <StudentExamTrackerCard
          summary={studentExamSummary}
          defaultSubject={student.subject}
        />
      </div>
    </div>
  );

  // Panel 4: Notes (Running Notes + Class Notes & Whiteboards including student live notes)
  const notesPanel = (
    <div className="space-y-6">
      {/* Running Notes */}
      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <MessageSquare size={18} className="text-primary" aria-hidden="true" />
            Running Notes
          </CardTitle>
          <CardDescription>
            Session-by-session observations about this student
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={addStudentNote.bind(null, id)} className="mb-4">
            <FormBusy />
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label htmlFor="student-running-note" className="sr-only">
                  Running note
                </label>
                <Textarea
                  id="student-running-note"
                  name="content"
                  rows={2}
                  required
                  placeholder="Add a note about this student..."
                  className="resize-none"
                />
              </div>
              <Button type="submit" size="sm" className="mb-0.5">
                Add note
              </Button>
            </div>
          </form>
          <NotesTable
            notes={visibleNotes}
            studentId={id}
            deleteAction={deleteStudentNote}
          />
        </CardContent>
        {hasMoreNotes && (
          <ArchiveLink
            href={`/students/${id}/history?section=running-notes`}
            label="View all running notes"
          />
        )}
      </Card>

      {/* Class Notes & Whiteboards */}
      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <StickyNote size={18} className="text-primary" aria-hidden="true" />
            Class Notes &amp; Whiteboards
          </CardTitle>
          <CardDescription>
            Teacher &amp; student live lesson notes plus lesson whiteboards
          </CardDescription>
        </CardHeader>
        <CardContent>
          {visibleClassNotes.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <StickyNote
                size={32}
                className="mx-auto mb-2 opacity-40"
                aria-hidden="true"
              />
              <p className="text-sm">No class notes or whiteboards yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <TableExplorer>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="w-48 px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Date
                      </th>
                      <th className="w-36 px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Subject
                      </th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Notes &amp; Board
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleClassNotes.map((cn) => (
                      <tr
                        key={cn.id}
                        className="border-b border-border/50 transition-colors hover:bg-secondary/40"
                      >
                        <td className="whitespace-nowrap px-3 py-2.5 text-muted-foreground tabular-nums">
                          <Link
                            href={`/classes/${cn.id}`}
                            className="hover:text-primary hover:underline"
                          >
                            {fmtDateTime(cn.scheduled_at)}
                          </Link>
                        </td>
                        <td className="px-3 py-2.5 text-foreground">
                          {cn.subject || student.subject || "Lesson"}
                        </td>
                        <td className="space-y-2 whitespace-pre-line px-3 py-2.5 text-foreground">
                          {cn.teacher_content &&
                            cn.teacher_content.trim() !== "" && (
                              <div>
                                <span className="mb-1 inline-block rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                  Tutor note
                                </span>
                                <RichText content={cn.teacher_content} />
                              </div>
                            )}
                          {cn.student_content &&
                            cn.student_content.trim() !== "" && (
                              <div className="rounded-md border border-border bg-muted/25 p-2.5">
                                <span className="mb-1 inline-block rounded-sm bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-800">
                                  Student note
                                </span>
                                <RichText content={cn.student_content} />
                              </div>
                            )}
                          {cn.has_whiteboard === 1 && (
                            <Link
                              href={"/meeting/" + cn.id + "/whiteboard"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block font-medium text-primary hover:underline"
                            >
                              Open lesson whiteboard ↗
                            </Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableExplorer>
            </div>
          )}
        </CardContent>
        {hasMoreClassNotes && (
          <ArchiveLink
            href={`/students/${id}/history?section=notes`}
            label="View all class notes"
          />
        )}
      </Card>
    </div>
  );

  // Panel 5: Reports
  const reportsPanel = (
    <div className="space-y-6">
      {missingReports.length > 0 && (
        <Card className="border-primary/25 bg-secondary/40 shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-foreground">
              Completed lessons missing a report ({missingReports.length})
            </CardTitle>
            <CardDescription className="text-xs">
              Open a lesson to write its post-class evaluation and update lesson
              plan subchapters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {missingReports.map((m) => (
                <Link
                  key={m.id}
                  href={`/classes/${m.id}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors duration-150 hover:border-primary/50 hover:text-primary"
                >
                  <FileText size={13} className="text-primary" aria-hidden="true" />
                  <span className="tabular-nums">
                    {fmtDateTime(m.scheduled_at)}
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText size={18} className="text-primary" aria-hidden="true" />
            Class Reports
          </CardTitle>
          <CardDescription>
            Post-lesson evaluations, homework &amp; ratings
          </CardDescription>
        </CardHeader>
        <CardContent>
          {visibleReports.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <FileText
                size={32}
                className="mx-auto mb-2 opacity-40"
                aria-hidden="true"
              />
              <p className="text-sm">No class reports yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <TableExplorer>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="whitespace-nowrap px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Date
                      </th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Topics
                      </th>
                      <th className="px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Rating
                      </th>
                      <th className="w-10 px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleReports.map((r) => (
                      <ReportRow
                        key={r.id}
                        report={r}
                        defaultSubject={student.subject || "Lesson"}
                      />
                    ))}
                  </tbody>
                </table>
              </TableExplorer>
            </div>
          )}
        </CardContent>
        {hasMoreReports && (
          <ArchiveLink
            href={`/students/${id}/history?section=reports`}
            label="View all reports"
          />
        )}
      </Card>
    </div>
  );

  // Panel 6: Invoices
  const invoicesPanel = (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">Total Paid</p>
          <p className="mt-1 text-xl font-bold text-emerald-700 tabular-nums">
            {currency(billing.paidTotal, currencySymbol)}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Outstanding / Overdue
          </p>
          <p className="mt-1 text-xl font-bold text-foreground tabular-nums">
            {currency(billing.outstandingTotal, currencySymbol)}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Draft Invoices
          </p>
          <p className="mt-1 text-xl font-bold text-foreground tabular-nums">
            {currency(billing.draftTotal, currencySymbol)}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Unbilled Lessons
          </p>
          <p className="mt-1 text-xl font-bold text-foreground tabular-nums">
            {billing.unbilledLessons}
          </p>
        </div>
      </div>

      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <Receipt size={18} className="text-primary" aria-hidden="true" />
                Invoices
              </CardTitle>
              <CardDescription>
                Billing statements and payment status for {student.name}
              </CardDescription>
            </div>
            <CardAction>
              <GenerateInvoiceDialog
                students={studentOpts}
                defaultStudentId={id}
                trigger={
                  <Button variant="secondary" size="sm">
                    <Receipt size={14} aria-hidden="true" /> Generate invoice
                  </Button>
                }
              />
            </CardAction>
          </div>
        </CardHeader>
        <CardContent>
          {visibleInvoices.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <Receipt
                size={32}
                className="mx-auto mb-2 opacity-40"
                aria-hidden="true"
              />
              <p className="text-sm">No invoices yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {visibleInvoices.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/invoices/${inv.id}`}
                  className="block"
                >
                  <div className="flex items-center gap-3 rounded-lg border border-border/60 p-3 transition-colors duration-150 hover:bg-secondary/50">
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg ${
                        inv.status === "paid"
                          ? "bg-emerald-50"
                          : inv.status === "overdue"
                            ? "bg-red-50"
                            : "bg-secondary"
                      }`}
                    >
                      {inv.status === "paid" ? (
                        <CheckCircle2
                          size={16}
                          className="text-emerald-600"
                          aria-hidden="true"
                        />
                      ) : inv.status === "overdue" ? (
                        <AlertCircle
                          size={16}
                          className="text-red-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <FileText
                          size={16}
                          className="text-primary"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium tabular-nums">
                        {inv.invoice_number}
                      </div>
                      <div className="text-xs text-muted-foreground tabular-nums">
                        {fmtDate(inv.period_start)} — {fmtDate(inv.period_end)}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-sm font-semibold tabular-nums">
                        {currency(Number(inv.total_amount), currencySymbol)}
                      </div>
                      <Badge
                        variant={statusVariant(inv.status)}
                        className="text-xs"
                      >
                        {inv.status}
                      </Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
        {hasMoreInvoices && (
          <ArchiveLink
            href={`/students/${id}/history?section=invoices`}
            label="View all invoices"
          />
        )}
      </Card>
    </div>
  );

  return (
    <>
      <PageHeader
        title={
          <span className="inline-flex flex-wrap items-center gap-2.5">
            <span>{student.name}</span>
            {!student.active && (
              <Badge className="border-0 bg-red-100 text-xs font-semibold text-red-700 hover:bg-red-100">
                Inactive
              </Badge>
            )}
          </span>
        }
        subtitle={`${student.subject || "General"}${student.grade_level ? " · " + student.grade_level : ""} · ${currency(Number(student.hourly_rate), currencySymbol)}/hr`}
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <StudentProfileContactsDialog
              student={student}
              shareToken={shareTokenRow?.token ?? null}
              lastPortalLoginAt={portalLoginRow?.last_login_at ?? null}
            />
            <ScheduleClassDialog
              students={studentOpts}
              defaultStudentId={id}
            />
          </div>
        }
      />

      <StudentDetailTabs
        studentId={id}
        initialTab={initialTab}
        badges={{
          classes: visibleUpcoming.length,
          reports: missingReports.length > 0 ? missingReports.length : undefined,
          invoices:
            billing.overdueInvoices > 0 ? billing.overdueInvoices : undefined,
        }}
        panels={{
          overview: overviewPanel,
          classes: classesPanel,
          progress: progressPanel,
          notes: notesPanel,
          reports: reportsPanel,
          invoices: invoicesPanel,
        }}
      />
    </>
  );
}

function ArchiveLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="border-t border-border px-6 py-3.5">
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        {label} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  );
}

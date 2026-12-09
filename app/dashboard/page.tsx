import { getInitials } from "@/lib/initials";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  RefreshCw,
  FileText,
  CircleHelp,
  ClipboardCheck,
  CheckCircle2,
  BookCheck,
} from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { queryAll, queryOne } from "@/lib/db";
import { getDashboardLessonPlans } from "@/lib/lesson-plans";
import {
  businessDateTime,
  nextDate,
} from "@/lib/domain/business-time";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { DashboardQuickActions } from "@/components/dashboard-actions";
import { LessonStatusBadge } from "@/components/lesson-status-badge";
import { Badge } from "@/components/ui/badge";
import { fmtDateTime, fmtTime } from "@/lib/format";
import type { ClassWithStudent } from "@/lib/types";
export const dynamic = "force-dynamic";
export default async function DashboardPage() {
  await requireAdminPage();
  const now = new Date(),
    iso = now.toISOString(),
    localDay = new Date(now.getTime() + 8 * 3600000).toISOString().slice(0, 10),
    dayStart = businessDateTime(`${localDay}T00:00`),
    dayEnd = businessDateTime(`${nextDate(localDay, 1)}T00:00`);
  const [
    students,
    classes,
    upcoming,
    needsReport,
    stats,
    pendingRequests,
    pendingRequestList,
    unmarked,
    ungradedList,
    attentionCounts,
    lessonPlans,
  ] = await Promise.all([
    queryAll<{ id: number; name: string; subject: string | null }>(
      "SELECT id,name,subject FROM students WHERE active=1 ORDER BY name",
    ),
    queryAll<ClassWithStudent>(
      "SELECT c.*,s.name AS student_name,s.hourly_rate FROM classes c JOIN students s ON s.id=c.student_id WHERE julianday(c.scheduled_at)>=julianday(?) AND julianday(c.scheduled_at)<julianday(?) ORDER BY julianday(c.scheduled_at) LIMIT 5",
      [dayStart, dayEnd],
    ),
    queryAll<ClassWithStudent>(
      "SELECT c.*,s.name AS student_name,s.hourly_rate FROM classes c JOIN students s ON s.id=c.student_id WHERE c.status='scheduled' AND julianday(c.scheduled_at)>=julianday(?) ORDER BY julianday(c.scheduled_at) LIMIT 5",
      [iso],
    ),
    queryAll<ClassWithStudent>(
      "SELECT c.*,s.name AS student_name,s.hourly_rate FROM classes c JOIN students s ON s.id=c.student_id LEFT JOIN reports r ON r.class_id=c.id WHERE c.status='completed' AND c.attendance IN ('present','late') AND julianday(c.scheduled_at)<julianday(?) AND r.id IS NULL ORDER BY julianday(c.scheduled_at) DESC LIMIT 5",
      [iso],
    ),
    queryOne<{
      today_classes: number;
      upcoming: number;
    }>(
      "SELECT SUM(CASE WHEN julianday(scheduled_at)>=julianday(?) AND julianday(scheduled_at)<julianday(?) THEN 1 ELSE 0 END) AS today_classes,SUM(CASE WHEN status='scheduled' AND julianday(scheduled_at)>=julianday(?) THEN 1 ELSE 0 END) AS upcoming FROM classes",
      [dayStart, dayEnd, iso],
    ),
    queryOne<{ count: number }>(
      "SELECT COUNT(*) AS count FROM reschedule_requests WHERE status='pending'",
    ),
    queryAll<{
      id: number;
      student_name: string;
      preferred_time_1: string;
      reason: string | null;
    }>(
      "SELECT r.id, s.name AS student_name, r.preferred_time_1, r.reason FROM reschedule_requests r JOIN students s ON s.id=r.student_id WHERE r.status='pending' ORDER BY r.created_at DESC, r.id DESC LIMIT 5",
    ),
    queryAll<ClassWithStudent>(
      "SELECT c.*,s.name AS student_name,s.hourly_rate FROM classes c JOIN students s ON s.id=c.student_id WHERE c.status='scheduled' AND julianday(c.scheduled_at)<julianday(?) ORDER BY julianday(c.scheduled_at) DESC LIMIT 5",
      [iso],
    ),
    queryAll<{
      id: number;
      post_id: number;
      student_id: number;
      submitted_at: string;
      post_title: string;
      student_name: string;
    }>(
      "SELECT s.id, s.post_id, s.student_id, s.submitted_at, p.title AS post_title, st.name AS student_name FROM submissions s JOIN posts p ON p.id=s.post_id JOIN students st ON st.id=s.student_id WHERE p.type IN ('assignment','quiz') AND s.grade IS NULL AND s.graded_at IS NULL ORDER BY s.submitted_at DESC, s.id DESC LIMIT 5",
    ),
    queryOne<{ reports: number; unmarked: number; ungraded: number }>(
      `SELECT
        (SELECT COUNT(*) FROM classes c LEFT JOIN reports r ON r.class_id=c.id WHERE c.status='completed' AND c.attendance IN ('present','late') AND julianday(c.scheduled_at)<julianday(?) AND r.id IS NULL) AS reports,
        (SELECT COUNT(*) FROM classes WHERE status='scheduled' AND julianday(scheduled_at)<julianday(?)) AS unmarked,
        (SELECT COUNT(*) FROM submissions s JOIN posts p ON p.id=s.post_id WHERE p.type IN ('assignment','quiz') AND s.grade IS NULL AND s.graded_at IS NULL) AS ungraded`,
      [iso, iso],
    ),
    getDashboardLessonPlans(iso),
  ]);
  const pendingCount = Number(pendingRequests?.count ?? 0),
    reportCount = Number(attentionCounts?.reports ?? 0),
    unmarkedCount = Number(attentionCounts?.unmarked ?? 0),
    ungradedCount = Number(attentionCounts?.ungraded ?? 0),
    caughtUp = !pendingCount && !reportCount && !unmarkedCount && !ungradedCount;
  return (
    <>
      <section className="dashboard-intro page-heading mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <p className="eyebrow">Your teaching day</p>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Here’s what’s happening today, and what needs your attention.
          </p>
          <p className="mt-1.5 text-xs font-medium text-muted-foreground tabular-nums">
            {new Intl.DateTimeFormat("en-MY", {
              timeZone: "Asia/Kuala_Lumpur",
              dateStyle: "full",
            }).format(now)}
          </p>
        </div>
        <DashboardQuickActions students={students} />
      </section>
      <Card id="needs-attention" className="mb-6 scroll-mt-20">
        <CardHeader>
          <CardTitle>Needs Your Attention</CardTitle>
          <CardDescription>Teaching tasks ready for your next step</CardDescription>
        </CardHeader>
        <CardContent>
          {caughtUp ? (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200/70 bg-emerald-50/80 p-5 text-emerald-900">
              <CheckCircle2 size={22} className="shrink-0 text-emerald-700" aria-hidden="true" />
              <p className="font-medium">You&apos;re all caught up!</p>
            </div>
          ) : (
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {reportCount > 0 && (
                <div className="flex flex-col rounded-xl border border-border bg-background/40 p-4">
                  <div className="flex items-center gap-2.5">
                    <FileText size={19} className="shrink-0 text-amber-700" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold">Reports to write</span>
                    <Badge className="bg-amber-100 text-amber-900 tabular-nums">{reportCount}</Badge>
                  </div>
                  <div className="mt-3 divide-y divide-border/60">
                    {needsReport.map((c) => (
                      <Link
                        key={c.id}
                        href={`/classes/${c.id}?report=true`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors duration-150 hover:text-primary"
                      >
                        <span className="min-w-0">
                          <strong className="block truncate">{c.student_name}</strong>
                          <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                            {fmtDateTime(c.scheduled_at)}
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                  {reportCount > 5 && (
                    <Link
                      href="/schedule"
                      className="mt-2 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
                    >
                      Showing 5 of {reportCount} · View schedule →
                    </Link>
                  )}
                </div>
              )}

              {unmarkedCount > 0 && (
                <div className="flex flex-col rounded-xl border border-border bg-background/40 p-4">
                  <div className="flex items-center gap-2.5">
                    <CircleHelp size={19} className="shrink-0 text-blue-700" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold">Unmarked lessons</span>
                    <Badge className="bg-blue-100 text-blue-900 tabular-nums">{unmarkedCount}</Badge>
                  </div>
                  <div className="mt-3 divide-y divide-border/60">
                    {unmarked.map((c) => (
                      <Link
                        key={c.id}
                        href={`/classes/${c.id}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors duration-150 hover:text-primary"
                      >
                        <span className="min-w-0">
                          <strong className="block truncate">{c.student_name}</strong>
                          <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                            {fmtDateTime(c.scheduled_at)}
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                  {unmarkedCount > 5 && (
                    <Link
                      href="/schedule"
                      className="mt-2 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
                    >
                      Showing 5 of {unmarkedCount} · View schedule →
                    </Link>
                  )}
                </div>
              )}

              {pendingCount > 0 && (
                <div className="flex flex-col rounded-xl border border-amber-200/90 bg-amber-50/40 p-4">
                  <div className="flex items-center gap-2.5">
                    <RefreshCw size={19} className="shrink-0 text-amber-700" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold">Review reschedule requests</span>
                    <Badge className="bg-amber-100 text-amber-900 tabular-nums">{pendingCount}</Badge>
                  </div>
                  <div className="mt-3 divide-y divide-amber-200/60">
                    {pendingRequestList.map((req) => (
                      <Link
                        key={req.id}
                        href="/requests"
                        className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors duration-150 hover:text-primary"
                      >
                        <span className="min-w-0">
                          <strong className="block truncate">{req.student_name}</strong>
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground tabular-nums">
                            Requested: {fmtDateTime(req.preferred_time_1)}
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/requests"
                    className="mt-2 inline-flex items-center gap-1 border-t border-amber-200/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
                  >
                    {pendingCount > 5
                      ? `Showing 5 of ${pendingCount} · Open requests →`
                      : "Open all reschedule requests →"}
                  </Link>
                </div>
              )}

              {ungradedCount > 0 && (
                <div className="flex flex-col rounded-xl border border-border bg-background/40 p-4">
                  <div className="flex items-center gap-2.5">
                    <ClipboardCheck size={19} className="shrink-0 text-primary" aria-hidden="true" />
                    <span className="min-w-0 flex-1 font-semibold">Grade student submissions</span>
                    <Badge className="bg-secondary text-primary tabular-nums">{ungradedCount}</Badge>
                  </div>
                  <div className="mt-3 divide-y divide-border/60">
                    {ungradedList.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/classroom/${sub.student_id}/post/${sub.post_id}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors duration-150 hover:text-primary"
                      >
                        <span className="min-w-0">
                          <strong className="block truncate">{sub.student_name}</strong>
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            {sub.post_title}
                          </span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/classroom"
                    className="mt-2 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
                  >
                    {ungradedCount > 5
                      ? `Showing 5 of ${ungradedCount} · Open classroom →`
                      : "Open classroom grading →"}
                  </Link>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
      <Card id="schedule-to-focus" className="mb-6 scroll-mt-20">
        <CardHeader>
          <CardTitle>Schedule to Focus</CardTitle>
          <CardDescription>
            Today’s classes, weekly student lesson plans, and upcoming lessons at a glance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid items-start gap-4 lg:grid-cols-3">
            {/* Column 1: Today's lessons */}
            <div
              id="todays-lessons"
              className="flex flex-col rounded-xl border border-border bg-background/40 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-foreground">Today’s lessons</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    A clear view of your day · Malaysia time
                  </p>
                </div>
                <Badge variant="secondary" className="shrink-0 tabular-nums">
                  {Number(stats?.today_classes ?? classes.length)} lessons
                </Badge>
              </div>

              <div className="mt-3">
                {classes.length ? (
                  <div className="divide-y divide-border/60">
                    {classes.map((c) => (
                      <Link
                        href={`/classes/${c.id}`}
                        key={c.id}
                        className="lesson-row flex min-w-0 items-center gap-3 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="w-14 shrink-0 tabular-nums">
                          <strong className="block text-xs">
                            {fmtTime(c.scheduled_at)}
                          </strong>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            {c.duration_minutes} min
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">
                            {c.student_name}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {c.subject || "Lesson"}
                            {c.location ? ` · ${c.location}` : ""}
                          </p>
                        </div>
                        <LessonStatusBadge
                          status={c.status}
                          attendance={c.attendance}
                        />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-border bg-muted/40 p-6 text-center">
                    <p className="text-sm font-medium text-foreground">
                      No lessons today
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      A little space to plan ahead.
                    </p>
                    <Link
                      href="/schedule"
                      className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground shadow-2xs transition-[border-color,background-color] duration-150 hover:border-primary/40 hover:bg-secondary"
                    >
                      Open schedule <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/schedule"
                className="group mt-3 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
              >
                View full schedule
                <ArrowRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Column 2: Student lesson plans */}
            <div
              id="student-lesson-plans"
              className="flex flex-col rounded-xl border border-border bg-background/40 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-1.5 font-semibold text-foreground">
                    <BookCheck size={17} className="shrink-0 text-primary" aria-hidden="true" />
                    Student lesson plans
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Next 2 unchecked subchapters per student
                  </p>
                </div>
              </div>

              <div className="mt-3">
                {lessonPlans.length === 0 ? (
                  <p className="py-6 text-xs text-muted-foreground">
                    No active students yet. Add a student with Form 1–5 to track their lesson plan.
                  </p>
                ) : (
                  <div className="divide-y divide-border/60">
                    {lessonPlans.map((plan) => (
                      <div
                        key={plan.studentId}
                        className="space-y-2 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <div aria-hidden="true" className="lesson-avatar size-7 text-[11px]">
                              {getInitials(plan.studentName)}
                            </div>
                            <Link
                              href={`/students/${plan.studentId}`}
                              className="truncate text-sm font-semibold text-foreground hover:text-primary hover:underline"
                            >
                              {plan.studentName}
                            </Link>
                          </div>
                          {plan.form ? (
                            <span className="shrink-0 rounded-sm bg-secondary px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-primary">
                              F{plan.form} · {plan.completedCount}/{plan.totalCount}
                            </span>
                          ) : (
                            <Link
                              href={`/students/${plan.studentId}`}
                              className="shrink-0 rounded-sm bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-900 hover:underline"
                            >
                              Set Form
                            </Link>
                          )}
                        </div>

                        {plan.nextClass && (
                          <Link
                            href={`/classes/${plan.nextClass.id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-primary"
                          >
                            <CalendarDays size={11} aria-hidden="true" />
                            Next: {fmtDateTime(plan.nextClass.scheduledAt)}
                          </Link>
                        )}

                        {!plan.form ? (
                          <p className="rounded-md border border-dashed border-border bg-muted/30 px-2.5 py-2 text-xs text-muted-foreground">
                            Assign Form 1–5 on{" "}
                            <Link
                              href={`/students/${plan.studentId}`}
                              className="font-semibold text-primary hover:underline"
                            >
                              profile
                            </Link>{" "}
                            to populate subchapters.
                          </p>
                        ) : plan.allCompleted ? (
                          <div className="flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50/80 px-2.5 py-2 text-xs font-semibold text-emerald-900">
                            <CheckCircle2 size={14} className="shrink-0 text-emerald-700" aria-hidden="true" />
                            All {plan.totalCount} subchapters completed!
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {plan.nextSubchapters.map((sub, idx) => (
                              <div
                                key={sub.id}
                                className="flex items-start gap-2 rounded-md border border-border bg-card px-2.5 py-2 text-xs"
                              >
                                <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold tabular-nums text-primary">
                                  {idx + 1}
                                </span>
                                <div className="min-w-0">
                                  <div className="font-medium leading-snug text-foreground">
                                    <span className="font-mono font-bold text-primary">
                                      {sub.code}
                                    </span>{" "}
                                    {sub.titleMs}
                                  </div>
                                  <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                                    Bab {sub.chapterNumber}: {sub.chapterTitleMs}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/students"
                className="group mt-3 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
              >
                Manage students
                <ArrowRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Column 3: Upcoming lessons */}
            <div
              id="upcoming-lessons"
              className="flex flex-col rounded-xl border border-border bg-background/40 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-foreground">Upcoming lessons</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                    {Number(stats?.upcoming ?? 0)} scheduled · showing the next 5
                  </p>
                </div>
              </div>

              <div className="mt-3">
                {upcoming.length ? (
                  <div className="divide-y divide-border/60">
                    {upcoming.map((c) => (
                      <Link
                        className="group flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1 transition-colors duration-150 hover:text-primary"
                        key={c.id}
                        href={`/classes/${c.id}`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{c.student_name}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                            {fmtDateTime(c.scheduled_at)}
                          </p>
                        </div>
                        <ArrowRight
                          size={15}
                          className="shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="py-6 text-xs text-muted-foreground">
                    No upcoming lessons scheduled.
                  </p>
                )}
              </div>

              <Link
                href="/schedule"
                className="group mt-3 inline-flex items-center gap-1 border-t border-border/60 pt-2.5 text-xs font-semibold text-primary hover:underline"
              >
                View full schedule
                <ArrowRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

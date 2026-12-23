import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { getTeacherFormInsights, getTeacherReviewOverview } from "@/lib/review/service";
import { FormInsightsPanel } from "@/components/review/form-insights";
import { PageHeader } from "@/components/page-header";
import { ReviewSubnav } from "@/components/review/review-subnav";

export const dynamic = "force-dynamic";

function fmtDuration(ms: number): string {
  if (!ms || ms <= 0) return "—";
  const m = Math.max(1, Math.round(ms / 60_000));
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  return `${m}m`;
}

export default async function AdminReviewOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ form?: string }>;
}) {
  await requireAdminPage();
  const { students, availableForms } = await getTeacherReviewOverview();
  // Show the asked-for form, else the first one anybody has played.
  const asked = Number((await searchParams).form);
  const form =
    availableForms.find((f) => f === asked) ??
    students.find((s) => s.form && s.completedAttempts > 0)?.form ??
    availableForms[0];
  const insights = await getTeacherFormInsights(form);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learner Intelligence"
        title="Review Quest"
        subtitle="Track station mastery, retry learning gains, misconceptions, confidence blind spots, and study pace across every learner."
      />

      <ReviewSubnav active="students" />

      <section className="overflow-hidden rounded-lg border border-border bg-card shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Form</th>
                <th className="px-4 py-3 font-semibold">Mastery</th>
                <th className="px-4 py-3 font-semibold">Accuracy</th>
                <th className="px-4 py-3 font-semibold">Terms / Understanding</th>
                <th className="px-4 py-3 font-semibold">Rounds & Time</th>
                <th className="px-4 py-3 font-semibold">Signals</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                    No students yet. Add a student to start tracking Review Quest progress.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.studentId} className="hover:bg-secondary/30">
                    <td className="px-4 py-3.5 font-semibold text-foreground">
                      <Link href={`/review/${s.studentId}`} className="hover:text-primary hover:underline">
                        {s.studentName}
                      </Link>
                      {!s.active && (
                        <span className="ml-2 rounded-full bg-stone-200 px-2 py-0.5 text-[10px] font-bold uppercase text-stone-700">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {s.form ? (
                        <span className="rounded-sm bg-secondary px-2 py-0.5 text-xs font-bold text-primary">
                          Form {s.form}
                        </span>
                      ) : (
                        <span className="rounded-sm bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                          Unset ({s.gradeLevel || "none"})
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 tabular-nums">
                      {s.curriculumReady ? (
                        <div className="space-y-1">
                          <div className="text-xs font-semibold">
                            {s.passedCheckpoints} / {s.totalCheckpoints} ({s.masteryPct}%)
                          </div>
                          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${s.masteryPct}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {s.form ? `Form ${s.form} bank pending` : "Set Form first"}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-semibold tabular-nums">
                      {s.accuracyPct !== null ? `${s.accuracyPct}%` : "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 tabular-nums">
                      {s.theoryPct !== null ? `${s.theoryPct}%` : "—"} /{" "}
                      {s.understandingPct !== null ? `${s.understandingPct}%` : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-xs tabular-nums text-muted-foreground">
                      <div>
                        <strong className="text-foreground">{s.completedAttempts}</strong> rounds
                      </div>
                      <div className="inline-flex items-center gap-1">
                        <Clock size={11} aria-hidden="true" />
                        {fmtDuration(s.studyDurationMs)}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {s.struggleCount > 0 && (
                          <span className="rounded-full bg-red-100 px-2 py-0.5 font-bold text-red-900">
                            {s.struggleCount} blocked
                          </span>
                        )}
                        {s.blindSpotCount > 0 && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                            {s.blindSpotCount} blind spot{s.blindSpotCount === 1 ? "" : "s"}
                          </span>
                        )}
                        {s.struggleCount === 0 &&
                          s.blindSpotCount === 0 &&
                          s.completedAttempts > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-900">
                              <CheckCircle2 size={11} aria-hidden="true" />
                              On track
                            </span>
                          )}
                        {s.completedAttempts === 0 && (
                          <span className="text-muted-foreground">Not started</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        href={`/review/${s.studentId}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        Inspect
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <FormInsightsPanel insights={insights} forms={availableForms} />
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  Calendar,
  LoaderCircle,
  Minus,
  Pencil,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteStudentExam, saveStudentExam } from "@/lib/actions";
import {
  EXAM_TYPES,
  EXAM_TYPE_META,
  computeExamPercentage,
  inferMalaysianGrade,
  type ExamType,
  type StudentExamEntry,
  type StudentExamSummary,
} from "@/lib/student-exams";

interface ExamFormState {
  id?: number;
  academicYear: string;
  examType: ExamType;
  title: string;
  subject: string;
  score: string;
  maxScore: string;
  grade: string;
  examDate: string;
  notes: string;
}

function gradeBadgeClasses(pct: number): string {
  if (pct >= 80) return "border-emerald-200 bg-emerald-50 text-emerald-800";
  if (pct >= 65) return "border-teal-200 bg-teal-50 text-teal-800";
  if (pct >= 50) return "border-sky-200 bg-sky-50 text-sky-800";
  if (pct >= 40) return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-red-200 bg-red-50 text-red-800";
}

function barFillClasses(pct: number): string {
  if (pct >= 80) return "bg-emerald-600";
  if (pct >= 65) return "bg-primary";
  if (pct >= 50) return "bg-sky-600";
  if (pct >= 40) return "bg-amber-500";
  return "bg-red-500";
}

function DeltaPill({ delta }: { delta: number | null }) {
  if (delta === null) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
        Baseline
      </span>
    );
  }
  if (delta > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 tabular-nums">
        <TrendingUp size={12} aria-hidden="true" />+{delta}%
      </span>
    );
  }
  if (delta < 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-800 tabular-nums">
        <TrendingDown size={12} aria-hidden="true" />
        {delta}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
      <Minus size={12} aria-hidden="true" />
      0%
    </span>
  );
}

export function StudentExamTrackerCard({
  summary,
  defaultSubject,
  readOnly = false,
}: {
  summary: StudentExamSummary;
  defaultSubject?: string | null;
  readOnly?: boolean;
}) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StudentExamEntry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState<ExamFormState>({
    academicYear: String(summary.currentAcademicYear),
    examType: "mid_year",
    title: EXAM_TYPE_META.mid_year.label,
    subject: defaultSubject ?? "",
    score: "",
    maxScore: "100",
    grade: "",
    examDate: "",
    notes: "",
  });

  function openNewExam(
    presetType: ExamType = "mid_year",
    presetYear: number = summary.currentAcademicYear,
  ) {
    setFormError(null);
    setForm({
      academicYear: String(presetYear),
      examType: presetType,
      title: EXAM_TYPE_META[presetType].label,
      subject: defaultSubject ?? "",
      score: "",
      maxScore: "100",
      grade: "",
      examDate: "",
      notes: "",
    });
    setDialogOpen(true);
  }

  function openEditExam(entry: StudentExamEntry) {
    setFormError(null);
    setForm({
      id: entry.id,
      academicYear: String(entry.academic_year),
      examType: entry.exam_type,
      title: entry.title,
      subject: entry.subject ?? defaultSubject ?? "",
      score: String(entry.score),
      maxScore: String(entry.max_score),
      grade: entry.grade ?? "",
      examDate: entry.exam_date ?? "",
      notes: entry.notes ?? "",
    });
    setDialogOpen(true);
  }

  function handleExamTypeChange(nextType: ExamType) {
    setForm((prev) => {
      const wasDefaultLabel = Object.values(EXAM_TYPE_META).some(
        (m) => m.label === prev.title.trim(),
      );
      return {
        ...prev,
        examType: nextType,
        title:
          !prev.title.trim() || wasDefaultLabel
            ? EXAM_TYPE_META[nextType].label
            : prev.title,
      };
    });
  }

  const parsedScore = Number(form.score);
  const parsedMax = Number(form.maxScore);
  const previewPct =
    form.score.trim() !== "" &&
    Number.isFinite(parsedScore) &&
    Number.isFinite(parsedMax) &&
    parsedMax > 0 &&
    parsedScore >= 0 &&
    parsedScore <= parsedMax
      ? computeExamPercentage(parsedScore, parsedMax)
      : null;
  const previewGrade =
    previewPct !== null
      ? form.grade.trim() || inferMalaysianGrade(previewPct)
      : null;

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (saving) return;
    setFormError(null);

    const scoreNum = Number(form.score);
    const maxNum = Number(form.maxScore || "100");
    const yearNum = Number(form.academicYear);

    if (form.score.trim() === "" || !Number.isFinite(scoreNum) || scoreNum < 0) {
      setFormError("Enter a valid exam score (0 or higher).");
      return;
    }
    if (!Number.isFinite(maxNum) || maxNum <= 0) {
      setFormError("Enter a valid maximum mark greater than 0.");
      return;
    }
    if (scoreNum > maxNum) {
      setFormError("Score cannot exceed maximum marks.");
      return;
    }

    setSaving(true);
    try {
      const res = await saveStudentExam({
        id: form.id,
        studentId: summary.studentId,
        academicYear: yearNum,
        examType: form.examType,
        title: form.title,
        subject: form.subject,
        score: scoreNum,
        maxScore: maxNum,
        grade: form.grade,
        examDate: form.examDate,
        notes: form.notes,
      });
      if (!res.success) {
        setFormError(res.error || "Could not save exam result.");
        return;
      }
      toast.success(
        form.id ? "Exam result updated." : "Exam result recorded.",
      );
      setDialogOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      const res = await deleteStudentExam(summary.studentId, deleteTarget.id);
      if (!res.success) {
        toast.error(res.error || "Could not delete exam result.");
        return;
      }
      toast.success("Exam result deleted.");
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  const { stats, examsChronological, yearGroups, currentAcademicYear } =
    summary;

  return (
    <>
      <Card className="mb-6 border shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle className="flex flex-wrap items-center gap-2 text-base">
                <Award size={18} className="text-primary" aria-hidden="true" />
                Actual Exam Marks &amp; Progress
              </CardTitle>
              <CardDescription className="mt-1">
                {stats.count === 0
                  ? `Track ${currentAcademicYear} Mid-Year & End-of-Year school exams plus any additional tests.`
                  : `${stats.count} school exam${stats.count === 1 ? "" : "s"} recorded · Mid-Year, End-of-Year & additional assessments`}
              </CardDescription>
            </div>

            {!readOnly && (
              <div className="flex flex-wrap items-center gap-2">
                {!stats.hasCurrentMidYear && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openNewExam("mid_year", currentAcademicYear)}
                  >
                    <Plus size={14} aria-hidden="true" />
                    {currentAcademicYear} Mid-Year
                  </Button>
                )}
                {!stats.hasCurrentEndYear && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openNewExam("end_year", currentAcademicYear)}
                  >
                    <Plus size={14} aria-hidden="true" />
                    {currentAcademicYear} End-Year
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    openNewExam(
                      !stats.hasCurrentMidYear
                        ? "mid_year"
                        : !stats.hasCurrentEndYear
                          ? "end_year"
                          : "other",
                      currentAcademicYear,
                    )
                  }
                >
                  <Plus size={14} aria-hidden="true" /> Record exam
                </Button>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {stats.count === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-muted/25 px-4 py-7 text-center">
              <Award
                size={28}
                className="mx-auto mb-2 text-primary opacity-75"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-foreground">
                No school exam marks recorded yet
              </p>
              <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
                Record Mid-Year and End-of-Year exams (plus monthly or trial
                tests) to visualize score growth across the year.
              </p>
              {!readOnly && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => openNewExam("mid_year", currentAcademicYear)}
                  >
                    <Plus size={14} aria-hidden="true" /> Record Mid-Year Exam
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openNewExam("end_year", currentAcademicYear)}
                  >
                    <Plus size={14} aria-hidden="true" /> Record End-of-Year Exam
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => openNewExam("other", currentAcademicYear)}
                  >
                    <Plus size={14} aria-hidden="true" /> Additional exam
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Summary Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-secondary/45 p-3.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Latest Exam
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    <span className="text-2xl font-bold tracking-tight text-primary tabular-nums">
                      {stats.latestPct}%
                    </span>
                    {stats.latestGrade && (
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-bold ${gradeBadgeClasses(stats.latestPct ?? 0)}`}
                      >
                        Grade {stats.latestGrade}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-[11px] text-muted-foreground">
                    {stats.latestTitle}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Change vs Previous
                  </p>
                  <div className="mt-1.5">
                    <DeltaPill delta={stats.latestDeltaPct} />
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    {stats.latestDeltaPct === null
                      ? "Add next exam to compare"
                      : stats.latestDeltaPct > 0
                        ? "Improved since prior exam"
                        : stats.latestDeltaPct < 0
                          ? "Dipped since prior exam"
                          : "Maintained exact score"}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Best Score
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {stats.bestPct}%
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Personal high mark
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Average Mark
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {stats.averagePct}%
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Across {stats.count} exam{stats.count === 1 ? "" : "s"}
                  </p>
                </div>
              </div>

              {/* Chronological Exam Trajectory Chart */}
              <div className="rounded-lg border border-border bg-muted/20 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Exam Score Progression (Oldest → Latest)
                  </h4>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    0% – 100% scale
                  </span>
                </div>
                <div
                  className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
                  role="list"
                  aria-label="Chronological exam progression"
                >
                  {examsChronological.map((exam) => (
                    <div
                      key={exam.id}
                      role="listitem"
                      className="flex flex-col justify-between rounded-lg border border-border bg-card p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground tabular-nums">
                            {exam.academic_year} · {exam.shortTypeLabel}
                          </span>
                          <p className="truncate text-xs font-semibold text-foreground">
                            {exam.title}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-bold ${gradeBadgeClasses(exam.percentage)}`}
                        >
                          {exam.effectiveGrade}
                        </span>
                      </div>

                      <div className="mt-3">
                        <div className="mb-1.5 flex items-baseline justify-between gap-2">
                          <span className="text-lg font-bold text-foreground tabular-nums">
                            {exam.percentage}%
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {exam.score} / {exam.max_score}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-[width] duration-200 ${barFillClasses(exam.percentage)}`}
                            style={{ width: `${exam.percentage}%` }}
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <DeltaPill delta={exam.deltaPct} />
                          {exam.exam_date && (
                            <span className="text-[11px] text-muted-foreground tabular-nums">
                              {exam.exam_date}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic Year Breakdown (2 Core Yearly Checkpoints + All Recorded Exams) */}
              <div className="space-y-4">
                {yearGroups.map((group) => (
                  <div
                    key={group.academicYear}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-foreground tabular-nums">
                          Academic Year {group.academicYear}
                        </span>
                        <Badge variant="secondary" className="text-xs tabular-nums">
                          {group.allExams.length} exam
                          {group.allExams.length === 1 ? "" : "s"}
                        </Badge>
                        {group.additionalCount > 0 && (
                          <span className="text-xs text-muted-foreground">
                            (+{group.additionalCount} additional)
                          </span>
                        )}
                      </div>
                      {!readOnly && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            openNewExam("other", group.academicYear)
                          }
                        >
                          <Plus size={13} aria-hidden="true" /> Add{" "}
                          {group.academicYear} exam
                        </Button>
                      )}
                    </div>

                    {/* Two Core Annual Slots: Mid-Year & End-of-Year */}
                    <div className="mb-3 grid gap-2.5 sm:grid-cols-2">
                      {(
                        [
                          {
                            slotType: "mid_year" as const,
                            label: "Mid-Year Exam",
                            entry: group.midYearExam,
                          },
                          {
                            slotType: "end_year" as const,
                            label: "End-of-Year Exam",
                            entry: group.endYearExam,
                          },
                        ] as const
                      ).map((slot) => (
                        <div
                          key={slot.slotType}
                          className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2.5 ${
                            slot.entry
                              ? "border-primary/25 bg-secondary/35"
                              : "border-dashed border-border bg-muted/20"
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {slot.label}
                            </span>
                            {slot.entry ? (
                              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                                <span className="text-base font-bold text-foreground tabular-nums">
                                  {slot.entry.percentage}%
                                </span>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                  ({slot.entry.score}/{slot.entry.max_score})
                                </span>
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${gradeBadgeClasses(slot.entry.percentage)}`}
                                >
                                  {slot.entry.effectiveGrade}
                                </span>
                              </div>
                            ) : (
                              <span className="mt-0.5 block text-xs text-muted-foreground">
                                Not recorded yet
                              </span>
                            )}
                          </div>
                          {!readOnly && !slot.entry && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                openNewExam(slot.slotType, group.academicYear)
                              }
                            >
                              <Plus size={13} aria-hidden="true" /> Record
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Full Chronological Rows for This Year (including additional exams) */}
                    <div className="divide-y divide-border/60">
                      {group.allExams.map((exam) => (
                        <div
                          key={exam.id}
                          className="flex flex-wrap items-start justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-foreground">
                                {exam.title}
                              </span>
                              <Badge variant="outline" className="text-[11px]">
                                {exam.shortTypeLabel}
                              </Badge>
                              {exam.subject && (
                                <span className="text-xs text-muted-foreground">
                                  · {exam.subject}
                                </span>
                              )}
                              {exam.exam_date && (
                                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                                  <Calendar size={11} aria-hidden="true" />
                                  {exam.exam_date}
                                </span>
                              )}
                            </div>
                            {exam.notes && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                {exam.notes}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2.5">
                            <DeltaPill delta={exam.deltaPct} />
                            <div className="text-right tabular-nums">
                              <span className="text-sm font-bold text-foreground">
                                {exam.percentage}%
                              </span>
                              <span className="ml-1 text-xs text-muted-foreground">
                                ({exam.score}/{exam.max_score})
                              </span>
                            </div>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-xs font-bold ${gradeBadgeClasses(exam.percentage)}`}
                            >
                              {exam.effectiveGrade}
                            </span>

                            {!readOnly && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditExam(exam)}
                                  aria-label={`Edit ${exam.title} (${exam.academic_year})`}
                                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <Pencil size={14} aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(exam)}
                                  aria-label={`Delete ${exam.title} (${exam.academic_year})`}
                                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <Trash2 size={14} aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Record / Edit Exam Modal */}
      {!readOnly && (
        <Dialog
          open={dialogOpen}
          onOpenChange={(next) => {
            if (!saving) setDialogOpen(next);
          }}
        >
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {form.id ? "Edit School Exam Result" : "Record School Exam Result"}
              </DialogTitle>
              <DialogDescription>
                Log Mid-Year, End-of-Year, or additional school exam marks to
                track actual score progression.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSave} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exam-type-select"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Exam Type
                  </label>
                  <select
                    id="exam-type-select"
                    value={form.examType}
                    onChange={(e) =>
                      handleExamTypeChange(e.target.value as ExamType)
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {EXAM_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {EXAM_TYPE_META[t].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="exam-academic-year"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Academic Year
                  </label>
                  <input
                    id="exam-academic-year"
                    type="number"
                    min={2000}
                    max={2100}
                    required
                    value={form.academicYear}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, academicYear: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exam-title-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Exam Title
                  </label>
                  <input
                    id="exam-title-input"
                    type="text"
                    maxLength={120}
                    placeholder="e.g. Mid-Year Exam / Ujian Bulanan 1"
                    value={form.title}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, title: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exam-subject-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Subject
                  </label>
                  <input
                    id="exam-subject-input"
                    type="text"
                    maxLength={120}
                    placeholder="e.g. Sains Komputer / ASK"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="exam-score-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Score Obtained
                  </label>
                  <input
                    id="exam-score-input"
                    type="number"
                    step="0.5"
                    min={0}
                    required
                    placeholder="e.g. 78"
                    value={form.score}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, score: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm font-semibold text-foreground tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exam-max-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Out Of (Max)
                  </label>
                  <input
                    id="exam-max-input"
                    type="number"
                    step="0.5"
                    min={1}
                    max={1000}
                    required
                    value={form.maxScore}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, maxScore: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exam-grade-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Grade (Optional)
                  </label>
                  <input
                    id="exam-grade-input"
                    type="text"
                    maxLength={16}
                    placeholder={
                      previewGrade ? `Auto: ${previewGrade}` : "A / B / C"
                    }
                    value={form.grade}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, grade: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              </div>

              {previewPct !== null && (
                <div className="flex items-center justify-between rounded-md border border-primary/25 bg-secondary/60 px-3 py-2 text-xs">
                  <span className="font-medium text-foreground">
                    Calculated Percentage
                  </span>
                  <span className="font-bold text-primary tabular-nums">
                    {previewPct}% · Grade {previewGrade}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exam-date-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Exam Date (Optional)
                  </label>
                  <input
                    id="exam-date-input"
                    type="date"
                    value={form.examDate}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, examDate: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <label
                    htmlFor="exam-notes-input"
                    className="mb-1 block text-xs font-semibold text-foreground"
                  >
                    Teacher Notes (Optional)
                  </label>
                  <input
                    id="exam-notes-input"
                    type="text"
                    maxLength={2000}
                    placeholder="Paper 1 strong, focus on Paper 2 pseudocode…"
                    value={form.notes}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, notes: e.target.value }))
                    }
                    disabled={saving}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              </div>

              <DialogFooter className="pt-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={saving}
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && (
                    <LoaderCircle
                      size={14}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {form.id ? "Save changes" : "Save exam result"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      {!readOnly && (
        <AlertDialog
          open={deleteTarget !== null}
          onOpenChange={(open) => {
            if (!open && !deleting) setDeleteTarget(null);
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete exam result?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove{" "}
                <strong>
                  {deleteTarget?.title} ({deleteTarget?.academic_year})
                </strong>{" "}
                from this student&apos;s exam history.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                disabled={deleting}
                onClick={(e) => {
                  e.preventDefault();
                  void handleConfirmDelete();
                }}
              >
                {deleting ? "Deleting…" : "Delete exam"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toggleStudentLessonSubchapter } from "@/lib/actions";
import type { StudentLessonPlanDetail } from "@/lib/lesson-plans";

export function StudentLessonPlanCard({
  plan,
}: {
  plan: StudentLessonPlanDetail;
}) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  if (!plan.form) {
    return (
      <Card className="mb-6 border shadow-none">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <BookCheck size={18} className="text-primary" aria-hidden="true" />
            Lesson Plan Tracker
          </CardTitle>
          <CardDescription>
            Edit this student&apos;s grade level to <strong>Form 1–5</strong> (or <strong>Tingkatan 1–5</strong>) to automatically populate their KSSM textbook lesson plan.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  async function handleToggle(subId: string, nextCompleted: boolean) {
    if (busyId) return;
    setBusyId(subId);
    try {
      const res = await toggleStudentLessonSubchapter(
        plan.studentId,
        subId,
        nextCompleted,
      );
      if (!res.success) {
        toast.error(res.error || "Could not update lesson plan.");
        return;
      }
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Card className="mb-6 border shadow-none">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="flex flex-wrap items-center gap-2 text-base">
              <BookCheck size={18} className="text-primary" aria-hidden="true" />
              Lesson Plan · Tingkatan {plan.form} ({plan.subject})
            </CardTitle>
            <CardDescription className="mt-1">
              {plan.completedCount} of {plan.totalCount} textbook subchapters covered ({plan.progressPct}%)
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="tabular-nums">
              {plan.completedCount} / {plan.totalCount}
            </Badge>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground transition-colors duration-150 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {expanded ? (
                <>
                  Hide full checklist <ChevronUp size={14} aria-hidden="true" />
                </>
              ) : (
                <>
                  Manage checklist <ChevronDown size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-200"
            style={{ width: `${plan.progressPct}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {plan.nextSubchapters.length === 0 ? (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-700" aria-hidden="true" />
            Syllabus complete — all {plan.totalCount} subchapters covered!
          </div>
        ) : (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Up Next (Next {plan.nextSubchapters.length})
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {plan.nextSubchapters.map((sub, idx) => (
                <div
                  key={sub.id}
                  className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/30 p-3 text-xs"
                >
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary font-bold tabular-nums text-primary">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-foreground">
                      <span className="font-mono text-primary">{sub.code}</span>{" "}
                      {sub.titleMs}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      Bab {sub.chapterNumber}: {sub.chapterTitleMs}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {expanded && (
          <div className="max-h-96 space-y-4 overflow-y-auto rounded-lg border border-border bg-background p-3.5">
            {plan.chapters.map((ch) => {
              const doneInCh = ch.items.filter((i) => i.completed).length;
              return (
                <div key={ch.chapterId} className="space-y-1.5">
                  <div className="flex items-center justify-between border-b border-border/70 pb-1 text-xs font-bold text-foreground">
                    <span>
                      Bab {ch.chapterNumber}: {ch.chapterTitleMs}
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      {doneInCh} / {ch.items.length}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {ch.items.map((item) => {
                      const loading = busyId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs hover:bg-muted/50"
                        >
                          <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={item.completed}
                              disabled={busyId !== null}
                              onChange={(e) =>
                                void handleToggle(item.id, e.target.checked)
                              }
                              className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-input accent-primary focus-visible:ring-2 focus-visible:ring-ring"
                            />
                            <span
                              className={
                                item.completed
                                  ? "text-muted-foreground line-through"
                                  : "font-medium text-foreground"
                              }
                            >
                              <span className="font-mono font-bold text-primary">
                                {item.code}
                              </span>{" "}
                              {item.titleMs}
                            </span>
                          </label>
                          <div className="flex shrink-0 items-center gap-2">
                            {loading && (
                              <LoaderCircle
                                size={13}
                                className="animate-spin text-primary"
                              />
                            )}
                            {item.classId && (
                              <Link
                                href={`/classes/${item.classId}`}
                                className="rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-primary hover:underline"
                              >
                                Lesson #{item.classId}
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

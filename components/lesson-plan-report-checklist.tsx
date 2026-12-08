"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookCheck,
  CheckCircle2,
  ClipboardPlus,
  Search,
  X,
} from "lucide-react";
import type {
  ClassReportLessonPlanPayload,
  LessonPlanSubchapter,
} from "@/lib/lesson-plans";

export function LessonPlanReportChecklist({
  lessonPlan,
}: {
  lessonPlan: ClassReportLessonPlanPayload;
}) {
  const initialKey = lessonPlan.checkedIdsForThisClass.slice().sort().join(",");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(lessonPlan.checkedIdsForThisClass),
  );
  const [filter, setFilter] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedIds(new Set(lessonPlan.checkedIdsForThisClass));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialKey, lessonPlan.studentId, lessonPlan.form]);

  const upNextIds = useMemo(() => {
    const unchecked = lessonPlan.availableSubchapters.filter(
      (s) => !lessonPlan.checkedIdsForThisClass.includes(s.id),
    );
    return new Set(unchecked.slice(0, 2).map((s) => s.id));
  }, [lessonPlan.availableSubchapters, lessonPlan.checkedIdsForThisClass]);

  const query = filter.trim().toLowerCase();
  const groupedChapters = useMemo(() => {
    const groups = new Map<
      number,
      {
        chapterNumber: number;
        chapterTitleMs: string;
        items: LessonPlanSubchapter[];
      }
    >();
    for (const sub of lessonPlan.availableSubchapters) {
      if (
        query &&
        !`${sub.code} ${sub.titleMs} ${sub.title} bab ${sub.chapterNumber} ${sub.chapterTitleMs}`
          .toLowerCase()
          .includes(query)
      ) {
        continue;
      }
      let g = groups.get(sub.chapterNumber);
      if (!g) {
        g = {
          chapterNumber: sub.chapterNumber,
          chapterTitleMs: sub.chapterTitleMs,
          items: [],
        };
        groups.set(sub.chapterNumber, g);
      }
      g.items.push(sub);
    }
    return Array.from(groups.values());
  }, [lessonPlan.availableSubchapters, query]);

  if (!lessonPlan.form) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/40 p-3.5 text-xs text-muted-foreground">
        Lesson plan tracking is available for Form 1–5 students.{" "}
        <Link
          href={`/students/${lessonPlan.studentId}`}
          className="font-semibold text-primary hover:underline"
        >
          Set Form level on student profile →
        </Link>
      </div>
    );
  }

  function toggleSubchapter(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function copyCheckedToTopics() {
    const formEl = containerRef.current?.closest("form");
    const textarea = formEl?.querySelector<HTMLTextAreaElement>(
      'textarea[name="topics_covered"]',
    );
    if (!textarea) return;
    const chosen = lessonPlan.availableSubchapters.filter((s) =>
      selectedIds.has(s.id),
    );
    if (!chosen.length) return;

    const existing = textarea.value.trim();
    const linesToAdd = chosen
      .map((s) => `${s.code} ${s.titleMs}`)
      .filter((line) => !existing.includes(line));
    if (!linesToAdd.length) return;

    const nextValue = existing
      ? `${existing}\n${linesToAdd.join("\n")}`
      : linesToAdd.join("\n");
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      "value",
    )?.set;
    if (setter) {
      setter.call(textarea, nextValue);
    } else {
      textarea.value = nextValue;
    }
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    textarea.focus();
  }

  const totalDone = lessonPlan.completedBeforeCount + selectedIds.size;

  return (
    <div
      ref={containerRef}
      className="rounded-lg border border-border bg-muted/25 p-4"
    >
      <input type="hidden" name="lesson_plan_present" value="1" />
      {Array.from(selectedIds).map((subId) => (
        <input
          key={subId}
          type="hidden"
          name="completed_subchapters"
          value={subId}
        />
      ))}

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <BookCheck size={16} className="text-primary" aria-hidden="true" />
              Lesson Plan Subchapters Covered
            </span>
            <span className="rounded-sm bg-secondary px-2 py-0.5 text-xs font-bold text-primary">
              Tingkatan {lessonPlan.form} · {lessonPlan.subject}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Tick every subchapter completed in this lesson. Checked subchapters are automatically hidden from future classes.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-semibold tabular-nums text-foreground">
            {totalDone} / {lessonPlan.totalCount} completed
          </span>
          {selectedIds.size > 0 && (
            <button
              type="button"
              onClick={copyCheckedToTopics}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-primary/30 bg-secondary px-2.5 py-1 font-semibold text-primary transition-colors duration-150 hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ClipboardPlus size={13} aria-hidden="true" />
              Copy {selectedIds.size} to Topics
            </button>
          )}
        </div>
      </div>

      {lessonPlan.availableSubchapters.length === 0 ? (
        <div className="mt-3 flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
          <CheckCircle2 size={16} className="shrink-0 text-emerald-700" aria-hidden="true" />
          All {lessonPlan.totalCount} subchapters for Tingkatan {lessonPlan.form} have already been completed!
        </div>
      ) : (
        <>
          {lessonPlan.availableSubchapters.length > 5 && (
            <div className="relative mt-3">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter remaining subchapters"
                placeholder="Filter subchapters by code or title (e.g. 1.2 or SQL)…"
                className="h-9 w-full rounded-md border border-input bg-card pl-8 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {filter && (
                <button
                  type="button"
                  onClick={() => setFilter("")}
                  aria-label="Clear subchapter filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div className="mt-3 max-h-64 space-y-3 overflow-y-auto rounded-md border border-border bg-card p-3">
            {groupedChapters.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                No remaining subchapters match &ldquo;{filter}&rdquo;.
              </p>
            ) : (
              groupedChapters.map((group) => (
                <div key={group.chapterNumber} className="space-y-1.5">
                  <div className="sticky top-0 z-10 bg-card/95 py-0.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Bab {group.chapterNumber}: {group.chapterTitleMs}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((sub) => {
                      const checked = selectedIds.has(sub.id);
                      const isUpNext = upNextIds.has(sub.id);
                      return (
                        <label
                          key={sub.id}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-2.5 py-2 text-xs transition-colors duration-150 ${
                            checked
                              ? "border-primary/50 bg-secondary/70 text-foreground"
                              : isUpNext
                                ? "border-amber-200/90 bg-amber-50/40 hover:border-primary/40"
                                : "border-transparent hover:bg-muted/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSubchapter(sub.id)}
                            className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-input accent-primary focus-visible:ring-2 focus-visible:ring-ring"
                          />
                          <span className="min-w-0 flex-1 leading-snug">
                            <span className="font-mono font-bold text-primary">
                              {sub.code}
                            </span>{" "}
                            <span className="font-medium text-foreground">
                              {sub.titleMs}
                            </span>
                          </span>
                          {isUpNext && !checked && (
                            <span className="shrink-0 rounded-sm bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                              Up next
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

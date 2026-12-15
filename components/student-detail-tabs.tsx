"use client";

import { useEffect, useRef, useState } from "react";

export const STUDENT_TAB_IDS = [
  "overview",
  "classes",
  "progress",
  "notes",
  "reports",
  "invoices",
] as const;

export type StudentTabId = (typeof STUDENT_TAB_IDS)[number];

export function isStudentTabId(value: unknown): value is StudentTabId {
  return (
    typeof value === "string" &&
    (STUDENT_TAB_IDS as readonly string[]).includes(value)
  );
}

const TAB_LABELS: Record<StudentTabId, string> = {
  overview: "Overview",
  classes: "Classes",
  progress: "Progress",
  notes: "Notes",
  reports: "Reports",
  invoices: "Invoices",
};

export function StudentDetailTabs({
  studentId,
  initialTab,
  badges,
  panels,
}: {
  studentId: number;
  initialTab: StudentTabId;
  badges?: Partial<Record<StudentTabId, number>>;
  panels: Record<StudentTabId, React.ReactNode>;
}) {
  const [activeTab, setActiveTab] = useState<StudentTabId>(initialTab);
  const tabRefs = useRef<Partial<Record<StudentTabId, HTMLButtonElement | null>>>(
    {},
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#exams") {
      setActiveTab("progress");
    }
  }, []);

  function selectTab(next: StudentTabId, focus = false) {
    setActiveTab(next);
    if (focus) {
      tabRefs.current[next]?.focus();
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "overview") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", next);
      }
      if (next !== "progress" && url.hash === "#exams") {
        url.hash = "";
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  // Allow deep-link buttons inside Overview panel (data-student-tab="...") to switch tabs smoothly without a network round-trip.
  function handlePanelClick(e: React.MouseEvent<HTMLDivElement>) {
    const trigger = (e.target as HTMLElement | null)?.closest(
      "[data-student-tab]",
    );
    if (!trigger) return;
    const targetTab = trigger.getAttribute("data-student-tab");
    if (isStudentTabId(targetTab)) {
      e.preventDefault();
      selectTab(targetTab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = STUDENT_TAB_IDS[(idx + 1) % STUDENT_TAB_IDS.length];
      selectTab(next, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        STUDENT_TAB_IDS[
          (idx - 1 + STUDENT_TAB_IDS.length) % STUDENT_TAB_IDS.length
        ];
      selectTab(prev, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(STUDENT_TAB_IDS[0], true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(STUDENT_TAB_IDS[STUDENT_TAB_IDS.length - 1], true);
    }
  }

  return (
    <div data-student-workspace={studentId}>
      <div
        role="tablist"
        aria-label="Student profile sections"
        className="mb-6 flex items-center gap-6 overflow-x-auto border-b border-border"
      >
        {STUDENT_TAB_IDS.map((tabId, idx) => {
          const isActive = activeTab === tabId;
          const badgeCount = badges?.[tabId] ?? 0;
          return (
            <button
              key={tabId}
              ref={(el) => {
                tabRefs.current[tabId] = el;
              }}
              id={`student-tab-${tabId}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`student-panel-${tabId}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(tabId)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative -mb-px inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-1 py-3 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isActive
                  ? "border-primary font-semibold text-primary"
                  : "border-transparent font-medium text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              <span>{TAB_LABELS[tabId]}</span>
              {badgeCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none tabular-nums ${
                    isActive
                      ? "bg-secondary text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {STUDENT_TAB_IDS.map((tabId) => {
        const isActive = activeTab === tabId;
        return (
          <div
            key={tabId}
            id={`student-panel-${tabId}`}
            role="tabpanel"
            aria-labelledby={`student-tab-${tabId}`}
            hidden={!isActive}
            onClick={handlePanelClick}
          >
            {isActive ? panels[tabId] : null}
          </div>
        );
      })}
    </div>
  );
}

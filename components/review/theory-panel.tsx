import { BookA } from "lucide-react";
import type { TeacherStudentReport } from "@/lib/review/service";

const VERDICTS = {
  secure: { label: "Secure", text: "Remembers the terms and can use them.", tone: "bg-emerald-100 text-emerald-900" },
  memorises: { label: "Memorising", text: "Remembers the terms but struggles to use them. Teach with examples, not more drilling.", tone: "bg-amber-100 text-amber-900" },
  understands: { label: "Weak on terms", text: "Can use the ideas but forgets the exam words. Drill the list below.", tone: "bg-amber-100 text-amber-900" },
  developing: { label: "Still learning", text: "Needs work on both the terms and how to use them.", tone: "bg-red-100 text-red-900" },
} as const;

function Meter({ label, hint, value, detail }: { label: string; hint: string; value: number | null; detail: string }) {
  return (
    <div className="rounded-md border border-border bg-background p-3.5">
      <div className="text-xs font-bold text-foreground">{label}</div>
      <div className="text-[11px] text-muted-foreground">{hint}</div>
      <div className="mt-2 text-2xl font-bold tabular-nums text-foreground">{value === null ? "—" : `${value}%`}</div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary" style={{ width: `${value ?? 0}%` }} />
      </div>
      <div className="mt-1.5 text-[11px] text-muted-foreground">{detail}</div>
    </div>
  );
}

/** Crossword recall next to understanding, so memorising never looks like mastery. */
export function TheoryPanel({ report }: { report: TeacherStudentReport }) {
  const t = report.theory;
  const verdict = t.verdict ? VERDICTS[t.verdict] : null;
  return (
    <section aria-labelledby="theory-heading" className="rounded-lg border border-border bg-card p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookA size={18} className="text-primary" aria-hidden="true" />
          <h2 id="theory-heading" className="text-base font-bold text-foreground">Memorised vs Understood</h2>
        </div>
        {verdict && <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${verdict.tone}`}>{verdict.label}</span>}
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {verdict?.text ??
          (t.wordsInForm === 0
            ? "The crossword for this form is not written yet."
            : "Fills in once the student has finished a crossword.")}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Meter
          label="Theory recall"
          hint="Crossword terms right on the latest try"
          value={t.theoryPct}
          detail={
            t.wordsAsked
              ? `${t.wordsKnown} of ${t.wordsAsked} terms asked so far (${t.wordsInForm} in this form). First try: ${t.theoryFirstTryPct}%`
              : `${t.wordsInForm} terms in this form`
          }
        />
        <Meter
          label="Understanding"
          hint="Questions that need more than recall, latest try"
          value={t.understandingPct}
          detail={`${t.understandingQuestions} question${t.understandingQuestions === 1 ? "" : "s"} answered`}
        />
      </div>

      {t.weakWords.length > 0 && (
        <details className="mt-4 rounded-md bg-muted/40 px-3 py-2 text-xs" open={t.weakWords.length <= 8}>
          <summary className="cursor-pointer font-semibold text-foreground">
            Terms still wrong ({t.weakWords.length})
          </summary>
          <div className="mt-2 max-h-96 overflow-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1 pr-3">Level</th>
                  <th className="py-1 pr-3">Term</th>
                  <th className="py-1 pr-3">Clue</th>
                  <th className="py-1 pr-3">Last typed</th>
                  <th className="py-1 pr-3">Wrong</th>
                  <th className="py-1">Textbook</th>
                </tr>
              </thead>
              <tbody>
                {t.weakWords.map((w) => (
                  <tr key={w.wordId} className="border-b border-border/50 align-top last:border-0">
                    <td className="py-1.5 pr-3 font-mono font-semibold">{w.code}</td>
                    <td className="py-1.5 pr-3">
                      <strong className="text-foreground">{w.answer}</strong>
                      <div className="text-muted-foreground">{w.answerEn}</div>
                    </td>
                    <td className="py-1.5 pr-3">
                      {w.clue}
                      <div className="text-muted-foreground">{w.clueEn}</div>
                    </td>
                    <td className="py-1.5 pr-3 font-mono">{w.lastTyped || "blank"}</td>
                    <td className="py-1.5 pr-3 tabular-nums">{w.timesWrong} of {w.timesAsked}</td>
                    <td className="py-1.5 tabular-nums">p. {w.page}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}

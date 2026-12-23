import Link from "next/link";
import { EnglishText } from "@/components/review/english-text";
import { QuestText } from "@/components/review/quest-text";
import type { FormInsights } from "@/lib/review/service";
import type { FormLevel } from "@/lib/review/types";

/** Across every student of one form: the questions and terms to reteach first. */
export function FormInsightsPanel({ insights, forms }: { insights: FormInsights; forms: FormLevel[] }) {
  return (
    <section aria-labelledby="hardest-heading" className="rounded-lg border border-border bg-card p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="hardest-heading" className="text-base font-bold text-foreground">Hardest for the class</h2>
          <p className="text-xs text-muted-foreground">
            Form {insights.form}: {insights.studentsPlayed} student{insights.studentsPlayed === 1 ? " has" : "s have"} played.
          </p>
        </div>
        <nav aria-label="Choose a form" className="flex flex-wrap gap-1.5">
          {forms.map((f) => (
            <Link
              key={f}
              href={`/review?form=${f}#hardest-heading`}
              aria-current={f === insights.form ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-xs font-bold ${
                f === insights.form ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-secondary"
              }`}
            >
              Form {f}
            </Link>
          ))}
        </nav>
      </div>

      {insights.hardest.length === 0 ? (
        <p className="mt-4 rounded-md bg-muted/50 p-4 text-sm text-muted-foreground">
          No wrong answers in this form yet.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-3">Level</th>
                <th className="py-1.5 pr-3">Question</th>
                <th className="py-1.5 pr-3">Wrong on first try</th>
                <th className="py-1.5 pr-3">Still wrong</th>
                <th className="py-1.5">Tries to get right</th>
              </tr>
            </thead>
            <tbody>
              {insights.hardest.map((q) => (
                <tr key={q.itemId} className="border-b border-border/50 align-top last:border-0">
                  <td className="py-2 pr-3 font-mono font-semibold">{q.code}</td>
                  <td className="min-w-64 py-2 pr-3">
                    <QuestText text={q.prompt} />
                    <div className="mt-0.5 text-emerald-800">Answer: <QuestText text={q.solution} /></div>
                    {q.english && (
                      <EnglishText className="mt-1.5">
                        <QuestText text={q.english.prompt} />
                        <div>Answer: <QuestText text={q.english.solution} /></div>
                      </EnglishText>
                    )}
                  </td>
                  <td className="py-2 pr-3 tabular-nums">
                    <strong>{q.firstTryWrongPct}%</strong> of {q.students}
                  </td>
                  <td className="py-2 pr-3 tabular-nums">{q.stillWrong}</td>
                  <td className="py-2 tabular-nums">{q.avgTriesToCorrect ?? "Nobody yet"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {insights.weakestWords.length > 0 && (
        <>
          <h3 className="mt-5 text-sm font-bold text-foreground">Terms the class forgets</h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {insights.weakestWords.map((w) => (
              <li key={w.wordId} className="rounded-md border border-border bg-background p-2.5 text-xs">
                <strong className="text-foreground">{w.answer}</strong>{" "}
                <span className="text-muted-foreground">({w.answerEn}), {w.code}, textbook p. {w.page}</span>
                <div className="mt-0.5 tabular-nums">{w.missedPct}% of {w.students} still wrong</div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

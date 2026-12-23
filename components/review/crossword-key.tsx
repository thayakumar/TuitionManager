import type { Checkpoint } from "@/lib/review/types";

/** Teacher's key for the closing crossword: Malay as the student sees it, English beside it. */
export function CrosswordKey({ checkpoint }: { checkpoint: Checkpoint }) {
  const words = checkpoint.crossword?.words ?? [];
  if (!words.length) return null;
  if (checkpoint.boss)
    return (
      <p className="rounded-lg border border-purple-200 bg-purple-50 p-4 text-sm text-purple-950">
        <strong>Closing crossword:</strong> repeats all {words.length} theory words of the levels in this section. See
        each level for the words, clues and textbook pages.
      </p>
    );
  return (
    <div className="invoice-section rounded-lg border border-purple-200 bg-background p-4">
      <h3 className="text-sm font-bold text-purple-950">
        Closing crossword: {words.length} theory words (students see Malay only)
      </h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 pr-3">Answer</th>
              <th className="py-1.5 pr-3">Clue (Malay)</th>
              <th className="py-1.5 pr-3">English</th>
              <th className="py-1.5">Textbook page</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 align-top">
            {words.map((w) => (
              <tr key={w.id}>
                <td className="py-1.5 pr-3 font-mono font-bold text-foreground">{w.answer}</td>
                <td className="py-1.5 pr-3 text-foreground">{w.clue}</td>
                <td className="py-1.5 pr-3 text-muted-foreground">
                  <strong className="text-foreground">{w.answerEn}:</strong> {w.clueEn}
                </td>
                <td className="py-1.5 tabular-nums text-muted-foreground">{w.page}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { Fragment, type ReactNode } from "react";
import { parseQuestText, type QuestSpan } from "@/lib/review/quest-text";

function renderSpan(span: QuestSpan, key: number): ReactNode {
  let node: ReactNode = span.code ? (
    <code className="rounded bg-current/10 px-1 py-px font-mono text-[0.92em] font-semibold">{span.text}</code>
  ) : (
    span.text
  );
  if (span.bold) node = <strong className="font-extrabold">{node}</strong>;
  return <Fragment key={key}>{node}</Fragment>;
}

/**
 * Renders question-bank text: **bold**, `inline code`, fenced code blocks and
 * line breaks, keeping leading spaces so code indentation survives. Only
 * phrasing elements are emitted, so it is valid inside headings and buttons.
 */
export function QuestText({ text }: { text: string | null | undefined }) {
  const blocks = parseQuestText(text);
  if (blocks.length === 1 && blocks[0].kind === "text") {
    return <span className="whitespace-pre-wrap">{blocks[0].spans.map(renderSpan)}</span>;
  }
  return (
    <>
      {blocks.map((block, i) =>
        block.kind === "code" ? (
          <span
            key={i}
            className="my-2 block overflow-x-auto whitespace-pre rounded-lg border-2 border-slate-800 bg-slate-900 px-3 py-2 text-left font-mono text-xs font-normal leading-relaxed text-cyan-100 shadow-inner sm:text-sm"
          >
            <code>{block.text}</code>
          </span>
        ) : (
          <span key={i} className="block whitespace-pre-wrap">
            {block.spans.map(renderSpan)}
          </span>
        ),
      )}
    </>
  );
}

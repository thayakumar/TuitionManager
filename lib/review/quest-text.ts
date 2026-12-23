/**
 * Light markdown for Review Quest text: the subset the question bank uses.
 *
 * - ```lang fenced blocks``` become code blocks (indentation kept).
 * - `inline code` becomes a code span.
 * - **bold** becomes bold, when the markers sit at word edges, so Python's
 *   `2**3` or `x ** 2` written in plain text stays as it is.
 * - Everything else is plain text; line breaks and leading spaces are kept.
 *
 * It returns tokens, not HTML, so renderers never inject markup.
 */
export type QuestSpan = { text: string; code?: boolean; bold?: boolean };
export type QuestBlock =
  | { kind: "text"; spans: QuestSpan[] }
  | { kind: "code"; lang: string; text: string };

const FENCE = /```([A-Za-z0-9_+#-]*)[ \t]*\n([\s\S]*?)\n?[ \t]*```/g;
const INLINE_CODE = /`([^`\n]+)`/g;

function isWordChar(ch: string | undefined) {
  return ch !== undefined && /[\p{L}\p{N}_]/u.test(ch);
}

/** Positions of `**` markers that can open or close bold in one text segment. */
function boldMarkers(text: string): { at: number; open: boolean; close: boolean }[] {
  const out: { at: number; open: boolean; close: boolean }[] = [];
  for (let i = text.indexOf("**"); i !== -1; i = text.indexOf("**", i + 2)) {
    const before = text[i - 1];
    const after = text[i + 2];
    const open = after !== undefined && !/\s/.test(after) && after !== "*" && !isWordChar(before);
    const close = before !== undefined && !/\s/.test(before) && before !== "*" && !isWordChar(after);
    if (open || close) out.push({ at: i, open, close });
  }
  return out;
}

function parseInline(text: string): QuestSpan[] {
  // Code spans, as [start, end) ranges that include their backticks.
  const code: { start: number; end: number; text: string }[] = [];
  for (const m of text.matchAll(INLINE_CODE))
    code.push({ start: m.index!, end: m.index! + m[0].length, text: m[1] });

  // Find bold markers on a copy with code contents masked, so `**` inside code
  // never counts and a marker next to a code span sees its backtick.
  let masked = text;
  for (const c of code) masked = masked.slice(0, c.start + 1) + "x".repeat(c.end - c.start - 2) + masked.slice(c.end - 1);
  const markers = boldMarkers(masked).filter((m) => !code.some((c) => m.at >= c.start && m.at < c.end));
  const used: number[] = [];
  let opener: number | null = null;
  for (const m of markers) {
    if (opener !== null && m.close) {
      used.push(opener, m.at);
      opener = null;
    } else if (m.open) opener = m.at;
  }

  const spans: QuestSpan[] = [];
  let bold = false;
  const push = (t: string, isCode: boolean) => {
    if (!t) return;
    const prev = spans[spans.length - 1];
    if (prev && !prev.code && !isCode && !!prev.bold === bold) prev.text += t;
    else spans.push({ text: t, ...(isCode ? { code: true } : {}), ...(bold ? { bold: true } : {}) });
  };
  const events = [
    ...code.map((c) => ({ at: c.start, code: c })),
    ...used.map((at) => ({ at, code: null })),
  ].sort((a, b) => a.at - b.at);
  let pos = 0;
  for (const e of events) {
    push(text.slice(pos, e.at), false);
    if (e.code) {
      push(e.code.text, true);
      pos = e.code.end;
    } else {
      bold = !bold;
      pos = e.at + 2;
    }
  }
  push(text.slice(pos), false);
  return spans;
}

export function parseQuestText(source: string | null | undefined): QuestBlock[] {
  const text = String(source ?? "").replace(/\r\n?/g, "\n");
  const blocks: QuestBlock[] = [];
  const pushText = (t: string) => {
    const trimmed = t.replace(/^\n+|\n+$/g, "");
    if (trimmed) blocks.push({ kind: "text", spans: parseInline(trimmed) });
  };
  let last = 0;
  for (const m of text.matchAll(FENCE)) {
    pushText(text.slice(last, m.index));
    blocks.push({ kind: "code", lang: m[1].toLowerCase(), text: m[2] });
    last = m.index! + m[0].length;
  }
  pushText(text.slice(last));
  return blocks;
}

/** The same text with the markup removed, for places that need a plain string. */
export function questTextPlain(source: string | null | undefined): string {
  return parseQuestText(source)
    .map((b) => (b.kind === "code" ? b.text : b.spans.map((s) => s.text).join("")))
    .join("\n");
}

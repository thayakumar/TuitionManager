/**
 * Review Quest content model.
 *
 * A form (Tingkatan) has chapters ("stations" on the world map). Each chapter
 * has an ordered list of checkpoints: one per leaf subtopic (e.g. 2.1.3) plus a
 * section "boss" checkpoint (e.g. 2.1) that interleaves everything in that
 * section. Every checkpoint plays exactly one game, drawing `draw` items from
 * its item pool so retries are not pure memorisation, then a theory crossword.
 *
 * Answers live only on the server. The client receives `ClientItem`s that have
 * every answer key stripped (see lib/review/engine.ts).
 */

export type FormLevel = 1 | 2 | 3 | 4 | 5;

/** Cognitive demand, used for the teacher's skill profile. */
export type Skill =
  | "recall" // terminology, symbols, facts
  | "understand" // explain/classify/compare
  | "apply" // carry out a procedure (convert, calculate)
  | "trace" // predict output / follow an algorithm
  | "debug" // find/classify/fix an error
  | "analyse"; // decompose, pattern, abstraction, design choice

export type GameId =
  | "recall-blast"
  | "odd-one-out"
  | "group-sort"
  | "match-up"
  | "bit-flipper"
  | "conversion-sprint"
  | "rank-order"
  | "parsons"
  | "trace-predict"
  | "bug-hunt"
  | "code-complete"
  | "escape-room";

export type ThemeId = "meadow" | "lagoon" | "frost" | "candy" | "desert" | "volcano";

type ItemBase = {
  /** Globally unique and stable, e.g. "f1-2.1.3-q04". Never reuse an id for different content. */
  id: string;
  skill: Skill;
  /**
   * Question text. Light markdown is rendered (see lib/review/quest-text.ts):
   * **bold**, `inline code`, ```fenced code``` and \n line breaks, with leading
   * spaces kept. LaTeX is not rendered; write maths in Unicode (⌈√n⌉, ×, ≤).
   */
  prompt: string;
  /** Optional monospace block (pseudocode, Scratch blocks as text, HTML). */
  code?: string;
  /** Shown after answering, right or wrong. Teach the idea in 1-3 sentences. */
  explanation: string;
};

export type Choice = {
  id: string;
  text: string;
  /** Misconception tag (key of Chapter.misconceptions) revealed by choosing this distractor. */
  misconception?: string;
};

/** Single correct answer. */
export type McqItem = ItemBase & { kind: "mcq"; options: Choice[]; answer: string };

/** Select every correct option. Partial credit = (hits - false picks) / answers, floored at 0. */
export type MultiItem = ItemBase & { kind: "multi"; options: Choice[]; answer: string[] };

/** Put steps in order. `steps` is authored IN THE CORRECT ORDER; the client shuffles. */
export type OrderItem = ItemBase & {
  kind: "order";
  steps: { id: string; text: string }[];
  /**
   * Other complete orders that are also correct, as lists of step ids. Use it
   * when independent lines may swap (two input reads, sibling tags, two
   * independent table splits), so a working order is never marked wrong.
   */
  altOrders?: string[][];
  /** Misconception when the student's order is wrong (optional). */
  misconception?: string;
};

/** Pair left with right. Partial credit = correct pairs / pairs. */
export type MatchItem = ItemBase & {
  kind: "match";
  /** `misconception` is recorded when the student gives this left side the wrong partner. */
  pairs: { id: string; left: string; right: string; misconception?: string }[];
};

/** Drop cards into buckets. Partial credit = correctly placed / cards. */
export type SortItem = ItemBase & {
  kind: "sort";
  buckets: { id: string; label: string }[];
  cards: { id: string; text: string; bucket: string; misconception?: string }[];
};

/**
 * Typed answer. Matching ignores whitespace and treats curly quotes as straight
 * quotes. It is case-insensitive unless `caseSensitive` is set.
 */
export type InputItem = ItemBase & {
  kind: "input";
  accept: string[];
  /** Numeric items get a decimal keypad, so their accepted answers must not be negative. */
  inputMode?: "numeric" | "text";
  /**
   * Compare letter case exactly. Set this when case is part of the answer,
   * such as Java identifiers (`String`, `Scanner`), literals (`true`) or an
   * ASCII letter. Wrong-case traps can then catch the misconception.
   */
  caseSensitive?: boolean;
  /** Format hint shown in the empty box. It must not equal an accepted answer. */
  placeholder?: string;
  /** Known wrong answers that reveal a misconception. */
  traps?: { answer: string; misconception: string }[];
};

/** Tap the faulty line. `lines` are shown numbered; `answer` is the 0-based line index. */
export type BugItem = ItemBase & {
  kind: "bug";
  lines: string[];
  answer: number;
  /** Misconception when a specific wrong line is picked (0-based index -> tag). */
  lineTraps?: Record<string, string>;
};

/** Toggle bits (MSB first) so the binary value equals `target` (decimal). */
export type BinaryItem = ItemBase & {
  kind: "binary";
  bits: number;
  target: number;
};

/** One theory term. Students see only the Malay; the English is for the teacher's view. */
export type CrosswordWord = {
  /** Stable and unique, e.g. "f1-1.1.1-w03". It reaches the browser, so it must not hint at the answer. */
  id: string;
  /** The textbook's term in capitals, A-Z and single spaces: "TEKNIK LERAIAN". */
  answer: string;
  clue: string;
  answerEn: string;
  clueEn: string;
  /** Printed textbook page that teaches the term. */
  page: number;
};

/**
 * Theory crossword that closes a round. Not part of `Checkpoint.items`: it is
 * attached from lib/review/content/crossword and never drawn from the pool.
 * Partial credit = correct words / words.
 */
export type CrosswordItem = ItemBase & { kind: "crossword"; words: CrosswordWord[] };

/** A question from a level's pool (everything except the closing crossword). */
export type Item =
  | McqItem
  | MultiItem
  | OrderItem
  | MatchItem
  | SortItem
  | InputItem
  | BugItem
  | BinaryItem;

export type ItemKind = Item["kind"];

/** Anything a round can contain. */
export type RoundItem = Item | CrosswordItem;

export type Checkpoint = {
  /** Namespaced and stable: "f1-1.1.3" or boss "f1-1.1". */
  id: string;
  /** Syllabus code shown to students, e.g. "1.1.3". */
  code: string;
  /** English title (Malay term in parentheses where helpful). */
  title: string;
  /** Textbook Malay title. */
  titleMs: string;
  /** True for the section review (e.g. 2.1) that interleaves its children. */
  boss?: boolean;
  game: GameId;
  /** What the student must show, in teacher language. */
  objective: string;
  /** Items drawn per attempt, before the crossword. */
  draw: number;
  items: Item[];
  /** Theory crossword that closes every round. Absent until the form's terms are written. */
  crossword?: CrosswordItem;
};

export type Chapter = {
  /** "f1-ch2" */
  id: string;
  number: number;
  title: string;
  titleMs: string;
  theme: ThemeId;
  /** Short line shown on the station card. */
  blurb: string;
  /** Misconception tag -> teacher-facing description. */
  misconceptions: Record<string, string>;
  checkpoints: Checkpoint[];
};

export type Curriculum = {
  form: FormLevel;
  subject: string;
  /** Bump when items change meaning so analytics can separate versions. */
  version: string;
  chapters: Chapter[];
};

// ---------- client-safe shapes (no answers) ----------

export type ClientCrosswordEntry = {
  id: string;
  number: number;
  dir: "across" | "down";
  row: number;
  col: number;
  /** Letters to fill in, without spaces. */
  length: number;
  /** Letters per word of the term: TEKNIK LERAIAN -> [6, 7]. */
  parts: number[];
  clue: string;
};

export type ClientItem =
  | {
      id: string;
      kind: "crossword";
      skill: Skill;
      prompt: string;
      code?: string;
      rows: number;
      cols: number;
      entries: ClientCrosswordEntry[];
    }
  | (Omit<McqItem, "answer" | "explanation" | "options"> & { options: { id: string; text: string }[] })
  | (Omit<MultiItem, "answer" | "explanation" | "options"> & {
      options: { id: string; text: string }[];
      pick: number;
    })
  | (Omit<OrderItem, "explanation" | "misconception" | "altOrders">)
  | { id: string; kind: "match"; skill: Skill; prompt: string; code?: string; left: { id: string; text: string }[]; right: { id: string; text: string }[] }
  | { id: string; kind: "sort"; skill: Skill; prompt: string; code?: string; buckets: { id: string; label: string }[]; cards: { id: string; text: string }[] }
  | (Omit<InputItem, "accept" | "explanation" | "traps">)
  | (Omit<BugItem, "answer" | "explanation" | "lineTraps">)
  | (Omit<BinaryItem, "explanation">);

/** What a student submits per item. */
export type ItemResponse =
  | { kind: "mcq"; choice: string }
  | { kind: "multi"; choices: string[] }
  | { kind: "order"; order: string[] }
  | { kind: "match"; pairs: Record<string, string> } // leftId -> rightId (pair ids)
  | { kind: "sort"; placement: Record<string, string> } // cardId -> bucketId
  | { kind: "input"; value: string }
  | { kind: "bug"; line: number }
  | { kind: "binary"; value: string } // e.g. "00101101"
  | { kind: "crossword"; words: Record<string, string> }; // wordId -> letters typed

export type Confidence = "sure" | "unsure";

export type GradeResult = {
  score: number; // 0..1
  correct: boolean; // score === 1
  misconception: string | null;
  /** Human-readable correct answer for feedback. */
  solution: string;
  explanation: string;
  /** Crossword only: the result of each word. */
  words?: Record<string, { correct: boolean; answer: string }>;
};

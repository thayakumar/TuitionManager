#!/usr/bin/env node
/**
 * Generate the per-question pedagogical audit for Review Quest.
 *
 * Output (committed):
 *   docs/review-quest-audit/README.md                 index + checkpoint → textbook page map
 *   docs/review-quest-audit/form{N}/{chapter}.md      one dossier per chapter, one card per item
 *   docs/review-quest-audit/items.csv                 machine-readable, one row per item
 *
 * Usage:
 *   KSSM_TEXTBOOK_DIR=/tmp/kssm_textbooks node scripts/generate-review-quest-audit.cjs
 *
 * KSSM_TEXTBOOK_DIR must contain form1.pdf … form5.pdf (the KSSM textbooks, see BOOKS below).
 * `pdftotext` (poppler-utils) is required to read them. Without the PDFs the dossiers are still
 * generated, but the textbook page/line columns are left blank.
 *
 * PROVENANCE NOTE: page numbers were not recorded item-by-item at authoring time. The page ranges
 * and "corroborating textbook line" below are RECONSTRUCTED by this script: page ranges come from
 * the textbook heading for each Standard Pembelajaran code; the corroborating line is the textbook
 * line inside that range sharing the most content words with the item's prompt + answer key.
 * Auditors should treat them as verification pointers, not as authoring-time citations.
 */
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const { execFileSync } = require("node:child_process");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const OUT = path.join(root, "docs", "review-quest-audit");
const BOOK_DIR = process.env.KSSM_TEXTBOOK_DIR || "/tmp/kssm_textbooks";
const TOOLKIT = "CS_Online_Revision_Game_Toolkit_—_ASK_Forms_1–3.md";

// ---------- TS loader (same pattern as scripts/validate-review.cjs) ----------
const cache = new Map();
function load(file) {
  const filename = path.resolve(root, file);
  if (cache.has(filename)) return cache.get(filename).exports;
  const m = new Module(filename, module);
  m.filename = filename;
  m.paths = Module._nodeModulePaths(root);
  cache.set(filename, m);
  const original = m.require.bind(m);
  m.require = (name) => {
    if (name.startsWith(".") || name.startsWith("@/")) {
      const base = name.startsWith("@/") ? path.resolve(root, name.slice(2)) : path.resolve(path.dirname(filename), name);
      for (const candidate of [base + ".ts", path.join(base, "index.ts")]) if (fs.existsSync(candidate)) return load(candidate);
    }
    return original(name);
  };
  m._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    }).outputText,
    filename,
  );
  return m.exports;
}

const { curriculumFor, availableForms } = load("lib/review/curriculum.ts");
const { GAMES } = load("lib/review/games.ts");
const { estimateSeconds } = load("lib/review/validate.ts");
const { standardForCheckpoint, formatItemAnswerKey, orderAlternativesLabel, SKILL_DESCRIPTIONS } = load("lib/review/standards.ts");

// ---------- textbook check ----------
const CHECK_LABEL = {
  BOOK: "answer stated in the book",
  APPLIED: "follows from a rule or example in the book",
  BEYOND: "correct, but not in the chapter text",
};
/** Item id -> the printed page and result recorded in docs/textbook-check/form{N}-questions.csv. */
const textbookCheck = new Map();
for (const form of [1, 2, 3, 4, 5]) {
  const file = path.join(root, "docs", "textbook-check", `form${form}-questions.csv`);
  if (!fs.existsSync(file)) continue;
  const [head, ...rows] = fs
    .readFileSync(file, "utf8")
    .replace(/^\ufeff/, "")
    .trim()
    .split("\n")
    .map((line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2] ?? "").replace(/""/g, '"')));
  for (const row of rows) {
    const get = (name) => row[head.indexOf(name)] ?? "";
    textbookCheck.set(get("question_id"), { page: get("textbook_page"), result: get("result") });
  }
}
const checkLabel = (c) => CHECK_LABEL[c.result] ?? "corrected to match the book";

// ---------- textbooks ----------
// offset = PDF page index − printed page number (verified against the Kandungan of each book).
const BOOKS = {
  1: {
    file: "form1.pdf",
    offset: 8,
    title: "Asas Sains Komputer Tingkatan 1, Buku Teks KSSM (2016, ISBN 978-967-14509-0-1)",
    url: null,
  },
  2: {
    file: "form2.pdf",
    offset: 10,
    title: "Asas Sains Komputer Tingkatan 2, Buku Teks KSSM (KPM2017, ISBN 978-967-14509-3-2)",
    url: "https://drive.google.com/file/d/18XSNGAQErsprLawa3CG6X2vy7U-uqVxj/view",
  },
  3: {
    file: "form3.pdf",
    offset: 10,
    title: "Asas Sains Komputer Tingkatan 3, Buku Teks KSSM (KPM2018, ISBN 978-967-466-319-3)",
    url: "https://drive.google.com/file/d/1EuLMuk0SiE5-1ilLfjOfuK8ooiVzQmGW/view",
  },
  4: {
    file: "form4.pdf",
    offset: 8,
    title: "Sains Komputer Tingkatan 4, Buku Teks KSSM (Oxford Fajar Sdn. Bhd.)",
    url: "https://drive.google.com/file/d/135mZ6lvvtgM-kCmdRweFAuCnzBOjKcM1/view",
  },
  5: {
    file: "form5.pdf",
    offset: 8,
    title: "Sains Komputer Tingkatan 5, Buku Teks KSSM (Oxford Fajar Sdn. Bhd.)",
    url: "https://drive.google.com/file/d/1TSC_bHzexxNPiLSgBZroj7u7Q3nLz6hY/view",
  },
};
// Front matter occupies PDF pages 1..offset; printed page 1 is PDF page offset + 1.

function readBook(form) {
  const pdf = path.join(BOOK_DIR, BOOKS[form].file);
  if (!fs.existsSync(pdf)) return null;
  const txt = execFileSync("pdftotext", ["-layout", pdf, "-"], { maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }).toString("utf8");
  return txt.split("\f");
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Locate [startPdf, endPdf] (1-based PDF page numbers) for every checkpoint of a form. */
function locateCheckpoints(cur, pages, offset) {
  const out = new Map();
  if (!pages) return out;
  // TOC: "1.1.2 (iii) Penukaran ...   8" (Oxford Fajar books prefix some rows with "Bab").
  const toc = new Map();
  for (const line of pages.slice(0, offset).join("\n").split("\n")) {
    const m = line.match(/^\s*(?:Bab\s+)?(\d+\.\d+(?:\.\d+)?)\s*(?:\((i{1,3}|iv|v|vi{0,3})\))?\s+.*?\s(\d{1,3})\s*$/);
    if (m) {
      const key = m[2] ? `${m[1]}(${m[2]})` : m[1];
      if (!toc.has(key)) toc.set(key, Number(m[3]) + offset);
    }
  }
  const headingHits = (code) => {
    const v = code.match(/^(.*?)\((\w+)\)$/);
    const pat = v ? `${esc(v[1])}\\s*\\(${v[2]}\\)` : esc(code);
    const lineStart = new RegExp(`^\\s*${pat}(\\s|$)`);
    const midCol = new RegExp(`\\s{2,}${pat}\\s{2,}`);
    const refGuard = new RegExp(`(?:Rajah|Jadual|Contoh|Aktiviti|Latihan|Situasi)\\s+${pat}`, "i");
    const hits = [];
    pages.forEach((p, i) => {
      if (i < offset) return;
      for (const raw of p.split("\n")) {
        if (refGuard.test(raw)) continue;
        if (lineStart.test(raw) || midCol.test(raw)) {
          hits.push(i + 1);
          break;
        }
      }
    });
    return hits;
  };
  /** First page in [lo, hi] with a roman-numeral subheading like `(ii) Fasa Reka Bentuk...` */
  const romanSearch = (roman, title, lo, hi, openerPages) => {
    const words = [...new Set(tokens(title.replace(/\(.*?\)/g, " ")))];
    const re = new RegExp(`(?:^|\\s{2,})\\(${esc(roman)}\\)\\s+([A-Z]\\S+(?:\\s+\\S+){1,})`);
    for (let p = Math.max(lo, offset + 1); p <= Math.min(hi, pages.length); p++) {
      if (openerPages.has(p)) continue;
      for (const raw of (pages[p - 1] || "").split("\n")) {
        const m = raw.match(re);
        if (!m) continue;
        const rest = m[1].toLowerCase();
        if (!words.length || words.some((w) => rest.includes(w))) return p;
      }
    }
    return null;
  };
  /** First page in [lo, hi] with a heading-like line matching the subtopic title. */
  const titleSearch = (title, lo, hi, openerPages) => {
    const clean = title.replace(/\(.*?\)/g, " ").replace(/^Cabaran Penguasaan.*?:/, "");
    const words = [...new Set(tokens(clean))];
    const hyphen = clean.toLowerCase().match(/\b[a-z]+-[a-z]+\b/g) || [];
    if (words.length < 2 && !hyphen.length) return null;
    const need = Math.max(2, Math.ceil(words.length * 0.6));
    for (let p = Math.max(lo, offset + 1); p <= Math.min(hi, pages.length); p++) {
      if (openerPages.has(p)) continue;
      for (const raw of (pages[p - 1] || "").split("\n")) {
        const t = raw.trim();
        if (t.length > 95) continue; // skip body prose sentences
        const line = t.toLowerCase();
        if (hyphen.length && hyphen.every((h) => line.includes(h)) && words.filter((w) => line.includes(w)).length >= 2) return p;
        if (!hyphen.length && words.filter((w) => line.includes(w)).length >= need) return p;
      }
    }
    return null;
  };
  const chapterStarts = [];
  for (const ch of cur.chapters) {
    const leaves = ch.checkpoints.filter((c) => !c.boss);
    // Chapter-opener pages list every SP code of a section; ignore pages hit by ≥3 sibling codes.
    const hitMap = new Map(leaves.map((c) => [c.code, headingHits(c.code)]));
    const count = new Map();
    for (const hits of hitMap.values()) for (const h of new Set(hits)) count.set(h, (count.get(h) || 0) + 1);
    const openerPages = new Set([...count.entries()].filter(([, n]) => n >= 3).map(([p]) => p));
    const secStart = (code) => toc.get(code.split(".").slice(0, 2).join("."));
    let last = 0;
    const starts = [];
    leaves.forEach((cp, idx) => {
      const own = hitMap.get(cp.code).filter((h) => !openerPages.has(h) && h >= last);
      if (own.length) {
        last = own[0];
        starts.push({ cp, start: own[0], source: "heading" });
        return;
      }
      // Exact Kandungan (table of contents) entry beats heuristic title search.
      const exactToc = toc.get(cp.code);
      if (exactToc && exactToc >= last) {
        last = exactToc;
        starts.push({ cp, start: exactToc, source: "kandungan" });
        return;
      }
      // First subtopic of a section (X.Y.1) whose heading sits on the section-opener page (e.g. Oxford Fajar F5).
      const secPage = secStart(cp.code);
      if (cp.code.endsWith(".1") && secPage && secPage >= last) {
        last = secPage;
        starts.push({ cp, start: secPage, source: "kandungan" });
        return;
      }
      // No own heading or exact TOC entry: search roman subheading or title between neighbouring headings.
      const baseMatch = cp.code.match(/^(.*?)\((\w+)\)$/);
      const base = baseMatch ? baseMatch[1] : cp.code;
      const baseHits = baseMatch ? headingHits(base).filter((h) => !openerPages.has(h) && h >= last) : [];
      const lo = Math.max(last, baseHits[0] ?? 0, secStart(cp.code) ?? 0) || last;
      let hi = lo + 40;
      for (const later of leaves.slice(idx + 1)) {
        const h = hitMap.get(later.code).filter((x) => !openerPages.has(x) && x >= lo);
        if (h.length) {
          hi = h[0];
          break;
        }
      }
      const byRoman = baseMatch && lo ? romanSearch(baseMatch[2], cp.titleMs, lo, hi, openerPages) : null;
      const byTitle = !byRoman && lo ? titleSearch(cp.titleMs, lo, hi, openerPages) : null;
      const baseToc = base !== cp.code ? toc.get(base) : undefined;
      let start = null;
      let source = null;
      if (byRoman) (start = byRoman), (source = "heading");
      else if (byTitle) (start = byTitle), (source = "title");
      else if (baseToc && baseToc >= last) (start = baseToc), (source = "kandungan");
      else if (lo) (start = lo), (source = last ? "inherited" : "section");
      if (start === null) return;
      last = start;
      starts.push({ cp, start, source });
    });
    // A section opens before its first numbered heading: its first level starts where the section does.
    starts.forEach((s, i) => {
      const section = (code) => code.split(".").slice(0, 2).join(".");
      const opens = secStart(s.cp.code);
      const before = starts[i - 1];
      if (before && section(before.cp.code) === section(s.cp.code)) return;
      if (opens && opens < s.start && opens >= (before?.start ?? 0)) s.start = opens;
    });
    chapterStarts.push({ ch, starts });
  }
  chapterStarts.forEach(({ ch, starts }, ci) => {
    const nextChapter = chapterStarts[ci + 1]?.starts[0]?.start;
    starts.forEach((s, i) => {
      const next = starts[i + 1];
      const end = next
        ? Math.max(s.start, next.start)
        : Math.max(s.start, Math.min(pages.length, s.start + 10, nextChapter ? nextChapter - 1 : Infinity));
      out.set(s.cp.id, { start: s.start, end, source: s.source });
    });
    // Boss = union of its section's leaves.
    for (const boss of ch.checkpoints.filter((c) => c.boss)) {
      const kids = starts.filter((s) => s.cp.code.startsWith(boss.code + "."));
      if (!kids.length) continue;
      const a = out.get(kids[0].cp.id);
      const b = out.get(kids[kids.length - 1].cp.id);
      out.set(boss.id, { start: a.start, end: b.end, source: "section" });
    }
  });
  return out;
}

const STOP = new Set(
  (
    "yang dan untuk dalam dengan ini itu ialah adalah akan oleh pada kepada setiap berikut mana antara satu dua tiga atau bagi tidak " +
    "boleh murid soalan pilih padankan susun jawapan betul salah berdasarkan buku teks manakah apakah bagaimana mengapa berapakah " +
    "kenal pasti nyatakan tentukan tersebut sebuah seorang sebagai lebih kurang semua sahaja juga telah sedang masih dari daripada " +
    "maka jika supaya agar iaitu seperti hanya paling kerana sebab apabila dapat perlu mesti hendaklah kita mereka anda dia ialah " +
    "langkah pernyataan pilihan item berikutnya perkara contoh baris kod the and for with that this from what which into each " +
    "your are was were been have has will would could should when then than them they their there these those true false"
  ).split(/\s+/),
);
function tokens(text) {
  return (String(text).toLowerCase().match(/[\p{L}\p{N}_]+/gu) || []).filter(
    (t) => t.length >= 4 && !STOP.has(t) && !/^\d+$/.test(t),
  );
}
function answerText(item) {
  switch (item.kind) {
    case "mcq":
      return item.options.find((o) => o.id === item.answer)?.text ?? "";
    case "multi":
      return item.options.filter((o) => item.answer.includes(o.id)).map((o) => o.text).join(" ");
    case "order":
      return item.steps.map((s) => s.text).join(" ");
    case "match":
      return item.pairs.map((p) => `${p.left} ${p.right}`).join(" ");
    case "sort":
      return item.buckets.map((b) => b.label).join(" ") + " " + item.cards.map((c) => c.text).join(" ");
    case "input":
      return item.accept.join(" ");
    case "bug":
      return item.lines.join(" ");
    default:
      return "";
  }
}
/** Best-matching textbook line(s) inside the checkpoint's page range. */
function corroborate(item, pages, range, offset) {
  if (!pages || !range) return [];
  const weights = new Map();
  for (const t of tokens(item.prompt + " " + (item.code || ""))) weights.set(t, Math.max(weights.get(t) || 0, 1));
  for (const t of tokens(answerText(item) + " " + item.explanation)) weights.set(t, 2);
  if (!weights.size) return [];
  const found = [];
  for (let p = range.start; p <= range.end; p++) {
    const lines = (pages[p - 1] || "").split("\n");
    lines.forEach((raw, idx) => {
      const line = raw.toLowerCase();
      if (line.trim().length < 15) return;
      let score = 0;
      let distinct = 0;
      for (const [t, w] of weights) if (line.includes(t)) (score += w), distinct++;
      if (distinct >= 2 && score >= 3) found.push({ pdf: p, printed: p - offset, line: idx + 1, score, text: raw.replace(/\s+/g, " ").trim() });
    });
  }
  found.sort((a, b) => b.score - a.score || a.pdf - b.pdf);
  const picked = [];
  for (const f of found) {
    if (picked.length >= 2) break;
    if (picked.some((p) => p.pdf === f.pdf)) continue;
    if (picked.length && f.score < picked[0].score * 0.8) break;
    picked.push(f);
  }
  return picked;
}
/** Explicit authored citations inside the item (hlm. X, Rajah, Jadual, Contoh, Aktiviti, Latihan, Kerja Individu). */
function figureRefs(item, pages, offset, range) {
  const text = `${item.prompt}\n${item.code || ""}\n${item.explanation}`;
  const out = [];
  const seen = new Set();
  const pageMatches = text.match(/\b(?:hlm\.?|halaman|muka surat)\s*\d+(?:\s*[–-]\s*\d+)?/gi) || [];
  for (const raw of pageMatches) {
    const ref = raw.replace(/\s+/g, " ").trim();
    const key = ref.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const num = Number(ref.match(/\d+/)?.[0]);
    const pdf = pages && num ? num + offset : null;
    const valid = pdf && pdf >= offset + 1 && pdf <= pages.length;
    out.push({ ref, kind: "page", printed: valid ? num : null, pdf: valid ? pdf : null });
  }
  const refMatches =
    text.match(
      /\b(?:Rajah|Jadual|Contoh|Aktiviti|Situasi|Latihan(?:\s+(?:Formatif|Pengukuhan|Sumatif))?|Kerja\s+(?:Individu|Kumpulan)|Praktis\s+Minda)\s+\d+(?:\.\d+)*/gi,
    ) || [];
  for (const raw of refMatches) {
    const ref = raw.replace(/\s+/g, " ").trim();
    const key = ref.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (!pages) {
      out.push({ ref, kind: "ref", printed: null, pdf: null });
      continue;
    }
    const parts = ref.split(" ");
    const num = parts.pop();
    const label = parts.join("\\s+");
    const re = new RegExp(`${label}\\s+${esc(num)}(?![\\d.])`, "i");
    let hit = null;
    const order = [];
    if (range) for (let p = Math.max(offset + 1, range.start - 3); p <= Math.min(pages.length, range.end + 3); p++) order.push(p);
    for (let p = offset + 1; p <= pages.length; p++) order.push(p);
    for (const p of order) if (re.test(pages[p - 1] || "")) {
      hit = p;
      break;
    }
    out.push({ ref, kind: "ref", printed: hit ? hit - offset : null, pdf: hit });
  }
  return out;
}

// ---------- repo line numbers ----------
const FILE_CACHE = new Map();
function contentFiles(form) {
  const dir = path.join(root, "lib", "review", "content", `form${form}`);
  return fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts").map((f) => path.join(dir, f));
}
function lineIndex(form) {
  if (FILE_CACHE.has(form)) return FILE_CACHE.get(form);
  const idx = new Map();
  for (const file of contentFiles(form)) {
    const rel = path.relative(root, file).split(path.sep).join("/");
    const lines = fs.readFileSync(file, "utf8").split("\n");
    const marks = [];
    lines.forEach((l, i) => {
      const m = l.match(/^\s*["']?id["']?\s*:\s*["'](f\d-[^"']+)["']/);
      if (m) marks.push({ id: m[1], line: i + 1 });
    });
    marks.forEach((mk, i) => {
      const next = marks[i + 1];
      idx.set(mk.id, { file: rel, start: mk.line - 1, end: next ? next.line - 2 : lines.length });
    });
  }
  FILE_CACHE.set(form, idx);
  return idx;
}

// ---------- pedagogy tables ----------
const TK = (a, b) => `toolkit L${a}–L${b}`;
const GAME_SOURCES = {
  "recall-blast": `Activity #1 Cold Recall Blast (${TK(1290, 1305)}); Retrieval Practice (${TK(93, 106)}); Adesope 2017 & Dunlosky 2013 rows (${TK(75, 87)})`,
  "odd-one-out": `Activity #10 Odd One Out (${TK(1418, 1431)}); Elaborative Interrogation (${TK(133, 144)})`,
  "group-sort": `Activity #22 Operator Sorting Game (${TK(1567, 1576)}); Matching & Sorting Games (${TK(784, 801)})`,
  "match-up": `Activity #3 Terminology Match-Up (${TK(1322, 1335)}); Matching & Sorting Games (${TK(784, 801)})`,
  "bit-flipper": `Activity #2 Binary Speed Round (${TK(1306, 1321)}); Form 1 DSKP map (${TK(1042, 1050)})`,
  "conversion-sprint": `Activity #2 Binary Speed Round (${TK(1306, 1321)}); Timed Challenges (${TK(900, 911)})`,
  "rank-order": `Activity #19 Data Unit Ordering Race (${TK(1537, 1546)}); Parsons Problems (${TK(231, 272)})`,
  parsons: `Activity #6 Parsons Problem Set (${TK(1364, 1377)}); Parsons Problems, Ericson 2017 (${TK(231, 272)})`,
  "trace-predict": `Activity #4 Predict-the-Output (${TK(1336, 1349)}) and #8 Trace Table (${TK(1392, 1405)}); Code Tracing, Lister 2004 (${TK(310, 348)}); PRIMM, Sentance 2019 (${TK(273, 309)})`,
  "bug-hunt": `Activity #7 Debug Detective (${TK(1378, 1391)}); Debugging Detective Games, Sun 2024 (${TK(349, 381)}); Error-Based Learning (${TK(157, 168)})`,
  "code-complete": `Activity #9 Code Completion Sprint (${TK(1406, 1417)}); Code Completion Games (${TK(408, 427)}); Worked Examples & Faded Guidance (${TK(169, 178)})`,
  "escape-room": `Activity #12 Mini Escape Room (${TK(1446, 1459)}); Interleaving & Mixed Practice (${TK(121, 132)}); Digital Escape Rooms (${TK(820, 839)})`,
};
const KIND_WHY = {
  mcq: "Single-best-answer MCQ. Each wrong option is written as a believable wrong idea, so a wrong choice tells the teacher *which* idea the student holds rather than being random noise. MCQ practice testing: g = 0.70 (Adesope 2017, toolkit L79). Validator: 3–5 options, the keyed option may not carry a misconception tag.",
  multi: "Select-all-that-apply. Removes the one-answer elimination shortcut: every option must be judged on its own against the concept boundary. Partial credit = (hits − false picks) / answers, floored at 0, so guessing everything is penalised.",
  order: "Sequencing (Parsons / rank-order). Tests relational, procedural understanding: the student must know not only the steps but why each must come before the next. Same learning as writing from scratch in less time (Ericson 2017, toolkit L231–L272). Validator: 3–9 steps, authored in the correct order and shuffled on the client. Independent steps that may swap are listed in `altOrders`, and every listed order grades as correct.",
  match: "Paired-associate matching. Low-load retrieval of term ↔ meaning or example ↔ concept links; all pairs are discriminated at once, so confusing two neighbouring concepts costs two pairs. Partial credit = correct pairs / pairs (toolkit #3, L1322–L1335).",
  sort: "Classification into buckets. Every card is an independent boundary judgement, which exposes fuzzy category boundaries better than a single MCQ. Partial credit = cards placed correctly / cards (toolkit #22, L1567–L1576).",
  input: "Constructed response (typed). There are no options to eliminate, so the student has to produce the value or term. Matching ignores case and whitespace. Known wrong answers are trapped so the error can be named.",
  bug: "Tap the faulty line. Error-based learning: the student has to compare intended and actual behaviour line by line to locate the defect (debugging interventions g = 0.64, game-based g = 0.94, Sun 2024, toolkit L349–L381).",
  binary: "Bit-toggle construction. Building a value switch by switch makes the 2ⁿ place values concrete before abstract conversion (toolkit #2, L1306–L1321). A reversed-weight answer is detected automatically as `bin-weights-reversed`.",
};
const SKILL_INFO = {
  recall: { bloom: "Remember", tp: "TP1–TP2", tested: "can retrieve the textbook term, definition, symbol or rule without cues" },
  understand: { bloom: "Understand", tp: "TP2–TP3", tested: "can explain, classify or compare, recognising the idea when it is worded differently or shown as an example" },
  apply: { bloom: "Apply", tp: "TP3–TP4", tested: "can carry out the procedure (convert, calculate, construct, write) correctly on a given case" },
  trace: { bloom: "Apply / Analyse", tp: "TP4", tested: "can mentally execute the algorithm, code, query or circuit and predict the exact state or output" },
  debug: { bloom: "Analyse / Evaluate", tp: "TP4–TP5", tested: "can locate and diagnose a defect by comparing intended and actual behaviour" },
  analyse: { bloom: "Analyse / Evaluate", tp: "TP5", tested: "can break down an unfamiliar scenario, apply criteria, or justify a design choice" },
};

function contextOf(item) {
  const text = `${item.prompt} ${item.explanation}`;
  if (/buku teks|\b(?:hlm\.?|halaman|muka surat)\s*\d+|\b(?:Rajah|Jadual|Contoh|Aktiviti|Situasi|Latihan(?:\s+(?:Formatif|Pengukuhan|Sumatif))?|Kerja\s+(?:Individu|Kumpulan)|Praktis\s+Minda|Tahukah\s+Anda)\b/i.test(text))
    return ["Textbook-anchored", "The item cites or adapts a page, figure, table, worked example, or activity from the textbook, so a student who studied that page meets the familiar representation. This checks fidelity to the taught material before transfer is asked for."];
  if (item.kind === "bug" || item.code)
    return ["Code / notation-based", "The item presents pseudocode, code, markup, SQL or a truth-table style block, because the standard is assessed through reading or producing that notation (SPM / UASA papers use the same representation)."];
  if (item.prompt.length > 110)
    return ["Applied scenario", "A short Malaysian school or everyday situation is used so the student must transfer the concept to a new context instead of matching memorised wording (Transfer of Learning, toolkit L211–L218)."];
  return ["Direct / definitional", "A short, direct prompt keeps the working-memory load on the one concept or procedure being practised, with no story to decode (Cognitive Load Theory, toolkit L179–L188)."];
}

/** Item-specific construction facts, computed from the item itself. */
function designDetail(item, misc) {
  const list = (a) => a.map((x) => `“${md(x)}”`).join(", ");
  switch (item.kind) {
    case "binary": {
      const bin = item.target.toString(2).padStart(item.bits, "0");
      const ones = [...bin].map((b, i) => (b === "1" ? 2 ** (item.bits - 1 - i) : null)).filter((v) => v !== null);
      const facts = [`target ${item.target} on ${item.bits} switches needs the place values ${ones.join(" + ") || "none"}`];
      if (/^0/.test(bin)) facts.push("the leading switch stays OFF, so the student must judge that the largest weight is too big");
      if (/10+1/.test(bin)) facts.push("there is a 0 between 1s, so filling switches left-to-right without subtracting fails");
      if (item.target === 2 ** item.bits - 1) facts.push("every switch is ON (the maximum for this width)");
      if (bin !== [...bin].reverse().join("")) facts.push("the pattern is not a palindrome, so reading the weights in reverse gives a different, detectable answer");
      return facts.join("; ") + ".";
    }
    case "mcq":
    case "multi": {
      const ans = new Set(Array.isArray(item.answer) ? item.answer : [item.answer]);
      const wrong = item.options.filter((o) => !ans.has(o.id));
      const tagged = wrong.filter((o) => o.misconception);
      return `${item.options.length} options, ${ans.size} keyed${item.kind === "multi" ? " (the client tells the student how many to pick, so the task is judging each option, not guessing the count)" : ""}; ${tagged.length} of ${wrong.length} distractors map to a named misconception${
        tagged.length ? ` (${[...new Set(tagged.map((o) => o.misconception))].map((t) => `\`${t}\``).join(", ")})` : ""
      }. Options are shuffled per attempt, so position cannot be memorised.`;
    }
    case "input":
      return `Accepted forms: ${list(item.accept)}${item.inputMode === "numeric" ? " (numeric keypad)" : ""}. ${
        (item.traps ?? []).length ? `Trapped wrong answers: ${(item.traps ?? []).map((t) => `“${md(t.answer)}” → \`${t.misconception}\``).join("; ")}.` : "No trapped wrong answers."
      }`;
    case "bug": {
      const traps = Object.entries(item.lineTraps ?? {});
      return `${item.lines.length} lines; the defect is on line ${item.answer + 1} (“${md(item.lines[item.answer].trim())}”). ${
        traps.length ? `Lines ${traps.map(([l]) => Number(l) + 1).join(", ")} are deliberate look-alikes that a student holding ${traps.map(([, t]) => `\`${t}\``).join(", ")} would pick.` : "Other lines are correct and untagged."
      }`;
    }
    case "sort": {
      const tagged = item.cards.filter((c) => c.misconception);
      return `${item.cards.length} cards into ${item.buckets.length} buckets (${list(item.buckets.map((b) => b.label))}). ${
        tagged.length ? `${tagged.length} card(s) are boundary cases chosen because they are commonly misfiled: ${list(tagged.map((c) => c.text))}.` : "No card carries a misconception tag."
      }`;
    }
    case "match":
      return `${item.pairs.length} pairs, both columns shuffled per attempt. Terms on the left: ${list(item.pairs.map((p) => p.left))}. Putting neighbouring concepts in one grid forces discrimination between them.`;
    case "order":
      return `${item.steps.length} steps; correct sequence starts with “${md(item.steps[0].text)}” and ends with “${md(item.steps[item.steps.length - 1].text)}”. Steps are shuffled on the client.${
        item.misconception ? ` A wrong order is logged as \`${item.misconception}\`: ${md(misc[item.misconception] ?? "")}` : ""
      }`;
  }
  return "";
}

// ---------- markdown helpers ----------
const md = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ↵ ");
const block = (s) => String(s ?? "").replace(/```/g, "ˋˋˋ");
const letter = (i) => String.fromCharCode(65 + i);
function pageLabel(r, offset) {
  if (!r) return "—";
  const a = r.start - offset;
  const b = r.end - offset;
  return a === b ? `p. ${a} (PDF p. ${r.start})` : `pp. ${a}–${b} (PDF pp. ${r.start}–${r.end})`;
}

function responseTable(item, misc) {
  const rows = [];
  const tag = (t) => (t ? `\`${t}\` — ${md(misc[t] ?? "(description missing)")}` : "");
  switch (item.kind) {
    case "mcq":
    case "multi": {
      const ans = new Set(Array.isArray(item.answer) ? item.answer : [item.answer]);
      rows.push("| Option | Text | Status | What choosing it tells the teacher |", "|---|---|---|---|");
      item.options.forEach((o, i) => {
        const ok = ans.has(o.id);
        rows.push(
          `| ${letter(i)} | ${md(o.text)} | ${ok ? "**Correct**" : "Distractor"} | ${
            ok ? "Holds the target concept." : o.misconception ? tag(o.misconception) : "Untagged plausible distractor: wrong, but not attributed to a named misconception."
          } |`,
        );
      });
      break;
    }
    case "input": {
      rows.push("| Response | Status | Interpretation |", "|---|---|---|");
      rows.push(`| ${item.accept.map((a) => `\`${md(a)}\``).join(", ")} | **Accepted** | Correct value / term. |`);
      for (const t of item.traps ?? []) rows.push(`| \`${md(t.answer)}\` | Trap | ${tag(t.misconception)} |`);
      if (!(item.traps ?? []).length) rows.push("| any other | Wrong | Not attributed to a named misconception. |");
      break;
    }
    case "bug": {
      rows.push("| Line | Code | Status | Interpretation |", "|---|---|---|---|");
      item.lines.forEach((l, i) => {
        const trap = item.lineTraps?.[String(i)];
        rows.push(
          `| ${i + 1} | \`${md(l) || " "}\` | ${i === item.answer ? "**Faulty line**" : trap ? "Trap" : "—"} | ${
            i === item.answer ? "Correctly located defect." : trap ? tag(trap) : ""
          } |`,
        );
      });
      break;
    }
    case "sort": {
      rows.push("| Card | Correct bucket | Misconception if misplaced |", "|---|---|---|");
      for (const c of item.cards)
        rows.push(`| ${md(c.text)} | ${md(item.buckets.find((b) => b.id === c.bucket)?.label)} | ${c.misconception ? tag(c.misconception) : "—"} |`);
      break;
    }
    case "match": {
      rows.push("| Left | Correct partner |", "|---|---|");
      for (const p of item.pairs) rows.push(`| ${md(p.left)} | ${md(p.right)} |`);
      break;
    }
    case "order": {
      rows.push("| # | Step (correct position) |", "|---|---|");
      item.steps.forEach((s, i) => rows.push(`| ${i + 1} | ${md(s.text)} |`));
      if (item.altOrders?.length) rows.push("", `Also graded correct (authored step numbers): ${orderAlternativesLabel(item)}`);
      if (item.misconception) rows.push("", `Any wrong order is attributed to ${tag(item.misconception)}`);
      break;
    }
    case "binary": {
      const bin = item.target.toString(2).padStart(item.bits, "0");
      const rev = bin.split("").reverse().join("");
      rows.push(
        "| Response | Status | Interpretation |",
        "|---|---|---|",
        `| \`${bin}\` | **Correct** | ${item.target} built from place values ${bin
          .split("")
          .map((b, i) => (b === "1" ? 2 ** (item.bits - 1 - i) : null))
          .filter((v) => v !== null)
          .join(" + ") || "0"}. |`,
      );
      if (rev !== bin) rows.push(`| \`${rev}\` | Auto-trap | \`bin-weights-reversed\` — place values read right-to-left (MSB/LSB swapped). |`);
      break;
    }
  }
  return rows.join("\n");
}

function tagsOf(item) {
  const s = new Set();
  if (item.options) for (const o of item.options) if (o.misconception) s.add(o.misconception);
  for (const t of item.traps ?? []) s.add(t.misconception);
  for (const t of Object.values(item.lineTraps ?? {})) s.add(t);
  for (const c of item.cards ?? []) if (c.misconception) s.add(c.misconception);
  if (item.misconception) s.add(item.misconception);
  if (item.kind === "binary") s.add("bin-weights-reversed");
  return [...s];
}

function itemCard(ctx, cp, item, n) {
  const { form, misc, pages, book, ranges, lines, std } = ctx;
  const loc = lines.get(item.id);
  const range = ranges.get(cp.id);
  const sk = SKILL_INFO[item.skill];
  const [ctxType, ctxWhy] = contextOf(item);
  const tags = tagsOf(item);
  const sameSkill = cp.items.filter((i) => i.skill === item.skill).length;
  const ev = corroborate(item, pages, range, book.offset);
  const figs = figureRefs(item, pages, book.offset, range);
  const checked = textbookCheck.get(item.id);
  const startPage = ev[0]?.printed ?? checked?.page;
  ctx.rows.push({ item, cp, loc, range, ev, figs, tags, checked });

  const out = [];
  out.push(`#### ${n}. \`${item.id}\` · ${item.kind} · ${item.skill}`, "");
  out.push(
    `- **Repo location:** [\`${loc?.file}\` L${loc?.start}–L${loc?.end}](${ctx.up}${loc?.file}#L${loc?.start}-L${loc?.end})`,
    `- **Textbook section:** ${cp.code} ${md(cp.titleMs)}, ${pageLabel(range, book.offset)}`,
  );
  if (checked)
    out.push(`- **Checked against the textbook:** ${checked.page ? `p. ${checked.page}, ` : ""}${checkLabel(checked)}`);
  if (figs.length)
    out.push(
      `- **Author-cited textbook reference in item:** ${figs
        .map((f) =>
          f.kind === "page"
            ? f.pdf
              ? `${f.ref} (PDF p. ${f.pdf})`
              : f.ref
            : f.printed
              ? `${f.ref} → p. ${f.printed} (PDF p. ${f.pdf})`
              : `${f.ref} → not located automatically`,
        )
        .join("; ")}`,
    );
  if (ev.length)
    out.push(
      `- **Corroborating textbook line(s) (auto-matched):** ${ev
        .map((e) => `p. ${e.printed} (PDF p. ${e.pdf}), line ${e.line}: “${md(e.text.slice(0, 160))}”`)
        .join("; ")}`,
    );
  else if (pages) out.push("- **Corroborating textbook line:** no strong word match. The item draws on the section as a whole or on teacher-authored context; check it against the page range above.");
  out.push("", "**Prompt**", "", "> " + md(item.prompt).replace(/ ↵ /g, "\n> "), "");
  if (item.code) out.push("```", block(item.code), "```", "");
  if (item.kind === "bug") out.push("```", block(item.lines.map((l, i) => `${i + 1}  ${l}`).join("\n")), "```", "");
  out.push(`**Answer key:** ${md(formatItemAnswerKey(item))}`, "");
  out.push("**Responses and what each one diagnoses**", "", responseTable(item, misc), "");
  out.push("**Teacher's audit questions**", "");
  out.push(
    `- *What is this question testing?* Whether the student ${sk.tested}, applied to “${md(cp.title)}”. Cognitive demand: **${item.skill}** (Bloom: ${sk.bloom}; ${SKILL_DESCRIPTIONS[item.skill]}).`,
    `- *Which objective does it measure?* KSSM SP ${md(std.standardPembelajaranMs)} — *${md(std.standardPembelajaranEn)}* Mastery evidence sought: ${md(std.measuring)} Indicative DSKP band: ${sk.tp} (author's mapping of skill level to Tahap Penguasaan, not printed in the DSKP for this item).`,
    `- *Why this question?* It operationalises SP ${cp.code} at the ${item.skill} level. It is one of ${sameSkill} ${item.skill} item(s) in a ${cp.items.length}-item pool from which ${cp.draw} are drawn per attempt (unseen items first, then missed ones), so different attempts sample the standard from different angles. Context: **${ctxType}**. ${ctxWhy}`,
    `- *Why this format?* ${KIND_WHY[item.kind]}`,
    `- *How was this particular item built?* ${designDetail(item, misc)}`,
    tags.length
      ? `- *Why these wrong answers?* They are written to surface ${tags.length} documented misconception(s): ${tags.map((t) => `\`${t}\``).join(", ")}. When a student picks one, the tag is logged so the teacher's dashboard shows the specific misunderstanding rather than just a lost mark.`
      : `- *Why these wrong answers?* No misconception tag is attached, so a wrong response costs marks but is not attributed. ${
          item.kind === "match" || item.kind === "order" ? "For this format the crossed pairs / misplaced steps are visible in the response log." : "An auditor may recommend tagging the strongest distractor."
        }`,
    `- *What feedback does the student see?* “${md(item.explanation)}”`,
    `- *If the student gets it wrong, what next?* ${
      tags.length ? "Check which tag fired in the attempt log and address that misconception first; then" : "Ask the student to explain their answer aloud (self-explanation, toolkit L133–L144); then"
    } re-teach from textbook ${pageLabel(range, book.offset).replace(/ \(PDF.*\)$/, "")}${startPage ? ` (start at p. ${startPage})` : ""}. The next attempt draws unseen items first and then the missed ones, so the same idea is retrieved again after a gap.`,
    "",
  );
  return out.join("\n");
}

function checkpointSection(ctx, cp) {
  const { book, ranges, lines, form } = ctx;
  const std = standardForCheckpoint(cp);
  const range = ranges.get(cp.id);
  const game = GAMES[cp.game];
  const kinds = {};
  const skills = {};
  for (const it of cp.items) (kinds[it.kind] = (kinds[it.kind] || 0) + 1), (skills[it.skill] = (skills[it.skill] || 0) + 1);
  const first = lines.get(cp.items[0]?.id);
  const last = lines.get(cp.items[cp.items.length - 1]?.id);
  const cpLine = lines.get(cp.id);
  const tagged = cp.items.filter((i) => tagsOf(i).length).length;
  const out = [];
  out.push(`### ${cp.boss ? "Boss " : ""}${cp.code} — ${md(cp.titleMs)}`, "");
  out.push(
    "| Field | Value |",
    "|---|---|",
    `| Checkpoint id | \`${cp.id}\`${cp.boss ? " (boss: interleaves every subtopic of the section)" : ""} |`,
    `| Repo | [\`${first?.file}\` L${cpLine?.start ?? first?.start}–L${last?.end}](${ctx.up}${first?.file}#L${cpLine?.start ?? first?.start}-L${last?.end}) |`,
    `| Standard Kandungan | ${md(std.standardKandungan)} |`,
    `| Standard Pembelajaran (BM) | ${md(std.standardPembelajaranMs)} |`,
    `| Standard Pembelajaran (EN) | ${md(std.standardPembelajaranEn)} |`,
    `| What mastery looks like | ${md(std.measuring)} |`,
    `| Checkpoint objective (shown to teacher) | ${md(cp.objective)} |`,
    `| Textbook pages | ${pageLabel(range, book.offset)}${range ? ` — located by ${range.source === "heading" ? "the SP heading in the body text" : range.source === "kandungan" ? "the Kandungan (table of contents) entry" : range.source === "title" ? "the subtopic title in the body text (no numbered heading)" : range.source === "section" ? "the section start" : "inheritance from the previous subtopic (no own heading found)"}` : ""} |`,
    `| Game | **${game.name}** (\`${cp.game}\`) — ${md(game.evidence)} |`,
    `| Pedagogy source | ${GAME_SOURCES[cp.game]} |`,
    `| Pool / draw | ${cp.items.length} items, ${cp.draw} drawn per attempt, ≈${Math.round(estimateSeconds(cp))} s per attempt (validator window 300–480 s) |`,
    `| Formats | ${Object.entries(kinds).map(([k, v]) => `${k} ${v}`).join(", ")} |`,
    `| Skills | ${Object.entries(skills).map(([k, v]) => `${k} ${v}`).join(", ")} |`,
    `| Items with misconception diagnostics | ${tagged} / ${cp.items.length} |`,
    "",
  );
  out.push(
    `**Why this game for this subtopic.** The standard asks students to “${md(std.standardPembelajaranMs.replace(/^\S+\s/, ""))}”. ${
      cp.boss
        ? "As a section boss, the escape-room mixes items from every subtopic so the student has to identify the problem type before solving it (interleaving). Passing it at ≥ 80% is the mastery gate for the section."
        : `${game.name} was chosen because its task matches the verb of the standard: ${game.tagline}`
    }`,
    "",
  );
  cp.items.forEach((it, i) => out.push(itemCard({ ...ctx, std }, cp, it, i + 1)));
  return out.join("\n");
}

function csvCell(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const indexRows = [];
  const csv = [
    [
      "form", "chapter_id", "checkpoint_id", "sp_code", "boss", "game", "item_id", "kind", "skill", "repo_file", "line_start", "line_end",
      "textbook_printed_pages", "textbook_pdf_pages", "authored_citations", "evidence_printed_page", "evidence_pdf_page", "evidence_line", "evidence_text",
      "misconception_tags", "prompt", "answer_key", "checked_page", "checked_result",
    ].join(","),
  ];
  const pageMap = [];
  let total = 0;
  let withEvidence = 0;
  let withAuthored = 0;
  for (const form of availableForms()) {
    const cur = curriculumFor(form);
    const book = BOOKS[form];
    const pages = readBook(form);
    const ranges = locateCheckpoints(cur, pages, book.offset);
    const lines = lineIndex(form);
    // checkpoint ids sit on their own `id:` line too
    const dir = path.join(OUT, `form${form}`);
    fs.mkdirSync(dir, { recursive: true });
    for (const ch of cur.chapters) {
      const ctx = { form, misc: ch.misconceptions, pages, book, ranges, lines, rows: [], up: "../../../../" };
      const sections = new Map();
      for (const cp of ch.checkpoints) {
        const sec = cp.code.split(".").slice(0, 2).join(".");
        if (!sections.has(sec)) sections.set(sec, []);
        sections.get(sec).push(cp);
      }
      const chDir = path.join(dir, ch.id);
      fs.mkdirSync(chDir, { recursive: true });
      const sectionLinks = [];
      for (const [sec, cps] of sections) {
        const body = cps.map((cp) => checkpointSection(ctx, cp)).join("\n---\n\n");
        const secFile = `${sec}.md`;
        const head = [
          `# Pedagogical audit — Form ${form}, Section ${sec}`,
          "",
          `[← Bab ${ch.number}: ${md(ch.titleMs)} (summary & misconception register)](../${ch.id}.md) · [All chapters](../../README.md)`,
          "",
          `> Generated by \`scripts/generate-review-quest-audit.cjs\` from the live bank (curriculum \`${cur.version}\`). Do not hand-edit; regenerate. Textbook: ${book.title}. Printed page = PDF page − ${book.offset}. Items citing \`hlm.\` / \`Rajah\` / \`Jadual\` / \`Contoh\` / \`Aktiviti\` carry author-cited references; section page ranges and corroborating lines are reconstructed verification pointers (see the chapter summary).`,
          "",
          ...cps.map((cp) => `- [${cp.boss ? "Boss " : ""}${cp.code} ${md(cp.titleMs)}](#${slug(`${cp.boss ? "Boss " : ""}${cp.code} — ${cp.titleMs}`)}) — ${cp.items.length} items`),
          "",
          "---",
          "",
        ].join("\n");
        fs.writeFileSync(path.join(chDir, secFile), head + body + "\n");
        sectionLinks.push(
          `| [${sec}](${ch.id}/${secFile}) | ${cps.map((cp) => `${cp.boss ? "**Boss** " : ""}${cp.code} ${md(cp.titleMs)}`).join("<br>")} | ${cps.reduce((s, cp) => s + cp.items.length, 0)} |`,
        );
      }
      const used = new Map();
      for (const r of ctx.rows) for (const t of r.tags) used.set(t, (used.get(t) || 0) + 1);
      const head = [
        `# Pedagogical audit — Form ${form}, Bab ${ch.number}: ${ch.titleMs}`,
        "",
        `[All chapters](../README.md) · Generated by [\`scripts/generate-review-quest-audit.cjs\`](../../../scripts/generate-review-quest-audit.cjs) from the live bank (curriculum \`${cur.version}\`). Do not hand-edit; regenerate.`,
        "",
        `**Textbook:** ${book.title}${book.url ? ` — [Drive](${book.url})` : ""}. Printed page = PDF page − ${book.offset}.`,
        "",
        "> [!IMPORTANT]",
        "> **How to read the source columns.** Items were authored from each checkpoint's KSSM textbook section and DSKP Standard Pembelajaran. Where an item card shows **Author-cited textbook reference in item**, that `hlm.` / `Rajah` / `Jadual` / `Contoh` / `Aktiviti` / `Latihan` citation was written directly into the question or explanation at authoring time. For all other items, page numbers were **not** logged individually while writing; the **Textbook section** page ranges and **Corroborating textbook line(s) (auto-matched)** are **reconstructed afterwards** by this script (ranges from the SP heading or Kandungan, corroborating line by highest lexical overlap inside that range). Treat reconstructed entries as fast verification pointers, not as authoring-time footnotes. Scenario wording (Malaysian names, shops, school events) is original teacher-authored transfer context. The “Teacher's audit questions” on each card are assembled deterministically from the item's live metadata (skill, format, misconception tags, DSKP standard, answer key).",
        "",
        `## Chapter summary`,
        "",
        `| Checkpoints | Items | Items with author-cited textbook refs | Misconception tags defined | Tags used by ≥1 item |`,
        `|---:|---:|---:|---:|---:|`,
        `| ${ch.checkpoints.length} | ${ctx.rows.length} | ${ctx.rows.filter((r) => r.figs.length).length} | ${Object.keys(ch.misconceptions).length} | ${used.size} |`,
        "",
        "## Section files (one card per question)",
        "",
        "| Section | Checkpoints | Items |",
        "|---|---|---:|",
        ...sectionLinks,
        "",
        "## Misconception register",
        "",
        "| Tag | Teacher-facing description | Items using it |",
        "|---|---|---:|",
        ...Object.entries(ch.misconceptions).map(([t, d]) => `| \`${t}\` | ${md(d)} | ${used.get(t) || 0} |`),
        ...(used.has("bin-weights-reversed") && !ch.misconceptions["bin-weights-reversed"]
          ? ["| `bin-weights-reversed` | (engine built-in) Place values read in the wrong direction. | " + used.get("bin-weights-reversed") + " |"]
          : []),
        "",
      ].join("\n");
      fs.writeFileSync(path.join(dir, `${ch.id}.md`), head);
      indexRows.push(`| ${form} | ${ch.number} | [${md(ch.titleMs)}](form${form}/${ch.id}.md) | ${ch.checkpoints.length} | ${ctx.rows.length} |`);
      for (const cp of ch.checkpoints) {
        const r = ranges.get(cp.id);
        const sec = cp.code.split(".").slice(0, 2).join(".");
        pageMap.push(`| ${form} | [\`${cp.id}\`](form${form}/${ch.id}/${sec}.md) | ${md(cp.titleMs)} | ${pageLabel(r, book.offset)} | ${r?.source ?? "—"} |`);
      }
      for (const r of ctx.rows) {
        total++;
        if (r.ev.length) withEvidence++;
        if (r.figs.length) withAuthored++;
        const e = r.ev[0];
        csv.push(
          [
            form, ch.id, r.cp.id, r.cp.code, r.cp.boss ? 1 : 0, r.cp.game, r.item.id, r.item.kind, r.item.skill, r.loc?.file, r.loc?.start, r.loc?.end,
            r.range ? `${r.range.start - book.offset}-${r.range.end - book.offset}` : "", r.range ? `${r.range.start}-${r.range.end}` : "",
            r.figs.map((f) => f.ref).join("; "),
            e?.printed ?? "", e?.pdf ?? "", e?.line ?? "", e?.text ?? "", r.tags.join(" "), r.item.prompt, formatItemAnswerKey(r.item),
            r.checked?.page ?? "", r.checked ? checkLabel(r.checked) : "",
          ]
            .map(csvCell)
            .join(","),
        );
      }
    }
  }
  fs.writeFileSync(path.join(OUT, "items.csv"), csv.join("\n") + "\n");
  const readme = [
    "# Review Quest — per-question pedagogical audit",
    "",
    "Generated by [`scripts/generate-review-quest-audit.cjs`](../../scripts/generate-review-quest-audit.cjs). Overview, schema, pedagogy, and grading rules: [`docs/REVIEW-QUEST-AUDIT-GUIDE.md`](../REVIEW-QUEST-AUDIT-GUIDE.md).",
    "",
    `- **${total} items** across **${indexRows.length} chapters** and **36 section dossiers** (one card per question).`,
    `- **${withAuthored} items (${((withAuthored / total) * 100).toFixed(1)}%)** carry an explicit author-cited textbook reference (\`hlm.\`, \`Rajah\`, \`Jadual\`, \`Contoh\`, \`Aktiviti\`, \`Latihan\`, \`Kerja Individu\`) written directly inside the question or explanation.`,
    `- **${withEvidence} items (${((withEvidence / total) * 100).toFixed(1)}%)** have at least one auto-matched corroborating textbook line inside their checkpoint's page range; the rest are explicitly flagged on their card.`,
    `- **${textbookCheck.size} items** (Forms 1 and 2) were each checked against the textbook page that teaches them; the page and result are on the card. Method and limits: [\`docs/REVIEW-QUEST-PLAN.md\`](../REVIEW-QUEST-PLAN.md).`,
    "- [`items.csv`](items.csv): machine-readable table with one row per item (repo file/lines, SP code, textbook printed/PDF pages, authored citations, corroborating textbook page/line/quote, misconception tags, prompt, answer key, checked page and result) for scripted audits.",
    "",
    "## Chapter dossiers",
    "",
    "| Form | Bab | Chapter | Checkpoints | Items |",
    "|---:|---:|---|---:|---:|",
    ...indexRows,
    "",
    "## Checkpoint → textbook page map",
    "",
    "`source` = how the page was located: `heading` (SP code heading in the body), `kandungan` (table of contents), `title` (subtopic title matched in body text), `section` (section span / boss union), `inherited` (no own heading; shares the previous subtopic's start).",
    "",
    "| Form | Checkpoint | Title | Textbook pages | Source |",
    "|---:|---|---|---|---|",
    ...pageMap,
    "",
    "## Reproduce",
    "",
    "```bash",
    "# put form1.pdf … form5.pdf (KSSM textbooks) in one folder; needs poppler-utils (pdftotext)",
    "KSSM_TEXTBOOK_DIR=/path/to/textbooks node scripts/generate-review-quest-audit.cjs",
    "# check any corroborating line, e.g. Form 2 PDF page 22 line 14:",
    "pdftotext -layout -f 22 -l 22 form2.pdf - | sed -n '14p'",
    "```",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(OUT, "README.md"), readme);
  console.log(`wrote ${indexRows.length} dossiers, ${total} items, authored_refs=${withAuthored}, evidence=${withEvidence}`);
}

function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

main();

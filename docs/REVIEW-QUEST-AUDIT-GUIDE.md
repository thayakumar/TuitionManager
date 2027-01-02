# Review Quest Question Bank: Complete Architecture, Pedagogy & External Audit Guide

> **Purpose of this document**: This specification provides an exhaustive, ground-truth reference for an independent AI agent or human curriculum auditor reviewing the **Review Quest** question banks, answer keys, misconception diagnostics, and grading engine in `TuitionManager`. Every count, file path, schema constraint, textbook source, and grading equation below reflects the live codebase.
>
> **Deep Per-Question Pedagogical Audit (`docs/review-quest-audit/`)**: Sections 1–7 cover system architecture, corpus totals, grading equations, and the 10-point audit rubric. **Sections 8–12** below document source provenance, textbook editions & verified PDF-to-printed page offsets, research/toolkit line traceability for all 12 game modes, a Teacher's Pedagogical Q&A, and direct links to the **54 generated Markdown audit files** (17 chapter dossiers + 36 section files containing an individual pedagogical audit card for **every single one of the 4,555 questions**) plus the machine-readable [`docs/review-quest-audit/items.csv`](review-quest-audit/items.csv).

---

## 1. Executive Summary & Corpus Inventory

**Review Quest** covers the complete Malaysian secondary school Computer Science pathway under the Ministry of Education (*Kementerian Pendidikan Malaysia*, **KPM**) **KSSM** curriculum:

- **Lower Secondary (Tingkatan 1–3)**: *Asas Sains Komputer (ASK)*
- **Upper Secondary (Tingkatan 4–5)**: *Sains Komputer (SK — Kod Kertas SPM 3770)*

### Verified Corpus Totals (Static Authored Baseline)

| Metric | Form 1 (ASK) | Form 2 (ASK) | Form 3 (ASK) | Form 4 (SK) | Form 5 (SK) | **Grand Total** |
|---|---:|---:|---:|---:|---:|---:|
| **Curriculum Version** | `f1-v7-bm` | `f2-v7-bm` | `f3-v7-bm` | `f4-v7-bm` | `f5-v7-bm` | **5 Curricula** |
| **Chapters (*Bab*)** | 4 | 3 | 4 | 3 | 3 | **17** |
| **Leaf Subchapter Checkpoints** | 36 | 31 | 40 | 52 | 52 | **211** |
| **Section Boss Mastery Gates** | 6 | 5 | 5 | 13 | 7 | **36** |
| **Total Checkpoints** | 42 | 36 | 45 | 65 | 59 | **247** |
| **Authored Questions (`Item`s)** | 715 | 683 | 820 | 1,231 | 1,106 | **4,555** |
| **Diagnostic Misconception Tags** | 67 | 44 | 46 | 122 | 99 | **378** |
| **Automated Validator Errors** | 0 | 0 | 0 | 0 | 0 | **0** |

### Chapter-by-Chapter Breakdown

| Form | Chapter ID | Bab & Official Bahasa Melayu Title | Checkpoints (Leaf + Boss) | Questions | Misconceptions |
|---|---|---|---:|---:|---:|
| **Form 1** | `f1-ch1` | Bab 1: *Konsep Asas Pemikiran Komputasional* | 6 (5 + 1) | 98 | 8 |
| **Form 1** | `f1-ch2` | Bab 2: *Perwakilan Data* | 14 (12 + 2) | 240 | 18 |
| **Form 1** | `f1-ch3` | Bab 3: *Algoritma* | 5 (4 + 1) | 86 | 9 |
| **Form 1** | `f1-ch4` | Bab 4: *Kod Arahan* | 17 (15 + 2) | 291 | 22 |
| **Form 2** | `f2-ch1` | Bab 1: *Perwakilan Data* | 16 (14 + 2) | 310 | 16 |
| **Form 2** | `f2-ch2` | Bab 2: *Algoritma* | 5 (4 + 1) | 89 | 8 |
| **Form 2** | `f2-ch3` | Bab 3: *Kod Arahan* | 15 (13 + 2) | 284 | 13 |
| **Form 3** | `f3-ch1` | Bab 1: *Konsep Asas Pemikiran Komputasional* | 8 (7 + 1) | 142 | 6 |
| **Form 3** | `f3-ch2` | Bab 2: *Perwakilan Data* | 9 (8 + 1) | 169 | 6 |
| **Form 3** | `f3-ch3` | Bab 3: *Algoritma* | 11 (10 + 1) | 201 | 7 |
| **Form 3** | `f3-ch4` | Bab 4: *Kod Arahan* | 17 (15 + 2) | 308 | 22 |
| **Form 4** | `f4-ch1` | Bab 1: *Pengaturcaraan* | 37 (30 + 7) | 721 | 58 |
| **Form 4** | `f4-ch2` | Bab 2: *Pangkalan Data* | 21 (17 + 4) | 378 | 37 |
| **Form 4** | `f4-ch3` | Bab 3: *Interaksi Manusia dengan Komputer* | 7 (5 + 2) | 132 | 16 |
| **Form 5** | `f5-ch1` | Bab 1: *Pengkomputeran* | 22 (19 + 3) | 396 | 35 |
| **Form 5** | `f5-ch2` | Bab 2: *Pangkalan Data Lanjutan* | 8 (7 + 1) | 159 | 11 |
| **Form 5** | `f5-ch3` | Bab 3: *Pengaturcaraan Berasaskan Web* | 29 (26 + 3) | 551 | 46 |

---

## 2. Exact Repository File Map (Where Everything Lives)

An auditing agent should inspect the repository in the following order:

### A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)

| File Path | Responsibility |
|---|---|
| `lib/review/types.ts` | Canonical TypeScript discriminated-union definitions for all 8 question kinds (`McqItem`, `MultiItem`, `OrderItem`, `MatchItem`, `SortItem`, `InputItem`, `BugItem`, `BinaryItem`), `Skill`, `GameId`, `Checkpoint`, `Chapter`, `Curriculum`, client-safe answer-stripped `ClientItem`, and `GradeResult`. |
| `lib/review/games.ts` | Definitions of all 12 game modes (`GAMES`), research citations, allowed `ItemKind[]` per game mode, `SECONDS_PER_KIND` timing weights, `PASS_PERCENT = 80`, `MIN_PLAY_SECONDS = 300`, and `MAX_PLAY_SECONDS = 480`. |
| `lib/review/validate.ts` | Deterministic structural & pedagogical validator (`validateCheckpoints`, `estimateSeconds`) enforcing item-pool sizing, play-time bounds, unique IDs, valid answer references, non-contradictory traps, misconception key integrity, and multi-skill diversity. |
| `lib/review/engine.ts` | Deterministic Mulberry32 PRNG (`rng`), adaptive item selection (`selectAttemptItems`: unseen → missed → mastered), answer-key stripping (`toClientItem`), exact & partial-credit grader (`gradeItem`), input normalizer (`normInput`), star thresholds (`starsForScore`), and sequential unlock logic (`computeUnlockMap`). |
| `lib/review/standards.ts` | Verbatim KSSM DSKP *Standard Kandungan* and *Standard Pembelajaran* mappings (`FORM1_STANDARDS` through `FORM5_STANDARDS`) + `measuring` competency statements for all **247** checkpoints, plus `formatItemAnswerKey` and `extractItemTraps` for Teacher's Guides. |
| `lib/review/curriculum.ts` | Top-level registry mapping Form `1..5` to `form1..form5`, grade-level parser (`parseForm`), and O(1) item/checkpoint lookup helpers (`findCheckpoint`, `itemIndex`). |
| `lib/review/english.ts`, `lib/review/content/english/form{1..5}.ts` | The teacher's English for every built-in question, keyed by item id. `englishItem()` returns the same question with English text, or `null` once the teacher has edited it. Server only: students read Malay, and tests check that no English reaches them. |
| `lib/review/bank.ts` | Live SQLite overlay (`review_bank_items` table, `loadEffectiveCurriculum`) allowing tutors to create, edit, soft-delete, or restore questions in production via `/review/bank` without mutating the static TypeScript baseline. |
| `lib/review/service.ts` | Transactional attempt lifecycle (`startOrResumeCheckpoint`, `submitCheckpointAnswer`), confidence-calibration tracking (`sure` vs `unsure`), and Teacher Learner Intelligence analytics (`getTeacherStudentReviewReport`). |

### B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)

Large chapters are split into logical sub-files (`ch1a.ts`, `ch1b.ts`, etc.) and assembled in each form's `index.ts` (which also holds the chapter metadata and `misconceptions: Record<string, string>` dictionary).

#### Form 1 — *Asas Sains Komputer Tingkatan 1* (`lib/review/content/form1/`)
- `lib/review/content/form1/index.ts` — Assembles `form1` (`f1-v6-bm`), chapter metadata & 67 misconception definitions.
- `lib/review/content/form1/ch1.ts` — **6 checkpoints, 98 items**: `1.1.1`, `1.1.2`, `1.1.3`, `1.1.4`, `1.1.5`, `1.1 (boss)` (*Pemikiran Komputasional: Leraian, Pengecaman Corak, Peniskalaan, Pengitlakan*).
- `lib/review/content/form1/ch2a.ts` — **7 checkpoints, 124 items**: `2.1.1`, `2.1.2`, `2.1.3`, `2.1.4`, `2.1.5`, `2.1.6`, `2.1 (boss)` (*Sistem Nombor Perduaan: penukaran asas 2 ↔ asas 10, tambah & tolak perduaan, perwakilan ASCII*).
- `lib/review/content/form1/ch2b.ts` — **7 checkpoints, 116 items**: `2.2.1`, `2.2.2`, `2.2.3`, `2.2.4`, `2.2.5`, `2.2.6`, `2.2 (boss)` (*Ukuran Data: resolusi, kedalaman bit warna, kadar sampel audio, pengiraan saiz fail imej/audio & penukaran unit bit/bait/KB/MB/GB*).
- `lib/review/content/form1/ch3.ts` — **5 checkpoints, 86 items**: `3.1.1`, `3.1.2`, `3.1.3`, `3.1.4`, `3.1 (boss)` (*Algoritma: pseudokod & carta alir kawalan urutan, pilihan tunggal/dwipilihan/pelbagai pilihan, ulangan, pengesanan ralat*).
- `lib/review/content/form1/ch4a.ts` — **6 checkpoints, 96 items**: `4.1.1`, `4.1.2`, `4.1.3`, `4.1.4`, `4.1.5`, `4.1 (boss)` (*Kod Arahan Scratch 2.0: pemboleh ubah, operator, kawalan pilihan & ulangan, pengujian & penyahpepijatan*).
- `lib/review/content/form1/ch4b.ts` — **5 checkpoints, 89 items**: `4.2.1`, `4.2.2`, `4.2.3`, `4.2.4`, `4.2.5` (*Kod Arahan HTML bahagian 1: lakaran papan cerita, tag asas HTML,* `<head>`/`<body>`*, Paragraph headings, Banner/Frame/Menu*).
- `lib/review/content/form1/ch4c.ts` — **6 checkpoints, 106 items**: `4.2.6`, `4.2.7`, `4.2.8`, `4.2.9`, `4.2.10`, `4.2 (boss)` (*Kod Arahan HTML bahagian 2: pautan hiperteks* `<a>`*, imej* `<img>`*, senarai* `<ol>`/`<ul>`*, ruang komen/borang, laman web interaktif*).

#### Form 2 — *Asas Sains Komputer Tingkatan 2* (`lib/review/content/form2/`)
- `lib/review/content/form2/index.ts` — Assembles `form2` (`f2-v5-bm`), chapter metadata & 44 misconception definitions.
- `lib/review/content/form2/ch1a.ts` — **8 checkpoints, 148 items**: `1.1.1`, `1.1.2(i)`, `1.1.2(ii)`, `1.1.2(iii)`, `1.1.2(iv)`, `1.1.3`, `1.1.4`, `1.1 (boss)` (*Sistem Nombor Perlapanan — Asas 8 ↔ Asas 10 ↔ Asas 2 & pengekodan ASCII*).
- `lib/review/content/form2/ch1b.ts` — **8 checkpoints, 153 items**: `1.2.1`, `1.2.2(i)`, `1.2.2(ii)`, `1.2.2(iii)`, `1.2.2(iv)`, `1.2.3`, `1.2.4`, `1.2 (boss)` (*Sistem Nombor Perenambelasan — Asas 16 ↔ Asas 10 ↔ Asas 2 & perwakilan ASCII*).
- `lib/review/content/form2/ch2.ts` — **5 checkpoints, 88 items**: `2.1.1(i)`, `2.1.1(ii)`, `2.1.2`, `2.1.3`, `2.1 (boss)` (*Pembangunan Algoritma: struktur kawalan ulangan `UNTUK`/`for` dan `SELAGI`/`while`, semakan meja & pembetulan ralat*).
- `lib/review/content/form2/ch3a.ts` — **8 checkpoints, 150 items**: `3.1.1`, `3.1.2`, `3.1.3(i)`, `3.1.3(ii)`, `3.1.3(iii)`, `3.1.4`, `3.1.5`, `3.1 (boss)` (*Persekitaran Kod Arahan Python: jenis data `int`/`float`/`str`/`bool`, pemboleh ubah, pemalar, operator matematik/perbandingan/logik, input/output*).
- `lib/review/content/form2/ch3b.ts` — **7 checkpoints, 126 items**: `3.2.1(i)`, `3.2.1(ii)`, `3.2.1(iii)`, `3.2.1(iv)`, `3.2.2`, `3.2.3`, `3.2 (boss)` (*Struktur Kod Arahan Python: urutan, pilihan `if`/`elif`/`else`, pilihan bersarang, ulangan `for`/`range()` & `while`, penyahpepijatan*).

#### Form 3 — *Asas Sains Komputer Tingkatan 3* (`lib/review/content/form3/`)
- `lib/review/content/form3/index.ts` — Assembles `form3` (`f3-v5-bm`), chapter metadata & 46 misconception definitions.
- `lib/review/content/form3/ch1.ts` — **8 checkpoints, 141 items**: `1.1.1(i)`, `1.1.1(ii)`, `1.1.1(iii)`, `1.1.1(iv)`, `1.1.1(v)`, `1.1.2`, `1.1.3`, `1.1 (boss)` (*Pembangunan Atur Cara: 5 fasa SDLC dengan teknik pemikiran komputasional*).
- `lib/review/content/form3/ch2.ts` — **9 checkpoints, 165 items**: `2.1.1`, `2.1.2`, `2.1.3(i)`, `2.1.3(ii)`, `2.1.3(iii)`, `2.1.4`, `2.1.5`, `2.1.6`, `2.1 (boss)` (*Kriptografi dalam Keselamatan Data: sifer kunci simetri/tidak simetri, Reverse Cipher, Substitution Cipher — Caesar & Pigpen, Transposition Cipher — Rail Fence & Columnar*).
- `lib/review/content/form3/ch3.ts` — **11 checkpoints, 193 items**: `3.1.1`, `3.1.2(i)`, `3.1.2(ii)`, `3.1.3(i)`, `3.1.3(ii)`, `3.1.4(i)`, `3.1.4(ii)`, `3.1.5`, `3.1.6`, `3.1.7`, `3.1 (boss)` (*Algoritma Carian & Isihan: Linear Search, Binary Search, Bubble Sort, Bucket Sort serta gabungan carian + isihan*).
- `lib/review/content/form3/ch4a.ts` — **10 checkpoints, 172 items**: `4.1.1`, `4.1.2`, `4.1.3`, `4.1.4`, `4.1.5`, `4.1.6`, `4.1.7`, `4.1.8`, `4.1.9`, `4.1 (boss)` (*Pangkalan Data & SQL: entiti, atribut, kunci primer/asing, kekardinalan 1:1 / 1:M, jadual/borang/pertanyaan/laporan, pernyataan `SELECT...FROM...WHERE`*).
- `lib/review/content/form3/ch4b.ts` — **7 checkpoints, 131 items**: `4.2.1`, `4.2.2`, `4.2.3`, `4.2.4`, `4.2.5`, `4.2.6`, `4.2 (boss)` (*Struktur Kod Arahan Python: fungsi terbina dalam vs fungsi takrifan pengguna `def`, prosedur vs fungsi `return`, struktur tatasusunan/senarai*).

#### Form 4 — *Sains Komputer Tingkatan 4* (`lib/review/content/form4/`)
- `lib/review/content/form4/index.ts` — Assembles `form4` (`f4-v5-bm`), chapter metadata & 122 misconception definitions.
- `lib/review/content/form4/ch1a.ts` — **18 checkpoints, 330 items**: `1.1.1`–`1.1.3` + `1.1 (boss)`, `1.2.1`–`1.2.6` + `1.2 (boss)`, `1.3.1`–`1.3.6` + `1.3 (boss)` (*Strategi Penyelesaian Masalah, Algoritma, Pemboleh Ubah, Pemalar & Jenis Data Java*).
- `lib/review/content/form4/ch1b.ts` — **11 checkpoints, 209 items**: `1.4.1(i)`, `1.4.1(ii)`, `1.4.2`–`1.4.4` + `1.4 (boss)`, `1.5.1`–`1.5.4` + `1.5 (boss)` (*Struktur Kawalan Java `if-else`, `switch-case`, `for`, `while`, `do-while`, serta Amalan Terbaik & Ralat Sintaks/Masa Larian/Logik*).
- `lib/review/content/form4/ch1c.ts` — **8 checkpoints, 169 items**: `1.6.1`–`1.6.4` + `1.6 (boss)`, `1.7.1`–`1.7.2` + `1.7 (boss)` (*Struktur Data Tatasusunan 1D Java & Subatur Cara Modular `void` vs `return` serta Pembangunan Aplikasi*).
- `lib/review/content/form4/ch2a.ts` — **10 checkpoints, 175 items**: `2.1.1`–`2.1.3` + `2.1 (boss)`, `2.2.1`–`2.2.5` + `2.2 (boss)` (*Pangkalan Data Hubungan, Integriti Data, ERD Chen, Kunci Primer/Asing, Kebergantungan Fungsi Penuh/Separa/Transitif*).
- `lib/review/content/form4/ch2b.ts` — **11 checkpoints, 196 items**: `2.3.1`–`2.3.7` + `2.3 (boss)`, `2.4.1`–`2.4.2` + `2.4 (boss)` (*Penormalan 0NF → 1NF → 2NF → 3NF & Pembangunan Pangkalan Data MS Access*).
- `lib/review/content/form4/ch3.ts` — **7 checkpoints, 131 items**: `3.1.1`–`3.1.2` + `3.1 (boss)`, `3.2.1`–`3.2.3` + `3.2 (boss)` (*Interaksi Manusia dengan Komputer: prinsip reka bentuk HCI, penilaian kuantitatif/kualitatif & prototaip skrin*).

#### Form 5 — *Sains Komputer Tingkatan 5* (`lib/review/content/form5/`)
- `lib/review/content/form5/index.ts` — Assembles `form5` (`f5-v5-bm`), chapter metadata & 99 misconception definitions.
- `lib/review/content/form5/ch1a.ts` — **14 checkpoints, 239 items**: `1.1.1`–`1.1.7` + `1.1 (boss)`, `1.2.1`–`1.2.5` + `1.2 (boss)` (*Komputer & Impak: etika, harta intelek, jenayah siber, Akta Jenayah Komputer 1997, keselamatan data/penyulitan; Seni Bina Komputer Von Neumann & kitaran FDE*).
- `lib/review/content/form5/ch1b.ts` — **8 checkpoints, 146 items**: `1.3.1`–`1.3.7` + `1.3 (boss)` (*Get Logik Asas & Gabungan: DAN, ATAU, TAK, TAK-DAN, TAK-ATAU, XATAU, XTAK-ATAU, ungkapan Boole, jadual kebenaran & litar logik aplikasi*).
- `lib/review/content/form5/ch2.ts` — **8 checkpoints, 156 items**: `2.1.1`–`2.1.7` + `2.1 (boss)` (*Pangkalan Data Lanjutan: SQL DDL `CREATE`/`DROP`/`ALTER` & DML `INSERT`/`SELECT`/`UPDATE`/`DELETE`, cantuman jadual, fungsi agregat `COUNT`/`SUM`/`AVG`/`MAX`/`MIN` & `GROUP BY`*).
- `lib/review/content/form5/ch3a.ts` — **10 checkpoints, 201 items**: `3.1.1`–`3.1.9` + `3.1 (boss)` (*Bahasa Penskripan Klien JavaScript: pemboleh ubah, pemalar, struktur kawalan, tatasusunan, subatur cara, Bubble Sort, Selection Sort, Binary Search & pengesahan borang DOM*).
- `lib/review/content/form5/ch3b.ts` — **11 checkpoints, 198 items**: `3.2.1`–`3.2.10` + `3.2 (boss)` (*Bahasa Penskripan Pelayan PHP & MySQL: seni bina klien-pelayan, `$_GET`/`$_POST`/`$_SESSION`, baca/tulis fail teks, sambungan `mysqli_connect`, operasi CRUD serta pengesahan input dan `htmlspecialchars()` terhadap XSS*). The bank does not test SQL injection.
- `lib/review/content/form5/ch3c.ts` — **8 checkpoints, 147 items**: `3.3.1`–`3.3.7` + `3.3 (boss)` (*Laman Web Interaktif: prinsip reka bentuk web, penstrukturan HTML, penggayaan CSS luaran/dalaman/sebaris, integrasi HTML + CSS + JS + PHP + MySQL*).

### C. UI Views, Printable Teacher's Guides & Automated Test Suite
- `app/review/page.tsx` & `app/review/[studentId]/page.tsx` — Tutor Roster & Student Learner Intelligence dashboard.
- `app/review/bank/page.tsx` & `components/review/question-bank-manager.tsx` — Live Question Bank Studio for browsing, filtering, creating, editing, and restoring items.
- `app/review/guide/[form]/[chapterId]/page.tsx` — Scroll- & print-ready Teacher's Discussion Guide showing every question, answer key, teaching explanation, and misconception trap table.
- `scripts/generate-teacher-guide-pdfs.cjs` & `teacher-guides/Form{1..5}-Bab*-Teachers-Guide.pdf` — All 17 generated A4 PDF Teacher's Guides.
- `tests/review-quest.test.cjs` — Comprehensive automated test suite validating every Form 1–5 checkpoint, item schema, answer key, partial-credit grader, adaptive item draw, and SQLite bank override.

---

## 3. Source Material & Language Fidelity Policy

### Authoritative Curriculum Sources
Every checkpoint code (`1.1.1`, `2.3.4`, etc.), *Standard Kandungan*, *Standard Pembelajaran*, technical definition, formula, notation convention, and worked example style was derived directly from the **official KPM Buku Teks KSSM** and **DSKP**:

1. **Form 1 (*Asas Sains Komputer Tingkatan 1*)**: KPM Buku Teks ASK Tingkatan 1 & DSKP ASK T1 (Scratch 2.0, KSSM BM Pseudocode & Flowcharts, Binary/ASCII, Image/Audio file-size formulas, HTML).
2. **Form 2 (*Asas Sains Komputer Tingkatan 2*)**: KPM Buku Teks ASK Tingkatan 2 (`Asas Sains Komputer Tingkatan_2.pdf`) & DSKP ASK T2 (Octal, Hexadecimal, ASCII conversions, `UNTUK`/`SELAGI` pseudocode & flowcharts, Python 3).
3. **Form 3 (*Asas Sains Komputer Tingkatan 3*)**: KPM Buku Teks ASK Tingkatan 3 & DSKP ASK T3 (SDLC with Computational Thinking, Classical Cryptography ciphers, Linear/Binary Search & Bubble/Bucket Sort, Relational DB + MS Access/SQL, Python 3 functions/procedures/lists).
4. **Form 4 (*Sains Komputer Tingkatan 4*)**: KPM Buku Teks Sains Komputer Tingkatan 4 & DSKP SK T4 (Java programming, Chen-notation ERDs, Functional Dependencies & 0NF→3NF Normalization, MS Access forms/queries/reports/switchboards, HCI principles & evaluation).
5. **Form 5 (*Sains Komputer Tingkatan 5*)**: KPM Buku Teks Sains Komputer Tingkatan 5 & DSKP SK T5 (Computing Ethics/Cyber Law/Akta Jenayah Komputer 1997, Von Neumann FDE cycle, Logic Gates & Boolean Expressions, Advanced SQL DDL/DML/Aggregates, Client-side JavaScript including Bubble/Selection Sort & Binary Search, Server-side PHP + MySQLi, HTML/CSS Web Design).

### Why Strict Textbook Bahasa Melayu Was Enforced
1. **Zero Exam Translation Friction**: Malaysian government school exams (UASA for Forms 1–3 and SPM Kertas 1 `3770/1` for Forms 4–5) test students in **Bahasa Melayu** using specific DBP/KPM terminology (e.g., *Kebergantungan Fungsi Separa*, *Ralat Masa Larian*, *Pelengkap*, *Get TAK-DAN*, *Isihan Pilih*, *Carian Perduaan*, *Kekardinalan*). Earlier English prototypes caused students to understand a concept in English yet miss marks in school exams due to unfamiliar BM technical phrasing.
2. **Authentic Code & Keyword Boundaries**: Code blocks keep real compiler/interpreter keywords (`public static void main`, `Scanner`, `SELECT ... FROM ... WHERE`, `mysqli_query`, `document.getElementById`, `def`, `elif`), while variable names, prompts, string literals, and pseudocode keywords (`MULA`, `INPUT`, `JIKA ... MAKA`, `PAPAR`, `TAMAT`) follow the exact conventions printed in the KPM textbooks.
3. **Textbook-Specific Formula & Notation Fidelity**: Where textbooks standardize a specific convention — such as Form 1 audio/image file-size unit conversions, Form 3 Caesar/Rail Fence/Columnar cipher table filling rules, Form 4 **Chen ERD notation** (rectangles for entities, ovals for attributes, underlined primary keys, diamonds for relationships), or Form 5 Boolean operator symbols ($\cdot$, $+$, overbar / `'`, $\oplus$) — questions strictly adhere to the KPM textbook convention so students are never penalized by university-style variants that contradict SPM marking schemes.

---

## 4. Why Each Question Format (`ItemKind`) & Game Mode (`GameId`) Was Chosen

Rather than relying purely on multiple-choice questions (which allow elimination guessing), Review Quest uses **8 distinct interaction schemas** (`ItemKind`) wrapped inside **12 research-backed game modes** (`GameId`).

### Distribution of the 4,555 Questions by `ItemKind`

| `ItemKind` | Count | Share | Why This Format Was Chosen & When It Is Used |
|---|---:|---:|---|
| `mcq` | **2,073** | 45.5% | Conceptual discrimination, scenario classification, output prediction with targeted misconception distractors (3–5 options; every wrong option can carry a specific `misconception` tag). |
| `input` | **929** | 20.4% | Constructed-response precision: base conversions (binary/octal/hex/decimal), exact file-size math, cipher encryption/decryption outputs, code-tracing outputs, and missing SQL/Java/Python/PHP/JS keywords. Eliminates MCQ back-substitution tricks while `traps[]` still diagnoses predictable wrong answers (e.g., off-by-one loop counts or reversed bit order). |
| `order` | **458** | 10.1% | **Parsons Puzzles** (Ericson et al., 2017) & sequential process ordering: ordering scrambled pseudocode, Java/Python/PHP/JS lines, SDLC phases, FDE CPU cycle steps, or 0NF→3NF normalization steps. Gives code-construction practice in 5–8 minutes without mobile keyboard syntax frustration. |
| `sort` | **349** | 7.7% | Multi-bucket classification (2–4 buckets, 4–10 cards): e.g., sorting syntax vs runtime vs logic errors, DDL vs DML SQL statements, client-side vs server-side tasks, or valid vs invalid identifiers. Exposes fuzzy category boundaries. |
| `bug` | **262** | 5.8% | **Single-line fault localization** (Sun et al., 2024): students inspect a 3–14 line numbered program/query/pseudocode listing and tap the exact defective line (`0`-indexed `answer`), with `lineTraps` diagnosing why a student falsely accused a valid line. |
| `match` | **284** | 6.2% | Paired-associate mapping (3–6 pairs): matching symbols to flowchart operations, logic gate names to Boolean expressions, SQL clauses to functions, or HCI principles to UI examples. |
| `multi` | **178** | 3.9% | Multi-select (`pick = answer.length` shown to student, 4–7 options): selecting all true statements about a truth table, all valid primary-key candidates, or all security measures that mitigate a threat. Graded with false-pick penalty so selecting everything scores `0`. |
| `binary` | **22** | 0.5% | Interactive MSB-first bit switches ($2^{n-1} \dots 2^0$): toggling physical bit switches to construct a target decimal value, directly detecting reversed LSB/MSB place-value mental models (`bin-weights-reversed`). |

### Distribution by Cognitive Demand (`Skill`)

Every item carries one of 6 cognitive skill tags (adapted from Bloom's Taxonomy + Lister/PRIMM CS education frameworks):

| `Skill` | Count | Share | What It Measures |
|---|---:|---:|---|
| `apply` | **1,395** | 30.6% | Carrying out a procedure, conversion, cipher, SQL query construction, or formula calculation on new inputs. |
| `understand` | **1,093** | 24.0% | Explaining, classifying, comparing, and translating between representations (e.g., flowchart ↔ pseudocode, ERD ↔ relational schema). |
| `trace` | **621** | 13.6% | Dry-running (*semakan meja*) loops, branches, arrays, sorting passes, truth tables, and PHP/JS execution step-by-step to predict exact state or output. |
| `analyse` | **585** | 12.8% | Decomposing scenarios, identifying functional dependencies (1NF/2NF/3NF), evaluating design trade-offs, and selecting appropriate algorithms/data structures. |
| `recall` | **527** | 11.6% | Foundational terminology, legal act provisions, standard symbols, and operator precedence. |
| `debug` | **334** | 7.3% | Locating, classifying, and fixing syntax, runtime, logical, and SQL/web-security defects. |

> **Key Pedagogical Invariant**: Only **11.6%** of the corpus is pure `recall`; **88.4%** requires comprehension, procedural application, code tracing, debugging, or structural analysis. Furthermore, `lib/review/validate.ts` enforces that any checkpoint with $\ge 10$ items **must** span at least 2 distinct `Skill` levels.

### Why Every Section Ends With an `escape-room` Boss Gate (`boss: true`)
Leaf checkpoints (`f4-1.4.2`, etc.) use a **main game mode** (`parsons`, `trace-predict`, `bug-hunt`, `group-sort`, `conversion-sprint`, etc.) matched to that *Standard Pembelajaran*'s natural cognitive task. However, blocked practice alone creates an illusion of mastery because the student already knows which rule applies. Therefore, every major section (`1.1`, `1.2`, `2.1`, etc. — **36 boss checkpoints** total) ends with an **`escape-room` Boss Gate** that:
1. Interleaves **all leaf subtopics** from that section without subtopic hints,
2. Mixes **multiple `ItemKind` formats** (`mcq`, `input`, `order`, `sort`, `bug`, `match`, `multi`), and
3. Requires the **80% mastery threshold** (`PASS_PERCENT = 80`) to unlock the next section on the student's quest map (unless explicitly unlocked by the tutor).

---

## 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*)

An auditor comparing Forms 1–3 with Forms 4–5 will notice deliberate structural and cognitive differences:

1. **Sub-Checkpoint Granularity for High-Density Standards**:
   - Where a single DSKP code packs multiple distinct procedural skills (for example, Form 2 `1.1.2` covering four different base conversions, Form 3 `1.1.1(i)–(v)` covering five SDLC phases, or Form 4 `1.4.1(i)` choice control structures vs `1.4.1(ii)` loop control structures), checkpoints are split to match the sub-numerals so each checkpoint tests **one coherent skill** thoroughly (drawing 6–10 items per round) rather than sampling 1 shallow question per sub-skill.
   - Note that **Lesson Plan Tracking** (`lib/lesson-plans.ts`) automatically filters out `boss` checkpoints (`/^(f[1-5]-\d+\.\d+)$/`) so tutors check off only the **211** real textbook teaching subchapters after lessons while students still play all **247** checkpoints (including the 36 Boss Gates) in Review Quest.
2. **Transition from Visual/Exploratory CS (Forms 1–3) to SPM `3770` Exam Rigor (Forms 4–5)**:
   - **Forms 1–3 (*ASK*)** emphasize concrete representations: Scratch block logic, bit switches, step-by-step cipher tables, number-base place-value arithmetic, introductory Python 3, and single-table SQL `SELECT` queries.
   - **Forms 4–5 (*Sains Komputer*)** align directly with **SPM Kertas 1 (`3770/1`)** analytical precision:
     - **Java static typing & memory semantics** (Form 4 Bab 1): integer division truncation (`7 / 2 == 3`), `String.equals()` vs `==`, 0-indexed array bounds (`ArrayIndexOutOfBoundsException`), `do-while` post-test execution guarantee, and parameter passing into `static` methods (`void` vs typed `return`).
     - **Formal Relational Database Theory** (Form 4 Bab 2 & Form 5 Bab 2): distinguishing partial vs transitive functional dependencies on composite primary keys (`(NoPelajar, KodSubjek) → NamaSubjek` = *kebergantungan fungsi separa* → violates 2NF; `NoPelajar → KodKelas → GuruKelas` = *kebergantungan fungsi transitif* → violates 3NF), plus multi-table SQL DDL/DML foreign-key referential integrity and `GROUP BY` aggregates.
     - **Full-Stack Client–Server Web Architecture** (Form 5 Bab 3): tracing how HTML forms (`method="POST"`, `name="..."`), JavaScript client-side DOM validation & array sorting/searching (`Bubble Sort`, `Selection Sort`, `Binary Search`), PHP superglobals (`$_POST`, `$_GET`, `$_SESSION`), and `mysqli_*` queries interact — including input validation and output escaping with `htmlspecialchars()` against XSS. No item tests SQL injection, and the PHP listings build queries from `$_POST` directly.

---

## 6. Misconception Diagnostics, Grading Formulas & Anti-Memorisation Rules

### A. Structured Misconception Taxonomy (378 Chapter-Scoped Tags)
Every chapter defines `misconceptions: Record<string, string>` mapping short kebab-case IDs to actionable teacher-facing diagnostic descriptions. Items attach these tags to specific failure modes:
- **`McqItem` / `MultiItem`**: `Choice.misconception` on individual wrong distractors (never on the correct option — enforced by `validate.ts`).
- **`InputItem`**: `traps: { answer: string; misconception: string }[]` matching known erroneous typed outputs (e.g., typing `"3.5"` for Java `7 / 2` triggers integer-division misconception; typing `1`-based index instead of `0`-based index triggers array-indexing misconception).
- **`BugItem`**: `lineTraps: Record<string, string>` mapping `0`-based line numbers that students commonly misidentify as buggy to the underlying conceptual confusion.
- **`SortItem`**: `cards[].misconception` triggered when a specific card is dropped into the wrong category bucket.
- **`MatchItem`**: `pairs[].misconception` triggered when that left-hand item is given the wrong partner.
- **`OrderItem`**: `item.misconception` triggered when sequence steps are misordered.
- **`BinaryItem`**: Automatic mirror-image detection in `gradeItem()` — if the student's bit string reversed equals the target binary string, `bin-weights-reversed` is recorded automatically.

### B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`)
1. **No Answer Leakage**: `toClientItem()` strips `answer`, `accept`, `explanation`, `misconception`, `traps`, `lineTraps`, `altOrders` and `card.bucket` before sending items over JSON, and deterministically shuffles MCQ/Multi options, Match columns (guaranteeing `right` is never aligned 1:1 with `left`), Order steps (guaranteeing the shuffled steps are never already in an accepted order), and Sort cards. Text the student does see can still leak a key, so the validator also rejects a `placeholder` or prompt format example that equals an accepted answer and order steps labelled with their position. (Before December 2026, 30 placeholders displayed their key.)
2. **Exact & Partial-Credit Scoring (`score` $\in [0, 1]$, `correct` iff `score === 1`)**:
   - `mcq`: `1` if `choice === item.answer`, else `0`.
   - `multi`: $\text{score} = \max\left(0, \frac{\text{hits} - \text{wrongPicks}}{|\text{answer}|}\right)$ rounded to 2 decimal places (`1` iff all correct options and zero wrong options are picked).
   - `order`: `1` if `order` matches `steps.map(s => s.id)` exactly or any order listed in `altOrders` (used when independent steps, such as two input reads, may swap), else `0`.
   - `match`: $\text{score} = \frac{\text{correctPairs}}{|\text{pairs}|}$ rounded to 2 decimal places. The first wrongly matched pair that carries a `misconception` is recorded.
   - `sort`: $\text{score} = \frac{\text{correctlyPlacedCards}}{|\text{cards}|}$ rounded to 2 decimal places.
   - `input`: `normInput()` trims, strips internal whitespace, maps curly quotes (`‘ ’ “ ”`) to straight ones and lowercases unless `caseSensitive: true`, drops a number base written as a trailing subscript (`1011₂`, `(1011)₂`, `A5₁₆`), and strips `,`, `₂`, `₁₀` and reads `−` as `-` when `inputMode === "numeric"`, then checks exact match against any string in `item.accept[]`. Numeric items use the decimal keypad, so negative keys must use `inputMode: "text"`. The validator rejects a `placeholder` or a prompt format example (`contoh:`/`seperti` followed by a code span) that equals an accepted answer, and `order` steps that start with a position or stage label (`1.`, `Fasa 2:`, `Langkah 3:`, `2NF:`).
   - `bug`: `1` if `response.line === item.answer` (`0`-based line index), else `0`.
   - `binary`: `1` if cleaned bit string has length `bits` and equals `target.toString(2).padStart(bits, "0")`, else `0`.
3. **Confidence Calibration (`Confidence = "sure" | "unsure"`)**:
   - Students submit answers with `"sure"` (*Yakin*) or `"unsure"` (*Kurang pasti*).
   - In `lib/review/service.ts` (`getTeacherStudentReviewReport`), wrong answers marked **`"sure"`** are flagged as **high-priority entrenched misconceptions** (the student believes a false rule), whereas wrong answers marked **`"unsure"`** are classified as **unconsolidated knowledge gaps**, and right answers marked **`"unsure"`** indicate fragile/lucky recall needing reinforcement.
4. **Adaptive Anti-Memorisation Pool Draw & Pacing Invariants**:
   - Every checkpoint enforces `items.length >= draw + 2` and `draw >= 5`.
   - On retries, `selectAttemptItems()` partitions the pool into **unseen items → previously missed items → previously mastered items**, shuffling within each tier and shuffling the final drawn set. Every level of every form holds at least twice what one round draws, so a second round has no repeated question.
   - `validateCrosswordTerms()` checks every closing-crossword term: letters only, 3 to 18 long, a clue that does not contain the answer, English for the teacher, a textbook page and a unique id. There is no time limit on a level.
5. **Question Text Formatting (`lib/review/quest-text.ts`)**:
   - Prompts, options, steps, pairs, cards and explanations are rendered with light markdown in the player, the teacher analytics, the web guide and the printable PDFs: `**bold**`, `` `inline code` ``, fenced code blocks (indentation kept) and `\n` line breaks. Python's `**` power operator in plain text is left alone.
   - LaTeX is not rendered, so the validator rejects `$...\command...$` in any student-facing text; write maths in Unicode (`⌈√n⌉`, `×`, `≤`, `π`).

---

## 7. Verification Commands & Audit Checklist for the Auditing Agent

### A. Automated Verification Commands
Run these commands from the repository root (`/home/antigravity/thayakumar/TuitionManager`):

```bash
# 1. Run TypeScript static type checking across all 34 content files & engine
npm run typecheck

# 2. Run the dedicated Review Quest validation, grading, progression & bank override test suite
node --test tests/review-quest.test.cjs

# 3. Run the Form 1–5 lesson plan subchapter alignment test suite
node --test tests/lesson-plans.test.cjs
```

### B. Programmatic Deep-Audit Snippet (Inspect Any Form / Chapter / Item)
An auditing agent can run a Node one-liner via `typescript.transpileModule` (or inspect the `.ts` files directly) to dump every item, answer key, and trap for any checkpoint. All static items live in plain TypeScript object literals with zero external macro magic in:
- `lib/review/content/form1/ch*.ts`
- `lib/review/content/form2/ch*.ts`
- `lib/review/content/form3/ch*.ts`
- `lib/review/content/form4/ch*.ts`
- `lib/review/content/form5/ch*.ts`

*(Note: If auditing a live database in addition to the static repo, check the SQLite table `review_bank_items` via `lib/review/bank.ts` → `loadEffectiveCurriculum(form)`, which overlays any tutor-authored runtime edits or additions on top of the static files.)*

### C. Recommended 10-Point Content & Answer-Key Audit Rubric
When auditing individual questions across `lib/review/content/form{1..5}/`, verify each item against these 10 criteria:

1. **DSKP Alignment**: Does every item in checkpoint `f{X}-{code}` genuinely test the competency defined in `lib/review/standards.ts` (`FORM{X}_STANDARDS["f{X}-{code}"]`) rather than drifting into a later chapter's prerequisites?
2. **Unambiguous Single Truth (`mcq`, `bug`)**: For `mcq`, is `answer` indisputably true AND are all other options indisputably false under KSSM textbook definitions (no "two arguably right answers")? For `bug`, is `lines[answer]` the *only* defective line in the listing?
3. **Complete Accepted Answer Set (`input`)**: Does `accept: string[]` include reasonable equivalent surface forms after `normInput()` (which already strips spaces and, unless the item sets `caseSensitive`, lowercases — e.g., both `"01000001"` and `"01000001₂"` or with/without optional trailing semicolons where appropriate), and do none of `traps[].answer` collide with `accept[]`?
4. **Dry-Run Execution Verification (`code` / `trace` / `bug`)**: Execute or trace every Scratch, Pseudocode, Python 3, Java, SQL, HTML/CSS, JavaScript, and PHP snippet line-by-line to confirm the stated output, loop iteration count, array index state, or faulty line index (`0`-based!) matches actual language semantics.
5. **Unambiguous Sequence (`order`)**: In `OrderItem`, is `steps[]` authored in the **strictly unique valid order** (no two independent variable declarations whose order could validly be swapped without changing correctness, unless constrained by the prompt or data dependency)?
6. **Mutually Exclusive Buckets (`sort`) & Bijective Pairs (`match`)**: Could any `SortItem` card legitimately belong to more than one bucket? Could any `MatchItem` left prompt legitimately match more than one right card?
7. **Bahasa Melayu & KPM Terminology Accuracy**: Are terms faithful to the KPM textbooks (e.g., *Leraian, Peniskalaan, Pengitlakan, Pelengkap, Kekardinalan, Kebergantungan Fungsi Separa/Transitif, Ralat Masa Larian, Get TAK-DAN, Isihan Buih/Pilih, Carian Linear/Perduaan*)?
8. **Diagnostic Misconception Validity**: Does every distractor's `misconception` tag accurately describe *why* a student would pick that specific wrong choice/trap, and does the tag exist in the parent chapter's `misconceptions` map in `lib/review/content/form{1..5}/index.ts`?
9. **Pedagogical Explanation Quality**: Does `explanation` (1–3 sentences in Bahasa Melayu) teach the *underlying rule or step-by-step trace* rather than merely restating *"Jawapan yang betul ialah B"*?
10. **Skill Tag Accuracy**: Does `item.skill` (`recall`, `understand`, `apply`, `trace`, `debug`, `analyse`) accurately reflect the cognitive operation the student must perform to solve the item?

---

## 8. Per-Question Pedagogical Audit Dossiers (`docs/review-quest-audit/`)

Because **4,555 individual question audits** cannot be comfortably read or rendered inside a single Markdown document, every single item in the live bank has been exported into a structured, reproducible audit tree under **`docs/review-quest-audit/`** generated by [`scripts/generate-review-quest-audit.cjs`](../scripts/generate-review-quest-audit.cjs):

| Artifact | Scope & Size | Purpose |
|---|---|---|
| [`docs/review-quest-audit/README.md`](review-quest-audit/README.md) | Master index + all **247** checkpoints mapped to printed & PDF textbook page ranges | Entry point for teachers and external agents; lists every chapter dossier and every checkpoint's exact textbook pages and page-location source (`heading`, `kandungan`, `title`, `section`, `inherited`). |
| `docs/review-quest-audit/form{1..5}/f{N}-ch{M}.md` (**17 files**) | One chapter summary + full **Misconception Register** with live item usage counts | Lets a teacher inspect which misconceptions are defined in a chapter, how many items probe each one, and jump straight to any section file. |
| `docs/review-quest-audit/form{1..5}/f{N}-ch{M}/{X.Y}.md` (**36 files**) | One file per textbook section (every file kept under ~570 KB so GitHub renders it natively) | Contains a checkpoint specification block (DSKP standard BM + EN, mastery statement, game evidence, toolkit line reference, pool/draw/time stats) followed by an **individual pedagogical audit card for every question**. |
| [`docs/review-quest-audit/items.csv`](review-quest-audit/items.csv) | **4,555 rows**, 24 columns (machine-readable CSV) | Lets an external auditing agent or script filter/verify every item programmatically without parsing Markdown. Columns: `form`, `chapter_id`, `checkpoint_id`, `sp_code`, `boss`, `game`, `item_id`, `kind`, `skill`, `repo_file`, `line_start`, `line_end`, `textbook_printed_pages`, `textbook_pdf_pages`, `authored_citations`, `evidence_printed_page`, `evidence_pdf_page`, `evidence_line`, `evidence_text`, `misconception_tags`, `prompt`, `answer_key`, `checked_page`, `checked_result`. |

### Anatomy of Every Per-Question Audit Card

Every single question (`f1-1.1.1-q01` through `f5-3.3-q11`) has a dedicated card answering the exact questions a classroom teacher or curriculum inspector asks:

1. **Repo location**: Clickable link directly to the exact `.ts` file and line span (e.g., `lib/review/content/form5/ch2.ts L1014–L1028`).
2. **Textbook section**: The KSSM SP code, Malay title, and verified printed + PDF page range (e.g., `2.1.6 Menggunakan Fungsi Agregat AVG, SUM, MAX, MIN dan COUNT, pp. 103–112 (PDF pp. 111–120)`).
3. **Author-cited textbook reference in item** *(present on **729 / 4,555 items = 16.0%**)*: Any explicit `hlm.`, `Rajah`, `Jadual`, `Contoh`, `Aktiviti`, `Situasi`, `Latihan Formatif/Pengukuhan/Sumatif`, `Kerja Individu/Kumpulan`, or `Praktis Minda` citation written directly inside the item's prompt or explanation at authoring time, cross-checked to its PDF page.
4. **Corroborating textbook line(s) (auto-matched)** *(present on **4,408 / 4,555 items = 96.8%**)*: The highest-overlap textbook line(s) inside that checkpoint's page span, giving exact printed page, PDF page, line number in `pdftotext -layout`, and verbatim quote (items without a strong lexical match are explicitly flagged so an auditor knows to check the whole section or treat the scenario as original transfer wording).
5. **Full Prompt, Code/Bug Listing & Answer Key**: Exact verbatim Bahasa Melayu prompt, numbered lines for `bug` items, code block for `code` items, and human-readable solution from `formatItemAnswerKey()`.
6. **Responses and What Each One Diagnoses**: Full table of every option, accepted input, trapped wrong answer, bug line trap, sort card, match pair, order step, or reversed-bit trap — paired with the exact teacher-facing misconception text from the chapter's `misconceptions` register.
7. **Teacher's Audit Questions (8 structured answers per item)**:
   - *What is this question testing?* (Exact cognitive action, `skill`, Bloom level, and `SKILL_DESCRIPTIONS` definition)
   - *Which objective does it measure?* (Verbatim KSSM *Standard Pembelajaran* in BM & EN, `measuring` mastery evidence from `lib/review/standards.ts`, and indicative DSKP `TP` band)
   - *Why this question?* (How it operationalises the SP, its share of the pool/draw, and whether its framing is **Textbook-anchored**, **Code / notation-based**, **Applied scenario**, or **Direct / definitional**)
   - *Why this format?* (Why `mcq`/`multi`/`order`/`match`/`sort`/`input`/`bug`/`binary` was selected, with research citation and grading/validation rules)
   - *How was this particular item built?* (Computed directly from the item: exact option count & tagged distractor count, bit weights & non-palindrome check, exact defective line & trap look-alikes, boundary cards, or accepted surface forms)
   - *Why these wrong answers?* (Exact misconception tag(s) probed, or explicit notice when an item has no diagnostic tag attached)
   - *What feedback does the student see?* (Verbatim post-submission teaching `explanation`)
   - *If the student gets it wrong, what next?* (Remediation pointer: misconception tag / self-explanation prompt + exact textbook page to re-teach + adaptive redraw rule)

### Reproducing or Verifying Any Line Locally

```bash
# Regenerate all 54 Markdown files + items.csv from the live TS bank & 5 KSSM textbook PDFs
# Requires poppler-utils (pdftotext) and form1.pdf … form5.pdf in KSSM_TEXTBOOK_DIR
KSSM_TEXTBOOK_DIR=/path/to/kssm_textbooks node scripts/generate-review-quest-audit.cjs

# Spot-verify any corroborating line cited in a card or items.csv
# Example: Form 5 PDF page 116 (printed p. 108), line 25
pdftotext -layout -f 116 -l 116 /path/to/kssm_textbooks/form5.pdf - | sed -n '25p'
```

---

## 9. Source Provenance, Textbook Editions & Honest Line-Level Attribution Methodology

A rigorous pedagogical audit requires complete honesty about **what was recorded while writing questions** versus **what was reconstructed afterwards to assist verification**.

### Authoritative Textbook Editions & Verified Page Offsets

All five official KPM KSSM textbooks were verified page-by-page across their full length (from page 2 through the final chapters) to confirm **zero page-offset drift** (`printed page = PDF page − offset`):

| Form | Official KPM KSSM Textbook Edition | Publisher & ISBN | PDF Pages | Verified Offset (`PDF − Printed`) | Reference Link / Location |
|---:|---|---|---:|---:|---|
| **Form 1** | *Asas Sains Komputer Tingkatan 1* (Samudin bin Kassan, Looi Kam Fatt, Tham Yew Meng) | Percetakan Rina Sdn. Bhd. (2016) · ISBN `978-967-14509-0-1` | 164 | `+8` (Printed p. 1 = PDF p. 9) | Verified against KPM Buku Teks ASK T1 PDF (`ask1.pdf`) |
| **Form 2** | *Asas Sains Komputer Tingkatan 2* | KPM (2017) · ISBN `978-967-14509-3-2` | 203 | `+10` (Printed p. 1 = PDF p. 11) | [Google Drive PDF (`18XSNGAQ…`)](https://drive.google.com/file/d/18XSNGAQErsprLawa3CG6X2vy7U-uqVxj/view) |
| **Form 3** | *Asas Sains Komputer Tingkatan 3* | KPM (2018) · ISBN `978-967-466-319-3` | 244 | `+10` (Printed p. 1 = PDF p. 11) | [Google Drive PDF (`1EuLMuk0…`)](https://drive.google.com/file/d/1EuLMuk0SiE5-1ilLfjOfuK8ooiVzQmGW/view) |
| **Form 4** | *Sains Komputer Tingkatan 4* | Oxford Fajar Sdn. Bhd. (2016) | 355 | `+8` (Printed p. 1 = PDF p. 9) | [Google Drive PDF (`135mZ6lv…`)](https://drive.google.com/file/d/135mZ6lvvtgM-kCmdRweFAuCnzBOjKcM1/view) |
| **Form 5** | *Sains Komputer Tingkatan 5* | Oxford Fajar Sdn. Bhd. (2017) | 372 | `+8` (Printed p. 1 = PDF p. 9) | [Google Drive PDF (`1TSC_bHz…`)](https://drive.google.com/file/d/1TSC_bHzexxNPiLSgBZroj7u7Q3nLz6hY/view) |

### Four Distinct Layers of Source Attribution (Never Conflated)

To ensure an external auditor is never misled about provenance, every item card and CSV row keeps these four evidence layers strictly separated:

| Provenance Layer | Coverage Across 4,555 Items | How It Was Produced & How an Auditor Should Treat It |
|---|---:|---|
| **1. Author-cited textbook references** (`hlm.`, `Rajah`, `Jadual`, `Contoh`, `Aktiviti`, `Latihan`, `Kerja Individu`, `Praktis Minda`) | **729 items** (16.0%): F1 101 (14.1%), F2 101 (14.8%), F3 232 (28.3%), F4 71 (5.8%), F5 224 (20.3%) — of which **about 340 items** cite an exact `hlm.` page number | **Authored inline** when the question was written. Treat as direct primary-source citations; verify that the item's numbers, table columns, or figure labels match the cited page/figure in the KPM PDF. |
| **2. Checkpoint → textbook page range** (`Textbook section: pp. X–Y`) | **247 / 247 checkpoints** (100%) | **Reconstructed post-hoc** by [`scripts/generate-review-quest-audit.cjs`](../scripts/generate-review-quest-audit.cjs) from each textbook's SP body headings (`heading`), roman subheadings (`(i)`–`(v)`), official *Kandungan* entries (`kandungan`), heading-like subtopic titles (`title`), and section-level unions for Boss checkpoints (`section`). Every checkpoint's method is disclosed in [`docs/review-quest-audit/README.md`](review-quest-audit/README.md). |
| **3. Corroborating textbook line(s)** (`auto-matched` printed page + PDF page + line number + quote) | **4,408 / 4,555 items** (96.8%). The 147 others have *no strong word match* | **Reconstructed post-hoc** by weighted lexical overlap between the item's prompt/code/answer/explanation tokens and every line inside the checkpoint's textbook page range. **Not an authoring-time footnote**: it is a verification shortcut pointing the auditor to the exact page and line where the concept or terminology appears. |
| **Textbook page checked by an AI reviewer** (`Checked against the textbook`) | **4,304 items**. The other 251 were written on 2 January 2027 and carry the page of the closest question in their level | Rounds 3 and 4 opened the page that teaches each question and recorded the result in [`docs/textbook-check/`](textbook-check/). In round 4 the pages could also be opened as pictures. |
| **4. Original teacher-authored transfer contexts** | Applied Malaysian school/everyday scenarios & fresh code/calculation inputs across the corpus | Deliberately **not** copied verbatim from the textbook. Under *Transfer of Learning* (`CS_Online_Revision_Game_Toolkit_—_ASK_Forms_1–3.md`, L211–L218), changing surface details (names like *Aina*, *Haziq*, *Hari Kantin*, fresh binary numbers, fresh SQL tables) ensures students can apply the textbook rule rather than match memorised textbook sentences. |

> **Transparency Note on "Teacher's Audit Questions" per Card**: The 8 teacher-facing audit answers on each card are assembled deterministically from live structured metadata authored in the codebase (`item.skill`, `item.kind`, `item.options`/`traps`/`lineTraps`/`cards`/`steps`, `item.explanation`, `checkpoint.objective`, `FORM{1..5}_STANDARDS[cp.id]`, `GAMES[cp.game]`, and the textbook page map). They surface the exact pedagogical decisions already encoded in the bank rather than fabricating retrospective narratives that were never part of authoring.

---

## 10. Research & Pedagogy Traceability: Toolkit Lines → All 12 Game Modes

Review Quest's game design is grounded directly in the evidence synthesis in `CS_Online_Revision_Game_Toolkit_—_ASK_Forms_1–3.md` (workspace reference, 1,863 lines) and encoded in [`lib/review/games.ts`](../lib/review/games.ts). Notice in particular the **Li et al. (2023)** warning cited at Toolkit L81: pure gamification shells (points/badges alone) yield near-zero effect (`g = 0.014`) for secondary students. Consequently, Review Quest invests in **evidence-backed CS cognitive task mechanics** rather than superficial gamification:

### All 12 Game Modes Mapped to Corpus Distribution, Toolkit Lines & Primary Research

| `GameId` (`lib/review/games.ts`) | Display Name | Checkpoints | Items | Allowed `ItemKind[]` | Toolkit Source Lines | Primary Research Evidence & Effect Size |
|---|---|---:|---:|---|---|---|
| `group-sort` | **Group Sort** | 36 | 608 | All 8 kinds (main: `sort`) | Activity #22 *Operator Sorting Game* (L1567–L1576); *Matching & Sorting Games* (L784–L801) | Classification exposes fuzzy concept boundaries between neighbouring categories (e.g., syntax vs runtime vs logic errors, DDL vs DML). |
| `escape-room` | **Escape Room** *(Boss)* | 36 | 641 | All 8 kinds (main: `mcq`) | Activity #12 *Mini Escape Room* (L1446–L1459); *Interleaving & Mixed Practice* (L121–L132); *Digital Escape Rooms* (L820–L839) | Interleaved, mixed-format retrieval improves problem-type discrimination (Dunlosky et al., 2013: moderate utility). |
| `code-complete` | **Code Complete** | 34 | 640 | All 8 kinds (main: `input`) | Activity #9 *Code Completion Sprint* (L1406–L1417); *Code Completion Games* (L408–L427); *Worked Examples & Faded Guidance* (L169–L178) | Worked examples with fading lower extraneous cognitive load while still forcing active token/syntax construction. |
| `parsons` | **Parsons Puzzle** | 31 | 541 | All 8 kinds (main: `order`) | Activity #6 *Parsons Problem Set* (L1364–L1377); *Parsons Problems* (L231–L272) | **Ericson et al. (2017)** (Koli Calling, Toolkit L85): equivalent learning gains to writing code from scratch in significantly less time. |
| `trace-predict` | **Trace & Predict** | 29 | 607 | All 8 kinds (main: `mcq`) | Activity #4 *Predict-the-Output* (L1336–L1349) & #8 *Trace Table* (L1392–L1405); *Code Tracing* (L310–L348); *PRIMM* (L273–L309) | **Lister et al. (2004)** (tracing precedes code writing); **Sentance et al. (2019)** (PRIMM `n=493` ages 11–14 outperformed control `n=180`, Toolkit L84). |
| `match-up` | **Match Up** | 23 | 389 | All 8 kinds (main: `match`) | Activity #3 *Terminology Match-Up* (L1322–L1335); *Matching & Sorting Games* (L784–L801) | Paired-associate retrieval for terminology/symbols; low extraneous load warm-up while discriminating neighbouring concepts simultaneously. |
| `conversion-sprint` | **Conversion Sprint** | 17 | 346 | All 8 kinds (main: `input`) | Activity #2 *Binary Speed Round* (L1306–L1321); *Timed Challenges* (L900–L911); *Form 1 DSKP Map* (L1042–L1050) | Constructed-response calculation/conversion blocks MCQ back-substitution tricks while trapping predictable arithmetic errors. |
| `bug-hunt` | **Bug Hunt** | 15 | 288 | All 8 kinds (main: `bug`) | Activity #7 *Debug Detective* (L1378–L1391); *Debugging Detective Games* (L349–L381); *Error-Based Learning* (L157–L168) | **Sun et al. (2024)** (Toolkit L83): debugging interventions `g = 0.64`; game-based debugging **`g = 0.94`**; block-based `g = 0.83`. |
| `rank-order` | **Rank Order** | 12 | 213 | All 8 kinds (main: `order`) | Activity #19 *Data Unit Ordering Race* (L1537–L1546); *Parsons Problems* (L231–L272) | Ordering tasks test relational magnitude and mandatory sequence (bit→TB, SDLC phases, Von Neumann FDE cycle, 0NF→3NF). |
| `odd-one-out` | **Odd One Out** | 10 | 206 | All 8 kinds (main: `mcq`) | Activity #10 *Odd One Out* (L1418–L1431); *Elaborative Interrogation* (L133–L144) | Category-boundary discrimination forces elaborative interrogation (*"why do 3 belong together and 1 not?"*). |
| `recall-blast` | **Recall Blast** | 2 | 40 | All 8 kinds (main: `mcq`) | Activity #1 *Cold Recall Blast* (L1290–L1305); *Retrieval Practice* (L93–L106); *Verified Key Studies* (L75–L87) | **Adesope et al. (2017)** (`g = 0.51` overall, MCQ `g = 0.70`, 272 effect sizes); **Dunlosky et al. (2013)** (high-utility rating). |
| `bit-flipper` | **Bit Flipper** | 2 | 36 | All 8 kinds (main: `binary`) | Activity #2 *Binary Speed Round* (L1306–L1321); *Form 1 DSKP Map* (L1042–L1050) | Manipulating MSB-first $2^n$ switches makes place values concrete before abstract base conversion; detects `bin-weights-reversed`. |

Additional cross-cutting mechanisms from the Toolkit implemented in `lib/review/engine.ts` and `lib/review/service.ts`:
- **Spaced / Distributed Retrieval** (Cepeda et al., 2006; Toolkit L80, L107–L120): levels are short and retried across weekly tutoring sessions; `selectAttemptItems()` draws questions the student has never seen first, then missed ones, then mastered ones.
- **Metacognition & Confidence Calibration** (Toolkit L189–L196, L723, L1511, L1614): every item collects `"sure"` (*Yakin*) vs `"unsure"` (*Kurang pasti*), surfacing high-confidence wrong answers as entrenched misconceptions on the tutor dashboard.
- **Immediate Explanatory Feedback** (Toolkit L197–L204): every single item renders a 1–3 sentence Bahasa Melayu teaching `explanation` immediately upon submission, whether right or wrong.

### Mapping Cognitive `Skill` Tags to Bloom's Taxonomy & Indicative DSKP *Tahap Penguasaan*

| `Skill` (`lib/review/types.ts`) | Corpus Count | Revised Bloom Level | Indicative DSKP Band *(authorial rubric)* | Observable Evidence Required from the Student |
|---|---:|---|---|---|
| `recall` | 316 (11.8%) | Remember | TP1–TP2 | Retrieve exact textbook term, legal act, symbol, keyword, or definition without cues. |
| `understand` | 623 (23.2%) | Understand | TP2–TP3 | Explain, classify, compare, or translate across representations (flowchart ↔ pseudocode, ERD ↔ schema). |
| `apply` | 845 (31.5%) | Apply | TP3–TP4 | Execute a taught procedure (base conversion, file-size formula, cipher, SQL query, normalisation, HTML/CSS/JS/PHP construction) on a concrete case. |
| `trace` | 368 (13.7%) | Apply / Analyse | TP4 | Dry-run (*semakan meja*) code, pseudocode, SQL, sorting/searching passes, or logic circuits step-by-step to predict exact output/state. |
| `debug` | 180 (6.7%) | Analyse / Evaluate | TP4–TP5 | Compare intended vs actual behaviour line-by-line to pinpoint and classify syntax, runtime, logic, or security defects. |
| `analyse` | 352 (13.1%) | Analyse / Evaluate | TP5 | Break down an unfamiliar scenario, identify partial/transitive dependencies, evaluate HCI/algorithm trade-offs, or justify a design decision. |

*(Note: KSSM DSKP defines Tahap Penguasaan TP1–TP6 at the Standard Kandungan level, not item-by-item; the TP bands above are an indicative teacher rubric mapping cognitive skill demand to DSKP mastery levels. TP6 — open-ended project creation — is assessed outside short automated checkpoints via class projects and PB/SK coursework.)*

---

## 11. Teacher's Pedagogical Q&A (Answering Every Classroom Review Question)

Imagine a subject teacher inspecting Review Quest checkpoint by checkpoint and asking: *"Why did you specifically design it this way?"*

### Q1. "Why did you choose *this* specific question instead of a different one?"
Every leaf checkpoint is built as a **multi-angle item pool** (14–29 items, drawing 6–10 per attempt) rather than a single static worksheet:
1. **Anchor + Transfer balance**: Across the corpus, **803 items (17.9%)** anchor directly to named textbook figures, tables, worked examples, or exercises (`hlm.`, `Rajah`, `Jadual`, `Contoh`, `Aktiviti`) to verify fidelity to what the textbook teaches; **639 items (14.3%)** present formal code/pseudocode/SQL/markup/truth-table notation matching UASA & SPM exam representations; the rest embed concepts in fresh Malaysian contexts (school canteens, clubs, retail discounts, exam marks) so students must transfer the rule rather than recite a textbook paragraph.
2. **Enforced skill diversity**: `lib/review/validate.ts` rejects any checkpoint with ≥ 10 items that tests only one `Skill` level. A checkpoint therefore layers foundational `recall`/`understand` items alongside procedural `apply`/`trace`/`debug`/`analyse` items.
3. **Anti-memorisation redraw**: Because `items.length >= draw + 2` and `selectAttemptItems()` orders **unseen → missed → mastered**, a second attempt pulls every fresh item from the pool first, then resurfaces the questions the student missed.

### Q2. "What exactly were you testing, and what learning objective were you measuring?"
Every checkpoint maps 1-to-1 to a verbatim KPM KSSM **Standard Pembelajaran** in [`lib/review/standards.ts`](../lib/review/standards.ts) (`FORM1_STANDARDS`–`FORM5_STANDARDS`), paired with an explicit `measuring` competency statement and `checkpoint.objective`. Each individual question then targets one slice of that standard at a declared `skill` level — visible at the top of every card in `docs/review-quest-audit/`.

### Q3. "Why did you pick this question format (`ItemKind`) and game mode (`GameId`)?"
Format selection follows the **Game Selection Framework** (Toolkit Part 9, L1630–L1664): match the **verb** of the KSSM *Standard Pembelajaran* to the interaction that prevents guessing and keeps extraneous cognitive load low:
- *Menukar / Mengira / Membina ungkapan* (convert, calculate, write token) → **`input`** (`conversion-sprint` / `code-complete`) or **`binary`** (`bit-flipper`) so students must *produce* the answer rather than guess from 4 choices.
- *Menyusun langkah / Membina algoritma / Penormalan* (sequence steps, construct algorithm) → **`order`** (`parsons` / `rank-order`) to test prerequisite dependencies without mobile syntax-typing friction.
- *Mengelaskan / Membezakan* (classify, distinguish) → **`sort`** (`group-sort`) or **`multi`** (`odd-one-out`) so every item/option is an independent boundary judgement.
- *Memadankan simbol / istilah / get logik* (match terms/symbols) → **`match`** (`match-up`) so confusing two neighbouring concepts immediately costs two pairs.
- *Menjejak / Meramal output* (trace execution) → **`trace-predict`** (`input` or diagnostic `mcq`) requiring dry-run *semakan meja*.
- *Mengesan dan membaiki ralat* (detect & fix errors) → **`bug`** (`bug-hunt`) requiring exact line localisation.
- *Menggabungkan pelbagai kemahiran* (section mastery) → **`escape-room`** Boss Gate interleaving all subtopics and formats.

### Q4. "Why did you write *those* specific wrong answers (distractors and traps)?"
Randomly invented wrong options only tell a teacher *"the student got 0"*. Instead, **2,919 / 4,555 items (64.1%)** attach at least one of **378 chapter-scoped misconception tags** to plausible wrong choices (`Choice.misconception`), predictable wrong typed answers (`InputItem.traps`), look-alike bug lines (`BugItem.lineTraps`), commonly misfiled sort cards (`SortItem.cards[].misconception`), misordered steps (`OrderItem.misconception`), wrongly matched pairs (`MatchItem.pairs[].misconception`), or reversed binary place values (`bin-weights-reversed`, counted only where the target's bits are not a palindrome, so a reversal can be told apart). When a student makes a mistake, the engine records **which misconception fired** — and combined with their `"sure"` / `"unsure"` rating, distinguishes *"confidently holds a false rule"* from *"honestly unsure and guessed"*.

### Q5. "Why an 80% pass gate, and what does the crossword do?"
1. **Theory crossword**: every level of every form closes with a crossword of all its textbook theory terms, and a boss level repeats every term of its section. It is worth at least a quarter of the marks, so a level cannot be passed by skipping it or by memorising terms alone. Time is recorded but never limited (`docs/REVIEW-QUEST-PLAN.md`).
2. **Mastery before moving on**: `PASS_PERCENT = 80` (with 1–3 stars and sequential unlocking) ensures students demonstrate reliable mastery on leaf subtopics before facing the interleaved section Boss Gate, while tutors retain manual unlock overrides in `/review/[studentId]` when differentiation is needed.

### Q6. "If my student gets a question wrong, what should I do next?"
Every card in `docs/review-quest-audit/` ends with an explicit remediation cue:
1. Check the **misconception tag** and **confidence flag** on `/review/[studentId]` (prioritise high-confidence wrong answers first).
2. Ask the student to explain *why* they chose their answer aloud (**self-explanation**, Toolkit L133–L144).
3. Open the exact **textbook page** cited on the card (either the author-cited `hlm.` / `Rajah` / `Jadual` or the corroborated page/line inside the section range) and re-walk one worked example.
4. Let the student re-attempt after a spacing gap — `selectAttemptItems()` draws unseen questions first and brings the missed ones back after that.

---

## 12. Direct Navigation Index to All 17 Chapter Dossiers & 36 Section Audits

Start at [`docs/review-quest-audit/README.md`](review-quest-audit/README.md) (complete 247-checkpoint textbook page map) or [`docs/review-quest-audit/items.csv`](review-quest-audit/items.csv) (all 4,555 rows), or open any chapter/section directly:

| Form | Bab | Chapter Summary & Misconception Register | Section-by-Section Per-Question Dossiers | Items |
|---:|---:|---|---|---:|
| **1** | 1 | [`f1-ch1.md`](review-quest-audit/form1/f1-ch1.md) (*Konsep Asas Pemikiran Komputasional*) | [`1.1.md`](review-quest-audit/form1/f1-ch1/1.1.md) | 66 |
| **1** | 2 | [`f1-ch2.md`](review-quest-audit/form1/f1-ch2.md) (*Perwakilan Data*) | [`2.1.md`](review-quest-audit/form1/f1-ch2/2.1.md) · [`2.2.md`](review-quest-audit/form1/f1-ch2/2.2.md) | 160 |
| **1** | 3 | [`f1-ch3.md`](review-quest-audit/form1/f1-ch3.md) (*Algoritma*) | [`3.1.md`](review-quest-audit/form1/f1-ch3/3.1.md) | 57 |
| **1** | 4 | [`f1-ch4.md`](review-quest-audit/form1/f1-ch4.md) (*Kod Arahan*) | [`4.1.md`](review-quest-audit/form1/f1-ch4/4.1.md) · [`4.2.md`](review-quest-audit/form1/f1-ch4/4.2.md) | 188 |
| **2** | 1 | [`f2-ch1.md`](review-quest-audit/form2/f2-ch1.md) (*Perwakilan Data*) | [`1.1.md`](review-quest-audit/form2/f2-ch1/1.1.md) · [`1.2.md`](review-quest-audit/form2/f2-ch1/1.2.md) | 182 |
| **2** | 2 | [`f2-ch2.md`](review-quest-audit/form2/f2-ch2.md) (*Algoritma*) | [`2.1.md`](review-quest-audit/form2/f2-ch2/2.1.md) | 54 |
| **2** | 3 | [`f2-ch3.md`](review-quest-audit/form2/f2-ch3.md) (*Kod Arahan*) | [`3.1.md`](review-quest-audit/form2/f2-ch3/3.1.md) · [`3.2.md`](review-quest-audit/form2/f2-ch3/3.2.md) | 168 |
| **3** | 1 | [`f3-ch1.md`](review-quest-audit/form3/f3-ch1.md) (*Konsep Asas Pemikiran Komputasional*) | [`1.1.md`](review-quest-audit/form3/f3-ch1/1.1.md) | 83 |
| **3** | 2 | [`f3-ch2.md`](review-quest-audit/form3/f3-ch2.md) (*Perwakilan Data*) | [`2.1.md`](review-quest-audit/form3/f3-ch2/2.1.md) | 100 |
| **3** | 3 | [`f3-ch3.md`](review-quest-audit/form3/f3-ch3.md) (*Algoritma*) | [`3.1.md`](review-quest-audit/form3/f3-ch3/3.1.md) | 115 |
| **3** | 4 | [`f3-ch4.md`](review-quest-audit/form3/f3-ch4.md) (*Kod Arahan*) | [`4.1.md`](review-quest-audit/form3/f3-ch4/4.1.md) · [`4.2.md`](review-quest-audit/form3/f3-ch4/4.2.md) | 182 |
| **4** | 1 | [`f4-ch1.md`](review-quest-audit/form4/f4-ch1.md) (*Pengaturcaraan*) | [`1.1.md`](review-quest-audit/form4/f4-ch1/1.1.md) · [`1.2.md`](review-quest-audit/form4/f4-ch1/1.2.md) · [`1.3.md`](review-quest-audit/form4/f4-ch1/1.3.md) · [`1.4.md`](review-quest-audit/form4/f4-ch1/1.4.md) · [`1.5.md`](review-quest-audit/form4/f4-ch1/1.5.md) · [`1.6.md`](review-quest-audit/form4/f4-ch1/1.6.md) · [`1.7.md`](review-quest-audit/form4/f4-ch1/1.7.md) | 403 |
| **4** | 2 | [`f4-ch2.md`](review-quest-audit/form4/f4-ch2.md) (*Pangkalan Data*) | [`2.1.md`](review-quest-audit/form4/f4-ch2/2.1.md) · [`2.2.md`](review-quest-audit/form4/f4-ch2/2.2.md) · [`2.3.md`](review-quest-audit/form4/f4-ch2/2.3.md) · [`2.4.md`](review-quest-audit/form4/f4-ch2/2.4.md) | 218 |
| **4** | 3 | [`f4-ch3.md`](review-quest-audit/form4/f4-ch3.md) (*Interaksi Manusia dengan Komputer*) | [`3.1.md`](review-quest-audit/form4/f4-ch3/3.1.md) · [`3.2.md`](review-quest-audit/form4/f4-ch3/3.2.md) | 74 |
| **5** | 1 | [`f5-ch1.md`](review-quest-audit/form5/f5-ch1.md) (*Pengkomputeran*) | [`1.1.md`](review-quest-audit/form5/f5-ch1/1.1.md) · [`1.2.md`](review-quest-audit/form5/f5-ch1/1.2.md) · [`1.3.md`](review-quest-audit/form5/f5-ch1/1.3.md) | 235 |
| **5** | 2 | [`f5-ch2.md`](review-quest-audit/form5/f5-ch2.md) (*Pangkalan Data Lanjutan*) | [`2.1.md`](review-quest-audit/form5/f5-ch2/2.1.md) | 86 |
| **5** | 3 | [`f5-ch3.md`](review-quest-audit/form5/f5-ch3.md) (*Pengaturcaraan Berasaskan Web*) | [`3.1.md`](review-quest-audit/form5/f5-ch3/3.1.md) · [`3.2.md`](review-quest-audit/form5/f5-ch3/3.2.md) · [`3.3.md`](review-quest-audit/form5/f5-ch3/3.3.md) | 313 |


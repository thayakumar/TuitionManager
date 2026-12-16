# Review Quest Question Bank: Complete Architecture, Pedagogy & External Audit Guide

> **Purpose of this document**: This specification provides an exhaustive, ground-truth reference for an independent AI agent or human curriculum auditor reviewing the **Review Quest** question banks, answer keys, misconception diagnostics, and grading engine in `TuitionManager`. Every count, file path, schema constraint, textbook source, and grading equation below reflects the live codebase.

---

## 1. Executive Summary & Corpus Inventory

**Review Quest** covers the complete Malaysian secondary school Computer Science pathway under the Ministry of Education (*Kementerian Pendidikan Malaysia*, **KPM**) **KSSM** curriculum:

- **Lower Secondary (Tingkatan 1–3)**: *Asas Sains Komputer (ASK)*
- **Upper Secondary (Tingkatan 4–5)**: *Sains Komputer (SK — Kod Kertas SPM 3770)*

### Verified Corpus Totals (Static Authored Baseline)

| Metric | Form 1 (ASK) | Form 2 (ASK) | Form 3 (ASK) | Form 4 (SK) | Form 5 (SK) | **Grand Total** |
|---|---:|---:|---:|---:|---:|---:|
| **Curriculum Version** | `f1-v2-bm` | `f2-v1-bm` | `f3-v1-bm` | `f4-v1-bm` | `f5-v1-bm` | **5 Curricula** |
| **Chapters (*Bab*)** | 4 | 3 | 4 | 3 | 3 | **17** |
| **Leaf Subchapter Checkpoints** | 36 | 31 | 40 | 52 | 52 | **211** |
| **Section Boss Mastery Gates** | 6 | 5 | 5 | 13 | 7 | **36** |
| **Total Checkpoints** | 42 | 36 | 45 | 65 | 59 | **247** |
| **Authored Questions (`Item`s)** | 471 | 404 | 480 | 695 | 634 | **2,684** |
| **Diagnostic Misconception Tags** | 57 | 37 | 41 | 111 | 92 | **338** |
| **Automated Validator Errors** | 0 | 0 | 0 | 0 | 0 | **0** |

### Chapter-by-Chapter Breakdown

| Form | Chapter ID | Bab & Official Bahasa Melayu Title | Checkpoints (Leaf + Boss) | Questions | Misconceptions |
|---|---|---|---:|---:|---:|
| **Form 1** | `f1-ch1` | Bab 1: *Konsep Asas Pemikiran Komputasional* | 6 (5 + 1) | 66 | 8 |
| **Form 1** | `f1-ch2` | Bab 2: *Perwakilan Data* | 14 (12 + 2) | 160 | 18 |
| **Form 1** | `f1-ch3` | Bab 3: *Algoritma* | 5 (4 + 1) | 57 | 9 |
| **Form 1** | `f1-ch4` | Bab 4: *Kod Arahan* | 17 (15 + 2) | 188 | 22 |
| **Form 2** | `f2-ch1` | Bab 1: *Perwakilan Data* | 16 (14 + 2) | 182 | 16 |
| **Form 2** | `f2-ch2` | Bab 2: *Algoritma* | 5 (4 + 1) | 54 | 8 |
| **Form 2** | `f2-ch3` | Bab 3: *Kod Arahan* | 15 (13 + 2) | 168 | 13 |
| **Form 3** | `f3-ch1` | Bab 1: *Konsep Asas Pemikiran Komputasional* | 8 (7 + 1) | 83 | 6 |
| **Form 3** | `f3-ch2` | Bab 2: *Perwakilan Data* | 9 (8 + 1) | 100 | 6 |
| **Form 3** | `f3-ch3` | Bab 3: *Algoritma* | 11 (10 + 1) | 115 | 7 |
| **Form 3** | `f3-ch4` | Bab 4: *Kod Arahan* | 17 (15 + 2) | 182 | 22 |
| **Form 4** | `f4-ch1` | Bab 1: *Pengaturcaraan* | 37 (30 + 7) | 403 | 58 |
| **Form 4** | `f4-ch2` | Bab 2: *Pangkalan Data* | 21 (17 + 4) | 218 | 37 |
| **Form 4** | `f4-ch3` | Bab 3: *Interaksi Manusia dengan Komputer* | 7 (5 + 2) | 74 | 16 |
| **Form 5** | `f5-ch1` | Bab 1: *Pengkomputeran* | 22 (19 + 3) | 235 | 35 |
| **Form 5** | `f5-ch2` | Bab 2: *Pangkalan Data Lanjutan* | 8 (7 + 1) | 86 | 11 |
| **Form 5** | `f5-ch3` | Bab 3: *Pengaturcaraan Berasaskan Web* | 29 (26 + 3) | 313 | 46 |

---

## 2. Exact Repository File Map (Where Everything Lives)

An auditing agent should inspect the repository in the following order:

### A. Core Schema, Validation, Grading & Analytics Engine (`lib/review/`)

| File Path | Responsibility |
|---|---|
| `lib/review/types.ts` | Canonical TypeScript discriminated-union definitions for all 8 question kinds (`McqItem`, `MultiItem`, `OrderItem`, `MatchItem`, `SortItem`, `InputItem`, `BugItem`, `BinaryItem`), `Skill`, `GameId`, `Checkpoint`, `Chapter`, `Curriculum`, client-safe answer-stripped `ClientItem`, and `GradeResult`. |
| `lib/review/games.ts` | Definitions of all 12 game modes (`GAMES`), research citations, allowed `ItemKind[]` per game mode, `SECONDS_PER_KIND` timing weights, `PASS_PERCENT = 80`, `MIN_PLAY_SECONDS = 300`, and `MAX_PLAY_SECONDS = 480`. |
| `lib/review/validate.ts` | Deterministic structural & pedagogical validator (`validateCheckpoints`, `estimateSeconds`) enforcing item-pool sizing, play-time bounds, unique IDs, valid answer references, non-contradictory traps, misconception key integrity, and multi-skill diversity. |
| `lib/review/engine.ts` | Deterministic Mulberry32 PRNG (`rng`), adaptive item selection (`selectAttemptItems`: missed → unseen → mastered), answer-key stripping (`toClientItem`), exact & partial-credit grader (`gradeItem`), input normalizer (`normInput`), star thresholds (`starsForScore`), and sequential unlock logic (`computeUnlockMap`). |
| `lib/review/standards.ts` | Verbatim KSSM DSKP *Standard Kandungan* and *Standard Pembelajaran* mappings (`FORM1_STANDARDS` through `FORM5_STANDARDS`) + `measuring` competency statements for all **247** checkpoints, plus `formatItemAnswerKey` and `extractItemTraps` for Teacher's Guides. |
| `lib/review/curriculum.ts` | Top-level registry mapping Form `1..5` to `form1..form5`, grade-level parser (`parseForm`), and O(1) item/checkpoint lookup helpers (`findCheckpoint`, `itemIndex`). |
| `lib/review/bank.ts` | Live SQLite overlay (`review_bank_items` table, `loadEffectiveCurriculum`) allowing tutors to create, edit, soft-delete, or restore questions in production via `/review/bank` without mutating the static TypeScript baseline. |
| `lib/review/service.ts` | Transactional attempt lifecycle (`startOrResumeCheckpoint`, `submitCheckpointAnswer`), confidence-calibration tracking (`sure` vs `unsure`), and Teacher Learner Intelligence analytics (`getTeacherStudentReviewReport`). |

### B. Static Authored Question Bank Files (`lib/review/content/form{1..5}/`)

Large chapters are split into logical sub-files (`ch1a.ts`, `ch1b.ts`, etc.) and assembled in each form's `index.ts` (which also holds the chapter metadata and `misconceptions: Record<string, string>` dictionary).

#### Form 1 — *Asas Sains Komputer Tingkatan 1* (`lib/review/content/form1/`)
- `lib/review/content/form1/index.ts` — Assembles `form1` (`f1-v2-bm`), chapter metadata & 57 misconception definitions.
- `lib/review/content/form1/ch1.ts` — **6 checkpoints, 66 items**: `1.1.1`, `1.1.2`, `1.1.3`, `1.1.4`, `1.1.5`, `1.1 (boss)` (*Pemikiran Komputasional: Leraian, Pengecaman Corak, Peniskalaan, Pengitlakan*).
- `lib/review/content/form1/ch2a.ts` — **7 checkpoints, 83 items**: `2.1.1`, `2.1.2`, `2.1.3`, `2.1.4`, `2.1.5`, `2.1.6`, `2.1 (boss)` (*Sistem Nombor Perduaan: penukaran asas 2 ↔ asas 10, tambah & tolak perduaan, perwakilan ASCII*).
- `lib/review/content/form1/ch2b.ts` — **7 checkpoints, 77 items**: `2.2.1`, `2.2.2`, `2.2.3`, `2.2.4`, `2.2.5`, `2.2.6`, `2.2 (boss)` (*Ukuran Data: resolusi, kedalaman bit warna, kadar sampel audio, pengiraan saiz fail imej/audio & penukaran unit bit/bait/KB/MB/GB*).
- `lib/review/content/form1/ch3.ts` — **5 checkpoints, 57 items**: `3.1.1`, `3.1.2`, `3.1.3`, `3.1.4`, `3.1 (boss)` (*Algoritma: pseudokod & carta alir kawalan urutan, pilihan tunggal/dwipilihan/pelbagai pilihan, ulangan, pengesanan ralat*).
- `lib/review/content/form1/ch4a.ts` — **6 checkpoints, 65 items**: `4.1.1`, `4.1.2`, `4.1.3`, `4.1.4`, `4.1.5`, `4.1 (boss)` (*Kod Arahan Scratch 2.0: pemboleh ubah, operator, kawalan pilihan & ulangan, pengujian & penyahpepijatan*).
- `lib/review/content/form1/ch4b.ts` — **5 checkpoints, 56 items**: `4.2.1`, `4.2.2`, `4.2.3`, `4.2.4`, `4.2.5` (*Kod Arahan HTML bahagian 1: lakaran papan cerita, tag asas HTML,* `<head>`/`<body>`*, Paragraph headings, Banner/Frame/Menu*).
- `lib/review/content/form1/ch4c.ts` — **6 checkpoints, 67 items**: `4.2.6`, `4.2.7`, `4.2.8`, `4.2.9`, `4.2.10`, `4.2 (boss)` (*Kod Arahan HTML bahagian 2: pautan hiperteks* `<a>`*, imej* `<img>`*, senarai* `<ol>`/`<ul>`*, ruang komen/borang, laman web interaktif*).

#### Form 2 — *Asas Sains Komputer Tingkatan 2* (`lib/review/content/form2/`)
- `lib/review/content/form2/index.ts` — Assembles `form2` (`f2-v1-bm`), chapter metadata & 37 misconception definitions.
- `lib/review/content/form2/ch1a.ts` — **8 checkpoints, 90 items**: `1.1.1`, `1.1.2(i)`, `1.1.2(ii)`, `1.1.2(iii)`, `1.1.2(iv)`, `1.1.3`, `1.1.4`, `1.1 (boss)` (*Sistem Nombor Perlapanan — Asas 8 ↔ Asas 10 ↔ Asas 2 & pengekodan ASCII*).
- `lib/review/content/form2/ch1b.ts` — **8 checkpoints, 92 items**: `1.2.1`, `1.2.2(i)`, `1.2.2(ii)`, `1.2.2(iii)`, `1.2.2(iv)`, `1.2.3`, `1.2.4`, `1.2 (boss)` (*Sistem Nombor Perenambelasan — Asas 16 ↔ Asas 10 ↔ Asas 2 & perwakilan ASCII*).
- `lib/review/content/form2/ch2.ts` — **5 checkpoints, 54 items**: `2.1.1(i)`, `2.1.1(ii)`, `2.1.2`, `2.1.3`, `2.1 (boss)` (*Pembangunan Algoritma: struktur kawalan ulangan `UNTUK`/`for` dan `SELAGI`/`while`, semakan meja & pembetulan ralat*).
- `lib/review/content/form2/ch3a.ts` — **8 checkpoints, 91 items**: `3.1.1`, `3.1.2`, `3.1.3(i)`, `3.1.3(ii)`, `3.1.3(iii)`, `3.1.4`, `3.1.5`, `3.1 (boss)` (*Persekitaran Kod Arahan Python: jenis data `int`/`float`/`str`/`bool`, pemboleh ubah, pemalar, operator matematik/perbandingan/logik, input/output*).
- `lib/review/content/form2/ch3b.ts` — **7 checkpoints, 77 items**: `3.2.1(i)`, `3.2.1(ii)`, `3.2.1(iii)`, `3.2.1(iv)`, `3.2.2`, `3.2.3`, `3.2 (boss)` (*Struktur Kod Arahan Python: urutan, pilihan `if`/`elif`/`else`, pilihan bersarang, ulangan `for`/`range()` & `while`, penyahpepijatan*).

#### Form 3 — *Asas Sains Komputer Tingkatan 3* (`lib/review/content/form3/`)
- `lib/review/content/form3/index.ts` — Assembles `form3` (`f3-v1-bm`), chapter metadata & 41 misconception definitions.
- `lib/review/content/form3/ch1.ts` — **8 checkpoints, 83 items**: `1.1.1(i)`, `1.1.1(ii)`, `1.1.1(iii)`, `1.1.1(iv)`, `1.1.1(v)`, `1.1.2`, `1.1.3`, `1.1 (boss)` (*Pembangunan Atur Cara: 5 fasa SDLC dengan teknik pemikiran komputasional*).
- `lib/review/content/form3/ch2.ts` — **9 checkpoints, 100 items**: `2.1.1`, `2.1.2`, `2.1.3(i)`, `2.1.3(ii)`, `2.1.3(iii)`, `2.1.4`, `2.1.5`, `2.1.6`, `2.1 (boss)` (*Kriptografi dalam Keselamatan Data: sifer kunci simetri/tidak simetri, Reverse Cipher, Substitution Cipher — Caesar & Pigpen, Transposition Cipher — Rail Fence & Columnar*).
- `lib/review/content/form3/ch3.ts` — **11 checkpoints, 115 items**: `3.1.1`, `3.1.2(i)`, `3.1.2(ii)`, `3.1.3(i)`, `3.1.3(ii)`, `3.1.4(i)`, `3.1.4(ii)`, `3.1.5`, `3.1.6`, `3.1.7`, `3.1 (boss)` (*Algoritma Carian & Isihan: Linear Search, Binary Search, Bubble Sort, Bucket Sort serta gabungan carian + isihan*).
- `lib/review/content/form3/ch4a.ts` — **10 checkpoints, 106 items**: `4.1.1`, `4.1.2`, `4.1.3`, `4.1.4`, `4.1.5`, `4.1.6`, `4.1.7`, `4.1.8`, `4.1.9`, `4.1 (boss)` (*Pangkalan Data & SQL: entiti, atribut, kunci primer/asing, kekardinalan 1:1 / 1:M, jadual/borang/pertanyaan/laporan, pernyataan `SELECT...FROM...WHERE`*).
- `lib/review/content/form3/ch4b.ts` — **7 checkpoints, 76 items**: `4.2.1`, `4.2.2`, `4.2.3`, `4.2.4`, `4.2.5`, `4.2.6`, `4.2 (boss)` (*Struktur Kod Arahan Python: fungsi terbina dalam vs fungsi takrifan pengguna `def`, prosedur vs fungsi `return`, struktur tatasusunan/senarai*).

#### Form 4 — *Sains Komputer Tingkatan 4* (`lib/review/content/form4/`)
- `lib/review/content/form4/index.ts` — Assembles `form4` (`f4-v1-bm`), chapter metadata & 111 misconception definitions.
- `lib/review/content/form4/ch1a.ts` — **18 checkpoints, 195 items**: `1.1.1`–`1.1.3` + `1.1 (boss)`, `1.2.1`–`1.2.6` + `1.2 (boss)`, `1.3.1`–`1.3.6` + `1.3 (boss)` (*Strategi Penyelesaian Masalah, Algoritma, Pemboleh Ubah, Pemalar & Jenis Data Java*).
- `lib/review/content/form4/ch1b.ts` — **11 checkpoints, 123 items**: `1.4.1(i)`, `1.4.1(ii)`, `1.4.2`–`1.4.4` + `1.4 (boss)`, `1.5.1`–`1.5.4` + `1.5 (boss)` (*Struktur Kawalan Java `if-else`, `switch-case`, `for`, `while`, `do-while`, serta Amalan Terbaik & Ralat Sintaks/Masa Larian/Logik*).
- `lib/review/content/form4/ch1c.ts` — **8 checkpoints, 85 items**: `1.6.1`–`1.6.4` + `1.6 (boss)`, `1.7.1`–`1.7.2` + `1.7 (boss)` (*Struktur Data Tatasusunan 1D Java & Subatur Cara Modular `void` vs `return` serta Pembangunan Aplikasi*).
- `lib/review/content/form4/ch2a.ts` — **10 checkpoints, 105 items**: `2.1.1`–`2.1.3` + `2.1 (boss)`, `2.2.1`–`2.2.5` + `2.2 (boss)` (*Pangkalan Data Hubungan, Integriti Data, ERD Chen, Kunci Primer/Asing, Kebergantungan Fungsi Penuh/Separa/Transitif*).
- `lib/review/content/form4/ch2b.ts` — **11 checkpoints, 113 items**: `2.3.1`–`2.3.7` + `2.3 (boss)`, `2.4.1`–`2.4.2` + `2.4 (boss)` (*Penormalan 0NF → 1NF → 2NF → 3NF & Pembangunan Pangkalan Data MS Access*).
- `lib/review/content/form4/ch3.ts` — **7 checkpoints, 74 items**: `3.1.1`–`3.1.2` + `3.1 (boss)`, `3.2.1`–`3.2.3` + `3.2 (boss)` (*Interaksi Manusia dengan Komputer: prinsip reka bentuk HCI, penilaian kuantitatif/kualitatif & prototaip skrin*).

#### Form 5 — *Sains Komputer Tingkatan 5* (`lib/review/content/form5/`)
- `lib/review/content/form5/index.ts` — Assembles `form5` (`f5-v1-bm`), chapter metadata & 92 misconception definitions.
- `lib/review/content/form5/ch1a.ts` — **14 checkpoints, 146 items**: `1.1.1`–`1.1.7` + `1.1 (boss)`, `1.2.1`–`1.2.5` + `1.2 (boss)` (*Komputer & Impak: etika, harta intelek, jenayah siber, Akta Jenayah Komputer 1997, keselamatan data/penyulitan; Seni Bina Komputer Von Neumann & kitaran FDE*).
- `lib/review/content/form5/ch1b.ts` — **8 checkpoints, 89 items**: `1.3.1`–`1.3.7` + `1.3 (boss)` (*Get Logik Asas & Gabungan: DAN, ATAU, TAK, TAK-DAN, TAK-ATAU, XATAU, XTAK-ATAU, ungkapan Boole, jadual kebenaran & litar logik aplikasi*).
- `lib/review/content/form5/ch2.ts` — **8 checkpoints, 86 items**: `2.1.1`–`2.1.7` + `2.1 (boss)` (*Pangkalan Data Lanjutan: SQL DDL `CREATE`/`DROP`/`ALTER` & DML `INSERT`/`SELECT`/`UPDATE`/`DELETE`, cantuman jadual, fungsi agregat `COUNT`/`SUM`/`AVG`/`MAX`/`MIN` & `GROUP BY`*).
- `lib/review/content/form5/ch3a.ts` — **10 checkpoints, 111 items**: `3.1.1`–`3.1.9` + `3.1 (boss)` (*Bahasa Penskripan Klien JavaScript: pemboleh ubah, pemalar, struktur kawalan, tatasusunan, subatur cara, Bubble Sort, Selection Sort, Binary Search & pengesahan borang DOM*).
- `lib/review/content/form5/ch3b.ts` — **11 checkpoints, 119 items**: `3.2.1`–`3.2.10` + `3.2 (boss)` (*Bahasa Penskripan Pelayan PHP & MySQL: seni bina klien-pelayan, `$_GET`/`$_POST`/`$_SESSION`, baca/tulis fail teks, sambungan `mysqli_connect`, operasi CRUD & pencegahan SQL Injection*).
- `lib/review/content/form5/ch3c.ts` — **8 checkpoints, 83 items**: `3.3.1`–`3.3.7` + `3.3 (boss)` (*Laman Web Interaktif: prinsip reka bentuk web, penstrukturan HTML, penggayaan CSS luaran/dalaman/sebaris, integrasi HTML + CSS + JS + PHP + MySQL*).

### C. UI Views, Printable Teacher's Guides & Automated Test Suite
- `app/review/page.tsx` & `app/review/[studentId]/page.tsx` — Tutor Roster & Student Learner Intelligence dashboard.
- `app/review/bank/page.tsx` & `components/review/question-bank-manager.tsx` — Live Question Bank Studio for browsing, filtering, creating, editing, and restoring items.
- `app/review/guide/[form]/[chapterId]/page.tsx` — Scroll- & print-ready Teacher's Discussion Guide showing every question, answer key, teaching explanation, and misconception trap table.
- `scripts/generate-teacher-guide-pdfs.cjs` & `public/teacher-guides/Form{1..5}-Bab*-Teachers-Guide.pdf` — All 17 generated A4 PDF Teacher's Guides.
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

### Distribution of the 2,684 Questions by `ItemKind`

| `ItemKind` | Count | Share | Why This Format Was Chosen & When It Is Used |
|---|---:|---:|---|
| `mcq` | **1,112** | 41.4% | Conceptual discrimination, scenario classification, output prediction with targeted misconception distractors (3–5 options; every wrong option can carry a specific `misconception` tag). |
| `input` | **624** | 23.2% | Constructed-response precision: base conversions (binary/octal/hex/decimal), exact file-size math, cipher encryption/decryption outputs, code-tracing outputs, and missing SQL/Java/Python/PHP/JS keywords. Eliminates MCQ back-substitution tricks while `traps[]` still diagnoses predictable wrong answers (e.g., off-by-one loop counts or reversed bit order). |
| `order` | **325** | 12.1% | **Parsons Puzzles** (Ericson et al., 2017) & sequential process ordering: ordering scrambled pseudocode, Java/Python/PHP/JS lines, SDLC phases, FDE CPU cycle steps, or 0NF→3NF normalization steps. Gives code-construction practice in 5–8 minutes without mobile keyboard syntax frustration. |
| `sort` | **216** | 8.0% | Multi-bucket classification (2–4 buckets, 4–10 cards): e.g., sorting syntax vs runtime vs logic errors, DDL vs DML SQL statements, client-side vs server-side tasks, or valid vs invalid identifiers. Exposes fuzzy category boundaries. |
| `bug` | **158** | 5.9% | **Single-line fault localization** (Sun et al., 2024): students inspect a 3–14 line numbered program/query/pseudocode listing and tap the exact defective line (`0`-indexed `answer`), with `lineTraps` diagnosing why a student falsely accused a valid line. |
| `match` | **148** | 5.5% | Paired-associate mapping (3–6 pairs): matching symbols to flowchart operations, logic gate names to Boolean expressions, SQL clauses to functions, or HCI principles to UI examples. |
| `multi` | **85** | 3.2% | Multi-select (`pick = answer.length` shown to student, 4–7 options): selecting all true statements about a truth table, all valid primary-key candidates, or all security measures that mitigate a threat. Graded with false-pick penalty so selecting everything scores `0`. |
| `binary` | **16** | 0.6% | Interactive MSB-first bit switches ($2^{n-1} \dots 2^0$): toggling physical bit switches to construct a target decimal value, directly detecting reversed LSB/MSB place-value mental models (`bin-weights-reversed`). |

### Distribution by Cognitive Demand (`Skill`)

Every item carries one of 6 cognitive skill tags (adapted from Bloom's Taxonomy + Lister/PRIMM CS education frameworks):

| `Skill` | Count | Share | What It Measures |
|---|---:|---:|---|
| `apply` | **849** | 31.6% | Carrying out a procedure, conversion, cipher, SQL query construction, or formula calculation on new inputs. |
| `understand` | **628** | 23.4% | Explaining, classifying, comparing, and translating between representations (e.g., flowchart ↔ pseudocode, ERD ↔ relational schema). |
| `trace` | **364** | 13.6% | Dry-running (*semakan meja*) loops, branches, arrays, sorting passes, truth tables, and PHP/JS execution step-by-step to predict exact state or output. |
| `analyse` | **354** | 13.2% | Decomposing scenarios, identifying functional dependencies (1NF/2NF/3NF), evaluating design trade-offs, and selecting appropriate algorithms/data structures. |
| `recall` | **309** | 11.5% | Foundational terminology, legal act provisions, standard symbols, and operator precedence. |
| `debug` | **180** | 6.7% | Locating, classifying, and fixing syntax, runtime, logical, and SQL/web-security defects. |

> **Key Pedagogical Invariant**: Only **11.5%** of the corpus is pure `recall`; **88.5%** requires comprehension, procedural application, code tracing, debugging, or structural analysis. Furthermore, `lib/review/validate.ts` enforces that any checkpoint with $\ge 10$ items **must** span at least 2 distinct `Skill` levels.

### Why Every Section Ends With an `escape-room` Boss Gate (`boss: true`)
Leaf checkpoints (`f4-1.4.2`, etc.) use a **single focused game mode** (`parsons`, `trace-predict`, `bug-hunt`, `group-sort`, `conversion-sprint`, etc.) matched to that *Standard Pembelajaran*'s natural cognitive task. However, blocked practice alone creates an illusion of mastery because the student already knows which rule applies. Therefore, every major section (`1.1`, `1.2`, `2.1`, etc. — **36 boss checkpoints** total) ends with an **`escape-room` Boss Gate** that:
1. Interleaves **all leaf subtopics** from that section without subtopic hints,
2. Mixes **multiple `ItemKind` formats** (`mcq`, `input`, `order`, `sort`, `bug`, `match`, `multi`), and
3. Requires the **80% mastery threshold** (`PASS_PERCENT = 80`) to unlock the next section on the student's quest map (unless explicitly unlocked by the tutor).

---

## 5. Pedagogical Shift: Form 1–3 (*ASK*) vs. Form 4–5 (*Sains Komputer*)

An auditor comparing Forms 1–3 with Forms 4–5 will notice deliberate structural and cognitive differences:

1. **Sub-Checkpoint Granularity for High-Density Standards**:
   - Where a single DSKP code packs multiple distinct procedural skills (for example, Form 2 `1.1.2` covering four different base conversions, Form 3 `1.1.1(i)–(v)` covering five SDLC phases, or Form 4 `1.4.1(i)` choice control structures vs `1.4.1(ii)` loop control structures), checkpoints are split to match the sub-numerals so each 5–8 minute checkpoint tests **one coherent skill** thoroughly (10–12 items in the pool, drawing 6–10 items) rather than sampling 1 shallow question per sub-skill.
   - Note that **Lesson Plan Tracking** (`lib/lesson-plans.ts`) automatically filters out `boss` checkpoints (`/^(f[1-5]-\d+\.\d+)$/`) so tutors check off only the **211** real textbook teaching subchapters after lessons while students still play all **247** checkpoints (including the 36 Boss Gates) in Review Quest.
2. **Transition from Visual/Exploratory CS (Forms 1–3) to SPM `3770` Exam Rigor (Forms 4–5)**:
   - **Forms 1–3 (*ASK*)** emphasize concrete representations: Scratch block logic, bit switches, step-by-step cipher tables, number-base place-value arithmetic, introductory Python 3, and single-table SQL `SELECT` queries.
   - **Forms 4–5 (*Sains Komputer*)** align directly with **SPM Kertas 1 (`3770/1`)** analytical precision:
     - **Java static typing & memory semantics** (Form 4 Bab 1): integer division truncation (`7 / 2 == 3`), `String.equals()` vs `==`, 0-indexed array bounds (`ArrayIndexOutOfBoundsException`), `do-while` post-test execution guarantee, and parameter passing into `static` methods (`void` vs typed `return`).
     - **Formal Relational Database Theory** (Form 4 Bab 2 & Form 5 Bab 2): distinguishing partial vs transitive functional dependencies on composite primary keys (`(NoPelajar, KodSubjek) → NamaSubjek` = *kebergantungan fungsi separa* → violates 2NF; `NoPelajar → KodKelas → GuruKelas` = *kebergantungan fungsi transitif* → violates 3NF), plus multi-table SQL DDL/DML foreign-key referential integrity and `GROUP BY` aggregates.
     - **Full-Stack Client–Server Web Architecture** (Form 5 Bab 3): tracing how HTML forms (`method="POST"`, `name="..."`), JavaScript client-side DOM validation & array sorting/searching (`Bubble Sort`, `Selection Sort`, `Binary Search`), PHP superglobals (`$_POST`, `$_GET`, `$_SESSION`), and `mysqli_*` queries interact — including security defects such as SQL Injection (`' OR '1'='1`) and unvalidated inputs.

---

## 6. Misconception Diagnostics, Grading Formulas & Anti-Memorisation Rules

### A. Structured Misconception Taxonomy (338 Chapter-Scoped Tags)
Every chapter defines `misconceptions: Record<string, string>` mapping short kebab-case IDs to actionable teacher-facing diagnostic descriptions. Items attach these tags to specific failure modes:
- **`McqItem` / `MultiItem`**: `Choice.misconception` on individual wrong distractors (never on the correct option — enforced by `validate.ts`).
- **`InputItem`**: `traps: { answer: string; misconception: string }[]` matching known erroneous typed outputs (e.g., typing `"3.5"` for Java `7 / 2` triggers integer-division misconception; typing `1`-based index instead of `0`-based index triggers array-indexing misconception).
- **`BugItem`**: `lineTraps: Record<string, string>` mapping `0`-based line numbers that students commonly misidentify as buggy to the underlying conceptual confusion.
- **`SortItem`**: `cards[].misconception` triggered when a specific card is dropped into the wrong category bucket.
- **`OrderItem`**: `item.misconception` triggered when sequence steps are misordered.
- **`BinaryItem`**: Automatic mirror-image detection in `gradeItem()` — if the student's bit string reversed equals the target binary string, `bin-weights-reversed` is recorded automatically.

### B. Exact Server-Side Grading Formulas (`lib/review/engine.ts` → `gradeItem`)
1. **Zero Client Answer Leakage**: `toClientItem()` strips `answer`, `accept`, `explanation`, `misconception`, `traps`, `lineTraps`, and `card.bucket` before sending items over JSON, and deterministically shuffles MCQ/Multi options, Match columns (guaranteeing `right` is never aligned 1:1 with `left`), Order steps (guaranteeing steps are never already sorted), and Sort cards.
2. **Exact & Partial-Credit Scoring (`score` $\in [0, 1]$, `correct` iff `score === 1`)**:
   - `mcq`: `1` if `choice === item.answer`, else `0`.
   - `multi`: $\text{score} = \max\left(0, \frac{\text{hits} - \text{wrongPicks}}{|\text{answer}|}\right)$ rounded to 2 decimal places (`1` iff all correct options and zero wrong options are picked).
   - `order`: `1` if `order` array matches `steps.map(s => s.id)` in exact sequence, else `0`.
   - `match`: $\text{score} = \frac{\text{correctPairs}}{|\text{pairs}|}$ rounded to 2 decimal places.
   - `sort`: $\text{score} = \frac{\text{correctlyPlacedCards}}{|\text{cards}|}$ rounded to 2 decimal places.
   - `input`: `normInput()` trims, lowercases, strips internal whitespace (and strips `,`, `₂`, `₁₀` when `inputMode === "numeric"`), then checks exact match against any string in `item.accept[]`.
   - `bug`: `1` if `response.line === item.answer` (`0`-based line index), else `0`.
   - `binary`: `1` if cleaned bit string has length `bits` and equals `target.toString(2).padStart(bits, "0")`, else `0`.
3. **Confidence Calibration (`Confidence = "sure" | "unsure"`)**:
   - Students submit answers with `"sure"` (*Yakin*) or `"unsure"` (*Kurang pasti*).
   - In `lib/review/service.ts` (`getTeacherStudentReviewReport`), wrong answers marked **`"sure"`** are flagged as **high-priority entrenched misconceptions** (the student believes a false rule), whereas wrong answers marked **`"unsure"`** are classified as **unconsolidated knowledge gaps**, and right answers marked **`"unsure"`** indicate fragile/lucky recall needing reinforcement.
4. **Adaptive Anti-Memorisation Pool Draw & Pacing Invariants**:
   - Every checkpoint enforces `items.length >= draw + 2` and `draw >= 5`.
   - On retries, `selectAttemptItems()` partitions the pool into **previously missed items → unseen items → previously mastered items**, shuffling within each tier and shuffling the final drawn set so retries target weaknesses without ever presenting identical question or option orders.
   - `estimateSeconds(cp)` enforces `300s <= avg(SECONDS_PER_KIND) * draw <= 480s` (5 to 8 minutes per checkpoint).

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
3. **Complete Accepted Answer Set (`input`)**: Does `accept: string[]` include reasonable equivalent surface forms after `normInput()` (which already strips spaces and lowercases — e.g., both `"01000001"` and `"01000001₂"` or with/without optional trailing semicolons where appropriate), and do none of `traps[].answer` collide with `accept[]`?
4. **Dry-Run Execution Verification (`code` / `trace` / `bug`)**: Execute or trace every Scratch, Pseudocode, Python 3, Java, SQL, HTML/CSS, JavaScript, and PHP snippet line-by-line to confirm the stated output, loop iteration count, array index state, or faulty line index (`0`-based!) matches actual language semantics.
5. **Unambiguous Sequence (`order`)**: In `OrderItem`, is `steps[]` authored in the **strictly unique valid order** (no two independent variable declarations whose order could validly be swapped without changing correctness, unless constrained by the prompt or data dependency)?
6. **Mutually Exclusive Buckets (`sort`) & Bijective Pairs (`match`)**: Could any `SortItem` card legitimately belong to more than one bucket? Could any `MatchItem` left prompt legitimately match more than one right card?
7. **Bahasa Melayu & KPM Terminology Accuracy**: Are terms faithful to the KPM textbooks (e.g., *Leraian, Peniskalaan, Pengitlakan, Pelengkap, Kekardinalan, Kebergantungan Fungsi Separa/Transitif, Ralat Masa Larian, Get TAK-DAN, Isihan Buih/Pilih, Carian Linear/Perduaan*)?
8. **Diagnostic Misconception Validity**: Does every distractor's `misconception` tag accurately describe *why* a student would pick that specific wrong choice/trap, and does the tag exist in the parent chapter's `misconceptions` map in `lib/review/content/form{1..5}/index.ts`?
9. **Pedagogical Explanation Quality**: Does `explanation` (1–3 sentences in Bahasa Melayu) teach the *underlying rule or step-by-step trace* rather than merely restating *"Jawapan yang betul ialah B"*?
10. **Skill Tag Accuracy**: Does `item.skill` (`recall`, `understand`, `apply`, `trace`, `debug`, `analyse`) accurately reflect the cognitive operation the student must perform to solve the item?

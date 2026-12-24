import type { Checkpoint, Item, Skill } from "./types";

export type LearningStandard = {
  /** KSSM DSKP Standard Kandungan (Content Standard), e.g. "1.1 Asas Pemikiran Komputasional" */
  standardKandungan: string;
  /** Official KSSM DSKP Standard Pembelajaran in Bahasa Melayu (verbatim from textbook) */
  standardPembelajaranMs: string;
  /** English translation of the Standard Pembelajaran */
  standardPembelajaranEn: string;
  /** Teacher-facing summary of what student mastery looks like & what is being measured */
  measuring: string;
};

export const FORM1_STANDARDS: Record<string, LearningStandard> = {
  "f1-1.1.1": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional",
    standardPembelajaranMs:
      "1.1.1 Menerangkan teknik Leraian (Decomposition), Pengecaman Corak (Pattern Recognition), Peniskalaan (Abstraction) dan Pengitlakan (Generalisation) dalam pemikiran komputasional untuk menyelesaikan masalah.",
    standardPembelajaranEn:
      "1.1.1 Explain Decomposition, Pattern Recognition, Abstraction and Generalisation techniques in computational thinking to solve problems.",
    measuring:
      "Ability to distinguish the 4 CT techniques by cognitive action rather than confusing leraian (splitting parts) with peniskalaan (filtering irrelevant detail), or pengecaman corak with pengitlakan.",
  },
  "f1-1.1.2": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional",
    standardPembelajaranMs:
      "1.1.2 Menyelesaikan sesuatu tugasan menggunakan teknik leraian dan menentukan langkah secara tertib.",
    standardPembelajaranEn:
      "1.1.2 Solve a task using decomposition and determine the steps in logical sequence (secara tertib).",
    measuring:
      "Ability to break compound problems into non-overlapping sub-tasks and sequence steps so prerequisites/inputs always precede dependent actions.",
  },
  "f1-1.1.3": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional",
    standardPembelajaranMs:
      "1.1.3 Mengesan unsur persamaan dan perbezaan untuk pengecaman corak dalam sesuatu situasi.",
    standardPembelajaranEn:
      "1.1.3 Detect similarities and differences for pattern recognition in a given situation.",
    measuring:
      "Ability to spot repeating trends, second-order differences, cyclic rules, and structural anomalies without getting distracted by surface features.",
  },
  "f1-1.1.4": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional",
    standardPembelajaranMs:
      "1.1.4 Membuat keputusan bagi menentukan aspek penting dalam sesuatu permasalahan.",
    standardPembelajaranEn:
      "1.1.4 Make decisions by identifying the important aspects (abstraction) in a problem.",
    measuring:
      "Ability to retain all goal-critical constraints (budget, capacity, safety, formula inputs) while discarding decorative noise.",
  },
  "f1-1.1.5": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional",
    standardPembelajaranMs:
      "1.1.5 Menentukan ciri-ciri kesamaan dalam sesuatu permasalahan.",
    standardPembelajaranEn:
      "1.1.5 Determine common structural features across problems to form a general model or formula (pengitlakan).",
    measuring:
      "Ability to recognise shared mathematical structure across different real-world stories and verify a general formula across n = 1, 2, 3+.",
  },
  "f1-1.1": {
    standardKandungan: "1.1 Asas Pemikiran Komputasional (Mastery)",
    standardPembelajaranMs:
      "1.1.1 – 1.1.5 Penguasaan menyeluruh keempat-empat teknik pemikiran komputasional dalam masalah baharu.",
    standardPembelajaranEn:
      "1.1.1 – 1.1.5 Integrated mastery of all four computational thinking techniques on unseen multi-step problems.",
    measuring:
      "Interleaved discrimination — choosing and chaining leraian, pengecaman corak, peniskalaan, and pengitlakan without topic cues.",
  },

  "f1-2.1.1": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.1 Mengenal pasti nombor perduaan dan nombor perpuluhan.",
    standardPembelajaranEn:
      "2.1.1 Identify binary numbers (base-2) and decimal numbers (base-10) and their place values.",
    measuring:
      "Understanding base-2 digits (0, 1) and right-to-left powers-of-two place values (2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8…).",
  },
  "f1-2.1.2": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.2 Menukar nombor perduaan kepada nombor perpuluhan.",
    standardPembelajaranEn:
      "2.1.2 Convert binary numbers into decimal numbers.",
    measuring:
      "Procedural fluency summing active 2ⁿ weights right-to-left up to 8 bits without reversing bit order or merely counting 1s.",
  },
  "f1-2.1.3": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.3 Menukar nombor perpuluhan kepada nombor perduaan.",
    standardPembelajaranEn:
      "2.1.3 Convert decimal numbers into binary numbers.",
    measuring:
      "Accurate decimal-to-binary conversion via place-value decomposition and division-by-2 (reading remainders bottom-to-top).",
  },
  "f1-2.1.4": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.4 Melakukan operasi tambah bagi dua nilai nombor perduaan.",
    standardPembelajaranEn:
      "2.1.4 Perform binary addition on two binary numbers.",
    measuring:
      "Mastery of the 5 binary addition rules, especially ripple carries (1₂ + 1₂ = 10₂) and triple-one columns (1₂ + 1₂ + 1₂ = 11₂).",
  },
  "f1-2.1.5": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.5 Melakukan operasi tolak bagi dua nilai nombor perduaan.",
    standardPembelajaranEn:
      "2.1.5 Perform binary subtraction on two binary numbers.",
    measuring:
      "Accurate binary borrowing (0 − 1 borrows 10₂ = 2 from the left) and multi-zero borrow propagation without flipping 0 − 1 into 1 − 0.",
  },
  "f1-2.1.6": {
    standardKandungan: "2.1 Sistem Nombor Perduaan",
    standardPembelajaranMs:
      "2.1.6 Menggabungkan kemahiran operasi tambah dan operasi tolak nombor perduaan dalam menterjemah aksara pengekodan ASCII.",
    standardPembelajaranEn:
      "2.1.6 Combine binary addition and subtraction skills to translate ASCII character codes.",
    measuring:
      "Distinguishing ASCII character codes ('5' = 00110101₂) from numeric binary (00000101₂) and applying ±00100000₂ (32) case shifts.",
  },
  "f1-2.1": {
    standardKandungan: "2.1 Sistem Nombor Perduaan (Mastery)",
    standardPembelajaranMs:
      "2.1.1 – 2.1.6 Penguasaan menyeluruh penukaran asas nombor, aritmetik perduaan dan pengekodan ASCII.",
    standardPembelajaranEn:
      "2.1.1 – 2.1.6 Integrated mastery of base conversion, binary arithmetic, and 8-bit ASCII translation.",
    measuring:
      "Sustained accuracy switching between conversion, carry/borrow arithmetic, error spotting, and ASCII decoding.",
  },

  "f1-2.2.1": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.1 Mengenal pasti unit ukuran bagi imej digital dan audio digital.",
    standardPembelajaranEn:
      "2.2.1 Identify measurement units for digital images (piksel, dpi, bit) and digital audio (Hz, bit, saluran).",
    measuring:
      "Correct pairing of image vs audio attributes with units and exponential palette calculation (2ⁿ colours for n-bit depth).",
  },
  "f1-2.2.2": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.2 Membanding saiz fail imej yang sama dalam pelbagai format melalui tunjuk cara: BMP, JPEG, TIFF dan GIF.",
    standardPembelajaranEn:
      "2.2.2 Compare file size and properties of the same image across BMP, JPEG, TIFF and GIF formats.",
    measuring:
      "Understanding lossy vs lossless vs uncompressed trade-offs, colour limits (GIF ≤ 256 colours), animation, and suitability by use case.",
  },
  "f1-2.2.3": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.3 Membandingkan kualiti dan saiz imej apabila kedalaman warna (colour depth) dan resolusi bagi imej dikurangkan.",
    standardPembelajaranEn:
      "2.2.3 Compare image quality and file size when colour depth and resolution change.",
    measuring:
      "Quantitative calculation of uncompressed pixel data (width × height × bytes/pixel) and quadratic scaling when dimensions double.",
  },
  "f1-2.2.4": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.4 Menghubung kait saiz audio dengan kadar kedalaman bit (bit depth) bagi audio.",
    standardPembelajaranEn:
      "2.2.4 Relate audio file size to audio bit rate (Sample rate × Bit depth × Channels) and duration.",
    measuring:
      "Applying Kadar bit = Kadar sampel × Kedalaman bit × Saluran (mono=1, stereo=2) and dividing bits by 8 to obtain bytes.",
  },
  "f1-2.2.5": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.5 Membandingkan saiz fail dan kualiti untuk audio yang sama bagi format berlainan: WAVE (.wav), MP3 (.mp3) dan MIDI (.mid).",
    standardPembelajaranEn:
      "2.2.5 Compare file size and quality of audio across WAV, MP3, and MIDI formats.",
    measuring:
      "Distinguishing uncompressed waveforms (WAV), lossy compressed audio (MP3), and instrument note instructions (MIDI — cannot record vocals).",
  },
  "f1-2.2.6": {
    standardKandungan: "2.2 Ukuran Data",
    standardPembelajaranMs:
      "2.2.6 Menghasilkan penukaran saiz data dari bit ke bait, kilobait, megabait, gigabait dan terabait bagi fail audio dan imej.",
    standardPembelajaranEn:
      "2.2.6 Convert data sizes across bit, byte (bait), KB, MB, GB and TB for audio and image files.",
    measuring:
      "Accurate unit ordering and multi-step conversion using 1 bait = 8 bit and binary prefix factor 1,024 (not 1,000).",
  },
  "f1-2.2": {
    standardKandungan: "2.2 Ukuran Data (Mastery)",
    standardPembelajaranMs:
      "2.2.1 – 2.2.6 Penguasaan menyeluruh atribut media digital, perbandingan format fail, dan pengiraan saiz storan.",
    standardPembelajaranEn:
      "2.2.1 – 2.2.6 Integrated mastery of digital media attributes, file formats, and storage size calculations.",
    measuring:
      "End-to-end media calculations from pixel/sample parameters through bits → bytes → KB/MB/GB alongside format selection.",
  },

  "f1-3.1.1": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.1 Menulis pseudokod dan melukis carta alir pelbagai pilihan dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.1.1 Write pseudocode and draw flowcharts involving single, dual, and multi-way selection control structures.",
    measuring:
      "Sequencing JIKA…MAKA / LAIN JIKA / LAIN / TAMAT JIKA from narrowest to widest threshold, boundary accuracy (> vs >=), and standard flowchart symbols.",
  },
  "f1-3.1.2": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.2 Menulis pseudokod dan melukis carta alir yang melibatkan ulangan (UNTUK, SELAGI, ULANG–SEHINGGA).",
    standardPembelajaranEn:
      "3.1.2 Write pseudocode and draw flowcharts involving repetition structures (FOR, WHILE, REPEAT–UNTIL).",
    measuring:
      "Mental code tracing of counters and accumulators, and distinguishing pre-test SELAGI (0+ passes) from post-test ULANG–SEHINGGA (1+ passes, stops when True).",
  },
  "f1-3.1.3": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.3 Mengesan ralat daripada pseudokod dan carta alir dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.1.3 Detect errors in pseudocode and flowcharts using desk-checking (semakan meja) and step-by-step tracing.",
    measuring:
      "Pinpointing off-by-one loops, infinite loops, reset accumulators inside loops, shadowed branches, BODMAS bugs, and wrong flowchart shapes.",
  },
  "f1-3.1.4": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.4 Menghasilkan pseudokod dan carta alir yang melibatkan gabungan pelbagai pilihan dan ulangan.",
    standardPembelajaranEn:
      "3.1.4 Produce pseudocode and flowcharts combining multi-way selection and repetition.",
    measuring:
      "Constructing and tracing nested selection-inside-loop (counting/filtering/max) and selection-after-loop (average → pass/fail) algorithms.",
  },
  "f1-3.1": {
    standardKandungan: "3.1 Pembangunan Algoritma (Mastery)",
    standardPembelajaranMs:
      "3.1.1 – 3.1.4 Penguasaan menyeluruh pembinaan, penjejakan dan penyahpepijatan algoritma.",
    standardPembelajaranEn:
      "3.1.1 – 3.1.4 Integrated mastery of constructing, tracing, and debugging pseudocode and flowcharts.",
    measuring:
      "Deep algorithmic reasoning across flowchart symbols, nested loops, sequential vs chained JIKA blocks, boundary test design, and bug fixing.",
  },

  "f1-4.1.1": {
    standardKandungan: "4.1 Kod Arahan",
    standardPembelajaranMs:
      "4.1.1 Menggunakan pemboleh ubah dan operator matematik dalam atur cara yang dibangunkan.",
    standardPembelajaranEn:
      "4.1.1 Use variables (numeric, text, Boolean) and computer math operators (+, -, *, /) in programs.",
    measuring:
      "Distinguishing variable data types, `*`/`/` operators vs `×`/`÷`, variable reporter value vs literal string, and `set` vs `change by` in Scratch.",
  },
  "f1-4.1.2": {
    standardKandungan: "4.1 Kod Arahan",
    standardPembelajaranMs:
      "4.1.2 Menghasilkan atur cara yang melibatkan penggunaan pelbagai pilihan.",
    standardPembelajaranEn:
      "4.1.2 Produce programs involving single, dual, and nested multi-way selection (`if-then`, `if-then-else`).",
    measuring:
      "Tracing nested Scratch `if-else` blocks, handling `>=` boundaries in Scratch (`>` / `or =`), and seeing why separate `if` blocks fall through.",
  },
  "f1-4.1.3": {
    standardKandungan: "4.1 Kod Arahan",
    standardPembelajaranMs:
      "4.1.3 Menghasilkan atur cara yang melibatkan penggunaan ulangan.",
    standardPembelajaranEn:
      "4.1.3 Produce programs involving repetition (`repeat`, `repeat until`, `forever`).",
    measuring:
      "Ordering Scratch loop scripts, polygon exterior turn angles (360° ÷ n), `repeat until` termination logic, and statement order inside loops.",
  },
  "f1-4.1.4": {
    standardKandungan: "4.1 Kod Arahan",
    standardPembelajaranMs:
      "4.1.4 Membangunkan atur cara yang melibatkan penggunaan pelbagai pilihan, ulangan, pemboleh ubah dan operator matematik.",
    standardPembelajaranEn:
      "4.1.4 Apply the 5 phases of program development (analysis, design, coding, testing & debugging, documentation) to build complete programs.",
    measuring:
      "Sequencing the 5 SDLC phases, mapping IPO / pseudocode / flowchart / GUI deliverables to the right phase, and assembling full Scratch scripts.",
  },
  "f1-4.1.5": {
    standardKandungan: "4.1 Kod Arahan",
    standardPembelajaranMs:
      "4.1.5 Menguji atur cara dan membaiki ralat pada kod arahan yang dihasilkan.",
    standardPembelajaranEn:
      "4.1.5 Test programs and debug syntax, runtime, and logic errors in instruction code.",
    measuring:
      "Classifying ralat sintaks vs ralat masa larian (e.g. ÷ 0) vs ralat logik, designing boundary test cases, and locating faulty Scratch blocks.",
  },
  "f1-4.1": {
    standardKandungan: "4.1 Kod Arahan (Mastery)",
    standardPembelajaranMs:
      "4.1.1 – 4.1.5 Penguasaan menyeluruh pembangunan dan penyahpepijatan atur cara Scratch.",
    standardPembelajaranEn:
      "4.1.1 – 4.1.5 Integrated mastery of Scratch programming constructs, development phases, and debugging.",
    measuring:
      "Transfer across variables, operators, selection, loops, SDLC deliverables, and error classification.",
  },

  "f1-4.2.1": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.1 Melakar papan cerita untuk membina laman sesawang yang menggunakan kod arahan HTML.",
    standardPembelajaranEn:
      "4.2.1 Sketch a storyboard (papan cerita) to plan a website built with HTML.",
    measuring:
      "Understanding storyboards as pre-coding visual & navigation blueprints, homepage hierarchy, dead-end link detection, and `.html` file basics.",
  },
  "f1-4.2.2": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.2 Menggunakan tag dalam atur cara HTML: <html>, <head>, <title>, <body> dan <p>.",
    standardPembelajaranEn:
      "4.2.2 Use foundational container tags in HTML: <html>, <head>, <title>, <body> and <p>.",
    measuring:
      "Distinguishing browser-tab `<title>` inside `<head>` from visible page content inside `<body>`, proper nesting order, and closing `/` slashes.",
  },
  "f1-4.2.3": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.3 Menggunakan paragraph headings (<h1> hingga <h6>) dalam atur cara HTML yang dibina.",
    standardPembelajaranEn:
      "4.2.3 Use paragraph headings (<h1> through <h6>) to structure HTML pages.",
    measuring:
      "Knowing `<h1>` is largest down to `<h6>` smallest (no `<h7>`), structural hierarchy, and visual effect of unclosed heading tags.",
  },
  "f1-4.2.4": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.4 Menggunakan atur cara HTML untuk menghasilkan Banner, Frame dan Menu.",
    standardPembelajaranEn:
      "4.2.4 Write HTML code to produce Banners, Frames (`<frameset rows/cols>`), and Navigation Menus (`<nav><ul><li>`).",
    measuring:
      "Distinguishing horizontal `rows` vs vertical `cols` in `<frameset>`, `<nav><ul><li>` menu nesting, and static/drop-down/multilevel/floating menus.",
  },
  "f1-4.2.5": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.5 Membina pautan teks dan imej dalam atur cara HTML.",
    standardPembelajaranEn:
      "4.2.5 Build text hyperlinks and clickable image hyperlinks (`<a href=...><img src=...></a>`) in HTML.",
    measuring:
      "Distinguishing `href` (destination) from visible anchor content, wrapping `<img>` inside `<a>`, `target` frame navigation, and protocol prefixes.",
  },
  "f1-4.2.6": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.6 Menulis atur cara untuk memasukkan imej dalam atur cara HTML.",
    standardPembelajaranEn:
      "4.2.6 Write HTML code to insert images (`<img src=... alt=... width=... height=...>`) into web pages.",
    measuring:
      "Accurate `<img src>` syntax (avoiding `scr`/`href`), `alt` fallback purpose, void-tag behaviour, relative folder paths vs URLs, and aspect ratio.",
  },
  "f1-4.2.7": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.7 Menghasilkan pull-down menu melalui atur cara HTML.",
    standardPembelajaranEn:
      "4.2.7 Create pull-down selection menus using `<select>` and `<option>` tags in HTML.",
    measuring:
      "Strict parent-child nesting (`<select>` wrapping `<option value=...>`), default/selected display behaviour, and form integration.",
  },
  "f1-4.2.8": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.8 Menghasilkan ruang komen melalui atur cara HTML.",
    standardPembelajaranEn:
      "4.2.8 Create a visitor comment/feedback space (`<form>`, `<textarea>`, `<input type='submit'>`) in HTML.",
    measuring:
      "Building interactive `<form><textarea rows cols></textarea><input type='submit'></form>` and distinguishing visible `Ruang komen` from hidden `<!-- -->` notes.",
  },
  "f1-4.2.9": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.9 Mengesan sebarang ralat yang berlaku dalam atur cara HTML yang dibina.",
    standardPembelajaranEn:
      "4.2.9 Detect and fix syntax, attribute, nesting, and comment (`<!-- ... -->`) errors in HTML code.",
    measuring:
      "Spotting `scr` typos, missing `/` on closing tags, unclosed `<!--` comments swallowing markup, misplaced tags in `<head>`, and iterative browser debugging.",
  },
  "f1-4.2.10": {
    standardKandungan: "4.2 Kod Arahan HTML",
    standardPembelajaranMs:
      "4.2.10 Membina laman sesawang yang interaktif.",
    standardPembelajaranEn:
      "4.2.10 Build an interactive website integrating navigation, media, forms, domain/IP concepts, and homepage structure.",
    measuring:
      "Distinguishing interactive controls from static markup, relating domain names, IP addresses, and homepages, and organising a complete multi-page site.",
  },
  "f1-4.2": {
    standardKandungan: "4.2 Kod Arahan HTML (Mastery)",
    standardPembelajaranMs:
      "4.2.1 – 4.2.10 Penguasaan menyeluruh reka bentuk papan cerita, penulisan kod HTML interaktif, dan pengesanan ralat.",
    standardPembelajaranEn:
      "4.2.1 – 4.2.10 Integrated mastery of storyboarding, interactive HTML authoring, and HTML debugging.",
    measuring:
      "Synthesising tags, attributes, frames, links, images, pull-down menus, comment forms, and error diagnosis without isolated subtopic hints.",
  },
};

export const FORM2_STANDARDS: Record<string, LearningStandard> = {
  // Bab 1.1 Sistem Nombor Perlapanan
  "f2-1.1.1": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.1 Membezakan nombor perlapanan dan nombor perpuluhan.",
    standardPembelajaranEn:
      "1.1.1 Distinguish octal numbers (base-8) and decimal numbers (base-10).",
    measuring:
      "Ability to recognise valid octal digits (0–7 only, rejecting 8 and 9), base subscripts (8 vs 10), and powers-of-eight place values (8⁰ = 1, 8¹ = 8, 8² = 64, 8³ = 512).",
  },
  "f2-1.1.2-i": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.2 Menukar nombor (i) perpuluhan kepada nombor perlapanan.",
    standardPembelajaranEn:
      "1.1.2(i) Convert decimal numbers (base-10) into octal numbers (base-8).",
    measuring:
      "Procedural fluency executing repeated division by 8 (kaedah bahagi dengan 8 dan gunakan bakinya) until quotient 0 and reading remainders bottom-to-top.",
  },
  "f2-1.1.2-ii": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.2 Menukar nombor (ii) perlapanan kepada nombor perpuluhan.",
    standardPembelajaranEn:
      "1.1.2(ii) Convert octal numbers (base-8) into decimal numbers (base-10).",
    measuring:
      "Accurate multiplication of each octal digit by its right-to-left place weight (1, 8, 64, 512) and summing without confusing 8² = 64 with 8 × 2 = 16.",
  },
  "f2-1.1.2-iii": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.2 Menukar nombor (iii) perlapanan kepada nombor perduaan.",
    standardPembelajaranEn:
      "1.1.2(iii) Convert octal numbers (base-8) into binary numbers (base-2).",
    measuring:
      "Mapping every octal digit directly to its 3-bit binary triplet (4-2-1 weights, e.g. 2 → 010₂ preserving leading zeros on middle/right triplets).",
  },
  "f2-1.1.2-iv": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.2 Menukar nombor (iv) perduaan kepada nombor perlapanan.",
    standardPembelajaranEn:
      "1.1.2(iv) Convert binary numbers (base-2) into octal numbers (base-8).",
    measuring:
      "Grouping bits in 3s from right to left (kaedah pengumpulan tiga digit perduaan), padding left with zeros if needed, and summing 4-2-1 per group.",
  },
  "f2-1.1.3": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.3 Menukar pengekodan ASCII kepada nombor perlapanan berdasarkan aksara yang diberi.",
    standardPembelajaranEn:
      "1.1.3 Convert ASCII character codes into octal numbers based on given characters.",
    measuring:
      "Translating characters ('0'–'9', 'A'–'Z', 'a'–'z') via decimal/8-bit ASCII codes into 3-digit octal (e.g. 'A' = 65₁₀ = 101₈, 'a' = 97₁₀ = 141₈).",
  },
  "f2-1.1.4": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan",
    standardPembelajaranMs:
      "1.1.4 Menghubungkaitkan nombor perlapanan dengan pengekodan ASCII yang digunakan dalam bahasa mesin.",
    standardPembelajaranEn:
      "1.1.4 Relate octal numbers with ASCII encoding used in machine language.",
    measuring:
      "Decoding sequences of octal ASCII codes into words and linking compact 3-bit octal representation to 8-bit machine-language bytes.",
  },
  "f2-1.1": {
    standardKandungan: "1.1 Sistem Nombor Perlapanan (Mastery)",
    standardPembelajaranMs:
      "1.1.1 – 1.1.4 Penguasaan menyeluruh sistem nombor perlapanan, penukaran antara asas 2/8/10 dan pengekodan ASCII.",
    standardPembelajaranEn:
      "1.1.1 – 1.1.4 Integrated mastery of octal number representation, base-2/8/10 conversions, and ASCII encoding.",
    measuring:
      "Interleaved accuracy switching between octal validity checks, division-by-8, 3-bit binary grouping, and ASCII character translation.",
  },

  // Bab 1.2 Sistem Nombor Perenambelasan
  "f2-1.2.1": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.1 Membezakan nombor perenambelasan dan nombor perpuluhan.",
    standardPembelajaranEn:
      "1.2.1 Distinguish hexadecimal numbers (base-16) and decimal numbers (base-10).",
    measuring:
      "Understanding the 16 hexadecimal symbols (0–9 and A=10 through F=15, rejecting G+), powers-of-16 place values (1, 16, 256, 4096), and RGB colour usage.",
  },
  "f2-1.2.2-i": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.2 Menukar nombor (i) perpuluhan kepada nombor perenambelasan.",
    standardPembelajaranEn:
      "1.2.2(i) Convert decimal numbers (base-10) into hexadecimal numbers (base-16).",
    measuring:
      "Accurate repeated division by 16, converting remainders 10–15 into single hex letters A–F (rather than writing two decimal digits), read bottom-to-top.",
  },
  "f2-1.2.2-ii": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.2 Menukar nombor (ii) perenambelasan kepada nombor perpuluhan.",
    standardPembelajaranEn:
      "1.2.2(ii) Convert hexadecimal numbers (base-16) into decimal numbers (base-10).",
    measuring:
      "Translating hex letters A–F to 10–15 and multiplying by powers of 16 (16⁰ = 1, 16¹ = 16, 16² = 256) from right to left.",
  },
  "f2-1.2.2-iii": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.2 Menukar nombor (iii) perenambelasan kepada nombor perduaan.",
    standardPembelajaranEn:
      "1.2.2(iii) Convert hexadecimal numbers (base-16) into binary numbers (base-2).",
    measuring:
      "Expanding every hex digit into an exact 4-bit binary nibble (8-4-2-1 weights) without dropping leading zeros on non-leading nibbles.",
  },
  "f2-1.2.2-iv": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.2 Menukar nombor (iv) perduaan kepada nombor perenambelasan.",
    standardPembelajaranEn:
      "1.2.2(iv) Convert binary numbers (base-2) into hexadecimal numbers (base-16).",
    measuring:
      "Grouping binary digits in nibbles of 4 from right to left (8-4-2-1 weights) and mapping sums 10–15 to A–F.",
  },
  "f2-1.2.3": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.3 Menukar pengekodan ASCII kepada nombor perenambelasan berdasarkan aksara yang diberi.",
    standardPembelajaranEn:
      "1.2.3 Convert ASCII character codes into hexadecimal numbers based on given characters.",
    measuring:
      "Converting ASCII characters into 2-digit hexadecimal codes (e.g. '0' = 30₁₆, 'A' = 41₁₆, 'a' = 61₁₆) via base-10 division or 8-bit nibble splitting.",
  },
  "f2-1.2.4": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan",
    standardPembelajaranMs:
      "1.2.4 Menghubungkaitkan nombor perenambelasan dengan pengekodan ASCII yang digunakan dalam bahasa mesin.",
    standardPembelajaranEn:
      "1.2.4 Relate hexadecimal numbers with ASCII encoding used in machine language.",
    measuring:
      "Decoding hex ASCII byte streams into text and understanding why 2 hex digits cleanly represent one 8-bit machine byte and memory addresses.",
  },
  "f2-1.2": {
    standardKandungan: "1.2 Sistem Nombor Perenambelasan (Mastery)",
    standardPembelajaranMs:
      "1.2.1 – 1.2.4 Penguasaan menyeluruh sistem nombor perenambelasan, penukaran antara asas 2/8/10/16 dan pengekodan ASCII.",
    standardPembelajaranEn:
      "1.2.1 – 1.2.4 Integrated mastery of hexadecimal numbers, base-2/8/10/16 conversions, and machine-language ASCII representation.",
    measuring:
      "Fluent cross-base conversion (including octal ↔ binary ↔ hex bridges), RGB/memory applications, and hex ASCII decoding.",
  },

  // Bab 2.1 Pembangunan Algoritma
  "f2-2.1.1-i": {
    standardKandungan: "2.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "2.1.1 Menulis pseudokod dan melukis carta alir menggunakan (i) struktur kawalan pilihan bersarang dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "2.1.1(i) Write pseudocode and draw flowcharts using nested selection control structures in problem solving.",
    measuring:
      "Constructing and tracing inner vs outer decision diamonds and nested JIKA…JIKA TIDAK blocks without testing inner conditions when outer conditions fail.",
  },
  "f2-2.1.1-ii": {
    standardKandungan: "2.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "2.1.1 Menulis pseudokod dan melukis carta alir menggunakan (ii) struktur kawalan ulangan (for, while) dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "2.1.1(ii) Write pseudocode and draw flowcharts using repetition control structures (for, while) in problem solving.",
    measuring:
      "Distinguishing counter-controlled UNTUK (for) loops from condition-controlled SELAGI (while) pre-test loops and tracing exact iteration counts.",
  },
  "f2-2.1.2": {
    standardKandungan: "2.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "2.1.2 Mengesan dan membaiki ralat daripada pseudokod dan carta alir dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "2.1.2 Detect and fix syntax, runtime, and logic errors in pseudocode and flowcharts.",
    measuring:
      "Using semakan meja and langkah demi langkah to spot infinite loops, off-by-one conditions, misplaced print/update steps, and wrong flowchart symbols.",
  },
  "f2-2.1.3": {
    standardKandungan: "2.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "2.1.3 Menyelesaikan masalah menggunakan pseudokod dan carta alir dengan menggabungkan pelbagai struktur kawalan.",
    standardPembelajaranEn:
      "2.1.3 Solve problems using pseudocode and flowcharts by combining multiple control structures.",
    measuring:
      "Designing complete algorithms that combine sequence, nested selection, and for/while loops for real-world scenarios.",
  },
  "f2-2.1": {
    standardKandungan: "2.1 Pembangunan Algoritma (Mastery)",
    standardPembelajaranMs:
      "2.1.1 – 2.1.3 Penguasaan menyeluruh pembangunan, penjejakan dan pembaikan ralat pseudokod serta carta alir.",
    standardPembelajaranEn:
      "2.1.1 – 2.1.3 Integrated mastery of nested selection, for/while loops, error fixing, and combined control-structure algorithms.",
    measuring:
      "End-to-end algorithmic reasoning across nested flowcharts, counter/sentinel loops, desk-check tracing, and bug repair.",
  },

  // Bab 3.1 Persekitaran Kod Arahan
  "f2-3.1.1": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.1 Menggunakan jenis data (integer, boolean, double, char dan string) dalam segmen kod.",
    standardPembelajaranEn:
      "3.1.1 Use data types (integer/int, boolean/bool, double/float, char, and string/str) in Python code segments.",
    measuring:
      "Classifying values and Python type-casting functions (int, float, str, join), case-sensitive True/False, and counting spaces inside strings.",
  },
  "f2-3.1.2": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.2 Membezakan antara pemboleh ubah dan pemalar dalam segmen kod.",
    standardPembelajaranEn:
      "3.1.2 Distinguish between variables (pemboleh ubah) and constants (pemalar) and apply valid identifier rules in code segments.",
    measuring:
      "Applying Python identifier naming rules (no leading digit, no spaces, underscore allowed) and distinguishing mutable variables from fixed constants like pi = 3.142.",
  },
  "f2-3.1.3-i": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.3 Menghasilkan segmen kod menggunakan: (i) fungsi input dan output.",
    standardPembelajaranEn:
      "3.1.3(i) Produce code segments using input() and print() functions in Human-Computer Interaction (IMK).",
    measuring:
      "Wrapping input() inside int()/float() in the right order, separating print() arguments with commas, and printing variables without quotation marks.",
  },
  "f2-3.1.3-ii": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.3 Menghasilkan segmen kod menggunakan: (ii) operator perbandingan.",
    standardPembelajaranEn:
      "3.1.3(ii) Produce and evaluate code segments using relational/comparison operators (==, !=, >, <, >=, <=).",
    measuring:
      "Evaluating relational expressions to Boolean True/False, handling boundary equality (>= vs >), and never confusing == with assignment =.",
  },
  "f2-3.1.3-iii": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.3 Menghasilkan segmen kod menggunakan: (iii) operator logik.",
    standardPembelajaranEn:
      "3.1.3(iii) Produce and evaluate code segments using logical operators (and, or, not).",
    measuring:
      "Evaluating compound Boolean expressions across truth tables for and (DAN), or (ATAU), and not (TIDAK).",
  },
  "f2-3.1.4": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.4 Mengesan dan membaiki ralat pada segmen kod yang dihasilkan dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.1.4 Detect and fix syntax errors, runtime errors, and logic errors in Python code segments.",
    measuring:
      "Pinpointing missing commas/quotes/keywords (ralat sintaks), division by zero / str+int TypeError / NameError (ralat masa larian), and operator-precedence formula flaws (ralat logik).",
  },
  "f2-3.1.5": {
    standardKandungan: "3.1 Persekitaran Kod Arahan",
    standardPembelajaranMs:
      "3.1.5 Menyelesaikan masalah yang melibatkan gabungan jenis data, pemboleh ubah, pemalar dan operator dalam segmen kod.",
    standardPembelajaranEn:
      "3.1.5 Solve problems combining data types, variables, constants, and arithmetic/extended operators (%, **, //, round).",
    measuring:
      "Accurate computation with modulus (%), exponent (**), floor division (//), and round(val, n) in multi-type Python expressions.",
  },
  "f2-3.1": {
    standardKandungan: "3.1 Persekitaran Kod Arahan (Mastery)",
    standardPembelajaranMs:
      "3.1.1 – 3.1.5 Penguasaan menyeluruh jenis data, pemboleh ubah, pemalar, input/output, operator dan penyahpepijatan segmen kod Python.",
    standardPembelajaranEn:
      "3.1.1 – 3.1.5 Integrated mastery of Python data types, identifiers, I/O, relational/logical/math operators, and segment debugging.",
    measuring:
      "Fluency combining type conversion, Boolean logic, `%`/`**`/`//` arithmetic, and error diagnosis across unseen Python snippets.",
  },

  // Bab 3.2 Struktur Kod Arahan
  "f2-3.2.1-i": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.1 Menghasilkan atur cara yang melibatkan: (i) struktur kawalan jujukan dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.2.1(i) Produce Python programs involving sequential control structures in problem solving.",
    measuring:
      "Ordering top-to-bottom linear Python statements (constants/inputs → formula processing → formatted output) and tracing sequential reassignments.",
  },
  "f2-3.2.1-ii": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.1 Menghasilkan atur cara yang melibatkan: (ii) struktur kawalan pilihan dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.2.1(ii) Produce Python programs involving single (if), dual (if-else), and multi-way (if-elif-else) selection.",
    measuring:
      "Using Python `if` / `elif` / `else:` syntax with colons and consistent indentation, and tracing first-match branch execution.",
  },
  "f2-3.2.1-iii": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.1 Menghasilkan atur cara yang melibatkan: (iii) struktur kawalan pilihan bersarang dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.2.1(iii) Produce Python programs involving nested selection control structures in problem solving.",
    measuring:
      "Structuring two-level indented `if-else` blocks inside outer `if`/`else` branches and tracing multi-condition decision paths.",
  },
  "f2-3.2.1-iv": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.1 Menghasilkan atur cara yang melibatkan: (iv) struktur kawalan ulangan dalam penyelesaian masalah.",
    standardPembelajaranEn:
      "3.2.1(iv) Produce Python programs involving repetition control structures (`for`, `range()`, and `while`).",
    measuring:
      "Tracing `range(stop)`, `range(start, stop)`, and `range(start, stop, step)` exclusive upper bounds alongside pre-test `while` loop counters.",
  },
  "f2-3.2.2": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.2 Menguji atur cara dan membaiki ralat pada kod arahan yang dihasilkan.",
    standardPembelajaranEn:
      "3.2.2 Test programs and debug syntax, runtime, and logic errors in Python control-structure programs.",
    measuring:
      "Catching `input(float(...))` ValueErrors, missing colons/parens, misaligned `else:` indentation, unindented `while` counters, and shadowed range thresholds.",
  },
  "f2-3.2.3": {
    standardKandungan: "3.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "3.2.3 Menghasilkan atur cara yang melibatkan gabungan pelbagai struktur kawalan.",
    standardPembelajaranEn:
      "3.2.3 Produce dynamic, interactive Python programs combining sequence, selection, nested selection, and loops.",
    measuring:
      "Building and tracing multi-control-structure programs such as number-guessing games (`while` + `if-elif` + `for`), filtered accumulators, and quiz scorers.",
  },
  "f2-3.2": {
    standardKandungan: "3.2 Struktur Kod Arahan (Mastery)",
    standardPembelajaranMs:
      "3.2.1 – 3.2.3 Penguasaan menyeluruh struktur kod arahan Python, pengujian atur cara dan gabungan pelbagai struktur kawalan.",
    standardPembelajaranEn:
      "3.2.1 – 3.2.3 Integrated mastery of Python control structures, program testing/debugging, and combined interactive programs.",
    measuring:
      "Synthesising sequential calculation, `if-elif-else`, nested `if`, `for`/`range()`/`while` loops, and full-program debugging.",
  },
};

/**
 * Authoritative KSSM Tingkatan 3 Asas Sains Komputer Standard Pembelajaran mapping
 * for every checkpoint and boss station.
 */
export const FORM3_STANDARDS: Record<string, LearningStandard> = {
  // Bab 1.1 Pembangunan Atur Cara
  "f3-1.1.1-i": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.1 Menggunakan konsep pemikiran komputasional dalam fasa pembangunan atur cara bagi membangunkan atur cara aritmetik: (i) Analisis masalah.",
    standardPembelajaranEn:
      "1.1.1(i) Apply computational thinking (decomposition) in the problem analysis phase to identify sub-problems, target users, and Input-Process-Output.",
    measuring:
      "Breaking a problem into smaller parts via teknik leraian and separating exact Input, Proses, and Output specifications.",
  },
  "f3-1.1.1-ii": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.1 Menggunakan konsep pemikiran komputasional dalam fasa pembangunan atur cara bagi membangunkan atur cara aritmetik: (ii) Reka bentuk atur cara.",
    standardPembelajaranEn:
      "1.1.1(ii) Apply pattern recognition, abstraction, and generalisation in the program design phase (pseudocode, flowcharts, and GUI layout).",
    measuring:
      "Constructing pseudocode, flowcharts, and user interface designs using pengecaman corak, peniskalaan, and pengitlakan.",
  },
  "f3-1.1.1-iii": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.1 Menggunakan konsep pemikiran komputasional dalam fasa pembangunan atur cara bagi membangunkan atur cara aritmetik: (iii) Pengekodan.",
    standardPembelajaranEn:
      "1.1.1(iii) Apply computational thinking in the coding phase by translating algorithms into working Python arithmetic code.",
    measuring:
      "Translating pseudocode/flowchart variables, arithmetic formulas (including parentheses for BODMAS), and I/O into valid Python 3.6.5 statements.",
  },
  "f3-1.1.1-iv": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.1 Menggunakan konsep pemikiran komputasional dalam fasa pembangunan atur cara bagi membangunkan atur cara aritmetik: (iv) Pengujian dan penyahpepijatan.",
    standardPembelajaranEn:
      "1.1.1(iv) Test and debug syntax errors, runtime errors, and logic errors during the testing and debugging phase.",
    measuring:
      "Distinguishing and fixing ralat sintaks, ralat masa larian (TypeError, ZeroDivisionError, NameError), and ralat logik using test cases and error messages.",
  },
  "f3-1.1.1-v": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.1 Menggunakan konsep pemikiran komputasional dalam fasa pembangunan atur cara bagi membangunkan atur cara aritmetik: (v) Dokumentasi.",
    standardPembelajaranEn:
      "1.1.1(v) Produce internal documentation (code comments) and external documentation (dokumen pustaka and panduan pengguna).",
    measuring:
      "Matching internal vs external documentation purposes, target audiences, and writing Python `#` and `\"\"\"...\"\"\"` comments.",
  },
  "f3-1.1.2": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.2 Membuat pelaporan penggunaan teknik pemikiran komputasional bagi setiap fasa pembangunan atur cara.",
    standardPembelajaranEn:
      "1.1.2 Report the application of computational thinking techniques across each of the five program development phases.",
    measuring:
      "Mapping leraian, pengecaman corak, peniskalaan, and pengitlakan accurately to concrete deliverables in Phases 1–5.",
  },
  "f3-1.1.3": {
    standardKandungan: "1.1 Pembangunan Atur Cara",
    standardPembelajaranMs:
      "1.1.3 Menghasilkan satu projek mini secara berkumpulan berdasarkan situasi dalam penyelesaian masalah berdasarkan fasa pembangunan atur cara.",
    standardPembelajaranEn:
      "1.1.3 Execute an end-to-end mini project systematically following all five program development phases and structured reporting.",
    measuring:
      "Sequencing end-to-end mini-project milestones from problem analysis through documentation and final computational thinking report.",
  },
  "f3-1.1": {
    standardKandungan: "1.1 Pembangunan Atur Cara (Mastery)",
    standardPembelajaranMs:
      "1.1.1 – 1.1.3 Penguasaan menyeluruh lima fasa pembangunan atur cara dan pelaporan teknik pemikiran komputasional.",
    standardPembelajaranEn:
      "1.1.1 – 1.1.3 Integrated mastery of the five program development phases, Python debugging, documentation, and CT reporting.",
    measuring:
      "Synthesising IPO analysis, design, Python coding, error diagnosis, internal/external documentation, and CT phase reporting.",
  },

  // Bab 2.1 Kriptografi dalam Keselamatan Data
  "f3-2.1.1": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.1 Menerangkan maksud dan kepentingan kriptografi dalam pengkomputeran.",
    standardPembelajaranEn:
      "2.1.1 Explain the meaning and importance of cryptography (kerahsiaan, integriti, pengesahan, tiada sangkalan) in data security.",
    measuring:
      "Identifying the Greek roots (kryptos + graphein) and matching real-world security scenarios to the four cryptographic services.",
  },
  "f3-2.1.2": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.2 Menunjuk cara langkah demi langkah proses sifer yang melibatkan: (i) penyulitan (encryption) (ii) nyahsulit (decryption).",
    standardPembelajaranEn:
      "2.1.2 Demonstrate step-by-step encryption (teks biasa → teks sifer) and decryption (teks sifer → teks biasa) in symmetric vs asymmetric ciphers.",
    measuring:
      "Sequencing plaintext, cipher algorithm, keys, and ciphertext across sifer kunci simetri (single shared key) and sifer kunci tidak simetri (kunci awam & kunci persendirian).",
  },
  "f3-2.1.3-i": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.3 Menghasil dan menterjemah mesej menggunakan kaedah sifer seperti berikut: (i) Reverse cipher.",
    standardPembelajaranEn:
      "2.1.3(i) Encrypt and decrypt messages using the three Reverse Cipher techniques (songsang seluruh mesej, setiap perkataan, atau abjad A↔Z).",
    measuring:
      "Executing character-order reversal per message, per word, and A↔Z alphabet reflection without mixing up word positions.",
  },
  "f3-2.1.3-ii": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.3 Menghasil dan menterjemah mesej menggunakan kaedah sifer seperti berikut: (ii) Substitution cipher (Caesar Cipher, Pigpen Cipher).",
    standardPembelajaranEn:
      "2.1.3(ii) Encrypt and decrypt messages using Substitution Ciphers: Caesar Cipher (key shift K) and geometric Pigpen Cipher.",
    measuring:
      "Shifting alphabet rows accurately for KSSM Caesar Cipher encryption/decryption and decoding geometric Pigpen grid/X symbols with and without dots.",
  },
  "f3-2.1.3-iii": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.3 Menghasil dan menterjemah mesej menggunakan kaedah sifer seperti berikut: (iii) Transposition cipher.",
    standardPembelajaranEn:
      "2.1.3(iii) Encrypt and decrypt messages using Columnar Transposition (keyword alphabetical order & filler characters) and Rail Fence Cipher (zig-zag rails).",
    measuring:
      "Building row-by-row matrices with alphabetical keyword column reading and filler characters, plus multi-rail zig-zag encryption/decryption.",
  },
  "f3-2.1.4": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.4 Membanding beza kaedah sifer yang telah dipelajari.",
    standardPembelajaranEn:
      "2.1.4 Compare and contrast Reverse, Substitution (Caesar, Pigpen), and Transposition (Columnar, Rail Fence) cipher mechanisms and weaknesses.",
    measuring:
      "Distinguishing character-replacement ciphers from position-rearrangement ciphers and evaluating key space (e.g. 25 shifts in Caesar).",
  },
  "f3-2.1.5": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.5 Memilih kaedah sifer terbaik yang telah dipelajari berdasarkan situasi yang telah diberikan dan menyatakan sebab pilihannya.",
    standardPembelajaranEn:
      "2.1.5 Select and justify the most appropriate cipher method based on security urgency, recipient needs, and operational constraints.",
    measuring:
      "Matching low/moderate/higher classical security needs (e.g. kids' treasure hunt vs confidential club password) to justified cipher choices.",
  },
  "f3-2.1.6": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data",
    standardPembelajaranMs:
      "2.1.6 Menghasilkan kaedah sifer bagi menyelesaikan masalah dalam kehidupan seharian.",
    standardPembelajaranEn:
      "2.1.6 Design and apply custom or hybrid multi-step cipher methods to solve everyday data privacy problems.",
    measuring:
      "Executing custom symbol/grid/hybrid substitution-plus-transposition ciphers and reversing steps in exact inverse order to decrypt.",
  },
  "f3-2.1": {
    standardKandungan: "2.1 Kriptografi dalam Keselamatan Data (Mastery)",
    standardPembelajaranMs:
      "2.1.1 – 2.1.6 Penguasaan menyeluruh konsep kriptografi, proses penyulitan/nyahsulit serta kaedah Reverse, Substitution dan Transposition Cipher.",
    standardPembelajaranEn:
      "2.1.1 – 2.1.6 Integrated mastery of cryptographic principles, symmetric/asymmetric flows, and classical/custom cipher operations.",
    measuring:
      "End-to-end encryption, decryption, comparison, and security justification across Reverse, Caesar, Pigpen, Columnar, Rail Fence, and custom ciphers.",
  },

  // Bab 3.1 Pembangunan Algoritma
  "f3-3.1.1": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.1 Mengenal pasti ciri-ciri search (linear, binary) dan sort (bubble, bucket).",
    standardPembelajaranEn:
      "3.1.1 Identify the characteristics and preconditions of Linear Search, Binary Search, Bubble Sort, and Bucket Sort.",
    measuring:
      "Distinguishing sorted vs unsorted list requirements, sequential vs divide-and-conquer search, and adjacent-swap vs range-bucket sorting.",
  },
  "f3-3.1.2-i": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.2 Menulis pseudokod dan melukis carta alir yang menunjukkan: (i) linear search.",
    standardPembelajaranEn:
      "3.1.2(i) Write pseudocode and draw flowcharts demonstrating Linear Search across an unsorted list.",
    measuring:
      "Constructing and tracing index-0-to-n-1 sequential comparison loops with early exit upon match and 'tiada dalam senarai' handling.",
  },
  "f3-3.1.2-ii": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.2 Menulis pseudokod dan melukis carta alir yang menunjukkan: (ii) binary search.",
    standardPembelajaranEn:
      "3.1.2(ii) Write pseudocode and draw flowcharts demonstrating Binary Search on a sorted list.",
    measuring:
      "Tracing `i_tengah = (i_awal + i_akhir) // 2` midpoint calculations and updating `i_awal = i_tengah + 1` or `i_akhir = i_tengah - 1`.",
  },
  "f3-3.1.3-i": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.3 Menulis pseudokod dan melukis carta alir yang menunjukkan: (i) bubble sort.",
    standardPembelajaranEn:
      "3.1.3(i) Write pseudocode and draw flowcharts demonstrating ascending and descending Bubble Sort.",
    measuring:
      "Ordering nested pass/comparison loops, 3-step `temp` variable swaps, and distinguishing `>` (menaik) from `<` (menurun) adjacent comparisons.",
  },
  "f3-3.1.3-ii": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.3 Menulis pseudokod dan melukis carta alir yang menunjukkan: (ii) bucket sort.",
    standardPembelajaranEn:
      "3.1.3(ii) Write pseudocode and draw flowcharts demonstrating Bucket Sort.",
    measuring:
      "Sequencing bucket creation, range-based distribution, intra-bucket sorting, and ordered concatenation.",
  },
  "f3-3.1.4-i": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.4 Mengesan dan membaiki ralat dalam pseudokod dan melukis carta alir bagi penyelesaian masalah yang melibatkan: (i) search.",
    standardPembelajaranEn:
      "3.1.4(i) Detect and fix logic and boundary errors in Linear Search and Binary Search pseudocode and flowcharts.",
    measuring:
      "Debugging unincremented counters, Binary Search on unsorted data, missing `+ 1`/`- 1` bound updates, and reversed `<`/`>` midpoint branches.",
  },
  "f3-3.1.4-ii": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.4 Mengesan dan membaiki ralat dalam pseudokod dan melukis carta alir bagi penyelesaian masalah yang melibatkan: (ii) sort.",
    standardPembelajaranEn:
      "3.1.4(ii) Detect and fix errors in Bubble Sort and Bucket Sort pseudocode and flowcharts.",
    measuring:
      "Catching destructive swaps without `temp`, wrong comparison operators for ascending/descending order, out-of-bounds `j + 1`, and unsorted buckets.",
  },
  "f3-3.1.5": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.5 Membandingkan algoritma search dan sort melalui pengecaman corak.",
    standardPembelajaranEn:
      "3.1.5 Compare search and sort algorithms using pattern recognition (efficiency, list size, ordering prerequisites).",
    measuring:
      "Recognising structural similarities and selecting optimal search/sort strategies for small vs large and unsorted vs sorted datasets.",
  },
  "f3-3.1.6": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.6 Menghasilkan strategi penyelesaian masalah yang melibatkan gabungan kedua-dua search dan sort.",
    standardPembelajaranEn:
      "3.1.6 Develop problem-solving algorithms combining both Sort and Search (e.g. Bubble/Bucket Sort followed by Binary Search).",
    measuring:
      "Ordering end-to-end Sort-then-Binary-Search pipelines so unsorted data is sorted before midpoint search begins.",
  },
  "f3-3.1.7": {
    standardKandungan: "3.1 Pembangunan Algoritma",
    standardPembelajaranMs:
      "3.1.7 Menghasilkan strategi penyelesaian masalah yang melibatkan gabungan search atau sort.",
    standardPembelajaranEn:
      "3.1.7 Develop problem-solving strategies applying either a targeted Search or Sort algorithm to everyday tasks.",
    measuring:
      "Designing complete algorithms for leaderboards, median/top-k ranking, or directory lookup by choosing and applying the right search or sort.",
  },
  "f3-3.1": {
    standardKandungan: "3.1 Pembangunan Algoritma (Mastery)",
    standardPembelajaranMs:
      "3.1.1 – 3.1.7 Penguasaan menyeluruh pembangunan, penjejakan, pembaikan ralat dan gabungan algoritma Linear/Binary Search serta Bubble/Bucket Sort.",
    standardPembelajaranEn:
      "3.1.1 – 3.1.7 Integrated mastery of Linear Search, Binary Search, Bubble Sort, Bucket Sort, algorithm debugging, and combined strategies.",
    measuring:
      "Tracing passes and midpoints, repairing search/sort pseudocode bugs, and combining sort + binary search fluently.",
  },

  // Bab 4.1 Pangkalan Data
  "f3-4.1.1": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.1 Menerangkan maksud dan penggunaan: (i) Pangkalan Data (ii) Structured Query Language (SQL).",
    standardPembelajaranEn:
      "4.1.1 Explain the meaning, evolution, advantages, and use of Databases and Structured Query Language (SQL).",
    measuring:
      "Distinguishing manual/flat file limitations from relational DBMS advantages (data integrity, minimal redundancy) and the role of SQL.",
  },
  "f3-4.1.2": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.2 Menyenaraikan entiti dan atribut berdasarkan situasi dalam suatu masalah.",
    standardPembelajaranEn:
      "4.1.2 Identify entities (tables/rectangles) and attributes (columns/ovals) from real-world problem scenarios and ERD notation.",
    measuring:
      "Separating object/noun entities (`MURID`, `BUKU`) from descriptive field attributes (`ID_Murid`, `Judul`) and Chen ERD symbols.",
  },
  "f3-4.1.3": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.3 Mengenal pasti dan menerangkan kekunci primer dan kekunci asing.",
    standardPembelajaranEn:
      "4.1.3 Identify and explain Primary Keys (kekunci primer) and Foreign Keys (kekunci asing) in relational tables.",
    measuring:
      "Enforcing uniqueness and non-null constraints on Primary Keys and linking tables via Foreign Keys that reference another table's Primary Key.",
  },
  "f3-4.1.4": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.4 Mengenal pasti dan menjelaskan kekardinalan (cardinality) antara entiti dalam hubungan: (i) one to one (1:1) (ii) one to many (1:M).",
    standardPembelajaranEn:
      "4.1.4 Identify and explain `1:1` (one-to-one) and `1:M` (one-to-many) cardinality relationships in ERDs.",
    measuring:
      "Classifying real-world entity pairs into `1:1` vs `1:M` relationships and placing Foreign Keys on the `M` (many) side.",
  },
  "f3-4.1.5": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.5 Membina pangkalan data yang terdiri daripada: (i) entiti (table) (ii) atribut (field) (iii) hubungan.",
    standardPembelajaranEn:
      "4.1.5 Build relational database tables, field data types (`AutoNumber`, `Short Text`, `Number`, `Date/Time`, `Currency`), and table relationships in a DBMS.",
    measuring:
      "Matching attributes to appropriate Access DBMS data types and establishing primary-to-foreign-key relationships.",
  },
  "f3-4.1.6": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.6 Menghasilkan borang (form) dan memasukkan data dalam jadual melalui borang bagi pangkalan data yang telah dibina.",
    standardPembelajaranEn:
      "4.1.6 Create user-friendly forms (`Form Wizard`) and enter/navigate table records via forms.",
    measuring:
      "Sequencing DBMS form creation steps and understanding how form record operations update underlying tables.",
  },
  "f3-4.1.7": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.7 Menggunakan arahan SQL yang melibatkan: (i) SELECT… (ii) SELECT…WHERE (iii) SELECT…ORDER BY.",
    standardPembelajaranEn:
      "4.1.7 Write and trace SQL queries using `SELECT *`, `SELECT medan FROM jadual`, `WHERE` filtering, and `ORDER BY ... ASC/DESC`.",
    measuring:
      "Writing accurate `SELECT ... FROM ... WHERE ... ORDER BY ... ASC|DESC;` queries with proper text quotes and wildcard `*`.",
  },
  "f3-4.1.8": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.8 Menggunakan arahan SQL yang melibatkan ungkapan Boolean: (i) Operator OR (ii) Operator AND.",
    standardPembelajaranEn:
      "4.1.8 Write and trace SQL `WHERE` queries combining Boolean operators `AND` and `OR`.",
    measuring:
      "Predicting exact returned row counts and values when filtering relational tables with `AND` (both true) vs `OR` (either true).",
  },
  "f3-4.1.9": {
    standardKandungan: "4.1 Pangkalan Data",
    standardPembelajaranMs:
      "4.1.9 Menjana laporan berdasarkan hasil pertanyaan (query).",
    standardPembelajaranEn:
      "4.1.9 Generate structured printable reports (`Report Wizard`) from tables and SQL queries.",
    measuring:
      "Ordering `Report Wizard` steps (source query/table → fields → grouping → sorting → layout → title) and distinguishing forms from reports.",
  },
  "f3-4.1": {
    standardKandungan: "4.1 Pangkalan Data (Mastery)",
    standardPembelajaranMs:
      "4.1.1 – 4.1.9 Penguasaan menyeluruh reka bentuk pangkalan data hubungan, ERD, borang, laporan serta pertanyaan SQL.",
    standardPembelajaranEn:
      "4.1.1 – 4.1.9 Integrated mastery of relational databases, PK/FK, 1:1 & 1:M ERD cardinality, DBMS objects, and SQL queries.",
    measuring:
      "Synthesising entity/attribute modelling, key constraints, DBMS forms/reports, and `SELECT`/`WHERE`/`AND`/`OR`/`ORDER BY` SQL queries.",
  },

  // Bab 4.2 Struktur Kod Arahan
  "f3-4.2.1": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.1 Menerangkan fungsi struktur berikut dalam atur cara: (i) function (ii) procedure.",
    standardPembelajaranEn:
      "4.2.1 Explain the role of `function` (returns value via `return`) and `procedure` (executes task without returning a value) in modular programs.",
    measuring:
      "Distinguishing value-returning functions from procedures (`None` implicit return in Python) and separating parameters from arguments.",
  },
  "f3-4.2.2": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.2 Memberi contoh penggunaan penyataan function: (i) dalaman (built-in) (ii) dihasilkan sendiri (user-defined).",
    standardPembelajaranEn:
      "4.2.2 Use and trace Python built-in functions (`sum`, `max`, `min`, `len`, `abs`, `round`, `type`, `random.randint`) and user-defined functions.",
    measuring:
      "Tracing Python standard library / built-in calls (including `import random` and `.index()`) alongside custom `def` functions.",
  },
  "f3-4.2.3": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.3 Menulis pernyataan function dan procedure.",
    standardPembelajaranEn:
      "4.2.3 Write Python `def` statements and calls for procedures and single- or multi-value returning functions.",
    measuring:
      "Authoring `def name(params):` headers, indented bodies, `return` statements (single and tuple/comma-separated), and subprogram calls.",
  },
  "f3-4.2.4": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.4 Menghasilkan atur cara yang melibatkan: (i) function (ii) procedure.",
    standardPembelajaranEn:
      "4.2.4 Produce modular Python programs (such as menu-driven calculators) coordinating multiple functions and procedures.",
    measuring:
      "Assembling multi-subprogram Python applications where input validation functions, multi-value unpacks, and output procedures work together.",
  },
  "f3-4.2.5": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.5 Menguji atur cara dan membaiki ralat pada atur cara yang dihasilkan.",
    standardPembelajaranEn:
      "4.2.5 Unit-test functions/procedures modularly and fix syntax, runtime, and logic errors.",
    measuring:
      "Pinpointing parameter mismatches (`NameError`), empty-list `ZeroDivisionError`, uncast `input()` string comparisons, quoted literal arguments, and missing `return`.",
  },
  "f3-4.2.6": {
    standardKandungan: "4.2 Struktur Kod Arahan",
    standardPembelajaranMs:
      "4.2.6 Menghasilkan atur cara yang melibatkan gabungan struktur kod arahan bagi menyelesaikan masalah dalam kehidupan seharian.",
    standardPembelajaranEn:
      "4.2.6 Combine sequence, selection, repetition, functions, and procedures to solve real-world problems (e.g. profit/loss percentage).",
    measuring:
      "Building and tracing complete modular Python solutions combining `def`, `float(input())`, `round()`, `abs()`, `if-elif-else`, and `for`/`while` loops.",
  },
  "f3-4.2": {
    standardKandungan: "4.2 Struktur Kod Arahan (Mastery)",
    standardPembelajaranMs:
      "4.2.1 – 4.2.6 Penguasaan menyeluruh penulisan, penjejakan, pengujian modular serta gabungan function dan procedure Python.",
    standardPembelajaranEn:
      "4.2.1 – 4.2.6 Integrated mastery of Python built-in and user-defined functions, procedures, modular debugging, and combined problem solving.",
    measuring:
      "Synthesising built-in functions, multi-return `def` subprograms, modular bug repair, and combined control structures in Python 3.6.5.",
  },
};

/**
 * Authoritative KSSM Tingkatan 4 Sains Komputer Standard Pembelajaran mapping
 * for every checkpoint and boss station (65 checkpoints across Bab 1, Bab 2, Bab 3).
 */
export const FORM4_STANDARDS: Record<string, LearningStandard> = {
  // Bab 1.1 Strategi Penyelesaian Masalah
  "f4-1.1.1": {
    standardKandungan: "1.1 Strategi Penyelesaian Masalah",
    standardPembelajaranMs:
      "1.1.1 Menerangkan keperluan penyelesaian masalah berstrategi.",
    standardPembelajaranEn:
      "1.1.1 Explain the need for strategic problem solving in computer science and everyday decision-making.",
    measuring:
      "Connecting structured problem-solving strategies to improved thinking skills, systematic computer instruction planning, and better outcomes.",
  },
  "f4-1.1.2": {
    standardKandungan: "1.1 Strategi Penyelesaian Masalah",
    standardPembelajaranMs:
      "1.1.2 Menjelaskan ciri-ciri penyelesaian masalah berkesan.",
    standardPembelajaranEn:
      "1.1.2 Explain the characteristics of effective problem solving (kos, masa, sumber manusia).",
    measuring:
      "Classifying project constraints and evaluating trade-offs across cost, time/schedule, and human resource capability.",
  },
  "f4-1.1.3": {
    standardKandungan: "1.1 Strategi Penyelesaian Masalah",
    standardPembelajaranMs:
      "1.1.3 Menggunakan proses penyelesaian masalah: kumpulkan dan analisis data, tentukan masalah, jana idea – hapus halangan, jana penyelesaian, tentukan tindakan, laksanakan penyelesaian, buat penilaian, dan buat penambahbaikan.",
    standardPembelajaranEn:
      "1.1.3 Apply the 8-step problem-solving process from data collection and analysis through evaluation and continuous improvement.",
    measuring:
      "Sequencing and applying all eight problem-solving steps in order to real-world computing scenarios.",
  },
  "f4-1.1": {
    standardKandungan: "1.1 Strategi Penyelesaian Masalah (Mastery)",
    standardPembelajaranMs:
      "1.1.1 – 1.1.3 Penguasaan menyeluruh keperluan, ciri keberkesanan (kos, masa, sumber) dan lapan langkah proses penyelesaian masalah.",
    standardPembelajaranEn:
      "1.1.1 – 1.1.3 Integrated mastery of strategic problem solving, effectiveness criteria, and the 8-step problem-solving cycle.",
    measuring:
      "Synthesising cost/time/resource analysis and ordering all 8 problem-solving phases across unseen scenarios.",
  },

  // Bab 1.2 Algoritma
  "f4-1.2.1": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.1 Menggunakan algoritma untuk menyatakan penyelesaian kepada masalah.",
    standardPembelajaranEn:
      "1.2.1 Use algorithms (pseudocode and flowcharts) with clear, executable, finite instructions to express problem solutions.",
    measuring:
      "Evaluating algorithm quality criteria (butiran jelas, boleh dilaksanakan, mempunyai had masa) and flowchart/pseudocode conventions.",
  },
  "f4-1.2.2": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.2 Membina algoritma penyelesaian masalah dengan menggunakan struktur kawalan dalam pengaturcaraan (urutan, pilihan dan pengulangan).",
    standardPembelajaranEn:
      "1.2.2 Construct problem-solving algorithms using sequence, selection, and repetition control structures.",
    measuring:
      "Building ordered pseudocode and flowcharts combining urutan, pilihan (JIKA/TAMAT JIKA), and pengulangan (SELAGI/UNTUK).",
  },
  "f4-1.2.3": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.3 Menguji dan membaiki ralat dalam algoritma.",
    standardPembelajaranEn:
      "1.2.3 Test and repair logic and structural defects in pseudocode and flowcharts.",
    measuring:
      "Pinpointing wrong formulas, reversed relational operators, missing loop counter updates, and misplaced initialisation in algorithms.",
  },
  "f4-1.2.4": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.4 Mengesan nilai pemboleh ubah pada setiap tahap dalam algoritma.",
    standardPembelajaranEn:
      "1.2.4 Track variable values step-by-step at every stage of an algorithm using trace tables (jadual surihan).",
    measuring:
      "Completing desk-check trace tables accurately across sequential updates, conditional branches, and loop iterations.",
  },
  "f4-1.2.5": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.5 Mengenal pasti output yang betul dari algoritma berdasarkan input yang diberikan.",
    standardPembelajaranEn:
      "1.2.5 Determine the exact output produced by an algorithm for a given set of inputs.",
    measuring:
      "Predicting exact printed output values and messages from unseen pseudocode and flowcharts given test inputs.",
  },
  "f4-1.2.6": {
    standardKandungan: "1.2 Algoritma",
    standardPembelajaranMs:
      "1.2.6 Menterjemah algoritma ke dalam bahasa pengaturcaraan.",
    standardPembelajaranEn:
      "1.2.6 Translate pseudocode and flowcharts into valid Java program statements.",
    measuring:
      "Mapping MULA/TAMAT, BACA/INPUT, PAPAR/CETAK, and formula steps into `public static void main`, `Scanner`, arithmetic, and `System.out.println`.",
  },
  "f4-1.2": {
    standardKandungan: "1.2 Algoritma (Mastery)",
    standardPembelajaranMs:
      "1.2.1 – 1.2.6 Penguasaan menyeluruh pembinaan, pengujian, jadual surihan, ramalan output dan terjemahan algoritma ke Java.",
    standardPembelajaranEn:
      "1.2.1 – 1.2.6 Integrated mastery of algorithm construction, debugging, trace tables, output prediction, and Java translation.",
    measuring:
      "End-to-end algorithmic reasoning from pseudocode/flowchart construction and desk checking to Java code translation.",
  },

  // Bab 1.3 Pemboleh Ubah, Pemalar dan Jenis Data
  "f4-1.3.1": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.1 Menjelaskan hubungan antara jenis data, saiz data dan kapasiti ingatan komputer.",
    standardPembelajaranEn:
      "1.3.1 Explain the relationship between Java data types, bit/byte data sizes, and computer memory capacity.",
    measuring:
      "Calculating bit/byte memory footprints (`byte`, `short`, `int` 4 bait/32 bit, `double` 8 bait/64 bit, `char` 2 bait, `boolean` 1 bit) to avoid memory waste or overflow.",
  },
  "f4-1.3.2": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.2 Memilih dan menggunakan jenis data yang bersesuaian: Integer (int), nombor nyata (float, double), aksara (char), rentetan (String) dan Boolean.",
    standardPembelajaranEn:
      "1.3.2 Select and use appropriate Java data types (`int`, `float`, `double`, `char`, `String`, `boolean`).",
    measuring:
      "Matching real-world values and literals (`'A'` vs `\"A\"`, `3.14f`, `true`/`false`) to exact Java primitive and `String` types.",
  },
  "f4-1.3.3": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.3 Membezakan pemboleh ubah sejagat (global) dan setempat (local).",
    standardPembelajaranEn:
      "1.3.3 Distinguish between global/class-scope (`static`) variables and local method-scope variables in Java.",
    measuring:
      "Identifying declaration placement, lifetime, and accessibility of pemboleh ubah sejagat vs pemboleh ubah setempat.",
  },
  "f4-1.3.4": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.4 Mengisytiharkan, memulakan dan menetapkan nilai pada pemboleh ubah dan pemalar.",
    standardPembelajaranEn:
      "1.3.4 Declare, initialise, and assign values to Java variables and `final` constants.",
    measuring:
      "Writing valid Java declarations (`int umur = 16;`, `final double PI = 3.142;`) with semicolons and camelCase/UPPER_CASE conventions.",
  },
  "f4-1.3.5": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.5 Menggunakan penyataan umpukan dan penyataan aritmetik.",
    standardPembelajaranEn:
      "1.3.5 Use assignment statements (`=`) and Java arithmetic operators (`+`, `-`, `*`, `/`, `%`) including integer division and precedence.",
    measuring:
      "Evaluating Java arithmetic expressions, integer vs floating-point division, modulus `%`, and compound assignments.",
  },
  "f4-1.3.6": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data",
    standardPembelajaranMs:
      "1.3.6 Menulis atur cara untuk memasukkan input dari papan kekunci dan memaparkan output.",
    standardPembelajaranEn:
      "1.3.6 Write Java programs reading keyboard input (`java.util.Scanner` / `JOptionPane`) and displaying output (`System.out.print/println`).",
    measuring:
      "Combining `import java.util.Scanner;`, `nextInt()`/`nextDouble()`/`nextLine()`, and `System.out.println(...)` string concatenation.",
  },
  "f4-1.3": {
    standardKandungan: "1.3 Pemboleh Ubah, Pemalar dan Jenis Data (Mastery)",
    standardPembelajaranMs:
      "1.3.1 – 1.3.6 Penguasaan menyeluruh jenis data Java, skop pemboleh ubah, pemalar final, aritmetik serta input/output.",
    standardPembelajaranEn:
      "1.3.1 – 1.3.6 Integrated mastery of Java memory sizes, data types, variable scope, `final` constants, arithmetic, and `Scanner` I/O.",
    measuring:
      "Synthesising Java declarations, scope rules, integer/double arithmetic, and `Scanner`/`System.out` programs.",
  },

  // Bab 1.4 Struktur Kawalan
  "f4-1.4.1-i": {
    standardKandungan: "1.4 Struktur Kawalan",
    standardPembelajaranMs:
      "1.4.1 Menerangkan aliran struktur kawalan pilihan: (i) If-else.",
    standardPembelajaranEn:
      "1.4.1(i) Explain and trace the flow of Java `if`, `if-else`, `if-else-if`, and nested `if` selection control structures.",
    measuring:
      "Tracing single, dual, multi-branch, and nested `if-else` blocks in Java (including curly-brace scoping and semicolon traps).",
  },
  "f4-1.4.1-ii": {
    standardKandungan: "1.4 Struktur Kawalan",
    standardPembelajaranMs:
      "1.4.1 Menerangkan aliran struktur kawalan pilihan: (ii) Switch-case.",
    standardPembelajaranEn:
      "1.4.1(ii) Explain and write Java `switch-case-break-default` selection control structures.",
    measuring:
      "Using `switch`, `case`, `break`, and `default` accurately and predicting fall-through behaviour when `break;` is omitted.",
  },
  "f4-1.4.2": {
    standardKandungan: "1.4 Struktur Kawalan",
    standardPembelajaranMs:
      "1.4.2 Menulis atur cara menggunakan struktur kawalan pilihan dengan menggabungkan operator hubungan dan operator logik.",
    standardPembelajaranEn:
      "1.4.2 Write and trace Java selection programs combining relational (`==`, `!=`, `>`, `<`, `>=`, `<=`) and logical (`&&`, `||`, `!`) operators.",
    measuring:
      "Evaluating compound Boolean conditions with `&&` (DAN), `||` (ATAU), and `!` (TIDAK) inside Java selection statements.",
  },
  "f4-1.4.3": {
    standardKandungan: "1.4 Struktur Kawalan",
    standardPembelajaranMs:
      "1.4.3 Menerangkan aliran struktur kawalan ulangan: (i) For (ii) While (iii) Do-while.",
    standardPembelajaranEn:
      "1.4.3 Explain and compare the execution flow of `for`, `while` (pre-test), and `do-while` (post-test) loops in Java.",
    measuring:
      "Distinguishing pre-test `while` from post-test `do { ... } while (...);` (executes at least once) and counter-controlled `for` loops.",
  },
  "f4-1.4.4": {
    standardKandungan: "1.4 Struktur Kawalan",
    standardPembelajaranMs:
      "1.4.4 Menulis atur cara menggunakan struktur kawalan ulangan yang melibatkan: (i) Operator increment (++) dan decrement (--) (ii) Class Math (method random) (iii) Boolean.",
    standardPembelajaranEn:
      "1.4.4 Write Java loop programs using `++`/`--` operators, `Math.random()`, and `boolean` flags.",
    measuring:
      "Tracing pre/post increment & decrement, scaling `(int)(Math.random() * N) + M` ranges, and controlling sentinel `boolean` loops.",
  },
  "f4-1.4": {
    standardKandungan: "1.4 Struktur Kawalan (Mastery)",
    standardPembelajaranMs:
      "1.4.1 – 1.4.4 Penguasaan menyeluruh struktur kawalan pilihan (`if-else`, `switch-case`), operator logik dan ulangan (`for`, `while`, `do-while`).",
    standardPembelajaranEn:
      "1.4.1 – 1.4.4 Integrated mastery of Java selection, logical operators, and repetition structures (`++`/`--`, `Math.random()`, `boolean`).",
    measuring:
      "Synthesising multi-branch/switch selection, `&&`/`||`/`!`, and `for`/`while`/`do-while` loops in Java.",
  },

  // Bab 1.5 Amalan Terbaik Pengaturcaraan
  "f4-1.5.1": {
    standardKandungan: "1.5 Amalan Terbaik Pengaturcaraan",
    standardPembelajaranMs:
      "1.5.1 Membezakan jenis ralat dalam atur cara (sintaks, masa larian dan logik).",
    standardPembelajaranEn:
      "1.5.1 Distinguish between syntax errors, runtime errors, and logic errors in Java programs.",
    measuring:
      "Classifying compile-time syntax violations, runtime exceptions (`ArithmeticException`, `InputMismatchException`, `ArrayIndexOutOfBoundsException`), and wrong-output logic flaws.",
  },
  "f4-1.5.2": {
    standardKandungan: "1.5 Amalan Terbaik Pengaturcaraan",
    standardPembelajaranMs:
      "1.5.2 Mengesan, mengenal pasti, menterjemah mesej ralat dan membaiki ralat.",
    standardPembelajaranEn:
      "1.5.2 Detect, interpret compiler/JVM error messages, and fix defects in Java code.",
    measuring:
      "Translating Java compiler/runtime diagnostics (`';' expected`, `cannot find symbol`, `/ by zero`) into exact line fixes.",
  },
  "f4-1.5.3": {
    standardKandungan: "1.5 Amalan Terbaik Pengaturcaraan",
    standardPembelajaranMs:
      "1.5.3 Mengenal pasti nilai bagi pemboleh ubah pada bahagian tertentu atur cara.",
    standardPembelajaranEn:
      "1.5.3 Determine exact variable values at specific checkpoints within a Java program.",
    measuring:
      "Tracing intermediate and final variable states across loops, conditionals, and reassignments.",
  },
  "f4-1.5.4": {
    standardKandungan: "1.5 Amalan Terbaik Pengaturcaraan",
    standardPembelajaranMs:
      "1.5.4 Menghasilkan atur cara yang mudah dibaca dengan menggunakan gaya yang baik (komen, nama pemboleh ubah yang bermakna, inden).",
    standardPembelajaranEn:
      "1.5.4 Write readable, maintainable Java code using comments (`//`, `/*...*/`), meaningful variable names, and consistent indentation.",
    measuring:
      "Evaluating code readability best practices vs poor naming, missing indentation, and misused comments.",
  },
  "f4-1.5": {
    standardKandungan: "1.5 Amalan Terbaik Pengaturcaraan (Mastery)",
    standardPembelajaranMs:
      "1.5.1 – 1.5.4 Penguasaan menyeluruh pengelasan ralat, penyahpepijatan mesej ralat Java, penjejakan pemboleh ubah dan amalan pengaturcaraan terbaik.",
    standardPembelajaranEn:
      "1.5.1 – 1.5.4 Integrated mastery of Java error classification, compiler/runtime debugging, variable tracing, and clean code style.",
    measuring:
      "Diagnosing Java errors, tracing variable mutations, and enforcing readable coding conventions.",
  },

  // Bab 1.6 Struktur Data dan Modular
  "f4-1.6.1": {
    standardKandungan: "1.6 Struktur Data dan Modular",
    standardPembelajaranMs:
      "1.6.1 Menerangkan struktur tatasusunan (array) satu dimensi: (i) Isytihar nilai (ii) Umpukan nilai awal.",
    standardPembelajaranEn:
      "1.6.1 Explain and write 1D Java arrays (`new` declaration, initialiser lists `{...}`, 0-based indexing, and `.length`).",
    measuring:
      "Declaring, initialising, indexing (`0` to `length - 1`), and iterating over one-dimensional Java arrays.",
  },
  "f4-1.6.2": {
    standardKandungan: "1.6 Struktur Data dan Modular",
    standardPembelajaranMs:
      "1.6.2 Menggunakan subatur cara dan memahami konsep menghantar parameter ke subatur cara dan mengembalikan data.",
    standardPembelajaranEn:
      "1.6.2 Use Java subprograms (static methods), pass parameters/arguments, and return processed data.",
    measuring:
      "Tracing parameter passing (formal vs actual parameters) and `return` values across Java method calls.",
  },
  "f4-1.6.3": {
    standardKandungan: "1.6 Struktur Data dan Modular",
    standardPembelajaranMs:
      "1.6.3 Membezakan antara function dan procedure pada subatur cara.",
    standardPembelajaranEn:
      "1.6.3 Distinguish between `function` (non-`void` return type + `return` value) and `procedure` (`void` return type) in Java subprograms.",
    measuring:
      "Classifying Java `static` method headers (`void` vs `int`/`double`/`String`/`boolean`) and how each is invoked.",
  },
  "f4-1.6.4": {
    standardKandungan: "1.6 Struktur Data dan Modular",
    standardPembelajaranMs:
      "1.6.4 Menulis atur cara bermodular yang mengandungi struktur tatasusunan.",
    standardPembelajaranEn:
      "1.6.4 Write modular Java programs passing and processing 1D arrays across functions and procedures.",
    measuring:
      "Assembling modular Java programs that pass arrays (`int[] markah`) into subprograms to compute totals, averages, or maximums.",
  },
  "f4-1.6": {
    standardKandungan: "1.6 Struktur Data dan Modular (Mastery)",
    standardPembelajaranMs:
      "1.6.1 – 1.6.4 Penguasaan menyeluruh tatasusunan satu dimensi, parameter subatur cara, perbezaan function/procedure serta atur cara bermodular Java.",
    standardPembelajaranEn:
      "1.6.1 – 1.6.4 Integrated mastery of 1D Java arrays, parameterised methods, `void` vs value-returning methods, and modular array programs.",
    measuring:
      "Synthesising 0-indexed arrays, `.length`, `void` procedures, typed `return` functions, and modular decomposition in Java.",
  },

  // Bab 1.7 Pembangunan Aplikasi
  "f4-1.7.1": {
    standardKandungan: "1.7 Pembangunan Aplikasi",
    standardPembelajaranMs:
      "1.7.1 Menghuraikan setiap fasa dalam Kitaran Hayat Pembangunan Sistem (SDLC): (i) Menganalisis masalah bagi menentukan keperluan (ii) Mereka bentuk penyelesaian (iii) Melaksanakan penyelesaian (iv) Menguji dan menyah ralat (v) Dokumentasi.",
    standardPembelajaranEn:
      "1.7.1 Describe all five phases of the Waterfall SDLC (Analisis Masalah, Reka Bentuk Penyelesaian, Pelaksanaan, Uji dan Nyah Ralat, Dokumentasi).",
    measuring:
      "Ordering and matching deliverables across all five SDLC phases from IPO analysis to testing and documentation.",
  },
  "f4-1.7.2": {
    standardKandungan: "1.7 Pembangunan Aplikasi",
    standardPembelajaranMs:
      "1.7.2 Mencipta aplikasi atau aplet dengan antara muka bergrafik.",
    standardPembelajaranEn:
      "1.7.2 Create GUI applications or applets in Java (`JFrame`, `JLabel`, `JTextField`, `JButton`, event handling) following SDLC.",
    measuring:
      "Matching Java Swing/GUI components, parsing text field inputs (`Integer.parseInt`/`Double.parseDouble`), and handling button action events.",
  },
  "f4-1.7": {
    standardKandungan: "1.7 Pembangunan Aplikasi (Mastery)",
    standardPembelajaranMs:
      "1.7.1 – 1.7.2 Penguasaan menyeluruh lima fasa SDLC Model Air Terjun serta pembangunan aplikasi Java berantara muka grafik (GUI).",
    standardPembelajaranEn:
      "1.7.1 – 1.7.2 Integrated mastery of the 5-phase SDLC and event-driven Java GUI application development.",
    measuring:
      "Combining SDLC phase artefacts with Java Swing GUI component wiring, input parsing, and debugging.",
  },

  // Bab 2.1 Pangkalan Data Hubungan
  "f4-2.1.1": {
    standardKandungan: "2.1 Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.1.1 Menjelaskan kepentingan integriti data, ketekalan data dan kelewahan data.",
    standardPembelajaranEn:
      "2.1.1 Explain the importance of data integrity (integriti data), data consistency (ketekalan data), and minimising data redundancy (kelewahan data).",
    measuring:
      "Distinguishing integrity, consistency, and redundancy, and diagnosing insertion, update, and deletion anomalies in unnormalised tables.",
  },
  "f4-2.1.2": {
    standardKandungan: "2.1 Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.1.2 Membezakan model-model pangkalan data: hierarki, rangkaian, hubungan (relational), berorientasi objek (object oriented).",
    standardPembelajaranEn:
      "2.1.2 Differentiate hierarchical, network, relational, and object-oriented database models.",
    measuring:
      "Matching tree (1:M parent-child), graph/network (M:N pointers), 2D relational tables, and object-class encapsulation models.",
  },
  "f4-2.1.3": {
    standardKandungan: "2.1 Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.1.3 Mengenal pasti entiti, atribut, set hubungan dan kekardinalan (satu ke satu, satu ke banyak dan banyak ke banyak) berdasarkan keperluan pengguna.",
    standardPembelajaranEn:
      "2.1.3 Identify entities, attributes, relationship sets, and cardinalities (`1:1`, `1:M`, `M:N`) from user requirements.",
    measuring:
      "Classifying entities, attributes, verb relationship sets, and `1:1`, `1:M`, and `M:N` cardinalities in real-world scenarios.",
  },
  "f4-2.1": {
    standardKandungan: "2.1 Pangkalan Data Hubungan (Mastery)",
    standardPembelajaranMs:
      "2.1.1 – 2.1.3 Penguasaan menyeluruh integriti/ketekalan/kelewahan data, empat model pangkalan data serta entiti, atribut dan kekardinalan `1:1`/`1:M`/`M:N`.",
    standardPembelajaranEn:
      "2.1.1 – 2.1.3 Integrated mastery of data quality principles, database models, and entity-relationship cardinality analysis.",
    measuring:
      "Synthesising anomaly prevention, database model trade-offs, and `1:1`/`1:M`/`M:N` requirement modelling.",
  },

  // Bab 2.2 Reka Bentuk Pangkalan Data Hubungan
  "f4-2.2.1": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.2.1 Menentukan kunci primer dan/atau kunci asing yang sesuai bagi setiap entiti.",
    standardPembelajaranEn:
      "2.2.1 Determine appropriate primary keys (`KP`, including composite keys) and foreign keys (`KA`) for each entity.",
    measuring:
      "Selecting unique, non-null primary/composite keys and placing foreign keys accurately to link related tables.",
  },
  "f4-2.2.2": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.2.2 Menghasilkan gambar rajah perhubungan entiti (ERD) untuk memodelkan data hubungan.",
    standardPembelajaranEn:
      "2.2.2 Construct Entity Relationship Diagrams (ERD) using Chen notation (rectangles, ovals, underlined PKs, diamonds, cardinality labels).",
    measuring:
      "Mapping ERD components, underlined key attributes, relationship diamonds, and `1:1`/`1:M`/`M:N` notation accurately.",
  },
  "f4-2.2.3": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.2.3 Mereka bentuk pangkalan data hubungan dengan menukar ERD ke skema hubungan.",
    standardPembelajaranEn:
      "2.2.3 Design relational databases by converting ERDs into relational schemas (`ENTITI(Atribut <KP>, Atribut <KA>)`).",
    measuring:
      "Writing exact relational schema statements with `<KP>` and `<KA>` tags, including junction tables for `M:N` relationships.",
  },
  "f4-2.2.4": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.2.4 Menjelaskan konsep kebergantungan fungsi sepenuh, kebergantungan fungsi separa dan kebergantungan fungsi transitif.",
    standardPembelajaranEn:
      "2.2.4 Explain full functional dependency (sepenuh), partial functional dependency (separa), and transitive functional dependency (transitif).",
    measuring:
      "Classifying attribute dependencies against single vs composite primary keys and non-key determinant chains.",
  },
  "f4-2.2.5": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.2.5 Melaksanakan proses penormalan data sehingga 3NF terhadap skema hubungan.",
    standardPembelajaranEn:
      "2.2.5 Perform data normalisation from `0NF` through `1NF`, `2NF`, and `3NF` on relational schemas.",
    measuring:
      "Eliminating repeating groups/non-atomic values (`1NF`), partial dependencies (`2NF`), and transitive dependencies (`3NF`).",
  },
  "f4-2.2": {
    standardKandungan: "2.2 Reka Bentuk Pangkalan Data Hubungan (Mastery)",
    standardPembelajaranMs:
      "2.2.1 – 2.2.5 Penguasaan menyeluruh kunci primer/asing, ERD, skema hubungan, kebergantungan fungsi dan penormalan sehingga 3NF.",
    standardPembelajaranEn:
      "2.2.1 – 2.2.5 Integrated mastery of PK/FK selection, ERD modelling, relational schemas, functional dependencies, and `0NF–3NF` normalisation.",
    measuring:
      "End-to-end relational design from ERD and schema notation through dependency diagnosis and `3NF` decomposition.",
  },

  // Bab 2.3 Pembangunan Pangkalan Data Hubungan
  "f4-2.3.1": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.1 Membina jadual berpandukan skema hubungan menggunakan perisian pangkalan data hubungan.",
    standardPembelajaranEn:
      "2.3.1 Build tables from relational schemas in a RDBMS (Microsoft Access Design View, data types, field properties, and Referential Integrity).",
    measuring:
      "Matching Access field types/sizes, setting Primary Keys, and linking tables with Enforce Referential Integrity.",
  },
  "f4-2.3.2": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.2 Mencipta borang yang berkaitan dengan kandungan jadual.",
    standardPembelajaranEn:
      "2.3.2 Create forms bound to table contents using Form Wizard and Design/Layout View.",
    measuring:
      "Sequencing form creation steps and customising titles, labels, and controls bound to underlying table fields.",
  },
  "f4-2.3.3": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.3 Memasukkan data dalam jadual melalui borang.",
    standardPembelajaranEn:
      "2.3.3 Enter, navigate, edit, and validate table records via forms while respecting referential integrity.",
    measuring:
      "Distinguishing form navigation/record actions and diagnosing parent-child foreign key entry order rules.",
  },
  "f4-2.3.4": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.4 Menghasilkan query untuk mendapatkan maklumat yang diperlukan semula daripada: (i) Satu jadual menggunakan kriteria lebih daripada satu (ii) Dua jadual menggunakan satu kriteria.",
    standardPembelajaranEn:
      "2.3.4 Build queries retrieving information from (i) a single table with multiple criteria (`Criteria`/`Or` rows, comparison/wildcard operators) and (ii) two linked tables with a criterion.",
    measuring:
      "Writing Access Query Design criteria expressions (`AND` on same row vs `OR` on separate row, `Like`, `Between`, `>=`) across 1 or 2 tables.",
  },
  "f4-2.3.5": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.5 Menjana laporan berdasarkan hasil query.",
    standardPembelajaranEn:
      "2.3.5 Generate formatted reports based on query results using Report Wizard and Design View.",
    measuring:
      "Ordering report generation steps from selecting a query source through grouping, sorting, layout, and report headers.",
  },
  "f4-2.3.6": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.6 Menghasilkan satu sistem maklumat mudah melalui makro menggunakan menu (switchboard) yang mengandungi: (i) Borang (ii) Laporan (iii) Keluar dari sistem.",
    standardPembelajaranEn:
      "2.3.6 Create a simple information system using Macros and a Switchboard menu opening Forms, Reports, and Exiting the system.",
    measuring:
      "Sequencing Macro actions (`OpenForm`, `OpenReport`, `CloseDatabase`/`QuitAccess`) and Switchboard Manager menu items.",
  },
  "f4-2.3.7": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan",
    standardPembelajaranMs:
      "2.3.7 Mendokumentasikan hasil kerja.",
    standardPembelajaranEn:
      "2.3.7 Document database development work (data dictionary, ERD/schemas, technical & user documentation).",
    measuring:
      "Matching database documentation components (kamus data, ERD, manual pengguna) to maintenance and user-support needs.",
  },
  "f4-2.3": {
    standardKandungan: "2.3 Pembangunan Pangkalan Data Hubungan (Mastery)",
    standardPembelajaranMs:
      "2.3.1 – 2.3.7 Penguasaan menyeluruh pembinaan jadual, borang, query berbilang kriteria/jadual, laporan, makro/switchboard dan dokumentasi.",
    standardPembelajaranEn:
      "2.3.1 – 2.3.7 Integrated mastery of RDBMS tables, forms, multi-criteria & two-table queries, reports, macros/switchboards, and documentation.",
    measuring:
      "Synthesising end-to-end Microsoft Access database construction, query logic, switchboard automation, and documentation.",
  },

  // Bab 2.4 Pembangunan Sistem Pangkalan Data
  "f4-2.4.1": {
    standardKandungan: "2.4 Pembangunan Sistem Pangkalan Data",
    standardPembelajaranMs:
      "2.4.1 Menghasilkan sebuah pangkalan data yang ternormal.",
    standardPembelajaranEn:
      "2.4.1 Produce a complete normalised (`3NF`) relational database from user requirements and raw forms/records.",
    measuring:
      "Executing requirement analysis → `0NF–3NF` normalisation → ERD → relational schema → RDBMS table implementation.",
  },
  "f4-2.4.2": {
    standardKandungan: "2.4 Pembangunan Sistem Pangkalan Data",
    standardPembelajaranMs:
      "2.4.2 Membangunkan sistem pangkalan data dengan antara muka bergrafik menggunakan perisian pembangunan sistem pangkalan data mengikut SDLC untuk menyelesaikan masalah.",
    standardPembelajaranEn:
      "2.4.2 Develop a GUI database system using RDBMS tools following all five SDLC phases to solve a real-world problem.",
    measuring:
      "Ordering SDLC deliverables (IPO/ERD analysis, 3NF/screen design, Access build, testing/debugging, documentation) for a complete database information system.",
  },
  "f4-2.4": {
    standardKandungan: "2.4 Pembangunan Sistem Pangkalan Data (Mastery)",
    standardPembelajaranMs:
      "2.4.1 – 2.4.2 Penguasaan menyeluruh penghasilan pangkalan data ternormal dan pembangunan sistem pangkalan data berantara muka grafik mengikut SDLC.",
    standardPembelajaranEn:
      "2.4.1 – 2.4.2 Integrated mastery of normalised database engineering and full-SDLC GUI database system delivery.",
    measuring:
      "End-to-end architectural reasoning from unnormalised business records to a tested, documented GUI database system.",
  },

  // Bab 3.1 Reka Bentuk Interaksi
  "f4-3.1.1": {
    standardKandungan: "3.1 Reka Bentuk Interaksi",
    standardPembelajaranMs:
      "3.1.1 Mengkaji keperluan interaksi antara manusia dan komputer.",
    standardPembelajaranEn:
      "3.1.1 Examine the need for Human-Computer Interaction (HCI) in market demand, productivity, support/development cost reduction, learning, and social computing.",
    measuring:
      "Classifying business, user-safety, productivity, and cost impacts of good vs poor human-computer interaction.",
  },
  "f4-3.1.2": {
    standardKandungan: "3.1 Reka Bentuk Interaksi",
    standardPembelajaranMs:
      "3.1.2 Menilai produk interaktif berdasarkan tujuan dan prinsip asas reka bentuk interaktif.",
    standardPembelajaranEn:
      "3.1.2 Evaluate interactive products based on purpose and the five core interactive design principles (konsistensi, kebolehan membuat pemerhatian, boleh dipelajari, kebolehan untuk menjangka, maklum balas).",
    measuring:
      "Matching UI design strengths and flaws to consistency, perceivability, learnability, predictability, and feedback.",
  },
  "f4-3.1": {
    standardKandungan: "3.1 Reka Bentuk Interaksi (Mastery)",
    standardPembelajaranMs:
      "3.1.1 – 3.1.2 Penguasaan menyeluruh keperluan Interaksi Manusia dengan Komputer (IMK) serta penilaian lima prinsip asas reka bentuk interaktif.",
    standardPembelajaranEn:
      "3.1.1 – 3.1.2 Integrated mastery of HCI rationale and product evaluation across all five interactive design principles.",
    measuring:
      "Critiquing real-world digital interfaces against HCI needs and the five interactive design principles.",
  },

  // Bab 3.2 Paparan dan Reka Bentuk Skrin
  "f4-3.2.1": {
    standardKandungan: "3.2 Paparan dan Reka Bentuk Skrin",
    standardPembelajaranMs:
      "3.2.1 Mengaplikasi proses reka bentuk interaksi dalam atur cara yang dibangunkan.",
    standardPembelajaranEn:
      "3.2.1 Apply the four-activity interaction design process (mengenal pasti keperluan, membangunkan reka bentuk alternatif, membina prototaip interaksi, membuat penilaian).",
    measuring:
      "Sequencing and applying all four iterative interaction design activities to software projects.",
  },
  "f4-3.2.2": {
    standardKandungan: "3.2 Paparan dan Reka Bentuk Skrin",
    standardPembelajaranMs:
      "3.2.2 Menghasilkan prototaip paparan dan reka bentuk skrin.",
    standardPembelajaranEn:
      "3.2.2 Produce screen layout and display prototypes using appropriate UI controls, layout hierarchy, and low-fidelity/storyboard sketches.",
    measuring:
      "Constructing screen prototypes with appropriate GUI widgets (radio buttons, checkboxes, dropdowns, navigation buttons) before coding.",
  },
  "f4-3.2.3": {
    standardKandungan: "3.2 Paparan dan Reka Bentuk Skrin",
    standardPembelajaranMs:
      "3.2.3 Membincangkan laporan daripada penilaian kuantitatif terhadap paparan dan reka bentuk skrin.",
    standardPembelajaranEn:
      "3.2.3 Compute, interpret, and discuss quantitative screen evaluation reports (questionnaires, Likert scales, percentages, and averages).",
    measuring:
      "Calculating respondent percentages/means from quantitative usability survey tables and deriving evidence-based UI improvements.",
  },
  "f4-3.2": {
    standardKandungan: "3.2 Paparan dan Reka Bentuk Skrin (Mastery)",
    standardPembelajaranMs:
      "3.2.1 – 3.2.3 Penguasaan menyeluruh proses reka bentuk interaksi, penghasilan prototaip skrin serta analisis penilaian kuantitatif.",
    standardPembelajaranEn:
      "3.2.1 – 3.2.3 Integrated mastery of the 4-step interaction design process, screen prototyping, and quantitative usability evaluation.",
    measuring:
      "Synthesising iterative HCI process steps, widget/layout prototyping, and quantitative survey analysis.",
  },
};

/**
 * Authoritative KSSM Tingkatan 5 Sains Komputer Standard Pembelajaran mapping
 * for every checkpoint and boss station (59 checkpoints across Bab 1, Bab 2, Bab 3).
 */
export const FORM5_STANDARDS: Record<string, LearningStandard> = {
  // Bab 1.1 Komputer dan Impak
  "f5-1.1.1": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.1 Menganalisis kesan inovasi dalam pengkomputeran.",
    standardPembelajaranEn:
      "1.1.1 Analyse the positive impacts (networking, storage, operating systems, online systems) and negative impacts (cybercrime against individuals/institutions and national security) of computing innovation.",
    measuring:
      "Classifying computing innovations and distinguishing individual/institutional cybercrimes (phishing, malware, DDoS) from national-security cyber threats.",
  },
  "f5-1.1.2": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.2 Mengenal pasti aktiviti tidak beretika dalam pengkomputeran.",
    standardPembelajaranEn:
      "1.1.2 Identify unethical activities in computing based on the 10 Computer Ethics Institute guidelines and 7 core ethical components.",
    measuring:
      "Evaluating real-world digital actions against the 10 computer ethics guidelines (privacy, intellectual property, false witness, social impact).",
  },
  "f5-1.1.3": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.3 Menjelaskan keperluan keselamatan data dalam rangkaian komputer dan langkah keselamatan (encrypted email, double verification, password).",
    standardPembelajaranEn:
      "1.1.3 Explain the need for network data security and protective measures (encrypted email, double verification, strong 8–12 character passwords, biometrics).",
    measuring:
      "Matching network threats (e.g. public Wi-Fi interception) to encrypted email tools, two-factor verification, strong password design, and biometric authentication.",
  },
  "f5-1.1.4": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.4 Melaksanakan penyulitan (encryption) dan nyahsulit (decryption) data menggunakan Caesar Cipher.",
    standardPembelajaranEn:
      "1.1.4 Perform data encryption and decryption using Caesar Cipher (`E_n(x) = (x + n) mod 26`) and distinguish symmetric vs asymmetric encryption.",
    measuring:
      "Encrypting plaintext (`+ n mod 26`) and decrypting ciphertext (`- n mod 26`) accurately with wrap-around across A–Z.",
  },
  "f5-1.1.5": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.5 Membincangkan implikasi sosial berkaitan penggodaman dan cetak rompak perisian.",
    standardPembelajaranEn:
      "1.1.5 Discuss the social and economic implications of hacking and software piracy.",
    measuring:
      "Tracing how piracy and hacking harm creative/software industries, reduce authentic R&D output, erode investor confidence, cause unemployment, and reduce tax revenue.",
  },
  "f5-1.1.6": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.6 Mengkaji undang-undang siber antara negara.",
    standardPembelajaranEn:
      "1.1.6 Examine Malaysian cyber laws (1997–2010 Acts, MSC Bill of Guarantees, SKMM, CSM) and compare cyber-law policies across countries (USA, China, Saudi Arabia, Malaysia).",
    measuring:
      "Matching Malaysian Cyber Acts by scope/year and comparing cross-country policies on social media censorship, free speech, obscenity, and online gambling.",
  },
  "f5-1.1.7": {
    standardKandungan: "1.1 Komputer dan Impak",
    standardPembelajaranMs:
      "1.1.7 Mengkaji kerjaya yang berkaitan dengan bidang pengkomputeran masa hadapan.",
    standardPembelajaranEn:
      "1.1.7 Explore future-oriented computing careers, specialisations, and required competencies.",
    measuring:
      "Matching computing career roles (cybersecurity, software engineering, network/cloud architecture, data/database specialists) to responsibilities.",
  },
  "f5-1.1": {
    standardKandungan: "1.1 Komputer dan Impak (Mastery)",
    standardPembelajaranMs:
      "1.1.1 – 1.1.7 Penguasaan menyeluruh kesan inovasi, etika pengkomputeran, keselamatan rangkaian, Caesar Cipher, implikasi cetak rompak, undang-undang siber dan kerjaya.",
    standardPembelajaranEn:
      "1.1.1 – 1.1.7 Integrated mastery of computing impact, ethics, network security, Caesar Cipher, cyber laws, and computing careers.",
    measuring:
      "Synthesising cybersecurity defences, Caesar Cipher math, Malaysian/international cyber laws, and ethical judgement.",
  },

  // Bab 1.2 Seni Bina Komputer
  "f5-1.2.1": {
    standardKandungan: "1.2 Seni Bina Komputer",
    standardPembelajaranMs:
      "1.2.1 Menjelaskan kitaran capai-nyahkod-laksana (FDE – Fetch, Decode, Execute Cycle).",
    standardPembelajaranEn:
      "1.2.1 Explain the machine Fetch-Decode-Execute (Capai-Nyahkod-Laksana) cycle between main memory and CPU components.",
    measuring:
      "Sequencing instruction fetch from RAM, decoding by the Control Unit (CU), execution by the ALU, and storing results.",
  },
  "f5-1.2.2": {
    standardKandungan: "1.2 Seni Bina Komputer",
    standardPembelajaranMs:
      "1.2.2 Menerangkan konsep asas seni bina (Von Neumann) – Unit kawalan, ALU (Arithmetic Logic Unit), register, clock, address bus dan data bus.",
    standardPembelajaranEn:
      "1.2.2 Explain core Von Neumann architecture components: Control Unit, ALU, Registers, Clock, Address Bus, Data Bus, and Control Bus.",
    measuring:
      "Matching CPU internal units (CU, ALU, registers, clock) and system buses (address, data, control) to their exact directional data/signal roles.",
  },
  "f5-1.2.3": {
    standardKandungan: "1.2 Seni Bina Komputer",
    standardPembelajaranMs:
      "1.2.3 Mengkaji perbezaan pemproses (processor) linear dan pemproses semasa.",
    standardPembelajaranEn:
      "1.2.3 Compare linear single-pipeline processors with modern multi-core/pipelined processors.",
    measuring:
      "Distinguishing sequential one-instruction-at-a-time execution from parallel pipelined/multi-core instruction throughput.",
  },
  "f5-1.2.4": {
    standardKandungan: "1.2 Seni Bina Komputer",
    standardPembelajaranMs:
      "1.2.4 Membincangkan penterjemah pelbagai aras bahasa pengaturcaraan.",
    standardPembelajaranEn:
      "1.2.4 Compare low-level (machine, assembly) and high-level programming languages and their translators (Assembler/Penghimpun, Compiler/Pengkompil, Interpreter/Pentafsir).",
    measuring:
      "Classifying language levels (mnemonics like MOVE/DIV vs binary vs structured/OOP) and distinguishing whole-program compilation from line-by-line interpretation.",
  },
  "f5-1.2.5": {
    standardKandungan: "1.2 Seni Bina Komputer",
    standardPembelajaranMs:
      "1.2.5 Merumuskan perlaksanaan atur cara dalam sebuah pemproses.",
    standardPembelajaranEn:
      "1.2.5 Summarise end-to-end program translation and execution inside a processor.",
    measuring:
      "Ordering the complete journey from high-level source code translation into machine code through RAM loading and FDE execution cycles.",
  },
  "f5-1.2": {
    standardKandungan: "1.2 Seni Bina Komputer (Mastery)",
    standardPembelajaranMs:
      "1.2.1 – 1.2.5 Penguasaan menyeluruh kitaran FDE, seni bina Von Neumann, pemproses linear vs semasa serta penterjemah bahasa pengaturcaraan.",
    standardPembelajaranEn:
      "1.2.1 – 1.2.5 Integrated mastery of the FDE machine cycle, Von Neumann architecture, processor designs, and language translators.",
    measuring:
      "Synthesising CPU/bus interactions, linear vs modern processor pipelines, and assembler/compiler/interpreter workflows.",
  },

  // Bab 1.3 Get Logik
  "f5-1.3.1": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.1 Menerangkan get logik sebagai binaan asas litar bersepadu.",
    standardPembelajaranEn:
      "1.3.1 Explain logic gates as the building blocks of Integrated Circuits (IC components, physical structure, and SSI-to-GSI evolution).",
    measuring:
      "Matching IC electronic/physical components (transistor, resistor, diode, capacitor, silicon die, gold wire, pins) and SSI/MSI/LSI/VLSI/ULSI/GSI gate densities.",
  },
  "f5-1.3.2": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.2 Menyenaraikan dan melukis simbol get logik berikut: (i) Get logik asas (TAK, DAN, ATAU) (ii) Kombinasi get logik (TAK DAN, TAK ATAU, XATAU, XTAKATAU).",
    standardPembelajaranEn:
      "1.3.2 Identify IEEE/ANSI symbols and gate compositions for basic gates (NOT, AND, OR) and combinational gates (NAND, NOR, XOR, XNOR).",
    measuring:
      "Distinguishing basic vs combinational IEEE/ANSI gate shapes, inversion bubbles, exclusive input arcs, and single-input NOT rules.",
  },
  "f5-1.3.3": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.3 Membina jadual kebenaran dan ungkapan Boolean bagi menerangkan tindakan get logik berikut: (i) Get logik asas (TAK, DAN, ATAU) (ii) Kombinasi get logik (TAK DAN, TAK ATAU, XATAU, XTAKATAU).",
    standardPembelajaranEn:
      "1.3.3 Construct truth tables (`2^n` input rows) and Boolean expressions for all 7 basic and combinational logic gates.",
    measuring:
      "Computing `2^n` row counts and evaluating exact binary outputs and Boolean expressions across TAK, DAN, ATAU, TAK DAN, TAK ATAU, XATAU, and XTAKATAU.",
  },
  "f5-1.3.4": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.4 Membina jadual kebenaran bagi satu litar logik gabungan yang mempunyai dua input.",
    standardPembelajaranEn:
      "1.3.4 Construct truth tables for two-input combinational logic circuits by tracing intermediate gate outputs.",
    measuring:
      "Tracing intermediate signals (`P`, `Q`) and completing full 4-row truth tables for multi-gate 2-input circuits.",
  },
  "f5-1.3.5": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.5 Membina ungkapan Boolean bagi satu litar logik gabungan yang mempunyai dua input.",
    standardPembelajaranEn:
      "1.3.5 Derive complete Boolean expressions step-by-step from two-input combinational logic circuits.",
    measuring:
      "Writing accurate parenthesised and complemented Boolean expressions (`A.B' + A`, `(A.B)'`, `A'.B'`) from gate diagrams.",
  },
  "f5-1.3.6": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.6 Menghasilkan litar get logik dan jadual kebenaran berdasarkan pernyataan logik.",
    standardPembelajaranEn:
      "1.3.6 Construct logic gate circuits and truth tables from logical statements or Boolean expressions.",
    measuring:
      "Translating verbal logical conditions (including `A = 0 → A'`) into Boolean terms, gate counts, and verified truth tables.",
  },
  "f5-1.3.7": {
    standardKandungan: "1.3 Get Logik",
    standardPembelajaranMs:
      "1.3.7 Menghasilkan litar get logik dengan jadual kebenaran dan ungkapan Boolean yang lengkap dalam menyelesaikan masalah.",
    standardPembelajaranEn:
      "1.3.7 Design complete logic circuits, Boolean expressions, and truth tables to solve real-world control problems (alarms, traffic lights).",
    measuring:
      "Converting 2- and 3-input real-world control scenarios into Boolean expressions, equivalent simplified gates, and truth tables.",
  },
  "f5-1.3": {
    standardKandungan: "1.3 Get Logik (Mastery)",
    standardPembelajaranMs:
      "1.3.1 – 1.3.7 Penguasaan menyeluruh litar bersepadu, simbol 7 get logik, jadual kebenaran, ungkapan Boolean dan penyelesaian masalah litar logik.",
    standardPembelajaranEn:
      "1.3.1 – 1.3.7 Integrated mastery of IC evolution, logic gate symbols, truth tables, Boolean algebra, and real-world digital circuit design.",
    measuring:
      "End-to-end fluency across IC hardware, 7 logic gates, multi-stage circuit tracing, Boolean derivation, and control-system design.",
  },

  // Bab 2.1 Bahasa Pertanyaan Berstruktur: SQL
  "f5-2.1.1": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.1 Melakar ERD (Entity Relationship Diagram) bagi permasalahan yang diberikan.",
    standardPembelajaranEn:
      "2.1.1 Sketch complete Entity Relationship Diagrams (entities, attributes, primary keys, relationship diamonds, cardinalities) for problem scenarios.",
    measuring:
      "Extracting entities, key/non-key attributes, relationships, and `1:1`/`1:M`/`M:N` cardinalities from problem statements.",
  },
  "f5-2.1.2": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.2 Menghasilkan skema hubungan yang ternormal (normalize) daripada permasalahan yang diberikan.",
    standardPembelajaranEn:
      "2.1.2 Produce `3NF` normalised relational schemas (`0NF → 1NF → 2NF → 3NF`) from unnormalised problem tables.",
    measuring:
      "Decomposing unnormalised tables through `1NF`, `2NF` (removing partial dependencies), and `3NF` (removing transitive dependencies).",
  },
  "f5-2.1.3": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.3 Membina pangkalan data hubungan menggunakan SQL: Table.",
    standardPembelajaranEn:
      "2.1.3 Build relational databases and tables using SQL DDL (`CREATE DATABASE`, `CREATE TABLE`, data types, `PRIMARY KEY`, `FOREIGN KEY`, `ALTER`, `DROP`).",
    measuring:
      "Writing valid MySQL/SQL `CREATE DATABASE` and `CREATE TABLE` statements with `VARCHAR`, `INT`, `DECIMAL`, `DATE`, `NOT NULL`, `PRIMARY KEY`, and `FOREIGN KEY REFERENCES`.",
  },
  "f5-2.1.4": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.4 Menggunakan SQL untuk memanipulasi data seperti sisip/tambah, padam dan kemas kini.",
    standardPembelajaranEn:
      "2.1.4 Use SQL DML statements (`INSERT INTO ... VALUES`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`) to manipulate table records.",
    measuring:
      "Authoring accurate `INSERT INTO`, `UPDATE`, and `DELETE` SQL commands without omitting critical `WHERE` clauses.",
  },
  "f5-2.1.5": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.5 Menggunakan SQL SELECT untuk mendapatkan data semula dengan menggunakan GROUP BY dan ORDER BY.",
    standardPembelajaranEn:
      "2.1.5 Retrieve and organise relational data using `SELECT ... FROM ... WHERE ... GROUP BY ... ORDER BY ... ASC/DESC` (including multi-table joins).",
    measuring:
      "Ordering SQL clauses (`SELECT` → `FROM` → `WHERE` → `GROUP BY` → `ORDER BY`) and tracing grouped/sorted query results.",
  },
  "f5-2.1.6": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.6 Menggunakan fungsi AVG, SUM, MAX, MIN dan COUNT.",
    standardPembelajaranEn:
      "2.1.6 Apply SQL aggregate functions (`AVG`, `SUM`, `MAX`, `MIN`, `COUNT`) to summarise relational datasets.",
    measuring:
      "Computing exact numerical outputs of `COUNT`, `SUM`, `AVG`, `MAX`, and `MIN` queries (with and without `WHERE` / `GROUP BY`).",
  },
  "f5-2.1.7": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL",
    standardPembelajaranMs:
      "2.1.7 Membina pangkalan data hubungan dengan menggunakan SQL bagi menyelesaikan masalah.",
    standardPembelajaranEn:
      "2.1.7 Build and query a complete relational database in SQL from problem analysis and `3NF` design to DDL, DML, and reporting queries.",
    measuring:
      "Sequencing full SQL database solutions (ERD → 3NF → parent-first `CREATE TABLE` & `INSERT` → multi-table/aggregate `SELECT`).",
  },
  "f5-2.1": {
    standardKandungan: "2.1 Bahasa Pertanyaan Berstruktur: SQL (Mastery)",
    standardPembelajaranMs:
      "2.1.1 – 2.1.7 Penguasaan menyeluruh ERD, penormalan 3NF, SQL DDL (`CREATE TABLE`), DML (`INSERT`/`UPDATE`/`DELETE`), `GROUP BY`/`ORDER BY` dan fungsi agregat.",
    standardPembelajaranEn:
      "2.1.1 – 2.1.7 Integrated mastery of ERD, `3NF` normalisation, SQL table creation, data manipulation, `GROUP BY`/`ORDER BY`, and aggregate functions.",
    measuring:
      "End-to-end relational SQL engineering across schema normalisation, DDL constraints, DML safety, joins, grouping, and aggregates.",
  },

  // Bab 3.1 Bahasa Penskripan Klien (JavaScript)
  "f5-3.1.1": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.1 Menerangkan keperluan Bahasa Penskripan Klien dalam laman web.",
    standardPembelajaranEn:
      "3.1.1 Explain the role and need for client-side scripting (JavaScript `<script>`) alongside HTML structure and CSS presentation.",
    measuring:
      "Distinguishing browser-executed JavaScript interactivity and immediate input checks from HTML markup, CSS styling, and server processing.",
  },
  "f5-3.1.2": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.2 Menterjemah atur cara mudah yang diberi daripada Bahasa Penskripan Klien kepada carta alir (bubble sort, selection sort, binary search, max/min/mean, count, queue).",
    standardPembelajaranEn:
      "3.1.2 Translate client-side JavaScript programs into flowcharts for bubble sort, selection sort, binary search, max/min/mean, count, and queue.",
    measuring:
      "Mapping JavaScript loops, swap/comparison blocks, midpoint searches, accumulators, and FIFO queue operations to ordered flowchart steps.",
  },
  "f5-3.1.3": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.3 Menggunakan pemalar, pemboleh ubah dan jenis data yang berlainan dalam atur cara untuk melaksanakan bubble sort, selection sort, binary search, max/min/mean, count, queue.",
    standardPembelajaranEn:
      "3.1.3 Use constants (`const`), variables (`var`), and data types in JavaScript implementations of sort, search, max/min/mean, count, and queue (`push`/`shift`/`unshift`/`pop`).",
    measuring:
      "Tracing variable mutations, pass outputs, and array queue states across JavaScript algorithm implementations.",
  },
  "f5-3.1.4": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.4 Menggunakan struktur kawalan (jujukan, pilihan, ulangan) dalam atur cara.",
    standardPembelajaranEn:
      "3.1.4 Use sequential, selection (`if-else`, `switch-case`), and repetition (`for`, `while`, `do-while`) control structures in JavaScript.",
    measuring:
      "Tracing JavaScript conditional branches, loop counters, and `document.write()` outputs accurately.",
  },
  "f5-3.1.5": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.5 Menerangkan kelebihan standard library kepada pengatur cara.",
    standardPembelajaranEn:
      "3.1.5 Explain the advantages of using standard libraries (reusability, time savings, tested reliability, shorter/modular code).",
    measuring:
      "Identifying authentic software-engineering benefits of JavaScript standard library objects vs misconceptions.",
  },
  "f5-3.1.6": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.6 Menggunakan standard library dalam atur cara.",
    standardPembelajaranEn:
      "3.1.6 Apply JavaScript standard library objects and methods (`Math`, `Date`, `String`, `Number`, `Array`, `window`) in programs.",
    measuring:
      "Writing and tracing `Math.sqrt`/`pow`/`round`/`random`, `Date()`, string/array methods, and browser dialog calls.",
  },
  "f5-3.1.7": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.7 Meringkaskan atur cara dengan menggunakan: (i) procedure (ii) function.",
    standardPembelajaranEn:
      "3.1.7 Modularise JavaScript programs using `procedure` (`function` without `return`) and `function` (`function` returning a value via `return`).",
    measuring:
      "Distinguishing value-returning JavaScript functions from action-performing procedures, parameters, and arguments.",
  },
  "f5-3.1.8": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.8 Membina atur cara yang melibatkan penggunaan tatasusunan (array).",
    standardPembelajaranEn:
      "3.1.8 Build and trace JavaScript programs declaring, indexing (`0..length-1`), and iterating over arrays.",
    measuring:
      "Tracing 0-indexed JavaScript arrays, `.length`, element updates, and loop-based array aggregations.",
  },
  "f5-3.1.9": {
    standardKandungan: "3.1 Bahasa Penskripan Klien",
    standardPembelajaranMs:
      "3.1.9 Menghasilkan atur cara interaktif yang mengandungi pengisytiharan data, struktur kawalan, procedure dan function serta tatasusunan.",
    standardPembelajaranEn:
      "3.1.9 Build interactive HTML + JavaScript programs combining `<form>` inputs, events (`onclick`), control structures, subprograms, and arrays.",
    measuring:
      "Connecting DOM/form reads (`document.getElementById(...).value`), event handlers, functions/procedures, and array processing.",
  },
  "f5-3.1": {
    standardKandungan: "3.1 Bahasa Penskripan Klien (Mastery)",
    standardPembelajaranMs:
      "3.1.1 – 3.1.9 Penguasaan menyeluruh JavaScript merangkumi algoritma sort/search/queue, struktur kawalan, standard library, function/procedure dan tatasusunan interaktif.",
    standardPembelajaranEn:
      "3.1.1 – 3.1.9 Integrated mastery of client-side JavaScript algorithms, control structures, standard libraries, subprograms, arrays, and interactive forms.",
    measuring:
      "Synthesising JavaScript algorithm tracing, `Math`/`Date`/`Array` methods, modular functions, and DOM event interactivity.",
  },

  // Bab 3.2 Bahasa Penskripan Pelayan (PHP & MySQL)
  "f5-3.2.1": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.1 Menjelaskan fungsi laman web sebagai penghubung antara pengguna dengan sistem dalam rangkaian.",
    standardPembelajaranEn:
      "3.2.1 Explain how web pages connect users to networked server/database systems (static vs dynamic web pages, client-server request/response cycle).",
    measuring:
      "Distinguishing static client-rendered pages from dynamic server-side PHP/database request-response workflows.",
  },
  "f5-3.2.2": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.2 Menghasilkan dan menyimpan data dalam fail teks (.txt).",
    standardPembelajaranEn:
      "3.2.2 Create and write data to `.txt` files in PHP using `fopen()` (`w`/`a`), `fwrite()`/`fputs()`, and `fclose()`.",
    measuring:
      "Writing PHP file-output scripts and distinguishing overwrite mode `'w'` from append mode `'a'`.",
  },
  "f5-3.2.3": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.3 Menggunakan bahasa penskripan pelayan untuk membina laman web yang unik bagi setiap pengguna.",
    standardPembelajaranEn:
      "3.2.3 Use PHP superglobals (`$_POST`, `$_GET`, `$_SESSION` with `session_start()`, `$_COOKIE`) to personalise pages per user.",
    measuring:
      "Tracing PHP variables (`$nama`), string concatenation (`.`), `$_POST`/`$_GET` form payloads, and `$_SESSION` state across pages.",
  },
  "f5-3.2.4": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.4 Menggunakan data yang diimport daripada fail teks untuk menyelesaikan masalah.",
    standardPembelajaranEn:
      "3.2.4 Read and parse imported `.txt` data in PHP using `fopen(..., 'r')`, `fgets()`, `feof()`, `file()`, and `explode()`.",
    measuring:
      "Completing PHP file-reading loops (`while (!feof($f))`) and splitting delimited lines with `explode()`.",
  },
  "f5-3.2.5": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.5 Menggunakan data yang diimport daripada fail pangkalan data untuk menyelesaikan masalah.",
    standardPembelajaranEn:
      "3.2.5 Connect to MySQL (`mysqli_connect`) and process imported database records (`mysqli_query`, `mysqli_fetch_array`/`assoc`, CSV/SQL import).",
    measuring:
      "Writing `mysqli_connect(host, user, pass, db)` and iterating over query result sets in PHP.",
  },
  "f5-3.2.6": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.6 Melakukan pengesahsahihan (validation) pada data input daripada pengguna.",
    standardPembelajaranEn:
      "3.2.6 Validate user input in PHP (`empty()`, `isset()`, `is_numeric()`, `strlen()`, pattern/format checks) before processing or storing.",
    measuring:
      "Debugging missing/inverted PHP validation checks that allow blank fields, wrong lengths, or non-numeric data into the database.",
  },
  "f5-3.2.7": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.7 Membina (create), mengemas kini (update), membuat sandaran (backup) dan memulihkan (restore) pangkalan data.",
    standardPembelajaranEn:
      "3.2.7 Create, update, back up (`Export .sql`), and restore (`Import .sql`) MySQL databases via phpMyAdmin and PHP/SQL.",
    measuring:
      "Ordering database creation, record updating, `.sql` backup export, and `.sql` disaster-recovery import procedures.",
  },
  "f5-3.2.8": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.8 Melaksanakan beberapa bentuk pertanyaan (query) pangkalan data.",
    standardPembelajaranEn:
      "3.2.8 Execute filtered and keyword-search (`SELECT ... WHERE ... LIKE '%...%'`) database queries from PHP.",
    measuring:
      "Writing `mysqli_query($con, \"SELECT ...\")` search/filter queries and rendering result rows into HTML tables.",
  },
  "f5-3.2.9": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.9 Membina daftar (sign up) dan log masuk (login) pada laman web.",
    standardPembelajaranEn:
      "3.2.9 Build user registration (`INSERT INTO`) and login verification (`SELECT` + `mysqli_num_rows`) workflows in PHP & MySQL.",
    measuring:
      "Sequencing form submission, database connection, duplicate/credential checking, session creation, and page redirection.",
  },
  "f5-3.2.10": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan",
    standardPembelajaranMs:
      "3.2.10 Menghasilkan atur cara yang dapat mengesahkan pengguna dan mengemas kini data dalam pangkalan data.",
    standardPembelajaranEn:
      "3.2.10 Authenticate logged-in users via PHP sessions and safely execute `UPDATE ... SET ... WHERE` database updates.",
    measuring:
      "Catching missing `session_start()`, unguarded unauthorized access, SQL quote/column typos, and missing `WHERE` clauses in PHP update scripts.",
  },
  "f5-3.2": {
    standardKandungan: "3.2 Bahasa Penskripan Pelayan (Mastery)",
    standardPembelajaranMs:
      "3.2.1 – 3.2.10 Penguasaan menyeluruh PHP & MySQL merangkumi fail teks, sesi pengguna, pengesahsahihan input, sandaran/pemulihan, pendaftaran/log masuk dan kemas kini data.",
    standardPembelajaranEn:
      "3.2.1 – 3.2.10 Integrated mastery of server-side PHP file I/O, sessions, validation, MySQL backup/restore, authentication, and CRUD queries.",
    measuring:
      "Synthesising end-to-end PHP + MySQL server scripting, input validation, session security, and database operations.",
  },

  // Bab 3.3 Laman Web Interaktif
  "f5-3.3.1": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.1 Mengkaji dan merumus prinsip reka bentuk laman web dari sudut kesesuaian pengguna dan tujuan laman web.",
    standardPembelajaranEn:
      "3.3.1 Evaluate and apply web design principles (user suitability, site purpose, navigation, typography, colour contrast, visual balance).",
    measuring:
      "Classifying effective vs poor web design choices across target audience, navigation clarity, typography, and colour harmony.",
  },
  "f5-3.3.2": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.2 Mereka bentuk kerangka aplikasi yang akan dibangunkan.",
    standardPembelajaranEn:
      "3.3.2 Design web application navigation structures (hierarchical, linear, network/web) and wireframe/storyboard layouts.",
    measuring:
      "Ordering web framework planning steps and matching site structures to user navigation flows.",
  },
  "f5-3.3.3": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.3 Membina laman web mudah dengan menggunakan Hypertext Markup Language (HTML) yang mengandungi frame, header, paragraph dan image.",
    standardPembelajaranEn:
      "3.3.3 Build web pages in HTML using `frameset`/`frame`/`iframe`, headings (`<h1>`–`<h6>`), paragraphs (`<p>`), images (`<img src>`), links, and tables.",
    measuring:
      "Completing valid HTML tags and attributes (`src`, `href`, `cols`/`rows`, `<h1>`, `<p>`) accurately.",
  },
  "f5-3.3.4": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.4 Menggunakan Cascading Style Sheets (CSS) untuk menggayakan text, font, background, tables, borders dan position.",
    standardPembelajaranEn:
      "3.3.4 Style web elements using inline, internal/embedded, and external CSS across text, font, background, tables, borders, and positioning.",
    measuring:
      "Matching CSS properties (`font-family`, `background-color`, `border`, `text-align`, `position`) and selector/inclusion methods (`<link rel=\"stylesheet\">`, `<style>`, `style=\"...\"`).",
  },
  "f5-3.3.5": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.5 Menggunakan bahasa penskripan klien untuk membina laman web pengguna yang interaktif mengandungi fitur berikut: (i) Pengesahan data (ii) Butang pilihan (iii) Kotak popup.",
    standardPembelajaranEn:
      "3.3.5 Build interactive client-side web features in HTML/JavaScript: form data validation, choice controls (`radio`, `checkbox`, `select`), and popup boxes (`alert`, `confirm`, `prompt`).",
    measuring:
      "Writing JavaScript form validation (`onsubmit`), radio/select handlers, and distinguishing `alert()`, `confirm()`, and `prompt()` return values.",
  },
  "f5-3.3.6": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.6 Menggunakan bahasa penskripan pelayan untuk membina laman web yang boleh mencapai dan mengemas kini data dalam pangkalan data.",
    standardPembelajaranEn:
      "3.3.6 Build server-side PHP web pages that retrieve, display, edit (`Kemaskini.php`), and delete (`Padam.php`) records in a MySQL database.",
    measuring:
      "Assembling multi-page PHP CRUD flows passing record primary keys via URL/form parameters to load and `UPDATE`/`DELETE` target rows.",
  },
  "f5-3.3.7": {
    standardKandungan: "3.3 Laman Web Interaktif",
    standardPembelajaranMs:
      "3.3.7 Menghasilkan sebuah laman web interaktif untuk kegunaan pengguna dan pentadbir sistem bagi menyelesaikan masalah.",
    standardPembelajaranEn:
      "3.3.7 Produce a complete role-based interactive web application serving both regular users and system administrators.",
    measuring:
      "Ordering full-stack web system architecture (role-based login → user vs admin modules → HTML/CSS/JS front-end + PHP/MySQL back-end + logout).",
  },
  "f5-3.3": {
    standardKandungan: "3.3 Laman Web Interaktif (Mastery)",
    standardPembelajaranMs:
      "3.3.1 – 3.3.7 Penguasaan menyeluruh reka bentuk laman web, HTML, CSS, interaktiviti JavaScript (pengesahan/butang pilihan/popup) serta sistem web PHP & MySQL pengguna/pentadbir.",
    standardPembelajaranEn:
      "3.3.1 – 3.3.7 Integrated mastery of web design principles, wireframing, HTML, CSS, interactive JavaScript widgets/popups, and full-stack PHP/MySQL applications.",
    measuring:
      "Synthesising HTML markup, CSS styling, client-side validation/popups, and role-based PHP/MySQL CRUD workflows.",
  },
};

export const SKILL_DESCRIPTIONS: Record<Skill, string> = {
  recall: "Recall — Retrieve exact terminology, symbol, or rule from memory",
  understand: "Understand — Classify concepts, compare formats, or explain why a rule holds",
  apply: "Apply — Execute a calculation, conversion, or structural construction",
  trace: "Trace — Mentally step through code/markup and predict exact output",
  debug: "Debug — Locate, classify, and correct a syntax, runtime, or logic defect",
  analyse: "Analyse — Decompose a novel scenario, spot boundary cases, or evaluate design trade-offs",
};

export function standardForCheckpoint(cp: Checkpoint): LearningStandard {
  return (
    FORM1_STANDARDS[cp.id] ??
    FORM2_STANDARDS[cp.id] ??
    FORM3_STANDARDS[cp.id] ??
    FORM4_STANDARDS[cp.id] ??
    FORM5_STANDARDS[cp.id] ?? {
      standardKandungan: `${cp.code} ${cp.titleMs}`,
      standardPembelajaranMs: `${cp.code} ${cp.titleMs}`,
      standardPembelajaranEn: `${cp.code} ${cp.title}`,
      measuring: cp.objective,
    }
  );
}

/** Human-readable answer key for any item kind (for Teacher's Guide & Question Bank Studio). */
/**
 * The other accepted orders of an order item, written with the authored step
 * numbers, e.g. "2-1-3-4, 1-2-4-3". Empty when only the authored order counts.
 */
export function orderAlternativesLabel(item: Extract<Item, { kind: "order" }>): string {
  return (item.altOrders ?? [])
    .map((alt) => alt.map((id) => item.steps.findIndex((s) => s.id === id) + 1).join("-"))
    .join(", ");
}

export function formatItemAnswerKey(item: Item): string {
  switch (item.kind) {
    case "mcq": {
      const idx = item.options.findIndex((o) => o.id === item.answer);
      const letter = idx >= 0 ? String.fromCharCode(65 + idx) : "?";
      const opt = item.options.find((o) => o.id === item.answer);
      return `Option ${letter}: ${opt?.text ?? item.answer}`;
    }
    case "multi": {
      const set = new Set(item.answer);
      return item.options
        .map((o, i) => (set.has(o.id) ? `${String.fromCharCode(65 + i)}) ${o.text}` : null))
        .filter(Boolean)
        .join("  •  ");
    }
    case "order": {
      const key = item.steps.map((s, i) => `${i + 1}. ${s.text}`).join(" → ");
      const alts = orderAlternativesLabel(item);
      return alts ? `${key}  (also correct: ${alts})` : key;
    }
    case "match":
      return item.pairs.map((p) => `${p.left}  =  ${p.right}`).join("  |  ");
    case "sort":
      return item.buckets
        .map(
          (b) =>
            `[${b.label}]: ${item.cards
              .filter((c) => c.bucket === b.id)
              .map((c) => c.text)
              .join("; ")}`,
        )
        .join("   ");
    case "input":
      // A Boolean expression can be typed in dozens of equal ways: show the first few.
      return `Accepted: ${(item.accept.length > 8 ? item.accept.slice(0, 4) : item.accept).join("  or  ")}${
        item.accept.length > 8 ? `  (+${item.accept.length - 4} other ways to write it)` : ""
      }${item.caseSensitive ? "  (case must match)" : ""}`;
    case "bug":
      return `Line ${item.answer + 1}: ${item.lines[item.answer]}`;
    case "binary": {
      const bin = item.target.toString(2).padStart(item.bits, "0");
      return `${bin}₂  (= ${item.target}₁₀ across ${item.bits} bits)`;
    }
  }
}

/** Extract every diagnostic misconception probe embedded in an item's distractors/traps. */
export function extractItemTraps(
  item: Item,
  misconceptions: Record<string, string>,
): Array<{ trigger: string; tag: string; meaning: string }> {
  const out: Array<{ trigger: string; tag: string; meaning: string }> = [];
  const push = (trigger: string, tag?: string) => {
    if (!tag) return;
    out.push({
      trigger,
      tag,
      meaning: misconceptions[tag] ?? tag,
    });
  };
  switch (item.kind) {
    case "mcq":
    case "multi":
      item.options.forEach((o, i) =>
        push(`Option ${String.fromCharCode(65 + i)} ("${o.text}")`, o.misconception),
      );
      break;
    case "order":
      push("Wrong step sequence", item.misconception);
      break;
    case "sort":
      for (const c of item.cards) {
        if (c.misconception) {
          push(`Misplacing "${c.text}"`, c.misconception);
        }
      }
      break;
    case "input":
      for (const t of item.traps ?? []) {
        push(`Typing "${t.answer}"`, t.misconception);
      }
      break;
    case "bug":
      for (const [ln, tag] of Object.entries(item.lineTraps ?? {})) {
        push(`Picking Line ${Number(ln) + 1}`, tag);
      }
      break;
    default:
      break;
  }
  return out;
}

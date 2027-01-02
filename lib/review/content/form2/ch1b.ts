import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "hex-letter-offbyone":
    "Tersilap nilai abjad perenambelasan (contohnya menganggap A = 11 atau F = 16, sedangkan A = 10, B = 11, C = 12, D = 13, E = 14 dan F = 15).",
  "hex-allows-g":
    "Menganggap abjad G atau nilai baki 16 wujud sebagai satu digit tunggal dalam Sistem Asas 16.",
  "hex-keep-raw-10to15":
    "Menulis baki 10 hingga 15 secara terus sebagai dua angka perpuluhan (contohnya menulis baki 12 sebagai `12` dan bukannya `C`).",
  "hex-rem-topdown":
    "Membaca baki pembahagian dengan 16 dari atas ke bawah dan bukannya dari bawah ke atas.",
  "hex-place-wrong":
    "Menggunakan kuasa 8 atau kuasa 10 dan bukannya nilai tempat kuasa enam belas (16⁰ = 1, 16¹ = 16, 16² = 256, 16³ = 4096).",
  "hex-group-3bits":
    "Membahagikan nombor perduaan kepada kumpulan 3 bit (kaedah perlapanan) dan bukannya kumpulan 4 bit untuk nombor perenambelasan.",
  "hex-drop-mid-zeros":
    "Membuang sifar pendahulu pada kumpulan 4 bit di bahagian tengah/kanan apabila menukar digit perenambelasan kepada perduaan.",
  "hex-space-ignored":
    "Melupakan bahawa ruang kosong (`' '`) ialah satu aksara ASCII bernilai `32₁₀` (`20₁₆`) dalam mesej teks.",
  "hex-letters-invalid":
    "Menyangka abjad A hingga F bukan digit sah dalam Sistem Asas 16, sedangkan A hingga F mewakili nilai 10 hingga 15.",
  "hex-group-from-left":
    "Mengumpulkan empat digit perduaan bermula dari sebelah kiri dan bukannya bermula dari kanan (bit paling kurang bererti).",
  "oct-place-base10":
    "Menggunakan nilai tempat perpuluhan (1, 10, 100, 1000) atau perduaan (1, 2, 4, 8) dan bukannya kuasa lapan (1, 8, 64, 512, 4096).",
  "bin-weights-reversed":
    "Membaca nilai tempat nombor perduaan dari kiri ke kanan sebagai 1, 2, 4, 8… dan bukannya dari kanan ke kiri (2⁰ berada di paling kanan).",
};

export const checkpoints: Checkpoint[] = [
  {
    id: "f2-1.2.1",
    code: "1.2.1",
    title: "Perbezaan Nombor Perenambelasan dan Perpuluhan",
    titleMs: "Perbezaan antara Nombor Perenambelasan dan Nombor Perpuluhan",
    game: "odd-one-out",
    objective:
      "Membezakan sistem nombor perenambelasan (Asas 16 / heksadesimal) dengan sistem nombor perpuluhan dari segi simbol digit 0–9 dan A–F, nilai tempat kuasa 16 serta turutan pembilangan.",
    draw: 10,
    items: [
      {
        id: "f2-1.2.1-q01",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada pernyataan berikut adalah BENAR mengenai Sistem Nombor Perenambelasan. Pilih SATU pernyataan yang GANJIL (tidak benar).",
        options: [
          { id: "a", text: "Menggunakan abjad A hingga G bagi mewakili nilai 10 hingga 16" },
          { id: "b", text: "Juga dikenali sebagai Sistem Asas 16 atau sistem nombor heksadesimal" },
          { id: "c", text: "Ditandakan dengan subskrip 16 pada hujung nombor seperti 401₁₆" },
          { id: "d", text: "Nilai tempatnya ialah 1, 16, 256, 4096 dan seterusnya", misconception: "hex-place-wrong" },
        ],
        answer: "a",
        explanation:
          "Sistem perenambelasan mempunyai 16 simbol iaitu digit 0–9 dan enam abjad A–F (mewakili 10–15). Abjad G tidak wujud dalam Asas 16.",
      },
      {
        id: "f2-1.2.1-q02",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara padanan abjad perenambelasan dan nilai perpuluhan berikut, yang manakah TIDAK SEPADAN (ganjil)?",
        options: [
          { id: "a", text: "E = 15" },
          { id: "b", text: "A = 10", misconception: "hex-letter-offbyone" },
          { id: "c", text: "C = 12" },
          { id: "d", text: "F = 15", misconception: "hex-letter-offbyone" },
        ],
        answer: "a",
        explanation:
          "Dalam sistem perenambelasan: A=10, B=11, C=12, D=13, E=14 dan F=15. Maka padanan E = 15 adalah salah.",
      },
      {
        id: "f2-1.2.1-q03",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Tiga daripada nombor berikut ialah perwakilan SAH dalam sistem perenambelasan. Pilih SATU yang TIDAK SAH.",
        options: [
          { id: "a", text: "3G8₁₆" },
          { id: "b", text: "F9A₁₆", misconception: "hex-letters-invalid" },
          { id: "c", text: "10E₁₆", misconception: "hex-letters-invalid" },
          { id: "d", text: "BEEF₁₆", misconception: "hex-letters-invalid" },
        ],
        answer: "a",
        explanation:
          "`3G8₁₆` tidak sah kerana aksara `G` berada di luar julat simbol sah (0–9 dan A–F).",
      },
      {
        id: "f2-1.2.1-q04",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apabila kita membilang secara menaik dalam sistem nombor perenambelasan, apakah nombor selepas `9₁₆` dan apakah nombor selepas `F₁₆`?",
        options: [
          { id: "a", text: "Selepas 9₁₆ ialah A₁₆, dan selepas F₁₆ ialah 10₁₆" },
          { id: "b", text: "Selepas 9₁₆ ialah 10₁₆, dan selepas F₁₆ ialah G₁₆", misconception: "hex-allows-g" },
          { id: "c", text: "Selepas 9₁₆ ialah A₁₆, dan selepas F₁₆ ialah 16₁₆", misconception: "hex-letter-offbyone" },
          { id: "d", text: "Selepas 9₁₆ ialah B₁₆, dan selepas F₁₆ ialah 20₁₆" },
        ],
        answer: "a",
        explanation:
          "Urutan pembilangan perenambelasan ialah 0..9, A, B, C, D, E, F, kemudian nilai tempat sa kembali ke 0 menjadi 10₁₆ (= 16₁₀).",
      },
      {
        id: "f2-1.2.1-q05",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berdasarkan Jadual 1.7 buku teks bagi nombor `401₁₆`, berapakah nilai bagi digit `4`?",
        options: [
          { id: "a", text: "1024 (4 × 16²)" },
          { id: "b", text: "400 (4 × 10²)", misconception: "hex-place-wrong" },
          { id: "c", text: "64 (4 × 16¹)", misconception: "hex-place-wrong" },
          { id: "d", text: "256 (1 × 16²)" },
        ],
        answer: "a",
        explanation:
          "Digit 4 berada pada nilai tempat 16² = 256. Maka 4 × 256 = 1024, dan jumlah nilai `401₁₆` ialah 1024 + 0 + 1 = 1025₁₀.",
      },
      {
        id: "f2-1.2.1-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah nombor perenambelasan sejurus selepas `1F₁₆`?",
        options: [
          { id: "a", text: "20₁₆" },
          { id: "b", text: "1G₁₆", misconception: "hex-allows-g" },
          { id: "c", text: "110₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "2A₁₆" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab `F` ialah simbol terbesar (15), menambah 1 pada `1F₁₆` menjadikan tempat sa `0` dan tempat enam belasan bertambah 1 menjadi `20₁₆`.",
      },
      {
        id: "f2-1.2.1-q07",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih DUA nilai tempat yang wujud dalam Sistem Nombor Perenambelasan.",
        options: [
          { id: "a", text: "256 (iaitu 16²)" },
          { id: "b", text: "4096 (iaitu 16³)" },
          { id: "c", text: "64 (sebagai kuasa 16)", misconception: "hex-place-wrong" },
          { id: "d", text: "100 (sebagai kuasa 16)", misconception: "hex-place-wrong" },
          { id: "e", text: "512 (sebagai kuasa 16)", misconception: "hex-place-wrong" },
        ],
        answer: ["a", "b"],
        explanation:
          "Nilai tempat perenambelasan ialah 16⁰ = 1, 16¹ = 16, 16² = 256 dan 16³ = 4096. Nilai 64 dan 512 ialah kuasa 8 (perlapanan).",
      },
      {
        id: "f2-1.2.1-q08",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih DUA sebab mengapa abjad `A` hingga `F` digunakan dalam sistem nombor perenambelasan.",
        options: [
          { id: "a", text: "Untuk mewakili nilai 10 hingga 15 menggunakan satu simbol tunggal pada satu nilai tempat" },
          { id: "b", text: "Untuk mengelakkan kekeliruan sekiranya nilai seperti 12 ditulis sebagai dua digit `1` dan `2` yang membawa maksud `1×16 + 2`" },
          { id: "c", text: "Kerana komputer tidak dapat memaparkan angka 0 hingga 9" },
          { id: "d", text: "Untuk mewakili nilai 11 hingga 16 dalam pengiraan", misconception: "hex-letter-offbyone" },
        ],
        answer: ["a", "b"],
        explanation:
          "Setiap kedudukan nilai tempat perenambelasan mesti diwakili oleh satu aksara tunggal; jika 12 ditulis sebagai `12₁₆`, nilainya berubah menjadi 18₁₀!",
      },
      {
        id: "f2-1.2.1-q09",
        kind: "multi",
        skill: "apply",
        prompt:
          "Pilih TIGA persamaan nilai yang BETUL antara sistem perenambelasan dan sistem perpuluhan.",
        options: [
          { id: "a", text: "B₁₆ = 11₁₀" },
          { id: "b", text: "D₁₆ = 13₁₀" },
          { id: "c", text: "10₁₆ = 16₁₀" },
          { id: "d", text: "A₁₆ = 11₁₀", misconception: "hex-letter-offbyone" },
          { id: "e", text: "F₁₆ = 16₁₀", misconception: "hex-letter-offbyone" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "A=10, B=11, C=12, D=13, E=14, F=15, manakala 10₁₆ = (1 × 16) + 0 = 16₁₀.",
      },
      {
        id: "f2-1.2.1-q10",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih DUA kegunaan utama sistem nombor perenambelasan dalam dunia pengkomputeran yang dinyatakan dalam buku teks.",
        options: [
          { id: "a", text: "Mewakili kod warna model RGB (format `#RRGGBB`) pada laman sesawang dan perisian penyuntingan imej" },
          { id: "b", text: "Memaparkan kandungan alamat lokasi ingatan komputer dan meringkaskan kod perduaan dengan sangat padat" },
          { id: "c", text: "Mengira faedah tahunan akaun simpanan di kaunter bank" },
          { id: "d", text: "Menggantikan gelombang bunyi analog tanpa pendigitalan" },
        ],
        answer: ["a", "b"],
        explanation:
          "Buku teks menerangkan penggunaan perenambelasan bagi kod warna `#RRGGBB` serta perwakilan alamat lokasi ingatan dalam bahasa himpunan.",
      },
      {
        id: "f2-1.2.1-q11",
        kind: "multi",
        skill: "apply",
        prompt:
          "Pilih DUA turutan pembilangan menaik nombor perenambelasan yang BETUL.",
        options: [
          { id: "a", text: "8₁₆, 9₁₆, A₁₆, B₁₆" },
          { id: "b", text: "E₁₆, F₁₆, 10₁₆, 11₁₆" },
          { id: "c", text: "8₁₆, 9₁₆, 10₁₆, A₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "E₁₆, F₁₆, G₁₆, H₁₆", misconception: "hex-allows-g" },
        ],
        answer: ["a", "b"],
        explanation:
          "Dalam Asas 16, selepas 9 ialah A..F, dan selepas F ialah 10₁₆, 11₁₆..",
      },
      {
        id: "f2-1.2.1-q12",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Bandingkan `25₁₀` dan `25₁₆`. Pilih DUA pernyataan yang BENAR.",
        options: [
          { id: "a", text: "Nilai `25₁₆` bersamaan `(2 × 16) + 5 = 37₁₀`" },
          { id: "b", text: "`25₁₆` mempunyai nilai kuantiti yang lebih besar daripada `25₁₀`" },
          { id: "c", text: "Kedua-duanya mewakili kuantiti yang sama iaitu dua puluh lima", misconception: "hex-place-wrong" },
          { id: "d", text: "`25₁₆` tidak sah kerana tidak mengandungi huruf A–F" },
        ],
        answer: ["a", "b"],
        explanation:
          "Nombor perenambelasan boleh terdiri daripada digit 0–9 sahaja seperti `25₁₆`, tetapi nilai tempat digit 2 ialah 16¹ (32 + 5 = 37₁₀ > 25₁₀).",
      },
      {
        id: "f2-1.2.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Tiga daripada berikut ialah kegunaan sistem nombor perenambelasan. Pilih SATU yang GANJIL.",
        options: [
          { id: "a", text: "Mengira wang di bank setiap hari" },
          { id: "b", text: "Membantu komputer menyimpan data dengan efisien" },
          { id: "c", text: "Mewakili warna pada alatan digital" },
          { id: "d", text: "Membangunkan asas sistem mikropemproses" },
        ],
        answer: "a",
        explanation: "Wang dikira dengan sistem nombor perpuluhan. Sistem perenambelasan pula digunakan untuk penyimpanan data yang efisien, warna digital dan pembangunan sistem mikropemproses.",
      },
      {
        id: "f2-1.2.1-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Sistem nombor perenambelasan digunakan untuk pembangunan asas sistem yang manakah?",
        options: [
          { id: "a", text: "Sistem perbankan harian" },
          { id: "b", text: "Sistem mikropemproses" },
          { id: "c", text: "Sistem perpustakaan" },
          { id: "d", text: "Sistem jadual waktu sekolah" },
        ],
        answer: "b",
        explanation: "Sistem nombor perenambelasan digunakan untuk pembangunan asas sistem mikropemproses. Mesej ralat tentang lokasi ingatan juga ditunjukkan dalam perenambelasan.",
      },
      {
        id: "f2-1.2.1-q15",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA sebab sistem nombor perenambelasan digunakan dalam pengkomputeran.",
        options: [
          { id: "a", text: "Difahami terus oleh komputer tanpa perduaan" },
          { id: "b", text: "Mudah ditukar kepada perduaan dan sebaliknya" },
          { id: "c", text: "Hanya menggunakan sepuluh digit", misconception: "hex-letters-invalid" },
          { id: "d", text: "Membolehkan data disimpan dengan efisien" },
          { id: "e", text: "Nilai tempatnya sama dengan perpuluhan", misconception: "hex-place-wrong" },
        ],
        answer: ["b", "d"],
        explanation: "Sistem perenambelasan dipilih kerana mudah saling bertukar dengan perduaan dan membolehkan data disimpan dengan efisien. Komputer tetap memproses nombor perduaan.",
      },
      {
        id: "f2-1.2.1-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Merah, hijau dan biru masing-masing mempunyai 256 varian. Pengiraan manakah memberikan jumlah semua warna RGB?",
        options: [
          { id: "a", text: "256 + 256 + 256" },
          { id: "b", text: "256 × 3 × 16" },
          { id: "c", text: "16 × 16 × 16" },
          { id: "d", text: "256 × 256 × 256" },
        ],
        answer: "d",
        explanation: "Setiap varian merah boleh digabungkan dengan setiap varian hijau dan biru. Maka 256 × 256 × 256 melebihi 16 juta warna.",
      },
      {
        id: "f2-1.2.1-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "Istilah bahasa Inggeris manakah yang setara dengan sistem nombor perenambelasan?",
        options: [
          { id: "a", text: "Octal numbering system" },
          { id: "b", text: "Hexadecimal numbering system" },
          { id: "c", text: "Decimal numbering system" },
          { id: "d", text: "Binary numbering system" },
        ],
        answer: "b",
        explanation: "Hexadecimal bermaksud enam belas, iaitu Sistem Asas 16. Dalam bahasa Melayu, sistem ini juga disebut heksadesimal.",
      },
      {
        id: "f2-1.2.1-q18",
        kind: "multi",
        skill: "apply",
        prompt: "Pilih SEMUA nombor yang sah dalam Sistem Asas 16.",
        options: [
          { id: "a", text: "7E₁₆" },
          { id: "b", text: "G4₁₆", misconception: "hex-allows-g" },
          { id: "c", text: "990₁₆" },
          { id: "d", text: "1H5₁₆" },
          { id: "e", text: "CAD₁₆" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Digit yang sah ialah 0 hingga 9 dan A hingga F. Nombor tanpa abjad seperti 990₁₆ juga sah, tetapi G dan H tidak wujud dalam Sistem Asas 16.",
      },
      {
        id: "f2-1.2.1-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Berapakah nilai digit `B` dalam nombor `B3₁₆`?",
        options: [
          { id: "a", text: "88", misconception: "hex-place-wrong" },
          { id: "b", text: "110", misconception: "hex-place-wrong" },
          { id: "c", text: "192", misconception: "hex-letter-offbyone" },
          { id: "d", text: "176" },
        ],
        answer: "d",
        explanation: "B mewakili 11 dan berada pada nilai tempat 16. Maka nilainya 11 × 16 = 176.",
      },
      {
        id: "f2-1.2.1-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Tiga daripada nombor berikut mempunyai nilai yang sama. Pilih SATU yang GANJIL.",
        options: [
          { id: "a", text: "32₁₆" },
          { id: "b", text: "20₁₆" },
          { id: "c", text: "32₁₀" },
          { id: "d", text: "40₈" },
        ],
        answer: "a",
        explanation: "20₁₆ = 2 × 16 = 32₁₀ dan 40₈ = 4 × 8 = 32₁₀. Tetapi 32₁₆ = (3 × 16) + 2 = 50₁₀.",
      },
      {
        id: "f2-1.2.1-q21",
        kind: "order",
        skill: "apply",
        prompt: "Susun nombor perenambelasan ini daripada yang paling **kecil** kepada yang paling **besar**.",
        steps: [
          { id: "s1", text: "9₁₆" },
          { id: "s2", text: "B₁₆" },
          { id: "s3", text: "F₁₆" },
          { id: "s4", text: "10₁₆" },
          { id: "s5", text: "1A₁₆" },
        ],
        explanation: "B₁₆ = 11, F₁₆ = 15, 10₁₆ = 16 dan 1A₁₆ = 26. Selepas F₁₆, nombor seterusnya ialah 10₁₆.",
      },
    ],
  },

  {
    id: "f2-1.2.2-i",
    code: "1.2.2(i)",
    title: "Penukaran Perpuluhan kepada Perenambelasan",
    titleMs: "Penukaran Nombor Perpuluhan kepada Nombor Perenambelasan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perpuluhan kepada nombor perenambelasan menggunakan kaedah bahagi dengan 16 dan menukarkan baki 10–15 kepada abjad A–F.",
    draw: 10,
    items: [
      {
        id: "f2-1.2.2-i-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `45₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip, contoh: `2F`)",
        accept: ["2D", "2d"],
        traps: [
          { answer: "213", misconception: "hex-keep-raw-10to15" },
          { answer: "D2", misconception: "hex-rem-topdown" },
          { answer: "2C", misconception: "hex-letter-offbyone" },
        ],
        explanation:
          "45 ÷ 16 = 2 baki 13 (D); 2 ÷ 16 = 0 baki 2. Baca baki dari bawah ke atas = 2D₁₆.",
      },
      {
        id: "f2-1.2.2-i-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `175₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["AF", "af"],
        traps: [
          { answer: "1015", misconception: "hex-keep-raw-10to15" },
          { answer: "FA", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "175 ÷ 16 = 10 baki 15 (F); 10 ÷ 16 = 0 baki 10 (A). Baca dari bawah ke atas = AF₁₆.",
      },
      {
        id: "f2-1.2.2-i-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `255₁₀` (nilai maksimum satu saluran warna RGB) kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["FF", "ff"],
        traps: [
          { answer: "1515", misconception: "hex-keep-raw-10to15" },
          { answer: "EE", misconception: "hex-letter-offbyone" },
        ],
        explanation:
          "255 ÷ 16 = 15 baki 15 (F); 15 ÷ 16 = 0 baki 15 (F) → FF₁₆.",
      },
      {
        id: "f2-1.2.2-i-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `256₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["100"],
        traps: [
          { answer: "FF", misconception: "hex-letter-offbyone" },
          { answer: "001", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "256 ÷ 16 = 16 baki 0; 16 ÷ 16 = 1 baki 0; 1 ÷ 16 = 0 baki 1 → 100₁₆ (kerana 1 × 16² = 256).",
      },
      {
        id: "f2-1.2.2-i-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `492₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["1EC", "1ec"],
        traps: [
          { answer: "CE1", misconception: "hex-rem-topdown" },
          { answer: "11412", misconception: "hex-keep-raw-10to15" },
        ],
        explanation:
          "492 ÷ 16 = 30 baki 12 (C); 30 ÷ 16 = 1 baki 14 (E); 1 ÷ 16 = 0 baki 1 → 1EC₁₆.",
      },
      {
        id: "f2-1.2.2-i-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `934₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["3A6", "3a6"],
        traps: [
          { answer: "6A3", misconception: "hex-rem-topdown" },
          { answer: "3106", misconception: "hex-keep-raw-10to15" },
        ],
        explanation:
          "934 ÷ 16 = 58 baki 6; 58 ÷ 16 = 3 baki 10 (A); 3 ÷ 16 = 0 baki 3 → 3A6₁₆.",
      },
      {
        id: "f2-1.2.2-i-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `60₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["3C", "3c"],
        traps: [
          { answer: "312", misconception: "hex-keep-raw-10to15" },
          { answer: "C3", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "60 ÷ 16 = 3 baki 12 (C); 3 ÷ 16 = 0 baki 3 → 3C₁₆.",
      },
      {
        id: "f2-1.2.2-i-q08",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `3003₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["BBB", "bbb"],
        traps: [{ answer: "111111", misconception: "hex-keep-raw-10to15" }],
        explanation:
          "3003 ÷ 16 = 187 baki 11 (B); 187 ÷ 16 = 11 baki 11 (B); 11 ÷ 16 = 0 baki 11 (B) → BBB₁₆.",
      },
      {
        id: "f2-1.2.2-i-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa menukarkan `188₁₀` kepada nombor perenambelasan, Mei memperoleh:\n`188 ÷ 16 = 11 baki 12`\n`11 ÷ 16 = 0 baki 11`\nApakah jawapan akhir yang betul?",
        options: [
          { id: "a", text: "BC₁₆" },
          { id: "b", text: "CB₁₆", misconception: "hex-rem-topdown" },
          { id: "c", text: "1112₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "AB₁₆", misconception: "hex-letter-offbyone" },
        ],
        answer: "a",
        explanation:
          "Baki 11 = B dan baki 12 = C. Membaca baki dari bawah ke atas menghasilkan BC₁₆.",
      },
      {
        id: "f2-1.2.2-i-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah persamaan utama antara kaedah penukaran nombor perpuluhan kepada perlapanan dengan penukaran nombor perpuluhan kepada perenambelasan?",
        options: [
          { id: "a", text: "Kedua-duanya membahagi berulang dengan asas sasaran dan membaca baki dari bawah ke atas" },
          { id: "b", text: "Kedua-duanya menukarkan baki 8 dan 9 kepada abjad A dan B sebelum dibaca", misconception: "hex-letter-offbyone" },
          { id: "c", text: "Kedua-duanya membaca hasil bahagi, bukannya baki, dari atas ke bawah" },
          { id: "d", text: "Kedua-duanya mendarab setiap digit dengan 16 mengikut nilai tempat" },
        ],
        answer: "a",
        explanation:
          "Struktur algoritmanya sama (bahagi berulang dengan asas sasaran, 8 atau 16, sehingga hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas); perbezaannya pada pembahagi (8 lwn 16) dan perwakilan baki 10–15 sebagai A–F.",
      },
      {
        id: "f2-1.2.2-i-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah hasil penukaran `1000₁₀` kepada nombor perenambelasan?",
        options: [
          { id: "a", text: "3E8₁₆" },
          { id: "b", text: "8E3₁₆", misconception: "hex-rem-topdown" },
          { id: "c", text: "3148₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "3F8₁₆", misconception: "hex-letter-offbyone" },
        ],
        answer: "a",
        explanation:
          "1000 ÷ 16 = 62 baki 8; 62 ÷ 16 = 3 baki 14 (E); 3 ÷ 16 = 0 baki 3 → 3E8₁₆.",
      },
      {
        id: "f2-1.2.2-i-q12",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Jika suatu pembahagian dengan 16 menghasilkan baki `14`, apakah simbol yang wajib ditulis?",
        options: [
          { id: "a", text: "E" },
          { id: "b", text: "D", misconception: "hex-letter-offbyone" },
          { id: "c", text: "F", misconception: "hex-letter-offbyone" },
          { id: "d", text: "14", misconception: "hex-keep-raw-10to15" },
        ],
        answer: "a",
        explanation:
          "10=A, 11=B, 12=C, 13=D, 14=E, 15=F.",
      },
      {
        id: "f2-1.2.2-i-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Sofea mendapat `9B₁₆` bagi `155₁₀`. Pengiraan manakah yang betul untuk menyemak jawapannya?",
        options: [
          { id: "a", text: "(9 × 16) + (12 × 1)", misconception: "hex-letter-offbyone" },
          { id: "b", text: "(9 × 10) + (11 × 1)", misconception: "hex-place-wrong" },
          { id: "c", text: "(9 × 16) + (11 × 1)" },
          { id: "d", text: "(9 × 8) + (11 × 1)", misconception: "hex-place-wrong" },
        ],
        answer: "c",
        explanation: "Darabkan setiap digit dengan nilai tempat Asas 16 dan jumlahkan: 144 + 11 = 155. Hasilnya sama dengan nombor asal.",
      },
      {
        id: "f2-1.2.2-i-q14",
        kind: "input",
        skill: "apply",
        prompt: "Sebuah bas membawa `30₁₀` orang penumpang. Berapakah bilangan penumpang itu dalam Sistem Asas 16?",
        accept: ["1E"],
        inputMode: "text",
        traps: [
          { answer: "E1", misconception: "hex-rem-topdown" },
          { answer: "114", misconception: "hex-keep-raw-10to15" },
          { answer: "1D", misconception: "hex-letter-offbyone" },
        ],
        explanation: "30 ÷ 16 = 1 baki 14 (E); 1 ÷ 16 = 0 baki 1. Dari bawah ke atas: 1E₁₆.",
      },
      {
        id: "f2-1.2.2-i-q15",
        kind: "input",
        skill: "apply",
        prompt: "Perpustakaan mempunyai `222₁₀` buah majalah. Tulis bilangan itu dalam nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["DE"],
        inputMode: "text",
        traps: [
          { answer: "ED", misconception: "hex-rem-topdown" },
          { answer: "1314", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "222 ÷ 16 = 13 baki 14 (E); 13 ÷ 16 = 0 baki 13 (D). Dari bawah ke atas: DE₁₆.",
      },
      {
        id: "f2-1.2.2-i-q16",
        kind: "input",
        skill: "apply",
        prompt: "Trek larian di padang ialah `450₁₀` meter. Bahagikan dengan 16, catat setiap baki, dan taip jawapan perenambelasannya.",
        accept: ["1C2"],
        inputMode: "text",
        traps: [
          { answer: "2C1", misconception: "hex-rem-topdown" },
          { answer: "1122", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "450 ÷ 16 = 28 baki 2; 28 ÷ 16 = 1 baki 12 (C); 1 ÷ 16 = 0 baki 1. Dari bawah ke atas: 1C2₁₆.",
      },
      {
        id: "f2-1.2.2-i-q17",
        kind: "input",
        skill: "apply",
        prompt: "Cabaran: tukarkan `2748₁₀` kepada nombor perenambelasan. Jawapannya terdiri daripada tiga abjad. (Tulis jawapan tanpa subskrip)",
        accept: ["ABC"],
        inputMode: "text",
        traps: [
          { answer: "CBA", misconception: "hex-rem-topdown" },
          { answer: "101112", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "2748 ÷ 16 = 171 baki 12 (C); 171 ÷ 16 = 10 baki 11 (B); 10 ÷ 16 = 0 baki 10 (A). Dari bawah ke atas: ABC₁₆.",
      },
      {
        id: "f2-1.2.2-i-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Lihat jalan kerja bagi `700₁₀`:\n`700 ÷ 16 = 43 baki 12`\n`43 ÷ 16 = 2 baki 11`\n`2 ÷ 16 = 0 baki 2`\nApakah nombor perenambelasannya?",
        options: [
          { id: "a", text: "CB2₁₆", misconception: "hex-rem-topdown" },
          { id: "b", text: "21112₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "c", text: "2AB₁₆", misconception: "hex-letter-offbyone" },
          { id: "d", text: "2BC₁₆" },
        ],
        answer: "d",
        explanation: "Dari bawah ke atas, baki ialah 2, 11 (B) dan 12 (C). Maka jawapannya 2BC₁₆.",
      },
      {
        id: "f2-1.2.2-i-q19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Nombor `100₁₀` ditukar kepada Asas 8 dan juga kepada Asas 16. Apakah yang BERBEZA dalam jalan kerjanya?",
        options: [
          { id: "a", text: "Arah semua baki dibaca pada akhir kerja" },
          { id: "b", text: "Nombor yang digunakan untuk membahagi" },
          { id: "c", text: "Nombor perpuluhan pada langkah pertama" },
          { id: "d", text: "Keperluan mencatat baki bagi setiap pembahagian" },
        ],
        answer: "b",
        explanation: "Kedua-dua kaedah mencatat baki dan membacanya dari bawah ke atas. Yang berbeza ialah pembahaginya, iaitu 8 atau 16.",
      },
      {
        id: "f2-1.2.2-i-q20",
        kind: "mcq",
        skill: "debug",
        prompt: "Kumar mengira `26 ÷ 16 = 1 baki 10` dan `1 ÷ 16 = 0 baki 1`, lalu menulis `110₁₆`. Apakah yang perlu dibetulkan?",
        options: [
          { id: "a", text: "Baki 10 mesti ditulis sebagai B", misconception: "hex-letter-offbyone" },
          { id: "b", text: "Baki mesti dibaca dari atas ke bawah", misconception: "hex-rem-topdown" },
          { id: "c", text: "Baki 10 mesti ditulis sebagai A" },
          { id: "d", text: "26 mesti dibahagi dengan 8 dahulu" },
        ],
        answer: "c",
        explanation: "Dalam Sistem Asas 16, nilai 10 ditulis dengan satu digit, iaitu A. Jawapan yang betul ialah 1A₁₆.",
      },
      {
        id: "f2-1.2.2-i-q21",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap nombor perpuluhan dengan nombor perenambelasan yang sama nilainya.",
        pairs: [
          { id: "p1", left: "10₁₀", right: "A₁₆" },
          { id: "p2", left: "16₁₀", right: "10₁₆" },
          { id: "p3", left: "31₁₀", right: "1F₁₆" },
          { id: "p4", left: "100₁₀", right: "64₁₆" },
        ],
        explanation: "100 ÷ 16 = 6 baki 4, jadi 64₁₆. 31 ÷ 16 = 1 baki 15, dan 15 ditulis sebagai F, jadi 1F₁₆.",
      },
    ],
  },

  {
    id: "f2-1.2.2-ii",
    code: "1.2.2(ii)",
    title: "Penukaran Perenambelasan kepada Perpuluhan",
    titleMs: "Penukaran Nombor Perenambelasan kepada Nombor Perpuluhan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perenambelasan kepada nombor perpuluhan dengan mendarabkan nilai setiap simbol (0–9, A=10..F=15) dengan nilai tempat kuasa 16.",
    draw: 10,
    items: [
      {
        id: "f2-1.2.2-ii-q01",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `2A₁₆` kepada nombor perpuluhan.",
        accept: ["42"],
        traps: [
          { answer: "32", misconception: "hex-place-wrong" },
          { answer: "43", misconception: "hex-letter-offbyone" },
        ],
        explanation:
          "(2 × 16¹) + (10 × 16⁰) = 32 + 10 = 42₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q02",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `B4₁₆` kepada nombor perpuluhan.",
        accept: ["180"],
        traps: [
          { answer: "164", misconception: "hex-letter-offbyone" },
          { answer: "114", misconception: "hex-place-wrong" },
        ],
        explanation:
          "B = 11. Maka (11 × 16) + (4 × 1) = 176 + 4 = 180₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q03",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `1F₁₆` kepada nombor perpuluhan.",
        accept: ["31"],
        traps: [{ answer: "32", misconception: "hex-letter-offbyone" }],
        explanation:
          "(1 × 16) + 15 = 31₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q04",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `10C₁₆` kepada nombor perpuluhan.",
        accept: ["268"],
        traps: [
          { answer: "28", misconception: "hex-place-wrong" },
          { answer: "269", misconception: "hex-letter-offbyone" },
        ],
        explanation:
          "(1 × 256) + (0 × 16) + (12 × 1) = 256 + 0 + 12 = 268₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q05",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `3E0₁₆` kepada nombor perpuluhan.",
        accept: ["992"],
        traps: [{ answer: "1008", misconception: "hex-letter-offbyone" }],
        explanation:
          "(3 × 256) + (14 × 16) + (0 × 1) = 768 + 224 + 0 = 992₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q06",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `A5₁₆` kepada nombor perpuluhan.",
        accept: ["165"],
        traps: [{ answer: "105", misconception: "hex-place-wrong" }],
        explanation:
          "(10 × 16) + 5 = 160 + 5 = 165₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q07",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Dalam kod warna `#FF4200` (muka surat 30 buku teks), komponen hijau ialah `42₁₆`. Berapakah keamatan warna hijau tersebut dalam nombor perpuluhan?",
        accept: ["66"],
        traps: [{ answer: "42", misconception: "hex-place-wrong" }],
        explanation:
          "42₁₆ = (4 × 16) + (2 × 1) = 64 + 2 = 66₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q08",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perenambelasan `2D9₁₆` kepada nombor perpuluhan.",
        accept: ["729"],
        traps: [{ answer: "713", misconception: "hex-letter-offbyone" }],
        explanation:
          "(2 × 256) + (13 × 16) + (9 × 1) = 512 + 208 + 9 = 729₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Ungkapan yang manakah mewakili pengiraan yang betul bagi menukarkan `5C8₁₆` kepada nombor perpuluhan?",
        options: [
          { id: "a", text: "(5 × 256) + (12 × 16) + (8 × 1)" },
          { id: "b", text: "(5 × 64) + (12 × 8) + (8 × 1)", misconception: "hex-place-wrong" },
          { id: "c", text: "(5 × 256) + (13 × 16) + (8 × 1)", misconception: "hex-letter-offbyone" },
          { id: "d", text: "(5 × 100) + (12 × 10) + (8 × 1)", misconception: "hex-place-wrong" },
        ],
        answer: "a",
        explanation:
          "Nilai tempat ialah 16² = 256, 16¹ = 16 dan 16⁰ = 1, manakala abjad C mewakili 12.",
      },
      {
        id: "f2-1.2.2-ii-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berapakah nilai perpuluhan bagi `1000₁₆`?",
        options: [
          { id: "a", text: "4096₁₀" },
          { id: "b", text: "256₁₀", misconception: "hex-place-wrong" },
          { id: "c", text: "512₁₀", misconception: "hex-place-wrong" },
          { id: "d", text: "1600₁₀", misconception: "hex-place-wrong" },
        ],
        answer: "a",
        explanation:
          "Digit 1 berada pada nilai tempat keempat dari kanan iaitu 16³ = 4096₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara nilai berikut, yang manakah bersamaan `200₁₀`?",
        options: [
          { id: "a", text: "C8₁₆" },
          { id: "b", text: "B8₁₆", misconception: "hex-letter-offbyone" },
          { id: "c", text: "8C₁₆", misconception: "hex-rem-topdown" },
          { id: "d", text: "200₁₆", misconception: "hex-place-wrong" },
        ],
        answer: "a",
        explanation:
          "C8₁₆ = (12 × 16) + 8 = 192 + 8 = 200₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Rizal menulis `F0₁₆ = 15₁₀` kerana digit kedua ialah sifar. Mengapakah jawapan Rizal salah?",
        options: [
          { id: "a", text: "`F` berada pada nilai tempat 16¹, jadi nilainya 15 × 16 = 240₁₀" },
          { id: "b", text: "`F` mewakili 16 dan bukannya 15, jadi jawapannya 16₁₀", misconception: "hex-letter-offbyone" },
          { id: "c", text: "Sifar di sebelah kanan mesti ditambah sebagai 10, jadi jawapannya 25₁₀" },
          { id: "d", text: "Jawapan Rizal betul kerana sifar tidak menambah sebarang nilai" },
        ],
        answer: "a",
        explanation:
          "Sifar di hujung kanan memegang tempat 16⁰, menjadikan F berada di tempat 16¹: (15 × 16) + 0 = 240₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Wei mendapat `4D₁₆ = 77₁₀`. Untuk menyemak, dia mengira `77 ÷ 16`. Apakah baki yang diperoleh dan digit perenambelasannya?",
        options: [
          { id: "a", text: "Baki 13, ditulis D" },
          { id: "b", text: "Baki 13, ditulis C", misconception: "hex-letter-offbyone" },
          { id: "c", text: "Baki 14, ditulis E" },
          { id: "d", text: "Baki 4, ditulis 4" },
        ],
        answer: "a",
        explanation: "77 ÷ 16 = 4 baki 13, dan 13 diwakili oleh D. Hasil bahagi 4 kemudian memberi digit 4, maka semakan menghasilkan 4D₁₆.",
      },
      {
        id: "f2-1.2.2-ii-q14",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perenambelasan `37₁₆` kepada nombor perpuluhan.",
        accept: ["55"],
        inputMode: "numeric",
        traps: [
          { answer: "31", misconception: "hex-place-wrong" },
          { answer: "37", misconception: "hex-place-wrong" },
        ],
        explanation: "(3 × 16) + (7 × 1) = 48 + 7 = 55₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q15",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perenambelasan `E9₁₆` kepada nombor perpuluhan.",
        accept: ["233"],
        inputMode: "numeric",
        traps: [
          { answer: "249", misconception: "hex-letter-offbyone" },
          { answer: "149", misconception: "hex-place-wrong" },
          { answer: "121", misconception: "hex-place-wrong" },
        ],
        explanation: "E mewakili 14. (14 × 16) + (9 × 1) = 224 + 9 = 233₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Mesej ralat komputer menunjukkan lokasi ingatan `1B0₁₆`. Apakah nombor itu dalam perpuluhan?",
        accept: ["432"],
        inputMode: "numeric",
        traps: [
          { answer: "448", misconception: "hex-letter-offbyone" },
        ],
        explanation: "(1 × 256) + (11 × 16) + (0 × 1) = 256 + 176 = 432₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q17",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perenambelasan `2001₁₆` kepada nombor perpuluhan.",
        accept: ["8193"],
        inputMode: "numeric",
        traps: [
          { answer: "1025", misconception: "hex-place-wrong" },
          { answer: "2001", misconception: "hex-place-wrong" },
        ],
        explanation: "Digit 2 berada pada nilai tempat 4096. (2 × 4096) + (1 × 1) = 8193₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Semasa menukarkan `5D₁₆` kepada perpuluhan, nombor manakah menggantikan abjad `D`?",
        options: [
          { id: "a", text: "13" },
          { id: "b", text: "14", misconception: "hex-letter-offbyone" },
          { id: "c", text: "12", misconception: "hex-letter-offbyone" },
          { id: "d", text: "4" },
        ],
        answer: "a",
        explanation: "A mewakili 10, maka D mewakili 13. Pengiraannya ialah (5 × 16) + (13 × 1) = 93₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q19",
        kind: "mcq",
        skill: "debug",
        prompt: "Nurul mengira `A2₁₆` sebagai (10 × 8) + (2 × 1) dan jawapannya salah. Apakah jawapan yang betul?",
        options: [
          { id: "a", text: "102₁₀", misconception: "hex-place-wrong" },
          { id: "b", text: "178₁₀", misconception: "hex-letter-offbyone" },
          { id: "c", text: "162₁₀" },
          { id: "d", text: "164₁₀" },
        ],
        answer: "c",
        explanation: "Nilai tempat kedua dalam Sistem Asas 16 ialah 16, bukan 8. Maka (10 × 16) + (2 × 1) = 162₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Nombor perenambelasan manakah yang nilainya KURANG daripada `512₁₀`?",
        options: [
          { id: "a", text: "200₁₆" },
          { id: "b", text: "1FF₁₆" },
          { id: "c", text: "2A0₁₆" },
          { id: "d", text: "300₁₆" },
        ],
        answer: "b",
        explanation: "200₁₆ = 2 × 256 = 512₁₀. 1FF₁₆ ialah nombor sebelum 200₁₆, iaitu 511₁₀.",
      },
      {
        id: "f2-1.2.2-ii-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Seorang murid menukarkan 3B₁₆ kepada nombor perpuluhan. Tekan langkah yang salah.",
        lines: [
          "3 berada di tempat 16 dan B berada di tempat 1",
          "3 × 16 = 48",
          "B × 1 = 12",
          "Jumlahkan kedua-dua nilai",
        ],
        answer: 2,
        explanation: "A = 10 dan B = 11. Jadi 48 + 11 = 59.",
      },
    ],
  },

  {
    id: "f2-1.2.2-iii",
    code: "1.2.2(iii)",
    title: "Penukaran Perenambelasan kepada Perduaan",
    titleMs: "Penukaran Nombor Perenambelasan kepada Nombor Perduaan",
    game: "code-complete",
    objective:
      "Menukarkan setiap digit nombor perenambelasan kepada kumpulan empat digit nombor perduaan (nibbles) yang setara.",
    draw: 9,
    items: [
      {
        id: "f2-1.2.2-iii-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Apakah perwakilan 4-bit nombor perduaan bagi digit perenambelasan `A₁₆`? (Tulis jawapan tanpa subskrip)",
        accept: ["1010"],
        traps: [
          { answer: "1011", misconception: "hex-letter-offbyone" },
          { answer: "101", misconception: "hex-group-3bits" },
        ],
        explanation:
          "A₁₆ = 10₁₀ = 8 + 0 + 2 + 0 → 1010₂.",
      },
      {
        id: "f2-1.2.2-iii-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perenambelasan `9F₁₆` kepada nombor perduaan 8-bit. (Tulis jawapan tanpa subskrip)",
        accept: ["10011111"],
        traps: [{ answer: "1001111", misconception: "hex-group-3bits" }],
        explanation:
          "9₁₆ = 1001₂ dan F₁₆ (15) = 1111₂ → 10011111₂.",
      },
      {
        id: "f2-1.2.2-iii-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perenambelasan `C3₁₆` kepada nombor perduaan 8-bit penuh. (Tulis jawapan tanpa subskrip)",
        accept: ["11000011"],
        traps: [{ answer: "110011", misconception: "hex-drop-mid-zeros" }],
        explanation:
          "C₁₆ (12) = 1100₂ dan 3₁₆ = 0011₂ (mesti kekalkan dua sifar di hadapan 11!) → 11000011₂.",
      },
      {
        id: "f2-1.2.2-iii-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perenambelasan `70E₁₆` kepada nombor perduaan (tanpa sifar pendahulu di paling kiri). (Tulis jawapan tanpa subskrip)",
        accept: ["11100001110", "011100001110"],
        traps: [{ answer: "11101110", misconception: "hex-drop-mid-zeros" }],
        explanation:
          "7₁₆ = 0111₂, 0₁₆ = 0000₂ (empat sifar penuh!), E₁₆ (14) = 1110₂ → 011100001110₂ atau 11100001110₂.",
      },
      {
        id: "f2-1.2.2-iii-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perenambelasan `4B₁₆` (kod ASCII aksara `'K'`) kepada nombor perduaan 8-bit. (Tulis jawapan tanpa subskrip)",
        accept: ["01001011", "1001011"],
        traps: [{ answer: "01001100", misconception: "hex-letter-offbyone" }],
        explanation:
          "4₁₆ = 0100₂ dan B₁₆ (11 = 8+2+1) = 1011₂ → 01001011₂.",
      },
      {
        id: "f2-1.2.2-iii-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perenambelasan `D5₁₆` kepada nombor perduaan 8-bit. (Tulis jawapan tanpa subskrip)",
        accept: ["11010101"],
        traps: [{ answer: "1101101", misconception: "hex-drop-mid-zeros" }],
        explanation:
          "D₁₆ (13 = 8+4+1) = 1101₂ dan 5₁₆ (4+1) = 0101₂ → 11010101₂.",
      },
      {
        id: "f2-1.2.2-iii-q07",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun langkah menukarkan `2E9₁₆` kepada nombor perduaan mengikut tertib yang betul.",
        steps: [
          { id: "s1", text: "Asingkan setiap simbol perenambelasan kepada 2, E (14) dan 9" },
          { id: "s2", text: "Tukarkan setiap simbol kepada kumpulan 4 digit perduaan: 0010, 1110 dan 1001" },
          { id: "s3", text: "Cantumkan semua kumpulan 4 bit menjadi 001011101001₂ (atau 1011101001₂)" },
        ],
        explanation:
          "Setiap digit perenambelasan mewakili tepat 4 bit perduaan mengikut nilai tempat [8, 4, 2, 1].",
      },
      {
        id: "f2-1.2.2-iii-q08",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun kumpulan 4-bit berikut mengikut urutan abjad perenambelasan `A₁₆`, `B₁₆`, `D₁₆`, `F₁₆`.",
        steps: [
          { id: "s1", text: "1010₂" },
          { id: "s2", text: "1011₂" },
          { id: "s3", text: "1101₂" },
          { id: "s4", text: "1111₂" },
        ],
        explanation:
          "A=10 (1010₂), B=11 (1011₂), D=13 (1101₂), F=15 (1111₂).",
      },
      {
        id: "f2-1.2.2-iii-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Farah menukarkan `82₁₆` kepada `100010₂` kerana `8 = 1000₂` dan `2 = 10₂`. Apakah kesilapan Farah?",
        options: [
          { id: "a", text: "Digit `2₁₆` mesti ditulis 4 bit penuh (`0010₂`); jawapannya `10000010₂`" },
          { id: "b", text: "Digit `8₁₆` sepatutnya ditulis 3 bit sahaja kerana setiap kumpulan perduaan ialah 3 bit", misconception: "hex-group-3bits" },
          { id: "c", text: "`82₁₆` mesti ditukar kepada perpuluhan dahulu sebelum ditukar kepada perduaan" },
          { id: "d", text: "Jawapan `100010₂` betul kerana sifar pendahulu boleh dibuang", misconception: "hex-drop-mid-zeros" },
        ],
        answer: "a",
        explanation:
          "`100010₂` hanya bernilai 34₁₀! Dalam perenambelasan, setiap digit mesti dipetakan kepada 4 bit penuh: 8₁₆ = `1000₂` dan 2₁₆ = `0010₂` → `10000010₂` (130₁₀).",
      },
      {
        id: "f2-1.2.2-iii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah satu bait (8 bit) sangat mudah diwakilkan dengan sistem nombor perenambelasan?",
        options: [
          { id: "a", text: "Kerana 8 bit terbahagi tepat kepada dua kumpulan 4 bit (2 digit perenambelasan)" },
          { id: "b", text: "Kerana 1 bait bersamaan 16 bit, iaitu satu digit perenambelasan", misconception: "hex-place-wrong" },
          { id: "c", text: "Kerana setiap 3 bit membentuk 1 digit perenambelasan", misconception: "hex-group-3bits" },
          { id: "d", text: "Kerana abjad A–F tidak menggunakan sebarang bit dalam memori" },
        ],
        answer: "a",
        explanation:
          "2⁴ = 16, jadi 4 bit = 1 digit heksadesimal, dan 8 bit (1 bait) = tepat 2 digit heksadesimal (`00₁₆` hingga `FF₁₆`) tanpa sebarang baki bit!",
      },
      {
        id: "f2-1.2.2-iii-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara pasangan berikut, yang manakah BETUL?",
        options: [
          { id: "a", text: "5C₁₆ = 01011100₂" },
          { id: "b", text: "5C₁₆ = 101110₂", misconception: "hex-group-3bits" },
          { id: "c", text: "5C₁₆ = 01011101₂", misconception: "hex-letter-offbyone" },
          { id: "d", text: "5C₁₆ = 01010011₂" },
        ],
        answer: "a",
        explanation:
          "5₁₆ = 0101₂ dan C₁₆ (12 = 8+4) = 1100₂ → 01011100₂.",
      },
      {
        id: "f2-1.2.2-iii-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Terdapat satu lagi cara menukarkan perenambelasan kepada perduaan. Nombor itu ditukar DAHULU kepada bentuk yang manakah?",
        options: [
          { id: "a", text: "Nombor perlapanan" },
          { id: "b", text: "Kod ASCII" },
          { id: "c", text: "Kod warna RGB" },
          { id: "d", text: "Nombor perpuluhan" },
        ],
        answer: "d",
        explanation: "Nombor perenambelasan boleh ditukar kepada nombor perpuluhan dahulu, kemudian kepada nombor perduaan. Jawapannya sama dengan kaedah empat digit.",
      },
      {
        id: "f2-1.2.2-iii-q13",
        kind: "order",
        skill: "apply",
        prompt: "Susun langkah menukarkan `1C₁₆` kepada perduaan MELALUI nombor perpuluhan.",
        steps: [
          { id: "s1", text: "Gantikan abjad C dengan nilai 12" },
          { id: "s2", text: "Darabkan 1 dengan 16 dan 12 dengan 1" },
          { id: "s3", text: "Jumlahkan 16 dan 12 menjadi 28₁₀" },
          { id: "s4", text: "Tukarkan 28₁₀ kepada 11100₂" },
        ],
        explanation: "Nilai abjad dan nilai tempat digunakan untuk mendapat nombor perpuluhan dahulu. Selepas itu barulah 28₁₀ ditukar kepada 11100₂.",
      },
      {
        id: "f2-1.2.2-iii-q14",
        kind: "input",
        skill: "apply",
        prompt: "Kod pada sebuah kotak ialah `6B₁₆`. Tukarkan setiap digit kepada empat digit perduaan, kemudian taip nombor perduaan penuhnya.",
        accept: ["1101011", "01101011"],
        inputMode: "text",
        explanation: "6 menjadi 0110 dan B (11) menjadi 1011. Selepas dicantumkan, 01101011₂ dibaca sebagai 1101011₂.",
      },
      {
        id: "f2-1.2.2-iii-q15",
        kind: "input",
        skill: "debug",
        prompt: "Zul menulis `304₁₆` sebagai `110100` kerana dia melangkau digit 0 di tengah. Apakah nombor perduaan yang betul?",
        accept: ["1100000100", "001100000100"],
        inputMode: "text",
        traps: [
          { answer: "110100", misconception: "hex-drop-mid-zeros" },
          { answer: "110000100", misconception: "hex-drop-mid-zeros" },
          { answer: "11000100", misconception: "hex-group-3bits" },
          { answer: "011000100", misconception: "hex-group-3bits" },
        ],
        explanation: "3, 0 dan 4 menjadi 0011, 0000 dan 0100. Sifar di tengah mesti dikekalkan, maka jawapannya 1100000100₂.",
      },
      {
        id: "f2-1.2.2-iii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Dua digit `FE₁₆` mengisi tepat 1 bait. Taip kesemua 8 bitnya dari kiri ke kanan.",
        accept: ["11111110"],
        inputMode: "text",
        traps: [
          { answer: "11111111", misconception: "hex-letter-offbyone" },
        ],
        explanation: "F (15) menjadi 1111 dan E (14) menjadi 1110. Jawapannya 11111110₂.",
      },
      {
        id: "f2-1.2.2-iii-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "`5A₁₆` ditukar menjadi `0101 1010`. Digit manakah yang boleh ditinggalkan dalam jawapan akhir?",
        options: [
          { id: "a", text: "Sifar paling kanan sahaja" },
          { id: "b", text: "Semua digit sifar", misconception: "hex-drop-mid-zeros" },
          { id: "c", text: "Sifar paling kiri sahaja" },
          { id: "d", text: "Digit 1 yang pertama dari kiri" },
        ],
        answer: "c",
        explanation: "Hanya leading zero di bahagian paling kiri tidak mengubah nilai. Maka 5A₁₆ ditulis sebagai 1011010₂.",
      },
      {
        id: "f2-1.2.2-iii-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Nombor `A7F2₁₆` ditukar kepada perduaan. Berapakah bilangan digit perduaannya?",
        options: [
          { id: "a", text: "16" },
          { id: "b", text: "12", misconception: "hex-group-3bits" },
          { id: "c", text: "4" },
          { id: "d", text: "32" },
        ],
        answer: "a",
        explanation: "Setiap digit perenambelasan menjadi empat digit perduaan, maka 4 × 4 = 16 digit. Digit pertama A ialah 1010, jadi tiada leading zero.",
      },
    ],
  },

  {
    id: "f2-1.2.2-iv",
    code: "1.2.2(iv)",
    title: "Penukaran Perduaan kepada Perenambelasan",
    titleMs: "Penukaran Nombor Perduaan kepada Nombor Perenambelasan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perduaan kepada nombor perenambelasan melalui kaedah pengumpulan empat digit dari kanan dan kaedah pengiraan [2³, 2², 2¹, 2⁰].",
    draw: 10,
    items: [
      {
        id: "f2-1.2.2-iv-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `111110011010₂` kepada nombor perenambelasan (Contoh 1.12 buku teks). (Tulis jawapan tanpa subskrip)",
        accept: ["F9A", "f9a"],
        traps: [
          { answer: "7632", misconception: "hex-group-3bits" },
          { answer: "A9F", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "Kumpulkan 4 bit dari kanan: `1111 1001 1010` → 15 (F), 9, 10 (A) = F9A₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `101000000111₂` kepada nombor perenambelasan (Aktiviti 1.15 buku teks). (Tulis jawapan tanpa subskrip)",
        accept: ["A07", "a07"],
        traps: [
          { answer: "A7", misconception: "hex-drop-mid-zeros" },
          { answer: "5007", misconception: "hex-group-3bits" },
        ],
        explanation:
          "Kumpulkan 4 bit dari kanan: `1010 0000 0111` → A, 0, 7 = A07₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `11010110₂` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["D6", "d6"],
        traps: [
          { answer: "C6", misconception: "hex-letter-offbyone" },
          { answer: "326", misconception: "hex-group-3bits" },
        ],
        explanation:
          "`1101` = 8+4+1 = 13 (D); `0110` = 4+2 = 6 → D6₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `111011₂` (6 bit) kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["3B", "3b"],
        traps: [
          { answer: "73", misconception: "hex-group-3bits" },
          { answer: "EC", misconception: "hex-group-from-left" },
        ],
        explanation:
          "Tambah dua sifar di kiri untuk cukupkan 4 bit: `0011 1011` → 3, 11 (B) = 3B₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `10111110₂` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["BE", "be"],
        traps: [
          { answer: "1114", misconception: "hex-keep-raw-10to15" },
          { answer: "AF", misconception: "hex-letter-offbyone" },
        ],
        explanation:
          "`1011` = 11 (B); `1110` = 14 (E) → BE₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `1001110011₂` (10 bit) kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["273"],
        traps: [{ answer: "1163", misconception: "hex-group-3bits" }],
        explanation:
          "Dari kanan (4 bit setiap kumpulan): `0010 0111 0011` → 2, 7, 3 = 273₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `110010101111₂` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["CAF", "caf"],
        traps: [{ answer: "121015", misconception: "hex-keep-raw-10to15" }],
        explanation:
          "`1100` = C (12), `1010` = A (10), `1111` = F (15) → CAF₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q08",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Berapakah bilangan sifar pendahulu yang perlu ditambah di sebelah paling kiri nombor perduaan `10110₂` (5 bit) untuk membentuk kumpulan empat digit penuh?",
        accept: ["3"],
        traps: [{ answer: "1", misconception: "hex-group-3bits" }],
        explanation:
          "5 bit dibahagikan kepada kumpulan 4 bit dari kanan menghasilkan 1 bit di kiri + 4 bit di kanan (`1 0110`). Maka 3 sifar perlu ditambah menjadi `0001 0110` (`16₁₆`).",
      },
      {
        id: "f2-1.2.2-iv-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam kaedah pengiraan menukarkan nombor perduaan kepada nombor perenambelasan (Contoh 1.13 buku teks), apakah urutan nilai tempat dalam setiap kumpulan 4 bit?",
        options: [
          { id: "a", text: "2³, 2², 2¹, 2⁰ (iaitu 8, 4, 2, 1)" },
          { id: "b", text: "2², 2¹, 2⁰ (iaitu 4, 2, 1)", misconception: "hex-group-3bits" },
          { id: "c", text: "16³, 16², 16¹, 16⁰", misconception: "hex-place-wrong" },
          { id: "d", text: "1, 2, 4, 8 dari kiri ke kanan" },
        ],
        answer: "a",
        explanation:
          "Setiap kumpulan 4 bit didarabkan mengikut urutan nilai tempat [2³, 2², 2¹, 2⁰] = [8, 4, 2, 1] dari kiri ke kanan dalam kumpulan tersebut.",
      },
      {
        id: "f2-1.2.2-iv-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Berdasarkan soalan KBAT Aktiviti 1.16 buku teks: jika penukaran perduaan ke Asas 8 mengumpulkan 3 bit (`2³=8`) dan ke Asas 16 mengumpulkan 4 bit (`2⁴=16`), berapakah bit sekumpulan bagi penukaran terus ke Sistem Asas 4 dan Sistem Asas 32?",
        options: [
          { id: "a", text: "2 bit bagi Sistem Asas 4 (kerana 2² = 4) dan 5 bit bagi Sistem Asas 32 (kerana 2⁵ = 32)" },
          { id: "b", text: "4 bit bagi Sistem Asas 4 dan 32 bit bagi Sistem Asas 32", misconception: "hex-place-wrong" },
          { id: "c", text: "Kaedah pengumpulan bit tidak boleh digunakan untuk Asas 4 atau Asas 32" },
          { id: "d", text: "1 bit bagi Sistem Asas 4 dan 8 bit bagi Sistem Asas 32" },
        ],
        answer: "a",
        explanation:
          "Sebarang sistem nombor asas 2ⁿ boleh ditukar terus daripada perduaan dengan mengumpulkan n bit dari kanan: Asas 4 = 2² (2 bit), Asas 8 = 2³ (3 bit), Asas 16 = 2⁴ (4 bit), Asas 32 = 2⁵ (5 bit).",
      },
      {
        id: "f2-1.2.2-iv-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah hasil penukaran `01001011₂` kepada nombor perenambelasan?",
        options: [
          { id: "a", text: "4B₁₆" },
          { id: "b", text: "113₁₆", misconception: "hex-group-3bits" },
          { id: "c", text: "411₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "4A₁₆", misconception: "hex-letter-offbyone" },
        ],
        answer: "a",
        explanation:
          "`0100` = 4 dan `1011` = 8 + 2 + 1 = 11 (B) → 4B₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q12",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Nombor perduaan 16-bit `1111000010100101₂` bersamaan nombor perenambelasan yang manakah?",
        options: [
          { id: "a", text: "F0A5₁₆" },
          { id: "b", text: "FA5₁₆", misconception: "hex-drop-mid-zeros" },
          { id: "c", text: "F0B5₁₆", misconception: "hex-letter-offbyone" },
          { id: "d", text: "150105₁₆", misconception: "hex-keep-raw-10to15" },
        ],
        answer: "a",
        explanation:
          "`1111` (F), `0000` (0), `1010` (A), `0101` (5) → F0A5₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Nombor perduaan boleh ditukar kepada perenambelasan dengan kaedah pengumpulan empat digit. Apakah SATU LAGI kaedah yang diajar?",
        options: [
          { id: "a", text: "Kaedah pengumpulan tiga digit", misconception: "hex-group-3bits" },
          { id: "b", text: "Kaedah pengiraan" },
          { id: "c", text: "Kaedah bahagi dengan 16" },
          { id: "d", text: "Kaedah kod ASCII" },
        ],
        answer: "b",
        explanation: "Dua kaedahnya ialah pengumpulan empat digit dan pengiraan. Dalam kaedah pengiraan, digit setiap kumpulan didarab dengan 8, 4, 2 dan 1.",
      },
      {
        id: "f2-1.2.2-iv-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam kaedah pengumpulan empat digit, apakah yang dilakukan SELEPAS digit perduaan dibahagikan kepada kumpulan?",
        options: [
          { id: "a", text: "Bahagikan setiap kumpulan dengan 16 dan catat bakinya" },
          { id: "b", text: "Tambah semua kumpulan menjadi satu nombor" },
          { id: "c", text: "Buang semua kumpulan yang bermula dengan sifar", misconception: "hex-drop-mid-zeros" },
          { id: "d", text: "Ganti setiap kumpulan dengan digit perenambelasan" },
        ],
        answer: "d",
        explanation: "Setiap kumpulan empat digit diganti dengan digit perenambelasan yang setara, contohnya 1111 menjadi F. Digit-digit itu kemudian dicantumkan.",
      },
      {
        id: "f2-1.2.2-iv-q15",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perduaan tujuh digit `1101010₂` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["6A"],
        inputMode: "text",
        traps: [
          { answer: "D4", misconception: "hex-group-from-left" },
          { answer: "D2", misconception: "hex-group-from-left" },
          { answer: "152", misconception: "hex-group-3bits" },
          { answer: "610", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "Mula dari kanan dan tambah satu sifar di kiri: 0110 1010. 0110 ialah 6 dan 1010 ialah A, maka jawapannya 6A₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q16",
        kind: "input",
        skill: "apply",
        prompt: "Nombor perduaan `100000000₂` mempunyai lapan sifar. Tukarkan kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["100"],
        inputMode: "text",
        traps: [
          { answer: "400", misconception: "hex-group-3bits" },
          { answer: "1", misconception: "hex-drop-mid-zeros" },
        ],
        explanation: "Kumpulannya ialah 0001 0000 0000. Setiap kumpulan 0000 menjadi digit 0, maka jawapannya 100₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q17",
        kind: "input",
        skill: "apply",
        prompt: "Satu bait data ialah `11101101₂`. Apakah dua digit perenambelasan yang mewakili bait itu?",
        accept: ["ED"],
        inputMode: "text",
        traps: [
          { answer: "355", misconception: "hex-group-3bits" },
          { answer: "1413", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "1110 ialah 14 (E) dan 1101 ialah 13 (D). Jawapannya ED₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q18",
        kind: "input",
        skill: "apply",
        prompt: "Satu alat menghantar data `1000101111₂`. Tulis data itu dalam nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["22F"],
        inputMode: "text",
        traps: [
          { answer: "1057", misconception: "hex-group-3bits" },
          { answer: "2215", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "Sepuluh digit memerlukan dua sifar tambahan di kiri: 0010 0010 1111. Jawapannya 22F₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Dalam kaedah pengiraan, kumpulan `1011` didarab dengan 8, 4, 2 dan 1 lalu dijumlahkan. Apakah digit perenambelasan yang terhasil?",
        options: [
          { id: "a", text: "A", misconception: "hex-letter-offbyone" },
          { id: "b", text: "B" },
          { id: "c", text: "11", misconception: "hex-keep-raw-10to15" },
          { id: "d", text: "D", misconception: "bin-weights-reversed" },
        ],
        answer: "b",
        explanation: "8 + 0 + 2 + 1 = 11, dan 11 diwakili oleh B dalam Sistem Asas 16.",
      },
      {
        id: "f2-1.2.2-iv-q20",
        kind: "mcq",
        skill: "debug",
        prompt: "Devi menukarkan `110111₂` kepada nombor perenambelasan dan mendapat `67₁₆`. Apakah kesilapan Devi?",
        options: [
          { id: "a", text: "Dia mula mengumpulkan digit dari sebelah kanan" },
          { id: "b", text: "Dia menambah sifar di bahagian paling kiri" },
          { id: "c", text: "Dia lupa menulis baki 10 sebagai abjad A" },
          { id: "d", text: "Dia mengumpulkan tiga digit, bukan empat" },
        ],
        answer: "d",
        explanation: "110 dan 111 memberikan 67₈, bukan perenambelasan. Dengan kumpulan empat digit, 0011 0111 memberikan 37₁₆.",
      },
      {
        id: "f2-1.2.2-iv-q21",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap nombor perduaan dengan nombor perenambelasan yang sama nilainya.",
        pairs: [
          { id: "p1", left: "0001 1111₂", right: "1F₁₆" },
          { id: "p2", left: "1010 0101₂", right: "A5₁₆" },
          { id: "p3", left: "1100 1001₂", right: "C9₁₆" },
          { id: "p4", left: "0101 1010₂", right: "5A₁₆" },
        ],
        explanation: "Setiap kumpulan empat bit menjadi satu digit perenambelasan. Contohnya 1100 = 12 = C dan 1001 = 9, jadi C9₁₆.",
      },
    ],
  },

  {
    id: "f2-1.2.3",
    code: "1.2.3",
    title: "Penukaran Kod ASCII kepada Perenambelasan",
    titleMs: "Penukaran Pengekodan ASCII kepada Nombor Perenambelasan Berdasarkan Aksara",
    game: "conversion-sprint",
    objective:
      "Menukarkan kod ASCII aksara kepada nombor perenambelasan melalui kaedah bahagi dengan 16 atau jadual perwakilan ASCII.",
    draw: 10,
    items: [
      {
        id: "f2-1.2.3-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Contoh 1.14 buku teks, kod ASCII bagi aksara `'a'` ialah `97₁₀`. Tukarkan kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["61"],
        traps: [
          { answer: "16", misconception: "hex-rem-topdown" },
          { answer: "141", misconception: "hex-group-3bits" },
        ],
        explanation:
          "97 ÷ 16 = 6 baki 1; 6 ÷ 16 = 0 baki 6 → 61₁₆.",
      },
      {
        id: "f2-1.2.3-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara `'A'` ialah `65₁₀`. Apakah kod ASCII nombor perenambelasan bagi `'A'`? (Tulis jawapan tanpa subskrip)",
        accept: ["41"],
        traps: [
          { answer: "101", misconception: "hex-group-3bits" },
          { answer: "14", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "65 ÷ 16 = 4 baki 1; 4 ÷ 16 = 0 baki 4 → 41₁₆.",
      },
      {
        id: "f2-1.2.3-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Aktiviti 1.18 buku teks, kod ASCII bagi simbol `'@'` ialah `64₁₀`. Tukarkan `64₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["40"],
        traps: [{ answer: "04", misconception: "hex-rem-topdown" }],
        explanation:
          "64 ÷ 16 = 4 baki 0; 4 ÷ 16 = 0 baki 4 → 40₁₆.",
      },
      {
        id: "f2-1.2.3-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Aktiviti 1.18 buku teks, kod ASCII bagi simbol `'='` ialah `61₁₀`. Tukarkan `61₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["3D", "3d"],
        traps: [
          { answer: "313", misconception: "hex-keep-raw-10to15" },
          { answer: "D3", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "61 ÷ 16 = 3 baki 13 (D); 3 ÷ 16 = 0 baki 3 → 3D₁₆.",
      },
      {
        id: "f2-1.2.3-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara `'J'` ialah `74₁₀` (Aktiviti 1.17 buku teks). Tukarkan `74₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["4A", "4a"],
        traps: [
          { answer: "410", misconception: "hex-keep-raw-10to15" },
          { answer: "A4", misconception: "hex-rem-topdown" },
        ],
        explanation:
          "74 ÷ 16 = 4 baki 10 (A); 4 ÷ 16 = 0 baki 4 → 4A₁₆.",
      },
      {
        id: "f2-1.2.3-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara `'N'` ialah `78₁₀`. Tukarkan `78₁₀` kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["4E", "4e"],
        traps: [{ answer: "414", misconception: "hex-keep-raw-10to15" }],
        explanation:
          "78 ÷ 16 = 4 baki 14 (E); 4 ÷ 16 = 0 baki 4 → 4E₁₆.",
      },
      {
        id: "f2-1.2.3-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara `'P'` ialah `80₁₀` (Aktiviti 1.18 buku teks). Tukarkan kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["50"],
        traps: [{ answer: "05", misconception: "hex-rem-topdown" }],
        explanation:
          "80 ÷ 16 = 5 baki 0; 5 ÷ 16 = 0 baki 5 → 50₁₆.",
      },
      {
        id: "f2-1.2.3-q08",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt: "Kod ASCII dalam nombor perpuluhan: `A = 65`, `I = 73`, `J = 74`, `N = 78`, `R = 82`. Satu mesej ditulis dalam nombor perenambelasan: `41₁₆ 49₁₆ 52₁₆`. Apakah perkataan itu? (Huruf besar)",
        accept: ["AIR"],
        explanation: "41₁₆ = 4 × 16 + 1 = 65 = 'A', 49₁₆ = 4 × 16 + 9 = 73 = 'I' dan 52₁₆ = 5 × 16 + 2 = 82 = 'R'. Perkataannya ialah AIR.",
      },
      {
        id: "f2-1.2.3-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Diberi kod ASCII bagi `'I'` ialah `49₁₆` (`73₁₀`). Apakah kod ASCII nombor perenambelasan bagi `'K'` yang berada 2 huruf selepas `'I'`?",
        options: [
          { id: "a", text: "4B₁₆" },
          { id: "b", text: "51₁₆", misconception: "hex-keep-raw-10to15" },
          { id: "c", text: "4A₁₆" },
          { id: "d", text: "4C₁₆" },
        ],
        answer: "a",
        explanation:
          "Membilang dalam Asas 16: `'I'` = 49₁₆, `'J'` = 4A₁₆, `'K'` = 4B₁₆ (bukannya 51₁₆!).",
      },
      {
        id: "f2-1.2.3-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah kod ASCII nombor perenambelasan bagi aksara digit `'5'` (diberi `'0'` = `48₁₀` = `30₁₆`)?",
        options: [
          { id: "a", text: "35₁₆" },
          { id: "b", text: "05₁₆", misconception: "hex-place-wrong" },
          { id: "c", text: "53₁₆", misconception: "hex-place-wrong" },
          { id: "d", text: "65₁₆", misconception: "hex-group-3bits" },
        ],
        answer: "a",
        explanation:
          "Aksara `'0'` hingga `'9'` mempunyai kod ASCII 48₁₀ hingga 57₁₀, yang berpadanan kemas dengan `30₁₆` hingga `39₁₆`! Maka `'5'` = `35₁₆`.",
      },
      {
        id: "f2-1.2.3-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Kod ASCII bagi aksara `'Y'` ialah `89₁₀` (Aktiviti 1.18b buku teks). Apakah perwakilan perenambelasannya?",
        options: [
          { id: "a", text: "59₁₆" },
          { id: "b", text: "95₁₆", misconception: "hex-rem-topdown" },
          { id: "c", text: "131₁₆", misconception: "hex-group-3bits" },
          { id: "d", text: "5A₁₆", misconception: "hex-letter-offbyone" },
        ],
        answer: "a",
        explanation:
          "89 ÷ 16 = 5 baki 9; 5 ÷ 16 = 0 baki 5 → 59₁₆.",
      },
      {
        id: "f2-1.2.3-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Kod ASCII bagi `'M'` ialah 77₁₀. Seorang murid menukarkannya kepada nombor perenambelasan. Tekan langkah yang salah.",
        lines: [
          "77 ÷ 16 = 4, baki 13",
          "Baki 13 ditulis sebagai C",
          "4 ÷ 16 = 0, baki 4",
          "Baki dibaca dari bawah ke atas",
        ],
        answer: 1,
        explanation: "Dalam nombor perenambelasan, 10 = A, 11 = B, 12 = C dan 13 = D. Jadi kod yang betul bagi `'M'` ialah 4D₁₆.",
      },
      {
        id: "f2-1.2.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Kod ASCII bagi “a” ialah 97. Mengapakah 97 tidak boleh terus ditulis sebagai `97₁₆`?",
        options: [
          { id: "a", text: "97 ialah nombor perpuluhan" },
          { id: "b", text: "97 ialah nombor perduaan" },
          { id: "c", text: "Digit 9 tidak sah dalam Asas 16" },
          { id: "d", text: "Huruf kecil tiada kod perenambelasan" },
        ],
        answer: "a",
        explanation: "Kod utama ASCII ialah nombor perpuluhan, maka 97₁₀ mesti ditukar dahulu. Jawapannya 61₁₆, bukan 97₁₆.",
      },
      {
        id: "f2-1.2.3-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Kaedah pertama menukarkan kod ASCII kepada perenambelasan ialah bahagi dengan 16. Apakah kaedah kedua?",
        options: [
          { id: "a", text: "Mendarab kod itu dengan nilai tempat 16" },
          { id: "b", text: "Mengumpulkan tiga digit perduaan", misconception: "hex-group-3bits" },
          { id: "c", text: "Merujuk jadual kod ASCII" },
          { id: "d", text: "Menukar kepada Unicode" },
        ],
        answer: "c",
        explanation: "Kaedah kedua ialah merujuk Lampiran A, iaitu jadual kod ASCII. Cari aksara itu dan baca nombor perenambelasan pada baris yang sama.",
      },
      {
        id: "f2-1.2.3-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Jadual ini menunjukkan kod perpuluhan, kod perenambelasan dan aksara. Aksara manakah diwakili oleh `43₁₆`?",
        code: "66 | 42 | B\n67 | 43 | C\n68 | 44 | D\n69 | 45 | E",
        options: [
          { id: "a", text: "B" },
          { id: "b", text: "D" },
          { id: "c", text: "E" },
          { id: "d", text: "C" },
        ],
        answer: "d",
        explanation: "Cari 43 dalam lajur kedua (perenambelasan), kemudian baca aksara pada baris itu. 43₁₆ = 67₁₀, iaitu “C”.",
      },
      {
        id: "f2-1.2.3-q16",
        kind: "input",
        skill: "apply",
        prompt: "Huruf besar terakhir, `'Z'`, mempunyai kod ASCII `90₁₀`. Apakah dua digit perenambelasan bagi huruf itu?",
        accept: ["5A"],
        inputMode: "text",
        traps: [
          { answer: "A5", misconception: "hex-rem-topdown" },
          { answer: "510", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "90 ÷ 16 = 5 baki 10 (A); 5 ÷ 16 = 0 baki 5. Dari bawah ke atas: 5A₁₆.",
      },
      {
        id: "f2-1.2.3-q17",
        kind: "input",
        skill: "apply",
        prompt: "Huruf kecil `'m'` mempunyai kod ASCII `109₁₀`. Apakah nombor perenambelasannya? (Tulis jawapan tanpa subskrip)",
        accept: ["6D"],
        inputMode: "text",
        traps: [
          { answer: "D6", misconception: "hex-rem-topdown" },
          { answer: "613", misconception: "hex-keep-raw-10to15" },
        ],
        explanation: "109 ÷ 16 = 6 baki 13 (D); 6 ÷ 16 = 0 baki 6. Dari bawah ke atas: 6D₁₆.",
      },
      {
        id: "f2-1.2.3-q18",
        kind: "input",
        skill: "apply",
        prompt: "Tanda soal `'?'` mempunyai kod ASCII `63₁₀`. Tukarkan kepada nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["3F"],
        inputMode: "text",
        traps: [
          { answer: "F3", misconception: "hex-rem-topdown" },
          { answer: "315", misconception: "hex-keep-raw-10to15" },
          { answer: "3E", misconception: "hex-letter-offbyone" },
        ],
        explanation: "63 ÷ 16 = 3 baki 15 (F); 3 ÷ 16 = 0 baki 3. Dari bawah ke atas: 3F₁₆.",
      },
      {
        id: "f2-1.2.3-q19",
        kind: "input",
        skill: "apply",
        prompt: "Diberi `'A'` = `41₁₆` dan `'T'` = `54₁₆`. Apakah perkataan yang diwakili oleh `44₁₆ 41₁₆ 54₁₆ 41₁₆`? (Huruf besar)",
        accept: ["DATA"],
        inputMode: "text",
        explanation: "44₁₆ ialah tiga huruf selepas A, iaitu D. Maka kod itu dibaca D, A, T, A.",
      },
      {
        id: "f2-1.2.3-q20",
        kind: "mcq",
        skill: "debug",
        prompt: "Kod ASCII bagi `'k'` ialah `107₁₀`. Azlan mendapat baki 11, kemudian baki 6, lalu menulis `B6₁₆`. Apakah yang betul?",
        options: [
          { id: "a", text: "Jawapan B6₁₆ betul kerana baki 11 dicatat dahulu", misconception: "hex-rem-topdown" },
          { id: "b", text: "Susunan baki salah; jawapannya 6B₁₆" },
          { id: "c", text: "Abjad baki salah; jawapannya 6A₁₆", misconception: "hex-letter-offbyone" },
          { id: "d", text: "Baki 11 tidak ditukar; jawapannya 611₁₆", misconception: "hex-keep-raw-10to15" },
        ],
        answer: "b",
        explanation: "Baki dibaca dari bawah ke atas: 6 dahulu, kemudian 11 (B). Semakan: (6 × 16) + 11 = 107.",
      },
    ],
  },

  {
    id: "f2-1.2.4",
    code: "1.2.4",
    title: "Perenambelasan, ASCII Bahasa Mesin & Kod Warna",
    titleMs: "Hubung Kait Nombor Perenambelasan dengan Kod ASCII dalam Bahasa Mesin",
    game: "match-up",
    objective:
      "Menghubungkaitkan perwakilan perenambelasan dengan bahasa mesin ASCII, kecekapan bilangan digit serta format warna RGB `#RRGGBB`.",
    draw: 8,
    items: [
      {
        id: "f2-1.2.4-q01",
        kind: "match",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 1.16 buku teks (perkataan `BAKTI`), padankan setiap aksara dengan kod ASCII nombor perenambelasannya.",
        pairs: [
          { id: "p1", left: "Aksara 'B' (01000010₂)", right: "42₁₆" },
          { id: "p2", left: "Aksara 'A' (01000001₂)", right: "41₁₆" },
          { id: "p3", left: "Aksara 'K' (01001011₂)", right: "4B₁₆" },
          { id: "p4", left: "Aksara 'T' (01010100₂)", right: "54₁₆" },
          { id: "p5", left: "Aksara 'I' (01001001₂)", right: "49₁₆" },
        ],
        explanation:
          "Perkataan `BAKTI` diwakili oleh 40 digit perduaan, tetapi hanya memerlukan 10 digit perenambelasan: `42₁₆ 41₁₆ 4B₁₆ 54₁₆ 49₁₆`.",
      },
      {
        id: "f2-1.2.4-q02",
        kind: "match",
        skill: "apply",
        prompt:
          "Berdasarkan Aktiviti Meneka Warna (muka surat 30 buku teks), padankan setiap kod warna perenambelasan `#RRGGBB` dengan warnanya.",
        pairs: [
          { id: "p1", left: "#FF0000", right: "Merah tulen maksimum (RR=255, GG=0, BB=0)" },
          { id: "p2", left: "#00FF00", right: "Hijau tulen maksimum (RR=0, GG=255, BB=0)" },
          { id: "p3", left: "#0000FF", right: "Biru tulen maksimum (RR=0, GG=0, BB=255)" },
          { id: "p4", left: "#000000", right: "Hitam (tiada keamatan cahaya merah, hijau dan biru)" },
          { id: "p5", left: "#FFFFFF", right: "Putih (keamatan maksimum ketiga-tiga warna RGB)" },
        ],
        explanation:
          "Dalam format `#RRGGBB`, dua digit pertama ialah Merah (RR), dua tengah ialah Hijau (GG) dan dua terakhir ialah Biru (BB), masing-masing berjulat `00₁₆` (0) hingga `FF₁₆` (255).",
      },
      {
        id: "f2-1.2.4-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Bandingkan panjang digit perwakilan bagi satu perkataan 5 aksara seperti `BAKTI` merentas sistem nombor.",
        pairs: [
          { id: "p1", left: "Kod ASCII Nombor Perduaan (Bahasa Mesin)", right: "40 digit (8 bit × 5 aksara)" },
          { id: "p2", left: "Kod ASCII Nombor Perlapanan", right: "15 digit (3 digit oktal × 5 aksara)" },
          { id: "p3", left: "Kod ASCII Nombor Perenambelasan", right: "10 digit (2 digit heksadesimal × 5 aksara)" },
          { id: "p4", left: "Saiz Storan Sebenar dalam Ingatan", right: "5 bait (1 bait setiap aksara)" },
        ],
        explanation:
          "Perwakilan perenambelasan ialah yang paling padat untuk dibaca manusia (2 digit setiap bait), berbanding 3 digit dalam perlapanan dan 8 bit dalam perduaan.",
      },
      {
        id: "f2-1.2.4-q04",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan fakta pengkomputeran dalam Subtopik 1.2.4 buku teks dengan keterangannya.",
        pairs: [
          { id: "p1", left: "Bahasa Himpunan (Assembly)", right: "Lazim memaparkan kandungan lokasi ingatan dalam nombor perenambelasan" },
          { id: "p2", left: "Bahasa Peringkat Tinggi (Python, BASIC)", right: "Lazim memaparkan nombor dalam bentuk perpuluhan yang mudah difahami manusia" },
          { id: "p3", left: "Aksara Ruang Kosong (' ')", right: "Diwakili kod ASCII 00100000₂ atau 20₁₆ (tidak boleh diabaikan!)" },
          { id: "p4", left: "Simbol # pada #FF4200", right: "Menandakan kod warna ditulis dalam format nombor perenambelasan" },
        ],
        explanation:
          "Tip buku teks muka surat 32 menekankan bahawa ruang kosong ialah satu aksara dan diwakili oleh satu nombor perduaan (`00100000₂` = `20₁₆`).",
      },
      {
        id: "f2-1.2.4-q05",
        kind: "match",
        skill: "apply",
        prompt: "Kod ASCII dalam nombor perenambelasan: `0 = 30₁₆`, `2 = 32₁₆`, `A = 41₁₆`, `H = 48₁₆`, `I = 49₁₆`, `K = 4B₁₆`, `M = 4D₁₆`, `P = 50₁₆`, `S = 53₁₆`. Nyahkod setiap rentetan berikut kepada teks yang betul.",
        pairs: [
          { id: "p1", left: "41₁₆ 53₁₆ 4B₁₆", right: "ASK" },
          { id: "p2", left: "4B₁₆ 50₁₆ 4D₁₆", right: "KPM" },
          { id: "p3", left: "48₁₆ 49₁₆", right: "HI" },
          { id: "p4", left: "32₁₆ 30₁₆", right: "20" },
        ],
        explanation:
          "41='A', 53='S', 4B='K' → ASK; 4B='K', 50='P', 4D='M' → KPM; 48='H', 49='I' → HI; 32='2', 30='0' → 20.",
      },
      {
        id: "f2-1.2.4-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Berdasarkan soalan Cabar Diri Anda (muka surat 32 buku teks) yang membandingkan Contoh 1.8 (perlapanan) dan Contoh 1.16 (perenambelasan), perwakilan yang manakah lebih efisien untuk pembacaan manusia bagi data 1 bait?",
        options: [
          { id: "a", text: "Perenambelasan, kerana 1 bait diwakili tepat 2 digit berbanding 3 digit perlapanan" },
          { id: "b", text: "Perlapanan, kerana menggunakan lebih banyak digit bagi setiap aksara" },
          { id: "c", text: "Perduaan, kerana rentetan 0 dan 1 paling pendek untuk dibaca oleh manusia" },
          { id: "d", text: "Perlapanan, kerana perenambelasan tidak boleh mewakili huruf kecil" },
        ],
        answer: "a",
        explanation:
          "8 bit terbahagi tepat kepada dua kumpulan 4 bit (2 digit perenambelasan), menjadikannya lebih ringkas dan sejajar dengan sempadan bait berbanding 3 digit perlapanan.",
      },
      {
        id: "f2-1.2.4-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam model warna RGB `#FF4200`, berapakah nilai perpuluhan bagi komponen Merah (`RR`), Hijau (`GG`) dan Biru (`BB`)?",
        options: [
          { id: "a", text: "Merah = 255, Hijau = 66, Biru = 0" },
          { id: "b", text: "Merah = 255, Hijau = 42, Biru = 0", misconception: "hex-place-wrong" },
          { id: "c", text: "Merah = 15, Hijau = 42, Biru = 0", misconception: "hex-place-wrong" },
          { id: "d", text: "Merah = 0, Hijau = 66, Biru = 255", misconception: "hex-rem-topdown" },
        ],
        answer: "a",
        explanation:
          "FF₁₆ = (15×16)+15 = 255; 42₁₆ = (4×16)+2 = 66; 00₁₆ = 0.",
      },
      {
        id: "f2-1.2.4-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berapakah jumlah varian keamatan bagi SETIAP satu saluran warna (Merah, Hijau atau Biru) apabila diwakili oleh dua digit perenambelasan (`00₁₆` hingga `FF₁₆`)?",
        options: [
          { id: "a", text: "256 varian warna" },
          { id: "b", text: "255 varian warna" },
          { id: "c", text: "16 varian warna", misconception: "hex-place-wrong" },
          { id: "d", text: "100 varian warna", misconception: "hex-place-wrong" },
        ],
        answer: "a",
        explanation:
          "Julat 0 hingga 255 merangkumi 256 nilai berbeza (termasuk 0), iaitu 16 × 16 = 256 varian bagi setiap saluran warna.",
      },
      {
        id: "f2-1.2.4-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Nyahkod urutan bahasa mesin `01000010₂ 01010101₂ 01001011₂ 01010101₂` melalui penukaran perenambelasan (petunjuk: `41₁₆ = 'A'`).",
        options: [
          { id: "a", text: "BUKU" },
          { id: "b", text: "BAKU" },
          { id: "c", text: "SUKU" },
          { id: "d", text: "BAPA" },
        ],
        answer: "a",
        explanation:
          "01000010₂ = 42₁₆ ('B'), 01010101₂ = 55₁₆ (85₁₀ = 'U'), 01001011₂ = 4B₁₆ ('K'), 01010101₂ = 55₁₆ ('U') → BUKU.",
      },
      {
        id: "f2-1.2.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah manusia tidak menulis atur cara terus dalam bahasa mesin?",
        options: [
          { id: "a", text: "Bahasa mesin tidak difahami oleh komputer" },
          { id: "b", text: "Bahasa mesin untuk warna sahaja" },
          { id: "c", text: "Prosesnya rumit dan tidak efisien" },
          { id: "d", text: "Komputer tidak boleh menyimpan nilai 1 dan 0" },
        ],
        answer: "c",
        explanation: "Bahasa mesin hanya terdiri daripada nilai 1 dan 0, maka sangat rumit untuk ditulis oleh manusia. Sebab itu bahasa yang dapat diterjemah diperlukan.",
      },
      {
        id: "f2-1.2.4-q12",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap perkara dengan keterangannya.",
        pairs: [
          { id: "p1", left: "Kod aksara", right: "Rentetan nombor yang dijanakan apabila butang papan kekunci ditekan" },
          { id: "p2", left: "Sistem piawai ASCII", right: "Membolehkan komponen pelbagai pengeluar beroperasi dengan betul" },
          { id: "p3", left: "Mikropemproses", right: "Pemproses yang terkandung dalam satu atau beberapa cip" },
          { id: "p4", left: "Ruang kosong", right: "Satu aksara walaupun tidak kelihatan pada skrin" },
        ],
        explanation: "Setiap butang menjanakan kod aksara, termasuk ruang kosong. Kod itu mengikut piawaian ASCII supaya komponen yang berbeza dapat berfungsi bersama.",
      },
      {
        id: "f2-1.2.4-q13",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap bahasa atau kod dengan cirinya.",
        pairs: [
          { id: "p1", left: "Bahasa mesin", right: "Hanya terdiri daripada nilai 1 dan 0" },
          { id: "p2", left: "Pengekodan ASCII", right: "Bahasa penterjemahan antara manusia dengan komputer" },
          { id: "p3", left: "Bahasa himpunan", right: "Biasa memaparkan nombor perenambelasan" },
          { id: "p4", left: "BASIC", right: "Selalu memaparkan nombor perpuluhan" },
        ],
        explanation: "Komputer hanya memahami bahasa mesin. Pengekodan ASCII menterjemah antara aksara yang difahami manusia dengan nilai 1 dan 0.",
      },
      {
        id: "f2-1.2.4-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Papan kekunci keluaran Syarikat P berfungsi dengan betul pada komputer keluaran Syarikat Q. Apakah yang membolehkan keadaan ini?",
        options: [
          { id: "a", text: "Kedua-duanya mengikut piawaian ASCII" },
          { id: "b", text: "Kedua-duanya berwarna sama" },
          { id: "c", text: "Kedua-duanya memproses nombor perpuluhan" },
          { id: "d", text: "Kedua-duanya dibina oleh pengeluar yang sama" },
        ],
        answer: "a",
        explanation: "Sistem piawai ASCII membolehkan komponen daripada pelbagai pengeluar beroperasi dengan betul kerana setiap aksara mempunyai kod yang sama.",
      },
      {
        id: "f2-1.2.4-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Siti menekan butang “K” pada papan kekunci dan satu rentetan nombor dijanakan. Apakah nama nombor itu?",
        options: [
          { id: "a", text: "Kod aksara" },
          { id: "b", text: "Kod warna" },
          { id: "c", text: "Nilai tempat" },
          { id: "d", text: "Subskrip" },
        ],
        answer: "a",
        explanation: "Nombor yang mewakili sesuatu simbol atau aksara dikenali sebagai kod aksara. ASCII ialah satu sistem pengekodan yang memberi kod itu.",
      },
      {
        id: "f2-1.2.4-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Makmal komputer menggunakan peralatan pemprosesan data yang **berlainan jenis**. Semuanya mengikut sistem piawai ASCII. Apakah kesannya?",
        options: [
          { id: "a", text: "Peralatan itu tidak lagi memerlukan perisian" },
          { id: "b", text: "Setiap peralatan menggunakan kod aksara yang berbeza" },
          { id: "c", text: "Peralatan itu dapat berkomunikasi antara satu sama lain" },
          { id: "d", text: "Data dalam peralatan itu tidak boleh disalin" },
        ],
        answer: "c",
        explanation: "Sistem piawai ASCII membolehkan peralatan yang berlainan jenis berfungsi dan berkomunikasi antara satu sama lain, kerana semuanya menggunakan kod aksara yang sama.",
      },
      {
        id: "f2-1.2.4-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Komputer hanya memproses nombor perduaan, tetapi kita menaip huruf dan simbol. Sistem pengekodan seperti **ASCII** membolehkan ...",
        options: [
          { id: "a", text: "manusia berinteraksi dengan komputer" },
          { id: "b", text: "komputer menyimpan huruf tanpa nombor perduaan" },
          { id: "c", text: "papan kekunci berfungsi tanpa komputer" },
          { id: "d", text: "manusia menulis semua arahan dalam bahasa mesin" },
        ],
        answer: "a",
        explanation: "ASCII memberikan satu kod nombor kepada setiap aksara. Dengan kod ini, huruf yang ditaip oleh manusia dapat diproses oleh komputer, jadi manusia boleh berinteraksi dengan komputer.",
      },
      {
        id: "f2-1.2.4-q18",
        kind: "input",
        skill: "apply",
        prompt: "Kod ASCII bagi `'K'` ialah 75₁₀. Apakah kod itu dalam nombor **perenambelasan**? Tulis tanpa subskrip.",
        inputMode: "text",
        accept: ["4B"],
        explanation: "75 ÷ 16 = 4 baki 11, dan 11 ditulis sebagai B. Jadi kodnya 4B₁₆.",
      },
    ],
  },

  {
    id: "f2-1.2",
    code: "1.2",
    title: "Cabaran Penguasaan Bab 1: Perwakilan Data (Asas 8 & Asas 16)",
    titleMs: "Cabaran Penguasaan Bab 1: Sistem Perlapanan & Perenambelasan",
    game: "escape-room",
    boss: true,
    objective:
      "Mengintegrasikan kemahiran penukaran nombor perlapanan, perenambelasan, perduaan, perpuluhan serta pengekodan ASCII bahasa mesin dan kod warna RGB.",
    draw: 9,
    items: [
      {
        id: "f2-1.2-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 1: Tukarkan nombor perlapanan `372₈` secara terus kepada nombor perenambelasan (melalui perduaan)! (Tulis jawapan tanpa subskrip)",
        accept: ["FA", "fa"],
        traps: [{ answer: "AF", misconception: "hex-rem-topdown" }],
        explanation:
          "372₈ → `011 111 010₂` → kumpulkan 4 bit dari kanan: `1111 1010₂` → F, A = FA₁₆ (kedua-duanya bersamaan 250₁₀!).",
      },
      {
        id: "f2-1.2-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 2: Tukarkan nombor perenambelasan `B6₁₆` secara terus kepada nombor perlapanan! (Tulis jawapan tanpa subskrip)",
        accept: ["266"],
        traps: [{ answer: "182", misconception: "hex-place-wrong" }],
        explanation:
          "B6₁₆ → `1011 0110₂` → kumpulkan 3 bit dari kanan: `010 110 110₂` → 2, 6, 6 = 266₈.",
      },
      {
        id: "f2-1.2-q03",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Kunci 3: Berapakah hasil tambah `20₈ + 1A₁₆` dalam nombor perpuluhan?",
        accept: ["42"],
        traps: [{ answer: "36", misconception: "hex-place-wrong" }],
        explanation:
          "20₈ = 16₁₀ dan 1A₁₆ = 16 + 10 = 26₁₀. Jumlah = 16 + 26 = 42₁₀.",
      },
      {
        id: "f2-1.2-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 4: Kod ASCII bagi `'M'` ialah `77₁₀`. Nyatakan kod ASCII `'M'` dalam nombor perenambelasan. (Tulis jawapan tanpa subskrip)",
        accept: ["4D", "4d"],
        traps: [{ answer: "115", misconception: "hex-group-3bits" }],
        explanation:
          "77 ÷ 16 = 4 baki 13 (D) → 4D₁₆.",
      },
      {
        id: "f2-1.2-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 5: Asingkan setiap kaedah atau ciri berikut kepada Sistem Perlapanan (Asas 8) atau Sistem Perenambelasan (Asas 16).",
        buckets: [
          { id: "oct", label: "Asas 8 (Perlapanan)" },
          { id: "hex", label: "Asas 16 (Perenambelasan)" },
        ],
        cards: [
          { id: "c1", text: "Mengumpulkan 3 digit perduaan dari kanan [4, 2, 1]", bucket: "oct", misconception: "hex-group-3bits" },
          { id: "c2", text: "Satu aksara 8-bit ASCII diwakili oleh 3 digit (cth: 'A' = 101₈)", bucket: "oct" },
          { id: "c3", text: "Mengumpulkan 4 digit perduaan dari kanan [8, 4, 2, 1]", bucket: "hex", misconception: "hex-group-3bits" },
          { id: "c4", text: "Satu aksara 8-bit ASCII diwakili oleh 2 digit (cth: 'A' = 41₁₆)", bucket: "hex" },
          { id: "c5", text: "Menggunakan simbol 0–9 dan A–F", bucket: "hex" },
          { id: "c6", text: "Nilai tempat ketiga dari kanan ialah 64", bucket: "oct", misconception: "hex-place-wrong" },
        ],
        explanation:
          "Asas 8 mengumpulkan 3 bit (nilai tempat kuasa 8: 1, 8, 64), manakala Asas 16 mengumpulkan 4 bit (nilai tempat kuasa 16: 1, 16, 256) dengan simbol 0–9 dan A–F.",
      },
      {
        id: "f2-1.2-q06",
        kind: "order",
        skill: "analyse",
        prompt:
          "Kunci 6: Susun empat nombor berikut daripada nilai PALING KECIL kepada PALING BESAR.",
        steps: [
          { id: "s1", text: "11110₂" },
          { id: "s2", text: "20₁₆" },
          { id: "s3", text: "50₈" },
          { id: "s4", text: "2F₁₆" },
        ],
        misconception: "hex-place-wrong",
        explanation:
          "11110₂ = 30₁₀, 20₁₆ = 32₁₀, 50₈ = 40₁₀, dan 2F₁₆ = 32 + 15 = 47₁₀.",
      },
      {
        id: "f2-1.2-q07",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 7: Pilih DUA perwakilan yang setara dengan nombor perpuluhan `68₁₀` (kod ASCII aksara `'D'`).",
        options: [
          { id: "a", text: "104₈" },
          { id: "b", text: "44₁₆" },
          { id: "c", text: "68₈", misconception: "oct-place-base10" },
          { id: "d", text: "4D₁₆" },
        ],
        answer: ["a", "b"],
        explanation:
          "68₁₀ = 01000100₂ = 104₈ (dalam perlapanan) dan 44₁₆ (dalam perenambelasan).",
      },
      {
        id: "f2-1.2-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Kunci 8: Warna latar laman sesawang ditetapkan kepada `#0080FF`. Pernyataan manakah paling tepat menghuraikan warna ini?",
        options: [
          { id: "a", text: "Tiada merah (0), hijau separuh (128₁₀) dan biru maksimum (255₁₀)" },
          { id: "b", text: "Tiada merah (0), hijau = 80₁₀, dan biru = 100₁₀", misconception: "hex-place-wrong" },
          { id: "c", text: "Merah maksimum (255₁₀), hijau separuh (128₁₀) dan tiada biru (0)", misconception: "hex-rem-topdown" },
          { id: "d", text: "Kod tidak sah kerana huruf F bukan digit nombor", misconception: "hex-letters-invalid" },
        ],
        answer: "a",
        explanation:
          "00₁₆ = 0 (Merah), 80₁₆ = 8 × 16 = 128₁₀ (Hijau), FF₁₆ = 255₁₀ (Biru), menghasilkan rona biru langit cerah.",
      },
      {
        id: "f2-1.2-q09",
        kind: "mcq",
        skill: "apply",
        prompt: "Kunci 9: Kod ASCII dalam nombor perenambelasan: `A = 41₁₆`, `I = 49₁₆`, `K = 4B₁₆`, `O = 4F₁₆`, `R = 52₁₆`, `T = 54₁₆`. Nyahkod mesej `4B₁₆ 49₁₆ 54₁₆ 41₁₆`.",
        options: [
          { id: "a", text: "KITA" },
          { id: "b", text: "KOTA" },
          { id: "c", text: "KIRA" },
          { id: "d", text: "KATA" },
        ],
        answer: "a",
        explanation:
          "4B₁₆ = 75 ('K'), 49₁₆ = 73 ('I'), 54₁₆ = 84 ('T'), 41₁₆ = 65 ('A') → KITA.",
      },
      {
        id: "f2-1.2-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 10: Satu alamat ingatan 32-bit dalam komputer ditulis dalam bentuk perduaan sepanjang 32 digit. Berapakah digit yang diperlukan jika alamat yang sama dipaparkan dalam nombor perenambelasan?",
        options: [
          { id: "a", text: "8 digit perenambelasan" },
          { id: "b", text: "16 digit perenambelasan" },
          { id: "c", text: "4 digit perenambelasan" },
          { id: "d", text: "11 digit perenambelasan", misconception: "hex-group-3bits" },
        ],
        answer: "a",
        explanation:
          "Setiap 4 bit diwakili oleh 1 digit perenambelasan, maka 32 bit ÷ 4 = tepat 8 digit perenambelasan.",
      },
      {
        id: "f2-1.2-q11",
        kind: "binary",
        skill: "apply",
        bits: 8,
        target: 212,
        prompt:
          "Kunci 11: Hidupkan suis 8-bit supaya mewakili nombor perenambelasan `D4₁₆` dalam bahasa mesin!",
        explanation:
          "D₁₆ (13) = `1101₂` dan 4₁₆ = `0100₂` → `11010100₂` (= 212₁₀).",
      },
      {
        id: "f2-1.2-q12",
        kind: "multi",
        skill: "analyse",
        prompt: "Kunci 12: Nombor perduaan ditukar kepada Asas 8 dan kepada Asas 16. Pilih SEMUA perkara yang SAMA dalam kedua-dua penukaran.",
        options: [
          { id: "a", text: "Setiap kumpulan mempunyai tiga digit", misconception: "hex-group-3bits" },
          { id: "b", text: "Kumpulan dibentuk bermula dari kanan" },
          { id: "c", text: "Sifar ditambah di bahagian paling kiri jika perlu" },
          { id: "d", text: "Abjad A hingga F boleh muncul dalam jawapan" },
          { id: "e", text: "Digit bagi setiap kumpulan dicantumkan" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Kedua-dua penukaran mengumpulkan digit dari kanan, menambah sifar di kiri dan mencantumkan hasilnya. Yang berbeza ialah saiz kumpulan, iaitu tiga atau empat digit, dan abjad A hingga F.",
      },
      {
        id: "f2-1.2-q13",
        kind: "sort",
        skill: "analyse",
        prompt: "Kunci 13: Asingkan setiap nombor mengikut nilainya dalam perpuluhan.",
        buckets: [
          { id: "d16", label: "16₁₀" },
          { id: "d64", label: "64₁₀" },
          { id: "d255", label: "255₁₀" },
        ],
        cards: [
          { id: "c1", text: "20₈", bucket: "d16" },
          { id: "c2", text: "10₁₆", bucket: "d16" },
          { id: "c3", text: "100₈", bucket: "d64" },
          { id: "c4", text: "40₁₆", bucket: "d64" },
          { id: "c5", text: "377₈", bucket: "d255" },
          { id: "c6", text: "FF₁₆", bucket: "d255" },
        ],
        explanation: "2 × 8 = 16 dan 1 × 16 = 16. 1 × 64 = 64 dan 4 × 16 = 64. 192 + 56 + 7 = 255 dan 240 + 15 = 255.",
      },
      {
        id: "f2-1.2-q14",
        kind: "order",
        skill: "apply",
        prompt: "Kunci 14: Susun langkah menukarkan `57₈` kepada nombor perenambelasan melalui nombor perduaan.",
        steps: [
          { id: "s1", text: "Tukarkan digit 5 dan 7 kepada 101 dan 111" },
          { id: "s2", text: "Cantumkan menjadi 101111" },
          { id: "s3", text: "Tambah dua sifar di kiri menjadi 00101111" },
          { id: "s4", text: "Bahagikan 00101111 kepada 0010 dan 1111" },
          { id: "s5", text: "Gantikan kumpulan itu dengan 2 dan F: 2F₁₆" },
        ],
        explanation: "Nombor perduaan menjadi jambatan antara Asas 8 dengan Asas 16. Semakan: 57₈ = 47₁₀ dan 2F₁₆ = 47₁₀.",
      },
      {
        id: "f2-1.2-q15",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 15: Jadual kod ASCII bagi perkataan BAKTI ini mempunyai SATU baris yang salah. Ketik baris itu.",
        lines: [
          "B = 01000010 = 42₁₆",
          "A = 01000001 = 41₁₆",
          "K = 01001011 = 4B₁₆",
          "T = 01010100 = 45₁₆",
          "I = 01001001 = 49₁₆",
        ],
        answer: 3,
        explanation: "01010100 dibahagikan kepada 0101 dan 0100, iaitu 5 dan 4. Kod yang betul bagi “T” ialah 54₁₆, bukan 45₁₆.",
      },
      {
        id: "f2-1.2-q16",
        kind: "input",
        skill: "apply",
        prompt: "Kunci 16: Kod warna sebuah butang ialah `#5A0000`. Berapakah nilai warna merahnya dalam nombor perpuluhan?",
        accept: ["90"],
        inputMode: "numeric",
        traps: [
          { answer: "91", misconception: "hex-letter-offbyone" },
          { answer: "60", misconception: "hex-place-wrong" },
          { answer: "50", misconception: "hex-place-wrong" },
        ],
        explanation: "Dua digit pertama ialah merah, iaitu 5A₁₆. (5 × 16) + (10 × 1) = 90₁₀.",
      },
      {
        id: "f2-1.2-q17",
        kind: "binary",
        skill: "apply",
        prompt: "Kunci 17: Aksara “I” mempunyai kod ASCII `49₁₆`. Hidupkan suis 8-bit untuk menunjukkan kod perduaannya.",
        bits: 8,
        target: 73,
        explanation: "4 menjadi 0100 dan 9 menjadi 1001. Kod perduaannya ialah 01001001, iaitu 73₁₀.",
      },
      {
        id: "f2-1.2-q18",
        kind: "match",
        skill: "understand",
        prompt: "Kunci 18: Padankan setiap penukaran dengan kaedahnya.",
        pairs: [
          { id: "p1", left: "Perpuluhan kepada perlapanan", right: "Bahagi dengan 8 dan baca baki" },
          { id: "p2", left: "Perpuluhan kepada perenambelasan", right: "Bahagi dengan 16 dan baca baki" },
          { id: "p3", left: "Perduaan kepada perlapanan", right: "Kumpulkan tiga digit dari kanan" },
          { id: "p4", left: "Perduaan kepada perenambelasan", right: "Kumpulkan empat digit dari kanan" },
          { id: "p5", left: "Perenambelasan kepada perpuluhan", right: "Darab digit dengan 1, 16, 256 dan jumlahkan" },
        ],
        explanation: "Penukaran daripada perpuluhan menggunakan bahagi dan baki. Penukaran daripada perduaan menggunakan kumpulan digit, dan penukaran kepada perpuluhan menggunakan nilai tempat.",
      },
    ],
  },
];

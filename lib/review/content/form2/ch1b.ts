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
        prompt:
          "Dalam Aktiviti 1.17 buku teks, lima kod ASCII `82, 65, 74, 73, 78` ditukar kepada `52₁₆ 41₁₆ 4A₁₆ 49₁₆ 4E₁₆`. Apakah perkataan yang diwakilinya? (Huruf besar)",
        accept: ["RAJIN"],
        explanation:
          "82='R' (52₁₆), 65='A' (41₁₆), 74='J' (4A₁₆), 73='I' (49₁₆), 78='N' (4E₁₆) → RAJIN.",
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
        id: "f2-1.2.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berapakah beza dalam nombor perenambelasan antara sebarang huruf besar ASCII (contoh `'A'` = `41₁₆`) dengan huruf kecilnya (`'a'` = `61₁₆`)?",
        options: [
          { id: "a", text: "20₁₆" },
          { id: "b", text: "32₁₆", misconception: "hex-place-wrong" },
          { id: "c", text: "10₁₆" },
          { id: "d", text: "40₁₆", misconception: "hex-group-3bits" },
        ],
        answer: "a",
        explanation:
          "61₁₆ − 41₁₆ = 20₁₆ (kerana 2 × 16 = 32₁₀). Maka `'B'` = 42₁₆ → `'b'` = 62₁₆, `'K'` = 4B₁₆ → `'k'` = 6B₁₆!",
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
        prompt:
          "Nyahkod setiap rentetan kod ASCII perenambelasan berikut kepada teks yang betul.",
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
        id: "f2-1.2.4-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Perkataan `Saya suka` (sebahagian daripada ayat dalam Aktiviti 1.20 buku teks) ditukarkan kepada kod ASCII perenambelasan. Berapakah jumlah pasangan digit perenambelasan yang terhasil?",
        options: [
          { id: "a", text: "9 pasangan digit (satu bagi setiap aksara)" },
          { id: "b", text: "8 pasangan digit kerana ruang kosong tiada kod ASCII", misconception: "hex-space-ignored" },
          { id: "c", text: "18 pasangan digit (dua bagi setiap aksara)" },
          { id: "d", text: "2 pasangan digit (satu bagi setiap perkataan)" },
        ],
        answer: "a",
        explanation:
          "Ruang kosong di antara `Saya` dan `suka` dikira sebagai satu aksara penuh (`20₁₆`), menjadikan jumlahnya 4 + 1 + 4 = 9 aksara (9 pasangan heksadesimal).",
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
        prompt:
          "Kunci 9: Nyahkod mesej kod ASCII perenambelasan `4B₁₆ 49₁₆ 54₁₆ 41₁₆`.",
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
    ],
  },
];

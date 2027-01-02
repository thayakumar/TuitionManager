import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "oct-allows-89":
    "Menganggap digit 8 atau 9 wujud dalam Sistem Nombor Perlapanan (Asas 8 hanya menggunakan lapan pilihan digit 0 hingga 7).",
  "oct-place-base10":
    "Menggunakan nilai tempat perpuluhan (1, 10, 100, 1000) atau perduaan (1, 2, 4, 8) dan bukannya kuasa lapan (1, 8, 64, 512, 4096).",
  "oct-rem-topdown":
    "Membaca baki pembahagian dengan 8 dari atas ke bawah dan bukannya secara menyongsang dari bawah ke atas.",
  "oct-div-quotient-swap":
    "Mencatat hasil bahagi dan bukannya baki pada langkah pembahagian dengan 8, atau berhenti membahagi sebelum hasil bahagi menjadi 0.",
  "oct-group-4bits":
    "Membahagikan nombor perduaan kepada kumpulan 4 bit (kaedah perenambelasan) dan bukannya kumpulan 3 bit untuk nombor perlapanan.",
  "oct-group-from-left":
    "Mengumpulkan tiga digit perduaan bermula dari sebelah kiri dan bukannya bermula dari kanan (bit paling kurang bererti).",
  "oct-ascii-case":
    "Tidak membezakan kod ASCII huruf besar ('A' = 65₁₀ = 101₈) dengan huruf kecil ('a' = 97₁₀ = 141₈) atau digit aksara ('0' = 48₁₀ = 60₈).",
  "oct-machine-direct":
    "Menganggap unit pemprosesan pusat (CPU) memproses nombor perlapanan atau bahasa pengaturcaraan secara terus tanpa diterjemah kepada bahasa mesin (perduaan 0 dan 1).",
  "oct-drop-mid-zeros":
    "Membuang sifar pendahulu pada kumpulan 3 bit di bahagian tengah/kanan, atau menggugurkan digit 0 bagi kumpulan `000`, semasa menukar antara nombor perlapanan dengan perduaan.",
  "oct-rem-range":
    "Tidak memahami julat baki apabila membahagi dengan 8: baki sentiasa 0 hingga 7 (termasuk 0 dan 7), tidak pernah 8 atau lebih.",
  "ascii-7bit-vs-8bit":
    "Keliru antara ASCII standard 7 bit (2⁷ = 128 aksara) dengan ASCII 8 bit yang dilanjutkan (2⁸ = 256 aksara).",
  "bin-weights-reversed":
    "Membaca nilai tempat nombor perduaan dari kiri ke kanan sebagai 1, 2, 4, 8… dan bukannya dari kanan ke kiri (2⁰ berada di paling kanan).",
};

export const checkpoints: Checkpoint[] = [
  {
    id: "f2-1.1.1",
    code: "1.1.1",
    title: "Perbezaan Nombor Perlapanan dan Perpuluhan",
    titleMs: "Perbezaan antara Nombor Perlapanan dan Nombor Perpuluhan",
    game: "group-sort",
    objective:
      "Membezakan ciri, pilihan digit, subskrip, nilai tempat dan turutan pembilangan antara sistem nombor perlapanan (Asas 8) dengan sistem nombor perpuluhan (Asas 10).",
    draw: 8,
    items: [
      {
        id: "f2-1.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan setiap ciri berikut kepada sistem nombor yang betul mengikut Jadual 1.3 dalam buku teks.",
        buckets: [
          { id: "oct", label: "Sistem Nombor Perlapanan" },
          { id: "dec", label: "Sistem Nombor Perpuluhan" },
        ],
        cards: [
          { id: "c1", text: "Dikenali sebagai Sistem Asas 8 atau sistem nombor oktal", bucket: "oct" },
          { id: "c2", text: "Mempunyai lapan pilihan digit bermula daripada 0 hingga 7", bucket: "oct", misconception: "oct-allows-89" },
          { id: "c3", text: "Nilai tempat ialah 1, 8, 64, 512 dan seterusnya", bucket: "oct", misconception: "oct-place-base10" },
          { id: "c4", text: "Dikenali sebagai Sistem Asas 10 atau sistem nombor desimal", bucket: "dec" },
          { id: "c5", text: "Mempunyai sepuluh pilihan digit bermula daripada 0 hingga 9", bucket: "dec" },
          { id: "c6", text: "Ditandakan dengan subskrip 10 pada hujung nombor seperti 1025₁₀", bucket: "dec" },
        ],
        explanation:
          "Sistem perlapanan (oktal / Asas 8) menggunakan digit 0–7 dengan nilai tempat kuasa 8 (8⁰, 8¹, 8², 8³…), manakala sistem perpuluhan (desimal / Asas 10) menggunakan digit 0–9 dengan nilai tempat kuasa 10.",
      },
      {
        id: "f2-1.1.1-q02",
        kind: "sort",
        skill: "apply",
        prompt:
          "Tentukan sama ada setiap perwakilan nombor berikut SAH atau TIDAK SAH sebagai nombor perlapanan (Asas 8).",
        buckets: [
          { id: "valid", label: "Sah dalam Asas 8" },
          { id: "invalid", label: "Tidak Sah dalam Asas 8" },
        ],
        cards: [
          { id: "c1", text: "2001₈", bucket: "valid" },
          { id: "c2", text: "7054₈", bucket: "valid" },
          { id: "c3", text: "1760₈", bucket: "valid" },
          { id: "c4", text: "128₈", bucket: "invalid", misconception: "oct-allows-89" },
          { id: "c5", text: "490₈", bucket: "invalid", misconception: "oct-allows-89" },
          { id: "c6", text: "807₈", bucket: "invalid", misconception: "oct-allows-89" },
        ],
        explanation:
          "Sebarang nombor yang mengandungi digit 8 atau 9 tidak sah dalam Sistem Asas 8 kerana pilihan digit perlapanan hanya bermula daripada 0 hingga 7.",
      },
      {
        id: "f2-1.1.1-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan nilai tempat berikut mengikut sistem nombor yang sepadan.",
        buckets: [
          { id: "oct", label: "Nilai Tempat Perlapanan (8ⁿ)" },
          { id: "dec", label: "Nilai Tempat Perpuluhan (10ⁿ)" },
        ],
        cards: [
          { id: "c1", text: "8¹ = 8", bucket: "oct" },
          { id: "c2", text: "8² = 64", bucket: "oct", misconception: "oct-place-base10" },
          { id: "c3", text: "8³ = 512", bucket: "oct", misconception: "oct-place-base10" },
          { id: "c4", text: "10¹ = 10", bucket: "dec" },
          { id: "c5", text: "10² = 100", bucket: "dec" },
          { id: "c6", text: "10³ = 1000", bucket: "dec" },
        ],
        explanation:
          "Nilai tempat perlapanan meningkat mengikut kuasa 8 (1, 8, 64, 512, 4096), manakala nilai tempat perpuluhan meningkat mengikut kuasa 10 (1, 10, 100, 1000).",
      },
      {
        id: "f2-1.1.1-q04",
        kind: "sort",
        skill: "apply",
        prompt:
          "Bagi nombor perlapanan `3075₈`, padankan setiap pernyataan nilai digit ke dalam bakul BETUL atau SALAH.",
        buckets: [
          { id: "true", label: "Pernyataan Betul" },
          { id: "false", label: "Pernyataan Salah" },
        ],
        cards: [
          { id: "c1", text: "Nilai digit 5 ialah 5 × 8⁰ = 5", bucket: "true" },
          { id: "c2", text: "Nilai digit 7 ialah 7 × 8¹ = 56", bucket: "true" },
          { id: "c3", text: "Nilai digit 3 ialah 3 × 8³ = 1536", bucket: "true" },
          { id: "c4", text: "Nilai digit 7 ialah 7 × 10 = 70", bucket: "false", misconception: "oct-place-base10" },
          { id: "c5", text: "Nilai digit 3 ialah 3 × 1000 = 3000", bucket: "false", misconception: "oct-place-base10" },
        ],
        explanation:
          "Dalam `3075₈`, nilai tempat dari kanan ke kiri ialah 8⁰ (1), 8¹ (8), 8² (64) dan 8³ (512). Maka nilai digit 3 ialah 3 × 512 = 1536, bukannya 3000.",
      },
      {
        id: "f2-1.1.1-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan situasi kegunaan dan sifat berikut kepada sistem nombor yang tepat.",
        buckets: [
          { id: "oct", label: "Sistem Perlapanan" },
          { id: "dec", label: "Sistem Perpuluhan" },
        ],
        cards: [
          { id: "c1", text: "Meringkaskan perwakilan nombor perduaan yang panjang dalam pengkomputeran", bucket: "oct" },
          { id: "c2", text: "Selepas digit 7, nombor seterusnya ialah 10₈", bucket: "oct", misconception: "oct-allows-89" },
          { id: "c3", text: "Selepas nombor 17₈, nombor seterusnya ialah 20₈", bucket: "oct", misconception: "oct-allows-89" },
          { id: "c4", text: "Digunakan secara meluas dalam urusan perbankan dan pengiraan wang harian", bucket: "dec" },
          { id: "c5", text: "Selepas digit 7, dua nombor seterusnya ialah 8₁₀ dan 9₁₀", bucket: "dec" },
        ],
        explanation:
          "Apabila membilang dalam sistem perlapanan, selepas 7₈ terus menjadi 10₈, dan selepas 17₈ terus menjadi 20₈ kerana tiada digit 8 atau 9.",
      },
      {
        id: "f2-1.1.1-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apabila kita membilang secara menaik dalam sistem nombor perlapanan, apakah nombor yang hadir sejurus selepas `7₈`?",
        options: [
          { id: "a", text: "10₈" },
          { id: "b", text: "8₈", misconception: "oct-allows-89" },
          { id: "c", text: "11₈" },
          { id: "d", text: "80₈", misconception: "oct-allows-89" },
        ],
        answer: "a",
        explanation:
          "Sistem perlapanan hanya mempunyai digit 0 hingga 7. Selepas 7₈, nilai tempat sa kembali kepada 0 dan nilai tempat lapanan bertambah 1 menjadi 10₈.",
      },
      {
        id: "f2-1.1.1-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah tiga nombor perlapanan yang seterusnya selepas `16₈`?",
        options: [
          { id: "a", text: "17₈, 20₈, 21₈" },
          { id: "b", text: "17₈, 18₈, 19₈", misconception: "oct-allows-89" },
          { id: "c", text: "20₈, 21₈, 22₈" },
          { id: "d", text: "17₈, 100₈, 101₈" },
        ],
        answer: "a",
        explanation:
          "Selepas 16₈ ialah 17₈. Memandangkan digit 7 ialah digit terbesar dalam Asas 8, nombor selepas 17₈ ialah 20₈ diikuti 21₈.",
      },
      {
        id: "f2-1.1.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah nilai tempat yang kelima dari kanan (iaitu `8⁴`) dalam sistem nombor perlapanan?",
        options: [
          { id: "a", text: "4096" },
          { id: "b", text: "512" },
          { id: "c", text: "10 000", misconception: "oct-place-base10" },
          { id: "d", text: "1024" },
        ],
        answer: "a",
        explanation:
          "Lima nilai tempat pertama nombor perlapanan dari kanan ialah 8⁰ = 1, 8¹ = 8, 8² = 64, 8³ = 512 dan 8⁴ = 4096 (Jadual 1.4 buku teks).",
      },
      {
        id: "f2-1.1.1-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berapakah nilai digit `2` dalam nombor perlapanan `2001₈`?",
        options: [
          { id: "a", text: "1024" },
          { id: "b", text: "2000", misconception: "oct-place-base10" },
          { id: "c", text: "512" },
          { id: "d", text: "128" },
        ],
        answer: "a",
        explanation:
          "Digit 2 berada pada nilai tempat 8³ = 512. Maka nilai digitnya ialah 2 × 512 = 1024 (Jadual 1.2 buku teks).",
      },
      {
        id: "f2-1.1.1-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah sistem nombor perlapanan diperkenalkan dalam bidang pengkomputeran sedangkan komputer memproses data dalam sistem perduaan?",
        options: [
          { id: "a", text: "Untuk meringkaskan rentetan nombor perduaan 32-bit atau 64-bit yang sukar dibaca" },
          { id: "b", text: "Kerana litar elektronik komputer mempunyai lapan tahap voltan berbeza", misconception: "oct-machine-direct" },
          { id: "c", text: "Untuk menggantikan penggunaan sistem perpuluhan dalam urusan perbankan harian" },
          { id: "d", text: "Kerana nombor perlapanan tidak memerlukan pengekodan ASCII" },
        ],
        answer: "a",
        explanation:
          "Data perduaan 32-bit atau 64-bit sangat panjang dan sukar dibaca oleh manusia; sistem perlapanan memendekkan setiap 3 bit kepada 1 digit oktal.",
      },
      {
        id: "f2-1.1.1-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Sistem nombor perlapanan digunakan dalam pengkomputeran kerana satu kelebihan. Apakah kelebihan itu?",
        options: [
          { id: "a", text: "Difahami terus oleh komputer tanpa sebarang penukaran", misconception: "oct-machine-direct" },
          { id: "b", text: "Mudah ditukar kepada perduaan dan sebaliknya" },
          { id: "c", text: "Mempunyai lebih banyak digit daripada perpuluhan" },
          { id: "d", text: "Boleh ditulis tanpa sebarang nilai tempat" },
        ],
        answer: "b",
        explanation: "Sistem perlapanan dan sistem perduaan dapat saling bertukar dengan mudah. Oleh itu, nombor perduaan yang panjang dapat ditulis dengan lebih pendek dan kemas.",
      },
      {
        id: "f2-1.1.1-q12",
        kind: "sort",
        skill: "understand",
        prompt: "Lihat subskrip di hujung setiap nombor. Asingkan nombor itu mengikut sistem nombornya.",
        buckets: [
          { id: "oct", label: "Nombor perlapanan" },
          { id: "dec", label: "Nombor perpuluhan" },
        ],
        cards: [
          { id: "c1", text: "2001₈", bucket: "oct" },
          { id: "c2", text: "57₈", bucket: "oct" },
          { id: "c3", text: "112₈", bucket: "oct" },
          { id: "c4", text: "1025₁₀", bucket: "dec" },
          { id: "c5", text: "57₁₀", bucket: "dec" },
          { id: "c6", text: "74₁₀", bucket: "dec" },
        ],
        explanation: "Subskrip 8 menandakan nombor perlapanan dan subskrip 10 menandakan nombor perpuluhan. Tanpa subskrip, `57` boleh dibaca sebagai dua nilai yang berbeza.",
      },
      {
        id: "f2-1.1.1-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Farid mahu menunjukkan bahawa `345` ialah nombor perlapanan. Penulisan manakah yang betul?",
        options: [
          { id: "a", text: "345₁₀" },
          { id: "b", text: "₈345" },
          { id: "c", text: "345⁸" },
          { id: "d", text: "345₈" },
        ],
        answer: "d",
        explanation: "Nombor perlapanan ditanda dengan subskrip 8 pada hujung nombor, iaitu 345₈. Tanda di atas seperti 345⁸ pula bermaksud kuasa.",
      },
      {
        id: "f2-1.1.1-q14",
        kind: "sort",
        skill: "apply",
        prompt: "Berapakah nilai digit `6` dalam setiap nombor ini? Asingkan mengikut nilainya.",
        buckets: [
          { id: "v6", label: "Nilai digit ialah 6" },
          { id: "v48", label: "Nilai digit ialah 48" },
          { id: "v384", label: "Nilai digit ialah 384" },
        ],
        cards: [
          { id: "c1", text: "706₈", bucket: "v6" },
          { id: "c2", text: "26₁₀", bucket: "v6" },
          { id: "c3", text: "61₈", bucket: "v48", misconception: "oct-place-base10" },
          { id: "c4", text: "162₈", bucket: "v48", misconception: "oct-place-base10" },
          { id: "c5", text: "640₈", bucket: "v384", misconception: "oct-place-base10" },
          { id: "c6", text: "1600₈", bucket: "v384", misconception: "oct-place-base10" },
        ],
        explanation: "Nilai digit bergantung pada kedudukannya. Dalam nombor perlapanan, 6 × 1 = 6, 6 × 8 = 48 dan 6 × 64 = 384.",
      },
      {
        id: "f2-1.1.1-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud sistem pengendalian 32 bit?",
        options: [
          { id: "a", text: "Komputer mengendalikan 32 bit data serentak" },
          { id: "b", text: "Komputer membuka 32 program pada masa yang sama" },
          { id: "c", text: "Komputer mengira dengan Sistem Asas 32 sahaja" },
          { id: "d", text: "Komputer mempunyai 32 papan kekunci" },
        ],
        answer: "a",
        explanation: "Sistem pengendalian 32 bit membolehkan komputer mengendalikan 32 bit data pada masa yang sama. Data 32 bit panjang dalam perduaan, maka sistem perlapanan membantu memendekkannya.",
      },
      {
        id: "f2-1.1.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Kaum Yuki mengira menggunakan ruang di antara jari kedua-dua belah tangan. Mengapakah cara ini menjadi pengiraan perlapanan?",
        options: [
          { id: "a", text: "Setiap tangan mempunyai lapan jari" },
          { id: "b", text: "Mereka mengira kesemua sepuluh jari" },
          { id: "c", text: "Terdapat lapan ruang di antara jari" },
          { id: "d", text: "Mereka menulis digit 1 hingga 8 sahaja", misconception: "oct-allows-89" },
        ],
        answer: "c",
        explanation: "Setiap tangan mempunyai empat ruang di antara jari, maka dua tangan mempunyai lapan ruang. Mengira dengan lapan ruang menghasilkan sistem Asas 8.",
      },
      {
        id: "f2-1.1.1-q17",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap nombor perlapanan dengan nombor perlapanan yang datang selepasnya.",
        pairs: [
          { id: "p1", left: "7₈", right: "10₈" },
          { id: "p2", left: "17₈", right: "20₈" },
          { id: "p3", left: "26₈", right: "27₈" },
          { id: "p4", left: "77₈", right: "100₈" },
        ],
        explanation: "Digit terbesar dalam perlapanan ialah 7. Selepas 7, digit itu kembali kepada 0 dan 1 dibawa ke tempat di sebelah kiri.",
      },
    ],
  },

  {
    id: "f2-1.1.2-i",
    code: "1.1.2(i)",
    title: "Penukaran Perpuluhan kepada Perlapanan",
    titleMs: "Penukaran Nombor Perpuluhan kepada Nombor Perlapanan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perpuluhan kepada nombor perlapanan menggunakan kaedah bahagi dengan 8 dan gunakan bakinya secara menyongsang.",
    draw: 10,
    items: [
      {
        id: "f2-1.1.2-i-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `58₁₀` kepada nombor perlapanan menggunakan kaedah bahagi dengan 8 dan gunakan bakinya. (Tulis digit sahaja tanpa subskrip)",
        accept: ["72"],
        traps: [
          { answer: "27", misconception: "oct-rem-topdown" },
          { answer: "70", misconception: "oct-div-quotient-swap" },
        ],
        explanation:
          "58 ÷ 8 = 7 baki 2; 7 ÷ 8 = 0 baki 7. Baca baki dari bawah ke atas menghasilkan 72₈.",
      },
      {
        id: "f2-1.1.2-i-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `83₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["123"],
        traps: [
          { answer: "321", misconception: "oct-rem-topdown" },
          { answer: "103", misconception: "oct-div-quotient-swap" },
        ],
        explanation:
          "83 ÷ 8 = 10 baki 3; 10 ÷ 8 = 1 baki 2; 1 ÷ 8 = 0 baki 1. Baki dibaca dari bawah ke atas ialah 123₈.",
      },
      {
        id: "f2-1.1.2-i-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `128₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["200"],
        traps: [
          { answer: "002", misconception: "oct-rem-topdown" },
          { answer: "2", misconception: "oct-rem-topdown" },
          { answer: "160", misconception: "oct-div-quotient-swap" },
        ],
        explanation:
          "128 ÷ 8 = 16 baki 0; 16 ÷ 8 = 2 baki 0; 2 ÷ 8 = 0 baki 2. Baki dari bawah ke atas ialah 200₈ (semakan: 2 × 64 = 128).",
      },
      {
        id: "f2-1.1.2-i-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `250₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["372"],
        traps: [
          { answer: "273", misconception: "oct-rem-topdown" },
          { answer: "312", misconception: "oct-div-quotient-swap" },
        ],
        explanation:
          "250 ÷ 8 = 31 baki 2; 31 ÷ 8 = 3 baki 7; 3 ÷ 8 = 0 baki 3. Baca dari bawah ke atas = 372₈.",
      },
      {
        id: "f2-1.1.2-i-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `379₁₀` kepada nombor perlapanan (Aktiviti 1.3 buku teks). (Tulis digit sahaja)",
        accept: ["573"],
        traps: [{ answer: "375", misconception: "oct-rem-topdown" }],
        explanation:
          "379 ÷ 8 = 47 baki 3; 47 ÷ 8 = 5 baki 7; 5 ÷ 8 = 0 baki 5. Baca dari bawah ke atas = 573₈.",
      },
      {
        id: "f2-1.1.2-i-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `543₁₀` kepada nombor perlapanan (Praktis 1.1 buku teks). (Tulis digit sahaja)",
        accept: ["1037"],
        traps: [{ answer: "7301", misconception: "oct-rem-topdown" }],
        explanation:
          "543 ÷ 8 = 67 baki 7; 67 ÷ 8 = 8 baki 3; 8 ÷ 8 = 1 baki 0; 1 ÷ 8 = 0 baki 1. Baki dari bawah ke atas ialah 1037₈.",
      },
      {
        id: "f2-1.1.2-i-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `614₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["1146"],
        traps: [{ answer: "6411", misconception: "oct-rem-topdown" }],
        explanation:
          "614 ÷ 8 = 76 baki 6; 76 ÷ 8 = 9 baki 4; 9 ÷ 8 = 1 baki 1; 1 ÷ 8 = 0 baki 1. Baki dari bawah ke atas = 1146₈.",
      },
      {
        id: "f2-1.1.2-i-q08",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perpuluhan `1008₁₀` kepada nombor perlapanan (Aktiviti 1.3 buku teks). (Tulis digit sahaja)",
        accept: ["1760"],
        traps: [
          { answer: "0671", misconception: "oct-rem-topdown" },
          { answer: "671", misconception: "oct-rem-topdown" },
        ],
        explanation:
          "1008 ÷ 8 = 126 baki 0; 126 ÷ 8 = 15 baki 6; 15 ÷ 8 = 1 baki 7; 1 ÷ 8 = 0 baki 1. Baki dari bawah ke atas = 1760₈.",
      },
      {
        id: "f2-1.1.2-i-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam kaedah bahagi dengan 8 dan gunakan bakinya, bilakah proses pembahagian berulang dihentikan?",
        options: [
          { id: "a", text: "Apabila hasil bahagi menjadi 0" },
          { id: "b", text: "Sebaik sahaja baki pertama bernilai 0 diperoleh", misconception: "oct-div-quotient-swap" },
          { id: "c", text: "Selepas tepat tiga kali pembahagian sahaja" },
          { id: "d", text: "Apabila baki menjadi lebih besar daripada 8", misconception: "oct-allows-89" },
        ],
        answer: "a",
        explanation:
          "Pembahagian dengan 8 diteruskan sehingga hasil bahagi menjadi 0 (tidak boleh dibahagi lagi), kemudian semua baki dibaca dari bawah ke atas.",
      },
      {
        id: "f2-1.1.2-i-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Hakim menukarkan `2266₁₀` kepada nombor perlapanan seperti Contoh 1.1:\n`2266 ÷ 8 = 283 baki 2`\n`283 ÷ 8 = 35 baki 3`\n`35 ÷ 8 = 4 baki 3`\n`4 ÷ 8 = 0 baki 4`\nDia menulis jawapan akhir sebagai `2334₈`. Apakah kesilapan Hakim?",
        options: [
          { id: "a", text: "Dia membaca baki dari atas ke bawah; jawapannya ialah `4332₈`" },
          { id: "b", text: "Dia sepatutnya membahagi dengan 10 dan bukannya 8 pada setiap langkah", misconception: "oct-place-base10" },
          { id: "c", text: "Dia sepatutnya berhenti pada baris `35 ÷ 8 = 4 baki 3`", misconception: "oct-div-quotient-swap" },
          { id: "d", text: "Tiada kesilapan; `2334₈` ialah jawapan yang betul", misconception: "oct-rem-topdown" },
        ],
        answer: "a",
        explanation:
          "Baki mesti dibaca dari bawah ke atas. Baki pertama (2) ialah nilai tempat 8⁰ paling kanan, manakala baki terakhir (4) ialah nilai tempat 8³ paling kiri. Maka jawapan tepat ialah 4332₈.",
      },
      {
        id: "f2-1.1.2-i-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara nilai baki berikut, yang manakah TIDAK MUNGKIN terhasil apabila suatu nombor bulat positif dibahagikan dengan 8?",
        options: [
          { id: "a", text: "8" },
          { id: "b", text: "0", misconception: "oct-rem-range" },
          { id: "c", text: "5" },
          { id: "d", text: "7", misconception: "oct-rem-range" },
        ],
        answer: "a",
        explanation:
          "Apabila membahagi dengan 8, baki sentiasa berada dalam julat 0 hingga 7 sahaja. Jika baki kelihatan 8 atau lebih, hasil bahagi belum lengkap.",
      },
      {
        id: "f2-1.1.2-i-q12",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah perwakilan nombor perlapanan bagi `95₁₀`?",
        options: [
          { id: "a", text: "137₈" },
          { id: "b", text: "731₈", misconception: "oct-rem-topdown" },
          { id: "c", text: "117₈", misconception: "oct-div-quotient-swap" },
          { id: "d", text: "119₈", misconception: "oct-allows-89" },
        ],
        answer: "a",
        explanation:
          "95 ÷ 8 = 11 baki 7; 11 ÷ 8 = 1 baki 3; 1 ÷ 8 = 0 baki 1. Dibaca dari bawah ke atas memberikan 137₈.",
      },
      {
        id: "f2-1.1.2-i-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Sistem nombor manakah yang digunakan oleh semua komputer dan peralatan elektronik untuk menyimpan data?",
        options: [
          { id: "a", text: "Perlapanan", misconception: "oct-machine-direct" },
          { id: "b", text: "Perpuluhan" },
          { id: "c", text: "Perenambelasan" },
          { id: "d", text: "Perduaan" },
        ],
        answer: "d",
        explanation: "Komputer menyimpan data dalam nombor perduaan. Nombor perlapanan hanya digunakan untuk mewakili nombor perduaan yang panjang dengan lebih ringkas.",
      },
      {
        id: "f2-1.1.2-i-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Nombor perpuluhan `6` terus ditulis sebagai `6₈` tanpa langkah bahagi. Mengapakah?",
        options: [
          { id: "a", text: "6 ialah nombor genap yang kecil" },
          { id: "b", text: "6 tidak lebih besar daripada 7" },
          { id: "c", text: "6 tidak wujud dalam Sistem Asas 8" },
          { id: "d", text: "6 mesti dibahagi dengan 10 dahulu" },
        ],
        answer: "b",
        explanation: "Langkah bahagi dengan 8 bermula apabila nombor lebih besar daripada 7. Digit 0 hingga 7 sudah pun digit perlapanan.",
      },
      {
        id: "f2-1.1.2-i-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Aina mendapat `144₈` bagi `100₁₀`. Pengiraan manakah yang betul untuk menyemak jawapannya?",
        options: [
          { id: "a", text: "(1 × 100) + (4 × 10) + (4 × 1)", misconception: "oct-place-base10" },
          { id: "b", text: "(1 × 512) + (4 × 64) + (4 × 8)" },
          { id: "c", text: "(1 × 64) + (4 × 8) + (4 × 1)" },
          { id: "d", text: "(1 × 4) + (4 × 2) + (4 × 1)", misconception: "oct-place-base10" },
        ],
        answer: "c",
        explanation: "Untuk menyemak, darabkan setiap digit perlapanan dengan nilai tempatnya dan jumlahkan: 64 + 32 + 4 = 100. Hasilnya sama dengan nombor asal, maka jawapan Aina betul.",
      },
      {
        id: "f2-1.1.2-i-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Hafiz menukarkan `90₁₀` dan mendapat `123₈`. Dia menyemak: (1 × 64) + (2 × 8) + (3 × 1) = 83. Apakah kesimpulan yang betul?",
        options: [
          { id: "a", text: "Jawapan salah kerana 83 bukan 90" },
          { id: "b", text: "Jawapan betul kerana 83 < 90" },
          { id: "c", text: "Semakan salah kerana 64 bukan nilai tempat", misconception: "oct-place-base10" },
          { id: "d", text: "Semakan salah kerana digit mesti dibahagi" },
        ],
        answer: "a",
        explanation: "Hasil semakan mesti sama dengan nombor asal. Jawapan yang betul ialah 132₈ kerana 64 + 24 + 2 = 90.",
      },
      {
        id: "f2-1.1.2-i-q17",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perpuluhan `77₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["115"],
        inputMode: "text",
        traps: [
          { answer: "511", misconception: "oct-rem-topdown" },
        ],
        explanation: "77 ÷ 8 = 9 baki 5; 9 ÷ 8 = 1 baki 1; 1 ÷ 8 = 0 baki 1. Baki dibaca dari bawah ke atas ialah 115₈.",
      },
      {
        id: "f2-1.1.2-i-q18",
        kind: "input",
        skill: "apply",
        prompt: "Sebuah buku mempunyai `200₁₀` muka surat. Tulis bilangan itu dalam nombor perlapanan. (Tulis digit sahaja)",
        accept: ["310"],
        inputMode: "text",
        traps: [
          { answer: "013", misconception: "oct-rem-topdown" },
          { answer: "13", misconception: "oct-rem-topdown" },
        ],
        explanation: "200 ÷ 8 = 25 baki 0; 25 ÷ 8 = 3 baki 1; 3 ÷ 8 = 0 baki 3. Baki 0 yang pertama tetap ditulis, maka jawapannya 310₈.",
      },
      {
        id: "f2-1.1.2-i-q19",
        kind: "input",
        skill: "apply",
        prompt: "Dewan sekolah mempunyai `350₁₀` kerusi. Tukarkan `350₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["536"],
        inputMode: "text",
        traps: [
          { answer: "635", misconception: "oct-rem-topdown" },
        ],
        explanation: "350 ÷ 8 = 43 baki 6; 43 ÷ 8 = 5 baki 3; 5 ÷ 8 = 0 baki 5. Dari bawah ke atas: 536₈.",
      },
      {
        id: "f2-1.1.2-i-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Lengkapkan jalan kerja bagi `147₁₀`:\n`147 ÷ 8 = 18 baki X`\n`18 ÷ 8 = 2 baki Y`\n`2 ÷ 8 = 0 baki 2`\nApakah nilai X dan Y?",
        options: [
          { id: "a", text: "X = 3, Y = 2" },
          { id: "b", text: "X = 2, Y = 3" },
          { id: "c", text: "X = 11, Y = 2", misconception: "oct-rem-range" },
          { id: "d", text: "X = 18, Y = 2", misconception: "oct-div-quotient-swap" },
        ],
        answer: "a",
        explanation: "18 × 8 = 144, maka baki X ialah 147 − 144 = 3. 2 × 8 = 16, maka baki Y ialah 18 − 16 = 2. Jawapan penuh ialah 223₈.",
      },
      {
        id: "f2-1.1.2-i-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Seorang murid menukarkan 100₁₀ kepada nombor perlapanan. Tekan langkah yang salah.",
        lines: [
          "100 ÷ 8 = 12, baki 4",
          "12 ÷ 8 = 1, baki 3",
          "1 ÷ 8 = 0, baki 1",
          "Baki dibaca dari bawah ke atas",
        ],
        answer: 1,
        explanation: "1 × 8 = 8 dan 12 − 8 = 4, jadi bakinya 4. Jawapan yang betul ialah 144₈.",
      },
    ],
  },

  {
    id: "f2-1.1.2-ii",
    code: "1.1.2(ii)",
    title: "Penukaran Perlapanan kepada Perpuluhan",
    titleMs: "Penukaran Nombor Perlapanan kepada Nombor Perpuluhan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perlapanan kepada nombor perpuluhan dengan mendarabkan setiap digit dengan nilai tempat kuasa lapan (8ⁿ) dan menjumlahkannya.",
    draw: 10,
    items: [
      {
        id: "f2-1.1.2-ii-q01",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `74₈` kepada nombor perpuluhan. (Tulis nilai nombor sahaja)",
        accept: ["60"],
        traps: [
          { answer: "74", misconception: "oct-place-base10" },
          { answer: "39", misconception: "oct-rem-topdown" },
        ],
        explanation:
          "(7 × 8¹) + (4 × 8⁰) = 56 + 4 = 60₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q02",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `314₈` kepada nombor perpuluhan (Praktis 1.1 buku teks).",
        accept: ["204"],
        traps: [{ answer: "314", misconception: "oct-place-base10" }],
        explanation:
          "(3 × 64) + (1 × 8) + (4 × 1) = 192 + 8 + 4 = 204₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q03",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `701₈` kepada nombor perpuluhan (Praktis 1.1 buku teks).",
        accept: ["449"],
        traps: [
          { answer: "57", misconception: "oct-place-base10" },
          { answer: "701", misconception: "oct-place-base10" },
        ],
        explanation:
          "(7 × 64) + (0 × 8) + (1 × 1) = 448 + 0 + 1 = 449₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q04",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `1206₈` kepada nombor perpuluhan (Praktis 1.1 buku teks).",
        accept: ["646"],
        traps: [{ answer: "1206", misconception: "oct-place-base10" }],
        explanation:
          "(1 × 512) + (2 × 64) + (0 × 8) + (6 × 1) = 512 + 128 + 0 + 6 = 646₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q05",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `2046₈` kepada nombor perpuluhan (Praktis 1.1 buku teks).",
        accept: ["1062"],
        traps: [{ answer: "2046", misconception: "oct-place-base10" }],
        explanation:
          "(2 × 512) + (0 × 64) + (4 × 8) + (6 × 1) = 1024 + 0 + 32 + 6 = 1062₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q06",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `326₈` kepada nombor perpuluhan.",
        accept: ["214"],
        traps: [{ answer: "326", misconception: "oct-place-base10" }],
        explanation:
          "(3 × 64) + (2 × 8) + (6 × 1) = 192 + 16 + 6 = 214₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q07",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `105₈` kepada nombor perpuluhan.",
        accept: ["69"],
        traps: [{ answer: "13", misconception: "oct-place-base10" }],
        explanation:
          "(1 × 64) + (0 × 8) + (5 × 1) = 64 + 0 + 5 = 69₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q08",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Tukarkan nombor perlapanan `1000₈` kepada nombor perpuluhan.",
        accept: ["512"],
        traps: [
          { answer: "64", misconception: "oct-place-base10" },
          { answer: "1000", misconception: "oct-place-base10" },
        ],
        explanation:
          "Digit 1 berada pada kedudukan keempat dari kanan iaitu nilai tempat 8³ = 512. Maka 1000₈ = 512₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Ungkapan yang manakah menunjukkan langkah pengiraan yang betul bagi menukarkan `457₈` kepada nombor perpuluhan?",
        options: [
          { id: "a", text: "(4 × 64) + (5 × 8) + (7 × 1)" },
          { id: "b", text: "(4 × 512) + (5 × 64) + (7 × 8)", misconception: "oct-place-base10" },
          { id: "c", text: "(4 × 100) + (5 × 10) + (7 × 1)", misconception: "oct-place-base10" },
          { id: "d", text: "(4 × 4) + (5 × 2) + (7 × 1)", misconception: "oct-place-base10" },
        ],
        answer: "a",
        explanation:
          "Bagi nombor 3 digit perlapanan `457₈`, nilai tempat dari kiri ke kanan ialah 8² (64), 8¹ (8) dan 8⁰ (1).",
      },
      {
        id: "f2-1.1.2-ii-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara nombor berikut, yang manakah mempunyai nilai perpuluhan PALING BESAR?",
        options: [
          { id: "a", text: "102₈" },
          { id: "b", text: "77₈" },
          { id: "c", text: "64₁₀" },
          { id: "d", text: "100₈" },
        ],
        answer: "a",
        explanation:
          "102₈ = 64 + 2 = 66₁₀; 77₈ = 56 + 7 = 63₁₀; 64₁₀ = 64; 100₈ = 64₁₀. Maka 102₈ (66₁₀) paling besar.",
      },
      {
        id: "f2-1.1.2-ii-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berapakah nilai perpuluhan bagi `504₈`?",
        options: [
          { id: "a", text: "324₁₀" },
          { id: "b", text: "44₁₀", misconception: "oct-place-base10" },
          { id: "c", text: "504₁₀", misconception: "oct-place-base10" },
          { id: "d", text: "352₁₀" },
        ],
        answer: "a",
        explanation:
          "(5 × 64) + (0 × 8) + (4 × 1) = 320 + 0 + 4 = 324₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Siti mengira `230₈` sebagai `(2 × 64) + (3 × 8) = 152₁₀`. Adakah pengiraan Siti betul?",
        options: [
          { id: "a", text: "Betul, kerana 0 × 8⁰ menghasilkan 0 maka jumlahnya kekal 128 + 24 = 152₁₀" },
          { id: "b", text: "Salah, kerana digit sifar di hujung mesti didarab dengan 1 menghasilkan 1", misconception: "oct-place-base10" },
          { id: "c", text: "Salah, kerana nilai tempat digit 2 ialah 512", misconception: "oct-place-base10" },
          { id: "d", text: "Salah, kerana 230₈ bersamaan 23₁₀" },
        ],
        answer: "a",
        explanation:
          "8⁰ = 1, tetapi digit pada nilai tempat tersebut ialah 0, maka 0 × 1 = 0. Jumlah (2 × 64) + (3 × 8) + 0 = 152₁₀ adalah tepat.",
      },
      {
        id: "f2-1.1.2-ii-q13",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perlapanan `63₈` kepada nombor perpuluhan.",
        accept: ["51"],
        inputMode: "numeric",
        traps: [
          { answer: "63", misconception: "oct-place-base10" },
        ],
        explanation: "(6 × 8) + (3 × 1) = 48 + 3 = 51₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q14",
        kind: "input",
        skill: "apply",
        prompt: "Skor sebuah permainan dipaparkan sebagai `217₈`. Berapakah skor itu dalam nombor perpuluhan?",
        accept: ["143"],
        inputMode: "numeric",
        traps: [
          { answer: "217", misconception: "oct-place-base10" },
        ],
        explanation: "(2 × 64) + (1 × 8) + (7 × 1) = 128 + 8 + 7 = 143₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q15",
        kind: "input",
        skill: "apply",
        prompt: "Tukarkan nombor perlapanan `3001₈` kepada nombor perpuluhan. Berhati-hati dengan digit sifar.",
        accept: ["1537"],
        inputMode: "numeric",
        explanation: "Digit 3 berada pada nilai tempat 512. (3 × 512) + 0 + 0 + (1 × 1) = 1536 + 1 = 1537₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Jadual nilai tempat mempunyai lajur 64, 8 dan 1. Di lajur manakah digit `2` bagi `52₈` ditulis?",
        options: [
          { id: "a", text: "Lajur 8" },
          { id: "b", text: "Lajur 64" },
          { id: "c", text: "Lajur 1" },
          { id: "d", text: "Lajur 64 dan 8" },
        ],
        answer: "c",
        explanation: "Jadual diisi bermula daripada digit paling kanan. Digit paling kanan bagi 52₈ ialah 2, maka digit itu ditulis di lajur 1.",
      },
      {
        id: "f2-1.1.2-ii-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Lim mengira `26₈` sebagai (2 × 10) + (6 × 1) = 26₁₀. Apakah kesilapan Lim?",
        options: [
          { id: "a", text: "Dia lupa membaca baki dari bawah ke atas" },
          { id: "b", text: "Dia menggunakan nilai tempat Asas 10" },
          { id: "c", text: "Digit 6 tidak sah dalam Sistem Asas 8" },
          { id: "d", text: "Digit 2 sepatutnya didarab dengan 64" },
        ],
        answer: "b",
        explanation: "Dalam Sistem Asas 8, digit 2 berada pada nilai tempat 8. Jawapan yang betul ialah (2 × 8) + (6 × 1) = 22₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Satu digit hilang: `3□₈` bersamaan dengan `29₁₀`. Apakah digit di dalam kotak itu?",
        options: [
          { id: "a", text: "9", misconception: "oct-allows-89" },
          { id: "b", text: "2" },
          { id: "c", text: "6" },
          { id: "d", text: "5" },
        ],
        answer: "d",
        explanation: "Digit 3 bernilai 3 × 8 = 24. Baki yang diperlukan ialah 29 − 24 = 5, maka nombornya 35₈.",
      },
      {
        id: "f2-1.1.2-ii-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Setiap digit nombor perlapanan telah didarab dengan nilai tempatnya. Apakah langkah terakhir untuk mendapat nombor perpuluhan?",
        options: [
          { id: "a", text: "Cantumkan hasil darab sebelah-menyebelah" },
          { id: "b", text: "Bahagi semuanya dengan 8" },
          { id: "c", text: "Jumlahkan semua hasil darab" },
          { id: "d", text: "Baca hasil darab dari bawah ke atas" },
        ],
        answer: "c",
        explanation: "Nombor perpuluhan ialah jumlah semua hasil darab. Contohnya, bagi 326₈: 192 + 16 + 6 = 214₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q20",
        kind: "input",
        skill: "apply",
        prompt: "Nombor pada sebuah loker ialah `1010₈`. Berapakah nilainya dalam nombor perpuluhan?",
        accept: ["520"],
        inputMode: "numeric",
        traps: [
          { answer: "10", misconception: "oct-place-base10" },
          { answer: "1010", misconception: "oct-place-base10" },
        ],
        explanation: "Subskrip 8 menunjukkan nombor ini bukan nombor perduaan. (1 × 512) + (1 × 8) = 520₁₀.",
      },
      {
        id: "f2-1.1.2-ii-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Seorang murid menukarkan 235₈ kepada nombor perpuluhan. Tekan langkah yang salah.",
        lines: [
          "2 × 16 = 32",
          "3 × 8 = 24",
          "5 × 1 = 5",
          "Jumlahkan ketiga-tiga nilai",
        ],
        answer: 0,
        explanation: "Nilai tempat perlapanan dari kanan ialah 1, 8 dan 64. Jadi 2 × 64 = 128, dan 128 + 24 + 5 = 157.",
      },
    ],
  },

  {
    id: "f2-1.1.2-iii",
    code: "1.1.2(iii)",
    title: "Penukaran Perlapanan kepada Perduaan",
    titleMs: "Penukaran Nombor Perlapanan kepada Nombor Perduaan",
    game: "code-complete",
    objective:
      "Menukarkan setiap digit nombor perlapanan kepada perwakilan tiga digit nombor perduaan yang setara.",
    draw: 9,
    items: [
      {
        id: "f2-1.1.2-iii-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perlapanan `132₈` kepada nombor perduaan (tanpa sifar pendahulu di paling kiri, tulis digit 0 dan 1 sahaja).",
        accept: ["1011010", "001011010"],
        traps: [{ answer: "11110", misconception: "oct-drop-mid-zeros" }],
        explanation:
          "1₈ = 001₂, 3₈ = 011₂, 2₈ = 010₂. Dicantumkan menjadi 001011010₂ atau 1011010₂.",
      },
      {
        id: "f2-1.1.2-iii-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perlapanan `356₈` kepada nombor perduaan (Praktis 1.1 buku teks). Tulis digit 0 dan 1 sahaja.",
        accept: ["11101110", "011101110"],
        traps: [{ answer: "1110111", misconception: "oct-group-from-left" }],
        explanation:
          "3₈ = 011₂, 5₈ = 101₂, 6₈ = 110₂ → 011 101 110₂ = 11101110₂.",
      },
      {
        id: "f2-1.1.2-iii-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perlapanan `705₈` kepada nombor perduaan 9-bit penuh. (Tulis digit sahaja tanpa subskrip)",
        accept: ["111000101"],
        traps: [{ answer: "1110101", misconception: "oct-drop-mid-zeros" }],
        explanation:
          "7₈ = 111₂, 0₈ = 000₂ (mesti dikekalkan tiga sifar!), 5₈ = 101₂ → 111000101₂.",
      },
      {
        id: "f2-1.1.2-iii-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perlapanan `4702₈` kepada nombor perduaan (Praktis 1.1 buku teks). (Tulis digit sahaja tanpa subskrip)",
        accept: ["100111000010"],
        traps: [{ answer: "100111010", misconception: "oct-drop-mid-zeros" }],
        explanation:
          "4₈ = 100₂, 7₈ = 111₂, 0₈ = 000₂, 2₈ = 010₂ → 100111000010₂.",
      },
      {
        id: "f2-1.1.2-iii-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Apakah perwakilan 3-bit nombor perduaan yang setara bagi digit perlapanan `6₈`? (Tulis digit sahaja tanpa subskrip)",
        accept: ["110"],
        traps: [{ answer: "011", misconception: "oct-rem-topdown" }],
        explanation:
          "6 = 4 + 2 + 0 → 110₂.",
      },
      {
        id: "f2-1.1.2-iii-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perlapanan `247₈` kepada nombor perduaan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["10100111", "010100111"],
        traps: [{ answer: "1010011", misconception: "oct-group-from-left" }],
        explanation:
          "2₈ = 010₂, 4₈ = 100₂, 7₈ = 111₂ → 010100111₂ atau 10100111₂.",
      },
      {
        id: "f2-1.1.2-iii-q07",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun langkah menukarkan nombor perlapanan `524₈` kepada nombor perduaan mengikut tertib yang betul.",
        steps: [
          { id: "s1", text: "Pisahkan setiap digit dalam nombor perlapanan: 5, 2 dan 4" },
          { id: "s2", text: "Tukarkan setiap digit perlapanan kepada kumpulan 3 bit perduaan: 101, 010 dan 100" },
          { id: "s3", text: "Cantumkan kesemua kumpulan 3 bit mengikut urutan asal menjadi 101010100₂" },
        ],
        explanation:
          "Setiap satu digit perlapanan berpadanan tepat dengan satu kumpulan tiga digit perduaan (nilai tempat 4, 2, 1).",
      },
      {
        id: "f2-1.1.2-iii-q08",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun perwakilan 3-bit perduaan berikut daripada nilai perlapanan PALING KECIL hingga PALING BESAR.",
        steps: [
          { id: "s1", text: "001₂" },
          { id: "s2", text: "011₂" },
          { id: "s3", text: "101₂" },
          { id: "s4", text: "111₂" },
        ],
        explanation:
          "001₂ = 1₈, 011₂ = 3₈, 101₂ = 5₈ dan 111₂ = 7₈.",
      },
      {
        id: "f2-1.1.2-iii-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Amir menukarkan `172₈` kepada `1101010₂` seperti dalam soalan semakan Praktis 1.1(b). Mengapakah jawapan Amir SALAH?",
        options: [
          { id: "a", text: "Digit 7₈ sepatutnya `111₂`, tetapi Amir menulisnya sebagai `101₂` (nilai 5)" },
          { id: "b", text: "Kerana setiap digit perlapanan mesti diwakili oleh 4 bit perduaan", misconception: "oct-group-4bits" },
          { id: "c", text: "Digit 2₈ sepatutnya ditukar kepada `100₂`, bukannya `010₂`" },
          { id: "d", text: "Jawapan Amir sudah betul kerana `172₈` dan `1101010₂` mempunyai nilai yang sama" },
        ],
        answer: "a",
        explanation:
          "1₈ → 001₂, 7₈ → 111₂, 2₈ → 010₂. Apabila digabungkan: 001 111 010₂ = 1111010₂ (7 digit). Jawapan Amir pula, 1101010₂ = 1 101 010 = 152₈, jadi digit 7 telah ditukar menjadi 101₂ (nilai 5).",
      },
      {
        id: "f2-1.1.2-iii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah setiap digit tunggal dalam sistem perlapanan mesti ditukarkan kepada tepat TIGA bit perduaan (termasuk sifar di hadapan kumpulan tengah/kanan)?",
        options: [
          { id: "a", text: "Kerana 8 = 2³, jadi setiap digit 0 hingga 7 memerlukan tiga bit (4, 2, 1)" },
          { id: "b", text: "Kerana satu bait terdiri daripada 3 bit, bukannya 8 bit", misconception: "oct-group-4bits" },
          { id: "c", text: "Kerana komputer tidak dapat membaca kumpulan 4 bit" },
          { id: "d", text: "Sifar di tengah boleh dibuang tanpa mengubah nilai nombor", misconception: "oct-drop-mid-zeros" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab 2³ = 8, setiap digit oktal (0–7) mewakili tiga kedudukan bit. Membuang sifar pendahulu pada kumpulan tengah/kanan akan menganjakkan nilai tempat semua bit di sebelah kirinya!",
      },
      {
        id: "f2-1.1.2-iii-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara penukaran berikut, yang manakah BETUL?",
        options: [
          { id: "a", text: "603₈ = 110000011₂" },
          { id: "b", text: "603₈ = 110011₂", misconception: "oct-drop-mid-zeros" },
          { id: "c", text: "603₈ = 011000000011₂", misconception: "oct-group-4bits" },
          { id: "d", text: "603₈ = 101000011₂" },
        ],
        answer: "a",
        explanation:
          "6₈ = 110₂, 0₈ = 000₂, 3₈ = 011₂ → 110000011₂.",
      },
      {
        id: "f2-1.1.2-iii-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Digit 1 ditulis sebagai `001` supaya cukup tiga digit perduaan. Apakah istilah bagi sifar yang ditambah di hadapan itu?",
        options: [
          { id: "a", text: "Leading zero" },
          { id: "b", text: "Nilai tempat" },
          { id: "c", text: "Subskrip" },
          { id: "d", text: "Hasil darab" },
        ],
        answer: "a",
        explanation: "Leading zero ialah sifar yang ditambah pada hadapan nombor perduaan untuk tujuan pengiraan atau penukaran. Nilai nombor itu tidak berubah.",
      },
      {
        id: "f2-1.1.2-iii-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Hasil penukaran `25₈` ialah `010` dan `101`. Mengapakah jawapan akhir boleh ditulis sebagai `10101₂`?",
        options: [
          { id: "a", text: "Semua sifar boleh dibuang daripada nombor itu", misconception: "oct-drop-mid-zeros" },
          { id: "b", text: "Leading zero tidak penting semasa pembacaan" },
          { id: "c", text: "Nombor perduaan mesti mempunyai lima digit" },
          { id: "d", text: "Digit 2 hanya memerlukan dua digit perduaan" },
        ],
        answer: "b",
        explanation: "Sifar di hadapan sekali tidak mengubah nilai, maka 010101₂ dibaca sebagai 10101₂. Sifar di bahagian lain mesti dikekalkan.",
      },
      {
        id: "f2-1.1.2-iii-q14",
        kind: "input",
        skill: "apply",
        prompt: "Sebuah lif memaparkan nombor tingkat `17₈`. Bagaimanakah nombor tingkat itu ditulis dalam perduaan?",
        accept: ["1111", "001111"],
        inputMode: "text",
        explanation: "1 menjadi 001 dan 7 menjadi 111. Apabila dicantumkan, 001111₂ dibaca sebagai 1111₂.",
      },
      {
        id: "f2-1.1.2-iii-q15",
        kind: "input",
        skill: "debug",
        prompt: "Priya menulis `540₈` sebagai `101100` kerana dia mengabaikan digit 0 di hujung. Taip nombor perduaan yang betul.",
        accept: ["101100000"],
        inputMode: "text",
        traps: [
          { answer: "101100", misconception: "oct-drop-mid-zeros" },
          { answer: "1011000", misconception: "oct-drop-mid-zeros" },
        ],
        explanation: "5 menjadi 101, 4 menjadi 100 dan 0 menjadi 000. Digit 0 tetap ditulis sebagai tiga sifar, maka jawapannya 101100000₂.",
      },
      {
        id: "f2-1.1.2-iii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Nombor siri sebuah alat ialah `2031₈`. Tulis nombor itu dalam bentuk perduaan. (Tulis digit 0 dan 1 sahaja)",
        accept: ["10000011001", "010000011001"],
        inputMode: "text",
        traps: [
          { answer: "10011001", misconception: "oct-drop-mid-zeros" },
          { answer: "010011001", misconception: "oct-drop-mid-zeros" },
        ],
        explanation: "2, 0, 3 dan 1 menjadi 010, 000, 011 dan 001. Selepas dicantumkan, jawapannya 10000011001₂.",
      },
      {
        id: "f2-1.1.2-iii-q17",
        kind: "order",
        skill: "understand",
        prompt: "Susun langkah untuk menukarkan `36₈` kepada nombor perduaan.",
        steps: [
          { id: "s1", text: "Pisahkan nombor itu kepada digit 3 dan digit 6" },
          { id: "s2", text: "Tukarkan digit itu kepada 011 dan 110" },
          { id: "s3", text: "Cantumkan dua kumpulan itu menjadi 011110" },
          { id: "s4", text: "Tinggalkan leading zero dan tulis 11110₂" },
        ],
        explanation: "Digit dipisahkan dahulu, ditukar satu demi satu, kemudian dicantumkan. Leading zero hanya ditinggalkan pada jawapan akhir.",
      },
      {
        id: "f2-1.1.2-iii-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Nombor perlapanan manakah yang mempunyai paling banyak digit `1` apabila ditukar kepada perduaan?",
        options: [
          { id: "a", text: "70₈" },
          { id: "b", text: "24₈" },
          { id: "c", text: "61₈" },
          { id: "d", text: "33₈" },
        ],
        answer: "d",
        explanation: "33₈ menjadi 011 011, iaitu empat digit 1. 70₈ dan 61₈ mempunyai tiga digit 1, manakala 24₈ mempunyai dua.",
      },
    ],
  },

  {
    id: "f2-1.1.2-iv",
    code: "1.1.2(iv)",
    title: "Penukaran Perduaan kepada Perlapanan",
    titleMs: "Penukaran Nombor Perduaan kepada Nombor Perlapanan",
    game: "conversion-sprint",
    objective:
      "Menukarkan nombor perduaan kepada nombor perlapanan melalui kaedah pengumpulan tiga digit dari kanan serta kaedah pengiraan nilai tempat [2², 2¹, 2⁰].",
    draw: 10,
    items: [
      {
        id: "f2-1.1.2-iv-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `1111001011₂` kepada nombor perlapanan (Contoh 1.4 buku teks). Tulis digit sahaja.",
        accept: ["1713"],
        traps: [
          { answer: "7451", misconception: "oct-group-from-left" },
          { answer: "3CB", misconception: "oct-group-4bits" },
        ],
        explanation:
          "Kumpulkan 3 bit dari kanan: `001 111 001 011` → 1, 7, 1, 3 = 1713₈.",
      },
      {
        id: "f2-1.1.2-iv-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `01000011₂` kepada nombor perlapanan (Aktiviti 1.6a buku teks). (Tulis digit sahaja tanpa subskrip)",
        accept: ["103"],
        traps: [
          { answer: "206", misconception: "oct-group-from-left" },
          { answer: "43", misconception: "oct-group-4bits" },
        ],
        explanation:
          "Kumpulkan 3 bit dari kanan: `001 000 011` → 1, 0, 3 = 103₈.",
      },
      {
        id: "f2-1.1.2-iv-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `110111000₂` kepada nombor perlapanan (Aktiviti 1.6b buku teks). (Tulis digit sahaja tanpa subskrip)",
        accept: ["670"],
        traps: [{ answer: "67", misconception: "oct-drop-mid-zeros" }],
        explanation:
          "Kumpulkan 3 bit dari kanan: `110 111 000` → 6, 7, 0 = 670₈.",
      },
      {
        id: "f2-1.1.2-iv-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `1011101010₂` kepada nombor perlapanan (Aktiviti 1.6c buku teks). (Tulis digit sahaja tanpa subskrip)",
        accept: ["1352"],
        traps: [{ answer: "5650", misconception: "oct-group-from-left" }],
        explanation:
          "Kumpulkan 3 bit dari kanan: `001 011 101 010` → 1, 3, 5, 2 = 1352₈.",
      },
      {
        id: "f2-1.1.2-iv-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `111000001100₂` kepada nombor perlapanan (Aktiviti 1.6d buku teks). (Tulis digit sahaja tanpa subskrip)",
        accept: ["7014"],
        traps: [{ answer: "E0C", misconception: "oct-group-4bits" }],
        explanation:
          "Kumpulkan 3 bit dari kanan: `111 000 001 100` → 7, 0, 1, 4 = 7014₈.",
      },
      {
        id: "f2-1.1.2-iv-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `101110₂` kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["56"],
        traps: [{ answer: "65", misconception: "oct-rem-topdown" }],
        explanation:
          "`101` = 4 + 0 + 1 = 5; `110` = 4 + 2 + 0 = 6 → 56₈.",
      },
      {
        id: "f2-1.1.2-iv-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Tukarkan nombor perduaan `1101011₂` kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["153"],
        traps: [{ answer: "651", misconception: "oct-group-from-left" }],
        explanation:
          "Tambah dua sifar di kiri: `001 101 011` → 1, 5, 3 = 153₈.",
      },
      {
        id: "f2-1.1.2-iv-q08",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Berapakah bilangan sifar pendahulu yang perlu ditambah di sebelah paling kiri nombor perduaan `1011011₂` (7 digit) supaya semua kumpulan mengandungi 3 bit penuh?",
        accept: ["2"],
        traps: [{ answer: "1", misconception: "oct-group-4bits" }],
        explanation:
          "7 digit dibahagi kepada kumpulan 3 bit dari kanan menghasilkan 1 + 3 + 3 bit. Maka 2 sifar perlu ditambah di bahagian paling kiri menjadi `001 011 011`.",
      },
      {
        id: "f2-1.1.2-iv-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa menukarkan nombor perduaan kepada nombor perlapanan melalui kaedah pengiraan, apakah urutan nilai tempat yang didarabkan dalam setiap kumpulan tiga digit?",
        options: [
          { id: "a", text: "2², 2¹, 2⁰ (iaitu 4, 2, 1)" },
          { id: "b", text: "2³, 2², 2¹, 2⁰ (iaitu 8, 4, 2, 1)", misconception: "oct-group-4bits" },
          { id: "c", text: "8², 8¹, 8⁰ (iaitu 64, 8, 1)", misconception: "oct-place-base10" },
          { id: "d", text: "10², 10¹, 10⁰ (iaitu 100, 10, 1)", misconception: "oct-place-base10" },
        ],
        answer: "a",
        explanation:
          "Dalam setiap kumpulan tiga bit perduaan, setiap bit didarabkan dengan nilai tempat perduaan [2², 2¹, 2⁰] iaitu [4, 2, 1] lalu dijumlahkan.",
      },
      {
        id: "f2-1.1.2-iv-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Danial hendak menukarkan `11011₂` kepada nombor perlapanan. Dia membahagikan dari kiri menjadi `110` dan `110` (menambah sifar di hujung kanan) lalu mendapat `66₈`. Mengapakah kaedah Danial salah?",
        options: [
          { id: "a", text: "Kumpulan mesti bermula dari kanan; sifar ditambah di kiri (`33₈`)" },
          { id: "b", text: "Dia sepatutnya membahagikan kepada kumpulan 4 bit (`0001 1011`)", misconception: "oct-group-4bits" },
          { id: "c", text: "`110₂` bersamaan 7 dan bukannya 6, jadi jawapannya `77₈`" },
          { id: "d", text: "Jawapan `66₈` betul kerana sifar boleh ditambah di mana-mana hujung", misconception: "oct-group-from-left" },
        ],
        answer: "a",
        explanation:
          "Menambah sifar di sebelah kanan menggandakan nilai nombor perduaan! Pengumpulan mesti bermula dari kanan, dan sifar ditambah di sebelah kiri: `011 011₂` = `33₈` (27₁₀).",
      },
      {
        id: "f2-1.1.2-iv-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah hasil penukaran `10011101₂` kepada nombor perlapanan?",
        options: [
          { id: "a", text: "235₈" },
          { id: "b", text: "472₈", misconception: "oct-group-from-left" },
          { id: "c", text: "9D₈", misconception: "oct-group-4bits" },
          { id: "d", text: "532₈", misconception: "oct-rem-topdown" },
        ],
        answer: "a",
        explanation:
          "Dari kanan: `010 011 101` → 2, 3, 5 = 235₈.",
      },
      {
        id: "f2-1.1.2-iv-q12",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan utama kaedah pengumpulan tiga digit berbanding menukarkan nombor perduaan kepada perpuluhan terlebih dahulu sebelum ke perlapanan?",
        options: [
          { id: "a", text: "Lebih pantas dan mengelakkan kesilapan pengiraan perpuluhan yang besar" },
          { id: "b", text: "Boleh menghasilkan digit 8 dan 9 dengan tepat tanpa sebarang pembahagian", misconception: "oct-allows-89" },
          { id: "c", text: "Tidak memerlukan pengetahuan nilai tempat perduaan 4, 2 dan 1 langsung" },
          { id: "d", text: "Hanya terpakai untuk nombor perduaan yang kurang daripada 8 bit" },
        ],
        answer: "a",
        explanation:
          "Setiap kumpulan 3 bit ditukar secara bebas kepada satu digit oktal (0–7), menjadikannya jauh lebih pantas dan bebas ralat pembahagian panjang, terutamanya bagi rentetan bit yang panjang.",
      },
      {
        id: "f2-1.1.2-iv-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah dua kaedah untuk menukarkan nombor perduaan kepada nombor perlapanan?",
        options: [
          { id: "a", text: "Pengumpulan empat digit dan bahagi dengan 8", misconception: "oct-group-4bits" },
          { id: "b", text: "Pengumpulan tiga digit dan pengiraan" },
          { id: "c", text: "Bahagi dengan 8 dan darab dengan 10" },
          { id: "d", text: "Bahagi dengan 2 dan rujuk kod ASCII" },
        ],
        answer: "b",
        explanation: "Dalam kedua-dua kaedah, digit perduaan dibahagikan kepada kumpulan tiga digit. Kaedah pertama menukar terus kumpulan itu, kaedah kedua mendarab dan menjumlahkan.",
      },
      {
        id: "f2-1.1.2-iv-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Hana membahagikan nombor perduaan kepada kumpulan tiga digit. Dia mendarab digit setiap kumpulan dengan 4, 2 dan 1, lalu menjumlahkannya. Kaedah manakah yang digunakan oleh Hana?",
        options: [
          { id: "a", text: "Kaedah bahagi dengan 8" },
          { id: "b", text: "Kaedah semakan" },
          { id: "c", text: "Kaedah merujuk Lampiran A" },
          { id: "d", text: "Kaedah pengiraan" },
        ],
        answer: "d",
        explanation: "Kaedah pengiraan mendarab setiap digit dengan nilai tempat 2², 2¹ dan 2⁰, kemudian menjumlahkan hasil darab dalam setiap kumpulan.",
      },
      {
        id: "f2-1.1.2-iv-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Berapakah ingatan yang digunakan untuk menyimpan nombor perduaan `101101`?",
        options: [
          { id: "a", text: "6 bit" },
          { id: "b", text: "4 bit" },
          { id: "c", text: "45 bit" },
          { id: "d", text: "48 bit" },
        ],
        answer: "a",
        explanation: "Setiap digit perduaan menggunakan 1 bit. Nombor 101101 mempunyai enam digit, maka 6 bit digunakan.",
      },
      {
        id: "f2-1.1.2-iv-q16",
        kind: "input",
        skill: "apply",
        prompt: "Enam lampu sebaris menunjukkan corak `100011₂` (1 = menyala, 0 = padam). Apakah nombor perlapanan bagi corak itu?",
        accept: ["43"],
        inputMode: "text",
        traps: [
          { answer: "23", misconception: "oct-group-4bits" },
        ],
        explanation: "Kumpulan tiga digit ialah 100 dan 011. 100 bersamaan 4 dan 011 bersamaan 3, maka jawapannya 43₈.",
      },
      {
        id: "f2-1.1.2-iv-q17",
        kind: "input",
        skill: "apply",
        prompt: "Nadia mahu membentuk kumpulan tiga digit, tetapi `11001₂` hanya mempunyai lima digit. Taip jawapan perlapanan yang betul.",
        accept: ["31"],
        inputMode: "text",
        traps: [
          { answer: "61", misconception: "oct-group-from-left" },
          { answer: "62", misconception: "oct-group-from-left" },
          { answer: "19", misconception: "oct-group-4bits" },
        ],
        explanation: "Mula dari kanan dan tambah satu sifar di kiri: 011 001. Jawapannya 31₈.",
      },
      {
        id: "f2-1.1.2-iv-q18",
        kind: "input",
        skill: "apply",
        prompt: "Digit 1 diikuti enam sifar membentuk `1000000₂`. Apakah bentuk perlapanannya?",
        accept: ["100"],
        inputMode: "text",
        traps: [
          { answer: "40", misconception: "oct-group-4bits" },
          { answer: "1", misconception: "oct-drop-mid-zeros" },
        ],
        explanation: "Tujuh digit memerlukan dua sifar tambahan di kiri: 001 000 000. Setiap kumpulan 000 tetap menjadi digit 0, maka jawapannya 100₈.",
      },
      {
        id: "f2-1.1.2-iv-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Dalam kaedah pengiraan, berapakah hasil tambah bagi kumpulan tiga digit `110`?",
        options: [
          { id: "a", text: "3", misconception: "bin-weights-reversed" },
          { id: "b", text: "2" },
          { id: "c", text: "6" },
          { id: "d", text: "7" },
        ],
        answer: "c",
        explanation: "(1 × 4) + (1 × 2) + (0 × 1) = 6. Nilai tempat dibaca 4, 2, 1 dari kiri ke kanan dalam setiap kumpulan.",
      },
      {
        id: "f2-1.1.2-iv-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Nombor perduaan manakah yang menjadi nombor perlapanan dengan tepat TIGA digit?",
        options: [
          { id: "a", text: "10101₂" },
          { id: "b", text: "111111₂" },
          { id: "c", text: "1010101010₂" },
          { id: "d", text: "1010101₂" },
        ],
        answer: "d",
        explanation: "Tujuh digit membentuk tiga kumpulan: 001 010 101, iaitu 125₈. Lima dan enam digit membentuk dua kumpulan, manakala sepuluh digit membentuk empat.",
      },
      {
        id: "f2-1.1.2-iv-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Seorang murid menukarkan 1011110₂ kepada nombor perlapanan. Tekan langkah yang salah.",
        lines: [
          "Kumpulkan tiga bit dari kanan dan tambah sifar di kiri: 001, 011, 110",
          "001₂ = 1₈",
          "011₂ = 6₈",
          "110₂ = 6₈",
        ],
        answer: 2,
        explanation: "011₂ = 0 + 2 + 1 = 3, bukan 6. Jawapan yang betul ialah 136₈.",
      },
    ],
  },

  {
    id: "f2-1.1.3",
    code: "1.1.3",
    title: "Penukaran Kod ASCII kepada Nombor Perlapanan",
    titleMs: "Penukaran Pengekodan ASCII kepada Nombor Perlapanan Berdasarkan Aksara",
    game: "conversion-sprint",
    objective:
      "Menukarkan kod ASCII perpuluhan atau perduaan bagi sesuatu aksara kepada nombor perlapanan menggunakan kaedah pengiraan atau rujukan jadual.",
    draw: 10,
    items: [
      {
        id: "f2-1.1.3-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Diberi kod ASCII bagi aksara `'A'` ialah `65₁₀`. Tukarkan kod ASCII `'A'` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["101"],
        traps: [
          { answer: "141", misconception: "oct-ascii-case" },
          { answer: "65", misconception: "oct-place-base10" },
        ],
        explanation:
          "65 ÷ 8 = 8 baki 1; 8 ÷ 8 = 1 baki 0; 1 ÷ 8 = 0 baki 1. Baca dari bawah ke atas = 101₈.",
      },
      {
        id: "f2-1.1.3-q02",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Diberi kod ASCII bagi aksara `'B'` ialah `66₁₀` (Contoh 1.6 buku teks). Apakah perwakilan nombor perlapanannya? (Tulis digit sahaja tanpa subskrip)",
        accept: ["102"],
        traps: [{ answer: "201", misconception: "oct-rem-topdown" }],
        explanation:
          "66 ÷ 8 = 8 baki 2; 8 ÷ 8 = 1 baki 0; 1 ÷ 8 = 0 baki 1 → 102₈.",
      },
      {
        id: "f2-1.1.3-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara `'G'` ialah `71₁₀` (Contoh 1.7 buku teks). Tukarkan kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["107"],
        traps: [{ answer: "701", misconception: "oct-rem-topdown" }],
        explanation:
          "71 ÷ 8 = 8 baki 7; 8 ÷ 8 = 1 baki 0; 1 ÷ 8 = 0 baki 1 → 107₈.",
      },
      {
        id: "f2-1.1.3-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi huruf kecil `'a'` ialah `97₁₀`. Tukarkan `97₁₀` kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["141"],
        traps: [
          { answer: "101", misconception: "oct-ascii-case" },
          { answer: "114", misconception: "oct-rem-topdown" },
        ],
        explanation:
          "97 ÷ 8 = 12 baki 1; 12 ÷ 8 = 1 baki 4; 1 ÷ 8 = 0 baki 1 → 141₈.",
      },
      {
        id: "f2-1.1.3-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kod ASCII bagi aksara digit `'0'` ialah `48₁₀`. Apakah nilai nombor perlapanan bagi aksara `'0'`? (Tulis digit sahaja tanpa subskrip)",
        accept: ["60", "060"],
        traps: [
          { answer: "0", misconception: "oct-ascii-case" },
          { answer: "06", misconception: "oct-rem-topdown" },
        ],
        explanation:
          "Aksara `'0'` pada papan kekunci mempunyai kod ASCII 48₁₀. 48 ÷ 8 = 6 baki 0; 6 ÷ 8 = 0 baki 6 → 60₈.",
      },
      {
        id: "f2-1.1.3-q06",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Aktiviti 1.7 buku teks, kod ASCII bagi `'T'` ialah `84₁₀`. Tukarkan `84₁₀` kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["124"],
        traps: [{ answer: "421", misconception: "oct-rem-topdown" }],
        explanation:
          "84 ÷ 8 = 10 baki 4; 10 ÷ 8 = 1 baki 2; 1 ÷ 8 = 0 baki 1 → 124₈.",
      },
      {
        id: "f2-1.1.3-q07",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Diberi aksara `'H'` diwakili kod ASCII perduaan `01001000₂`. Tukarkan kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["110"],
        traps: [{ answer: "48", misconception: "oct-group-4bits" }],
        explanation:
          "Kumpulkan 3 bit dari kanan: `001 001 000` → 1, 1, 0 = 110₈ (setara dengan 72₁₀).",
      },
      {
        id: "f2-1.1.3-q21",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap aksara dengan kod ASCII dalam nombor perlapanan. Kod ASCII perpuluhan diberikan dalam kurungan.",
        pairs: [
          { id: "p1", left: "'C' (67₁₀)", right: "103₈" },
          { id: "p2", left: "'M' (77₁₀)", right: "115₈" },
          { id: "p3", left: "'P' (80₁₀)", right: "120₈" },
          { id: "p4", left: "'R' (82₁₀)", right: "122₈" },
        ],
        explanation: "Bahagi kod perpuluhan dengan 8 dan baca baki dari bawah ke atas. Contohnya 77 ÷ 8 = 9 baki 5, 9 ÷ 8 = 1 baki 1, 1 ÷ 8 = 0 baki 1, jadi 115₈.",
      },
      {
        id: "f2-1.1.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Jika kod ASCII nombor perlapanan bagi aksara `'E'` ialah `105₈`, apakah kod ASCII nombor perlapanan bagi aksara `'H'` yang berada 3 kedudukan selepas `'E'`?",
        options: [
          { id: "a", text: "110₈" },
          { id: "b", text: "108₈", misconception: "oct-allows-89" },
          { id: "c", text: "107₈" },
          { id: "d", text: "111₈" },
        ],
        answer: "a",
        explanation:
          "Membilang dalam perlapanan: E = 105₈, F = 106₈, G = 107₈, dan selepas 107₈ ialah H = 110₈ (bukan 108₈!).",
      },
      {
        id: "f2-1.1.3-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah dua kaedah yang dinyatakan dalam buku teks untuk menukarkan kod ASCII nombor perpuluhan kepada nombor perlapanan?",
        options: [
          { id: "a", text: "Bahagi dengan 8 dan gunakan baki, atau rujuk jadual kod ASCII (Lampiran A)" },
          { id: "b", text: "Kaedah bahagi dengan 16 dan kaedah darab dengan kuasa 10 bagi setiap digit", misconception: "oct-place-base10" },
          { id: "c", text: "Kaedah pengumpulan empat bit dan penterjemahan pengkompil", misconception: "oct-group-4bits" },
          { id: "d", text: "Kaedah pelengkap dua dan jadual kebenaran Boolean bagi setiap aksara" },
        ],
        answer: "a",
        explanation:
          "Buku teks menerangkan dua kaedah: pengiraan bahagi dengan 8 dan gunakan bakinya (Contoh 1.6) atau rujukan terus jadual kod ASCII dalam Lampiran A (Contoh 1.7).",
      },
      {
        id: "f2-1.1.3-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Aksara ruang kosong (`' '`) pada papan kekunci mempunyai kod ASCII `32₁₀`. Apakah kod perlapanannya?",
        options: [
          { id: "a", text: "40₈" },
          { id: "b", text: "00₈", misconception: "oct-ascii-case" },
          { id: "c", text: "20₈", misconception: "oct-group-4bits" },
          { id: "d", text: "04₈", misconception: "oct-rem-topdown" },
        ],
        answer: "a",
        explanation:
          "Ruang kosong ialah satu aksara yang sah dengan kod 32₁₀. 32 ÷ 8 = 4 baki 0; 4 ÷ 8 = 0 baki 4 → 40₈.",
      },
      {
        id: "f2-1.1.3-q12",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Diberi `'K'` = `75₁₀`. Apakah perwakilan nombor perlapanan bagi `'K'`?",
        options: [
          { id: "a", text: "113₈" },
          { id: "b", text: "311₈", misconception: "oct-rem-topdown" },
          { id: "c", text: "153₈", misconception: "oct-ascii-case" },
          { id: "d", text: "4B₈", misconception: "oct-group-4bits" },
        ],
        answer: "a",
        explanation:
          "75 ÷ 8 = 9 baki 3; 9 ÷ 8 = 1 baki 1; 1 ÷ 8 = 0 baki 1 → 113₈.",
      },
      {
        id: "f2-1.1.3-q13",
        kind: "input",
        skill: "recall",
        prompt: "Komputer hanya memproses digit 1 dan 0. Apakah nama bagi setiap satu digit itu? (Satu perkataan)",
        accept: ["bit"],
        inputMode: "text",
        explanation: "Setiap digit 1 atau 0 dikenali sebagai bit. Lapan bit bergabung menjadi satu bait.",
      },
      {
        id: "f2-1.1.3-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara berikut, yang manakah unit TERKECIL bagi data dalam komputer?",
        options: [
          { id: "a", text: "Bait" },
          { id: "b", text: "Bit" },
          { id: "c", text: "Aksara" },
          { id: "d", text: "Perkataan" },
        ],
        answer: "b",
        explanation: "Bit ialah unit data terkecil. Satu bait terdiri daripada 8 bit, dan satu aksara diwakili oleh gabungan bit itu.",
      },
      {
        id: "f2-1.1.3-q15",
        kind: "input",
        skill: "apply",
        prompt: "Satu mesej pendek disimpan dalam 3 bait. Berapakah jumlah bit yang digunakan?",
        accept: ["24"],
        inputMode: "numeric",
        explanation: "Satu bait ialah gabungan 8 bit, maka 3 × 8 = 24 bit.",
      },
      {
        id: "f2-1.1.3-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Setiap aksara diwakili oleh gabungan 0 dan 1 yang tersendiri dalam 1 bait. Apakah nama bagi set gabungan ini?",
        options: [
          { id: "a", text: "Bahasa Pengaturcaraan" },
          { id: "b", text: "Atur Cara" },
          { id: "c", text: "Skema Pengekodan" },
          { id: "d", text: "Sistem Pengendalian" },
        ],
        answer: "c",
        explanation: "Set gabungan 0 dan 1 yang mewakili aksara dikenali sebagai Skema Pengekodan. ASCII ialah salah satu contohnya.",
      },
      {
        id: "f2-1.1.3-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah kepanjangan bagi singkatan ASCII?",
        options: [
          { id: "a", text: "American Standard Code for Information Interchange" },
          { id: "b", text: "American Standard Computer for Internet and Information" },
          { id: "c", text: "American System Code for Internal Instruction" },
          { id: "d", text: "Advanced Symbol Code for Input Interface" },
        ],
        answer: "a",
        explanation: "ASCII ialah kod piawai (Standard Code) untuk pertukaran maklumat (Information Interchange). Kod ini mewakili teks dalam komputer.",
      },
      {
        id: "f2-1.1.3-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Kod utama ASCII bagi “B” ialah 66. Kod utama ASCII seperti ini ditulis dalam bentuk yang manakah?",
        options: [
          { id: "a", text: "Nombor perpuluhan" },
          { id: "b", text: "Nombor perlapanan" },
          { id: "c", text: "Nombor perduaan" },
          { id: "d", text: "Nombor perenambelasan" },
        ],
        answer: "a",
        explanation: "Kod utama ASCII ialah nombor perpuluhan, maka 66 bermaksud 66₁₀. Sebab itu kaedah bahagi dengan 8 digunakan untuk mendapat nombor perlapanan.",
      },
      {
        id: "f2-1.1.3-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dapat diwakili oleh SATU bit sahaja?",
        options: [
          { id: "a", text: "Satu aksara penuh" },
          { id: "b", text: "Sebanyak 256 aksara berbeza" },
          { id: "c", text: "Keadaan “on” atau “off”" },
          { id: "d", text: "Semua digit dari 0 hingga 9" },
        ],
        answer: "c",
        explanation: "Satu bit hanya mempunyai dua keadaan, iaitu 1 (“on”) atau 0 (“off”). Gabungan 8 bit diperlukan untuk mewakili banyak aksara.",
      },
      {
        id: "f2-1.1.3-q20",
        kind: "input",
        skill: "apply",
        prompt: "Kod ASCII bagi aksara `'c'` ialah `99₁₀`. Apakah nombor perlapanannya? (Tulis digit sahaja)",
        accept: ["143"],
        inputMode: "text",
        traps: [
          { answer: "341", misconception: "oct-rem-topdown" },
          { answer: "103", misconception: "oct-ascii-case" },
        ],
        explanation: "99 ÷ 8 = 12 baki 3; 12 ÷ 8 = 1 baki 4; 1 ÷ 8 = 0 baki 1. Dari bawah ke atas: 143₈.",
      },
    ],
  },

  {
    id: "f2-1.1.4",
    code: "1.1.4",
    title: "Nombor Perlapanan & ASCII dalam Bahasa Mesin",
    titleMs: "Hubung Kait Nombor Perlapanan dengan Kod ASCII dalam Bahasa Mesin",
    game: "match-up",
    objective:
      "Menghubungkaitkan pemindahan aksara papan kekunci ke CPU dalam bahasa mesin dengan perwakilan kod ASCII nombor perlapanan yang lebih ringkas.",
    draw: 8,
    items: [
      {
        id: "f2-1.1.4-q01",
        kind: "match",
        skill: "understand",
        prompt:
          "Berdasarkan Rajah 1.2 dalam buku teks (pemindahan aksara `'D'` apabila papan kekunci ditekan), padankan setiap peringkat dengan peranannya.",
        pairs: [
          { id: "p1", left: "Peringkat 1 (Input papan kekunci)", right: "Pengguna menekan kekunci Shift + D untuk menghasilkan aksara besar 'D'" },
          { id: "p2", left: "Peringkat 2 (Sistem bas ke CPU)", right: "Isyarat elektronik 01000100₂ (kod ASCII perduaan 'D') dihantar ke CPU" },
          { id: "p3", left: "Peringkat 3 (RAM)", right: "Isyarat elektronik kod ASCII perduaan dihantar ke storan ingatan untuk disimpan" },
          { id: "p4", left: "Peringkat 4 (Output monitor)", right: "Kod ASCII ditukarkan semula menjadi aksara 'D' pada skrin dokumen" },
        ],
        explanation:
          "Komputer memproses aksara dalam bentuk isyarat elektronik nombor perduaan (bahasa mesin) melalui sistem bas antara papan kekunci, CPU, RAM dan monitor.",
      },
      {
        id: "f2-1.1.4-q02",
        kind: "match",
        skill: "apply",
        prompt: "Kod ASCII bagi aksara `A` ialah 65₁₀ dan kod bagi setiap huruf besar seterusnya bertambah 1 (B = 66₁₀, C = 67₁₀ dan seterusnya). Padankan setiap kod ASCII nombor perlapanan dengan aksaranya.",
        pairs: [
          { id: "p1", left: "124₈ (84₁₀)", right: "Aksara 'T'" },
          { id: "p2", left: "117₈ (79₁₀)", right: "Aksara 'O'" },
          { id: "p3", left: "114₈ (76₁₀)", right: "Aksara 'L'" },
          { id: "p4", left: "116₈ (78₁₀)", right: "Aksara 'N'" },
          { id: "p5", left: "107₈ (71₁₀)", right: "Aksara 'G'" },
        ],
        explanation: "Kira dari A = 65: G = 71, L = 76, N = 78, O = 79 dan T = 84. Dalam nombor perlapanan, perkataan TOLONG ditulis sebagai `124₈ 117₈ 114₈ 117₈ 116₈ 107₈`.",
      },
      {
        id: "f2-1.1.4-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap istilah pengekodan dan bahasa pengkomputeran dengan keterangannya mengikut buku teks.",
        pairs: [
          { id: "p1", left: "Bahasa Mesin", right: "Bahasa asas komputer yang terdiri daripada urutan digit 0 dan 1 sahaja" },
          { id: "p2", left: "Kod ASCII", right: "Skema pengekodan piawai 8-bit yang mewakili aksara papan kekunci" },
          { id: "p3", left: "Unicode", right: "Skema pengekodan sehingga 65 536 aksara bagi bahasa Arab, Cina, Tamil dan Jepun" },
          { id: "p4", left: "Sistem Nombor Perlapanan", right: "Meringkaskan setiap 8 bit kod ASCII perduaan kepada 3 digit oktal yang mudah dibaca" },
        ],
        explanation:
          "Bahasa mesin menggunakan 0 dan 1; ASCII mewakili aksara standard Barat/Melayu, manakala Unicode menyokong aksara pelbagai bahasa dunia.",
      },
      {
        id: "f2-1.1.4-q04",
        kind: "match",
        skill: "apply",
        prompt: "Kod ASCII dalam nombor perlapanan: `A = 101₈`, `B = 102₈`, `D = 104₈`, `I = 111₈`, `K = 113₈`, `O = 117₈`, `S = 123₈`, `T = 124₈`. Nyahkod setiap urutan berikut kepada perkataan 3 huruf yang betul.",
        pairs: [
          { id: "p1", left: "101₈ 123₈ 113₈", right: "ASK" },
          { id: "p2", left: "102₈ 101₈ 102₈", right: "BAB" },
          { id: "p3", left: "113₈ 117₈ 104₈", right: "KOD" },
          { id: "p4", left: "102₈ 111₈ 124₈", right: "BIT" },
        ],
        explanation:
          "101₈='A', 102₈='B', 104₈='D', 111₈='I', 113₈='K', 117₈='O', 123₈='S', 124₈='T'.",
      },
      {
        id: "f2-1.1.4-q05",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan komponen dalam Rajah 1.2 dengan fungsinya semasa pemindahan data aksara.",
        pairs: [
          { id: "p1", left: "Sistem Bas (Data/Address/Control Bus)", right: "Saluran penghantaran isyarat elektronik kod ASCII antara komponen" },
          { id: "p2", left: "Unit Pemprosesan Pusat (CPU)", right: "Memproses isyarat elektronik nombor perduaan bahasa mesin" },
          { id: "p3", left: "RAM (Storan Ingatan)", right: "Menyimpan sementara kod ASCII perduaan aksara semasa dokumen disunting" },
          { id: "p4", left: "Bahasa Pengaturcaraan (Python, Scratch, C++)", right: "Perlu diterjemah dahulu kepada bahasa mesin sebelum difahami oleh CPU" },
        ],
        explanation:
          "CPU tidak memahami bahasa peringkat tinggi secara terus; semua arahan dan aksara dipindahkan melalui sistem bas dalam bentuk perduaan.",
      },
      {
        id: "f2-1.1.4-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam Contoh 1.8 buku teks, perkataan `'TOLONG'` (6 aksara) memerlukan 48 digit dalam kod ASCII nombor perduaan (`6 × 8 bit`). Berapakah jumlah digit yang diperlukan apabila diwakilkan dalam nombor perlapanan?",
        options: [
          { id: "a", text: "18 digit" },
          { id: "b", text: "12 digit", misconception: "oct-group-4bits" },
          { id: "c", text: "24 digit" },
          { id: "d", text: "6 digit" },
        ],
        answer: "a",
        explanation:
          "Setiap aksara 8-bit ASCII diwakili oleh 3 digit perlapanan (contohnya T = 124₈). Maka 6 aksara × 3 digit = 18 digit sahaja.",
      },
      {
        id: "f2-1.1.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Adakah komputer memproses kod atur cara Python atau Java secara terus tanpa sebarang terjemahan?",
        options: [
          { id: "a", text: "Tidak; kod mesti diterjemahkan dahulu kepada bahasa mesin (nombor perduaan 0 dan 1)" },
          { id: "b", text: "Ya; CPU moden membaca teks bahasa Inggeris dan Melayu secara terus", misconception: "oct-machine-direct" },
          { id: "c", text: "Tidak; kod tersebut diproses secara terus dalam asas perpuluhan oleh RAM", misconception: "oct-place-base10" },
          { id: "d", text: "Ya, asalkan fail disimpan dengan sambungan `.py`", misconception: "oct-machine-direct" },
        ],
        answer: "a",
        explanation:
          "Komputer hanya memahami bahasa mesin (urutan bit 0 dan 1). Semua bahasa pengaturcaraan mesti diterjemah kepada bahasa mesin terlebih dahulu.",
      },
      {
        id: "f2-1.1.4-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Nyahkod mesej kod ASCII perlapanan berikut: `123₈ 101₈ 131₈ 101₈` (diberi `'A' = 65₁₀ = 101₈`, `'S' = 83₁₀`, `'Y' = 89₁₀`).",
        options: [
          { id: "a", text: "SAYA" },
          { id: "b", text: "saya", misconception: "oct-ascii-case" },
          { id: "c", text: "RASA" },
          { id: "d", text: "MASA" },
        ],
        answer: "a",
        explanation:
          "83₁₀ = 123₈ ('S'), 65₁₀ = 101₈ ('A'), 89₁₀ = 131₈ ('Y'), 65₁₀ = 101₈ ('A') → SAYA.",
      },
      {
        id: "f2-1.1.4-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Skema pengekodan yang manakah membolehkan perisian pemprosesan perkataan memaparkan aksara bahasa Arab, Cina, Tamil dan Jepun sehingga 65 536 aksara?",
        options: [
          { id: "a", text: "Unicode" },
          { id: "b", text: "ASCII 7-bit sahaja" },
          { id: "c", text: "Sistem Asas 8 sahaja" },
          { id: "d", text: "Kod Morse" },
        ],
        answer: "a",
        explanation:
          "Buku teks muka surat 15 menyatakan Unicode merangkumi 65 536 aksara untuk menyokong bahasa seperti Arab, Cina, Tamil dan Jepun.",
      },
      {
        id: "f2-1.1.4-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah kod ASCII bagi `'a'` (`141₈`) dan `'A'` (`101₈`) mempunyai nilai nombor perlapanan yang berbeza?",
        options: [
          { id: "a", text: "Kerana huruf besar dan huruf kecil diberi kod ASCII berbeza (`65₁₀` dan `97₁₀`)" },
          { id: "b", text: "Kerana huruf besar menggunakan Unicode manakala huruf kecil menggunakan ASCII", misconception: "oct-ascii-case" },
          { id: "c", text: "Kerana huruf kecil mempunyai saiz 16 bit dalam ASCII, bukannya 8 bit", misconception: "oct-group-4bits" },
          { id: "d", text: "Tiada perbezaan; kedua-duanya diwakili oleh `101₈` dalam jadual ASCII", misconception: "oct-ascii-case" },
        ],
        answer: "a",
        explanation:
          "Menekan `Shift + A` menjana kod aksara tersendiri supaya komputer dapat membezakan huruf besar dan kecil. Dalam piawaian ASCII, setiap huruf besar dan huruf kecil diberikan nombor unik (beza 32₁₀ atau 40₈ antara huruf besar dan huruf kecil yang sepadan).",
      },
      {
        id: "f2-1.1.4-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah nama lain bagi bahasa mesin?",
        options: [
          { id: "a", text: "Kod ASCII" },
          { id: "b", text: "Kod mesin" },
          { id: "c", text: "Unicode" },
          { id: "d", text: "Sistem bas" },
        ],
        answer: "b",
        explanation: "Bahasa mesin juga disebut kod mesin. Kod ini terdiri daripada urutan digit 0 dan 1 yang difahami oleh komputer.",
      },
      {
        id: "f2-1.1.4-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Sebuah kedai menjual papan kekunci komputer di Malaysia. Kod manakah yang menjadi piawai bagi kebanyakan papan kekunci itu?",
        options: [
          { id: "a", text: "Kod mesin" },
          { id: "b", text: "Kod warna RGB" },
          { id: "c", text: "Kod atur cara Java" },
          { id: "d", text: "Kod ASCII" },
        ],
        answer: "d",
        explanation: "Kebanyakan papan kekunci komputer di Malaysia dipiawaikan dengan kod ASCII. Oleh itu, kekunci yang sama menghasilkan kod yang sama.",
      },
      {
        id: "f2-1.1.4-q13",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Input", right: "Data yang dimasukkan ke dalam komputer" },
          { id: "p2", left: "Output", right: "Data yang dipaparkan oleh komputer" },
          { id: "p3", left: "Kod mesin", right: "Urutan digit 0 dan 1 yang difahami komputer" },
          { id: "p4", left: "Atur cara", right: "Boleh ditulis dalam Java atau Python" },
        ],
        explanation: "Input masuk ke dalam komputer dan output dipaparkan. Atur cara mesti diterjemah kepada kod mesin sebelum komputer memahaminya.",
      },
      {
        id: "f2-1.1.4-q14",
        kind: "match",
        skill: "apply",
        prompt: "Setiap aksara ditulis dengan tiga digit perlapanan dalam kod ASCII. Padankan setiap perkataan dengan bilangan digit perlapanannya.",
        pairs: [
          { id: "p1", left: "`BAS`", right: "9 digit" },
          { id: "p2", left: "`DATA`", right: "12 digit" },
          { id: "p3", left: "`INPUT`", right: "15 digit" },
          { id: "p4", left: "`KOMPUTER`", right: "24 digit" },
        ],
        explanation: "Kira bilangan aksara dan darab dengan 3. Contohnya, TOLONG mempunyai 6 aksara, maka 6 × 3 = 18 digit.",
      },
      {
        id: "f2-1.1.4-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Aksara “D” ditaip pada papan kekunci. Ke manakah isyarat elektroniknya dihantar SEBELUM sampai ke storan ingatan?",
        options: [
          { id: "a", text: "Skrin monitor" },
          { id: "b", text: "Perisian pemprosesan perkataan" },
          { id: "c", text: "Unit pemprosesan pusat" },
          { id: "d", text: "Papan kekunci yang lain" },
        ],
        answer: "c",
        explanation: "Isyarat dihantar ke unit pemprosesan pusat melalui sistem bas dahulu, kemudian ke storan ingatan. Selepas pemprosesan, barulah aksara dipaparkan pada monitor.",
      },
      {
        id: "f2-1.1.4-q16",
        kind: "match",
        skill: "understand",
        prompt: "Aksara “T” boleh ditulis dalam beberapa bentuk. Padankan setiap bentuk dengan keterangannya.",
        pairs: [
          { id: "p1", left: "`84`", right: "Kod ASCII dalam nombor perpuluhan" },
          { id: "p2", left: "`01010100`", right: "Kod ASCII dalam nombor perduaan" },
          { id: "p3", left: "`124`", right: "Kod ASCII dalam nombor perlapanan" },
          { id: "p4", left: "“T”", right: "Aksara yang dipaparkan pada monitor" },
        ],
        explanation: "Satu aksara mempunyai kod yang sama nilainya dalam tiga sistem nombor: 84₁₀, 01010100₂ dan 124₈. Bentuk perduaan ialah bentuk yang diproses oleh komputer.",
      },
      {
        id: "f2-1.1.4-q17",
        kind: "input",
        skill: "apply",
        prompt: "Kod ASCII bagi `'E'` ialah 69₁₀. Apakah kod itu dalam nombor **perlapanan**? Tulis digit sahaja.",
        inputMode: "numeric",
        accept: ["105"],
        explanation: "69 ÷ 8 = 8 baki 5, 8 ÷ 8 = 1 baki 0, 1 ÷ 8 = 0 baki 1. Baca dari bawah ke atas: 105₈.",
      },
    ],
  },

  {
    id: "f2-1.1",
    code: "1.1",
    title: "Cabaran Penguasaan 1.1: Sistem Nombor Perlapanan",
    titleMs: "Cabaran Penguasaan 1.1: Sistem Nombor Perlapanan",
    game: "escape-room",
    boss: true,
    objective:
      "Menguasai keseluruhan Subtopik 1.1 merangkumi penukaran antara perpuluhan, perlapanan dan perduaan serta terjemahan kod ASCII perlapanan.",
    draw: 9,
    items: [
      {
        id: "f2-1.1-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 1: Tukarkan nombor perpuluhan `300₁₀` kepada nombor perlapanan. (Tulis digit sahaja)",
        accept: ["454"],
        traps: [{ answer: "4548", misconception: "oct-allows-89" }],
        explanation:
          "300 ÷ 8 = 37 baki 4; 37 ÷ 8 = 4 baki 5; 4 ÷ 8 = 0 baki 4 → 454₈.",
      },
      {
        id: "f2-1.1-q02",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Kunci 2: Tukarkan nombor perlapanan `127₈` kepada nombor perpuluhan.",
        accept: ["87"],
        traps: [
          { answer: "127", misconception: "oct-place-base10" },
          { answer: "721", misconception: "oct-rem-topdown" },
        ],
        explanation:
          "(1 × 64) + (2 × 8) + (7 × 1) = 64 + 16 + 7 = 87₁₀.",
      },
      {
        id: "f2-1.1-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 3: Tukarkan nombor perduaan `101111001₂` kepada nombor perlapanan. (Tulis digit sahaja tanpa subskrip)",
        accept: ["571"],
        traps: [{ answer: "175", misconception: "oct-rem-topdown" }],
        explanation:
          "`101 111 001` → 5, 7, 1 = 571₈.",
      },
      {
        id: "f2-1.1-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Kunci 4: Tukarkan nombor perlapanan `506₈` kepada nombor perduaan 9-bit penuh. (Tulis digit sahaja tanpa subskrip)",
        accept: ["101000110"],
        traps: [{ answer: "1010110", misconception: "oct-drop-mid-zeros" }],
        explanation:
          "5₈ = 101₂, 0₈ = 000₂, 6₈ = 110₂ → 101000110₂.",
      },
      {
        id: "f2-1.1-q05",
        kind: "match",
        skill: "apply",
        prompt: "Kunci 5: Padankan setiap ekspresi dengan nilai setaranya. (Kod ASCII bagi aksara 'A' ialah 65₁₀.)",
        pairs: [
          { id: "p1", left: "100₈ dalam asas perpuluhan", right: "64₁₀" },
          { id: "p2", left: "64₁₀ + 1₁₀ dalam kod ASCII", right: "Aksara 'A' (101₈)" },
          { id: "p3", left: "111010₂ dalam asas perlapanan", right: "72₈" },
          { id: "p4", left: "Nombor perlapanan selepas 77₈", right: "100₈" },
        ],
        explanation:
          "100₈ = 64₁₀; 65₁₀ ialah 'A' = 101₈; 111 010₂ = 72₈; dan selepas 77₈ ialah 100₈.",
      },
      {
        id: "f2-1.1-q06",
        kind: "order",
        skill: "analyse",
        prompt:
          "Kunci 6: Susun empat nilai berikut daripada nilai PALING KECIL kepada PALING BESAR.",
        steps: [
          { id: "s1", text: "11100₂" },
          { id: "s2", text: "45₈" },
          { id: "s3", text: "50₁₀" },
          { id: "s4", text: "100₈" },
        ],
        misconception: "oct-place-base10",
        explanation:
          "Tukar semua ke perpuluhan dahulu: 11100₂ = 28₁₀, 45₈ = 37₁₀, 50₁₀ = 50₁₀, dan 100₈ = 64₁₀.",
      },
      {
        id: "f2-1.1-q07",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 7: Pilih DUA pernyataan yang BENAR tentang penukaran `3610₈ = 1111010000₂` dalam Praktis 1.1(d).",
        options: [
          { id: "a", text: "`3610₈` sebenarnya bersamaan `011 110 001 000₂` = `11110001000₂` (11 digit tanpa sifar kiri)" },
          { id: "b", text: "Persamaan `3610₈ = 1111010000₂` adalah SALAH kerana digit `1₈` telah ditulis sebagai `10₂` dan bukannya `001₂`" },
          { id: "c", text: "Persamaan `3610₈ = 1111010000₂` adalah tepat sepenuhnya", misconception: "oct-group-from-left" },
          { id: "d", text: "`3610₈` tidak sah dalam sistem perlapanan", misconception: "oct-allows-89" },
        ],
        answer: ["a", "b"],
        explanation:
          "3₈=011, 6₈=110, 1₈=001, 0₈=000 → `011110001000₂` = `11110001000₂`. Menulis `1₈` sebagai `10₂` adalah kesilapan biasa!",
      },
      {
        id: "f2-1.1-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Kunci 8: Nyahkod rentetan kod ASCII nombor perlapanan `111₈ 114₈ 115₈ 125₈` (petunjuk: `'I' = 73₁₀ = 111₈`).",
        options: [
          { id: "a", text: "ILMU" },
          { id: "b", text: "IKUT" },
          { id: "c", text: "IKAN" },
          { id: "d", text: "ilmu", misconception: "oct-ascii-case" },
        ],
        answer: "a",
        explanation:
          "111₈ = 73₁₀ ('I'), 114₈ = 76₁₀ ('L'), 115₈ = 77₁₀ ('M'), 125₈ = 85₁₀ ('U') → ILMU.",
      },
      {
        id: "f2-1.1-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 9: Satu pemacu menyimpan mesej teks ASCII sepanjang 12 aksara (termasuk ruang kosong). Berapakah perbezaan bilangan digit antara perwakilan nombor perduaan (8 bit seaksara) dengan perwakilan nombor perlapanan (3 digit seaksara)?",
        options: [
          { id: "a", text: "60 digit lebih pendek" },
          { id: "b", text: "48 digit lebih pendek", misconception: "oct-group-4bits" },
          { id: "c", text: "Tiada perbezaan bilangan digit" },
          { id: "d", text: "12 digit lebih pendek" },
        ],
        answer: "a",
        explanation:
          "Perduaan: 12 × 8 = 96 digit. Perlapanan: 12 × 3 = 36 digit. Perbezaan = 96 − 36 = 60 digit lebih ringkas!",
      },
      {
        id: "f2-1.1-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Kunci 10: Jika `x₈ = 10011010₂`, apakah nilai `x` dalam asas perlapanan?",
        options: [
          { id: "a", text: "232₈" },
          { id: "b", text: "9A₈", misconception: "oct-group-4bits" },
          { id: "c", text: "464₈", misconception: "oct-group-from-left" },
          { id: "d", text: "154₈", misconception: "oct-place-base10" },
        ],
        answer: "a",
        explanation:
          "Kumpulkan 3 bit dari kanan: `010 011 010` → 2, 3, 2 = 232₈.",
      },
      {
        id: "f2-1.1-q11",
        kind: "binary",
        skill: "apply",
        bits: 6,
        target: 43,
        prompt:
          "Kunci 11: Hidupkan suis 6-bit supaya mewakili nombor perlapanan `53₈` dalam bentuk perduaan!",
        explanation:
          "53₈ = (5 × 8) + 3 = 43₁₀, atau 5₈ = `101` dan 3₈ = `011` → `101011₂`.",
      },
      {
        id: "f2-1.1-q12",
        kind: "multi",
        skill: "understand",
        prompt: "Kunci 12: Pilih SEMUA pernyataan yang BENAR tentang bit dan bait.",
        options: [
          { id: "a", text: "Satu bait ialah gabungan 8 bit" },
          { id: "b", text: "Satu bit dapat mewakili 256 aksara" },
          { id: "c", text: "Bit ialah unit data yang terkecil" },
          { id: "d", text: "Satu bait hanya ada keadaan “on” dan “off”" },
          { id: "e", text: "Satu bait mempunyai 256 kombinasi" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Bit ialah unit terkecil dan hanya mempunyai dua keadaan. Lapan bit membentuk satu bait yang mempunyai 2⁸ = 256 kombinasi.",
      },
      {
        id: "f2-1.1-q13",
        kind: "sort",
        skill: "understand",
        prompt: "Kunci 13: Asingkan setiap keterangan kepada jenis bahasa yang betul.",
        buckets: [
          { id: "mc", label: "Bahasa mesin" },
          { id: "pl", label: "Bahasa pengaturcaraan" },
        ],
        cards: [
          { id: "c1", text: "Juga disebut kod mesin", bucket: "mc" },
          { id: "c2", text: "Terdiri daripada digit 0 dan 1 sahaja", bucket: "mc" },
          { id: "c3", text: "Difahami terus oleh komputer", bucket: "mc", misconception: "oct-machine-direct" },
          { id: "c4", text: "Scratch dan Java ialah contohnya", bucket: "pl" },
          { id: "c5", text: "Perlu diterjemah sebelum difahami komputer", bucket: "pl", misconception: "oct-machine-direct" },
        ],
        explanation: "Komputer hanya memahami bahasa mesin, iaitu urutan 0 dan 1. Atur cara dalam Scratch atau Java perlu diterjemah dahulu kepada bahasa mesin.",
      },
      {
        id: "f2-1.1-q14",
        kind: "order",
        skill: "apply",
        prompt: "Kunci 14: Susun langkah untuk menukarkan aksara “Y” kepada nombor perlapanan.",
        steps: [
          { id: "s1", text: "Dapatkan kod ASCII perpuluhan bagi “Y”, iaitu 89" },
          { id: "s2", text: "Kira 89 ÷ 8 = 11 dan catat baki 1" },
          { id: "s3", text: "Kira 11 ÷ 8 = 1 dan catat baki 3" },
          { id: "s4", text: "Kira 1 ÷ 8 = 0 dan catat baki 1" },
          { id: "s5", text: "Baca semua baki dari bawah ke atas: 131₈" },
        ],
        explanation: "Kod ASCII perpuluhan dibahagi dengan 8 berulang kali sehingga hasil bahagi menjadi 0. Baki kemudian dibaca dari bawah ke atas.",
      },
      {
        id: "f2-1.1-q15",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 15: Jalan kerja ini menukarkan `205₁₀` kepada nombor perlapanan. Ketik baris PERTAMA yang salah.",
        lines: [
          "205 ÷ 8 = 25 baki 5",
          "25 ÷ 8 = 3 baki 1",
          "3 ÷ 8 = 0 baki 3",
          "Baca baki dari atas ke bawah",
          "Jawapan = 513₈",
        ],
        answer: 3,
        lineTraps: { "4": "oct-rem-topdown" },
        explanation: "Baki mesti dibaca dari bawah ke atas, iaitu 3, 1, 5. Jawapan yang betul ialah 315₈ kerana 192 + 8 + 5 = 205.",
      },
      {
        id: "f2-1.1-q16",
        kind: "input",
        skill: "apply",
        prompt: "Kunci 16: Tukarkan `110101₂` kepada nombor perlapanan, kemudian tukarkan jawapan itu kepada nombor perpuluhan. Taip nombor perpuluhannya.",
        accept: ["53"],
        inputMode: "numeric",
        traps: [
          { answer: "65", misconception: "oct-place-base10" },
        ],
        explanation: "Kumpulan 110 dan 101 memberikan 65₈. Kemudian (6 × 8) + (5 × 1) = 53₁₀.",
      },
      {
        id: "f2-1.1-q17",
        kind: "binary",
        skill: "apply",
        prompt: "Kunci 17: Aksara “F” mempunyai kod ASCII `106₈`. Hidupkan suis 8-bit untuk menunjukkan isyarat perduaan bagi aksara itu.",
        bits: 8,
        target: 70,
        explanation: "1, 0 dan 6 menjadi 001, 000 dan 110. Selepas satu leading zero ditinggalkan, isyarat 8 bit ialah 01000110.",
      },
      {
        id: "f2-1.1-q18",
        kind: "match",
        skill: "understand",
        prompt: "Kunci 18: Padankan setiap istilah dengan kegunaannya dalam penukaran nombor.",
        pairs: [
          { id: "p1", left: "Subskrip 8", right: "Menunjukkan nombor itu ialah nombor perlapanan" },
          { id: "p2", left: "Leading zero", right: "Melengkapkan kumpulan tiga digit di bahagian paling kiri" },
          { id: "p3", left: "Baki", right: "Dibaca dari bawah ke atas selepas bahagi dengan 8" },
          { id: "p4", left: "Nilai tempat", right: "Didarab dengan digit untuk mendapat nilai digit" },
        ],
        explanation: "Setiap istilah mempunyai peranan sendiri: subskrip menunjukkan sistem nombor, baki membentuk jawapan perlapanan, dan nilai tempat digunakan untuk mendapat nombor perpuluhan.",
      },
    ],
  },
];

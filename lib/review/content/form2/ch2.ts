import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "alg2-nested-runs-when-false":
    "Menganggap syarat kedua (terbenam) dalam pilihan bersarang tetap diuji walaupun syarat pertama bernilai Palsu (Tidak).",
  "alg2-outer-else-confused":
    "Tersilap memadankan cabang `Jika tidak` dalaman dengan `Jika tidak` luaran dalam struktur kawalan pilihan bersarang.",
  "alg2-for-vs-while":
    "Keliru antara gelung `for` (bilangan ulangan diketahui dan dikawal pembilang) dengan gelung `while` (dikawal syarat keadaan apabila bilangan lelaran tidak diketahui).",
  "alg2-loop-offbyone":
    "Tersilap mengira bilangan lelaran kerana keliru sama ada syarat menggunakan `<` atau `<=` (ralat kurang/lebih satu lelaran).",
  "alg2-infinite-loop":
    "Melupakan langkah kemas kini pembilang atau input baharu di dalam gelung sehingga menyebabkan gelung berulang tanpa henti.",
  "alg2-error-type-mix":
    "Keliru antara ralat sintaks (kesilapan ejaan/tatabahasa kod), ralat masa larian (terhenti tiba-tiba semasa jalanan ujian) dan ralat logik (output salah tanpa mesej ralat).",
  "alg2-print-vs-update-order":
    "Menukar urutan antara `Paparkan pemboleh ubah` dengan `Kemas kini pemboleh ubah` di dalam gelung, menyebabkan nilai pertama atau terakhir berubah.",
  "alg2-flowchart-symbol":
    "Menggunakan simbol proses (segi empat tepat) dan bukannya simbol keputusan/syarat (rombus) pada cabang Ya/Tidak dalam carta alir.",
};

export const checkpoints: Checkpoint[] = [
  {
    id: "f2-2.1.1-i",
    code: "2.1.1(i)",
    title: "Struktur Kawalan Pilihan Bersarang",
    titleMs: "Pseudokod & Carta Alir: Struktur Kawalan Pilihan Bersarang",
    game: "parsons",
    objective:
      "Menulis, menyusun dan menjejak pseudokod serta carta alir yang melibatkan struktur kawalan pilihan bersarang dalam penyelesaian masalah.",
    draw: 8,
    items: [
      {
        id: "f2-2.1.1-i-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris pseudokod algoritma membeli kek lapis Sarawak (Rajah 2.3 buku teks) menggunakan struktur kawalan pilihan bersarang.",
        steps: [
          { id: "s1", text: "Mula, cari kedai kek dan masuk ke kedai kek" },
          { id: "s2", text: "Jika ada kek lapis Sarawak" },
          { id: "s3", text: "    Semak corak kek: Jika menarik, beli kek lapis Sarawak" },
          { id: "s4", text: "    Jika Tidak (corak tidak menarik), keluar dari kedai kek" },
          { id: "s5", text: "Jika Tidak (tiada kek lapis Sarawak), keluar dari kedai kek" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "alg2-outer-else-confused",
        explanation:
          "Syarat kedua (`Corak menarik?`) terbenam di dalam cabang `Ya` bagi syarat pertama (`Ada kek lapis Sarawak?`).",
      },
      {
        id: "f2-2.1.1-i-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris pseudokod Contoh 2.1 buku teks bagi menentukan sama ada integer `x` ialah negatif (`-`), sifar (`0`) atau positif (`+`).",
        steps: [
          { id: "s1", text: "Mula & Isytihar pemboleh ubah x dan tanda" },
          { id: "s2", text: "Baca x" },
          { id: "s3", text: "Jika (x < 0), setkan tanda = -" },
          { id: "s4", text: "Jika tidak: Jika (x == 0), setkan tanda = 0" },
          { id: "s5", text: "    Jika tidak, setkan tanda = +" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "alg2-outer-else-confused",
        explanation:
          "Apabila `x < 0` adalah tidak benar, algoritma masuk ke struktur kawalan pilihan kedua (`x == 0?`) untuk membezakan sifar dengan nombor positif.",
      },
      {
        id: "f2-2.1.1-i-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod sistem kehadiran biometrik sekolah yang turut menyokong murid OKU tanpa ibu jari kanan (contoh penyelesaian bagi Aktiviti 2.2 buku teks).",
        steps: [
          { id: "s1", text: "Mula & kenal pasti status murid di pengimbas" },
          { id: "s2", text: "Jika murid mempunyai ibu jari kanan" },
          { id: "s3", text: "    Imbas cap ibu jari kanan: Jika sah dalam pangkalan data, rekod 'Hadir'" },
          { id: "s4", text: "    Jika tidak sah, paparkan 'Imbas semula atau rujuk guru bertugas'" },
          { id: "s5", text: "Jika tidak (murid OKU tiada ibu jari kanan), sahkan kod ID khas murid & rekod 'Hadir'" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "alg2-nested-runs-when-false",
        explanation:
          "Syarat pertama menentukan kaedah pengesahan (imbasan jari lwn kod ID khas OKU), dan syarat terbenam mengesahkan padanan dalam pangkalan data.",
      },
      {
        id: "f2-2.1.1-i-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod kelayakan pinjaman buku perpustakaan menggunakan pilihan bersarang.",
        steps: [
          { id: "s1", text: "Mula & Baca status_kad dan bilangan_buku_lewat" },
          { id: "s2", text: "Jika status_kad == 'Aktif'" },
          { id: "s3", text: "    Jika bilangan_buku_lewat == 0, paparkan 'Pinjaman diluluskan'" },
          { id: "s4", text: "    Jika tidak, paparkan 'Sila pulangkan buku lewat dahulu'" },
          { id: "s5", text: "Jika tidak, paparkan 'Kad perpustakaan tidak aktif'" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "alg2-outer-else-confused",
        explanation:
          "Semakan buku lewat hanya dilaksanakan selepas mengesahkan kad perpustakaan murid adalah aktif.",
      },
      {
        id: "f2-2.1.1-i-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah pseudokod pemilihan diskaun tiket taman tema (warganegara dan umur bawah 12 tahun).",
        steps: [
          { id: "s1", text: "Mula & Baca status_warganegara dan umur" },
          { id: "s2", text: "Jika status_warganegara == 'Ya'" },
          { id: "s3", text: "    Jika umur < 12, setkan harga = RM15" },
          { id: "s4", text: "    Jika tidak, setkan harga = RM30" },
          { id: "s5", text: "Jika tidak, setkan harga = RM50" },
          { id: "s6", text: "Paparkan harga & Tamat" },
        ],
        misconception: "alg2-outer-else-confused",
        explanation:
          "Struktur kawalan pilihan kedua (`umur < 12`) terbenam sepenuhnya di dalam syarat `status_warganegara == 'Ya'`.",
      },
      {
        id: "f2-2.1.1-i-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah maksud struktur kawalan pilihan bersarang mengikut buku teks ASK Tingkatan 2?",
        options: [
          { id: "a", text: "Struktur kawalan pilihan yang terbenam di dalam struktur kawalan pilihan yang lain" },
          { id: "b", text: "Satu set arahan yang berulang tanpa henti sehingga muzik tamat", misconception: "alg2-for-vs-while" },
          { id: "c", text: "Arahan yang dilaksanakan secara jujukan lurus tanpa sebarang syarat" },
          { id: "d", text: "Dua syarat berasingan yang diuji satu demi satu dan tidak bergantung antara satu sama lain" },
        ],
        answer: "a",
        explanation:
          "Dalam pilihan bersarang, struktur kawalan pilihan kedua terbenam di dalam struktur kawalan pilihan pertama.",
      },
      {
        id: "f2-2.1.1-i-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti pseudokod berikut:\n`Jika markah >= 50`\n`    Jika markah >= 80`\n`        Paparkan 'Cemerlang'`\n`    Jika tidak`\n`        Paparkan 'Lulus'`\n`Jika tidak`\n`    Paparkan 'Gagal'`\nApakah output apabila `markah = 68`?",
        options: [
          { id: "a", text: "Lulus" },
          { id: "b", text: "Cemerlang", misconception: "alg2-outer-else-confused" },
          { id: "c", text: "Gagal", misconception: "alg2-outer-else-confused" },
          { id: "d", text: "Tiada sebarang output" },
        ],
        answer: "a",
        explanation:
          "`68 >= 50` adalah Benar (masuk ke blok dalam). Kemudian `68 >= 80` adalah Tidak Benar, maka cabang `Jika tidak` dalaman mencetak `'Lulus'`.",
      },
      {
        id: "f2-2.1.1-i-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Berdasarkan pseudokod mencari kek lapis Sarawak (Rajah 2.3), apakah yang berlaku jika kedai tersebut TIADA kek lapis Sarawak?",
        options: [
          { id: "a", text: "Syarat kedua (`Corak menarik?`) tidak diuji; pengguna terus keluar dari kedai" },
          { id: "b", text: "Pengguna tetap menyemak corak kek lapis Sarawak dahulu sebelum keluar", misconception: "alg2-nested-runs-when-false" },
          { id: "c", text: "Atur cara terhenti dengan ralat masa larian kerana syarat pertama Palsu", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Pengguna membeli kek lain secara automatik tanpa menyemak coraknya" },
        ],
        answer: "a",
        explanation:
          "Dalam pilihan bersarang, struktur kawalan pertama mesti dipenuhi (`Ya`) barulah struktur kawalan kedua yang terbenam dilaksanakan.",
      },
      {
        id: "f2-2.1.1-i-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam carta alir struktur kawalan pilihan bersarang (Rajah 2.4 buku teks), simbol apakah yang digunakan untuk mewakili kedua-dua ujian syarat?",
        options: [
          { id: "a", text: "Dua simbol keputusan berbentuk rombus" },
          { id: "b", text: "Dua simbol proses berbentuk segi empat tepat", misconception: "alg2-flowchart-symbol" },
          { id: "c", text: "Dua simbol kapsul terminal Mula/Tamat" },
          { id: "d", text: "Dua simbol input/output berbentuk paralelogram" },
        ],
        answer: "a",
        explanation:
          "Setiap ujian syarat dalam carta alir dilukis menggunakan simbol keputusan (rombus atau berlian) dengan dua laluan keluar `Ya` dan `Tidak`.",
      },
      {
        id: "f2-2.1.1-i-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti pseudokod:\n`Jika cuaca == 'Cerah'`\n`    Jika padang_kering == 'Ya'`\n`        Paparkan 'Latihan bola sepak dijalankan'`\n`    Jika tidak`\n`        Paparkan 'Latihan kecergasan di dewan'`\n`Jika tidak`\n`    Paparkan 'Latihan ditangguhkan'`\nApakah output jika `cuaca = 'Hujan'` dan `padang_kering = 'Ya'`?",
        options: [
          { id: "a", text: "Latihan ditangguhkan" },
          { id: "b", text: "Latihan bola sepak dijalankan", misconception: "alg2-nested-runs-when-false" },
          { id: "c", text: "Latihan kecergasan di dewan", misconception: "alg2-outer-else-confused" },
          { id: "d", text: "Latihan bola sepak dijalankan dan Latihan ditangguhkan" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab syarat pertama (`cuaca == 'Cerah'`) bernilai Palsu, keseluruhan blok dalaman dilangkau terus ke `Jika tidak` luaran iaitu `'Latihan ditangguhkan'`.",
      },
    ],
  },

  {
    id: "f2-2.1.1-ii",
    code: "2.1.1(ii)",
    title: "Struktur Kawalan Ulangan (for & while)",
    titleMs: "Pseudokod & Carta Alir: Struktur Kawalan Ulangan (for, while)",
    game: "trace-predict",
    objective:
      "Membezakan serta menjejak pelaksanaan struktur kawalan ulangan `for` (berasaskan pembilang) dan `while` (berasaskan syarat) dalam pseudokod dan carta alir.",
    draw: 10,
    items: [
      {
        id: "f2-2.1.1-ii-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Berdasarkan Rajah 2.12 buku teks, pembilang disetkan kepada `0` dan gelung `for` berulang selagi `pembilang < 10` dengan pertambahan `1` setiap kali. Berapa kalikah pernyataan di dalam gelung dilaksanakan?",
        accept: ["10"],
        traps: [
          { answer: "9", misconception: "alg2-loop-offbyone" },
          { answer: "11", misconception: "alg2-loop-offbyone" },
        ],
        explanation:
          "Nilai pembilang ialah 0, 1, 2, 3, 4, 5, 6, 7, 8 dan 9 — iaitu tepat 10 lelaran sebelum `pembilang < 10` menjadi Palsu pada nilai 10.",
      },
      {
        id: "f2-2.1.1-ii-q02",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak pseudokod berikut:\n`Setkan jumlah = 0`\n`Setkan i = 1`\n`while i <= 4`\n`    jumlah = jumlah + i`\n`    i = i + 1`\n`Paparkan jumlah`\nApakah nilai akhir yang dipaparkan?",
        accept: ["10"],
        traps: [
          { answer: "6", misconception: "alg2-loop-offbyone" },
          { answer: "15", misconception: "alg2-loop-offbyone" },
        ],
        explanation:
          "Lelaran: i=1 (jumlah=1), i=2 (jumlah=3), i=3 (jumlah=6), i=4 (jumlah=10). Apabila i=5, syarat `i <= 4` palsu dan gelung berhenti.",
      },
      {
        id: "f2-2.1.1-ii-q03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak pseudokod berikut:\n`Setkan k = 20`\n`while k <= 35`\n`    Paparkan k`\n`    k = k + 5`\nBerapa banyakkah nombor yang dipaparkan?",
        accept: ["4"],
        traps: [{ answer: "3", misconception: "alg2-loop-offbyone" }],
        explanation:
          "Nombor yang dipaparkan ialah 20, 25, 30 dan 35 (4 nombor). Selepas 35 dipaparkan, k menjadi 40 dan gelung berhenti.",
      },
      {
        id: "f2-2.1.1-ii-q04",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Dalam contoh gelung `while` menjumlahkan input sehingga pengguna memasukkan `0` (muka surat 59 buku teks), pengguna memasukkan urutan: `12`, `8`, `5`, `0`. Apakah nilai `jumlah` yang dipaparkan?",
        accept: ["25"],
        traps: [{ answer: "20", misconception: "alg2-loop-offbyone" }],
        explanation:
          "12 + 8 + 5 = 25. Apabila pengguna memasukkan 0, syarat `nombor bukan 0` menjadi tidak benar dan ulangan berhenti.",
      },
      {
        id: "f2-2.1.1-ii-q05",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak pseudokod berikut:\n`Setkan n = 2`\n`for pembilang daripada 1 hingga 3`\n`    n = n * 2`\n`Paparkan n`\nApakah output akhirnya?",
        accept: ["16"],
        traps: [
          { answer: "8", misconception: "alg2-loop-offbyone" },
          { answer: "6", misconception: "alg2-for-vs-while" },
        ],
        explanation:
          "Lelaran 1: n = 4; Lelaran 2: n = 8; Lelaran 3: n = 16.",
      },
      {
        id: "f2-2.1.1-ii-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak pseudokod berikut:\n`Setkan baki = 18`\n`Setkan kira = 0`\n`while baki >= 5`\n`    baki = baki - 5`\n`    kira = kira + 1`\n`Paparkan baki`\nApakah nilai `baki` yang dipaparkan pada akhir algoritma?",
        accept: ["3"],
        traps: [{ answer: "8", misconception: "alg2-loop-offbyone" }],
        explanation:
          "18 → 13 → 8 → 3. Apabila `baki = 3`, syarat `baki >= 5` menjadi tidak benar, lalu `3` dipaparkan.",
      },
      {
        id: "f2-2.1.1-ii-q07",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jika `Setkan m = 10`, diikuti `while m > 10: Paparkan m; m = m - 1`, berapa kalikah pernyataan `Paparkan m` dilaksanakan?",
        accept: ["0"],
        traps: [{ answer: "1", misconception: "alg2-loop-offbyone" }],
        explanation:
          "Struktur `while` ialah gelung praujian. Oleh sebab pada permulaan `10 > 10` sudah Palsu, badan gelung tidak dilaksanakan langsung (0 kali).",
      },
      {
        id: "f2-2.1.1-ii-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam istilah algoritma ulangan mengikut buku teks (muka surat 47), apakah yang dimaksudkan dengan `gelung (loop)` dan `lelaran (iteration)`?",
        options: [
          { id: "a", text: "Gelung ialah set langkah yang berulang; lelaran ialah setiap pusingan gelung itu" },
          { id: "b", text: "Gelung ialah ralat tanpa henti, manakala lelaran ialah simbol keputusan carta alir", misconception: "alg2-infinite-loop" },
          { id: "c", text: "Gelung hanya untuk `while`, manakala lelaran hanya untuk `for`", misconception: "alg2-for-vs-while" },
          { id: "d", text: "Kedua-dua istilah membawa maksud pengisytiharan pemalar" },
        ],
        answer: "a",
        explanation:
          "Buku teks mentakrifkan set langkah yang berulang sebagai gelung (`loop`) dan setiap pusingan ulangan yang dilaksanakan sebagai lelaran (`iteration`).",
      },
      {
        id: "f2-2.1.1-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bilakah struktur kawalan ulangan `while` lebih sesuai digunakan berbanding struktur kawalan ulangan `for`?",
        options: [
          { id: "a", text: "Apabila bilangan lelaran tidak diketahui dan bergantung pada sesuatu syarat" },
          { id: "b", text: "Apabila bilangan ulangan telah ditetapkan tepat 10 kali dari awal atur cara", misconception: "alg2-for-vs-while" },
          { id: "c", text: "Apabila atur cara tidak mempunyai sebarang syarat boolean untuk diuji" },
          { id: "d", text: "Apabila kita mahu mengelakkan penggunaan simbol keputusan dalam carta alir", misconception: "alg2-flowchart-symbol" },
        ],
        answer: "a",
        explanation:
          "Gelung `for` dikawal oleh pembilang dengan bilangan kali yang tertentu, manakala `while` dikawal oleh syarat keadaan apabila bilangan ulangan tidak diketahui lebih awal (contohnya mengulang sehingga pengguna menaip 0).",
      },
      {
        id: "f2-2.1.1-ii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah TIGA komponen penting dalam rangka umum struktur kawalan ulangan `for` (Rajah 2.11 buku teks)?",
        options: [
          { id: "a", text: "Nilai awal pembilang, ujian syarat pembilang dan kemas kini pembilang" },
          { id: "b", text: "Isytihar pemalar, cetak mesej ralat dan tamatkan atur cara" },
          { id: "c", text: "Nilai awal pembilang dan ujian syarat sahaja, tanpa kemas kini pembilang", misconception: "alg2-infinite-loop" },
          { id: "d", text: "Dua simbol terminal Mula, satu simbol proses dan dua simbol Tamat" },
        ],
        answer: "a",
        explanation:
          "Rangka `for` mengisytiharkan nilai awal pembilang, menguji syarat pembilang dan mengemas kini pembilang pada setiap ulangan. Tanpa nilai awal, ujian syarat atau kemas kini pembilang, gelung `for` tidak dapat mengawal bilangan lelaran dengan betul.",
      },
      {
        id: "f2-2.1.1-ii-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah yang akan berlaku pada pseudokod berikut?\n`Setkan kira = 1`\n`while kira <= 5`\n`    Paparkan 'Selamat Pagi'`\n`Tamat`",
        options: [
          { id: "a", text: "Gelung tak terhingga kerana nilai `kira` kekal 1" },
          { id: "b", text: "Mesej `'Selamat Pagi'` dipaparkan tepat 5 kali", misconception: "alg2-infinite-loop" },
          { id: "c", text: "Mesej `'Selamat Pagi'` dipaparkan sekali sahaja" },
          { id: "d", text: "Ralat sintaks berlaku pada perkataan `Paparkan`", misconception: "alg2-error-type-mix" },
        ],
        answer: "a",
        explanation:
          "Tiada arahan `kira = kira + 1` di dalam badan gelung, menyebabkan `kira` kekal 1 dan syarat `kira <= 5` sentiasa benar (gelung tak terhingga).",
      },
      {
        id: "f2-2.1.1-ii-q12",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam Contoh 2.2 buku teks (lampu isyarat di persimpangan jalan raya), apakah syarat yang menyebabkan ulangan kitaran lampu hijau → kuning → merah akhirnya tamat?",
        options: [
          { id: "a", text: "Apabila pemeriksaan mendapati lampu rosak (`Jika ya, tamat`)" },
          { id: "b", text: "Sebaik sahaja lampu merah menyala selama 40 saat pada pusingan pertama", misconception: "alg2-loop-offbyone" },
          { id: "c", text: "Selepas tepat tiga buah kereta melintasi persimpangan" },
          { id: "d", text: "Apabila lampu hijau menyala kurang daripada 10 saat" },
        ],
        answer: "a",
        explanation:
          "Pada Langkah 8 Contoh 2.2: `Periksa kerosakan lampu — Jika ya, tamat; Jika tidak, ulang Langkah 2`.",
      },
    ],
  },

  {
    id: "f2-2.1.2",
    code: "2.1.2",
    title: "Mengesan & Membaiki Ralat dalam Pseudokod dan Carta Alir",
    titleMs: "Mengesan dan Membaiki Ralat daripada Pseudokod dan Carta Alir",
    game: "bug-hunt",
    objective:
      "Mengesan serta membaiki ralat logik, ralat sintaks dan ralat masa larian pada pseudokod dan carta alir menggunakan teknik semakan meja dan langkah demi langkah.",
    draw: 9,
    items: [
      {
        id: "f2-2.1.2-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Atur cara ini sepatutnya memaparkan nombor gandaan 5 secara menaik daripada `20` hingga `50` (`20, 25, 30, 35, 40, 45, 50`), tetapi paparannya berhenti pada `45`. Tekan SATU baris yang mengandungi ralat!",
        lines: [
          "Mula",
          "Setkan k = 20",
          "while k < 50",
          "    Paparkan k",
          "    k = k + 5",
          "Tamat",
        ],
        answer: 2,
        lineTraps: {
          3: "alg2-print-vs-update-order",
        },
        explanation:
          "Apabila `k` menjadi 50, syarat `k < 50` bernilai Palsu, jadi gelung tamat sebelum `50` dipaparkan. Syarat ulangan sepatutnya `while k <= 50` (Contoh 2.5 buku teks: ralat logik disebabkan syarat ulangan yang tidak tepat).",
      },
      {
        id: "f2-2.1.2-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod ini sepatutnya mengira hasil tambah nombor `1` hingga `5`. Tekan baris yang mengandungi ralat logik!",
        lines: [
          "Mula",
          "Setkan jumlah = 0",
          "Setkan bil = 1",
          "while bil <= 5",
          "    jumlah = jumlah + bil",
          "    bil = bil - 1",
          "Paparkan jumlah",
          "Tamat",
        ],
        answer: 5,
        lineTraps: {
          1: "alg2-loop-offbyone",
          3: "alg2-loop-offbyone",
        },
        explanation:
          "Baris 6 menolak 1 (`bil = bil - 1`) menjadikan nilai `bil` 0, -1, -2… sehingga syarat `bil <= 5` sentiasa benar (gelung tak terhingga). Ia sepatutnya `bil = bil + 1`.",
      },
      {
        id: "f2-2.1.2-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod pilihan bersarang ini sepatutnya memberi gred `'Cemerlang'` bagi markah `>= 80`, `'Lulus'` bagi `50..79`, dan `'Gagal'` bagi `< 50`. Tekan baris yang salah!",
        lines: [
          "Mula",
          "Baca markah",
          "Jika markah >= 50",
          "    Jika markah > 80",
          "        Paparkan 'Cemerlang'",
          "    Jika tidak",
          "        Paparkan 'Lulus'",
          "Jika tidak",
          "    Paparkan 'Gagal'",
          "Tamat",
        ],
        answer: 3,
        lineTraps: {
          2: "alg2-outer-else-confused",
          6: "alg2-outer-else-confused",
        },
        explanation:
          "Syarat `Jika markah > 80` menyebabkan murid yang mendapat tepat `80` memperoleh `'Lulus'` dan bukannya `'Cemerlang'`. Ia mesti ditulis `Jika markah >= 80`.",
      },
      {
        id: "f2-2.1.2-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod ini sepatutnya mengira purata markah bagi 4 ujian. Tekan baris yang mengandungi ralat logik formula!",
        lines: [
          "Mula",
          "Baca u1, u2, u3, u4",
          "purata = u1 + u2 + u3 + u4 / 4",
          "Paparkan purata",
          "Tamat",
        ],
        answer: 2,
        lineTraps: {
          1: "alg2-error-type-mix",
        },
        explanation:
          "Tanpa tanda kurungan `(u1 + u2 + u3 + u4) / 4`, hanya `u4` sahaja dibahagi dengan 4 mengikut tertib operasi matematik!",
      },
      {
        id: "f2-2.1.2-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod ini sepatutnya mencetak kiraan undur `5, 4, 3, 2, 1`. Tekan baris syarat yang salah!",
        lines: [
          "Mula",
          "Setkan n = 5",
          "while n < 1",
          "    Paparkan n",
          "    n = n - 1",
          "Tamat",
        ],
        answer: 2,
        lineTraps: {
          4: "alg2-infinite-loop",
        },
        explanation:
          "Pada permulaan `n = 5`, syarat `n < 1` terus bernilai Palsu sehingga tiada nombor dicetak langsung! Syarat sepatutnya `while n >= 1`.",
      },
      {
        id: "f2-2.1.2-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod ini sepatutnya mengira hasil darab `1 × 2 × 3 × 4` (= 24). Tekan baris nilai awal yang menyebabkan jawapan sentiasa menjadi `0`!",
        lines: [
          "Mula",
          "Setkan hasil_darab = 0",
          "Setkan i = 1",
          "while i <= 4",
          "    hasil_darab = hasil_darab * i",
          "    i = i + 1",
          "Paparkan hasil_darab",
          "Tamat",
        ],
        answer: 1,
        lineTraps: {
          3: "alg2-loop-offbyone",
          4: "alg2-print-vs-update-order",
        },
        explanation:
          "Memulakan `hasil_darab = 0` menyebabkan `0 * i` sentiasa menghasilkan `0`! Bagi pendaraban terkumpul, nilai awal mesti disetkan kepada `1`.",
      },
      {
        id: "f2-2.1.2-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pseudokod ini sepatutnya memaparkan jumlah akhir SAHAJA selepas semua 5 nombor dijumlahkan, tetapi ia memaparkan jumlah separa pada setiap pusingan. Tekan baris yang salah kedudukannya!",
        lines: [
          "Mula",
          "Setkan jumlah = 0",
          "for i daripada 1 hingga 5",
          "    Baca nombor",
          "    jumlah = jumlah + nombor",
          "    Paparkan jumlah",
          "Tamat",
        ],
        answer: 5,
        lineTraps: {
          4: "alg2-print-vs-update-order",
        },
        explanation:
          "`Paparkan jumlah` berada di dalam badan gelung `for`. Ia perlu dikeluarkan selepas gelung tamat supaya jumlah akhir sahaja dipaparkan sekali.",
      },
      {
        id: "f2-2.1.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengikut muka surat 60 buku teks, apakah jenis ralat yang menyebabkan atur cara memberikan output yang tidak dijangka TANPA memaparkan sebarang mesej ralat?",
        options: [
          { id: "a", text: "Ralat logik" },
          { id: "b", text: "Ralat sintaks", misconception: "alg2-error-type-mix" },
          { id: "c", text: "Ralat masa larian", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Ralat perkakasan memori" },
        ],
        answer: "a",
        explanation:
          "Ralat logik berpunca daripada kesilapan urutan tindakan atau syarat algoritma yang salah dan paling sukar dikesan kerana tiada mesej ralat dipaparkan.",
      },
      {
        id: "f2-2.1.2-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah DUA teknik yang dinyatakan dalam buku teks (muka surat 60) untuk mengesan ralat logik pada pseudokod dan carta alir?",
        options: [
          { id: "a", text: "Semakan meja (desk check) dan langkah demi langkah (step through)" },
          { id: "b", text: "Teknik bahagi dengan 8 dan teknik pengumpulan 4 bit perduaan" },
          { id: "c", text: "Memasang perisian antivirus dan menambah saiz RAM komputer", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Menukar warna simbol carta alir yang disyaki mengandungi ralat kepada merah" },
        ],
        answer: "a",
        explanation:
          "Ralat logik dikesan secara manual dengan menguji nilai sampel menggunakan jadual semakan meja (`desk check`) atau meneliti baris demi baris (`step through`).",
      },
      {
        id: "f2-2.1.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa jalanan ujian (`test run`), sebuah atur cara tiba-tiba terhenti akibat pembahagian dengan sifar atau memori tidak mencukupi. Apakah jenis ralat ini?",
        options: [
          { id: "a", text: "Ralat masa larian (runtime error)" },
          { id: "b", text: "Ralat sintaks (syntax error)", misconception: "alg2-error-type-mix" },
          { id: "c", text: "Ralat logik (logic error)", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Ralat komen (comment error)" },
        ],
        answer: "a",
        explanation:
          "Ralat masa larian menyebabkan pelaksanaan atur cara terhenti secara tiba-tiba semasa jalanan ujian.",
      },
      {
        id: "f2-2.1.2-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam sebuah carta alir ulangan, garisan aliran bagi cabang `Ya` selepas mengemas kini pembilang dilukis terus ke simbol `TAMAT` dan bukannya berpatah balik ke simbol keputusan syarat. Kesannya ialah:",
        options: [
          { id: "a", text: "Gelung dilaksanakan sekali sahaja dan tidak berulang (ralat logik)" },
          { id: "b", text: "Gelung berulang tanpa henti kerana syarat tidak diuji semula", misconception: "alg2-infinite-loop" },
          { id: "c", text: "Ralat sintaks berlaku pada simbol MULA kerana garisan aliran salah", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Carta alir tetap berulang sebanyak 10 kali dengan betul" },
        ],
        answer: "a",
        explanation:
          "Aliran terus ke TAMAT menjadikan gelung seperti struktur jujukan. Garisan aliran ulangan wajib berpatah balik ke atas sebelum simbol ujian syarat supaya syarat dinilai semula bagi lelaran seterusnya.",
      },
    ],
  },

  {
    id: "f2-2.1.3",
    code: "2.1.3",
    title: "Gabungan Pelbagai Struktur Kawalan",
    titleMs: "Menyelesaikan Masalah Menggabungkan Pelbagai Struktur Kawalan",
    game: "parsons",
    objective:
      "Membangunkan dan menjejak pseudokod serta carta alir yang menggabungkan struktur kawalan jujukan, pilihan bersarang dan ulangan.",
    draw: 8,
    items: [
      {
        id: "f2-2.1.3-q01",
        kind: "order",
        skill: "apply",
        prompt: "Susun algoritma mesin pembuat capati Nadira mengikut buku teks (Rajah 2.19 dan 2.20) yang menggabungkan jujukan, pilihan dan ulangan.",
        steps: [
          { id: "s1", text: "Mula. Sediakan bahan, masukkan ke dalam mesin dan hidupkan mesin" },
          { id: "s2", text: "Semak bahan: jika ada, mula mengadun; jika tidak, paparkan mesej 'Sila masukkan bahan'" },
          { id: "s3", text: "Ulang mengadun bahan sehingga adunan sebati" },
          { id: "s4", text: "Selagi adunan masih ada, terus membuat capati" },
          { id: "s5", text: "Adunan habis: paparkan jumlah capati yang dihasilkan" },
          { id: "s6", text: "Semak jumlah capati: jika mencukupi, matikan mesin; jika tidak, sediakan bahan semula" },
          { id: "s7", text: "Tamat" },
        ],
        misconception: "alg2-for-vs-while",
        explanation: "Menyediakan bahan ialah jujukan, `Selagi adunan masih ada` ialah ulangan, manakala semakan bahan dan semakan jumlah capati ialah pilihan (halaman 66 dan 67).",
      },
      {
        id: "f2-2.1.3-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod permainan kuiz matematik 5 soalan yang mengira jumlah jawapan betul.",
        steps: [
          { id: "s1", text: "Mula & setkan skor = 0" },
          { id: "s2", text: "for soalan daripada 1 hingga 5:" },
          { id: "s3", text: "    Paparkan soalan matematik dan baca jawapan_murid" },
          { id: "s4", text: "    Jika jawapan_murid == jawapan_sebenar, tambah 1 kepada skor dan papar 'Betul!'" },
          { id: "s5", text: "    Jika tidak, papar 'Cuba lagi'" },
          { id: "s6", text: "Paparkan jumlah skor akhir & Tamat" },
        ],
        misconception: "alg2-print-vs-update-order",
        explanation:
          "Gelung `for` mengawal 5 pusingan soalan, struktur dwipilihan menyemak setiap jawapan, dan skor akhir dipaparkan selepas gelung tamat.",
      },
      {
        id: "f2-2.1.3-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod mesin ATM yang membenarkan maksimum 3 cubaan nombor PIN.",
        steps: [
          { id: "s1", text: "Mula & setkan cubaan = 1, berjaya = Palsu" },
          { id: "s2", text: "while cubaan <= 3 dan berjaya == Palsu:" },
          { id: "s3", text: "    Baca pin_pengguna" },
          { id: "s4", text: "    Jika pin_pengguna == pin_sah, setkan berjaya = Benar" },
          { id: "s5", text: "    Jika tidak, papar 'PIN salah' dan setkan cubaan = cubaan + 1" },
          { id: "s6", text: "Jika berjaya == Benar, papar menu transaksi; Jika tidak, tahan kad & Tamat" },
        ],
        misconception: "alg2-infinite-loop",
        explanation:
          "Algoritma ini menggabungkan gelung `while` bersyarat berganda dengan struktur pilihan di dalam dan selepas gelung.",
      },
      {
        id: "f2-2.1.3-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod mengira bilangan nombor genap dan nombor ganjil daripada 6 input pengguna.",
        steps: [
          { id: "s1", text: "Mula & setkan bil_genap = 0, bil_ganjil = 0" },
          { id: "s2", text: "for k daripada 1 hingga 6:" },
          { id: "s3", text: "    Baca nombor" },
          { id: "s4", text: "    Jika (nombor baki bahagi 2 == 0), tambah 1 kepada bil_genap" },
          { id: "s5", text: "    Jika tidak, tambah 1 kepada bil_ganjil" },
          { id: "s6", text: "Paparkan bil_genap dan bil_ganjil & Tamat" },
        ],
        misconception: "alg2-print-vs-update-order",
        explanation:
          "Pembilang `bil_genap` dan `bil_ganjil` diisytiharkan sifar di awal, dikemas kini mengikut syarat di dalam gelung `for`, dan dipaparkan di akhir.",
      },
      {
        id: "f2-2.1.3-q05",
        kind: "order",
        skill: "apply",
        prompt: "Susun langkah menghasilkan pseudokod dan carta alir bagi masalah kompleks, mengikut Subtopik 2.1.3 buku teks.",
        steps: [
          { id: "s1", text: "Penyiasatan: tentukan input yang diperlukan, proses yang terlibat dan output yang dihasilkan" },
          { id: "s2", text: "Mendraf algoritma dan melakukan semakan semula" },
          { id: "s3", text: "Memurnikan langkah-langkah algoritma" },
          { id: "s4", text: "Menulis pseudokod dan melukis carta alir daripada algoritma yang telah dimurnikan" },
        ],
        explanation: "Buku teks (halaman 65 hingga 67): Langkah 1 Penyiasatan, Langkah 2 Mendraf algoritma dan melakukan semakan semula, Langkah 3 Memurnikan langkah algoritma. Selepas itu barulah pseudokod ditulis dan carta alir dilukis.",
      },
      {
        id: "f2-2.1.3-q06",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti pseudokod gabungan berikut:\n`Setkan jumlah = 0`\n`for x daripada 1 hingga 5`\n`    Jika x > 2`\n`        jumlah = jumlah + x`\n`Paparkan jumlah`\nApakah nilai `jumlah` yang dipaparkan?",
        options: [
          { id: "a", text: "12 (3 + 4 + 5)" },
          { id: "b", text: "15 (1 + 2 + 3 + 4 + 5)", misconception: "alg2-nested-runs-when-false" },
          { id: "c", text: "14 (2 + 3 + 4 + 5)", misconception: "alg2-loop-offbyone" },
          { id: "d", text: "7 (3 + 4)", misconception: "alg2-loop-offbyone" },
        ],
        answer: "a",
        explanation:
          "Gelung `for` berjalan bagi x = 1, 2, 3, 4, 5, tetapi syarat `x > 2` hanya memilih x = 3, 4 dan 5. Maka 3 + 4 + 5 = 12.",
      },
      {
        id: "f2-2.1.3-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti pseudokod berikut. Lima markah dibaca mengikut turutan: 42, 85, 60, 91, 38.\n`Setkan lulus = 0`\n`Setkan cemerlang = 0`\n`for i daripada 1 hingga 5`\n`    Baca markah`\n`    Jika markah >= 50`\n`        lulus = lulus + 1`\n`        Jika markah >= 80`\n`            cemerlang = cemerlang + 1`\nApakah nilai akhir `(lulus, cemerlang)`?",
        options: [
          { id: "a", text: "lulus = 3, cemerlang = 2" },
          { id: "b", text: "lulus = 1, cemerlang = 2", misconception: "alg2-outer-else-confused" },
          { id: "c", text: "lulus = 5, cemerlang = 2", misconception: "alg2-nested-runs-when-false" },
          { id: "d", text: "lulus = 3, cemerlang = 3" },
        ],
        answer: "a",
        explanation:
          "Markah >= 50 ialah 85, 60 dan 91 (`lulus = 3`). Daripada tiga nilai itu, 85 dan 91 memenuhi `markah >= 80` (`cemerlang = 2`).",
      },
      {
        id: "f2-2.1.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah penyelesaian masalah dunia sebenar (seperti permainan matematik 60 saat atau sistem mesin automatik) memerlukan gabungan pelbagai struktur kawalan?",
        options: [
          { id: "a", text: "Kerana masalah kompleks memerlukan jujukan, ulangan dan pilihan bersyarat serentak" },
          { id: "b", text: "Kerana struktur jujukan sahaja tidak dibenarkan dalam carta alir Tingkatan 2" },
          { id: "c", text: "Supaya kod menjadi lebih panjang dan menggunakan lebih banyak memori" },
          { id: "d", text: "Kerana satu carta alir wajib mempunyai sekurang-kurangnya 20 simbol" },
        ],
        answer: "a",
        explanation:
          "Satu struktur kawalan tunggal hanya menyelesaikan fungsi terhad; gabungan jujukan, pilihan dan ulangan menghasilkan algoritma yang dinamik dan lengkap.",
      },
      {
        id: "f2-2.1.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam algoritma permainan matematik 60 saat (Aktiviti 2.4 buku teks), kombinasi struktur kawalan yang manakah paling tepat?",
        options: [
          { id: "a", text: "Gelung `while masa_baki > 0` dengan pilihan `Jika jawapan == betul` di dalamnya" },
          { id: "b", text: "Struktur pilihan `Jika masa == 60` sahaja tanpa sebarang gelung ulangan", misconception: "alg2-for-vs-while" },
          { id: "c", text: "Gelung `for 1 hingga 60` yang menambah 1 markah setiap saat tanpa menyemak jawapan murid" },
          { id: "d", text: "Struktur jujukan lurus yang memaparkan satu soalan sahaja tanpa ulangan" },
        ],
        answer: "a",
        explanation:
          "Bilangan soalan yang sempat dijawab dalam 60 saat berbeza mengikut kepantasan murid (`while masa_baki > 0`), manakala setiap jawapan disemak dengan struktur pilihan (`Jika jawapan == betul, tambah 1 markah`) di dalam gelung.",
      },
      {
        id: "f2-2.1.3-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti pseudokod:\n`Setkan n = 10`\n`while n > 0 dan n != 4`\n`    n = n - 3`\n`Paparkan n`\nApakah nilai `n` yang dipaparkan?",
        options: [
          { id: "a", text: "4" },
          { id: "b", text: "1", misconception: "alg2-loop-offbyone" },
          { id: "c", text: "-2" },
          { id: "d", text: "0" },
        ],
        answer: "a",
        explanation:
          "n bermula 10 → tolak 3 menjadi 7 → tolak 3 menjadi 4. Apabila n = 4, syarat `n != 4` bernilai Palsu, jadi keseluruhan syarat `n > 0 dan n != 4` Palsu dan gelung tamat. Nilai `4` dipaparkan.",
      },
    ],
  },

  {
    id: "f2-2.1",
    code: "2.1",
    title: "Cabaran Penguasaan Bab 2: Pembangunan Algoritma",
    titleMs: "Cabaran Penguasaan Bab 2: Pembangunan Algoritma",
    game: "escape-room",
    boss: true,
    objective:
      "Menguasai pembinaan, penjejakan dan penyahpepijatan pseudokod serta carta alir bagi pilihan bersarang, ulangan dan gabungan struktur kawalan.",
    draw: 9,
    items: [
      {
        id: "f2-2.1-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 1: Jejak pseudokod berikut:\n`Setkan hasil = 1`\n`for p daripada 1 hingga 4`\n`    Jika p bukan 2`\n`        hasil = hasil * p`\n`Paparkan hasil`\nApakah nilai akhir `hasil`?",
        accept: ["12"],
        traps: [{ answer: "24", misconception: "alg2-nested-runs-when-false" }],
        explanation:
          "Bagi p = 1, 2, 3, 4: p = 2 dilangkau kerana syarat `p bukan 2`. Maka `hasil = 1 × 1 × 3 × 4 = 12`.",
      },
      {
        id: "f2-2.1-q02",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 2: Berapa kalikah perkataan `'Ulang'` dicetak oleh pseudokod berikut?\n`Setkan a = 3`\n`while a <= 15`\n`    Paparkan 'Ulang'`\n`    a = a + 4`",
        accept: ["4"],
        traps: [{ answer: "3", misconception: "alg2-loop-offbyone" }],
        explanation:
          "Nilai `a` semasa mencetak ialah 3, 7, 11 dan 15 (4 kali). Selepas itu `a = 19` dan gelung berhenti.",
      },
      {
        id: "f2-2.1-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 3: Algoritma ini sepatutnya mencari nilai MAKSIMUM daripada 4 nombor positif yang dimasukkan, tetapi ia sentiasa memaparkan nombor terkecil! Tekan baris syarat yang terbalik!",
        lines: [
          "Mula",
          "Baca nombor_pertama dan setkan maks = nombor_pertama",
          "for i daripada 1 hingga 3",
          "    Baca nombor",
          "    Jika nombor < maks",
          "        maks = nombor",
          "Paparkan maks",
          "Tamat",
        ],
        answer: 4,
        lineTraps: {
          2: "alg2-loop-offbyone",
        },
        explanation:
          "Untuk mengemas kini nilai maksimum, syarat sepatutnya `Jika nombor > maks`, bukannya `nombor < maks`.",
      },
      {
        id: "f2-2.1-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 4: Ahli VIP yang membeli melebihi RM100 sepatutnya menerima diskaun 25%, ahli VIP lain menerima 10%, dan bukan ahli tidak menerima diskaun. Namun, ahli VIP yang membeli RM150 hanya menerima 10%. Tekan baris yang salah!",
        lines: [
          "Mula",
          "Baca status_vip, jumlah_belian",
          "Jika status_vip == 'Ya'",
          "    Jika jumlah_belian < 100",
          "        diskaun = 25",
          "    Jika tidak",
          "        diskaun = 10",
          "Jika tidak",
          "    diskaun = 0",
          "Paparkan diskaun & Tamat",
        ],
        answer: 3,
        lineTraps: {
          7: "alg2-outer-else-confused",
        },
        explanation:
          "Syarat terbenam itu terbalik. Dengan `jumlah_belian < 100`, ahli VIP yang membeli RM150 jatuh ke `Jika tidak` dalaman dan hanya menerima 10%, manakala ahli VIP yang membeli kurang daripada RM100 pula menerima 25%. Baris ini sepatutnya `Jika jumlah_belian > 100`.",
      },
      {
        id: "f2-2.1-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 5: Kelaskan setiap situasi ralat berikut kepada jenis ralat yang betul mengikut Bab 2 buku teks.",
        buckets: [
          { id: "syn", label: "Ralat Sintaks" },
          { id: "run", label: "Ralat Masa Larian" },
          { id: "log", label: "Ralat Logik" },
        ],
        cards: [
          { id: "c1", text: "Kesilapan ejaan kata kunci bahasa pengaturcaraan yang menyebabkan mesej ralat dipaparkan", bucket: "syn" },
          { id: "c2", text: "Atur cara terhenti secara tiba-tiba semasa diuji kerana pembahagian dengan sifar", bucket: "run", misconception: "alg2-error-type-mix" },
          { id: "c3", text: "Atur cara terhenti tiba-tiba kerana memori komputer tidak mencukupi", bucket: "run", misconception: "alg2-error-type-mix" },
          { id: "c4", text: "Atur cara berjalan lancar tanpa mesej ralat tetapi memaparkan luas segi empat menggunakan formula perimeter", bucket: "log", misconception: "alg2-error-type-mix" },
          { id: "c5", text: "Syarat `>` ditulis terbalik sebagai `<` sehingga menghasilkan output tidak dijangka", bucket: "log" },
        ],
        explanation:
          "Ralat sintaks = kesalahan tatabahasa kod; ralat masa larian = terhenti tiba-tiba semasa pelaksanaan; ralat logik = output salah tanpa mesej ralat.",
      },
      {
        id: "f2-2.1-q06",
        kind: "order",
        skill: "apply",
        prompt:
          "Kunci 6: Susun langkah carta alir struktur kawalan ulangan `for` mengikut Rajah 2.13 buku teks.",
        steps: [
          { id: "s1", text: "MULA → Setkan pembilang kepada 0" },
          { id: "s2", text: "Uji syarat keputusan: Adakah pembilang < 10?" },
          { id: "s3", text: "Jika Ya: Laksanakan pernyataan yang berulang" },
          { id: "s4", text: "Tambah 1 kepada pembilang dan kembali ke ujian syarat" },
          { id: "s5", text: "Apabila pembilang mencapai 10, syarat menjadi Palsu: keluar dari gelung menuju ke TAMAT" },
        ],
        misconception: "alg2-print-vs-update-order",
        explanation:
          "Rangka carta alir `for`: set nilai awal → uji syarat → jika Ya laksanakan pernyataan → tambah 1 kepada pembilang → patah balik ke ujian syarat. Langkah ini berulang sehingga pembilang mencapai 10; syarat menjadi Palsu dan aliran menuju ke TAMAT.",
      },
      {
        id: "f2-2.1-q07",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 7: Pilih DUA ciri yang membezakan struktur kawalan ulangan praujian (`for` dan `while`) dalam carta alir.",
        options: [
          { id: "a", text: "Syarat diuji terlebih dahulu sebelum badan gelung dilaksanakan" },
          { id: "b", text: "Jika syarat bernilai Palsu dari permulaan, pernyataan di dalam gelung tidak dilaksanakan langsung (0 kali)" },
          { id: "c", text: "Badan gelung dijamin berjalan sekurang-kurangnya sekali walaupun syarat asal Palsu", misconception: "alg2-loop-offbyone" },
          { id: "d", text: "Garisan aliran tidak perlu berpatah balik ke simbol keputusan", misconception: "alg2-flowchart-symbol" },
        ],
        answer: ["a", "b"],
        explanation:
          "Dalam gelung praujian (`pretest`), syarat disemak di pintu masuk gelung; jika syarat awal sudah Palsu, lelaran ialah 0 kali.",
      },
      {
        id: "f2-2.1-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Kunci 8: Diberi `x = 0`. Dalam Contoh 2.1 buku teks (`Jika x < 0: tanda = '-'`; `Jika tidak: Jika x == 0: tanda = '0'`; `Jika tidak: tanda = '+'`), apakah nilai `tanda`?",
        options: [
          { id: "a", text: "0" },
          { id: "b", text: "-", misconception: "alg2-outer-else-confused" },
          { id: "c", text: "+", misconception: "alg2-outer-else-confused" },
          { id: "d", text: "Tiada nilai" },
        ],
        answer: "a",
        explanation:
          "`0 < 0` adalah Tidak Benar → masuk cabang `Jika tidak` → uji `0 == 0` (Benar) → `tanda = 0`.",
      },
      {
        id: "f2-2.1-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 9: Semasa membuat semakan meja (`desk check`), mengapakah kita perlu menguji kes sempadan seperti `markah = 50` dan `markah = 80` selain nilai biasa seperti `markah = 65`?",
        options: [
          { id: "a", text: "Untuk mengesan ralat logik pada operator sempadan, contohnya `>` yang sepatutnya `>=`" },
          { id: "b", text: "Kerana komputer tidak dapat membaca nombor genap seperti 50 dan 80 tanpa semakan meja" },
          { id: "c", text: "Untuk menukar ralat logik menjadi ralat perkakasan", misconception: "alg2-error-type-mix" },
          { id: "d", text: "Kes sempadan tidak memberi sebarang perbezaan keputusan" },
        ],
        answer: "a",
        explanation:
          "Nilai biasa seperti 65 tidak akan mendedahkan kesilapan antara `> 50` dengan `>= 50`; hanya nilai sempadan `50` mendedahkan ralat logik tersebut!",
      },
      {
        id: "f2-2.1-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Kunci 10: Jejak pseudokod:\n`Setkan s = 0, i = 1`\n`while i <= 3`\n`    for j daripada 1 hingga 2`\n`        s = s + 1`\n`    i = i + 1`\n`Paparkan s`",
        options: [
          { id: "a", text: "6" },
          { id: "b", text: "5", misconception: "alg2-loop-offbyone" },
          { id: "c", text: "3", misconception: "alg2-loop-offbyone" },
          { id: "d", text: "2" },
        ],
        answer: "a",
        explanation:
          "Gelung luar berjalan 3 kali (`i = 1, 2, 3`), dan bagi setiap pusingan luar, gelung dalam berjalan 2 kali (`j = 1, 2`). Jumlah pertambahan `s` = 3 × 2 = 6.",
      },
      {
        id: "f2-2.1-q11",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 11: Jejak pseudokod:\n`Setkan nilai = 64`\n`Setkan langkah = 0`\n`while nilai > 1`\n`    nilai = nilai / 2`\n`    langkah = langkah + 1`\n`Paparkan langkah`\nApakah output akhirnya?",
        accept: ["6"],
        traps: [
          { answer: "5", misconception: "alg2-loop-offbyone" },
          { answer: "7", misconception: "alg2-loop-offbyone" },
        ],
        explanation:
          "64 → 32 (1) → 16 (2) → 8 (3) → 4 (4) → 2 (5) → 1 (6). Apabila `nilai = 1`, syarat `nilai > 1` menjadi Palsu dan `langkah = 6` dipaparkan.",
      },
    ],
  },
];

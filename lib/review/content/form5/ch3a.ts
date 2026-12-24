import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f5-3a-html-css-vs-js":
    "Mengelirukan peranan struktur HTML atau penggayaan CSS dengan keupayaan pemprosesan logik dan interaktiviti bahasa penskripan klien JavaScript.",
  "mc-f5-3a-client-vs-server":
    "Menganggap bahasa penskripan klien dilaksanakan pada komputer pelayan atau mampu mencapai pangkalan data serta sistem fail pelayan secara terus.",
  "mc-f5-3a-explicit-vs-implicit":
    "Menukar maksud explicit embedding (kod JavaScript ditulis terus bersama kod HTML) dengan implicit embedding (kod dalam fail luaran .js melalui atribut src).",
  "mc-f5-3a-sort-direction":
    "Terbalik menggunakan operator perbandingan > dan < sehingga menghasilkan isihan menurun apabila turutan menaik dikehendaki (atau sebaliknya).",
  "mc-f5-3a-swap-overwrite":
    "Menulis ganti nilai unsur tatasusunan secara terus tanpa menyimpannya ke dalam pemboleh ubah sementara terlebih dahulu semasa menukar kedudukan (swap).",
  "mc-f5-3a-binary-unsorted":
    "Menggunakan carian perduaan (binary search) pada senarai yang belum diisih atau mengemas kini indeksAwal/indeksAkhir ke separuh senarai yang salah.",
  "mc-f5-3a-max-min-init":
    "Memberikan nilai awalan yang tidak sesuai semasa mencari nilai maksimum atau minimum (contohnya nilai awalan terlalu besar bagi maksimum atau terlalu kecil bagi minimum).",
  "mc-f5-3a-queue-lifo":
    "Mengelirukan prinsip giliran FIFO (First-In, First-Out) dengan menggabungkan pasangan fungsi yang mengeluarkan unsur terakhir dimasukkan seperti push() dan pop().",
  "mc-f5-3a-const-reassign":
    "Menganggap nilai pemalar yang diisytiharkan menggunakan kata kunci const boleh diubah semula semasa atur cara dilaksanakan seperti pemboleh ubah var.",
  "mc-f5-3a-string-concat":
    "Terlupa bahawa prompt() memulangkan data berjenis String sehingga operator + menyambung rentetan dan bukannya menambah nombor tanpa fungsi parseInt() atau parseFloat().",
  "mc-f5-3a-assign-vs-equal":
    "Menggunakan operator umpukan = di dalam syarat if dan bukannya operator hubungan ==, atau mengelirukan syarat logikal && (AND) dengan || (OR).",
  "mc-f5-3a-while-vs-dowhile":
    "Menganggap gelung while dan do...while menghasilkan bilangan ulangan yang sama apabila syarat awal bernilai false, sedangkan do...while tetap dilaksanakan sekali.",
  "mc-f5-3a-break-vs-continue":
    "Mengelirukan pernyataan break (menghentikan keseluruhan ulangan serta-merta) dengan continue (melangkau baki iterasi semasa dan meneruskan ulangan seterusnya).",
  "mc-f5-3a-stdlib-reinvent":
    "Menganggap pengatur cara perlu menulis semula kod dalaman fungsi standard library atau terlupa memuatkan fail pustaka .js melalui <script src=\"...\"> sebelum memanggil fungsinya.",
  "mc-f5-3a-proc-vs-func":
    "Mengelirukan prosedur (subatur cara yang tidak memulangkan nilai) dengan fungsi (subatur cara yang memulangkan nilai menggunakan pernyataan return).",
  "mc-f5-3a-param-formal-actual":
    "Menukar istilah parameter sebenar (pemboleh ubah/nilai dalam pernyataan pemanggil) dengan parameter rasmi (pengecam dalam kepala definisi subatur cara yang dipanggil).",
  "mc-f5-3a-array-one-indexed":
    "Menganggap indeks tatasusunan JavaScript bermula daripada 1 dan bukannya 0, atau mengakses indeks yang sama dengan nilai .length (di luar julat 0 hingga length - 1).",
  "mc-f5-3a-onclick-syntax":
    "Terlupa menyertakan tanda kurungan () apabila memanggil subatur cara dalam peristiwa onclick atau menggunakan nama atribut HTML yang salah.",
  "mc-f5-3a-index-vs-value":
    "Keliru antara indeks (kedudukan) unsur tatasusunan dengan nilai yang disimpan pada indeks tersebut.",
  "mc-f5-3a-mean-no-divide":
    "Terlupa membahagikan jumlah dengan bilangan unsur semasa mengira nilai purata (mean), lalu memaparkan jumlah sebagai purata.",
  "mc-f5-3a-discount-calc":
    "Tersilap mengira harga selepas diskaun peratus, contohnya memaparkan nilai diskaun sahaja atau menolak nombor peratus terus daripada harga.",
  "mc-f5-3a-modulus-even-odd":
    "Tersilap mentafsir syarat modulus n % 2 == 0, contohnya mengira nombor ganjil dan bukannya nombor genap atau mengira setiap ulangan gelung.",
  "mc-f5-3c-popup-boxes":
    "Menukar fungsi tiga kotak popup JavaScript: window.alert() (peringatan sahaja), window.confirm() (memulangkan true/false bagi OK/Cancel) dan window.prompt() (meminta input teks).",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f5-3.1.1 — Keperluan Bahasa Penskripan Klien dalam Laman Web
  // game: "group-sort", draw: 8, 5 sort + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.1.1",
    code: "3.1.1",
    title: "Need for Client-Side Scripting in Web Pages (Keperluan Bahasa Penskripan Klien)",
    titleMs: "Keperluan Bahasa Penskripan Klien dalam Laman Web",
    game: "group-sort",
    objective:
      "Membezakan peranan HTML, CSS, bahasa penskripan klien dan bahasa penskripan pelayan serta mengenal pasti kaedah benaman JavaScript dalam laman web.",
    draw: 8,
    items: [
      {
        id: "f5-3.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan setiap pernyataan atau kod berikut mengikut peranan teknologi web yang betul.",
        buckets: [
          { id: "html", label: "HTML (Struktur)" },
          { id: "css", label: "CSS (Gaya Persembahan)" },
          { id: "js", label: "JavaScript (Penskripan Klien)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menentukan struktur dokumen web menggunakan pasangan start tag dan close tag",
            bucket: "html",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "c2",
            text: "Menetapkan warna teks tajuk menggunakan blok <style> h1 { color: blue; } </style>",
            bucket: "css",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "c3",
            text: "Mengesahkan input borang pengguna pada pelayar web sebelum data dihantar",
            bucket: "js",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "c4",
            text: "Mengira semula jumlah harga dalam shopping cart secara automatik apabila kuantiti berubah",
            bucket: "js",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c5",
            text: "Menyusun elemen teks, audio, video dan pautan <a href=\"...\"> supaya mudah dibaca",
            bucket: "html",
          },
          {
            id: "c6",
            text: "Merupakan bahasa tambahan (extension) kepada HTML untuk mengubah rupa halaman web",
            bucket: "css",
          },
        ],
        explanation:
          "HTML menentukan struktur kandungan dokumen, CSS mengawal gaya dan persembahan visual, manakala JavaScript memproses interaksi pengguna secara dinamik pada pelayar web.",
      },
      {
        id: "f5-3.1.1-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kategorikan setiap tugasan pembangunan web berikut sama ada dilaksanakan oleh Bahasa Penskripan Klien atau Bahasa Penskripan Pelayan.",
        buckets: [
          { id: "klien", label: "Bahasa Penskripan Klien" },
          { id: "pelayan", label: "Bahasa Penskripan Pelayan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Dilaksanakan di bahagian hadapan oleh pelayar web pada komputer pengguna",
            bucket: "klien",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c2",
            text: "Mencapai dan mengemas kini rekod di dalam pangkalan data pada komputer pelayan",
            bucket: "pelayan",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c3",
            text: "Menukar jenis fon atau warna latar laman web serta-merta tanpa menghubungi pelayan",
            bucket: "klien",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c4",
            text: "Melakukan capaian terus ke atas sistem fail yang tersimpan di dalam pelayan web",
            bucket: "pelayan",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c5",
            text: "Memeriksa medan borang yang dibiarkan kosong serta-merta pada pelayar sebelum borang dihantar",
            bucket: "klien",
          },
          {
            id: "c6",
            text: "Bekerja di bahagian belakang menggunakan bahasa seperti PHP atau ASP",
            bucket: "pelayan",
          },
        ],
        explanation:
          "Penskripan klien (seperti JavaScript) berjalan di pelayar pengguna untuk tindak balas pantas, manakala capaian pangkalan data dan sistem fail pelayan memerlukan penskripan pelayan (seperti PHP atau ASP).",
      },
      {
        id: "f5-3.1.1-q03",
        kind: "sort",
        skill: "apply",
        prompt:
          "Asingkan ciri-ciri penulisan kod JavaScript berikut kepada kaedah Explicit Embedding atau Implicit Embedding.",
        buckets: [
          { id: "explicit", label: "Explicit Embedding" },
          { id: "implicit", label: "Implicit Embedding" },
        ],
        cards: [
          {
            id: "c1",
            text: "Kod JavaScript ditulis secara langsung bersama-sama kod HTML di dalam fail .html",
            bucket: "explicit",
            misconception: "mc-f5-3a-explicit-vs-implicit",
          },
          {
            id: "c2",
            text: "Kod JavaScript disimpan dalam fail berasingan berekstensi .js seperti myScript.js",
            bucket: "implicit",
            misconception: "mc-f5-3a-explicit-vs-implicit",
          },
          {
            id: "c3",
            text: "Merujuk fail skrip luaran menggunakan <script src=\"myScript.js\"></script>",
            bucket: "implicit",
            misconception: "mc-f5-3a-explicit-vs-implicit",
          },
          {
            id: "c4",
            text: "Menulis <script> document.write(\"5\"); </script> terus di dalam elemen <body>",
            bucket: "explicit",
            misconception: "mc-f5-3a-explicit-vs-implicit",
          },
          {
            id: "c5",
            text: "Memudahkan subatur cara seperti f1() dalam satu fail .js dipanggil oleh beberapa halaman HTML",
            bucket: "implicit",
          },
        ],
        explanation:
          "Explicit embedding membenamkan pernyataan JavaScript terus di dalam dokumen HTML, manakala implicit embedding mengasingkan kod ke dalam fail `.js` yang dipautkan melalui atribut `src`.",
      },
      {
        id: "f5-3.1.1-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan pernyataan berikut kepada ciri Laman Web Statik atau Laman Web Dinamik mengikut Jadual 3.1.1 buku teks.",
        buckets: [
          { id: "statik", label: "Laman Web Statik" },
          { id: "dinamik", label: "Laman Web Dinamik" },
        ],
        cards: [
          {
            id: "c1",
            text: "Dibina menggunakan kod HTML sahaja tanpa penskripan",
            bucket: "statik",
          },
          {
            id: "c2",
            text: "Kandungan paparan tetap mengikut tag HTML yang ditulis",
            bucket: "statik",
          },
          {
            id: "c3",
            text: "Kandungan paparan boleh dipanggil dari pangkalan data atau berubah mengikut tindakan pengguna",
            bucket: "dinamik",
          },
          {
            id: "c4",
            text: "Contoh: halaman yang hanya memaparkan maklumat latar belakang organisasi yang tetap",
            bucket: "statik",
          },
          {
            id: "c5",
            text: "Contoh: senarai aktiviti akan datang pada laman utama yang berubah mengikut tarikh kalendar",
            bucket: "dinamik",
          },
        ],
        explanation:
          "Laman web statik hanya memaparkan kandungan tetap mengikut tag HTML, manakala laman web dinamik memaparkan kandungan yang berubah berdasarkan pangkalan data atau interaksi pengguna.",
      },
      {
        id: "f5-3.1.1-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan komponen seni bina pelanggan/pelayan berikut kepada kategorinya.",
        buckets: [
          { id: "klien", label: "Komponen / Konsep Sebelah Klien" },
          { id: "pelayan", label: "Komponen Sebelah Pelayan & Pangkalan Data" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pelayar web (browser) pada telefon pintar atau komputer riba pengguna",
            bucket: "klien",
          },
          {
            id: "c2",
            text: "Menterjemah kandungan HTML serta melaksanakan skrip JavaScript yang dimuat turun",
            bucket: "klien",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c3",
            text: "Aplikasi pelayan web yang memproses permintaan URL dan menghantar halaman spesifik",
            bucket: "pelayan",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c4",
            text: "Pangkalan data berpusat yang menyimpan rekod pengguna secara kekal",
            bucket: "pelayan",
          },
        ],
        explanation:
          "Pelanggan (klien) menggunakan pelayar web untuk meminta halaman dan melaksanakan skrip klien, manakala pelayan web serta pangkalan data memproses permintaan di sebelah pelayan.",
      },
      {
        id: "f5-3.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pasangan tag HTML manakah yang wajib digunakan untuk menulis kod JavaScript di dalam dokumen HTML?",
        options: [
          { id: "a", text: "<script> dan </script>" },
          { id: "b", text: "<style> dan </style>", misconception: "mc-f5-3a-html-css-vs-js" },
          { id: "c", text: "<javascript> dan </javascript>", misconception: "mc-f5-3a-html-css-vs-js" },
          { id: "d", text: "<code src=\"js\"> dan </code>" },
        ],
        answer: "a",
        explanation:
          "Kod JavaScript di dalam dokumen HTML sentiasa diletakkan di antara start tag `<script>` dengan close tag `</script>`.",
      },
      {
        id: "f5-3.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pelaksanaan tugas oleh bahasa penskripan klien pada laman web adalah lebih pantas berbanding penskripan pelayan?",
        options: [
          {
            id: "a",
            text: "Kerana kod diproses terus oleh pelayar pada komputer klien tanpa menunggu pelayan",
          },
          {
            id: "b",
            text: "Kerana pelayan web mempunyai sambungan terus ke pangkalan data tempatan di komputer pengguna",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c",
            text: "Kerana kod JavaScript dikompilkan oleh CSS sebelum dihantar ke pelayan",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "d",
            text: "Kerana laman web tidak lagi memerlukan sebarang tag HTML untuk dipaparkan",
          },
        ],
        answer: "a",
        explanation:
          "Penskripan klien dilaksanakan terus oleh pelayar web selepas laman dimuat turun ke komputer klien, sekali gus memberikan respons segera tanpa menunggu pemprosesan pelayan.",
      },
      {
        id: "f5-3.1.1-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang pembangun web menyimpan subatur cara `f1()` di dalam fail luaran `myScript.js`. Apakah baris HTML yang betul untuk menghubungkan fail tersebut menggunakan kaedah *implicit embedding*?",
        options: [
          { id: "a", text: "<script src=\"myScript.js\"></script>" },
          { id: "b", text: "<script href=\"myScript.js\"></script>", misconception: "mc-f5-3a-explicit-vs-implicit" },
          { id: "c", text: "<link src=\"myScript.js\">", misconception: "mc-f5-3a-html-css-vs-js" },
          { id: "d", text: "<style src=\"myScript.js\"></style>", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        answer: "a",
        explanation:
          "Bagi kaedah implicit embedding, fail luaran berekstensi `.js` dirujuk menggunakan atribut `src` pada tag `<script>`, iaitu `<script src=\"myScript.js\"></script>`.",
      },
      {
        id: "f5-3.1.1-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam elemen HTML `<a href=\"www.google.com\">Ini adalah contoh pautan</a>`, bahagian `href` dan `\"www.google.com\"` masing-masing dikenali sebagai...",
        options: [
          { id: "a", text: "Atribut nama dan atribut nilai" },
          { id: "b", text: "Start tag dan close tag" },
          { id: "c", text: "Pemboleh ubah dan pemalar JavaScript", misconception: "mc-f5-3a-html-css-vs-js" },
          { id: "d", text: "Atribut nilai dan atribut nama" },
        ],
        answer: "a",
        explanation:
          "Atribut pada start tag HTML terdiri daripada dua bahagian, iaitu atribut nama (`href`) dan atribut nilai (`\"www.google.com\"`).",
      },
      {
        id: "f5-3.1.1-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara tugasan berikut, yang manakah **TIDAK** mampu dilaksanakan oleh bahasa penskripan klien semata-mata?",
        options: [
          {
            id: "a",
            text: "Mengemas kini rekod pesanan pelanggan di dalam pangkalan data pada pelayan web",
          },
          {
            id: "b",
            text: "Mengira perubahan jumlah harga barangan dalam shopping cart apabila kuantiti diubah",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c",
            text: "Memeriksa sama ada alamat e-mel yang ditaip pengguna dalam borang mengandungi aksara '@'",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "d",
            text: "Menukar warna latar belakang halaman apabila pengguna menekan butang tema",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
        ],
        answer: "a",
        explanation:
          "Tugasan yang melibatkan pangkalan data atau sistem fail pada sebelah pelayan web tidak boleh dilaksanakan oleh penskripan klien demi keselamatan dan seni bina pelanggan/pelayan.",
      },
    ],
  },

  // =========================================================================
  // 2. f5-3.1.2 — Menterjemah Atur Cara Bahasa Penskripan Klien kepada Carta Alir
  // game: "parsons", draw: 8, 5 order + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.1.2",
    code: "3.1.2",
    title: "Translating Client-Side Scripts to Flowcharts (Atur Cara dan Carta Alir)",
    titleMs: "Menterjemah Atur Cara Bahasa Penskripan Klien kepada Carta Alir",
    game: "parsons",
    objective:
      "Menyusun aliran langkah carta alir daripada atur cara JavaScript bagi isihan buih, isihan pilih, carian perduaan, nilai maksimum/minimum/purata, pembilang dan struktur giliran (queue).",
    draw: 8,
    items: [
      {
        id: "f5-3.1.2-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah carta alir bagi algoritma **isihan buih (*bubble sort*) secara menaik** untuk senarai `no = [5, 1, 4, 3, 2]`.",
        steps: [
          { id: "s1", text: "Mula & tetapkan no = [5, 1, 4, 3, 2], bilNombor = no.length, sementara = no[0]" },
          { id: "s2", text: "Tetapkan gelung luar i = 0 dan uji syarat i < bilNombor - 1?" },
          { id: "s3", text: "Jika BENAR, tetapkan gelung dalam j = 0 dan uji syarat j < bilNombor - i - 1?" },
          { id: "s4", text: "Bandingkan unsur bersebelahan: adakah no[j] > no[j + 1]?" },
          { id: "s5", text: "Jika BENAR, tukar kedudukan: sementara = no[j], no[j] = no[j + 1], no[j + 1] = sementara" },
          { id: "s6", text: "Kemas kini j = j + 1 (dan i = i + 1 selepas gelung dalam tamat), kemudian papar no & Tamat" },
        ],
        misconception: "mc-f5-3a-swap-overwrite",
        explanation:
          "Carta alir isihan buih memulakan gelung luar `i`, diikuti gelung dalam `j` yang membandingkan pasangan bersebelahan `no[j] > no[j+1]` dan menukar kedudukan menggunakan `sementara`.",
      },
      {
        id: "f5-3.1.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah carta alir bagi algoritma **isihan pilih (*selection sort*) secara menaik** untuk senarai `tinggi = [6, 7, 7, 6, 5, 6]`.",
        steps: [
          { id: "s1", text: "Mula & tetapkan tinggi = [6, 7, 7, 6, 5, 6] serta bilKetinggian = tinggi.length" },
          { id: "s2", text: "Mulakan gelung luar i = 0; selagi i < bilKetinggian - 1, tetapkan indeks terkecil awal min = i" },
          { id: "s3", text: "Mulakan gelung dalam j = i + 1; selagi j < bilKetinggian, uji syarat tinggi[j] < tinggi[min]?" },
          { id: "s4", text: "Jika syarat perbandingan BENAR, kemas kini indeks nilai terkecil min = j" },
          { id: "s5", text: "Selepas gelung dalam tamat, uji min != i? Jika BENAR, tukar tinggi[i] dengan tinggi[min] guna sementara" },
          { id: "s6", text: "Tambah i = i + 1 sehingga gelung luar tamat, kemudian paparkan senarai tinggi & Tamat" },
        ],
        misconception: "mc-f5-3a-sort-direction",
        explanation:
          "Dalam isihan pilih, indeks terkecil `min = i` ditetapkan dahulu, gelung dalam mencari unsur terkecil dalam baki senarai (`min = j`), dan pertukaran kedudukan hanya dibuat sekali setiap pusingan luar jika `min != i`.",
      },
      {
        id: "f5-3.1.2-q03",
        kind: "order",
        skill: "analyse",
        prompt:
          "Susun aliran carta alir bagi **carian perduaan (*binary search*)** mencari `noCarian = 2` dalam senarai terisih `no = [1, 2, 3, 4, 5]`.",
        steps: [
          { id: "s1", text: "Mula & tetapkan no = [1, 2, 3, 4, 5], noCarian = 2, indeksAwal = 0, indeksAkhir = no.length - 1" },
          { id: "s2", text: "Kira indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2)" },
          { id: "s3", text: "Uji syarat ulangan: no[indeksTengah] != noCarian && indeksAwal < indeksAkhir?" },
          { id: "s4", text: "Jika no[indeksTengah] > noCarian, ubah indeksAkhir = indeksTengah - 1; jika lebih kecil, ubah indeksAwal = indeksTengah + 1" },
          { id: "s5", text: "Kira semula indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2) dan ulang semakan gelung" },
          { id: "s6", text: "Apabila gelung tamat, uji no[indeksTengah] == noCarian? Jika BENAR, paparkan \"Jumpa\" & Tamat" },
        ],
        misconception: "mc-f5-3a-binary-unsorted",
        explanation:
          "Carian perduaan mencari indeks tengah terlebih dahulu, mengecilkan separuh julat carian (`indeksAkhir` atau `indeksAwal`), dan mengira semula `indeksTengah` pada penghujung setiap ulangan `while`.",
      },
      {
        id: "f5-3.1.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah carta alir untuk mengira **nilai purata (*mean*)** menggunakan gelung `do...while` seperti Contoh 13 buku teks.",
        steps: [
          { id: "s1", text: "Mula & beri nilai awal pembilang = 0, ulang = false, jumlah = 0, purata = 0" },
          { id: "s2", text: "Paparkan kotak prompt \"Masukkan satu nombor:\" dan simpan integer ke dalam no" },
          { id: "s3", text: "Kemas kini pembilang = pembilang + 1 dan jumlah = jumlah + no" },
          { id: "s4", text: "Paparkan kotak confirm \"Ulang sekali lagi?\" dan simpan jawapan Boolean ke dalam ulang" },
          { id: "s5", text: "Uji syarat ulang == true? Jika BENAR, kembali meminta input nombor seterusnya" },
          { id: "s6", text: "Jika PALSU, kira purata = jumlah / pembilang, paparkan purata & Tamat" },
        ],
        altOrders: [["s1", "s2", "s4", "s3", "s5", "s6"]],
        misconception: "mc-f5-3a-while-vs-dowhile",
        explanation:
          "Bagi pengiraan mean secara interaktif dengan `do...while`, pemboleh ubah `pembilang` dan `jumlah` diinisialisasi kepada `0`, dikemas kini bagi setiap input, dan `purata = jumlah / pembilang` dikira selepas pengguna memilih Cancel (`ulang == false`). Kemas kini `pembilang` dan `jumlah` boleh dibuat sebelum atau selepas kotak confirm kerana kedua-duanya berlaku sebelum syarat `ulang` diuji.",
      },
      {
        id: "f5-3.1.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah carta alir bagi operasi **giliran (*queue*)** menggunakan subatur cara `push()` dan `shift()` seperti Contoh 15.",
        steps: [
          { id: "s1", text: "Mula & isytiharkan giliran kosong queueNo = []" },
          { id: "s2", text: "Tetapkan noBaru = 5 dan masukkan ke belakang queue dengan queueNo.push(noBaru)" },
          { id: "s3", text: "Masukkan nilai seterusnya noBaru = -1 dan noBaru = 12 menggunakan queueNo.push(noBaru)" },
          { id: "s4", text: "Paparkan senarai terkini dalam queueNo iaitu 5, -1, 12" },
          { id: "s5", text: "Keluarkan nilai terawal dari hadapan queue dengan noKeluar = queueNo.shift()" },
          { id: "s6", text: "Paparkan nilai noKeluar (5) serta baki senarai queueNo (-1, 12) & Tamat" },
        ],
        misconception: "mc-f5-3a-queue-lifo",
        explanation:
          "Dalam struktur giliran FIFO menggunakan `push()` dan `shift()`, data dimasukkan dari belakang satu per satu dan nilai terawal (`5`) dikeluarkan dari bahagian hadapan menggunakan `shift()`.",
      },
      {
        id: "f5-3.1.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah syarat utama yang **wajib** dipenuhi oleh sesuatu senarai data sebelum algoritma carian perduaan (*binary search*) boleh dilaksanakan ke atasnya?",
        options: [
          { id: "a", text: "Unsur-unsur di dalam senarai mestilah telah diisih terlebih dahulu" },
          { id: "b", text: "Bilangan unsur dalam senarai mestilah nombor ganjil sahaja", misconception: "mc-f5-3a-binary-unsorted" },
          { id: "c", text: "Semua unsur mestilah terdiri daripada nombor bulat positif sahaja" },
          { id: "d", text: "Nilai awalan indeksAkhir mestilah ditetapkan kepada 999", misconception: "mc-f5-3a-max-min-init" },
        ],
        answer: "a",
        explanation:
          "Carian perduaan membandingkan nilai sasaran dengan unsur tengah untuk membuang separuh senarai; kaedah ini hanya sah jika data telah diisih secara menaik atau menurun.",
      },
      {
        id: "f5-3.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam carta alir isihan buih bagi `kodBuku = [110, 102, 105, 101, 100]`, syarat perbandingan manakah yang digunakan untuk menyusun senarai dalam **turutan menurun**?",
        options: [
          { id: "a", text: "kodBuku[j] < kodBuku[j + 1]?" },
          { id: "b", text: "kodBuku[j] > kodBuku[j + 1]?", misconception: "mc-f5-3a-sort-direction" },
          { id: "c", text: "kodBuku[j] == kodBuku[j + 1]?", misconception: "mc-f5-3a-assign-vs-equal" },
          { id: "d", text: "kodBuku[i] != kodBuku[min]?" },
        ],
        answer: "a",
        explanation:
          "Bagi turutan menurun (besar ke kecil), kedudukan ditukar apabila unsur di sebelah kiri lebih kecil daripada unsur di sebelah kanannya (`kodBuku[j] < kodBuku[j + 1]`).",
      },
      {
        id: "f5-3.1.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Struktur data giliran (*queue*) beroperasi mengikut prinsip **FIFO**. Apakah maksud FIFO dan pasangan fungsi JavaScript yang betul untuk melaksanakannya?",
        options: [
          {
            id: "a",
            text: "First-In, First-Out; menggunakan pasangan push() & shift() atau unshift() & pop()",
          },
          {
            id: "b",
            text: "First-In, First-Out; menggunakan pasangan push() & pop() pada hujung yang sama",
            misconception: "mc-f5-3a-queue-lifo",
          },
          {
            id: "c",
            text: "First-In, Final-Out; menggunakan pasangan unshift() & shift() pada hadapan sahaja",
            misconception: "mc-f5-3a-queue-lifo",
          },
          {
            id: "d",
            text: "Fast-In, Fast-Out; menggunakan pasangan Math.floor() & length",
          },
        ],
        answer: "a",
        explanation:
          "FIFO bermaksud nilai terawal dimasukkan akan dikeluarkan dahulu (seperti angka giliran bank). Ia dilaksanakan sama ada masuk belakang keluar depan (`push` + `shift`) atau masuk depan keluar belakang (`unshift` + `pop`).",
      },
      {
        id: "f5-3.1.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam carta alir mendapatkan berat beg paling ringan bagi `berat = [3, 3, 2, 5, 4, 5]` (Contoh 12), mengapakah `beratPalingRingan` diberi nilai awal `999` dan bukannya `0`?",
        options: [
          {
            id: "a",
            text: "Kerana tiada berat positif yang kurang daripada 0, jadi nilai minimum akan kekal 0",
          },
          {
            id: "b",
            text: "Kerana JavaScript mewajibkan semua pemboleh ubah tatasusunan dimulakan dengan 999",
            misconception: "mc-f5-3a-max-min-init",
          },
          {
            id: "c",
            text: "Kerana 999 menetapkan bilangan maksimum ulangan yang dibenarkan bagi gelung for dalam carta alir",
          },
          {
            id: "d",
            text: "Supaya perbandingan berat[i] > beratPalingRingan sentiasa bernilai benar",
            misconception: "mc-f5-3a-sort-direction",
          },
        ],
        answer: "a",
        explanation:
          "Untuk mencari nilai minimum dengan syarat `berat[i] < beratPalingRingan`, nilai awal mestilah nombor yang tinggi (seperti `999`) supaya unsur pertama (`3`) terus menggantikan nilai awal tersebut. Jika nilai awal ialah `0`, tiada berat positif yang kurang daripada `0`, jadi jawapan kekal `0` secara salah. Nilai `999` bukan had gelung dan bukan syarat JavaScript.",
      },
      {
        id: "f5-3.1.2-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah kekangan utama pelaksanaan operasi *queue* menggunakan fungsi tatasusunan seperti `shift()` dalam JavaScript mengikut buku teks?",
        options: [
          {
            id: "a",
            text: "Kurang cekap bagi queue yang besar kerana semua baki unsur perlu dianjak setiap kali shift() dipanggil",
          },
          {
            id: "b",
            text: "Fungsi shift() hanya boleh membuang unsur berjenis Boolean dan tidak menyokong unsur berjenis String atau nombor",
          },
          {
            id: "c",
            text: "Fungsi shift() memerlukan sambungan pangkalan data pelayan setiap kali dipanggil",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "d",
            text: "Tatasusunan perlu diisih dengan bubble sort terlebih dahulu sebelum shift() dapat membuang unsur hadapan",
            misconception: "mc-f5-3a-binary-unsorted",
          },
        ],
        answer: "a",
        explanation:
          "Kerana queue dilaksanakan di atas tatasusunan (array), membuang unsur di hadapan dengan `shift()` memaksa semua unsur lain menganjak indeks masing-masing, yang kurang cekap bagi giliran bersaiz besar. `shift()` boleh membuang unsur apa-apa jenis data, berjalan di pelayar tanpa pangkalan data, dan tidak memerlukan tatasusunan diisih.",
      },
    ],
  },

  // =========================================================================
  // 3. f5-3.1.3 — Pemalar, Pemboleh Ubah dan Jenis Data dalam Algoritma JavaScript
  // game: "trace-predict", draw: 10, 7 input + 5 mcq = 12 items
  // =========================================================================
  {
    id: "f5-3.1.3",
    code: "3.1.3",
    title: "Constants, Variables and Data Types in JS Algorithms (Pemalar, Pemboleh Ubah & Jenis Data)",
    titleMs: "Pemalar, Pemboleh Ubah dan Jenis Data dalam Algoritma JavaScript",
    game: "trace-predict",
    objective:
      "Menjejak nilai pemalar, pemboleh ubah serta pelbagai jenis data (Nombor, String, Boolean) dalam pelaksanaan algoritma isihan, carian, max/min/mean, count dan queue.",
    draw: 10,
    items: [
      {
        id: "f5-3.1.3-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt: "Jejak atur cara mencari nilai maksimum berikut. Apakah nilai akhir yang dipaparkan?",
        code: `var jarak = [10, 8, 8, 12, 5];
var jarakTerpanjang = -1;
for (var i = 0; i < jarak.length; i++) {
  if (jarak[i] > jarakTerpanjang) {
    jarakTerpanjang = jarak[i];
  }
}
document.write(jarakTerpanjang);`,
        accept: ["12"],
        traps: [
          { answer: "5", misconception: "mc-f5-3a-sort-direction" },
          { answer: "-1", misconception: "mc-f5-3a-max-min-init" },
        ],
        explanation:
          "`jarakTerpanjang` bermula pada `-1`, bertukar kepada `10` pada `i = 0`, kekal `10` bagi `8` dan `8`, dikemas kini kepada `12` pada `i = 3`, dan kekal `12` selepas membandingkan `5`.",
      },
      {
        id: "f5-3.1.3-q02",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt: "Jejak atur cara mencari nilai minimum berikut. Apakah output yang dicetak oleh `document.write(noMinimum)`?",
        code: `var no = [5, -1, 4, 12, 8];
var noMinimum = 999;
for (var i = 0; i < no.length; i++) {
  if (no[i] < noMinimum) {
    noMinimum = no[i];
  }
}
document.write(noMinimum);`,
        accept: ["-1"],
        traps: [
          { answer: "5", misconception: "mc-f5-3a-max-min-init" },
          { answer: "12", misconception: "mc-f5-3a-sort-direction" },
          { answer: "999", misconception: "mc-f5-3a-max-min-init" },
        ],
        explanation:
          "`noMinimum` berubah daripada `999` kepada `5` (`i = 0`), kemudian kepada `-1` (`i = 1`). Tiada unsur seterusnya yang lebih kecil daripada `-1`, maka `-1` dipaparkan.",
      },
      {
        id: "f5-3.1.3-q03",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Jejak pengumpukan nilai berjenis `String` dalam struktur giliran (*queue*) berikut. Apakah nama pesakit yang disimpan dalam `namaKeluar`?",
        code: `var queueNama = [], namaKeluar;
queueNama.unshift("Siti Maimunah");
queueNama.unshift("Ramasamy");
queueNama.unshift("Ah Chong");
namaKeluar = queueNama.pop();`,
        accept: ["Siti Maimunah", "\"Siti Maimunah\"", "'Siti Maimunah'"],
        traps: [
          { answer: "Ah Chong", misconception: "mc-f5-3a-queue-lifo" },
          { answer: "Ramasamy", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Setiap panggilan `unshift()` memasukkan nama dari hadapan, menjadikan susunan tatasusunan `[\"Ah Chong\", \"Ramasamy\", \"Siti Maimunah\"]`. Fungsi `pop()` mengeluarkan unsur paling belakang (terawal masuk), iaitu `\"Siti Maimunah\"`.",
      },
      {
        id: "f5-3.1.3-q04",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak carian perduaan (*binary search*) berikut. Apakah nilai **pertama** `indeksTengah` yang dikira pada baris ke-4?",
        code: `var no = [11, 23, 38, 48, 150, 210, 300];
var noCarian = 48;
var indeksAwal = 0, indeksAkhir = no.length - 1;
var indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2);`,
        accept: ["3"],
        traps: [
          { answer: "3.5", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "4", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "48", misconception: "mc-f5-3a-index-vs-value" },
        ],
        explanation:
          "Tatasusunan `no` mempunyai 7 unsur (`no.length = 7`), maka `indeksAkhir = 7 - 1 = 6`. Nilai `Math.floor((6 + 0) / 2)` ialah `Math.floor(3)` iaitu `3` (merujuk nilai `48`).",
      },
      {
        id: "f5-3.1.3-q05",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Senarai berjenis `String` berikut diisih secara menaik mengikut abjad menggunakan isihan pilih (*selection sort*). Apakah nilai `namaPesakit[0]` selepas keseluruhan gelung selesai?",
        code: `var namaPesakit = ["Siti Aminah", "Ramasamy", "Ah Chong"];
var bil = namaPesakit.length, i, j, min, sementara;
for (i = 0; i < bil - 1; i++) {
  min = i;
  for (j = i + 1; j < bil; j++) {
    if (namaPesakit[j] < namaPesakit[min]) {
      min = j;
    }
  }
  if (min != i) {
    sementara = namaPesakit[i];
    namaPesakit[i] = namaPesakit[min];
    namaPesakit[min] = sementara;
  }
}`,
        accept: ["Ah Chong", "\"Ah Chong\"", "'Ah Chong'"],
        traps: [
          { answer: "Siti Aminah", misconception: "mc-f5-3a-sort-direction" },
          { answer: "Ramasamy", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Perbandingan rentetan `<` dalam JavaScript menyusun mengikut urutan abjad (ASCII): `\"Ah Chong\"` mendahului `\"Ramasamy\"` dan `\"Siti Aminah\"`, maka `namaPesakit[0]` menjadi `\"Ah Chong\"`.",
      },
      {
        id: "f5-3.1.3-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak atur cara mengira nilai purata (*mean*) dengan pemalar `BIL_NEGERI` berikut. Apakah output yang dipaparkan?",
        code: `const BIL_NEGERI = 4;
var kes = [100, 200, 150, 350];
var jumlah = 0;
for (var i = 0; i < BIL_NEGERI; i++) {
  jumlah = jumlah + kes[i];
}
var purata = jumlah / BIL_NEGERI;
document.write(purata);`,
        accept: ["200"],
        traps: [
          { answer: "800", misconception: "mc-f5-3a-mean-no-divide" },
        ],
        explanation:
          "Jumlah kes ialah `100 + 200 + 150 + 350 = 800`. Dibahagikan dengan pemalar `BIL_NEGERI` (`4`), nilai `purata` ialah `800 / 4 = 200`.",
      },
      {
        id: "f5-3.1.3-q07",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Jejak operasi giliran (*queue*) bagi nombor perpuluhan berikut. Selepas `shift()` dipanggil sekali, apakah nilai pada indeks pertama `queueNo[0]`?",
        code: `var queueNo = [];
queueNo.push(5.5);
queueNo.push(-1.3);
queueNo.push(12.95);
var noKeluar = queueNo.shift();
document.write(queueNo[0]);`,
        accept: ["-1.3"],
        traps: [
          { answer: "5.5", misconception: "mc-f5-3a-queue-lifo" },
          { answer: "12.95", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Sebelum `shift()`, giliran ialah `[5.5, -1.3, 12.95]`. Panggilan `shift()` mengeluarkan `5.5` dari hadapan, menyebabkan `-1.3` menganjak ke indeks `0` (`queueNo[0] = -1.3`).",
      },
      {
        id: "f5-3.1.3-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Kata kunci JavaScript manakah yang digunakan untuk mengisytiharkan **pemalar** seperti nilai pi (`3.142`) yang tidak boleh berubah sepanjang pelaksanaan atur cara?",
        options: [
          { id: "a", text: "const" },
          { id: "b", text: "var", misconception: "mc-f5-3a-const-reassign" },
          { id: "c", text: "static", misconception: "mc-f5-3a-const-reassign" },
          { id: "d", text: "fixed" },
        ],
        answer: "a",
        explanation:
          "Mengikut buku teks KSSM Bab 3.1.3, kata kunci `const` digunakan dalam JavaScript bagi merujuk pemalar yang nilainya ditetapkan dan tidak boleh diubah.",
      },
      {
        id: "f5-3.1.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam atur cara pengiraan purata (Contoh 13), pernyataan `no = parseInt(prompt(\"Masukkan satu nombor:\"));` digunakan. Apakah tujuan fungsi `parseInt()` di situ?",
        options: [
          {
            id: "a",
            text: "Menukar rentetan daripada kotak prompt kepada integer supaya jumlah + no menambah nombor",
          },
          {
            id: "b",
            text: "Membuka tetingkap pengesahan OK dan Cancel untuk menentukan sama ada gelung do...while diulang",
            misconception: "mc-f5-3c-popup-boxes",
          },
          {
            id: "c",
            text: "Menjadikan pemboleh ubah no sebagai pemalar supaya nilainya tidak boleh diubah dalam gelung",
            misconception: "mc-f5-3a-const-reassign",
          },
          {
            id: "d",
            text: "Mengisih nombor yang dimasukkan secara menaik sebelum disimpan dalam no",
          },
        ],
        answer: "a",
        explanation:
          "Kotak `prompt()` sentiasa memulangkan data berjenis `String`. Tanpa `parseInt()`, ungkapan `jumlah + no` akan menyambung teks dan bukannya menjumlahkan nilai integer. Kotak OK dan Cancel ialah tugas `confirm()`, pemalar diisytiharkan dengan `const`, dan `parseInt()` tidak mengisih apa-apa.",
      },
      {
        id: "f5-3.1.3-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan Jadual 3.1.2 (Jenis data asas dalam JavaScript), padanan nilai dan jenis data manakah yang **BETUL**?",
        options: [
          { id: "a", text: "100.50 → Nombor, \"BMW 318i\" → Rentetan (String), false → Boolean" },
          { id: "b", text: "\"100.50\" → Nombor, BMW 318i → Rentetan (String), \"false\" → Boolean", misconception: "mc-f5-3a-string-concat" },
          { id: "c", text: "5 → Integer, 100.50 → Rentetan (String), true → Nombor" },
          { id: "d", text: "true → Rentetan (String), -1.3 → Boolean, \"Ali\" → Nombor" },
        ],
        answer: "a",
        explanation:
          "Dalam JavaScript, integer dan perpuluhan kedua-duanya tergolong dalam jenis data `Nombor`, teks di dalam tanda petikan ialah `Rentetan (String)`, dan `true`/`false` tanpa tanda petikan ialah `Boolean`.",
      },
      {
        id: "f5-3.1.3-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Perhatikan keratan pertukaran kedudukan (*swap*) yang **tersilap** di bawah bagi `no = [5, 1]`. Apakah kandungan tatasusunan `no` selepas kedua-dua baris dilaksanakan?",
        code: `var no = [5, 1];
no[0] = no[1];
no[1] = no[0];`,
        options: [
          { id: "a", text: "[1, 1]" },
          { id: "b", text: "[1, 5]", misconception: "mc-f5-3a-swap-overwrite" },
          { id: "c", text: "[5, 5]", misconception: "mc-f5-3a-swap-overwrite" },
          { id: "d", text: "[5, 1]" },
        ],
        answer: "a",
        explanation:
          "Baris pertama `no[0] = no[1]` menulis ganti nilai asal `5` dengan `1` (menjadikan `[1, 1]`). Tanpa pemboleh ubah `sementara`, nilai `5` telah hilang maka baris kedua menetapkan `no[1] = 1`.",
      },
      {
        id: "f5-3.1.3-q12",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Dalam atur cara mendapatkan nilai *count* (Contoh 14), pengguna memasukkan tiga nama berturut-turut dan menekan **OK** dua kali pada kotak `confirm(\"Ulang sekali lagi?\")`, kemudian menekan **Cancel** selepas nama ketiga. Apakah nilai akhir `pembilang`?",
        code: `var nama, pembilang = 0, ulang = false;
do {
  nama = prompt("Masukkan nama anda:");
  pembilang = pembilang + 1;
  ulang = confirm("Ulang sekali lagi?");
} while (ulang == true);`,
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "2", misconception: "mc-f5-3a-while-vs-dowhile" },
          { id: "c", text: "4", misconception: "mc-f5-3a-while-vs-dowhile" },
          { id: "d", text: "0" },
        ],
        answer: "a",
        explanation:
          "Setiap kali seorang peserta memasukkan nama, `pembilang = pembilang + 1` dilaksanakan: pusingan 1 (`1`, klik OK), pusingan 2 (`2`, klik OK), pusingan 3 (`3`, klik Cancel → `ulang` ialah `false` dan gelung tamat).",
      },
    ],
  },

  // =========================================================================
  // 4. f5-3.1.4 — Struktur Kawalan (Jujukan, Pilihan, Ulangan) dalam JavaScript
  // game: "trace-predict", draw: 10, 7 input + 5 mcq = 12 items
  // =========================================================================
  {
    id: "f5-3.1.4",
    code: "3.1.4",
    title: "Control Structures in JavaScript (Struktur Kawalan Jujukan, Pilihan dan Ulangan)",
    titleMs: "Struktur Kawalan (Jujukan, Pilihan, Ulangan) dalam JavaScript",
    game: "trace-predict",
    objective:
      "Menjejak aliran pelaksanaan struktur kawalan jujukan, pilihan (if, if-else, switch-case, operator logikal) serta ulangan (for, while, do-while, break, continue).",
    draw: 10,
    items: [
      {
        id: "f5-3.1.4-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak struktur kawalan jujukan berikut. Apakah nilai `bayaranAkhir` yang dipaparkan?",
        code: `var hargaAsal = 80;
var diskaun = (25 / 100) * hargaAsal;
var bayaranAkhir = hargaAsal - diskaun;
document.write(bayaranAkhir);`,
        accept: ["60"],
        traps: [
          { answer: "20", misconception: "mc-f5-3a-discount-calc" },
          { answer: "55", misconception: "mc-f5-3a-discount-calc" },
        ],
        explanation:
          "Secara jujukan baris demi baris: `diskaun = 0.25 * 80 = 20`, diikuti `bayaranAkhir = 80 - 20 = 60`. Nilai `20` ialah diskaun sahaja, manakala `55` terhasil jika `25` ditolak terus daripada `80` dan bukannya 25% daripadanya.",
      },
      {
        id: "f5-3.1.4-q02",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Berdasarkan struktur kawalan pilihan dengan operator logikal `&&` (Contoh 26), apakah rentetan `gred` yang dipaparkan?",
        code: `var markah = 67, gred;
if (markah >= 50 && markah <= 59) {
  gred = "Gred C";
} else if (markah >= 60 && markah <= 64) {
  gred = "Gred C+";
} else if (markah >= 65 && markah <= 69) {
  gred = "Gred B";
} else if (markah >= 70 && markah <= 74) {
  gred = "Gred B+";
}
document.write(gred);`,
        accept: ["Gred B"],
        traps: [
          { answer: "Gred C+", misconception: "mc-f5-3a-assign-vs-equal" },
          { answer: "Gred B+", misconception: "mc-f5-3a-assign-vs-equal" },
        ],
        explanation:
          "Bagi `markah = 67`, kedua-dua syarat `67 >= 65` dan `67 <= 69` bernilai `true`, maka operator `&&` menghasilkan `true` pada cabang `\"Gred B\"`.",
      },
      {
        id: "f5-3.1.4-q03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak gelung `for` yang mengandungi kata kunci `break` (seperti Contoh 29). Berapa kalikah perkataan `Salam` dicetak?",
        code: `var pembilang;
for (pembilang = 1; pembilang <= 5; pembilang++) {
  document.write("Salam ");
  if (pembilang == 2) {
    break;
  }
}`,
        accept: ["2"],
        traps: [
          { answer: "1", misconception: "mc-f5-3a-break-vs-continue" },
          { answer: "5", misconception: "mc-f5-3a-break-vs-continue" },
          { answer: "4", misconception: "mc-f5-3a-break-vs-continue" },
        ],
        explanation:
          "Pada `pembilang = 1`, `Salam ` dicetak (kali ke-1). Pada `pembilang = 2`, `Salam ` dicetak terlebih dahulu (kali ke-2) sebelum `if (pembilang == 2) break;` menamatkan keseluruhan gelung.",
      },
      {
        id: "f5-3.1.4-q04",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak gelung `for` yang mengandungi kata kunci `continue` di bawah. Apakah nilai akhir `jumlah` yang dipaparkan?",
        code: `var i, jumlah = 0;
for (i = 1; i <= 4; i++) {
  if (i == 3) {
    continue;
  }
  jumlah = jumlah + i;
}
document.write(jumlah);`,
        accept: ["7"],
        traps: [
          { answer: "3", misconception: "mc-f5-3a-break-vs-continue" },
          { answer: "10", misconception: "mc-f5-3a-break-vs-continue" },
        ],
        explanation:
          "Apabila `i == 3`, `continue` melangkau baris `jumlah = jumlah + i` untuk pusingan itu sahaja dan meneruskan `i = 4`. Maka `jumlah = 1 + 2 + 4 = 7`. Nota: buku teks (hlm. 190) menulis bahawa `continue` menghabiskan blok kod, tetapi JavaScript sebenarnya melangkau baris selepas `continue`.",
      },
      {
        id: "f5-3.1.4-q05",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Perhatikan nilai awal `ulang = 4` dalam gelung `do...while` (Contoh 31). Berapa kalikah mesej `Salam Sejahtera!` dipaparkan?",
        code: `var ulang = 4;
do {
  document.write("Salam Sejahtera!<br>");
  ulang++;
} while (ulang <= 3);`,
        accept: ["1"],
        traps: [
          { answer: "0", misconception: "mc-f5-3a-while-vs-dowhile" },
          { answer: "3", misconception: "mc-f5-3a-while-vs-dowhile" },
        ],
        explanation:
          "Struktur `do...while` melaksanakan badan gelung sekurang-kurangnya sekali sebelum menyemak syarat `ulang <= 3`. Selepas cetakan pertama, `ulang` menjadi `5`, syarat bernilai `false`, lalu gelung berhenti.",
      },
      {
        id: "f5-3.1.4-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Sebaliknya, perhatikan nilai awal `ulang = 4` dalam gelung `while` (Contoh 32). Berapa kalikah mesej `Salam Sejahtera!` dipaparkan?",
        code: `var ulang = 4;
while (ulang <= 3) {
  document.write("Salam Sejahtera!<br>");
  ulang++;
}`,
        accept: ["0"],
        traps: [
          { answer: "1", misconception: "mc-f5-3a-while-vs-dowhile" },
          { answer: "4", misconception: "mc-f5-3a-while-vs-dowhile" },
        ],
        explanation:
          "Dalam gelung `while`, syarat `ulang <= 3` (`4 <= 3`) disemak terlebih dahulu dan terus bernilai `false`, maka blok pernyataan di dalamnya tidak dilaksanakan langsung (`0` kali).",
      },
      {
        id: "f5-3.1.4-q07",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak gelung yang menggunakan operator modulus `%` untuk menentukan nombor genap (Aktiviti 9). Apakah nilai akhir `bilGenap`?",
        code: `var bilGenap = 0;
for (var n = 1; n <= 9; n++) {
  if (n % 2 == 0) {
    bilGenap++;
  }
}
document.write(bilGenap);`,
        accept: ["4"],
        traps: [
          { answer: "5", misconception: "mc-f5-3a-modulus-even-odd" },
          { answer: "9", misconception: "mc-f5-3a-modulus-even-odd" },
        ],
        explanation:
          "Antara `1` hingga `9`, nombor yang memberikan baki `0` apabila dibahagi `2` (`n % 2 == 0`) ialah `2, 4, 6, 8`, iaitu sebanyak `4` nombor genap. Jawapan `5` mengira nombor ganjil (`1, 3, 5, 7, 9`), manakala `9` mengira setiap ulangan gelung tanpa menguji syarat.",
      },
      {
        id: "f5-3.1.4-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Berdasarkan Contoh 27 (operator logikal OR `||`), apakah output yang terhasil bagi keratan kod di bawah?",
        code: `var umur = 19, statusDaftar = true;
if (umur >= 21 || statusDaftar == true) {
  document.write("Anda layak mengundi.");
} else {
  document.write("Anda tidak layak mengundi.");
}`,
        options: [
          { id: "a", text: "Anda layak mengundi." },
          { id: "b", text: "Anda tidak layak mengundi.", misconception: "mc-f5-3a-assign-vs-equal" },
          { id: "c", text: "Tiada sebarang output dipaparkan" },
          { id: "d", text: "Ralat sintaks kerana umur kurang daripada 21" },
        ],
        answer: "a",
        explanation:
          "Operator logikal OR (`||`) hanya memerlukan **salah satu** syarat bernilai `true`. Walaupun `umur >= 21` adalah `false`, `statusDaftar == true` adalah `true`, maka syarat `if` dipenuhi.",
      },
      {
        id: "f5-3.1.4-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti struktur kawalan pilihan `switch-case` berikut. Apakah teks yang akan dipaparkan?",
        code: `var kodMenu = 2, hidangan;
switch (kodMenu) {
  case 1:
    hidangan = "Menu Daging";
    break;
  case 2:
    hidangan = "Menu Ayam";
    break;
  default:
    hidangan = "Menu Sayur";
}
document.write(hidangan);`,
        options: [
          { id: "a", text: "Menu Ayam" },
          { id: "b", text: "Menu AyamMenu Sayur", misconception: "mc-f5-3a-break-vs-continue" },
          { id: "c", text: "Menu Daging" },
          { id: "d", text: "Menu Sayur" },
        ],
        answer: "a",
        explanation:
          "Nilai `kodMenu` sepadan dengan `case 2:`, menetapkan `hidangan = \"Menu Ayam\"`, dan pernyataan `break;` keluar daripada blok `switch` tanpa jatuh ke cabang `default`.",
      },
      {
        id: "f5-3.1.4-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pernyataan ulangan `for` dalam JavaScript terdiri daripada tiga komponen utama di dalam kurungan. Apakah ketiga-tiga komponen tersebut mengikut tertib?",
        options: [
          { id: "a", text: "Nilai awal pembilang, syarat/nilai tamat pembilang, dan kemas kini nilai pembilang" },
          { id: "b", text: "Nama fungsi, parameter rasmi, dan nilai pulangan return", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c", text: "Pengisytiharan pemalar const, pernyataan break, dan pernyataan continue", misconception: "mc-f5-3a-break-vs-continue" },
          { id: "d", text: "Indeks pertama, indeks tengah, dan indeks akhir tatasusunan" },
        ],
        answer: "a",
        explanation:
          "Sintaks `for (pembilang = 1; pembilang <= 3; pembilang++)` mengandungi nilai awal (`pembilang = 1`), syarat/nilai tamat (`pembilang <= 3`), dan kemas kini pembilang (`pembilang++`).",
      },
      {
        id: "f5-3.1.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara ungkapan JavaScript berikut, yang manakah menggunakan **operator hubungan** yang betul untuk menyemak sama ada `noPelajar` **tidak sama dengan** `123`?",
        options: [
          { id: "a", text: "if (noPelajar != 123)" },
          { id: "b", text: "if (noPelajar =! 123)", misconception: "mc-f5-3a-assign-vs-equal" },
          { id: "c", text: "if (noPelajar = 123)", misconception: "mc-f5-3a-assign-vs-equal" },
          { id: "d", text: "if (noPelajar && 123)", misconception: "mc-f5-3a-assign-vs-equal" },
        ],
        answer: "a",
        explanation:
          "Mengikut Jadual 3.1.13, simbol operator hubungan bagi 'tidak sama dengan' dalam JavaScript ialah `!=`, manakala `==` ialah 'sama dengan'.",
      },
      {
        id: "f5-3.1.4-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Situasi dunia sebenar yang manakah paling tepat menggambarkan gabungan **struktur kawalan ulangan** dan **struktur kawalan pilihan** pada mesin ATM (seperti contoh pengenalan Bab 3.1.4)?",
        options: [
          {
            id: "a",
            text: "Membenarkan pelanggan mencuba semula nombor PIN sehingga tiga kali jika PIN tidak sah",
          },
          {
            id: "b",
            text: "Memasukkan kad ATM dahulu sebelum menaip nombor PIN mengikut urutan langkah tetap sahaja",
          },
          {
            id: "c",
            text: "Mencetak tarikh tetap yang sama pada setiap resit tanpa memeriksa baki akaun",
          },
          {
            id: "d",
            text: "Menolak amaun pengeluaran daripada baki asal menggunakan satu formula tolak sahaja",
          },
        ],
        answer: "a",
        explanation:
          "Menyemak sama ada nombor PIN sah atau tidak menggunakan struktur kawalan pilihan, manakala membenarkan percubaan semula sehingga 3 kali menggunakan struktur kawalan ulangan. Memasukkan kad lalu PIN mengikut urutan tetap ialah jujukan sahaja, manakala mencetak tarikh tetap dan menolak amaun dengan satu formula tidak melibatkan pilihan atau ulangan.",
      },
    ],
  },

  // =========================================================================
  // 5. f5-3.1.5 — Kelebihan Standard Library kepada Pengatur Cara
  // game: "odd-one-out", draw: 10, 9 mcq + 3 multi = 12 items
  // =========================================================================
  {
    id: "f5-3.1.5",
    code: "3.1.5",
    title: "Advantages of Standard Libraries to Programmers (Kelebihan Standard Library)",
    titleMs: "Kelebihan Standard Library kepada Pengatur Cara",
    game: "odd-one-out",
    objective:
      "Mengenal pasti konsep, contoh pustaka/fungsi serta kelebihan penggunaan standard library kepada pengatur cara dalam pembangunan atur cara JavaScript.",
    draw: 10,
    items: [
      {
        id: "f5-3.1.5-q01",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada pernyataan berikut merupakan **kelebihan utama** penggunaan *standard library* kepada pengatur cara. Kenal pasti **SATU** pernyataan yang **GANJIL (SALAH)**.",
        options: [
          {
            id: "a",
            text: "Pengatur cara wajib menulis semula kod algoritma dalaman setiap kali fungsi standard library dipanggil",
          },
          {
            id: "b",
            text: "Boleh terus digunakan tanpa perlu mengetahui cara pelaksanaan dalamannya secara terperinci",
            misconception: "mc-f5-3a-stdlib-reinvent",
          },
          {
            id: "c",
            text: "Boleh digunakan berulang-ulang kali dalam atur cara dengan hanya memanggil nama fungsinya",
          },
          {
            id: "d",
            text: "Dapat mengurangkan masa pembangunan atur cara kerana tidak perlu menulis kod yang sama berulang kali",
          },
        ],
        answer: "a",
        explanation:
          "Kelebihan utama standard library ialah pengatur cara hanya memanggil fungsinya (contohnya `math.pow()`) tanpa perlu menulis semula atau mengetahui kod pelaksanaan dalamannya.",
      },
      {
        id: "f5-3.1.5-q02",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Tiga daripada fungsi berikut merupakan fungsi matematik yang disediakan oleh pustaka `math.js` (Jadual 3.1.30). Pilih **SATU** yang **TIDAK** tergolong dalam `math.js`.",
        options: [
          { id: "a", text: "Date.today()" },
          { id: "b", text: "math.sqrt(x)", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "c", text: "math.pow(x, y)" },
          { id: "d", text: "math.cube(x)" },
        ],
        answer: "a",
        explanation:
          "`Date.today()` ialah fungsi daripada standard library tarikh `date.js`, manakala `math.sqrt()`, `math.pow()`, dan `math.cube()` tergolong dalam `math.js`.",
      },
      {
        id: "f5-3.1.5-q03",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Tiga daripada fungsi berikut berkaitan dengan pemprosesan tarikh dalam pustaka `date.js` (Jadual 3.1.33). Pilih **SATU** yang **BERBEZA**.",
        options: [
          { id: "a", text: "math.divide(x, y)" },
          { id: "b", text: "Date.today()" },
          { id: "c", text: "Date.parse('today')" },
          { id: "d", text: "Date.today().add().days()" },
        ],
        answer: "a",
        explanation:
          "`math.divide(x, y)` ialah fungsi pembahagian dua nombor dalam `math.js`, bukannya fungsi tarikh dalam `date.js`.",
      },
      {
        id: "f5-3.1.5-q04",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada objek atau fungsi berikut merupakan kemudahan bina dalam (*built-in*) persekitaran pelayar & JavaScript untuk interaksi input/output. Pilih **SATU** yang **GANJIL**.",
        options: [
          { id: "a", text: "System.out.println()" },
          { id: "b", text: "window.alert()" },
          { id: "c", text: "window.prompt()" },
          { id: "d", text: "document.write()" },
        ],
        answer: "a",
        explanation:
          "`System.out.println()` ialah pernyataan output bahasa Java (Tingkatan 4), manakala JavaScript menggunakan `document.write()`, `window.alert()`, dan `window.prompt()`.",
      },
      {
        id: "f5-3.1.5-q05",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada komponen berikut terkandung dalam skop takrifan *standard library* sesuatu bahasa pengaturcaraan mengikut buku teks. Pilih **SATU** yang **TIDAK** berkaitan.",
        options: [
          {
            id: "a",
            text: "Pemasangan fizikal cip pemproses dan papan induk pada pelayan web",
          },
          {
            id: "b",
            text: "Definisi bagi algoritma yang biasa digunakan seperti pengisihan dan matematik",
          },
          {
            id: "c",
            text: "Kemudahan struktur data yang sedia diguna pakai",
          },
          {
            id: "d",
            text: "Mekanisme standard bagi operasi input dan output",
          },
        ],
        answer: "a",
        explanation:
          "Standard library merangkumi koleksi kaedah/fungsi perisian — termasuk algoritma lazim, struktur data, serta mekanisme input dan output — bukannya perkakasan fizikal komputer.",
      },
      {
        id: "f5-3.1.5-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang murid perlu mengira kuasa, punca kuasa dua, dan nilai lantai di sepuluh bahagian berbeza dalam atur caranya. Tiga tindakan di bawah memanfaatkan *standard library* dengan bijak; pilih **SATU** tindakan yang **TIDAK** memanfaatkan kelebihannya.",
        options: [
          {
            id: "a",
            text: "Menulis gelung pendaraban manual yang baharu pada setiap sepuluh bahagian kod tersebut",
          },
          {
            id: "b",
            text: "Memuatkan math.js sekali di bahagian <head> dan memanggil math.pow() setiap kali diperlukan",
            misconception: "mc-f5-3a-stdlib-reinvent",
          },
          {
            id: "c",
            text: "Memanggil math.sqrt() terus dengan menghantar nilai argumen tanpa menulis algoritma punca kuasa",
          },
          {
            id: "d",
            text: "Menggunakan Math.floor() untuk mendapatkan nilai indeks tengah bulat dalam carian perduaan",
          },
        ],
        answer: "a",
        explanation:
          "Menulis semula gelung manual berulang-ulang kali membazirkan masa pembangunan dan meningkatkan risiko ralat, bertentangan dengan tujuan utama standard library.",
      },
      {
        id: "f5-3.1.5-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Tiga daripada kaedah berikut ialah cara sah untuk mendapatkan atau memuatkan pustaka `math.js` dalam projek JavaScript mengikut buku teks. Pilih **SATU** yang **SALAH**.",
        options: [
          {
            id: "a",
            text: "Memuatkannya menggunakan tag penggayaan <style src=\"math.js\"></style>",
          },
          {
            id: "b",
            text: "Memuat turun fail math.js dan memautkannya melalui <script src=\"math.js\"></script>",
            misconception: "mc-f5-3a-stdlib-reinvent",
          },
          {
            id: "c",
            text: "Memasang pakej melalui pengurus pakej seperti npm atau bower",
          },
          {
            id: "d",
            text: "Merujuk pautan CDN secara terus pada atribut src tag <script>",
          },
        ],
        answer: "a",
        explanation:
          "Fail pustaka JavaScript `.js` mesti dimuatkan menggunakan tag `<script src=\"...\"></script>`, bukannya tag CSS `<style>`.",
      },
      {
        id: "f5-3.1.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada objek berikut ialah objek piawai (*standard built-in objects*) dalam JavaScript untuk memanipulasi data. Pilih **SATU** yang **BUKAN** objek piawai JavaScript.",
        options: [
          { id: "a", text: "Scanner" },
          { id: "b", text: "Math" },
          { id: "c", text: "String" },
          { id: "d", text: "Array" },
        ],
        answer: "a",
        explanation:
          "`java.util.Scanner` ialah kelas pustaka bahasa Java, manakala `Math`, `String`, `Number`, `Date`, dan `Array` merupakan objek piawai dalam JavaScript.",
      },
      {
        id: "f5-3.1.5-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan konsep *abstraksi* apabila pengatur cara memanggil `math.sqrt(144)` daripada *standard library*?",
        options: [
          {
            id: "a",
            text: "Pengatur cara memperoleh 12 tanpa perlu mengetahui langkah pengiraan punca kuasa dua",
          },
          {
            id: "b",
            text: "Pelayar web akan menukar kod JavaScript tersebut kepada pangkalan data SQL secara automatik",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c",
            text: "Kod HTML tidak lagi memerlukan tag <script> untuk menjalankan sebarang fungsi",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "d",
            text: "Semua pemboleh ubah dalam atur cara akan bertukar menjadi pemalar const secara automatik",
            misconception: "mc-f5-3a-const-reassign",
          },
        ],
        answer: "a",
        explanation:
          "Standard library menyembunyikan kerumitan pelaksanaan dalaman; pengatur cara hanya perlu tahu nama fungsi, input parameter, dan hasil yang dipulangkan. Fungsi `math.sqrt()` tidak menukar kod kepada SQL, tidak menggantikan tag `<script>`, dan tidak menjadikan pemboleh ubah sebagai pemalar.",
      },
      {
        id: "f5-3.1.5-q10",
        kind: "multi",
        skill: "recall",
        prompt:
          "Pilih **TIGA** kelebihan penggunaan *standard library* kepada pengatur cara seperti yang dinyatakan secara khusus dalam Bab 3.1.5 buku teks.",
        options: [
          { id: "a", text: "Boleh digunakan tanpa perlu mengetahui cara pelaksanaan dalamannya" },
          { id: "b", text: "Boleh digunakan berulang-ulang kali apabila diperlukan dengan hanya memanggil fungsinya" },
          { id: "c", text: "Dapat mengurangkan masa pembangunan atur cara kerana tidak perlu menulis pernyataan berulang kali" },
          {
            id: "d",
            text: "Membolehkan skrip klien mencapai sistem fail rahsia pelayan tanpa kebenaran",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "e",
            text: "Menghapuskan keperluan pelayar web untuk menterjemah dokumen HTML",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Tiga kelebihan utama standard library ialah: digunakan tanpa perlu tahu pelaksanaan dalaman, boleh dipanggil berulang kali, dan menjimatkan masa pembangunan atur cara.",
      },
      {
        id: "f5-3.1.5-q11",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih **EMPAT** fungsi yang merupakan sebahagian daripada *standard library* `math.js` mengikut Jadual 3.1.30 buku teks.",
        options: [
          { id: "a", text: "math.add(x, y)" },
          { id: "b", text: "math.subtract(x, y)" },
          { id: "c", text: "math.pow(x, y)" },
          { id: "d", text: "math.sort(x)" },
          { id: "e", text: "Date.parse('today')", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "f", text: "window.open()" },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Jadual 3.1.30 menyenaraikan `math.add`, `math.divide`, `math.subtract`, `math.pow`, `math.sqrt`, `math.cube`, dan `math.sort` sebagai fungsi-fungsi tertakrif dalam `math.js`.",
      },
      {
        id: "f5-3.1.5-q12",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Dalam pembangunan aplikasi web klien menggunakan JavaScript, pilih **TIGA** situasi yang menunjukkan penggunaan *standard library* atau fungsi bina dalam yang tepat.",
        options: [
          { id: "a", text: "Menggunakan math.sqrt() dan math.pow() untuk mengira panjang sisi hipotenus segi tiga" },
          { id: "b", text: "Menggunakan Date.today() daripada date.js untuk memaparkan tarikh semasa pada halaman" },
          { id: "c", text: "Menggunakan fungsi push() dan shift() pada objek Array untuk mengurus giliran tiket" },
          {
            id: "d",
            text: "Menggunakan math.js untuk memadam jadual pangkalan data SQL secara terus dari pelayar",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "e",
            text: "Memanggil fungsi date.js tanpa memuatkan fail date.js terlebih dahulu dalam dokumen HTML",
            misconception: "mc-f5-3a-stdlib-reinvent",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Pengiraan matematik (`math.js`), tarikh (`date.js` selepas dimuatkan dengan `<script src=\"date.js\">`), dan kaedah tatasusunan bina dalam (`Array`) ialah aplikasi sah pustaka piawai pada sebelah klien.",
      },
    ],
  },

  // =========================================================================
  // 6. f5-3.1.6 — Menggunakan Standard Library dalam Atur Cara JavaScript
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items
  // =========================================================================
  {
    id: "f5-3.1.6",
    code: "3.1.6",
    title: "Using Standard Libraries in JavaScript Programs (Penggunaan Standard Library)",
    titleMs: "Menggunakan Standard Library dalam Atur Cara JavaScript",
    game: "code-complete",
    objective:
      "Melengkapkan dan menjejak kod JavaScript yang menggunakan pustaka math.js, date.js serta fungsi bina dalam pelayar dan objek piawai.",
    draw: 9,
    items: [
      {
        id: "f5-3.1.6-q01",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Diberi `<script src=\"math.js\"></script>` telah dimuatkan. Apakah nilai yang dipaparkan oleh pernyataan di bawah?",
        code: `var hasil = math.add(math.sqrt(16), math.pow(3, 2));
document.write(hasil);`,
        accept: ["13"],
        traps: [
          { answer: "10", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "14", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        explanation:
          "`math.sqrt(16)` menghasilkan `4` dan `math.pow(3, 2)` menghasilkan `3² = 9`. Kemudian `math.add(4, 9)` memulangkan `13`.",
      },
      {
        id: "f5-3.1.6-q02",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Berdasarkan fungsi `math.cube(x)` dalam Jadual 3.1.30 (`x * x * x`), apakah nilai output bagi kod berikut?",
        code: `var isiPadu = math.cube(4);
document.write(isiPadu);`,
        accept: ["64"],
        traps: [
          { answer: "12", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "16", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        explanation:
          "`math.cube(4)` mendarab tiga nombor yang sama iaitu `4 * 4 * 4 = 64`.",
      },
      {
        id: "f5-3.1.6-q03",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Dalam Aktiviti 10 (Teorem Pythagoras `c = √(a² + b²)`), diberi `a = 120` dan `b = 160`. Apakah nilai hipotenus `c` yang dipaparkan?",
        code: `var a = 120, b = 160;
var c = math.sqrt(math.add(math.pow(a, 2), math.pow(b, 2)));
document.write(c);`,
        accept: ["200"],
        traps: [
          { answer: "280", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "40000", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        explanation:
          "`math.pow(120, 2)` = `14400` dan `math.pow(160, 2)` = `25600`. Hasil tambahnya ialah `40000`, dan `math.sqrt(40000)` menghasilkan `200`.",
      },
      {
        id: "f5-3.1.6-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Lengkapkan atribut HTML yang kosong (`____`) pada tag `<script>` di dalam `<head>` untuk memuatkan fail pustaka `date.js`.",
        code: `<head>
  <script ____="date.js"></script>
</head>`,
        accept: ["src"],
        placeholder: "Taip nama atribut...",
        traps: [
          { answer: "href", misconception: "mc-f5-3a-explicit-vs-implicit" },
          { answer: "link", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        explanation:
          "Atribut `src` (source) digunakan pada tag `<script src=\"date.js\"></script>` untuk memuatkan fail standard library luaran.",
      },
      {
        id: "f5-3.1.6-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Lengkapkan panggilan fungsi daripada `date.js` (`Date.____()`) pada tempat kosong supaya pemboleh ubah `hariIni` menyimpan tarikh hari ini (Contoh 35).",
        code: `<script>
  var hariIni = Date.____();
  document.write(hariIni);
</script>`,
        accept: ["today"],
        placeholder: "Nama kaedah...",
        traps: [
          { answer: "day", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "current", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        explanation:
          "Mengikut Jadual 3.1.33 dan Contoh 35, `Date.today()` dalam pustaka `date.js` digunakan untuk menghasilkan tarikh hari ini.",
      },
      {
        id: "f5-3.1.6-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak gabungan fungsi `math.divide()` dan `math.subtract()` daripada `math.js` di bawah. Apakah output yang dicetak?",
        code: `var x = math.divide(100, 4);
var y = math.subtract(x, 7);
document.write(y);`,
        accept: ["18"],
        traps: [
          { answer: "25", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "32", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        explanation:
          "`math.divide(100, 4)` menghasilkan `25`, kemudian `math.subtract(25, 7)` menolak `7` daripada `25` dan memulangkan `18`.",
      },
      {
        id: "f5-3.1.6-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berdasarkan Soalan 4 Latihan Pengukuhan 3.1, ungkapan JavaScript manakah yang menggunakan fungsi dalam `math.js` dengan betul untuk mengira tenaga `E = MC²`?",
        options: [
          { id: "a", text: "E = M * math.pow(C, 2);" },
          { id: "b", text: "E = M * math.sqrt(C, 2);", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "c", text: "E = M * math.cube(C);", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "d", text: "E = math.pow(M * C, 2);" },
        ],
        answer: "a",
        explanation:
          "Dalam formula `E = MC²`, hanya pemboleh ubah `C` dikuasaduakan menggunakan `math.pow(C, 2)`, kemudian didarabkan dengan `M`.",
      },
      {
        id: "f5-3.1.6-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi `window.alert(\"Selamat Datang!\")` apabila dipanggil dalam atur cara JavaScript klien?",
        options: [
          { id: "a", text: "Memaparkan kotak mesej pop-up pemberitahuan pada tetingkap pelayar web" },
          { id: "b", text: "Meminta pengguna menaip teks input ke dalam medan dan memulangkan rentetan", misconception: "mc-f5-3c-popup-boxes" },
          { id: "c", text: "Menyimpan teks secara terus ke dalam fail teks di komputer pelayan", misconception: "mc-f5-3a-client-vs-server" },
          { id: "d", text: "Menukar tajuk dokumen di dalam tag <title> secara kekal" },
        ],
        answer: "a",
        explanation:
          "`window.alert()` memaparkan kotak dialog pop-up dengan mesej pemberitahuan dan butang OK kepada pengguna pelayar. Meminta input teks ialah tugas `window.prompt()`, manakala JavaScript klien tidak menulis fail di pelayan dan `alert()` tidak mengubah tag `<title>`.",
      },
      {
        id: "f5-3.1.6-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara pernyataan berikut, yang manakah menggunakan fungsi `date.js` dengan betul untuk menukar rentetan `'today'` kepada bentuk objek `Date` (Jadual 3.1.33)?",
        options: [
          { id: "a", text: "Date.parse('today')" },
          { id: "b", text: "Date.convert('today')" },
          { id: "c", text: "math.parse('today')", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "d", text: "parseInt('today')", misconception: "mc-f5-3a-string-concat" },
        ],
        answer: "a",
        explanation:
          "Jadual 3.1.33 menyatakan bahawa `Date.parse('today')` dalam `date.js` berfungsi menukar input kepada bentuk objek `Date`.",
      },
      {
        id: "f5-3.1.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris dokumen HTML & JavaScript berikut untuk memuatkan `math.js` dan memaparkan hasil punca kuasa dua bagi `25` (mengikut struktur Contoh 33).",
        steps: [
          { id: "s1", text: "<html>" },
          { id: "s2", text: "<head><script src=\"math.js\"></script></head>" },
          { id: "s3", text: "<body>" },
          { id: "s4", text: "<script> document.write(\"Hasil: \", math.sqrt(25)); </script>" },
          { id: "s5", text: "</body></html>" },
        ],
        misconception: "mc-f5-3a-stdlib-reinvent",
        explanation:
          "Fail pustaka `math.js` perlu dimuatkan di dalam `<head>` terlebih dahulu sebelum fungsi `math.sqrt(25)` dipanggil di dalam `<script>` pada bahagian `<body>`.",
      },
      {
        id: "f5-3.1.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod berikut untuk memuatkan pustaka `date.js` dan memaparkan tarikh hari ini (mengikut Contoh 35).",
        steps: [
          { id: "s1", text: "<html><head>" },
          { id: "s2", text: "<script src=\"date.js\"></script>" },
          { id: "s3", text: "</head><body><script>" },
          { id: "s4", text: "var hariIni = Date.today();" },
          { id: "s5", text: "document.write(hariIni);" },
          { id: "s6", text: "</script></body></html>" },
        ],
        misconception: "mc-f5-3a-stdlib-reinvent",
        explanation:
          "Selepas `<script src=\"date.js\"></script>` dimuatkan di dalam `<head>`, pemboleh ubah `hariIni` menerima nilai daripada `Date.today()` dan dicetak menggunakan `document.write(hariIni)`.",
      },
    ],
  },

  // =========================================================================
  // 7. f5-3.1.7 — Meringkaskan Atur Cara Menggunakan Procedure dan Function
  // game: "group-sort", draw: 8, 5 sort + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.1.7",
    code: "3.1.7",
    title: "Simplifying Programs with Procedures and Functions (Prosedur dan Fungsi)",
    titleMs: "Meringkaskan Atur Cara Menggunakan Procedure dan Function dalam JavaScript",
    game: "group-sort",
    objective:
      "Membezakan ciri, definisi dan cara pemanggilan prosedur (tanpa return) dengan fungsi (dengan return) serta mengenal pasti parameter rasmi dan parameter sebenar.",
    draw: 8,
    items: [
      {
        id: "f5-3.1.7-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri dan keratan kod berikut kepada kategori **Prosedur (*Procedure*)** atau **Fungsi (*Function*)** mengikut Jadual 3.1.35 buku teks.",
        buckets: [
          { id: "proc", label: "Prosedur (Procedure)" },
          { id: "func", label: "Fungsi (Function)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Tidak memulangkan sebarang nilai kepada pemanggil",
            bucket: "proc",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c2",
            text: "Memulangkan nilai kepada pemanggil menggunakan pernyataan return",
            bucket: "func",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c3",
            text: "Dipanggil sebagai penyataan tunggal: toCelcius(fahrenheit);",
            bucket: "proc",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c4",
            text: "Dipanggil dalam umpukan pemboleh ubah: celcius = toCelcius(fahrenheit);",
            bucket: "func",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c5",
            text: "Terus mencetak hasil menggunakan document.write() di dalam badannya tanpa return",
            bucket: "proc",
          },
          {
            id: "c6",
            text: "Diakhiri dengan baris return jumlah; untuk menghantar hasil kiraan semula",
            bucket: "func",
          },
        ],
        explanation:
          "Walaupun kedua-duanya ditulis dengan kata kunci `function` dalam JavaScript, prosedur tidak memulangkan nilai, manakala fungsi memulangkan nilai melalui `return` untuk disimpan atau diproses oleh pemanggil.",
      },
      {
        id: "f5-3.1.7-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan setiap elemen kod berikut kepada **Parameter Sebenar (*Actual Parameter*)** atau **Parameter Rasmi (*Formal Parameter*)**.",
        buckets: [
          { id: "actual", label: "Parameter Sebenar (Actual Parameter)" },
          { id: "formal", label: "Parameter Rasmi (Formal Parameter)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pemboleh ubah atau nilai yang dihantar di dalam pernyataan pemanggil subatur cara",
            bucket: "actual",
            misconception: "mc-f5-3a-param-formal-actual",
          },
          {
            id: "c2",
            text: "Pengecam yang disenaraikan dalam kurungan pada kepala definisi subatur cara yang dipanggil",
            bucket: "formal",
            misconception: "mc-f5-3a-param-formal-actual",
          },
          {
            id: "c3",
            text: "SenaraiPertama dalam panggilan jum1 = JumlahNo(SenaraiPertama);",
            bucket: "actual",
            misconception: "mc-f5-3a-param-formal-actual",
          },
          {
            id: "c4",
            text: "nombor dalam kepala definisi function JumlahNo(nombor) { ... }",
            bucket: "formal",
            misconception: "mc-f5-3a-param-formal-actual",
          },
          {
            id: "c5",
            text: "Nilai \"UNiA\", 1, 100 dalam panggilan MAJLISMAKAN(\"UNiA\", 1, 100);",
            bucket: "actual",
          },
          {
            id: "c6",
            text: "namaOrganisasi, menu, bilTetamu dalam function MAJLISMAKAN(namaOrganisasi, menu, bilTetamu)",
            bucket: "formal",
          },
        ],
        explanation:
          "Parameter sebenar ialah nilai/pemboleh ubah yang dihantar oleh pemanggil, manakala parameter rasmi ialah pemboleh ubah penerima pada kepala definisi subatur cara yang dipanggil.",
      },
      {
        id: "f5-3.1.7-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Teliti panggilan subatur cara berikut dan kelaskan sama ada subatur cara yang dipanggil bertindak sebagai **Prosedur** atau **Fungsi**.",
        buckets: [
          { id: "prosedur", label: "Panggilan Prosedur" },
          { id: "fungsi", label: "Panggilan Fungsi" },
        ],
        cards: [
          {
            id: "c1",
            text: "MAJLISMAKAN(\"Akuan Sdn Bhd\", 2, 220);",
            bucket: "prosedur",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c2",
            text: "var purataHarga = KiraPurata(senaraiHarga);",
            bucket: "fungsi",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c3",
            text: "document.write(\"Suhu: \" + toCelsius(77));",
            bucket: "fungsi",
            misconception: "mc-f5-3a-proc-vs-func",
          },
          {
            id: "c4",
            text: "paparTajukLaporan();",
            bucket: "prosedur",
          },
          {
            id: "c5",
            text: "var hasilDarab = KiraDarab(5, 5);",
            bucket: "fungsi",
          },
        ],
        explanation:
          "Panggilan yang berdiri sendiri sebagai arahan (`MAJLISMAKAN(...)`, `paparTajukLaporan()`) ialah prosedur, manakala panggilan yang nilainya diumpukkan atau digabungkan terus dalam `document.write(...)` ialah fungsi yang memulangkan nilai.",
      },
      {
        id: "f5-3.1.7-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Dalam hubungan antara dua subatur cara (Rajah 3.1.45), asingkan peranan berikut kepada **Subatur Cara Pemanggil** atau **Subatur Cara Dipanggil**.",
        buckets: [
          { id: "pemanggil", label: "Subatur Cara Pemanggil" },
          { id: "dipanggil", label: "Subatur Cara Dipanggil" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menulis nama subatur cara lain berserta argumen untuk memulakan pelaksanaannya",
            bucket: "pemanggil",
          },
          {
            id: "c2",
            text: "Menerima nilai melalui parameter rasmi dan melaksanakan blok tugas khusus",
            bucket: "dipanggil",
          },
          {
            id: "c3",
            text: "Memulangkan kawalan (serta nilai melalui return jika fungsi) selepas tugasnya selesai",
            bucket: "dipanggil",
          },
          {
            id: "c4",
            text: "Menyimpan nilai yang dipulangkan ke dalam pemboleh ubah seperti jum1, jum2 dan jum3",
            bucket: "pemanggil",
          },
        ],
        explanation:
          "Subatur cara pemanggil menghantar argumen dan menerima semula kawalan/nilai pulangan, manakala subatur cara dipanggil melaksanakan kod pernyataan di dalam badannya.",
      },
      {
        id: "f5-3.1.7-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Berdasarkan Contoh 36 (`function JumlahNo(nombor)`), asingkan pernyataan berikut kepada **Kelebihan Modularisasi Subatur Cara** atau **Amalan Tanpa Subatur Cara**.",
        buckets: [
          { id: "modular", label: "Menggunakan Subatur Cara (Procedure/Function)" },
          { id: "tanpa", label: "Tanpa Subatur Cara" },
        ],
        cards: [
          {
            id: "c1",
            text: "Satu fungsi JumlahNo() boleh dipanggil berulang kali untuk SenaraiPertama, SenaraiKedua dan SenaraiKetiga",
            bucket: "modular",
          },
          {
            id: "c2",
            text: "Atur cara besar dipecahkan kepada modul kecil yang mudah diselenggara mengikut tugas",
            bucket: "modular",
          },
          {
            id: "c3",
            text: "Terpaksa menyalin gelung for penjumlahan yang sama sebanyak tiga kali bagi tiga senarai berbeza",
            bucket: "tanpa",
          },
          {
            id: "c4",
            text: "Dapat memproses senarai nombor berlainan saiz dan jenis nombor (integer serta perpuluhan) melalui parameter",
            bucket: "modular",
          },
        ],
        explanation:
          "Subatur cara meringkaskan kod dengan memecahkan atur cara panjang kepada modul boleh guna semula tanpa perlu menyalin gelung yang sama berulang kali.",
      },
      {
        id: "f5-3.1.7-q06",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Jejak Contoh 37 di bawah. Apakah nilai suhu dalam darjah Celsius yang dipaparkan?",
        code: `var fahrenheit = 77;
document.write(toCelsius(fahrenheit));

function toCelsius(fahrenheit) {
  return (5 / 9) * (fahrenheit - 32);
}`,
        options: [
          { id: "a", text: "25" },
          { id: "b", text: "45", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c", text: "77", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "d", text: "10.77" },
        ],
        answer: "a",
        explanation:
          "Fungsi menerima `77`, menolak `32` menghasilkan `45`, kemudian `(5 / 9) * 45 = 5 * 5 = 25` dan memulangkannya melalui `return`.",
      },
      {
        id: "f5-3.1.7-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Berdasarkan Contoh 36, apakah nilai yang disimpan dalam `jum2` selepas fungsi `JumlahNo` dipanggil?",
        code: `var SenaraiKedua = [333, 222, 111];
var jum2 = JumlahNo(SenaraiKedua);

function JumlahNo(nombor) {
  var i, bilNo = nombor.length, jumlah = 0;
  for (i = 0; i < bilNo; i++) {
    jumlah = jumlah + nombor[i];
  }
  return jumlah;
}`,
        options: [
          { id: "a", text: "666" },
          { id: "b", text: "3", misconception: "mc-f5-3a-array-one-indexed" },
          { id: "c", text: "333", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "d", text: "0" },
        ],
        answer: "a",
        explanation:
          "`JumlahNo` menjumlahkan semua unsur dalam `SenaraiKedua`: `333 + 222 + 111 = 666`, lalu memulangkan `666` ke dalam `jum2`.",
      },
      {
        id: "f5-3.1.7-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Berdasarkan Soalan 6 Latihan Pengukuhan 3.1, diberi kepala prosedur `function MAJLISMAKAN(namaOrganisasi, menu, bilTetamu)` dengan kod menu `1: Daging` dan `2: Ayam`. Pernyataan manakah yang betul untuk memanggil prosedur tersebut bagi organisasi **UNiA**, menu **Daging**, dan **100** orang tetamu?",
        options: [
          { id: "a", text: "MAJLISMAKAN(\"UNiA\", 1, 100);" },
          { id: "b", text: "MAJLISMAKAN(UNiA, \"Daging\", 100);", misconception: "mc-f5-3a-string-concat" },
          { id: "c", text: "function MAJLISMAKAN(\"UNiA\", 1, 100);", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "d", text: "return MAJLISMAKAN(\"UNiA\", 2, 100);", misconception: "mc-f5-3a-proc-vs-func" },
        ],
        answer: "a",
        explanation:
          "Nama organisasi ialah rentetan `\"UNiA\"`, pilihan menu Daging diwakili integer `1` (`if (menu == 1)`), dan bilangan tetamu ialah `100`.",
      },
      {
        id: "f5-3.1.7-q09",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Seorang murid menulis fungsi `KiraDarab` seperti di bawah tetapi `document.write(hasil)` memaparkan `undefined`. Apakah puncanya?",
        code: `function KiraDarab(a, b) {
  var darab = a * b;
}
var hasil = KiraDarab(5, 5);
document.write(hasil);`,
        options: [
          { id: "a", text: "Tiada pernyataan return darab; di dalam KiraDarab untuk memulangkan nilai kepada pemanggil" },
          { id: "b", text: "Kata kunci function tidak boleh menerima dua parameter serentak", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c", text: "Pemboleh ubah hasil mesti diisytiharkan dengan kata kunci const", misconception: "mc-f5-3a-const-reassign" },
          { id: "d", text: "Simbol pendaraban dalam JavaScript sepatutnya ditulis sebagai x dan bukannya *" },
        ],
        answer: "a",
        explanation:
          "Tanpa pernyataan `return darab;`, subatur cara tersebut bertindak sebagai prosedur yang tidak memulangkan nilai, menyebabkan `hasil` bernilai `undefined`.",
      },
      {
        id: "f5-3.1.7-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam sintaks `function kiraLuas(panjang, lebar)`, apakah simbol pemisah yang wajib digunakan di antara beberapa parameter dalam kurungan?",
        options: [
          { id: "a", text: "Simbol koma (,)" },
          { id: "b", text: "Simbol koma bertitik (;)" },
          { id: "c", text: "Simbol tambah (+)", misconception: "mc-f5-3a-string-concat" },
          { id: "d", text: "Simbol dan (&&)", misconception: "mc-f5-3a-assign-vs-equal" },
        ],
        answer: "a",
        explanation:
          "Dalam definisi mahupun panggilan prosedur/fungsi JavaScript, setiap parameter dipisahkan menggunakan simbol koma `,`.",
      },
    ],
  },

  // =========================================================================
  // 8. f5-3.1.8 — Membina Atur Cara Melibatkan Penggunaan Tatasusunan (Array)
  // game: "trace-predict", draw: 10, 7 input + 5 mcq = 12 items
  // =========================================================================
  {
    id: "f5-3.1.8",
    code: "3.1.8",
    title: "Building Programs Using JavaScript Arrays (Penggunaan Tatasusunan / Array)",
    titleMs: "Membina Atur Cara Melibatkan Penggunaan Tatasusunan (Array) JavaScript",
    game: "trace-predict",
    objective:
      "Menjejak pengisytiharan, capaian indeks bermula 0, sifat .length, penjumlahan, carian dan pengisihan tatasusunan selari dalam JavaScript.",
    draw: 10,
    items: [
      {
        id: "f5-3.1.8-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Berdasarkan Soalan 7 Latihan Pengukuhan 3.1, apakah nilai yang dicetak oleh keratan JavaScript berikut?",
        code: `var ketumpatan = [0.25, 2.35, 0.77, 20.0, 5.5, 6.0];
document.write(ketumpatan[2]);`,
        accept: ["0.77"],
        traps: [
          { answer: "2.35", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "20", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Indeks tatasusunan bermula daripada `0`: `ketumpatan[0] = 0.25`, `ketumpatan[1] = 2.35`, dan `ketumpatan[2] = 0.77`.",
      },
      {
        id: "f5-3.1.8-q02",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak Contoh 39(b) yang menjumlahkan unsur tatasusunan menggunakan gelung `for`. Apakah nilai akhir `jumlah`?",
        code: `var no = [5, -1, 4, 12, 8];
var jumlah = 0;
for (var i = 0; i < 5; i++) {
  jumlah = jumlah + no[i];
}
document.write(jumlah);`,
        accept: ["28"],
        traps: [
          { answer: "30", misconception: "mc-f5-3a-assign-vs-equal" },
          { answer: "20", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Gelung menambah kelima-lima unsur dari indeks `0` hingga `4`: `5 + (-1) + 4 + 12 + 8 = 28`.",
      },
      {
        id: "f5-3.1.8-q03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Diberi pengisytiharan tatasusunan `var pH = [3, 1, 2, 1, 0];`. Apakah hasil ungkapan `pH.length + pH[0]`?",
        code: `var pH = [3, 1, 2, 1, 0];
document.write(pH.length + pH[0]);`,
        accept: ["8"],
        traps: [
          { answer: "7", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "6", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Tatasusunan `pH` mempunyai `5` unsur (`pH.length = 5`) dan unsur pada indeks pertama `pH[0]` ialah `3`, maka `5 + 3 = 8`.",
      },
      {
        id: "f5-3.1.8-q04",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Jejak pengisihan dua tatasusunan selari `negara` dan `suhu` secara menaik (Contoh 42). Apakah nama negara pada `negara[0]` selepas isihan selesai?",
        code: `var negara = ["Algeria", "Ghana", "Nigeria", "Tunisia"];
var suhu = [51.3, 43.3, 46.4, 55.0];
var i, j, s1, s2;
for (i = 0; i < 3; i++) {
  for (j = 0; j < 3 - i; j++) {
    if (suhu[j] > suhu[j + 1]) {
      s1 = suhu[j]; suhu[j] = suhu[j + 1]; suhu[j + 1] = s1;
      s2 = negara[j]; negara[j] = negara[j + 1]; negara[j + 1] = s2;
    }
  }
}
document.write(negara[0]);`,
        accept: ["Ghana"],
        traps: [
          { answer: "Algeria", misconception: "mc-f5-3a-swap-overwrite" },
          { answer: "Tunisia", misconception: "mc-f5-3a-sort-direction" },
        ],
        explanation:
          "Setiap kali suhu ditukar kedudukan secara menaik (`43.3, 46.4, 51.3, 55.0`), nama negara pada indeks yang sama turut ditukar. Negara bersuhu paling rendah (`43.3`) ialah `\"Ghana\"` pada indeks `0`.",
      },
      {
        id: "f5-3.1.8-q05",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak umpukan nilai kepada tatasusunan menggunakan indeks di bawah. Apakah nilai yang dipaparkan?",
        code: `var markah = [];
markah[0] = 70;
markah[1] = 85;
markah[2] = markah[1] - markah[0];
document.write(markah[2]);`,
        accept: ["15"],
        traps: [
          { answer: "155", misconception: "mc-f5-3a-string-concat" },
          { answer: "85", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "`markah[1]` bernilai `85` dan `markah[0]` bernilai `70`, maka `markah[2] = 85 - 70 = 15`.",
      },
      {
        id: "f5-3.1.8-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak carian linear ke atas tatasusunan berikut. Apakah nombor indeks `i` yang dicetak apabila nilai `12` dijumpai?",
        code: `var no = [5, -1, 4, 12, 8];
for (var i = 0; i < no.length; i++) {
  if (no[i] == 12) {
    document.write(i);
  }
}`,
        accept: ["3"],
        traps: [
          { answer: "4", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "12", misconception: "mc-f5-3a-index-vs-value" },
        ],
        explanation:
          "Unsur `12` merupakan unsur ke-4 dalam senarai tetapi berada pada indeks `3` kerana indeks tatasusunan bermula daripada `0` (`0:5, 1:-1, 2:4, 3:12`).",
      },
      {
        id: "f5-3.1.8-q07",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Sebuah tatasusunan diisytiharkan dengan 7 nilai ketinggian pelajar: `var tinggi = [152, 160, 158, 165, 170, 155, 162];`. Apakah **indeks sah yang terakhir** bagi tatasusunan `tinggi`?",
        accept: ["6"],
        traps: [
          { answer: "7", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "162", misconception: "mc-f5-3a-index-vs-value" },
        ],
        explanation:
          "Bagi tatasusunan yang mempunyai `7` unsur (`tinggi.length == 7`), indeks bermula daripada `0` hingga `length - 1`, maka indeks terakhir ialah `6`.",
      },
      {
        id: "f5-3.1.8-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berdasarkan Soalan 8 Latihan Pengukuhan 3.1, sintaks manakah yang **BETUL** untuk mengisytiharkan tatasusunan `nilaiPH` dengan nilai awalan `3, 1, 2, 1, 0` dalam JavaScript?",
        options: [
          { id: "a", text: "var nilaiPH = [3, 1, 2, 1, 0];" },
          { id: "b", text: "var nilaiPH = {3, 1, 2, 1, 0};" },
          { id: "c", text: "int[] nilaiPH = [3, 1, 2, 1, 0];" },
          { id: "d", text: "array nilaiPH = (3, 1, 2, 1, 0);" },
        ],
        answer: "a",
        explanation:
          "Dalam JavaScript, tatasusunan diisytiharkan menggunakan kata kunci `var` (atau `const`) diikuti kurungan siku `[unsur1, unsur2, ...]`.",
      },
      {
        id: "f5-3.1.8-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku apabila pernyataan `document.write(no);` dilaksanakan ke atas `var no = [5, -1, 4];` tanpa menyatakan sebarang indeks?",
        options: [
          { id: "a", text: "Kesemua nilai dalam tatasusunan dipaparkan dipisahkan dengan koma iaitu 5,-1,4" },
          { id: "b", text: "Hanya nilai pertama iaitu 5 sahaja dipaparkan", misconception: "mc-f5-3a-array-one-indexed" },
          { id: "c", text: "Hanya bilangan unsur iaitu 3 dipaparkan" },
          { id: "d", text: "Atur cara terhenti dengan ralat sintaks kerana indeks wajib ditulis" },
        ],
        answer: "a",
        explanation:
          "Mengikut Bab 3.1.8 buku teks, memanggil nama pemboleh ubah tatasusunan sahaja dalam `document.write(no)` akan memaparkan keseluruhan senarai nilai dalam tatasusunan tersebut.",
      },
      {
        id: "f5-3.1.8-q10",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Seorang murid menulis gelung `for (i = 0; i <= no.length; i++)` untuk memaparkan semua unsur `var no = [10, 20, 30];`. Apakah kesilapan logik pada syarat gelung tersebut?",
        options: [
          {
            id: "a",
            text: "Syarat <= menyebabkan gelung mencapai no[3] yang bernilai undefined",
          },
          {
            id: "b",
            text: "Nilai awal i sepatutnya dimulakan pada 1 dan bukannya 0",
            misconception: "mc-f5-3a-array-one-indexed",
          },
          {
            id: "c",
            text: "Sifat no.length tidak boleh digunakan di dalam syarat gelung for",
          },
          {
            id: "d",
            text: "Kemas kini pembilang sepatutnya ditulis sebagai i-- untuk membaca dari kiri ke kanan",
          },
        ],
        answer: "a",
        explanation:
          "Apabila `no.length` ialah `3`, indeks yang wujud hanyalah `0, 1, 2`. Syarat yang betul ialah `i < no.length` (atau `i <= no.length - 1`).",
      },
      {
        id: "f5-3.1.8-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Contoh 42 (mengisih suhu berserta nama negara), mengapakah blok `if (suhu[j] > suhu[j+1])` turut menukar kedudukan `negara[j]` dan `negara[j+1]` menggunakan `sementara2`?",
        options: [
          {
            id: "a",
            text: "Supaya setiap nama negara kekal sepadan dengan nilai suhunya selepas suhu disusun",
          },
          {
            id: "b",
            text: "Supaya nama-nama negara disusun mengikut urutan abjad A hingga Z tanpa mengira suhu",
            misconception: "mc-f5-3a-sort-direction",
          },
          {
            id: "c",
            text: "Kerana JavaScript melarang penggunaan satu tatasusunan sahaja dalam gelung bersarang",
          },
          {
            id: "d",
            text: "Untuk menggabungkan tatasusunan negara dan suhu menjadi satu rentetan panjang yang dipaparkan",
          },
        ],
        answer: "a",
        explanation:
          "`negara[]` dan `suhu[]` ialah tatasusunan selari; jika kedudukan `suhu` ditukar tanpa menukar `negara` pada indeks yang sama, nilai suhu akan berpasangan dengan negara yang salah. Susunan negara mengikut suhu, bukan abjad, dan kedua-dua tatasusunan tidak digabungkan.",
      },
      {
        id: "f5-3.1.8-q12",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Pengguna menaip angka `4` dan kemudian `6` pada dua kotak `prompt` di bawah. Apakah output yang terhasil dan mengapa?",
        code: `var no = [];
no[0] = prompt("Nombor pertama:");
no[1] = prompt("Nombor kedua:");
document.write(no[0] + no[1]);`,
        options: [
          {
            id: "a",
            text: "46, kerana prompt() memulangkan String dan + menyambung rentetan",
          },
          {
            id: "b",
            text: "10, kerana tatasusunan menukarkan semua input kepada integer secara automatik",
            misconception: "mc-f5-3a-string-concat",
          },
          {
            id: "c",
            text: "4,6 kerana operator + mencetak semua unsur tatasusunan dipisahkan koma",
          },
          {
            id: "d",
            text: "NaN kerana rentetan tidak boleh disimpan di dalam tatasusunan",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa `parseInt()` atau `parseFloat()`, `no[0]` menyimpan `\"4\"` dan `no[1]` menyimpan `\"6\"`, maka `\"4\" + \"6\"` menghasilkan penyambungan rentetan `\"46\"`. Tatasusunan tidak menukar input kepada integer, dan rentetan boleh disimpan dalam tatasusunan, jadi output bukan `10`, `4,6` atau `NaN`.",
      },
    ],
  },

  // =========================================================================
  // 9. f5-3.1.9 — Menghasilkan Atur Cara Interaktif JavaScript
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items
  // =========================================================================
  {
    id: "f5-3.1.9",
    code: "3.1.9",
    title: "Creating Interactive JavaScript Programs (Atur Cara Interaktif JavaScript)",
    titleMs: "Menghasilkan Atur Cara Interaktif JavaScript",
    game: "code-complete",
    objective:
      "Melengkapkan dan membina atur cara web interaktif menggunakan tag <button>, <form>, pautan <a>, peristiwa onclick, tatasusunan, struktur kawalan dan subatur cara.",
    draw: 9,
    items: [
      {
        id: "f5-3.1.9-q01",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Lengkapkan nama atribut peristiwa (`____`) pada tag `<button>` supaya subatur cara `FungsiMath()` dilaksanakan apabila pengguna mengklik butang tersebut (Latihan Pengukuhan Soalan 9).",
        code: `<button ____="FungsiMath()">Kiraan Matematik</button>`,
        accept: ["onclick"],
        placeholder: "Atribut peristiwa...",
        traps: [
          { answer: "click", misconception: "mc-f5-3a-onclick-syntax" },
          { answer: "onpress", misconception: "mc-f5-3a-onclick-syntax" },
          { answer: "action", misconception: "mc-f5-3a-onclick-syntax" },
        ],
        explanation:
          "Atribut peristiwa HTML `onclick` pada tag `<button>` digunakan untuk memanggil arahan atau subatur cara JavaScript sebaik sahaja butang diklik.",
      },
      {
        id: "f5-3.1.9-q02",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Berdasarkan Soalan 9 Latihan Pengukuhan 3.1, apakah nilai `y` yang dipaparkan apabila pengguna mengklik butang **Kiraan Matematik**?",
        code: `<button onclick="FungsiMath()">Kiraan Matematik</button>
<script>
function FungsiMath() {
  var y, m = 2, x = 10, c = 3;
  y = m * x + c;
  document.write(y);
}
</script>`,
        accept: ["23"],
        traps: [
          { answer: "26", misconception: "mc-f5-3a-assign-vs-equal" },
          { answer: "15", misconception: "mc-f5-3a-assign-vs-equal" },
        ],
        explanation:
          "Apabila butang diklik, `FungsiMath()` mengira `y = 2 * 10 + 3 = 20 + 3 = 23` dan memaparkan `23`.",
      },
      {
        id: "f5-3.1.9-q03",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Lengkapkan nama tag HTML (`____`) yang digunakan untuk menghasilkan borang bagi mengumpul input teks dan butang hantar daripada pengguna (Contoh 44).",
        code: `<____ action="action_page.php">
  Nama: <input type="text" name="namapengguna" value="">
  <input type="submit" value="Hantar">
</____>`,
        accept: ["form"],
        placeholder: "Nama tag HTML...",
        traps: [
          { answer: "button", misconception: "mc-f5-3a-onclick-syntax" },
          { answer: "input", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        explanation:
          "Tag HTML `<form>...</form>` menghasilkan borang yang mengumpulkan medan input pengguna seperti `type=\"text\"` dan butang `type=\"submit\"`.",
      },
      {
        id: "f5-3.1.9-q04",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Contoh 44, apakah nilai atribut `type` (`type=\"____\"`) pada elemen `<input>` bagi menghasilkan butang **Hantar** yang menghantar data borang ke halaman `action`?",
        code: `<form action="action_page.php">
  Nama: <input type="text" name="namapengguna">
  <input type="____" value="Hantar">
</form>`,
        accept: ["submit"],
        placeholder: "Jenis input...",
        traps: [
          { answer: "send", misconception: "mc-f5-3a-onclick-syntax" },
          { answer: "text", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        explanation:
          "Elemen `<input type=\"submit\" value=\"Hantar\">` menghasilkan butang penghantaran borang kepada fail pemproses yang dinyatakan dalam atribut `action`.",
      },
      {
        id: "f5-3.1.9-q05",
        kind: "input",
        skill: "apply",
        inputMode: "text",
        prompt:
          "Dalam Contoh 48, pautan `<a href=\"javascript:lamanWeb()\">` memanggil fungsi yang membuka URL dalam tetingkap pelayar baharu bersaiz `400x300`. Lengkapkan kaedah objek `window` tersebut (`window.____`).",
        code: `function lamanWeb() {
  window.____("https://www.mohe.gov.my/en/", "jav", "width=400,height=300,resizable=yes");
}`,
        accept: ["open"],
        placeholder: "Nama kaedah...",
        traps: [
          { answer: "alert", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "link", misconception: "mc-f5-3a-onclick-syntax" },
        ],
        explanation:
          "Fungsi `window.open()` membuka satu tetingkap atau tab pelayar baharu dan memuatkan sumber URL mengikut spesifikasi lebar dan tinggi yang ditetapkan.",
      },
      {
        id: "f5-3.1.9-q06",
        kind: "input",
        skill: "trace",
        inputMode: "text",
        prompt:
          "Berdasarkan atur cara yang diubah suai daripada Contoh 46 (subatur cara memanggil subatur cara lain), apabila pengguna mengklik butang **Selepas Isih**, apakah urutan nombor yang dipaparkan (dipisahkan dengan koma tanpa ruang, contoh `9,8,7`)?",
        code: `<button onclick="selepasIsih()">Selepas Isih</button>
<script>
function selepasIsih() {
  var no = [4, 1, 3, 2];
  isihanBuih(no, no.length);
}
function isihanBuih(no, panjang) {
  for (var i = 0; i < panjang - 1; i++) {
    for (var j = 0; j < panjang - i - 1; j++) {
      if (no[j] > no[j + 1]) {
        tukarKedudukan(no, j, j + 1);
      }
    }
  }
  document.write(no);
}
function tukarKedudukan(no, a, b) {
  var sementara = no[a];
  no[a] = no[b];
  no[b] = sementara;
}
</script>`,
        accept: ["1,2,3,4"],
        traps: [
          { answer: "4,3,2,1", misconception: "mc-f5-3a-sort-direction" },
          { answer: "4,1,3,2", misconception: "mc-f5-3a-onclick-syntax" },
        ],
        explanation:
          "Klik butang memanggil `selepasIsih()`, yang menghantar `[4, 1, 3, 2]` ke `isihanBuih()`, yang seterusnya memanggil `tukarKedudukan()` untuk mengisih secara menaik menjadi `1,2,3,4`.",
      },
      {
        id: "f5-3.1.9-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Manakah antara kod HTML berikut yang **BETUL** untuk memaparkan kotak pop-up `Hai!` sebaik sahaja pengguna mengklik butang **Klik Sini** (Contoh 43)?",
        options: [
          { id: "a", text: "<button onclick=\"window.alert('Hai!')\">Klik Sini</button>" },
          { id: "b", text: "<button onclick=\"window.alert\">Klik Sini</button>", misconception: "mc-f5-3a-onclick-syntax" },
          { id: "c", text: "<button href=\"window.alert('Hai!')\">Klik Sini</button>", misconception: "mc-f5-3a-onclick-syntax" },
          { id: "d", text: "<script onclick=\"Hai!\">Klik Sini</script>", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        answer: "a",
        explanation:
          "Tag `<button>` menggunakan atribut `onclick` yang mengandungi pernyataan JavaScript lengkap `window.alert('Hai!')` termasuk tanda kurungan dan argumen.",
      },
      {
        id: "f5-3.1.9-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah pautan hiperteks `<a>` boleh memanggil subatur cara JavaScript `lamanWeb()` apabila pengguna mengklik imej logo di dalamnya (Contoh 49)?",
        options: [
          {
            id: "a",
            text: "<a href=\"javascript:lamanWeb()\"><img src=\"logo.png\" border=\"0\"></a>",
          },
          {
            id: "b",
            text: "<a onclick=\"lamanWeb\"><img src=\"logo.png\" border=\"0\"></a>",
            misconception: "mc-f5-3a-onclick-syntax",
          },
          {
            id: "c",
            text: "<img action=\"javascript:lamanWeb()\" href=\"logo.png\" border=\"0\">",
            misconception: "mc-f5-3a-onclick-syntax",
          },
          {
            id: "d",
            text: "<a style=\"javascript:lamanWeb()\"><img src=\"logo.png\" border=\"0\"></a>",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
        ],
        answer: "a",
        explanation:
          "Skema `href=\"javascript:lamanWeb()\"` pada tag `<a>` membolehkan klik pada teks atau elemen `<img src=\"...\">` di dalamnya melaksanakan subatur cara JavaScript `lamanWeb()`.",
      },
      {
        id: "f5-3.1.9-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Contoh 46, atur cara interaktif dibahagikan kepada tiga fungsi berasingan: `selepasIsih()`, `isihanBuih()`, dan `tukarKedudukan()`. Apakah kelebihan reka bentuk ini?",
        options: [
          {
            id: "a",
            text: "Setiap subatur cara mempunyai tugas khusus, mudah diuji dan boleh dipanggil semula",
          },
          {
            id: "b",
            text: "Ia membolehkan JavaScript mencapai pangkalan data pelayan tanpa menggunakan PHP",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c",
            text: "Ia mengelakkan penggunaan sebarang pemboleh ubah atau tatasusunan dalam memori",
          },
          {
            id: "d",
            text: "Pelayar web hanya boleh melaksanakan gelung for jika diletakkan dalam tiga tag <script> berbeza",
          },
        ],
        answer: "a",
        explanation:
          "Memecahkan tugas kepada subatur cara yang memanggil subatur cara lain menjadikan kod modular, mengelakkan pengulangan kod, dan memudahkan penyelenggaraan. Subatur cara tidak memberi capaian pangkalan data pelayan, masih menggunakan pemboleh ubah dan tatasusunan, dan gelung `for` boleh berjalan dalam satu tag `<script>`.",
      },
      {
        id: "f5-3.1.9-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod berikut bagi membina laman web interaktif yang memaparkan senarai markah apabila butang **Papar Markah** diklik (mengikut struktur Contoh 45).",
        steps: [
          { id: "s1", text: "<html><body>" },
          { id: "s2", text: "<button onclick=\"paparMarkah()\">Papar Markah</button>" },
          { id: "s3", text: "<script>" },
          { id: "s4", text: "function paparMarkah() {" },
          { id: "s5", text: "  var markah = [82, 90, 76]; document.write(markah);" },
          { id: "s6", text: "} </script></body></html>" },
        ],
        misconception: "mc-f5-3a-onclick-syntax",
        explanation:
          "Butang `<button onclick=\"paparMarkah()\">` diletakkan dalam `<body>` dan dihubungkan kepada definisi `function paparMarkah()` di dalam blok `<script>`.",
      },
      {
        id: "f5-3.1.9-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran tindakan apabila pengguna berinteraksi dengan atur cara Contoh 46 (butang `Selepas Isih` yang memanggil rantaian subatur cara).",
        steps: [
          { id: "s1", text: "Pengguna mengklik butang HTML <button onclick=\"selepasIsih()\">Selepas Isih</button>" },
          { id: "s2", text: "Peristiwa onclick mencetuskan panggilan kepada subatur cara selepasIsih()" },
          { id: "s3", text: "selepasIsih() mengisytiharkan tatasusunan no lalu memanggil isihanBuih()" },
          { id: "s4", text: "isihanBuih() membandingkan pasangan unsur dan memanggil tukarKedudukan() apabila no[j] > no[j + 1]" },
          { id: "s5", text: "Setelah semua gelung selesai, isihanBuih() memaparkan tatasusunan terisih melalui document.write(no)" },
        ],
        misconception: "mc-f5-3a-proc-vs-func",
        explanation:
          "Interaksi bermula daripada peristiwa `onclick` pada butang HTML, diikuti rantaian pemanggilan `selepasIsih()` → `isihanBuih()` → `tukarKedudukan()`, dan berakhir dengan paparan hasil.",
      },
    ],
  },

  // =========================================================================
  // 10. f5-3.1 — Cabaran Penguasaan 3.1: Bahasa Penskripan Klien (JavaScript)
  // boss: true, game: "escape-room", draw: 9, 11 mixed items
  // Mix: 2 mcq + 1 multi + 3 input + 2 bug + 1 order + 1 match + 1 sort = 11 items
  // =========================================================================
  {
    id: "f5-3.1",
    code: "3.1",
    title: "Mastery Challenge 3.1: Client-Side Scripting (Cabaran Penguasaan 3.1: JavaScript)",
    titleMs: "Cabaran Penguasaan 3.1: Bahasa Penskripan Klien (JavaScript)",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan konsep bahasa penskripan klien, algoritma & carta alir, jenis data, struktur kawalan, standard library, prosedur/fungsi, tatasusunan dan atur cara interaktif JavaScript.",
    draw: 9,
    items: [
      {
        id: "f5-3.1-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 1: Asingkan setiap pernyataan berikut kepada **Ciri/Tugas Penskripan Klien (JavaScript)** atau **Kekangan/Bukan Tugas Penskripan Klien**.",
        buckets: [
          { id: "boleh", label: "Tugas Bahasa Penskripan Klien" },
          { id: "tidak", label: "Bukan Tugas Penskripan Klien" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mengesahkan input borang pengguna di dalam pelayar web dengan pantas",
            bucket: "boleh",
          },
          {
            id: "c2",
            text: "Mengemas kini jumlah harga dalam shopping cart apabila kuantiti item berubah",
            bucket: "boleh",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c3",
            text: "Mencapai pangkalan data utama yang berada pada komputer pelayan web secara terus",
            bucket: "tidak",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c4",
            text: "Mengubah suai fail sistem dalaman yang tersimpan pada komputer pelayan web",
            bucket: "tidak",
            misconception: "mc-f5-3a-client-vs-server",
          },
          {
            id: "c5",
            text: "Dimuatkan secara implicit embedding melalui <script src=\"myScript.js\"></script>",
            bucket: "boleh",
          },
        ],
        explanation:
          "Penskripan klien memproses interaksi dan pengesahan input pada pelayar pengguna dengan pantas, tetapi tidak boleh mencapai pangkalan data atau sistem fail pelayan secara terus.",
      },
      {
        id: "f5-3.1-b02",
        kind: "match",
        skill: "understand",
        prompt:
          "Kunci 2: Padankan setiap algoritma atau konsep JavaScript dalam Bab 3.1 dengan mekanisme utamanya.",
        pairs: [
          {
            id: "p1",
            left: "Isihan buih (Bubble sort)",
            right: "Membandingkan pasangan unsur bersebelahan dan menukar kedudukan jika salah turutan",
          },
          {
            id: "p2",
            left: "Isihan pilih (Selection sort)",
            right: "Mencari indeks unsur terkecil (min) dalam baki senarai sebelum menukar kedudukan",
          },
          {
            id: "p3",
            left: "Carian perduaan (Binary search)",
            right: "Menyemak unsur di indeksTengah pada senarai yang telah diisih dan membahagi dua julat carian",
          },
          {
            id: "p4",
            left: "Giliran (Queue - FIFO)",
            right: "Memasukkan data baharu dan mengeluarkan nilai paling awal menggunakan push() & shift()",
          },
          {
            id: "p5",
            left: "Standard library (math.js / date.js)",
            right: "Koleksi fungsi sedia guna yang dipanggil tanpa perlu menulis semula algoritma dalamannya",
          },
        ],
        explanation:
          "Setiap algoritma mempunyai ciri unik: isihan buih membandingkan jiran bersebelahan, isihan pilih menjejak indeks `min`, carian perduaan membahagi dua senarai terisih, dan queue mematuhi prinsip FIFO.",
      },
      {
        id: "f5-3.1-b03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 3: Atur cara **isihan pilih (*selection sort*)** di bawah sepatutnya mengisih senarai `pensil` secara menaik menjadi `[1, 1, 2, 3, 3]`, tetapi memaparkan `[1, 1, 1, 1, 1]`. Tekan baris yang mempunyai ralat logik.",
        lines: [
          "var pensil = [2, 1, 3, 3, 1], i, j, min;",
          "var bilPensil = pensil.length;",
          "for (i = 0; i < bilPensil - 1; i++) {",
          "  min = i;",
          "  for (j = i + 1; j < bilPensil; j++) {",
          "    if (pensil[j] < pensil[min]) { min = j; }",
          "  }",
          "  if (min != i) {",
          "    pensil[i] = pensil[min]; pensil[min] = pensil[i];",
          "  }",
          "}",
        ],
        answer: 8,
        lineTraps: {
          "3": "mc-f5-3a-max-min-init",
          "5": "mc-f5-3a-sort-direction",
        },
        explanation:
          "Pada baris ke-9, `pensil[i] = pensil[min]` menindih nilai asal `pensil[i]` sebelum nilai itu sempat disalin ke `pensil[min]`, jadi kedua-dua kedudukan menerima nilai terkecil dan senarai menjadi `[1, 1, 1, 1, 1]`. Pertukaran yang betul memerlukan pemboleh ubah sementara: `sementara = pensil[i]; pensil[i] = pensil[min]; pensil[min] = sementara;`.",
      },
      {
        id: "f5-3.1-b04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 4: Atur cara interaktif di bawah sepatutnya mengira dan memaparkan purata harga menggunakan **fungsi** `KiraPurata()`, tetapi memaparkan `undefined`. Tekan baris yang mempunyai kesilapan.",
        lines: [
          "<button onclick=\"papar()\">Kira Purata</button>",
          "<script>",
          "function KiraPurata(senaraiHarga) {",
          "  var i, bil = senaraiHarga.length, jumlah = 0;",
          "  for (i = 0; i < bil; i++) {",
          "    jumlah = jumlah + senaraiHarga[i];",
          "  }",
          "  var purata = jumlah / bil;",
          "  return;",
          "}",
          "function papar() {",
          "  document.write(KiraPurata([10, 20, 30]));",
          "}",
          "</script>",
        ],
        answer: 8,
        lineTraps: {
          "0": "mc-f5-3a-onclick-syntax",
          "4": "mc-f5-3a-array-one-indexed",
          "11": "mc-f5-3a-proc-vs-func",
        },
        explanation:
          "Fungsi `KiraPurata()` mengira `purata` dengan betul pada baris ke-8, tetapi baris ke-9 `return;` tidak memulangkan sebarang nilai, jadi fungsi memulangkan `undefined`. Baris ke-9 sepatutnya `return purata;` supaya `document.write(KiraPurata([10, 20, 30]))` memaparkan nilai `20`.",
      },
      {
        id: "f5-3.1-b05",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 5: Jejak atur cara lengkap yang menggabungkan pemalar, tatasusunan, gelung `for`, syarat pilihan, dan fungsi di bawah. Apakah nilai yang dipaparkan?",
        code: `const HAD_LULUS = 50;
var markahMurid = [42, 65, 80, 39, 50, 91];

function kiraBilLulus(senarai) {
  var bil = 0;
  for (var i = 0; i < senarai.length; i++) {
    if (senarai[i] >= HAD_LULUS) {
      bil++;
    }
  }
  return bil;
}
document.write(kiraBilLulus(markahMurid));`,
        accept: ["4"],
        traps: [
          { answer: "3", misconception: "mc-f5-3a-assign-vs-equal" },
          { answer: "6", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation:
          "Syarat `senarai[i] >= 50` dipenuhi oleh empat markah: `65`, `80`, `50` (kerana `>=` termasuk `50`), dan `91`. Fungsi memulangkan `4`.",
      },
      {
        id: "f5-3.1-b06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 6: Jejak carian perduaan (*binary search*) berikut. Berapa kalikah badan gelung `while` dilaksanakan sehingga `noCarian` dijumpai?",
        code: `var data = [56, 71, 96, 186, 205];
var noCarian = 186;
var indeksAwal = 0, indeksAkhir = data.length - 1;
var indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2);
var kiraanGelung = 0;

while (data[indeksTengah] != noCarian && indeksAwal < indeksAkhir) {
  kiraanGelung++;
  if (data[indeksTengah] > noCarian) {
    indeksAkhir = indeksTengah - 1;
  } else {
    indeksAwal = indeksTengah + 1;
  }
  indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2);
}
document.write(kiraanGelung);`,
        accept: ["1"],
        traps: [
          { answer: "2", misconception: "mc-f5-3a-binary-unsorted" },
          { answer: "3", misconception: "mc-f5-3a-array-one-indexed" },
          { answer: "4", misconception: "mc-f5-3a-binary-unsorted" },
        ],
        explanation:
          "Mula-mula `indeksAwal = 0, indeksAkhir = 4, indeksTengah = 2` (`data[2] = 96 != 186`). Dalam pusingan ke-1 (`kiraanGelung = 1`), kerana `96 < 186`, `indeksAwal` menjadi `3`, dan `indeksTengah = Math.floor((4 + 3) / 2) = 3`. Kini `data[3] == 186`, maka syarat `while` bernilai `false` dan gelung tamat selepas `1` ulangan.",
      },
      {
        id: "f5-3.1-b07",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Kunci 7: Jejak gabungan operasi giliran (*queue*) dan pustaka `math.js` di bawah. Apakah output akhir yang dicetak?",
        code: `var giliran = [];
giliran.push(9);
giliran.push(4);
giliran.push(2);
var pertama = giliran.shift();
var kedua = giliran.shift();
document.write(math.pow(math.sqrt(pertama), kedua));`,
        accept: ["81"],
        traps: [
          { answer: "12", misconception: "mc-f5-3a-stdlib-reinvent" },
          { answer: "16", misconception: "mc-f5-3a-queue-lifo" },
        ],
        explanation:
          "Mengikut prinsip FIFO `push` + `shift`, `pertama = 9` dan `kedua = 4`. Nilai `math.sqrt(9)` ialah `3`, dan `math.pow(3, 4)` ialah `3⁴ = 81`.",
      },
      {
        id: "f5-3.1-b08",
        kind: "order",
        skill: "apply",
        prompt:
          "Kunci 8: Susun semula baris kod bagi membentuk fungsi `cariMaksimum(senarai)` yang memulangkan nilai terbesar dalam sebuah tatasusunan nombor positif.",
        steps: [
          { id: "s1", text: "function cariMaksimum(senarai) {" },
          { id: "s2", text: "  var maks = -1, bil = senarai.length;" },
          { id: "s3", text: "  for (var i = 0; i < bil; i++) {" },
          { id: "s4", text: "    if (senarai[i] > maks) { maks = senarai[i]; }" },
          { id: "s5", text: "  }" },
          { id: "s6", text: "  return maks; }" },
        ],
        misconception: "mc-f5-3a-max-min-init",
        explanation:
          "Fungsi memulakan `maks = -1`, mengulang dari indeks `0` hingga `bil - 1` untuk mengemas kini `maks` setiap kali `senarai[i] > maks`, dan akhirnya memulangkan `maks` menggunakan `return`.",
      },
      {
        id: "f5-3.1-b09",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 9: Pilih **TIGA** pernyataan yang **BENAR** mengenai tatasusunan, pemalar dan struktur kawalan dalam JavaScript.",
        options: [
          { id: "a", text: "Indeks pertama tatasusunan ialah 0 dan indeks terakhir ialah namaTatasusunan.length - 1" },
          { id: "b", text: "Gelung do...while melaksanakan blok pernyataannya sekurang-kurangnya sekali walaupun syarat awal bernilai false" },
          { id: "c", text: "Kata kunci const mengisytiharkan pemalar yang nilainya tidak boleh diubah sepanjang pelaksanaan atur cara" },
          {
            id: "d",
            text: "Kata kunci continue menamatkan keseluruhan gelung for dengan serta-merta seperti break",
            misconception: "mc-f5-3a-break-vs-continue",
          },
          {
            id: "e",
            text: "Kotak prompt() memulangkan nilai berjenis integer secara automatik tanpa memerlukan parseInt()",
            misconception: "mc-f5-3a-string-concat",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Tatasusunan JavaScript berindeks sifar (`0` hingga `length - 1`), `do...while` menyemak syarat selepas iterasi pertama, dan `const` menetapkan pemalar tetap.",
      },
      {
        id: "f5-3.1-b10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Kunci 10: Berdasarkan prosedur `MAJLISMAKAN` dalam Soalan 6 Latihan Pengukuhan 3.1, apakah jumlah kos (`jumlahKos`) yang dipaparkan apabila `MAJLISMAKAN(\"Akuan Sdn Bhd\", 2, 220);` dipanggil?",
        code: `function MAJLISMAKAN(namaOrganisasi, menu, bilTetamu) {
  var kos, jumlahKos;
  if (menu == 1)
    kos = 15.00;
  else if (menu == 2)
    kos = 20.00;
  jumlahKos = kos * bilTetamu;
  document.write(jumlahKos);
}`,
        options: [
          { id: "a", text: "4400" },
          { id: "b", text: "3300" },
          { id: "c", text: "440", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "d", text: "undefined", misconception: "mc-f5-3a-proc-vs-func" },
        ],
        answer: "a",
        explanation:
          "Parameter `menu` bernilai `2` (Ayam), menetapkan `kos = 20.00`. Dengan `bilTetamu = 220`, nilai `jumlahKos = 20.00 * 220 = 4400` dicetak terus oleh `document.write()` di dalam prosedur. Nilai `3300` terhasil jika harga menu 1 (`15.00`) digunakan.",
      },
      {
        id: "f5-3.1-b11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 11: Sebuah borang pendaftaran kelab sekolah memerlukan semakan segera supaya medan nombor kad pengenalan mengandungi tepat 12 digit sebaik sahaja murid menekan butang **Semak**, sebelum sebarang data dihantar ke pelayan. Pendekatan manakah yang paling cekap?",
        options: [
          {
            id: "a",
            text: "Fungsi JavaScript klien dipanggil melalui onclick untuk menyemak .length input dan memaparkan window.alert() jika bukan 12",
          },
          {
            id: "b",
            text: "Menggunakan CSS <style> sahaja untuk mengira bilangan digit dalam medan dan memaparkan kotak dialog ralat kepada murid",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "c",
            text: "Menulis kod HTML statik tanpa sebarang bahasa penskripan kerana tag <p> boleh mengesahkan panjang teks yang dimasukkan",
            misconception: "mc-f5-3a-html-css-vs-js",
          },
          {
            id: "d",
            text: "Menghantar borang ke pelayan dahulu, kemudian skrip pelayan menyemak panjang nombor kad pengenalan dan memulangkan halaman ralat",
            misconception: "mc-f5-3a-client-vs-server",
          },
        ],
        answer: "a",
        explanation:
          "Pengesahan input borang secara segera pada pelayar web menggunakan fungsi JavaScript klien dan peristiwa `onclick` memberikan maklum balas pantas tanpa membebankan komputer pelayan. Semakan oleh skrip pelayan hanya berlaku selepas data dihantar, jadi ia tidak memenuhi syarat soalan, manakala CSS dan HTML statik tidak boleh mengira panjang input.",
      },
    ],
  },
];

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
      {
        id: "f5-3.1.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah **HTML** (Hypertext Markup Language)?",
        options: [
          { id: "a", text: "Bahasa penskripan yang dilaksanakan oleh pelayan web sahaja" },
          { id: "b", text: "Bahasa markup standard untuk mereka bentuk laman web" },
          { id: "c", text: "Program bergrafik yang digunakan untuk melayari Internet" },
          { id: "d", text: "Tempat menyimpan data yang diminta oleh klien" },
        ],
        answer: "b",
        explanation: "HTML ialah bahasa markup standard yang digunakan oleh pereka web untuk mereka bentuk laman web. Program untuk melayari web ialah pelayar, dan tempat menyimpan data ialah pangkalan data.",
      },
      {
        id: "f5-3.1.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam elemen HTML di bawah, apakah `href=\"https://www.mohe.gov.my/en/\"` dan di manakah ia ditempatkan?",
        code: "<a href=\"https://www.mohe.gov.my/en/\">Laman Web KPT Malaysia</a>",
        options: [
          { id: "a", text: "Atribut yang memberi maklumat tambahan, di dalam close tag" },
          { id: "b", text: "Kandungan yang dipaparkan kepada pelawat, di antara dua tag" },
          { id: "c", text: "Tag penutup yang menamatkan elemen, di hujung baris" },
          { id: "d", text: "Atribut yang memberi maklumat tambahan, di dalam start tag" },
        ],
        answer: "d",
        explanation: "Atribut mengandungi maklumat tambahan bagi elemen HTML dan biasanya ditempatkan di start tag. Kandungan yang dipaparkan di sini ialah teks Laman Web KPT Malaysia.",
      },
      {
        id: "f5-3.1.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Situasi manakah menunjukkan **interaksi** klien dengan laman web?",
        options: [
          { id: "a", text: "Pengguna memohon jadual bas daripada laman web" },
          { id: "b", text: "Pereka web menukar warna tajuk menggunakan CSS" },
          { id: "c", text: "Pentadbir memadam fail lama di dalam komputernya sendiri" },
          { id: "d", text: "Juruteknik memasang kabel rangkaian di pejabat" },
        ],
        answer: "a",
        explanation: "Interaksi merujuk permohonan untuk mendapatkan sesuatu maklumat daripada laman web. Memohon jadual bas daripada laman web ialah permohonan seperti itu.",
      },
      {
        id: "f5-3.1.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Pemilik sebuah kedai mahu mengemas kini kandungan laman webnya dengan mudah setiap hari. Laman web manakah yang sesuai?",
        options: [
          { id: "a", text: "Laman web statik, dibina menggunakan HTML sahaja" },
          { id: "b", text: "Laman web dinamik, dibina menggunakan HTML sahaja tanpa skrip" },
          { id: "c", text: "Laman web dinamik, dibina menggunakan penskripan pelayan" },
          { id: "d", text: "Laman web statik, dibina menggunakan penskripan pelayan" },
        ],
        answer: "c",
        explanation: "Laman web dinamik dibina menggunakan penskripan pelayan seperti ASP atau PHP. Pemilik laman web boleh mengemas kini kandungannya dengan mudah.",
      },
      {
        id: "f5-3.1.1-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah nama bagi sebahagian kecil program yang dilaksanakan berdasarkan interaksi pengguna dengan laman web?",
        options: [
          { id: "a", text: "Pangkalan data" },
          { id: "b", text: "Atribut nilai" },
          { id: "c", text: "Close tag" },
          { id: "d", text: "Penskripan" },
        ],
        answer: "d",
        explanation: "Penskripan ialah sebahagian kecil program yang dilaksanakan berdasarkan interaksi pengguna dengan laman web. Ia terdapat di sebelah pelanggan dan di sebelah pelayan.",
      },
      {
        id: "f5-3.1.1-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Seorang pengguna menaip URL di pelayar web. Apakah urutan yang betul selepas itu?\n\n**P**: Pelayan melaksanakan penskripan pelayan\n**Q**: Pelayar memajukan URL kepada pelayan\n**R**: Pelayar melaksanakan penskripan klien\n**S**: Pelayan menghantar laman web kepada pelayar",
        options: [
          { id: "a", text: "Q, P, S, R" },
          { id: "b", text: "Q, R, P, S" },
          { id: "c", text: "P, Q, S, R" },
          { id: "d", text: "Q, S, P, R" },
        ],
        answer: "a",
        explanation: "Pelayar memajukan URL (Q), pelayan melaksanakan penskripan pelayan (P), pelayan menghantar laman web (S), dan akhirnya pelayar melaksanakan penskripan klien (R) untuk dibaca oleh pengguna.",
      },
      {
        id: "f5-3.1.1-q17",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap pernyataan kepada **kelebihan** bahasa penskripan klien atau **bukan** kelebihannya.",
        buckets: [
          { id: "ya", label: "Kelebihan" },
          { id: "tidak", label: "Bukan kelebihan" },
        ],
        cards: [
          { id: "c1", text: "Laman web menjadi lebih interaktif", bucket: "ya" },
          { id: "c2", text: "Pembangun web dapat menentukan reka bentuk dan ciri-ciri web", bucket: "ya" },
          { id: "c3", text: "Kebolehgunaan web meningkat bagi pelayar yang menyokong pelbagai bahasa penskripan klien", bucket: "ya" },
          { id: "c4", text: "Dapat mencapai fail sistem yang terdapat pada pelayan web", bucket: "tidak", misconception: "mc-f5-3a-client-vs-server" },
          { id: "c5", text: "Dapat mengemas kini pangkalan data di sebelah pelayan", bucket: "tidak", misconception: "mc-f5-3a-client-vs-server" },
          { id: "c6", text: "Setiap tugas mesti dihantar kepada pelayan dahulu", bucket: "tidak" },
        ],
        explanation: "Penskripan klien menjadikan laman web lebih interaktif, memberi pembangun kawalan ke atas reka bentuk dan meningkatkan kebolehgunaan web. Ia tidak dapat mencapai pangkalan data atau fail sistem pelayan, dan tugasnya tidak melibatkan pelayan.",
      },
      {
        id: "f5-3.1.1-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah fail HTML tidak mengandungi sebarang skrip. Apakah yang dilakukan oleh pelayar web?",
        options: [
          { id: "a", text: "Meminta pelayan menulis skrip yang tiada itu" },
          { id: "b", text: "Memaparkan mesej ralat kerana skrip wajib ada" },
          { id: "c", text: "Menghasilkan laman web berdasarkan kod HTML itu" },
          { id: "d", text: "Menukar kod HTML itu kepada fail .js" },
        ],
        answer: "c",
        explanation: "Skrip tidak wajib. Jika HTML tidak mempunyai skrip, pelayar menghasilkan laman web berdasarkan kod HTML sahaja.",
      },
      {
        id: "f5-3.1.1-q19",
        kind: "sort",
        skill: "apply",
        prompt: "Siapakah yang melakukan setiap tindakan ini apabila laman web dibuka?",
        buckets: [
          { id: "pengguna", label: "Pengguna komputer" },
          { id: "pelayar", label: "Pelayar web" },
          { id: "pelayan", label: "Pelayan web" },
        ],
        cards: [
          { id: "c1", text: "Menaip URL laman web", bucket: "pengguna" },
          { id: "c2", text: "Memajukan URL untuk diproses", bucket: "pelayar" },
          { id: "c3", text: "Melaksanakan bahasa penskripan pelayan", bucket: "pelayan", misconception: "mc-f5-3a-client-vs-server" },
          { id: "c4", text: "Menghantar laman web yang spesifik berdasarkan URL", bucket: "pelayan" },
          { id: "c5", text: "Menterjemahkan kandungan HTML yang diterima", bucket: "pelayar" },
          { id: "c6", text: "Melaksanakan penskripan klien pada laman web itu", bucket: "pelayar", misconception: "mc-f5-3a-client-vs-server" },
        ],
        explanation: "Pengguna menaip URL dan pelayar memajukannya. Pelayan melaksanakan penskripan pelayan lalu menghantar laman web, kemudian pelayar menterjemahkan HTML dan melaksanakan penskripan klien.",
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
      {
        id: "f5-3.1.2-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah perpustakaan mengisih senarai 200 nama ahlinya mengikut abjad. Mengapakah pengisihan ini berguna?",
        options: [
          { id: "a", text: "Bilangan nama dalam senarai menjadi lebih sedikit" },
          { id: "b", text: "Pencarian lebih mudah dan paparan lebih kemas" },
          { id: "c", text: "Nama yang sama dibuang daripada senarai itu" },
          { id: "d", text: "Semua nama bertukar kepada data berjenis nombor" },
        ],
        answer: "b",
        explanation: "Suatu senarai diisih untuk memudahkan pencarian dan supaya paparannya lebih kemas. Pengisihan hanya mengubah susunan, bukan bilangan atau jenis data.",
      },
      {
        id: "f5-3.1.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang murid baharu mula belajar algoritma pengisihan. Apakah **kelebihan** isihan buih (*bubble sort*) kepadanya?",
        options: [
          { id: "a", text: "Tidak perlu membandingkan sebarang unsur" },
          { id: "b", text: "Lebih mudah dibina dan lebih mudah difahami" },
          { id: "c", text: "Paling sesuai untuk senarai yang sangat besar" },
          { id: "d", text: "Dapat mengisih tanpa menukar kedudukan unsur" },
        ],
        answer: "b",
        explanation: "Kelebihan isihan buih ialah algoritmanya lebih mudah dibina dan difahami. Ia tetap membandingkan unsur satu per satu, jadi ia tidak sesuai untuk senarai yang besar.",
      },
      {
        id: "f5-3.1.2-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Situasi manakah paling sesuai menggunakan isihan buih (*bubble sort*)?",
        options: [
          { id: "a", text: "Menyusun berjuta-juta rekod pelanggan sebuah bank" },
          { id: "b", text: "Menyusun data semua penduduk sebuah negara" },
          { id: "c", text: "Menyusun semua pesanan kedai dalam talian yang besar" },
          { id: "d", text: "Menyusun lapan buah buku di rak yang kecil" },
        ],
        answer: "d",
        explanation: "Isihan buih membandingkan unsur satu per satu sehingga akhir senarai. Oleh itu, ia sesuai apabila bilangan unsur kecil dan untuk tujuan pembelajaran, bukan untuk aplikasi sebenar yang besar.",
      },
      {
        id: "f5-3.1.2-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Guru mahu menyusun 12 orang murid mengikut ketinggian sewaktu beratur di dalam kelas. Mengapakah isihan pilih (*selection sort*) sesuai digunakan?",
        options: [
          { id: "a", text: "Bilangan unsur yang perlu diisih adalah kecil" },
          { id: "b", text: "Senarai ketinggian murid itu telah diisih" },
          { id: "c", text: "Ketinggian murid ialah data berjenis Boolean" },
          { id: "d", text: "Isihan pilih tidak perlu membandingkan unsur" },
        ],
        answer: "a",
        explanation: "Isihan pilih sesuai digunakan apabila bilangan unsur adalah kecil, contohnya menyusun murid sebuah kelas mengikut ketinggian. Isihan ini tetap membandingkan unsur.",
      },
      {
        id: "f5-3.1.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Isihan pilih (*selection sort*) digunakan untuk menyusun markah secara **menurun**. Setiap unsur yang dirujuk dibandingkan dengan unsur manakah?",
        options: [
          { id: "a", text: "Unsur terkecil, sama ada unsur dirujuk lebih besar", misconception: "mc-f5-3a-sort-direction" },
          { id: "b", text: "Unsur di tengah, sama ada nilainya sama dengan unsur dirujuk" },
          { id: "c", text: "Unsur terbesar, sama ada unsur dirujuk lebih kecil" },
          { id: "d", text: "Unsur di sebelahnya, sama ada kedua-duanya genap" },
        ],
        answer: "c",
        explanation: "Untuk turutan menurun, unsur dirujuk dibandingkan dengan unsur **terbesar** supaya nilai besar berada di depan. Perbandingan dengan unsur terkecil digunakan untuk turutan menaik.",
      },
      {
        id: "f5-3.1.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Pernyataan manakah menerangkan giliran (*queue*) dengan betul?",
        options: [
          { id: "a", text: "Struktur kawalan yang mengulang satu blok kod beberapa kali" },
          { id: "b", text: "Algoritma yang menyusun nilai secara menaik" },
          { id: "c", text: "Operator yang menggabungkan dua syarat Boolean" },
          { id: "d", text: "Struktur data linear yang mengumpul nilai secara teratur" },
        ],
        answer: "d",
        explanation: "Giliran ialah struktur data linear, iaitu pengumpukan nilai dalam ruang ingatan secara teratur. Ia menyimpan nilai mengikut urutan masuk dan tidak mengisih nilai.",
      },
      {
        id: "f5-3.1.2-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Di sebuah klinik, nama pesakit baharu dimasukkan ke dalam *queue*. Kemudian, nama pesakit terawal dibuang daripada *queue* kerana dia telah dipanggil. Apakah nama kedua-dua operasi ini mengikut urutan?",
        options: [
          { id: "a", text: "enqueue, kemudian dequeue" },
          { id: "b", text: "dequeue, kemudian enqueue" },
          { id: "c", text: "enqueue, kemudian enqueue" },
          { id: "d", text: "dequeue, kemudian dequeue" },
        ],
        answer: "a",
        explanation: "`enqueue` memasukkan data ke dalam queue, manakala `dequeue` membuang data lama daripada queue.",
      },
      {
        id: "f5-3.1.2-q18",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah **kelebihan** menggunakan fungsi `push()`, `shift()`, `unshift()` dan `pop()` untuk melaksanakan *queue*?",
        options: [
          { id: "a", text: "Sangat sesuai untuk queue yang mempunyai nilai yang banyak" },
          { id: "b", text: "Nilai lain tidak bergerak apabila shift() dipanggil" },
          { id: "c", text: "Mudah digunakan dengan hanya memanggil fungsinya" },
          { id: "d", text: "Nilai yang terakhir masuk dikeluarkan dahulu", misconception: "mc-f5-3a-queue-lifo" },
        ],
        answer: "c",
        explanation: "Keempat-empat fungsi ini mudah digunakan kerana pengatur cara hanya memanggilnya. Kekangannya ialah nilai perlu digerakkan setiap kali `shift()` dipanggil, jadi ia tidak sesuai untuk queue yang besar.",
      },
      {
        id: "f5-3.1.2-q19",
        kind: "order",
        skill: "apply",
        prompt: "Susun langkah carta alir untuk mencari suhu **maksimum** dalam senarai `suhu = [31, 35, 29]`.",
        steps: [
          { id: "s1", text: "Mula, tetapkan suhu = [31, 35, 29], suhuMaks = -1 dan i = 0" },
          { id: "s2", text: "Uji syarat ulangan: i < suhu.length?" },
          { id: "s3", text: "Jika BENAR, bandingkan: suhu[i] > suhuMaks?" },
          { id: "s4", text: "Jika lebih besar, tetapkan suhuMaks = suhu[i]" },
          { id: "s5", text: "Tetapkan i = i + 1 dan kembali kepada syarat ulangan" },
          { id: "s6", text: "Apabila syarat ulangan PALSU, paparkan suhuMaks dan Tamat" },
        ],
        explanation: "Nilai awal yang rendah (-1) diberi dahulu. Setiap suhu dibandingkan dengan `suhuMaks`, dan hasil akhir 35 dipaparkan hanya selepas semua suhu dirujuk.",
      },
      {
        id: "f5-3.1.2-q20",
        kind: "order",
        skill: "trace",
        prompt: "Susun langkah carta alir bagi *queue* yang menggunakan `unshift()` dan `pop()`. Ali tiba dahulu, diikuti oleh Bala, kemudian orang pertama dilayan.",
        steps: [
          { id: "s1", text: "Mula dan tetapkan queue kosong: barisan = []" },
          { id: "s2", text: "Laksanakan barisan.unshift(\"Ali\")" },
          { id: "s3", text: "Laksanakan barisan.unshift(\"Bala\")" },
          { id: "s4", text: "Paparkan barisan: Bala, Ali" },
          { id: "s5", text: "Laksanakan namaKeluar = barisan.pop()" },
          { id: "s6", text: "Paparkan namaKeluar: Ali, kemudian Tamat" },
        ],
        explanation: "`unshift()` memasukkan nama dari depan, jadi Ali yang tiba dahulu berada di belakang. `pop()` mengeluarkan nama di belakang, iaitu Ali, mengikut kaedah FIFO.",
      },
      {
        id: "f5-3.1.2-q21",
        kind: "mcq",
        skill: "recall",
        prompt: "Data yang hendak diisih terlalu besar untuk dimuatkan ke dalam ruang memori. Apakah jenis isihan yang digunakan?",
        options: [
          { id: "a", text: "Isihan internal" },
          { id: "b", text: "Isihan external" },
          { id: "c", text: "Carian perduaan" },
          { id: "d", text: "Giliran (queue)" },
        ],
        answer: "b",
        explanation: "Isihan internal digunakan apabila data muat di dalam ruang memori. Jika data terlalu besar, isihan external digunakan.",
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
      {
        id: "f5-3.1.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Atur cara di bawah memaparkan `1800`. Apakah sebabnya?",
        code: "var gaji = 1500;\ngaji = 1800;\ndocument.write(gaji);",
        options: [
          { id: "a", text: "gaji ialah pemalar, jadi nilai yang baharu diterima", misconception: "mc-f5-3a-const-reassign" },
          { id: "b", text: "gaji ialah pemboleh ubah, jadi nilainya boleh berubah" },
          { id: "c", text: "var menyimpan kedua-dua nilai dan memilih yang terbesar" },
          { id: "d", text: "document.write() menambah 300 kepada nilai asal" },
        ],
        answer: "b",
        explanation: "Pemboleh ubah ialah ruang ingatan yang menyimpan nilai sementara, dan nilainya boleh berubah semasa atur cara diproses. Baris kedua menggantikan 1500 dengan 1800.",
      },
      {
        id: "f5-3.1.3-q14",
        kind: "input",
        skill: "recall",
        prompt: "Pengatur cara menamakan satu pemboleh ubah sebagai `namaPelajar`. Apakah istilah bagi nama yang diberi kepada pemboleh ubah?",
        accept: ["pengecam", "pengecam (identifier)", "identifier"],
        inputMode: "text",
        placeholder: "Satu perkataan",
        explanation: "Nama yang diberi kepada pemboleh ubah dikenali sebagai pengecam. `namaPelajar` ialah contoh pengecam yang dipilih mengikut nilai yang disimpan.",
      },
      {
        id: "f5-3.1.3-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **jenis data** dalam atur cara?",
        options: [
          { id: "a", text: "Nama yang diberi kepada setiap pemboleh ubah" },
          { id: "b", text: "Bilangan nilai yang terdapat dalam suatu senarai" },
          { id: "c", text: "Tempat sebenar data disimpan pada pelayan web" },
          { id: "d", text: "Jenis nilai atau set data yang digunakan" },
        ],
        answer: "d",
        explanation: "Jenis data ialah jenis nilai atau pelbagai set data yang digunakan dalam atur cara, contohnya nombor, rentetan (String) dan Boolean.",
      },
      {
        id: "f5-3.1.3-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Nilai manakah paling sesuai disimpan sebagai **pemalar** dalam atur cara?",
        options: [
          { id: "a", text: "Bilangan hari dalam seminggu" },
          { id: "b", text: "Jumlah harga barang di dalam troli" },
          { id: "c", text: "Umur setiap pengguna yang mendaftar" },
          { id: "d", text: "Markah murid yang sedang dijumlahkan" },
        ],
        answer: "a",
        explanation: "Pemalar menyimpan nilai yang telah ditetapkan dan tidak berubah. Bilangan hari dalam seminggu sentiasa tujuh, manakala nilai lain berubah-ubah.",
      },
      {
        id: "f5-3.1.3-q17",
        kind: "input",
        skill: "trace",
        prompt: "Jejak carian perduaan (*binary search*) bagi senarai nama yang telah diisih. Apakah **satu-satunya** nama yang dipaparkan oleh atur cara ini?",
        code: "var nama = [\"Aida\", \"Chong\", \"Kumar\", \"Lina\", \"Siti\"];\nvar namaCarian = \"Lina\";\nvar indeksAwal = 0, indeksAkhir = nama.length - 1;\nvar indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2);\nwhile (nama[indeksTengah] != namaCarian && indeksAwal < indeksAkhir) {\n  document.write(nama[indeksTengah] + \" \");\n  if (nama[indeksTengah] > namaCarian) {\n    indeksAkhir = indeksTengah - 1;\n  } else {\n    indeksAwal = indeksTengah + 1;\n  }\n  indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2);\n}",
        accept: ["Kumar"],
        inputMode: "text",
        explanation: "`indeksTengah` pertama ialah (4 + 0) / 2 = 2, iaitu Kumar, lalu nama itu dipaparkan. Lina berada selepas Kumar mengikut abjad, jadi `indeksAwal` menjadi 3 dan indeks tengah baharu ialah 3, iaitu Lina. Gelung pun tamat.",
      },
      {
        id: "f5-3.1.3-q18",
        kind: "input",
        skill: "trace",
        prompt: "Senarai `hadir` menyimpan data Boolean bagi lima orang murid. Apakah nilai yang dipaparkan?",
        code: "var hadir = [true, false, true, true, false];\nvar i, pembilang = 0;\nfor (i = 0; i < hadir.length; i++) {\n  if (hadir[i] == true) {\n    pembilang = pembilang + 1;\n  }\n}\ndocument.write(pembilang);",
        accept: ["3"],
        inputMode: "numeric",
        explanation: "`pembilang` ditambah 1 hanya apabila nilai yang dirujuk ialah `true`. Terdapat tiga nilai `true` dalam senarai, jadi 3 dipaparkan.",
      },
      {
        id: "f5-3.1.3-q19",
        kind: "input",
        skill: "trace",
        prompt: "Senarai `masa` menyimpan masa larian (saat) bagi empat orang murid. Apakah output atur cara ini?",
        code: "var masa = [12.5, 11.8, 13.2, 11.9];\nvar masaTerpantas = 999, i;\nfor (i = 0; i < masa.length; i++) {\n  if (masa[i] < masaTerpantas) {\n    masaTerpantas = masa[i];\n  }\n}\ndocument.write(masaTerpantas);",
        accept: ["11.8"],
        inputMode: "numeric",
        explanation: "`masaTerpantas` bermula dengan 999, menjadi 12.5, kemudian 11.8. Nilai 13.2 dan 11.9 tidak lebih kecil daripada 11.8, jadi nilai minimum ialah 11.8.",
      },
      {
        id: "f5-3.1.3-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Senarai `buah` berjenis String diisih menggunakan isihan buih. Perhatikan simbol perbandingan yang digunakan. Apakah output atur cara ini?",
        code: "var buah = [\"Durian\", \"Betik\", \"Mangga\"];\nvar i, j, sementara;\nfor (i = 0; i < 2; i++) {\n  for (j = 0; j < 2 - i; j++) {\n    if (buah[j] < buah[j + 1]) {\n      sementara = buah[j];\n      buah[j] = buah[j + 1];\n      buah[j + 1] = sementara;\n    }\n  }\n}\ndocument.write(buah);",
        options: [
          { id: "a", text: "Betik,Durian,Mangga", misconception: "mc-f5-3a-sort-direction" },
          { id: "b", text: "Durian,Betik,Mangga" },
          { id: "c", text: "Mangga,Durian,Betik" },
          { id: "d", text: "Durian,Mangga,Betik" },
        ],
        answer: "c",
        explanation: "Kedudukan ditukar apabila unsur pertama **lebih kecil** (`<`) daripada unsur kedua, jadi turutannya menurun mengikut abjad: Mangga, Durian, Betik.",
      },
      {
        id: "f5-3.1.3-q21",
        kind: "mcq",
        skill: "understand",
        prompt: "Di manakah atur cara JavaScript klien dibenamkan, dan apakah yang menginterpretasikannya?",
        options: [
          { id: "a", text: "Dalam dokumen HTML, oleh pelayan web", misconception: "mc-f5-3a-client-vs-server" },
          { id: "b", text: "Dalam pangkalan data, oleh pelayar" },
          { id: "c", text: "Dalam fail CSS, oleh pangkalan data" },
          { id: "d", text: "Dalam dokumen HTML, oleh pelayar" },
        ],
        answer: "d",
        explanation: "Atur cara JavaScript klien ditulis dan dibenam (embed) dalam dokumen HTML, lalu diinterpretasikan oleh pelayar pada komputer klien.",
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
      {
        id: "f5-3.1.4-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah fungsi **struktur kawalan** dalam atur cara?",
        options: [
          { id: "a", text: "Mengawal aliran atur cara dalam satu blok kod" },
          { id: "b", text: "Menyimpan satu senarai nilai dalam satu pemboleh ubah" },
          { id: "c", text: "Memuatkan fail .js ke dalam dokumen HTML" },
          { id: "d", text: "Memberi nama kepada setiap pemboleh ubah" },
        ],
        answer: "a",
        explanation: "Struktur kawalan mengawal aliran atur cara dalam satu blok kod. Ia menentukan sama ada pernyataan dilaksanakan atau tidak, termasuk mengulang pernyataan.",
      },
      {
        id: "f5-3.1.4-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teliti pseudokod di bawah. Bagaimanakah struktur kawalannya kelihatan dalam carta alir?",
        code: "1 Mula\n2 Input markah\n3 Jika markah >= 50\n    3.1 Cetak \"Lulus\"\n  Sebaliknya\n    3.2 Cetak \"Gagal\"\n4 Tamat",
        options: [
          { id: "a", text: "Satu garis lurus dari Mula hingga Tamat tanpa sebarang syarat" },
          { id: "b", text: "Satu syarat, dan anak panah kembali semula kepada syarat itu selepas cetakan" },
          { id: "c", text: "Satu syarat dengan cabang BENAR dan cabang PALSU, kemudian Tamat" },
          { id: "d", text: "Dua gelung yang berulang sehingga pembilang mencapai nilai tamat" },
        ],
        answer: "c",
        explanation: "Kata Jika dan Sebaliknya menunjukkan struktur kawalan pilihan `if...else`. Dalam carta alir, satu syarat mempunyai cabang BENAR dan PALSU yang bertemu semula sebelum Tamat.",
      },
      {
        id: "f5-3.1.4-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam struktur kawalan jujukan di bawah, apakah peranan baris 1, baris 3 dan baris 4 mengikut urutan?",
        code: "tahunSemasa = 2026;\ntahunLahir = 2010;\numur = tahunSemasa - tahunLahir;\ndocument.write(\"Umur: \" + umur);",
        options: [
          { id: "a", text: "Proses, input data, output" },
          { id: "b", text: "Input data, proses, output" },
          { id: "c", text: "Input data, output, proses" },
          { id: "d", text: "Output, proses, input data" },
        ],
        answer: "b",
        explanation: "Baris 1 menetapkan data input, baris 3 ialah proses kerana melaksanakan operasi aritmetik, dan baris 4 memaparkan output.",
      },
      {
        id: "f5-3.1.4-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Pernyataan manakah menerima input data secara **interaktif** daripada pengguna?",
        options: [
          { id: "a", text: "namaAnda = \"Muthu\";" },
          { id: "b", text: "namaAnda = prompt(\"Masukkan nama anda: \");" },
          { id: "c", text: "window.alert(\"Nama anda ialah \" + namaAnda);", misconception: "mc-f5-3c-popup-boxes" },
          { id: "d", text: "document.write(\"Nama anda ialah \" + namaAnda);" },
        ],
        answer: "b",
        explanation: "`prompt()` meminta pengguna memasukkan nilai semasa atur cara berjalan, jadi inputnya interaktif. `namaAnda = \"Muthu\"` ditetapkan dalam atur cara, manakala dua yang lain ialah paparan output.",
      },
      {
        id: "f5-3.1.4-q17",
        kind: "input",
        skill: "trace",
        prompt: "Ungkapan logik `umur >= 18` dinilai dalam atur cara di bawah. Taip output yang dipaparkan pada skrin.",
        code: "var umur = 15;\ndocument.write(umur >= 18);",
        accept: ["false"],
        inputMode: "text",
        placeholder: "Output pada skrin",
        explanation: "Ungkapan logik menghasilkan nilai Boolean, iaitu `true` atau `false`. 15 tidak lebih besar atau sama dengan 18, jadi hasilnya `false`.",
      },
      {
        id: "f5-3.1.4-q18",
        kind: "mcq",
        skill: "recall",
        prompt: "Pernyataan JavaScript manakah digunakan untuk struktur kawalan **pilihan**?",
        options: [
          { id: "a", text: "for dan while" },
          { id: "b", text: "while dan do...while" },
          { id: "c", text: "for dan if...else" },
          { id: "d", text: "if dan if...else" },
        ],
        answer: "d",
        explanation: "Struktur kawalan pilihan menggunakan `if` dan `if...else`. Pernyataan `for`, `while` dan `do...while` digunakan untuk struktur kawalan ulangan.",
      },
      {
        id: "f5-3.1.4-q19",
        kind: "mcq",
        skill: "recall",
        prompt: "Simbol manakah ialah operator logikal **NOT** dalam JavaScript?",
        options: [
          { id: "a", text: "!" },
          { id: "b", text: "!=" },
          { id: "c", text: "||" },
          { id: "d", text: "&&" },
        ],
        answer: "a",
        explanation: "Operator logikal NOT ditulis dengan simbol `!`. Simbol `&&` ialah AND, `||` ialah OR, manakala `!=` ialah operator hubungan bagi tidak sama dengan.",
      },
      {
        id: "f5-3.1.4-q20",
        kind: "mcq",
        skill: "understand",
        prompt: "Pernyataan `for` dan `while` masing-masing tergolong dalam jenis ulangan yang mana?",
        options: [
          { id: "a", text: "for: berasaskan syarat; while: berasaskan pembilang" },
          { id: "b", text: "for dan while: kedua-duanya berasaskan syarat sahaja" },
          { id: "c", text: "for: berasaskan pembilang; while: berasaskan syarat" },
          { id: "d", text: "for dan while: kedua-duanya berasaskan pembilang sahaja" },
        ],
        answer: "c",
        explanation: "Terdapat dua jenis struktur kawalan ulangan. Ulangan berasaskan pembilang menggunakan `for`, manakala ulangan berasaskan syarat menggunakan `while` dan `do...while`.",
      },
      {
        id: "f5-3.1.4-q21",
        kind: "input",
        skill: "trace",
        prompt: "Jejak gelung `while` yang mengandungi `break` di bawah. Apakah nombor **terakhir** yang dipaparkan?",
        code: "var i = 1;\nwhile (i <= 6) {\n  if (i == 4) {\n    break;\n  }\n  document.write(i + \" \");\n  i++;\n}",
        accept: ["3"],
        inputMode: "numeric",
        explanation: "`break` juga boleh digunakan dalam gelung `while`. Nombor 1, 2 dan 3 dipaparkan, kemudian apabila `i` bernilai 4, `break` menamatkan ulangan sebelum 4 dipaparkan.",
      },
      {
        id: "f5-3.1.4-q22",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah output atur cara di bawah?",
        code: "var umur = 16, adaKad = true;\nif (umur >= 18 && adaKad == true) {\n  document.write(\"Boleh masuk\");\n} else {\n  document.write(\"Tunggu di luar\");\n}",
        options: [
          { id: "a", text: "Boleh masuk", misconception: "mc-f5-3a-assign-vs-equal" },
          { id: "b", text: "Kedua-dua teks dipaparkan" },
          { id: "c", text: "Tiada output dipaparkan" },
          { id: "d", text: "Tunggu di luar" },
        ],
        answer: "d",
        explanation: "Operator `&&` memerlukan **semua** syarat benar. `adaKad == true` benar tetapi `umur >= 18` palsu, jadi bahagian `else` dilaksanakan.",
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
      {
        id: "f5-3.1.5-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Di manakah *standard library* bagi sesuatu bahasa pengaturcaraan perlu ditakrifkan?",
        options: [
          { id: "a", text: "Dalam spesifikasi bahasa pengaturcaraan itu" },
          { id: "b", text: "Dalam pangkalan data pada pelayan web" },
          { id: "c", text: "Dalam atribut nilai bagi tag HTML" },
          { id: "d", text: "Dalam fail CSS yang mengubah gaya halaman" },
        ],
        answer: "a",
        explanation: "*Standard library* perlu ditakrifkan dalam spesifikasi bahasa pengaturcaraan. Oleh itu, semua pengatur cara bahasa tersebut boleh memanggil kaedah atau fungsi yang sama.",
      },
      {
        id: "f5-3.1.5-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dimaksudkan dengan *standard library* dalam pengaturcaraan?",
        options: [
          { id: "a", text: "Senarai semua pemboleh ubah yang ditulis oleh pengguna" },
          { id: "b", text: "Tempat menyimpan data yang dihantar oleh borang" },
          { id: "c", text: "Koleksi kaedah atau fungsi yang sedia untuk digunakan" },
          { id: "d", text: "Kumpulan laman web yang dibuka oleh pelayar" },
        ],
        answer: "c",
        explanation: "*Standard library* ialah koleksi kaedah atau fungsi yang disediakan dan diguna pakai dalam kod atur cara. Pengatur cara hanya memanggil fungsi yang diperlukan.",
      },
      {
        id: "f5-3.1.5-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah atur cara JavaScript perlu **mengira punca kuasa dua** dan **memaparkan tarikh hari ini**. *Standard library* manakah yang sesuai bagi tugas pertama dan tugas kedua?",
        options: [
          { id: "a", text: "date.js, kemudian math.js" },
          { id: "b", text: "math.js, kemudian date.js" },
          { id: "c", text: "math.js untuk kedua-dua tugas" },
          { id: "d", text: "date.js untuk kedua-dua tugas" },
        ],
        answer: "b",
        explanation: "`math.js` mengandungi fungsi matematik seperti `math.sqrt()`, manakala `date.js` mengandungi fungsi tarikh.",
      },
      {
        id: "f5-3.1.5-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Hakim perlu mengira kuasa di lima tempat dalam atur caranya. Beliau menulis `math.pow()` di setiap tempat itu. Kelebihan *standard library* yang manakah ditunjukkan?",
        options: [
          { id: "a", text: "Fungsi hanya boleh dipanggil sekali dalam satu atur cara" },
          { id: "b", text: "Fungsi boleh digunakan berulang kali dengan memanggilnya" },
          { id: "c", text: "Fungsi menukar nombor kepada tarikh secara automatik" },
          { id: "d", text: "Fungsi perlu ditulis semula sebelum setiap panggilan", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        answer: "b",
        explanation: "Fungsi dalam *standard library* boleh digunakan berulang-ulang kali apabila diperlukan dengan hanya memanggil fungsinya. Kod kiraan kuasa tidak perlu ditulis lima kali.",
      },
      {
        id: "f5-3.1.5-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah *standard library* dapat mengurangkan **masa pembangunan** atur cara?",
        options: [
          { id: "a", text: "Pelayar akan menulis atur cara bagi pihak pengguna" },
          { id: "b", text: "Atur cara tidak lagi memerlukan sebarang pemboleh ubah" },
          { id: "c", text: "Pelayan web melaksanakan semua fungsi matematik klien", misconception: "mc-f5-3a-client-vs-server" },
          { id: "d", text: "Pernyataan tidak perlu ditulis berulang-ulang kali" },
        ],
        answer: "d",
        explanation: "Masa pembangunan berkurang kerana pengatur cara tidak perlu menulis pernyataan berulang-ulang kali. Fungsi yang telah sedia ada hanya perlu dipanggil.",
      },
      {
        id: "f5-3.1.5-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara P dan atur cara Q kedua-duanya memaparkan `125`. Apakah kelebihan atur cara Q?",
        code: "// Atur cara P\nvar kuasa = 1;\nfor (var i = 0; i < 3; i++) {\n  kuasa = kuasa * 5;\n}\ndocument.write(kuasa);\n\n// Atur cara Q (math.js telah dimuatkan)\ndocument.write(math.pow(5, 3));",
        options: [
          { id: "a", text: "Kuasa dikira tanpa perlu menulis langkah kiraannya" },
          { id: "b", text: "Hasil kiraan Q lebih besar daripada hasil kiraan P" },
          { id: "c", text: "Q boleh berjalan walaupun math.js tidak dimuatkan", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "d", text: "Q menggunakan gelung yang lebih pendek daripada P" },
        ],
        answer: "a",
        explanation: "Atur cara Q hanya memanggil `math.pow(5, 3)`. Pengatur cara tidak perlu mengetahui atau menulis cara operasi kuasa dilaksanakan, tetapi `math.js` mesti dimuatkan dahulu.",
      },
      {
        id: "f5-3.1.5-q19",
        kind: "multi",
        skill: "recall",
        prompt: "Pilih SEMUA perkara yang termasuk dalam *standard library* sesuatu bahasa pengaturcaraan.",
        options: [
          { id: "a", text: "Definisi bagi algoritma yang biasa digunakan" },
          { id: "b", text: "URL yang ditaip oleh pengguna di pelayar" },
          { id: "c", text: "Struktur data" },
          { id: "d", text: "Nilai yang dimasukkan pada borang oleh pengguna" },
          { id: "e", text: "Mekanisme bagi input dan output" },
        ],
        answer: ["a", "c", "e"],
        explanation: "*Standard library* merangkumi definisi bagi algoritma yang biasa digunakan, struktur data, serta mekanisme bagi input dan output. URL dan nilai borang ialah data daripada pengguna, bukan sebahagian daripada library.",
      },
      {
        id: "f5-3.1.5-q20",
        kind: "multi",
        skill: "analyse",
        prompt: "Lima orang murid membina atur cara dengan `math.js`. Pilih SEMUA situasi yang menunjukkan **kelebihan** *standard library*.",
        options: [
          { id: "a", text: "Aina memanggil math.pow() tanpa mengetahui cara kuasa dikira" },
          { id: "b", text: "Badrul menulis sendiri langkah punca kuasa dua bagi setiap nombor", misconception: "mc-f5-3a-stdlib-reinvent" },
          { id: "c", text: "Chong memanggil math.sqrt() enam kali dengan menulis nama fungsinya sahaja" },
          { id: "d", text: "Devi siap lebih awal kerana tidak menulis pernyataan yang sama berulang kali" },
          { id: "e", text: "Elina memanggil math.pow() sebelum memuatkan fail math.js", misconception: "mc-f5-3a-stdlib-reinvent" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Aina menggunakan fungsi tanpa mengetahui cara pelaksanaannya, Chong menggunakannya berulang kali dan Devi menjimatkan masa pembangunan. Badrul tidak menggunakan library, manakala Elina terlupa bahawa library mesti dimuatkan dahulu.",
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
      {
        id: "f5-3.1.6-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang terkandung dalam *standard library* `math.js`?",
        options: [
          { id: "a", text: "Fail imej dan video untuk dipaparkan pada laman web" },
          { id: "b", text: "Peraturan CSS bagi warna dan saiz tulisan tajuk" },
          { id: "c", text: "Fungsi built-in dan pemalar dengan pelbagai jenis data" },
          { id: "d", text: "Rekod pengguna yang disimpan oleh pelayan web" },
        ],
        answer: "c",
        explanation: "`math.js` terdiri daripada fungsi *built-in* dan pemalar dengan pelbagai jenis data seperti nombor. Contoh fungsinya ialah `math.add()` dan `math.sqrt()`.",
      },
      {
        id: "f5-3.1.6-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Program manakah mempunyai antara muka bergrafik yang memaparkan fail HTML dan digunakan untuk navigasi WWW?",
        options: [
          { id: "a", text: "Pelayan (server)" },
          { id: "b", text: "Pangkalan data" },
          { id: "c", text: "Pengurus pakej" },
          { id: "d", text: "Pelayar (browser)" },
        ],
        answer: "d",
        explanation: "Pelayar (*browser*) ialah program dengan antara muka bergrafik yang memaparkan fail HTML dan digunakan untuk navigasi WWW. Pelayan pula memproses permintaan dan menghantar laman web.",
      },
      {
        id: "f5-3.1.6-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah perpustakaan mahu memaparkan tarikh pulang buku, iaitu beberapa hari selepas hari ini. Fungsi `date.js` manakah paling sesuai?",
        options: [
          { id: "a", text: "Date.today().add().days()" },
          { id: "b", text: "Date.parse('today')" },
          { id: "c", text: "Date.today()" },
          { id: "d", text: "math.add(x, y)" },
        ],
        answer: "a",
        explanation: "`Date.today().add().days()` menambah hari kepada hari ini. `Date.today()` hanya menghasilkan tarikh hari ini, manakala `math.add()` ialah fungsi `math.js`.",
      },
      {
        id: "f5-3.1.6-q15",
        kind: "input",
        skill: "trace",
        prompt: "`math.js` telah dimuatkan. Jejak tiga baris kod di bawah. Apakah nilai yang dipaparkan?",
        code: "var a = math.cube(3);\nvar b = math.add(a, 9);\ndocument.write(math.sqrt(b));",
        accept: ["6"],
        inputMode: "numeric",
        explanation: "`math.cube(3)` ialah 3 x 3 x 3 = 27. Kemudian 27 + 9 = 36, dan punca kuasa dua bagi 36 ialah 6.",
      },
      {
        id: "f5-3.1.6-q16",
        kind: "input",
        skill: "trace",
        prompt: "Teliti kod yang menggunakan `math.pow()`, `math.subtract()` dan `math.divide()`. Apakah output kod ini?",
        code: "var kuasa = math.pow(2, 5);\nvar baki = math.subtract(47, kuasa);\ndocument.write(math.divide(baki, 3));",
        accept: ["5"],
        inputMode: "numeric",
        explanation: "2 kuasa 5 ialah 32. Baki ialah 47 - 32 = 15, dan 15 / 3 = 5.",
      },
      {
        id: "f5-3.1.6-q17",
        kind: "input",
        skill: "recall",
        prompt: "Senarai nombor dalam satu matriks perlu diisih menggunakan `math.js`. Lengkapkan nama fungsinya.",
        code: "math.____(x)",
        accept: ["sort", "math.sort", "sort(x)", "math.sort(x)"],
        inputMode: "text",
        placeholder: "Nama fungsi",
        explanation: "Mengikut jadual fungsi `math.js`, `math.sort(x)` mengisih unsur dalam satu matriks. Pengatur cara tidak perlu menulis algoritma isihan sendiri.",
      },
      {
        id: "f5-3.1.6-q18",
        kind: "order",
        skill: "apply",
        prompt: "Susun langkah untuk menggunakan `math.js` daripada **sumber pautan** bagi memaparkan punca kuasa dua bagi 49.",
        steps: [
          { id: "s1", text: "Dapatkan sumber pautan bagi kandungan math.js" },
          { id: "s2", text: "Tetapkan pautan itu pada atribut src bagi tag <script> di dalam <head>" },
          { id: "s3", text: "Pelayar memuatkan math.js daripada pautan itu" },
          { id: "s4", text: "Atur cara di dalam <body> memanggil math.sqrt(49)" },
          { id: "s5", text: "document.write() memaparkan hasilnya, iaitu 7" },
        ],
        explanation: "Library mesti ditetapkan sumbernya dan dimuatkan dahulu. Hanya selepas itu fungsi seperti `math.sqrt()` boleh dipanggil dan hasilnya dipaparkan.",
      },
      {
        id: "f5-3.1.6-q19",
        kind: "mcq",
        skill: "debug",
        prompt: "Kod di bawah gagal memaparkan `9`. Apakah pembetulannya?",
        code: "<html>\n<head></head>\n<body>\n<script>\n  document.write(math.sqrt(81));\n</script>\n</body>\n</html>",
        options: [
          { id: "a", text: "Tambah <script src=\"date.js\"></script> di dalam <head>" },
          { id: "b", text: "Tukar math.sqrt(81) kepada math.cube(81)" },
          { id: "c", text: "Tambah <script src=\"math.js\"></script> di dalam <head>" },
          { id: "d", text: "Tukar tag <script> kepada tag <style>", misconception: "mc-f5-3a-html-css-vs-js" },
        ],
        answer: "c",
        explanation: "Library perlu dimuatkan sebelum fungsinya boleh digunakan. Kod ini memanggil `math.sqrt()` tetapi tiada tag `<script>` dengan atribut `src` bagi `math.js`.",
      },
      {
        id: "f5-3.1.6-q20",
        kind: "mcq",
        skill: "recall",
        prompt: "Di manakah `math.js` boleh digunakan?",
        options: [
          { id: "a", text: "Dalam pelayan sahaja, bukan dalam pelayar" },
          { id: "b", text: "Dalam node.js pada pelayan dan dalam pelayar" },
          { id: "c", text: "Dalam pangkalan data sahaja, bukan dalam atur cara" },
          { id: "d", text: "Dalam fail HTML yang tidak mempunyai skrip" },
        ],
        answer: "b",
        explanation: "`math.js` boleh digunakan dalam node.js pada pelayan (*server*) dan juga dalam pelayar (*browser*) untuk atur cara klien.",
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
      {
        id: "f5-3.1.7-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Banyak barisan arahan JavaScript dihimpunkan dalam satu blok kod. Apakah nama blok kod ini?",
        options: [
          { id: "a", text: "Pemalar" },
          { id: "b", text: "Modul" },
          { id: "c", text: "Parameter" },
          { id: "d", text: "Indeks" },
        ],
        answer: "b",
        explanation: "Barisan arahan yang dihimpunkan dalam satu blok kod dikenali sebagai modul. Modul boleh dipecahkan mengikut tugas kepada beberapa subatur cara.",
      },
      {
        id: "f5-3.1.7-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu atur cara kedai dipecahkan kepada `main()`, `kiraDiskaun()` dan `cetakResit()`. Apakah tugas `main()`?",
        options: [
          { id: "a", text: "Menyimpan semua harga barang kedai" },
          { id: "b", text: "Memuatkan fail CSS bagi laman web" },
          { id: "c", text: "Menggantikan semua modul yang lain" },
          { id: "d", text: "Memanggil modul lain untuk dilaksanakan" },
        ],
        answer: "d",
        explanation: "Setiap modul melaksanakan tugasnya sendiri. Subatur cara `main()` memanggil modul seperti `kiraDiskaun()` dan `cetakResit()` untuk dilaksanakan.",
      },
      {
        id: "f5-3.1.7-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Fungsi `jumlahNo()` dipanggil dua kali dengan senarai yang berbeza. Apakah output atur cara ini?",
        code: "function jumlahNo(nombor) {\n  var i, jumlah = 0;\n  for (i = 0; i < nombor.length; i++) {\n    jumlah = jumlah + nombor[i];\n  }\n  return jumlah;\n}\nvar x = jumlahNo([2, 3, 4]);\nvar y = jumlahNo([10, 20]);\ndocument.write(x + \" dan \" + y);",
        options: [
          { id: "a", text: "9 dan 30" },
          { id: "b", text: "30 dan 9" },
          { id: "c", text: "9 dan 39" },
          { id: "d", text: "39 dan 39" },
        ],
        answer: "a",
        explanation: "Panggilan pertama menjumlahkan 2 + 3 + 4 = 9. Panggilan kedua bermula semula dengan `jumlah = 0`, jadi 10 + 20 = 30.",
      },
      {
        id: "f5-3.1.7-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Air mendidih pada suhu 212 darjah Fahrenheit. Apakah nilai Celsius yang dipaparkan oleh atur cara ini?",
        code: "function toCelsius(fahrenheit) {\n  return (5 / 9) * (fahrenheit - 32);\n}\nvar suhuAir = 212;\ndocument.write(toCelsius(suhuAir));",
        options: [
          { id: "a", text: "180" },
          { id: "b", text: "118" },
          { id: "c", text: "100" },
          { id: "d", text: "324" },
        ],
        answer: "c",
        explanation: "`suhuAir` menghantar nilai 212 kepada `fahrenheit`. (5 / 9) x (212 - 32) = (5 / 9) x 180 = 100.",
      },
      {
        id: "f5-3.1.7-q15",
        kind: "sort",
        skill: "analyse",
        prompt: "Teliti atur cara di bawah. Asingkan setiap nama kepada **parameter rasmi** atau **parameter sebenar**.",
        code: "function kiraIsiPadu(panjang, lebar, tinggi) {\n  return panjang * lebar * tinggi;\n}\nvar a = 4, b = 3, c = 2;\nvar kotak = kiraIsiPadu(a, b, c);\ndocument.write(kotak);",
        buckets: [
          { id: "rasmi", label: "Parameter rasmi" },
          { id: "sebenar", label: "Parameter sebenar" },
        ],
        cards: [
          { id: "c1", text: "panjang", bucket: "rasmi", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c2", text: "a", bucket: "sebenar", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c3", text: "lebar", bucket: "rasmi", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c4", text: "b", bucket: "sebenar", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c5", text: "tinggi", bucket: "rasmi", misconception: "mc-f5-3a-param-formal-actual" },
          { id: "c6", text: "c", bucket: "sebenar", misconception: "mc-f5-3a-param-formal-actual" },
        ],
        explanation: "Parameter rasmi berada pada subatur cara yang dipanggil, iaitu `panjang`, `lebar` dan `tinggi`. Parameter sebenar ialah pemboleh ubah pada pernyataan panggilan, iaitu `a`, `b` dan `c`.",
      },
      {
        id: "f5-3.1.7-q16",
        kind: "sort",
        skill: "analyse",
        prompt: "Baca badan setiap definisi subatur cara. Asingkannya kepada **prosedur** atau **fungsi**.",
        buckets: [
          { id: "prosedur", label: "Prosedur" },
          { id: "fungsi", label: "Fungsi" },
        ],
        cards: [
          { id: "c1", text: "function kuasaDua(n) { return n * n; }", bucket: "fungsi", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c2", text: "function salam() { document.write(\"Hai\"); }", bucket: "prosedur", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c3", text: "function purata(a, b) { return (a + b) / 2; }", bucket: "fungsi", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c4", text: "function cetakHarga(h) { document.write(\"RM\" + h); }", bucket: "prosedur", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c5", text: "function amaran() { window.alert(\"Stok habis\"); }", bucket: "prosedur", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "c6", text: "function baki(b, h) { return b - h; }", bucket: "fungsi", misconception: "mc-f5-3a-proc-vs-func" },
        ],
        explanation: "Fungsi memulangkan nilai kepada pemanggil menggunakan `return`. Prosedur melaksanakan tugas seperti memaparkan mesej tetapi tidak memulangkan nilai.",
      },
      {
        id: "f5-3.1.7-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Fungsi `hargaAkhir(harga)` memulangkan harga selepas diskaun. Pernyataan manakah memanggil fungsi ini dengan nilai 80 dan menyimpan hasilnya dalam `bayar`?",
        options: [
          { id: "a", text: "hargaAkhir(80);", misconception: "mc-f5-3a-proc-vs-func" },
          { id: "b", text: "hargaAkhir(bayar) = 80;" },
          { id: "c", text: "return bayar(80);" },
          { id: "d", text: "bayar = hargaAkhir(80);" },
        ],
        answer: "d",
        explanation: "Nilai yang dipulangkan oleh fungsi perlu diumpukkan kepada pemboleh ubah, iaitu `bayar = hargaAkhir(80);`. Panggilan `hargaAkhir(80);` sahaja tidak menyimpan hasilnya.",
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
      {
        id: "f5-3.1.8-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Guru mahu atur caranya menyimpan markah 30 orang murid. Mengapakah **tatasusunan** sesuai digunakan?",
        options: [
          { id: "a", text: "Satu senarai nilai disimpan dalam satu pemboleh ubah" },
          { id: "b", text: "Setiap markah perlu mempunyai pemboleh ubah tersendiri" },
          { id: "c", text: "Markah disusun secara menaik sebaik sahaja diisytiharkan" },
          { id: "d", text: "Nilai di dalamnya tidak boleh berubah selepas ditetapkan" },
        ],
        answer: "a",
        explanation: "Tatasusunan menyimpan satu senarai nilai dalam satu pemboleh ubah, jadi 30 pemboleh ubah berasingan tidak diperlukan. Nilainya boleh diubah dan tidak diisih secara automatik.",
      },
      {
        id: "f5-3.1.8-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pemprosesan tatasusunan, **mendapatkan jumlah** nilai dan **mencari** sesuatu nilai ialah contoh operasi apa mengikut urutan?",
        options: [
          { id: "a", text: "Operasi logik, kemudian operasi aritmetik" },
          { id: "b", text: "Operasi aritmetik bagi kedua-duanya" },
          { id: "c", text: "Operasi aritmetik, kemudian operasi logik" },
          { id: "d", text: "Operasi logik bagi kedua-duanya" },
        ],
        answer: "c",
        explanation: "Mendapatkan jumlah nilai menggunakan tambah, jadi ia operasi aritmetik. Mencari nilai memerlukan perbandingan seperti `no[i] == 12`, jadi ia operasi logik.",
      },
      {
        id: "f5-3.1.8-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pengguna menaip `9` pada kotak `prompt`. Baris manakah **memaparkan** nilai tatasusunan `no` kepada pengguna atur cara?",
        code: "var no = [6, 3];\nno[0] = prompt(\"Nombor: \");\nvar hasil = no[1] * 2;\ndocument.write(\" \" + no);",
        options: [
          { id: "a", text: "Baris 1, kerana nilai awal tatasusunan ditetapkan" },
          { id: "b", text: "Baris 4, kerana hasil nilai tatasusunan ditunjukkan" },
          { id: "c", text: "Baris 2, kerana satu nilai diterima daripada pengguna" },
          { id: "d", text: "Baris 3, kerana satu nilai tatasusunan didarab dengan 2" },
        ],
        answer: "b",
        explanation: "Memaparkan bermaksud menunjukkan hasil nilai dalam tatasusunan kepada pengguna. Baris 1 ialah pengisytiharan, baris 2 ialah input dan baris 3 ialah pemprosesan.",
      },
      {
        id: "f5-3.1.8-q16",
        kind: "input",
        skill: "trace",
        prompt: "Tatasusunan `jualan` menyimpan jualan empat hari dalam RM. Apakah nilai `jumlah` yang dipaparkan?",
        code: "var jualan = [120, 85, 90, 140];\nvar jumlah = 0, i;\nfor (i = 0; i < jualan.length; i++) {\n  if (jualan[i] > 100) {\n    jumlah = jumlah + jualan[i];\n  }\n}\ndocument.write(jumlah);",
        accept: ["260"],
        inputMode: "numeric",
        explanation: "Hanya nilai yang lebih besar daripada 100 dijumlahkan, iaitu 120 dan 140. Jadi, 120 + 140 = 260.",
      },
      {
        id: "f5-3.1.8-q17",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan nombor indeks supaya atur cara di bawah memaparkan `Rabu`.",
        code: "var hari = [\"Isnin\", \"Selasa\", \"Rabu\", \"Khamis\"];\ndocument.write(hari[____]);",
        accept: ["2"],
        inputMode: "numeric",
        traps: [
          { answer: "3", misconception: "mc-f5-3a-array-one-indexed" },
        ],
        explanation: "Indeks tatasusunan bermula dengan 0. Isnin ialah indeks 0, Selasa ialah indeks 1 dan Rabu ialah indeks 2.",
      },
      {
        id: "f5-3.1.8-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Satu nilai dalam tatasusunan `markah` diubah selepas pengisytiharan. Apakah output atur cara di bawah?",
        code: "var markah = [60, 70, 80];\nmarkah[1] = 75;\ndocument.write(markah);",
        options: [
          { id: "a", text: "75,70,80", misconception: "mc-f5-3a-array-one-indexed" },
          { id: "b", text: "60,75,80" },
          { id: "c", text: "60,70,80" },
          { id: "d", text: "60,70,80,75" },
        ],
        answer: "b",
        explanation: "`markah[1]` merujuk nilai kedua kerana indeks bermula dengan 0. Nilai 70 digantikan dengan 75, dan `document.write(markah)` memaparkan semua nilai.",
      },
      {
        id: "f5-3.1.8-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Tatasusunan `murid` dan `tinggi` berpadanan mengikut indeks. Apakah output atur cara di bawah?",
        code: "var murid = [\"Ali\", \"Mei\", \"Raj\"];\nvar tinggi = [158, 162, 150];\nvar i;\nfor (i = 0; i < 3; i++) {\n  if (tinggi[i] == 150) {\n    document.write(murid[i] + \" \" + i);\n  }\n}",
        options: [
          { id: "a", text: "Raj 3", misconception: "mc-f5-3a-array-one-indexed" },
          { id: "b", text: "Raj 150", misconception: "mc-f5-3a-index-vs-value" },
          { id: "c", text: "Ali 0" },
          { id: "d", text: "Raj 2" },
        ],
        answer: "d",
        explanation: "Nilai 150 berada pada indeks 2 dalam `tinggi`, jadi `murid[2]` ialah Raj. Atur cara memaparkan nama itu diikuti oleh nombor indeks `i`, iaitu 2.",
      },
      {
        id: "f5-3.1.8-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Gelung di bawah memaparkan nilai tatasusunan satu per satu. Perhatikan nilai awal dan nilai kemas kini `i`. Apakah outputnya?",
        code: "var warna = [\"Merah\", \"Hijau\", \"Biru\"];\nvar i;\nfor (i = 2; i >= 0; i--) {\n  document.write(\" \" + warna[i]);\n}",
        options: [
          { id: "a", text: "Biru Hijau Merah" },
          { id: "b", text: "Merah Hijau Biru" },
          { id: "c", text: "Hijau Merah" },
          { id: "d", text: "Biru Hijau" },
        ],
        answer: "a",
        explanation: "`i` bermula dengan 2 dan berkurang 1 setiap ulangan sehingga 0. Oleh itu, nilai pada indeks 2, 1 dan 0 dipaparkan mengikut urutan itu.",
      },
      {
        id: "f5-3.1.8-q21",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna menaip `27` dan kemudian `33`. Apakah nilai yang dipaparkan oleh atur cara ini?",
        code: "var suhu = [];\nsuhu[0] = prompt(\"Suhu pagi: \");\nsuhu[1] = prompt(\"Suhu petang: \");\ndocument.write(suhu.length);",
        accept: ["2"],
        inputMode: "numeric",
        explanation: "Dua input dimasukkan ke dalam tatasusunan `suhu`, pada indeks 0 dan indeks 1. `suhu.length` ialah bilangan nilai, iaitu 2, bukan nilai suhu itu.",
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
      {
        id: "f5-3.1.9-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Laman web manakah ialah **laman web interaktif**?",
        options: [
          { id: "a", text: "Laman yang memaparkan sejarah sekolah dalam bentuk teks" },
          { id: "b", text: "Laman yang memaparkan gambar guru tanpa butang atau pautan" },
          { id: "c", text: "Laman yang memaparkan jumlah harga selepas pengguna mengklik butang" },
          { id: "d", text: "Laman yang memaparkan jadual waktu yang sama kepada semua" },
        ],
        answer: "c",
        explanation: "Laman web interaktif dapat berinteraksi dengan pengguna. Laman yang memaparkan jumlah harga bertindak balas terhadap klik pengguna, manakala laman lain tidak bertindak balas kepada pengguna.",
      },
      {
        id: "f5-3.1.9-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Pengguna mengisi borang pesanan lalu mengklik **Hantar**. Data dihantar kepada halaman `action_page.php`. Apakah yang dilakukan oleh **pelayan** selepas itu?",
        code: "<form action=\"action_page.php\">\n  Menu: <input type=\"text\" name=\"menu\" value=\"\">\n  <input type=\"submit\" value=\"Hantar\">\n</form>",
        options: [
          { id: "a", text: "Memaparkan borang kosong tanpa memproses input" },
          { id: "b", text: "Menukar jenis medan teks kepada butang" },
          { id: "c", text: "Memadam fungsi JavaScript di dalam pelayar" },
          { id: "d", text: "Memproses input borang dan memulangkan jawapan" },
        ],
        answer: "d",
        explanation: "Pelayan memproses input yang dimasukkan pada borang dan memulangkan jawapan seperti yang dikehendaki. Pelayar hanya memaparkan borang dan menghantar datanya.",
      },
      {
        id: "f5-3.1.9-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Tag HTML manakah membolehkan pengguna mengklik teks atau imej untuk pergi ke laman web yang ditentukan?",
        options: [
          { id: "a", text: "<a>...</a>" },
          { id: "b", text: "<button>...</button>" },
          { id: "c", text: "<form>...</form>" },
          { id: "d", text: "<title>...</title>" },
        ],
        answer: "a",
        explanation: "Tag `<a>...</a>` ialah *hyperlink*. Pengguna mengklik teks atau imej di dalamnya untuk pergi ke tapak web atau laman web yang ditentukan.",
      },
      {
        id: "f5-3.1.9-q15",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan atribut (`____`) yang menetapkan URL tapak web yang dibuka apabila pengguna mengklik teks `Laman Web KPT Malaysia`.",
        code: "<a ____=\"https://www.mohe.gov.my/en/\">\n  Laman Web KPT Malaysia\n</a>",
        accept: ["href"],
        inputMode: "text",
        placeholder: "Nama atribut",
        explanation: "URL dalam atribut `href` pada tag `<a>` ialah tapak web yang ditetapkan. Tapak web itu dibuka selepas pengguna mengklik teksnya.",
      },
      {
        id: "f5-3.1.9-q16",
        kind: "order",
        skill: "understand",
        prompt: "Susun aliran apabila pengguna menggunakan borang web yang mempunyai medan **Nama** dan butang **Hantar**.",
        steps: [
          { id: "s1", text: "Pelayar memaparkan borang yang dihasilkan oleh tag <form>" },
          { id: "s2", text: "Pengguna menaip nama pada medan teks" },
          { id: "s3", text: "Pengguna mengklik butang Hantar" },
          { id: "s4", text: "Data borang dihantar kepada halaman action_page.php" },
          { id: "s5", text: "Pelayan memproses input borang itu" },
          { id: "s6", text: "Pelayan memulangkan jawapan kepada pengguna" },
        ],
        explanation: "Borang mengumpul input dahulu. Butang jenis `submit` menghantar data kepada halaman pada atribut `action`, kemudian pelayan memproses data dan memulangkan jawapan.",
      },
      {
        id: "f5-3.1.9-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod supaya klik pada pautan memanggil `bukaKPT()` dan membuka tetingkap baharu. Pautan ditulis **sebelum** skrip.",
        steps: [
          { id: "s1", text: "<html><body>" },
          { id: "s2", text: "<a href=\"javascript:bukaKPT()\">Laman KPT</a>" },
          { id: "s3", text: "<script>" },
          { id: "s4", text: "function bukaKPT() {" },
          { id: "s5", text: "  window.open(\"https://www.mohe.gov.my/en/\");" },
          { id: "s6", text: "}" },
          { id: "s7", text: "</script></body></html>" },
        ],
        explanation: "`href=\"javascript:bukaKPT()\"` memanggil subatur cara apabila pautan diklik. `window.open()` di dalam badan subatur cara membuka URL itu dalam tetingkap pelayar.",
      },
      {
        id: "f5-3.1.9-q18",
        kind: "input",
        skill: "trace",
        prompt: "Butang **Papar** di bawah memanggil `papar()`, yang memanggil fungsi lain. Apakah nilai yang dipaparkan selepas butang diklik?",
        code: "<button onclick=\"papar()\">Papar</button>\n<script>\nfunction papar() {\n  var n = 5;\n  document.write(tambah(ganda(n), 3));\n}\nfunction ganda(x) {\n  return x * 2;\n}\nfunction tambah(a, b) {\n  return a + b;\n}\n</script>",
        accept: ["13"],
        inputMode: "numeric",
        explanation: "`papar()` memanggil `ganda(5)` dahulu dan menerima 10. Kemudian `tambah(10, 3)` memulangkan 13 untuk dipaparkan.",
      },
      {
        id: "f5-3.1.9-q19",
        kind: "input",
        skill: "trace",
        prompt: "Pekedai mengklik butang **Semak Stok**. Berapakah bilangan barang yang stoknya kurang daripada 5, seperti yang dipaparkan?",
        code: "<button onclick=\"semakStok()\">Semak Stok</button>\n<script>\nfunction semakStok() {\n  var stok = [3, 12, 0, 7, 1];\n  var i, bil = 0;\n  for (i = 0; i < stok.length; i++) {\n    if (stok[i] < 5) {\n      bil = bil + 1;\n    }\n  }\n  document.write(bil);\n}\n</script>",
        accept: ["3"],
        inputMode: "numeric",
        explanation: "Klik butang memanggil `semakStok()`. Nilai 3, 0 dan 1 adalah kurang daripada 5, jadi `bil` ditambah tiga kali.",
      },
      {
        id: "f5-3.1.9-q20",
        kind: "mcq",
        skill: "understand",
        prompt: "Butang pada sebuah laman web memanggil fungsi yang mengandungi `document.write(no);`. Di manakah senarai `no` dipaparkan selepas butang diklik?",
        options: [
          { id: "a", text: "Di dalam kotak pop-up alert" },
          { id: "b", text: "Di dalam medan teks borang" },
          { id: "c", text: "Pada dokumen atau halaman baharu" },
          { id: "d", text: "Pada label butang yang diklik" },
        ],
        answer: "c",
        explanation: "Apabila fungsi dipanggil oleh klik butang, `document.write()` memaparkan hasilnya pada dokumen atau halaman baharu. Kotak pop-up pula dihasilkan oleh `window.alert()`.",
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
      {
        id: "f5-3.1-b12",
        kind: "order",
        skill: "understand",
        prompt: "Kunci 12: Susun aliran komunikasi antara pengguna, pelayar web dan pelayan web apabila sebuah laman web dinamik dibuka.",
        steps: [
          { id: "s1", text: "Pengguna komputer menaip URL di pelayar web" },
          { id: "s2", text: "Pelayar web memajukan URL kepada pelayan web" },
          { id: "s3", text: "Pelayan web melaksanakan bahasa penskripan pelayan" },
          { id: "s4", text: "Pelayan web menghantar laman web kepada pelayar" },
          { id: "s5", text: "Pelayar menterjemahkan HTML dan melaksanakan penskripan klien" },
        ],
        explanation: "Penskripan pelayan dilaksanakan di pelayan sebelum laman web dihantar. Penskripan klien pula dilaksanakan oleh pelayar selepas laman web diterima.",
      },
      {
        id: "f5-3.1-b13",
        kind: "match",
        skill: "understand",
        prompt: "Kunci 13: Padankan setiap unsur kod dengan kegunaannya dalam pengaturcaraan web klien.",
        pairs: [
          { id: "p1", left: "const", right: "Mengisytiharkan nilai yang tidak boleh berubah" },
          { id: "p2", left: "return", right: "Memulangkan nilai daripada fungsi kepada pemanggil" },
          { id: "p3", left: "src", right: "Menetapkan fail .js yang dimuatkan oleh tag <script>" },
          { id: "p4", left: "%", right: "Mendapatkan baki bagi satu pembahagian" },
          { id: "p5", left: "prompt()", right: "Menerima input daripada pengguna" },
          { id: "p6", left: "onclick", right: "Melaksanakan arahan selepas butang diklik" },
        ],
        explanation: "`const` untuk pemalar, `return` untuk nilai fungsi, `src` untuk sumber skrip dan `%` untuk modulus. `prompt()` menerima input, manakala `onclick` menghubungkan klik butang dengan arahan.",
      },
      {
        id: "f5-3.1-b14",
        kind: "sort",
        skill: "analyse",
        prompt: "Kunci 14: Asingkan setiap keratan kod atau carta alir kepada struktur kawalan **jujukan**, **pilihan** atau **ulangan**.",
        buckets: [
          { id: "jujukan", label: "Jujukan" },
          { id: "pilihan", label: "Pilihan" },
          { id: "ulangan", label: "Ulangan" },
        ],
        cards: [
          { id: "c1", text: "sisi = prompt(\"Sisi: \"); luas = sisi * sisi; document.write(luas);", bucket: "jujukan" },
          { id: "c2", text: "if (luas > 50) { document.write(\"Besar\"); } else { document.write(\"Kecil\"); }", bucket: "pilihan" },
          { id: "c3", text: "do { pin = prompt(\"PIN: \"); } while (pin != 1234);", bucket: "ulangan" },
          { id: "c4", text: "Carta alir dengan anak panah yang kembali kepada syarat", bucket: "ulangan" },
          { id: "c5", text: "Carta alir satu garis lurus tanpa sebarang syarat", bucket: "jujukan" },
          { id: "c6", text: "Carta alir dengan cabang BENAR dan PALSU yang bertemu sebelum Tamat", bucket: "pilihan" },
        ],
        explanation: "Jujukan melaksanakan pernyataan satu per satu tanpa syarat. Pilihan memilih satu cabang berdasarkan syarat, manakala ulangan kembali kepada syarat supaya blok yang sama dilaksanakan semula.",
      },
      {
        id: "f5-3.1-b15",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 15: Fungsi `cariMinimum()` sepatutnya memulangkan harga terendah, iaitu `7`, tetapi ia memulangkan `-1`. Tekan baris yang mempunyai kesilapan.",
        lines: [
          "function cariMinimum(harga) {",
          "  var i, min = -1;",
          "  for (i = 0; i < harga.length; i++) {",
          "    if (harga[i] < min) {",
          "      min = harga[i];",
          "    }",
          "  }",
          "  return min;",
          "}",
          "document.write(cariMinimum([12, 7, 9]));",
        ],
        answer: 1,
        explanation: "Untuk mencari nilai minimum, nilai awal mestilah sangat tinggi, contohnya 999. Dengan nilai awal -1, tiada harga yang lebih kecil daripadanya, jadi `min` tidak pernah berubah.",
      },
      {
        id: "f5-3.1-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 16: Fungsi `kiraGenap()` sepatutnya mengira bilangan nombor **genap** dalam tatasusunan, iaitu `4`, tetapi ia memulangkan `2`. Tekan baris yang mempunyai kesilapan.",
        lines: [
          "function kiraGenap(no) {",
          "  var i, bil = 0;",
          "  for (i = 0; i < no.length; i++) {",
          "    if (no[i] % 2 == 1) {",
          "      bil = bil + 1;",
          "    }",
          "  }",
          "  return bil;",
          "}",
          "document.write(kiraGenap([4, 7, 10, 3, 8, 6]));",
        ],
        answer: 3,
        explanation: "Nombor genap mempunyai baki 0 apabila dibahagi dengan 2, jadi syaratnya ialah `no[i] % 2 == 0`. Syarat `== 1` mengira nombor ganjil, iaitu 7 dan 3.",
      },
      {
        id: "f5-3.1-b17",
        kind: "input",
        skill: "trace",
        prompt: "Kunci 17: Kedai mengenakan caj penghantaran bagi barang yang murah. Jejak atur cara di bawah. Apakah jumlah bayaran yang dipaparkan?",
        code: "const CAJ = 5;\nfunction jumlahBayaran(harga) {\n  var i, jumlah = 0;\n  for (i = 0; i < harga.length; i++) {\n    if (harga[i] >= 20) {\n      jumlah = jumlah + harga[i];\n    } else {\n      jumlah = jumlah + harga[i] + CAJ;\n    }\n  }\n  return jumlah;\n}\ndocument.write(jumlahBayaran([10, 25, 40]));",
        accept: ["80"],
        inputMode: "numeric",
        explanation: "Harga 10 tidak mencapai 20, jadi caj 5 ditambah menjadi 15. Harga 25 dan 40 dijumlahkan tanpa caj, jadi 15 + 25 + 40 = 80.",
      },
      {
        id: "f5-3.1-b18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Kunci 18: Sebuah sistem kelab mempunyai dua tugas.\n\n**Tugas 1**: Melayan permohonan mengikut urutan ketibaan.\n**Tugas 2**: Mencari satu nombor ahli dalam senarai 5000 nombor yang telah diisih.\n\nApakah kaedah paling sesuai bagi setiap tugas?",
        options: [
          { id: "a", text: "Tugas 1: carian perduaan; Tugas 2: queue" },
          { id: "b", text: "Tugas 1: queue; Tugas 2: carian perduaan" },
          { id: "c", text: "Tugas 1: isihan buih; Tugas 2: isihan pilih" },
          { id: "d", text: "Tugas 1: nilai maksimum; Tugas 2: nilai purata" },
        ],
        answer: "b",
        explanation: "*Queue* mengikut FIFO, jadi permohonan yang tiba dahulu dilayan dahulu. Carian perduaan sesuai untuk data yang banyak dan telah diisih.",
      },
      {
        id: "f5-3.1-b19",
        kind: "mcq",
        skill: "trace",
        prompt: "Kunci 19: Apakah yang berlaku selepas pengguna mengklik butang **Kira** di bawah?",
        code: "<button onclick=\"papar()\">Kira</button>\n<script>\nvar harga = [8, 15, 4];\nfunction papar() {\n  window.alert(harga[1] - harga[2]);\n}\n</script>",
        options: [
          { id: "a", text: "Kotak pop-up memaparkan -7", misconception: "mc-f5-3a-array-one-indexed" },
          { id: "b", text: "Kotak pop-up memaparkan 11" },
          { id: "c", text: "Halaman baharu memaparkan 11" },
          { id: "d", text: "Halaman baharu memaparkan -7" },
        ],
        answer: "b",
        explanation: "Klik butang memanggil `papar()`. `harga[1]` ialah 15 dan `harga[2]` ialah 4, jadi `window.alert()` memaparkan 11 dalam kotak pop-up.",
      },
      {
        id: "f5-3.1-b20",
        kind: "multi",
        skill: "analyse",
        prompt: "Kunci 20: Teliti atur cara di bawah. Pilih SEMUA pernyataan yang benar.",
        code: "function kiraPurata(no) {\n  var i, jumlah = 0;\n  for (i = 0; i < no.length; i++) {\n    jumlah = jumlah + no[i];\n  }\n  return jumlah / no.length;\n}\nvar suhu = [30, 32, 34, 28];\ndocument.write(kiraPurata(suhu));",
        options: [
          { id: "a", text: "Nilai yang dipaparkan ialah 31" },
          { id: "b", text: "Nilai yang dipaparkan ialah 124", misconception: "mc-f5-3a-mean-no-divide" },
          { id: "c", text: "kiraPurata() ialah fungsi kerana ia memulangkan nilai" },
          { id: "d", text: "suhu pada pernyataan panggilan ialah parameter sebenar" },
          { id: "e", text: "no dalam kurungan definisi ialah parameter sebenar", misconception: "mc-f5-3a-param-formal-actual" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Jumlah suhu ialah 124 dan bilangannya 4, jadi puratanya 31. `return` menjadikan `kiraPurata()` sebuah fungsi, `suhu` ialah parameter sebenar dan `no` ialah parameter rasmi.",
      },
    ],
  },
];

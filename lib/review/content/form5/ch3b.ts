import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f5-3b-client-vs-server":
    "Menganggap kod bahasa penskripan pelayan (PHP) dilaksanakan oleh pelayar web pada komputer pelanggan, sedangkan pemprosesan dilakukan sepenuhnya di pelayan web dan hasilnya dikembalikan kepada pelayar sebagai HTML.",
  "mc-f5-3b-fopen-mode-overwrite":
    "Keliru antara mod capaian fail teks 'w' (menulis dari permulaan fail dan memadamkan kandungan asal) dengan mod 'a' (menambah data di penghujung fail tanpa memadamkan rekod lama) atau mod 'r' (membaca sahaja).",
  "mc-f5-3b-file-handle-order":
    "Melakukan operasi baca atau tulis sebelum membuka fail teks menggunakan fopen(), atau menutup fail dengan fclose() sebelum operasi ke atas fail selesai.",
  "mc-f5-3b-post-vs-get":
    "Keliru antara pemboleh ubah superglobal $_POST (mencapai data borang method='POST' yang tersembunyi daripada URL) dengan $_GET (mencapai parameter pada rentetan pertanyaan URL seperti ?nomurid=CL001).",
  "mc-f5-3b-form-name-mismatch":
    "Merujuk indeks $_POST atau $_GET menggunakan nilai atribut value, type atau teks label HTML dan bukannya nilai atribut name pada elemen input borang.",
  "mc-f5-3b-explode-index":
    "Menganggap indeks tatasusunan hasil fungsi explode() bermula daripada 1 dan bukannya indeks 0, atau menterbalikkan susunan argumen explode(pemisah, rentetan).",
  "mc-f5-3b-strcmp-return":
    "Menganggap fungsi strcmp($a, $b) memulangkan nilai 1 atau True apabila dua rentetan adalah sama, sedangkan strcmp() memulangkan nilai 0 apabila kedua-dua rentetan sepadan sepenuhnya.",
  "mc-f5-3b-feof-condition":
    "Menulis syarat ulangan while (feof($f)) tanpa operator penafian '!' sehingga gelung tidak membaca baris kandungan fail teks sehingga penghujung fail.",
  "mc-f5-3b-mysqli-sequence":
    "Melaksanakan pertanyaan mysqli_query() atau mengambil rekod mysqli_fetch_array() sebelum membuat sambungan mysqli_connect() dan memilih pangkalan data mysqli_select_db().",
  "mc-f5-3b-validation-logic":
    "Menterbalikkan logik pengesahsahihan input seperti tertinggal operator penafian '!' pada !filter_var($email, FILTER_VALIDATE_EMAIL) atau keliru fungsi empty() dengan isset().",
  "mc-f5-3b-backup-vs-restore":
    "Keliru antara menu Export dalam phpMyAdmin (membuat fail sandaran .sql) dengan menu Import (memulihkan pangkalan data daripada fail sandaran .sql).",
  "mc-f5-3b-query-action-vs-select":
    "Keliru antara Pertanyaan Memilih (SELECT yang mengambil dan memaparkan data sedia ada) dengan Pertanyaan Tindakan (CREATE TABLE, INSERT INTO, UPDATE, DELETE yang mengubah struktur atau data jadual).",
  "mc-f5-3b-sql-missing-where":
    "Menulis pernyataan SQL UPDATE tanpa klausa WHERE sehingga semua rekod dalam jadual dikemas kini serentak, atau tersilap sintaks pasangan medan dan nilai dalam INSERT INTO.",
  "mc-f5-3b-session-start-missing":
    "Membaca atau menetapkan pemboleh ubah sesi $_SESSION tanpa memanggil fungsi session_start() terlebih dahulu pada bahagian permulaan atur cara PHP.",
  "mc-f5-3b-input-type":
    "Keliru antara nilai atribut type pada elemen <input>: password (aksara yang ditaip disembunyikan dengan simbol), text (aksara dipaparkan seperti biasa) dan hidden (medan tidak dipaparkan langsung tetapi nilainya tetap dihantar bersama borang).",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f5-3.2.1 — Fungsi Laman Web sebagai Penghubung Pengguna dengan Sistem dalam Rangkaian
  // game: "group-sort", draw: 8, 5 sort + 5 mcq = 10 items (~360s)
  // =========================================================================
  {
    id: "f5-3.2.1",
    code: "3.2.1",
    title: "Fungsi Laman Web sebagai Penghubung Pengguna dengan Sistem dalam Rangkaian",
    titleMs: "Fungsi Laman Web sebagai Penghubung Pengguna dengan Sistem dalam Rangkaian",
    game: "group-sort",
    objective:
      "Menjelaskan peranan laman web sebagai perantara pengguna dengan sistem rangkaian, membezakan klien web dan pelayan web dalam model pelanggan/pelayan, serta membandingkan bahasa penskripan pelayan dengan bahasa penskripan klien.",
    draw: 8,
    items: [
      {
        id: "f5-3.2.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan peranan dan ciri berikut mengikut komponen dalam model pelanggan/pelayan (client/server) bagi komunikasi Internet.",
        buckets: [
          { id: "klien", label: "Klien Web (Pelayar Web)" },
          { id: "pelayan", label: "Pelayan Web" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memohon servis atau halaman web yang spesifik daripada pelayan",
            bucket: "klien",
          },
          {
            id: "c2",
            text: "Menterjemahkan kod HTML yang diterima dan memaparkannya kepada pengguna",
            bucket: "klien",
          },
          {
            id: "c3",
            text: "Melaksanakan kod bahasa penskripan pelayan seperti PHP",
            bucket: "pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c4",
            text: "Mencari laman web yang diminta dan mengakses pangkalan data",
            bucket: "pelayan",
          },
          {
            id: "c5",
            text: "Menghantar hasil pemprosesan skrip kembali sebagai dokumen HTML",
            bucket: "pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c6",
            text: "Menyediakan antara muka borang untuk pengguna memasukkan kata kunci atau destinasi",
            bucket: "klien",
          },
        ],
        explanation: "Klien meminta dan memaparkan; pelayan mencari, memproses dan menghantar. Skrip PHP dilaksanakan di pelayan, jadi klien hanya menerima HTML yang sudah siap.",
      },
      {
        id: "f5-3.2.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kategorikan ciri pemprosesan berikut sama ada tergolong dalam Bahasa Penskripan Pelayan atau Bahasa Penskripan Klien.",
        buckets: [
          { id: "pelayan", label: "Bahasa Penskripan Pelayan" },
          { id: "klien", label: "Bahasa Penskripan Klien" },
        ],
        cards: [
          {
            id: "c1",
            text: "Tidak bergantung pada jenis atau sokongan pelayar web pengguna",
            bucket: "pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c2",
            text: "Bergantung pada pelayar web dan boleh disekat jika pelayar tidak menyokongnya",
            bucket: "klien",
          },
          {
            id: "c3",
            text: "Mencapai serta memanipulasikan rekod di dalam pangkalan data MySQL secara terus",
            bucket: "pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c4",
            text: "Memberikan maklum balas pengesahsahihan borang dengan segera sebelum borang dihantar",
            bucket: "klien",
          },
          {
            id: "c5",
            text: "Kod sumber asal seperti <?php ... ?> tidak kelihatan apabila pengguna melihat sumber halaman",
            bucket: "pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        explanation: "Tanya di mana kod itu dilaksanakan. Skrip pelayan dilaksanakan di pelayan, jadi ia boleh mencapai pangkalan data dan kodnya tidak dihantar kepada pengguna. Skrip klien dilaksanakan dalam pelayar, jadi responsnya segera tetapi bergantung pada pelayar itu.",
      },
      {
        id: "f5-3.2.1-q03",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan teknologi berikut kepada contoh Bahasa Penskripan Pelayan yang memproses data di pelayan web dan Bahasa Penanda / Penggayaan halaman.",
        buckets: [
          { id: "skrip", label: "Bahasa Penskripan Pelayan" },
          { id: "penanda", label: "Bahasa Penanda & Penggayaan (Bukan Penskripan Pelayan)" },
        ],
        cards: [
          { id: "c1", text: "PHP (Hypertext Preprocessor)", bucket: "skrip" },
          { id: "c2", text: "ASP (Active Server Pages)", bucket: "skrip" },
          { id: "c3", text: "Perl", bucket: "skrip" },
          { id: "c4", text: "Python", bucket: "skrip" },
          {
            id: "c5",
            text: "HTML (HyperText Markup Language)",
            bucket: "penanda",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c6",
            text: "CSS (Cascading Style Sheets)",
            bucket: "penanda",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        explanation: "Bahasa penskripan boleh memproses data, contohnya mengira dan membuat keputusan. HTML hanya menandakan struktur halaman dan CSS hanya menetapkan rupanya, jadi kedua-duanya tidak memproses data di pelayan.",
      },
      {
        id: "f5-3.2.1-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kelaskan contoh aplikasi laman web berikut mengikut keperluan sama ada memerlukan Laman Web Dinamik (Penskripan Pelayan) atau memadai dengan Laman Web Statik.",
        buckets: [
          { id: "dinamik", label: "Laman Web Dinamik (Penskripan Pelayan)" },
          { id: "statik", label: "Laman Web Statik" },
        ],
        cards: [
          { id: "c1", text: "Papan pesanan (message board) komuniti dalam talian", bucket: "dinamik" },
          { id: "c2", text: "Buku pelawat blog yang menyimpan komen pengunjung", bucket: "dinamik" },
          { id: "c3", text: "Sistem carian harga tiket penerbangan mengikut destinasi dan tarikh", bucket: "dinamik" },
          { id: "c4", text: "Halaman brosur maklumat sejarah sekolah yang tetap bagi semua pelawat", bucket: "statik" },
          { id: "c5", text: "Poster jadual waktu peperiksaan tahunan tanpa sebarang input pengguna", bucket: "statik" },
        ],
        explanation: "Tanya sama ada kandungannya berubah mengikut pengguna atau data. Jika halaman menyimpan komen atau mencari harga, ia perlu dinamik. Jika semua pelawat melihat kandungan yang sama, halaman statik sudah memadai.",
      },
      {
        id: "f5-3.2.1-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Berdasarkan analogi restoran bagi konsep pelanggan/pelayan dalam rangkaian, padankan situasi berikut kepada komponen sistem web yang sepadan.",
        buckets: [
          { id: "permintaan", label: "Klien & Permintaan Pengguna" },
          { id: "pemprosesan", label: "Pelayan & Pemprosesan Belakang Tabir" },
        ],
        cards: [
          { id: "c1", text: "Pelanggan memilih pesanan makanan berdasarkan menu yang dipaparkan", bucket: "permintaan" },
          { id: "c2", text: "Pengguna menaip kata kunci carian dalam pelayar web", bucket: "permintaan" },
          { id: "c3", text: "Tukang masak menyediakan hidangan mengikut pesanan khusus pelanggan", bucket: "pemprosesan" },
          {
            id: "c4",
            text: "Skrip PHP pada pelayan Apache menyaring rekod pangkalan data mengikut input pengguna",
            bucket: "pemprosesan",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        explanation: "Pelanggan restoran seperti klien kerana dia membuat permintaan. Dapur seperti pelayan kerana kerja dibuat di belakang tabir, dan pelanggan hanya menerima hasilnya.",
      },
      {
        id: "f5-3.2.1-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah laman web disifatkan sebagai penghubung atau perantara utama antara pengguna dengan sesuatu sistem dalam rangkaian Internet?",
        options: [
          {
            id: "a",
            text: "Laman web menentukan cara pengguna berinteraksi, memasukkan input dan mencapai maklumat dalam sistem",
          },
          {
            id: "b",
            text: "Laman web menggantikan keperluan pelayan web supaya pangkalan data boleh disimpan terus di dalam pelayar pengguna",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Laman web memastikan semua pengguna menerima maklumat statik yang seragam tanpa sebarang input",
          },
          {
            id: "d",
            text: "Laman web menghalang sebarang komunikasi antara komputer klien dengan komputer pelayan",
          },
        ],
        answer: "a",
        explanation:
          "Laman web bertindak sebagai perantara yang menentukan cara pengguna memasukkan input, memanipulasikan maklumat, dan sejauh mana capaian pengguna terhadap sistem seperti perbankan, enjin carian atau syarikat penerbangan.",
      },
      {
        id: "f5-3.2.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan utama bahasa penskripan pelayan berbanding dengan bahasa penskripan klien daripada aspek keserasian pelayar web?",
        options: [
          {
            id: "a",
            text: "Semua pemprosesan berlaku di pelayan, jadi skrip tidak bergantung pada sokongan atau sekatan pelayar pengguna",
          },
          {
            id: "b",
            text: "Kod penskripan pelayan dijalankan terus oleh pelayar tanpa memerlukan sambungan ke pelayan web",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Bahasa penskripan pelayan tidak memerlukan sebarang perisian pelayan seperti Apache untuk beroperasi",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "Bahasa penskripan pelayan hanya boleh dibuka menggunakan satu jenama pelayar web yang khusus",
          },
        ],
        answer: "a",
        explanation:
          "Bahasa penskripan pelayan tidak bergantung pada pelayar kerana semua pemprosesan dilaksanakan di komputer pelayan dan hanya output HTML dihantar kepada pelayar pengguna.",
      },
      {
        id: "f5-3.2.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pembangun web yang baik digalakkan menggabungkan kedua-dua bahasa penskripan klien dan bahasa penskripan pelayan dalam sesebuah laman web?",
        options: [
          {
            id: "a",
            text: "Pengesahan data di klien memberi respons segera, manakala pengesahan di pelayan menjamin keselamatan",
          },
          {
            id: "b",
            text: "Kerana pelayar web tidak dapat memaparkan tag HTML biasa tanpa bahasa penskripan pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Supaya kod PHP boleh dipindahkan untuk dijalankan sepenuhnya di dalam pelayar pengguna",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "Supaya borang tidak perlu digunakan langsung kerana data dihantar terus melalui pautan pada laman web",
          },
        ],
        answer: "a",
        explanation:
          "Gabungan penskripan klien (seperti JavaScript) dan penskripan pelayan (seperti PHP) menjadikan laman web lebih responsif di samping menjamin pengesahan keselamatan di sebelah pelayan daripada cubaan penggodaman.",
      },
      {
        id: "f5-3.2.1-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah yang berlaku pada kod PHP di dalam fail `.php` apabila seorang pengguna memohon laman web tersebut melalui pelayar web?",
        options: [
          {
            id: "a",
            text: "Pelayan web melaksanakan kod PHP itu dan menghantar hasilnya kepada pelayar dalam bentuk HTML",
          },
          {
            id: "b",
            text: "Pelayan web menghantar kod mentah `<?php ... ?>` terus kepada pelayar untuk diterjemahkan oleh komputer pengguna",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Pelayar web menukar sambungan fail `.php` kepada `.txt` sebelum menyimpannya di dalam pangkalan data",
          },
          {
            id: "d",
            text: "Kod PHP hanya dilaksanakan selepas pengguna menutup tetingkap pelayar web",
          },
        ],
        answer: "a",
        explanation:
          "Skrip Hypertext Preprocessor (PHP) diproses pada komputer pelayan (contohnya Apache dalam XAMPP), manakala pelayar klien hanya menerima dan memaparkan hasil HTML.",
      },
      {
        id: "f5-3.2.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pernyataan manakah yang BENAR tentang proses klien dan pelayan dalam persekitaran rangkaian?",
        options: [
          {
            id: "a",
            text: "Klien dan pelayan boleh berada pada komputer berbeza dalam rangkaian atau pada komputer yang sama (`localhost`)",
          },
          {
            id: "b",
            text: "Proses klien dan pelayan wajib dijalankan pada dua komputer fizikal berbeza yang disambungkan melalui Internet",
          },
          {
            id: "c",
            text: "Pelayan web bertindak memohon servis daripada pelayar web pelanggan",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "Hanya bahasa HTML sahaja yang dikategorikan sebagai bahasa penskripan pelayan",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        answer: "a",
        explanation:
          "Klien dan pelayan boleh beroperasi pada mesin berbeza yang dihubungkan menerusi rangkaian Internet ataupun pada satu komputer pembangunan yang sama melalui pelayan tempatan (`localhost`).",
      },
      {
        id: "f5-3.2.1-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Persatuan Keibubapaan mahu membina laman web baharu. Apakah yang perlu dikenal pasti terlebih dahulu?",
        options: [
          { id: "a", text: "Bilangan pelawat pada tahun pertama" },
          { id: "b", text: "Tujuan laman web itu dibina" },
          { id: "c", text: "Jenis pelayar yang digunakan oleh setiap ahli" },
          { id: "d", text: "Nama fail sandaran untuk pangkalan data" },
        ],
        answer: "b",
        explanation: "Tujuan laman web menentukan paparannya. Paparan itu pula menentukan cara pengguna memanipulasikan maklumat dan sejauh mana mereka boleh mencapai sistem.",
      },
      {
        id: "f5-3.2.1-q12",
        kind: "mcq",
        skill: "analyse",
        prompt: "Bahasa penskripan pelayan tidak bergantung pada pelayar. Namun begitu, mengapakah bahasa ini kadangkala tidak begitu selamat?",
        options: [
          { id: "a", text: "Penskripan pelayan boleh digunakan untuk menggodam laman web" },
          { id: "b", text: "Penskripan pelayan hanya berfungsi jika pelayar menyokongnya", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c", text: "Penskripan pelayan tidak dapat mencapai data dalam pangkalan data" },
          { id: "d", text: "Penskripan pelayan dilaksanakan pada komputer setiap pelawat laman", misconception: "mc-f5-3b-client-vs-server" },
        ],
        answer: "a",
        explanation: "Penskripan pelayan boleh disalahgunakan untuk menggodam laman web. Oleh sebab itu, pengesahan perlu dibuat di sebelah klien dan juga di sebelah pelayan.",
      },
      {
        id: "f5-3.2.1-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Siapakah yang membangunkan World Wide Web (WWW) pada tahun 1989 dan mencipta pelayar web yang pertama pada tahun 1990?",
        options: [
          { id: "a", text: "E. F. Codd" },
          { id: "b", text: "Bill Gates" },
          { id: "c", text: "Alan Turing" },
          { id: "d", text: "Tim Berners-Lee" },
        ],
        answer: "d",
        explanation: "Tim Berners-Lee membangunkan WWW untuk majikannya, CERN. E. F. Codd pula dikenali kerana model hubungan data.",
      },
      {
        id: "f5-3.2.1-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Saintis biologi menganalisis data genom manusia dengan bahasa penskripan pelayan. Bahasa manakah menjadi tulang belakang analisis bioinformatik?",
        options: [
          { id: "a", text: "Perl" },
          { id: "b", text: "ASP" },
          { id: "c", text: "PHP" },
          { id: "d", text: "SQL" },
        ],
        answer: "a",
        explanation: "Perl ialah tulang belakang analisis bioinformatik dan memberikan sumbangan besar dalam Projek Genom Manusia.",
      },
      {
        id: "f5-3.2.1-q15",
        kind: "sort",
        skill: "apply",
        prompt: "Mei membuka katalog buku perpustakaan dengan telefonnya. Kelaskan setiap peristiwa mengikut pihak yang melakukannya.",
        buckets: [
          { id: "klien", label: "Klien" },
          { id: "pelayan", label: "Pelayan" },
        ],
        cards: [
          { id: "c1", text: "Pelayar menghantar permintaan untuk laman katalog", bucket: "klien", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c2", text: "Laman katalog dicari selepas permintaan diterima", bucket: "pelayan", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c3", text: "Skrip PHP mencapai data buku dalam pangkalan data", bucket: "pelayan", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c4", text: "Laman yang siap dihantar balik kepada pelayar", bucket: "pelayan", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c5", text: "Kod HTML diterjemahkan dan dipaparkan pada skrin telefon", bucket: "klien", misconception: "mc-f5-3b-client-vs-server" },
        ],
        explanation: "Pelayar web ialah klien: ia memohon servis dan memaparkan laman. Pelayan web mencari laman, menjalankan skrip PHP dan memindahkan laman kepada pelayar.",
      },
      {
        id: "f5-3.2.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Pelayan web baru sahaja menerima permintaan untuk satu laman web. Apakah tindakan pelayan yang seterusnya?",
        options: [
          { id: "a", text: "Memaparkan laman pada skrin pengguna" },
          { id: "b", text: "Meminta pelayar menjalankan skrip PHP", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c", text: "Mencari laman web yang dikehendaki" },
          { id: "d", text: "Memadamkan laman lama daripada pelayar" },
        ],
        answer: "c",
        explanation: "Pelayan mencari laman yang diminta, kemudian memindahkannya kepada pelayar. Pelayar pula menterjemahkan dan memaparkan laman itu kepada pengguna.",
      },
      {
        id: "f5-3.2.1-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Laman web sebuah syarikat penerbangan perlu memaparkan harga tiket yang dikehendaki oleh pengguna. Input manakah yang perlu dimasukkan?",
        options: [
          { id: "a", text: "Tajuk dan pengarang buku" },
          { id: "b", text: "Destinasi dan tarikh perjalanan" },
          { id: "c", text: "Nama pelayar web yang digunakan" },
          { id: "d", text: "Markah dan gred murid" },
        ],
        answer: "b",
        explanation: "Setiap laman web memerlukan input yang berbeza. Sistem tiket memerlukan destinasi dan tarikh supaya harga yang betul dapat dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 2. f5-3.2.2 — Menghasilkan dan Menyimpan Data dalam Fail Teks (.txt)
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items (~368s)
  // =========================================================================
  {
    id: "f5-3.2.2",
    code: "3.2.2",
    title: "Menghasilkan dan Menyimpan Data dalam Fail Teks (.txt)",
    titleMs: "Menghasilkan dan Menyimpan Data dalam Fail Teks (.txt)",
    game: "code-complete",
    objective:
      "Menggunakan fungsi PHP fopen(), fwrite() dan fclose() berserta mod capaian fail teks yang sesuai ('r', 'w', 'a') untuk menghasilkan fail teks dan merekodkan input borang pengguna.",
    draw: 9,
    items: [
      {
        id: "f5-3.2.2-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan nama fungsi PHP pada tempat kosong `____` untuk membuka atau mencipta fail teks `LogMasuk.txt` dalam pelayan.",
        code: '<?php\n$f = ____("LogMasuk.txt", "w");\nfwrite($f, "Selamat Datang");\nfclose($f);\n?>',
        accept: ["fopen"],
        placeholder: "Nama fungsi PHP",
        traps: [
          { answer: "open", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "fwrite", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "fclose", misconception: "mc-f5-3b-file-handle-order" },
        ],
        explanation:
          "Sebelum sebarang operasi baca atau tulis dilakukan, fail teks mesti dibuka terlebih dahulu menggunakan fungsi `fopen(\"nama_fail\", \"mod_capaian\")`.",
      },
      {
        id: "f5-3.2.2-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Anda ingin merekodkan setiap nama pelawat baharu di penghujung fail `LogMasuk.txt` TANPA memadamkan rekod pelawat terdahulu. Apakah huruf mod capaian yang perlu diisi pada `____`?",
        code: '$f = fopen("LogMasuk.txt", "____");',
        accept: ["a", '"a"', "'a'"],
        placeholder: "Mod capaian",
        traps: [
          { answer: "w", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: '"w"', misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: "r", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: '"r"', misconception: "mc-f5-3b-fopen-mode-overwrite" },
        ],
        explanation:
          "Mod capaian `a` (append) membuka fail untuk ditulis bermula di akhir fail supaya rekod sedia ada kekal terpelihara, manakala mod `w` akan menulis dari awal dan memadamkan kandungan lama.",
      },
      {
        id: "f5-3.2.2-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` bagi menulis nilai pemboleh ubah `$log` ke dalam fail teks yang dirujuk oleh penunjuk `$f`.",
        code: '$log = $nama . ":" . $tarikh . PHP_EOL;\n____($f, $log);\nfclose($f);',
        accept: ["fwrite", "fputs"],
        placeholder: "Nama fungsi tulis fail",
        traps: [
          { answer: "fopen", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "fgets", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "echo", misconception: "mc-f5-3b-client-vs-server" },
        ],
        explanation:
          "Fungsi `fwrite($f, $log)` (atau aliasnya `fputs`) digunakan untuk menulis/mencatatkan rentetan teks ke dalam fail yang telah dibuka.",
      },
      {
        id: "f5-3.2.2-q04",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan pernyataan penutup pada `____` untuk menutup fail teks `$f` setelah semua teks selesai ditulis.",
        code: '$f = fopen("LogMasuk.txt", "w");\nfwrite($f, "Selamat Datang");\n____($f);',
        accept: ["fclose"],
        placeholder: "Nama fungsi tutup fail",
        traps: [
          { answer: "close", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "mysqli_close", misconception: "mc-f5-3b-mysqli-sequence" },
        ],
        explanation:
          "Pernyataan `fclose($f);` wajib dipanggil pada akhir operasi fail teks untuk membebaskan sumber penunjuk fail pada pelayan.",
      },
      {
        id: "f5-3.2.2-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi semakan PHP pada `____` bagi memastikan pengguna telah menekan butang `Submit` sebelum fail dibuka dan ditulis.",
        code: '<input type="submit" name="Submit" value="Masuk">\n...\n<?php\nif (____($_POST["Submit"])) {\n    $f = fopen("LogMasuk.txt", "a");\n}',
        accept: ["isset"],
        placeholder: "Fungsi semakan PHP",
        traps: [
          { answer: "empty", misconception: "mc-f5-3b-validation-logic" },
          { answer: "fopen", misconception: "mc-f5-3b-file-handle-order" },
        ],
        explanation:
          "`if (isset($_POST[\"Submit\"]))` menyemak sama ada butang bernama `Submit` telah ditekan dan dihantar melalui borang POST sebelum melaksanakan blok penyimpanan fail.",
      },
      {
        id: "f5-3.2.2-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan kotak teks HTML di bawah, apakah kunci indeks yang perlu diisi di dalam `$_POST['____']` untuk mengambil nama murid yang dimasukkan?",
        code: "<form method='POST'>\n  <input type='text' name='namapengguna'>\n  <input type='submit' name='Submit' value='Masuk'>\n</form>\n<?php\n$nama = $_POST['____'];\n?>",
        accept: ["namapengguna"],
        placeholder: "Nama atribut medan",
        traps: [
          { answer: "text", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "Masuk", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "Submit", misconception: "mc-f5-3b-form-name-mismatch" },
        ],
        explanation:
          "Pemboleh ubah `$_POST` merujuk nilai atribut `name` pada elemen `<input>`, iaitu `'namapengguna'`, bukannya nilai `type` (`'text'`) atau `value` butang.",
      },
      {
        id: "f5-3.2.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan antara mod capaian `w+` dengan mod capaian `a+` dalam fungsi `fopen()`?",
        options: [
          {
            id: "a",
            text: "`w+` memadamkan kandungan asal fail, manakala `a+` mengekalkannya dan menulis di penghujung fail",
          },
          {
            id: "b",
            text: "`w+` hanya membenarkan pembacaan fail sahaja, manakala `a+` hanya membenarkan penulisan fail sahaja",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "c",
            text: "`w+` mengekalkan kandungan lama fail, manakala `a+` memadamkan keseluruhan isi fail setiap kali dibuka",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "d",
            text: "`w+` dan `a+` sama sahaja, kerana kedua-duanya memadamkan kandungan asal sebelum menulis data baharu",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
        ],
        answer: "a",
        explanation:
          "Berdasarkan Jadual 3.2.1, kedua-dua `w+` dan `a+` membenarkan baca/tulis serta mencipta fail baharu jika belum wujud, tetapi `w+` memadamkan kandungan sedia ada dari awal fail manakala `a+` memelihara kandungan asal dari penghujung fail.",
      },
      {
        id: "f5-3.2.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kesan sekiranya tag `<form method='POST'>` ditulis TANPA menyatakan atribut `action` dalam sebuah fail PHP?",
        options: [
          {
            id: "a",
            text: "Data borang dihantar semula kepada fail PHP yang sama dan diproses olehnya apabila butang hantar diklik",
          },
          {
            id: "b",
            text: "Borang tersebut akan menukar kaedah penghantaran kepada `$_GET` secara paksa dan memadamkan semua input",
            misconception: "mc-f5-3b-post-vs-get",
          },
          {
            id: "c",
            text: "Pelayar web akan terus menyimpan data ke dalam fail `.txt` di komputer pelayan tanpa melalui kod PHP",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "Pelayan web Apache akan menolak permintaan tersebut dengan ralat sintaks HTML",
          },
        ],
        answer: "a",
        explanation:
          "Apabila atribut `action` tidak dinyatakan dalam `<form method='POST'>`, pengguna akan dihalakan semula ke halaman objek borang yang sama untuk diproses oleh blok PHP pada halaman tersebut.",
      },
      {
        id: "f5-3.2.2-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam pernyataan `$tarikh = date('d/m/Y h:i:s a', time());`, apakah yang diwakili oleh aksara format `Y` dan `i`?",
        options: [
          {
            id: "a",
            text: "`Y` memberikan nilai tahun 4 digit, manakala `i` memberikan nilai masa dalam minit",
          },
          {
            id: "b",
            text: "`Y` memberikan nilai tahun 2 digit, manakala `i` memberikan nilai jam 24-jam",
          },
          {
            id: "c",
            text: "`Y` memberikan nama hari dalam seminggu, manakala `i` memberikan penanda 'am' atau 'pm'",
          },
          {
            id: "d",
            text: "`Y` memberikan nombor bulan 01–12, manakala `i` memberikan tarikh hari 01–31",
          },
        ],
        answer: "a",
        explanation:
          "Dalam fungsi `date()`, `d` = hari (01–31), `m` = bulan (01–12), `Y` = tahun 4 digit, `h` = jam (01–12), `i` = minit, dan `a` = 'am' atau 'pm'.",
      },
      {
        id: "f5-3.2.2-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod PHP bagi `SimpanTeks.php` mengikut tertib yang betul untuk mencipta fail `LogMasuk.txt` dan menulis ucapan `\"Selamat Datang\"`.",
        steps: [
          { id: "s1", text: "<?php" },
          { id: "s2", text: '$f = fopen("LogMasuk.txt", "w");' },
          { id: "s3", text: 'fwrite($f, "Selamat Datang");' },
          { id: "s4", text: "fclose($f);" },
          { id: "s5", text: "?>" },
        ],
        misconception: "mc-f5-3b-file-handle-order",
        explanation:
          "Tiga langkah wajib operasi fail teks dalam PHP ialah: (1) buka fail dengan `fopen()`, (2) tulis kandungan dengan `fwrite()`, dan (3) tutup fail dengan `fclose()`.",
      },
      {
        id: "f5-3.2.2-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula blok PHP di bawah supaya nama pengguna berserta cap tarikh/masa direkodkan sebagai baris baharu dalam `LogMasuk.txt` apabila butang `Submit` ditekan.",
        steps: [
          { id: "s1", text: 'if (isset($_POST["Submit"])) {' },
          { id: "s2", text: '  $f = fopen("LogMasuk.txt", "a");' },
          { id: "s3", text: "  $nama = $_POST['namapengguna'];\n  $tarikh = date('d/m/Y h:i:s a', time());" },
          { id: "s5", text: '  $log = $nama . ":" . $tarikh . PHP_EOL;' },
          { id: "s6", text: "  fwrite($f, $log);" },
          { id: "s7", text: "  fclose($f); }" },
        ],
        altOrders: [
          ["s1", "s3", "s2", "s5", "s6", "s7"],
          ["s1", "s3", "s5", "s2", "s6", "s7"],
        ],
        misconception: "mc-f5-3b-file-handle-order",
        explanation:
          "Selepas mengesahkan `isset($_POST[\"Submit\"])`, atur cara menyediakan `$nama` dan `$tarikh`, menggabungkannya dalam `$log` dengan `PHP_EOL`, menulis `$log` menggunakan `fwrite()`, lalu menutup fail dengan `fclose()`. Fail dibuka dalam mod `\"a\"` dengan `fopen()` di dalam blok `if`, sama ada sebelum atau selepas `$nama`, `$tarikh` dan `$log` disediakan, asalkan sebelum `fwrite()`.",
      },
      {
        id: "f5-3.2.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang pengguna menaip nama dan kata laluannya di laman web. Skrip PHP kemudian menulis data itu ke dalam fail teks. Di manakah fail teks itu disimpan?",
        options: [
          { id: "a", text: "Dalam pelayar pengguna" },
          { id: "b", text: "Dalam tag HTML borang" },
          { id: "c", text: "Dalam komputer pelayan" },
          { id: "d", text: "Dalam papan kekunci pengguna" },
        ],
        answer: "c",
        explanation: "PHP dilaksanakan oleh komputer pelayan. Oleh itu, data yang dimasukkan melalui laman web disimpan dalam pelayan dalam bentuk fail teks.",
      },
      {
        id: "f5-3.2.2-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Tiga daripada empat operasi asas terhadap fail teks ialah mencipta/membuka, menulis dan membaca. Apakah operasi asas yang satu lagi?",
        options: [
          { id: "a", text: "Menyunting" },
          { id: "b", text: "Mencetak" },
          { id: "c", text: "Memampatkan" },
          { id: "d", text: "Menterjemah" },
        ],
        answer: "a",
        explanation: "Menyunting bermaksud mengubah atau menambah kandungan fail teks. Bersama mencipta/membuka, menulis dan membaca, itulah empat operasi asas.",
      },
      {
        id: "f5-3.2.2-q14",
        kind: "mcq",
        skill: "debug",
        prompt: "Skrip di bawah gagal menyimpan nama ke dalam `Tetamu.txt`. Apakah pembetulan yang perlu dibuat?",
        code: "<?php\nfwrite($f, \"Puan Salmah\");\n$f = fopen(\"Tetamu.txt\", \"w\");\nfclose($f);\n?>",
        options: [
          { id: "a", text: "Alihkan baris `fclose` ke atas baris `fwrite`", misconception: "mc-f5-3b-file-handle-order" },
          { id: "b", text: "Gantikan `fwrite` dengan `fgets` pada baris pertama" },
          { id: "c", text: "Buang baris `fclose` daripada skrip itu" },
          { id: "d", text: "Alihkan baris `fopen` ke atas baris `fwrite`" },
        ],
        answer: "d",
        explanation: "Fail teks mesti dibuka terlebih dahulu sebelum sebarang operasi dilakukan. Urutan yang betul ialah fopen, fwrite, kemudian fclose.",
      },
      {
        id: "f5-3.2.2-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pernyataan `$f = fopen(\"Skor.txt\",\"r\");`, apakah peranan `$f`?",
        options: [
          { id: "a", text: "Menyimpan bilangan baris dalam fail" },
          { id: "b", text: "Mewakili fail teks yang dibuka" },
          { id: "c", text: "Menentukan sama ada fail boleh ditulis" },
          { id: "d", text: "Menamakan semula fail kepada `f.txt`" },
        ],
        answer: "b",
        explanation: "$f ialah pemboleh ubah yang mewakili fail teks dalam pelayan. Fungsi lain seperti fwrite($f, ...) dan fclose($f) menggunakannya untuk merujuk fail yang sama.",
      },
      {
        id: "f5-3.2.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Dua skrip membuka fail yang sama. Skrip pertama hanya boleh membaca fail itu, manakala skrip kedua hanya boleh menulis. Apakah yang membezakan kedua-dua skrip ini?",
        options: [
          { id: "a", text: "Nama pemboleh ubah fail" },
          { id: "b", text: "Mod capaian dalam `fopen()`" },
          { id: "c", text: "Sambungan nama fail teks itu" },
          { id: "d", text: "Bilangan baris dalam fail teks" },
        ],
        answer: "b",
        explanation: "Mod capaian menentukan operasi yang boleh dilaksanakan pada fail. Contohnya, r untuk membaca sahaja dan w untuk menulis sahaja.",
      },
      {
        id: "f5-3.2.2-q17",
        kind: "input",
        skill: "apply",
        prompt: "Skrip perlu membaca dan menulis fail `Stok.txt` bermula dari permulaan fail, tanpa mengosongkan kandungannya. Lengkapkan mod capaian yang sesuai.",
        code: "$f = fopen(\"Stok.txt\", \"____\");",
        accept: ["r+", "\"r+\"", "'r+'", "c+", "\"c+\"", "'c+'"],
        placeholder: "Mod capaian",
        traps: [
          { answer: "w+", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: "a+", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: "w", misconception: "mc-f5-3b-fopen-mode-overwrite" },
        ],
        explanation: "Mod r+ membenarkan fail dibaca dan ditulis, dan penunjuknya bermula di permulaan fail. Mod w+ mengosongkan kandungan, manakala penunjuk mod a+ berada di hujung fail.",
      },
      {
        id: "f5-3.2.2-q18",
        kind: "input",
        skill: "recall",
        prompt: "Fail skrip `Pelawat` mengandungi teks dan kod PHP. Apakah sambungan nama fail yang mesti diberikan supaya fail ini dikenali sebagai fail PHP?",
        accept: [".php", "php", "Pelawat.php"],
        placeholder: "Sambungan fail",
        explanation: "Fail PHP mempunyai sambungan .php. Fail ini boleh mengandungi teks, kod JavaScript dan kod PHP.",
      },
      {
        id: "f5-3.2.2-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Mei menekan butang Hantar pada 5 Mac 2026. Nilai `$_POST['nama']` ialah `Mei`. Apakah nilai `$log`?",
        code: "$nama = $_POST['nama'];\n$tarikh = date('d/m/Y', time());\n$log = $nama.\":\".$tarikh;",
        options: [
          { id: "a", text: "`Mei:5/3/26`" },
          { id: "b", text: "`Mei:03/05/2026`" },
          { id: "c", text: "`Mei.05/03/2026`" },
          { id: "d", text: "`Mei:05/03/2026`" },
        ],
        answer: "d",
        explanation: "d memberikan hari dua digit (05), m memberikan bulan dua digit (03) dan Y memberikan tahun empat digit. Titik hanya mencantumkan string dan tidak dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 3. f5-3.2.3 — Membina Laman Web Unik bagi Setiap Pengguna dengan Bahasa Penskripan Pelayan (PHP)
  // game: "trace-predict", draw: 10, 7 input + 5 mcq = 12 items (~358s)
  // =========================================================================
  {
    id: "f5-3.2.3",
    code: "3.2.3",
    title: "Penggunaan Bahasa Penskripan Pelayan untuk Membina Laman Web yang Unik bagi Setiap Pengguna",
    titleMs: "Penggunaan Bahasa Penskripan Pelayan untuk Membina Laman Web yang Unik bagi Setiap Pengguna",
    game: "trace-predict",
    objective:
      "Menjejak pelaksanaan skrip PHP yang menerima input borang pengguna ($_POST / $_GET), memisahkan rekod fail teks dengan explode(), dan membandingkan rentetan menggunakan strcmp() untuk memaparkan maklumat unik setiap pengguna.",
    draw: 10,
    items: [
      {
        id: "f5-3.2.3-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak baris fail `Biodata.txt` di bawah. Apakah nilai yang disimpan di dalam `$medan[3]` selepas fungsi `explode(',', $baris)` dilaksanakan?",
        code: '$baris = "Khadijah,Malaysia,Siti Khadijah,4Bistari1,Perempuan,Kedah";\n$medan = explode(\',\', $baris);\necho $medan[3];',
        accept: ["4Bistari1", "\"4Bistari1\"", "'4Bistari1'"],
        placeholder: "Nilai $medan[3]",
        traps: [
          { answer: "Siti Khadijah", misconception: "mc-f5-3b-explode-index" },
          { answer: "Perempuan", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "Indeks tatasusunan bermula daripada `0`: `$medan[0] = \"Khadijah\"`, `$medan[1] = \"Malaysia\"`, `$medan[2] = \"Siti Khadijah\"`, maka `$medan[3]` ialah `\"4Bistari1\"`.",
      },
      {
        id: "f5-3.2.3-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Sekiranya satu baris dalam fail teks mengandungi **5 simbol koma** (`,`) yang memisahkan item data, berapakah bilangan elemen tatasusunan yang terhasil daripada `explode(',', $baris)`?",
        code: '$baris = "Ali,24,32,48,Matematik,3.20";\n$medan = explode(\',\', $baris);\necho count($medan);',
        inputMode: "numeric",
        accept: ["6"],
        placeholder: "Bilangan elemen",
        traps: [
          { answer: "5", misconception: "mc-f5-3b-explode-index" },
          { answer: "7", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "Bilangan elemen yang dipisahkan oleh fungsi `explode()` ialah `bilangan simbol koma + 1`, iaitu `5 + 1 = 6` elemen (indeks 0 hingga 5).",
      },
      {
        id: "f5-3.2.3-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Apakah nilai integer yang dipulangkan oleh fungsi `strcmp($nama, $user)` apabila kedua-dua pemboleh ubah menyimpan teks yang SAMA persis (`\"Khadijah\"`)?",
        code: '$nama = "Khadijah";\n$user = "Khadijah";\necho strcmp($nama, $user);',
        inputMode: "numeric",
        accept: ["0"],
        placeholder: "Nilai pulangan integer",
        traps: [
          { answer: "1", misconception: "mc-f5-3b-strcmp-return" },
          { answer: "true", misconception: "mc-f5-3b-strcmp-return" },
        ],
        explanation:
          "Fungsi `strcmp()` (string compare) memulangkan nilai `0` apabila kedua-dua rentetan adalah sama sepenuhnya (sifar perbezaan aksara).",
      },
      {
        id: "f5-3.2.3-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Pengguna memasukkan nilai `17` ke dalam kotak teks pada `borang.php` dan menekan butang `Hantar`. Apakah teks penuh yang dipaparkan pada pelayar oleh `berjaya.php`?",
        code: '<!-- borang.php -->\n<form action="berjaya.php" method="post">\n  Age: <input type="text" name="umur" />\n  <input type="submit" value="Hantar" />\n</form>\n\n<!-- berjaya.php -->\nSaya berumur <?php print $_POST[\'umur\']; ?> tahun.',
        accept: ["Saya berumur 17 tahun.", "Saya berumur 17 tahun"],
        placeholder: "Output penuh pada pelayar",
        traps: [
          { answer: "17", misconception: "mc-f5-3b-client-vs-server" },
          { answer: "Saya berumur umur tahun.", misconception: "mc-f5-3b-form-name-mismatch" },
        ],
        explanation:
          "Pelayan menggantikan blok `<?php print $_POST['umur']; ?>` dengan nilai `17`, lalu menghantar teks lengkap `Saya berumur 17 tahun.` kepada pelayar.",
      },
      {
        id: "f5-3.2.3-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak petikan `Biodata.php` di bawah apabila pengguna memasukkan `$nama = \"Farid\"` sedangkan `Biodata.txt` hanya mengandungi rekod `\"Khadijah\"` dan `\"Amri\"`. Apakah mesej yang akan dicetak pada akhir pelaksanaan?",
        code: '$jumpa = False;\n// Gelung menyemak semua baris Biodata.txt tetapi tiada padanan\nif ($jumpa != True)\n    print "Rekod Tidak Dijumpai";',
        accept: ["Rekod Tidak Dijumpai"],
        placeholder: "Mesej output",
        traps: [
          { answer: "False", misconception: "mc-f5-3b-strcmp-return" },
          { answer: "Tiada output", misconception: "mc-f5-3b-feof-condition" },
        ],
        explanation:
          "Kerana tiada padanan ditemui dalam gelung `while`, pemboleh ubah `$jumpa` kekal `False`. Syarat `if ($jumpa != True)` menjadi benar dan mencetak `Rekod Tidak Dijumpai`.",
      },
      {
        id: "f5-3.2.3-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Berdasarkan elemen input HTML bagi kata laluan dalam `LogMasuk.php` di bawah, apakah nilai atribut `type` yang menyebabkan aksara kata laluan dipaparkan sebagai simbol `*` atau titik tersembunyi?",
        code: '<input name="katalaluan" type="____" size="15">',
        accept: ["password"],
        placeholder: "Nilai atribut type",
        traps: [
          { answer: "katalaluan", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "hidden", misconception: "mc-f5-3b-input-type" },
          { answer: "text", misconception: "mc-f5-3b-input-type" },
        ],
        explanation:
          "Atribut `type=\"password\"` (atau `\"Password\"`) menyembunyikan aksara yang ditaip oleh pengguna dengan simbol `*` atau bulatan demi keselamatan di skrin.",
      },
      {
        id: "f5-3.2.3-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak kod di bawah dan nyatakan output tepat yang dipaparkan apabila `$nama = \"Ali\"` dan `$katalaluan = \"rahsia123\"`.",
        code: '<?php\n$baris = "Ali,rahsia,Ali bin Abu,5Sains1";\n$medan = explode(\',\', $baris);\n$user = $medan[0];\n$pass = $medan[1];\nif (strcmp("Ali", $user) == 0) {\n    if (strcmp("rahsia123", $pass) == 0) {\n        echo $medan[2];\n    } else {\n        echo "Gagal";\n    }\n}\n?>',
        accept: ["Gagal"],
        placeholder: "Output skrip",
        traps: [
          { answer: "Ali bin Abu", misconception: "mc-f5-3b-strcmp-return" },
          { answer: "Ali", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "`strcmp(\"Ali\", \"Ali\") == 0` adalah benar, tetapi `strcmp(\"rahsia123\", \"rahsia\") == 0` adalah palsu kerana kata laluan tidak sepadan, maka cabang `else` mencetak `Gagal`.",
      },
      {
        id: "f5-3.2.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bilakah sesebuah laman web dianggap unik bagi setiap pengguna?",
        options: [
          {
            id: "a",
            text: "Apabila laman memaparkan maklumat khusus milik pengguna yang log masuk, seperti biodatanya sendiri",
          },
          {
            id: "b",
            text: "Apabila pembangun menulis satu fail `.html` berasingan secara manual bagi setiap seorang pengunjung di dunia",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Apabila semua pelawat melihat kandungan jadual statik yang sama tanpa sebarang pengesahan",
          },
          {
            id: "d",
            text: "Apabila laman web tidak menggunakan sebarang pemboleh ubah atau fail simpanan data",
          },
        ],
        answer: "a",
        explanation:
          "Bahasa penskripan pelayan membolehkan satu fail templat seperti `Biodata.php` menjana paparan dinamik yang khusus mengikut identiti pengguna yang log masuk.",
      },
      {
        id: "f5-3.2.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan utama antara kaedah penghantaran borang `POST` (`$_POST`) dengan `GET` (`$_GET`) dalam PHP?",
        options: [
          {
            id: "a",
            text: "`POST` menghantar data tanpa memaparkannya pada URL, manakala `GET` memaparkan parameter data pada bar alamat URL",
          },
          {
            id: "b",
            text: "`GET` menyulitkan kata laluan secara automatik di dalam pangkalan data, manakala `POST` memaparkan kata laluan pada URL",
            misconception: "mc-f5-3b-post-vs-get",
          },
          {
            id: "c",
            text: "`POST` hanya diproses oleh pelayar klien, manakala `GET` sahaja yang dihantar ke pelayan web",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "`GET` hanya boleh menghantar nilai integer, manakala `POST` hanya boleh menghantar rentetan teks",
            misconception: "mc-f5-3b-post-vs-get",
          },
        ],
        answer: "a",
        explanation:
          "Data borang `method=\"POST\"` tidak dipaparkan pada URL pelayar, menjadikannya jauh lebih sesuai untuk maklumat sensitif seperti kata laluan berbanding `GET` yang menghantar pasangan kunci-nilai pada URL.",
      },
      {
        id: "f5-3.2.3-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Dalam atur cara `Biodata.php`, apakah tujuan pernyataan `break;` diletakkan sejurus selepas `$jumpa = True;` di dalam gelung `while (!feof($f))`?",
        options: [
          {
            id: "a",
            text: "Menamatkan gelung serta-merta sebaik sahaja rekod pengguna yang sepadan ditemui",
          },
          {
            id: "b",
            text: "Memadamkan rekod pengguna tersebut daripada fail teks `Biodata.txt`",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "c",
            text: "Menutup fail teks secara automatik tanpa memerlukan fungsi `fclose($f)`",
            misconception: "mc-f5-3b-file-handle-order",
          },
          {
            id: "d",
            text: "Melangkau baris semasa untuk terus memaparkan biodata semua murid lain di bawahnya",
          },
        ],
        answer: "a",
        explanation:
          "Apabila nama pengguna dan kata laluan telah sepadan, `break;` keluar daripada gelung `while` supaya pelayan tidak membazir masa membaca baki baris fail teks.",
      },
      {
        id: "f5-3.2.3-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah fungsi ungkapan `!feof($f)` di dalam syarat `while (!feof($f))` semasa membaca fail `Biodata.txt`?",
        options: [
          {
            id: "a",
            text: "Meneruskan ulangan membaca baris selagi penunjuk fail belum sampai ke penghujung fail",
          },
          {
            id: "b",
            text: "Membaca hanya baris terakhir fail teks dan mengabaikan semua baris awal",
            misconception: "mc-f5-3b-feof-condition",
          },
          {
            id: "c",
            text: "Memastikan fail teks dipadamkan secara automatik sebaik sahaja penunjuk sampai ke penghujung fail",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "d",
            text: "Memisahkan teks pada setiap baris menggunakan simbol koma",
          },
        ],
        answer: "a",
        explanation:
          "`feof($f)` (file end-of-file) bernilai benar apabila penghujung fail dicapai, maka `!feof($f)` memastikan gelung terus berjalan selagi masih ada kandungan untuk dibaca.",
      },
      {
        id: "f5-3.2.3-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam `LogMasuk.php`, tag borang ditulis sebagai `<form action=\"Biodata.php\" method=\"POST\">`. Apakah fungsi atribut `action=\"Biodata.php\"`?",
        options: [
          {
            id: "a",
            text: "Menentukan fail skrip pelayan yang menerima dan memproses data borang apabila butang Masuk ditekan",
          },
          {
            id: "b",
            text: "Menamakan fail teks tempat nama pengguna dan kata laluan disimpan di dalam komputer pelayan",
            misconception: "mc-f5-3b-form-name-mismatch",
          },
          {
            id: "c",
            text: "Memuat turun kod sumber PHP `Biodata.php` ke komputer pelanggan supaya dapat dijalankan oleh pelayar",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "d",
            text: "Menetapkan nama pemboleh ubah `$_POST['Biodata.php']` yang menyimpan data borang di dalam skrip",
            misconception: "mc-f5-3b-form-name-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "Atribut `action` menentukan destinasi URL atau fail skrip PHP pada pelayan yang bertanggungjawab memproses data borang yang dihantar oleh pengguna.",
      },
      {
        id: "f5-3.2.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah laman web kecil belum mempunyai pangkalan data. Nama pengguna, kata laluan dan biodata murid disimpan dalam `Biodata.txt`. Apakah peranan fail teks ini?",
        options: [
          { id: "a", text: "Bertindak seperti fail pangkalan data" },
          { id: "b", text: "Menggantikan pelayar web pengguna" },
          { id: "c", text: "Menukar kod PHP menjadi HTML" },
          { id: "d", text: "Menyulitkan kata laluan murid" },
        ],
        answer: "a",
        explanation: "Fail teks bertindak seperti fail pangkalan data kerana maklumat pengguna disimpan dahulu di dalamnya dan dibaca semula apabila pengguna log masuk.",
      },
      {
        id: "f5-3.2.3-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Setiap baris `Biodata.txt` menyimpan enam item yang dipisahkan dengan koma: nama pengguna, kata laluan, nama murid, kelas, jantina dan negeri lahir. Baris manakah yang betul?",
        options: [
          { id: "a", text: "`devi;ros7;Devi Nair;5 Arif;P;Perak`" },
          { id: "b", text: "`devi,ros7,Devi Nair,5 Arif Perak`" },
          { id: "c", text: "`devi,ros7,Devi Nair,5 Arif,P,Perak`" },
          { id: "d", text: "`Devi Nair,5 Arif,P,Perak,ros7,devi`" },
        ],
        answer: "c",
        explanation: "Baris itu mesti mempunyai enam item yang mengikut turutan yang sama dan dipisahkan dengan koma. explode() memisahkan item pada simbol koma sahaja.",
      },
      {
        id: "f5-3.2.3-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebaris fail teks mengandungi `Ali,24,32,48,Matematik,3.20`. Apakah yang ditunjukkan oleh contoh ini?",
        options: [
          { id: "a", text: "Fail teks hanya boleh menyimpan huruf" },
          { id: "b", text: "Nombor mesti berada dalam fail berasingan" },
          { id: "c", text: "Setiap baris hanya boleh ada satu item" },
          { id: "d", text: "Nombor dan teks boleh disimpan bersama" },
        ],
        answer: "d",
        explanation: "Kandungan fail teks boleh terdiri daripada nombor, teks atau kombinasi kedua-duanya. Dalam contoh ini, Ali dan Matematik ialah teks, manakala yang lain ialah nombor.",
      },
      {
        id: "f5-3.2.3-q16",
        kind: "input",
        skill: "trace",
        prompt: "Jejak kod di bawah. Apakah output yang dipaparkan?",
        code: "$baris = \"Rosli,5 Dinamik,Kedah\";\n$medan = explode(',', $baris);\nprint $medan[1];",
        accept: ["5 Dinamik", "5Dinamik"],
        placeholder: "Output",
        traps: [
          { answer: "Rosli", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation: "explode() menyimpan item pertama pada indeks 0, jadi $medan[0] ialah Rosli, $medan[1] ialah 5 Dinamik dan $medan[2] ialah Kedah.",
      },
      {
        id: "f5-3.2.3-q17",
        kind: "input",
        skill: "trace",
        prompt: "Fail `Ahli.txt` mempunyai 4 baris data dan tiada baris kosong di hujungnya. Berapakah kali badan gelung di bawah dilaksanakan?",
        code: "$f = fopen(\"Ahli.txt\", \"r\");\nwhile (!feof($f))\n{\n    $medan = explode(',', fgets($f));\n    print $medan[0].\"<br>\";\n}\nfclose($f);",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Gelung berulang selagi penghujung fail belum dicapai. fgets($f) membaca satu baris setiap kali, jadi badan gelung dilaksanakan sekali bagi setiap baris.",
      },
      {
        id: "f5-3.2.3-q18",
        kind: "input",
        skill: "trace",
        prompt: "`Biodata.txt` mengandungi tiga baris seperti di bawah, dengan susunan nama pengguna, kata laluan dan nama penuh. Nama siapakah dipaparkan apabila pengguna menaip `siti` dan `bola3`?",
        code: "ravi,bola3,Ravi Kumar\nmei,kopi8,Tan Mei\nsiti,bola3,Siti Aminah\n\nif (strcmp($nama, $medan[0]) == 0 && strcmp($katalaluan, $medan[1]) == 0)\n{\n    print $medan[2];\n}",
        accept: ["Siti Aminah"],
        placeholder: "Nama penuh",
        explanation: "Kedua-dua nama pengguna dan kata laluan mesti sepadan. Baris pertama mempunyai kata laluan yang sama tetapi nama pengguna berbeza, jadi hanya baris ketiga dipadankan.",
      },
      {
        id: "f5-3.2.3-q19",
        kind: "input",
        skill: "apply",
        prompt: "Setiap baris dalam fail teks menyimpan 8 item data buku. Berapakah simbol koma yang diperlukan dalam satu baris?",
        accept: ["7"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Bilangan item ialah bilangan koma tambah satu. Maka bilangan koma ialah 8 - 1 = 7.",
      },
      {
        id: "f5-3.2.3-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Pengguna menaip `Aini`, tetapi fail teks menyimpan `Aina`. Apakah keputusan syarat `strcmp(\"Aini\", \"Aina\") == 0`?",
        options: [
          { id: "a", text: "Benar, kerana bilangan hurufnya sama" },
          { id: "b", text: "Palsu, kerana kedua-dua teks berbeza" },
          { id: "c", text: "Benar, kerana huruf pertamanya sama" },
          { id: "d", text: "Ralat, kerana strcmp hanya menerima nombor" },
        ],
        answer: "b",
        explanation: "strcmp memulangkan 0 hanya apabila kedua-dua teks sama. Huruf terakhir berbeza, jadi hasilnya bukan 0 dan syarat menjadi palsu.",
      },
    ],
  },

  // =========================================================================
  // 4. f5-3.2.4 — Menggunakan Data yang Diimport daripada Fail Teks
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items (~368s)
  // =========================================================================
  {
    id: "f5-3.2.4",
    code: "3.2.4",
    title: "Menggunakan Data yang Diimport daripada Fail Teks",
    titleMs: "Penggunaan Data yang Diimport daripada Fail Teks untuk Menyelesaikan Masalah",
    game: "code-complete",
    objective:
      "Membaca dan mengimport data berstruktur daripada fail teks menggunakan fopen(..., 'r'), fgets(), feof(), explode() dan count() untuk menyelesaikan masalah pengiraan jumlah, purata, serta penentuan gred markah.",
    draw: 9,
    items: [
      {
        id: "f5-3.2.4-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan mod capaian pada `____` untuk membuka fail `Nombor.txt` bagi tujuan MEMBACA sahaja kandungannya dalam `Purata.php`.",
        code: '$f = fopen("Nombor.txt", "____");',
        accept: ["r", '"r"', "'r'"],
        placeholder: "Mod capaian baca",
        traps: [
          { answer: "w", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: '"w"', misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { answer: "a", misconception: "mc-f5-3b-fopen-mode-overwrite" },
        ],
        explanation:
          "Mod `r` (read) membuka fail teks hanya untuk dibaca sahaja tanpa risiko memadamkan data asal seperti mod `w`.",
      },
      {
        id: "f5-3.2.4-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk membaca satu baris teks daripada fail `$f` sebelum dipisahkan dengan koma.",
        code: "while (!feof($f)) {\n    $arrNombor = explode(',', ____($f));\n}",
        accept: ["fgets"],
        placeholder: "Fungsi baca sebaris",
        traps: [
          { answer: "fwrite", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "fopen", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "feof", misconception: "mc-f5-3b-feof-condition" },
        ],
        explanation:
          "Fungsi `fgets($f)` membaca satu baris teks daripada penunjuk fail `$f`, yang kemudiannya dipecahkan kepada tatasusunan oleh `explode(',', ...)`.",
      },
      {
        id: "f5-3.2.4-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk menentukan bilangan elemen di dalam tatasusunan `$arrNombor`.",
        code: "$bilangan = ____($arrNombor);\n$jumlah = 0;\nfor ($x = 0; $x < $bilangan; $x++) {\n    $jumlah = $jumlah + $arrNombor[$x];\n}",
        accept: ["count", "sizeof"],
        placeholder: "Fungsi kira elemen",
        traps: [
          { answer: "strlen", misconception: "mc-f5-3b-explode-index" },
          { answer: "length", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "Fungsi `count($arrNombor)` memulangkan bilangan elemen dalam tatasusunan supaya gelung `for` tahu berapa kali penjumlahan perlu diulang dan pembahagi bagi nilai purata.",
      },
      {
        id: "f5-3.2.4-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Fail `Nombor.txt` mengandungi satu baris `10,30,32,6,45,20`. Jejak `Purata.php` dan nyatakan nilai `$jumlah` selepas gelung `for` selesai dilaksanakan.",
        code: '$arrNombor = explode(\',\', "10,30,32,6,45,20");\n$bilangan = count($arrNombor);\n$jumlah = 0;\nfor ($x = 0; $x < $bilangan; $x++) {\n    $jumlah = $jumlah + $arrNombor[$x];\n}\nprint $jumlah;',
        inputMode: "numeric",
        accept: ["143"],
        placeholder: "Nilai $jumlah",
        traps: [
          { answer: "123", misconception: "mc-f5-3b-explode-index" },
          { answer: "6", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "Gelung `for` menjumlahkan kesemua 6 elemen dari indeks 0 hingga 5: `10 + 30 + 32 + 6 + 45 + 20 = 143`.",
      },
      {
        id: "f5-3.2.4-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan `gred.php` di bawah, apakah nilai `$gred` yang diumpukkan bagi baris fail `Matematik.txt` yang mengandungi `\"Nadia,68\"`?",
        code: '$medan = explode(\',\', "Nadia,68");\n$nama = $medan[0];\n$markah = $medan[1];\nif ($markah >= 80) { $gred = "A"; }\nelseif ($markah >= 70) { $gred = "B"; }\nelseif ($markah >= 60) { $gred = "C"; }\nelseif ($markah >= 50) { $gred = "D"; }\nelse { $gred = "E"; }',
        accept: ["C", '"C"', "'C'"],
        placeholder: "Gred yang diperoleh",
        traps: [
          { answer: "B", misconception: "mc-f5-3b-explode-index" },
          { answer: "D", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "`$markah` ialah `68`. Syarat `>= 80` dan `>= 70` adalah palsu, manakala `elseif ($markah >= 60)` adalah benar (julat 60–69), maka `$gred = \"C\"`.",
      },
      {
        id: "f5-3.2.4-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk memisahkan rentetan `\"1,Johor,Johor Bahru\"` berdasarkan pemisah koma kepada tatasusunan bersaiz tiga elemen.",
        code: '$data = ____(",", "1,Johor,Johor Bahru");',
        accept: ["explode"],
        placeholder: "Nama fungsi pemisah teks",
        traps: [
          { answer: "split", misconception: "mc-f5-3b-explode-index" },
          { answer: "implode", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "Fungsi `explode(pemisah, rentetan)` dalam PHP memecahkan satu rentetan teks menjadi beberapa elemen tatasusunan berdasarkan aksara pemisah yang ditetapkan.",
      },
      {
        id: "f5-3.2.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah data yang banyak lebih sesuai disimpan dalam fail teks dan diimport oleh skrip PHP berbanding meminta pengguna menaipnya satu demi satu setiap kali?",
        options: [
          {
            id: "a",
            text: "Data dalam fail boleh dibaca dan diproses berulang kali secara automatik tanpa ditaip semula",
          },
          {
            id: "b",
            text: "Fail teks melaksanakan pengiraan purata dan penentuan gred secara sendiri tanpa memerlukan sebarang kod PHP",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Fail teks menghalang penggunaan struktur ulangan seperti `while` dan `for` dalam PHP",
          },
          {
            id: "d",
            text: "Fail teks hanya boleh menyimpan data abjad sahaja dan menolak sebarang nombor integer",
          },
        ],
        answer: "a",
        explanation:
          "Menyimpan set data yang banyak di dalam fail membolehkan atur cara PHP mengimport dan memanipulasikannya (seperti mencari jumlah, purata atau senarai gred) dengan pantas tanpa kemasukan manual berulang.",
      },
      {
        id: "f5-3.2.4-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah yang akan berlaku jika pembangun tersilap menulis `$f = fopen(\"Matematik.txt\", \"w\");` pada permulaan `gred.php` ketika mahu mengimport markah murid?",
        options: [
          {
            id: "a",
            text: "Kandungan asal fail `Matematik.txt` akan terpadam menjadi kosong sebaik sahaja fail dibuka",
          },
          {
            id: "b",
            text: "Atur cara tetap membaca semua nama dan markah murid seperti biasa tanpa sebarang perubahan",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "c",
            text: "Data baharu akan ditambah di bahagian penghujung fail teks secara automatik",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
          {
            id: "d",
            text: "PHP akan menukarkan fail `Matematik.txt` menjadi jadual MySQL",
          },
        ],
        answer: "a",
        explanation:
          "Mod `\"w\"` memadamkan kandungan sedia ada dan membuka fail untuk ditulis sahaja; untuk mengimport atau membaca data fail teks, mod `\"r\"` wajib digunakan.",
      },
      {
        id: "f5-3.2.4-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Diberi pernyataan `$lokasi = explode(',', '1, Johor, Johor Bahru');`. Apakah nilai yang disimpan pada elemen pertama dan elemen ketiga tatasusunan tersebut?",
        options: [
          {
            id: "a",
            text: "Elemen pertama (`$lokasi[0]`) menyimpan `'1'` dan elemen ketiga (`$lokasi[2]`) menyimpan `' Johor Bahru'`",
          },
          {
            id: "b",
            text: "Elemen pertama (`$lokasi[1]`) menyimpan `'1'` dan elemen ketiga (`$lokasi[3]`) menyimpan `' Johor Bahru'`",
            misconception: "mc-f5-3b-explode-index",
          },
          {
            id: "c",
            text: "Elemen pertama (`$lokasi[0]`) menyimpan `','` dan elemen ketiga (`$lokasi[2]`) menyimpan `'Johor'`",
            misconception: "mc-f5-3b-explode-index",
          },
          {
            id: "d",
            text: "Keseluruhan teks disimpan dalam `$lokasi[0]` kerana `explode()` tidak menerima simbol koma",
          },
        ],
        answer: "a",
        explanation:
          "Tatasusunan PHP menggunakan indeks berasaskan sifar: elemen pertama berada pada indeks `0` (`'1'`), elemen kedua pada indeks `1` (`' Johor'`), dan elemen ketiga pada indeks `2` (`' Johor Bahru'`).",
      },
      {
        id: "f5-3.2.4-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris atur cara `Purata.php` mengikut tertib logik yang betul untuk membaca senarai nombor daripada `Nombor.txt`, mengira jumlah serta nilai purata, dan menutup fail.",
        steps: [
          { id: "s1", text: '$f = fopen("Nombor.txt", "r");' },
          { id: "s2", text: "while (!feof($f)) { $arrNombor = explode(',', fgets($f)); }" },
          { id: "s3", text: "$bilangan = count($arrNombor); $jumlah = 0;" },
          { id: "s4", text: "for ($x = 0; $x < $bilangan; $x++) { $jumlah = $jumlah + $arrNombor[$x]; }" },
          { id: "s5", text: "$purata = $jumlah / $bilangan;" },
          { id: "s6", text: 'print "Jumlah = " . $jumlah . "<br>Nilai Purata = " . $purata;' },
          { id: "s7", text: "fclose($f);" },
        ],
        altOrders: [
          ["s1", "s2", "s3", "s4", "s5", "s7", "s6"],
          ["s1", "s2", "s3", "s4", "s7", "s5", "s6"],
          ["s1", "s2", "s3", "s7", "s4", "s5", "s6"],
          ["s1", "s2", "s7", "s3", "s4", "s5", "s6"],
        ],
        misconception: "mc-f5-3b-file-handle-order",
        explanation:
          "Atur cara membuka `Nombor.txt` dalam mod baca (`\"r\"`), membaca dan memecahkan nombor ke dalam `$arrNombor`, mengira `$bilangan` dengan `count()`, menjumlahkan elemen dalam gelung `for`, membahagi untuk mendapatkan `$purata`, mencetak keputusan, dan menutup fail dengan `fclose($f)`. Oleh sebab nombor sudah disimpan dalam `$arrNombor`, `fclose($f)` boleh juga diletakkan di mana-mana selepas gelung `while` bacaan.",
      },
      {
        id: "f5-3.2.4-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula langkah pemprosesan `gred.php` bagi mengimport nama dan markah murid daripada `Matematik.txt` serta memaparkan jadual gred HTML.",
        steps: [
          { id: "s1", text: '$f = fopen("Matematik.txt", "r");' },
          { id: "s2", text: 'print "<table><th>Nama Murid</th><th>Markah</th><th>Gred</th>";' },
          { id: "s3", text: "while (!feof($f)) {" },
          { id: "s4", text: "  $medan = explode(',', fgets($f)); $nama = $medan[0]; $markah = $medan[1];" },
          { id: "s5", text: '  if ($markah >= 80) { $gred = "A"; } elseif ($markah >= 70) { $gred = "B"; } elseif ($markah >= 60) { $gred = "C"; } elseif ($markah >= 50) { $gred = "D"; } else { $gred = "E"; }' },
          { id: "s6", text: '  print "<tr><td>" . $nama . "</td><td>" . $markah . "</td><td>" . $gred . "</td></tr>"; }' },
          { id: "s7", text: 'print "</table>"; fclose($f);' },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5", "s6", "s7"]],
        misconception: "mc-f5-3b-file-handle-order",
        explanation:
          "Fail dibuka dan kepala jadual HTML dicetak (dua langkah ini boleh ditulis dalam sebarang tertib) sebelum gelung `while (!feof($f))` membaca setiap baris, menentukan gred A hingga E, mencetak baris `<tr>...</tr>`, menutup `</table>` di luar gelung, dan menutup fail.",
      },
      {
        id: "f5-3.2.4-q12",
        kind: "input",
        skill: "trace",
        prompt: "Berapakah nilai `$bilangan` selepas kod di bawah dilaksanakan?",
        code: "$arrSkor = explode(',', \"7,3,9,4\");\n$bilangan = count($arrSkor);",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "explode() memisahkan teks kepada empat elemen: 7, 3, 9 dan 4. count() memulangkan bilangan elemen, iaitu 4, bukan jumlah nilainya (23).",
      },
      {
        id: "f5-3.2.4-q13",
        kind: "input",
        skill: "trace",
        prompt: "Fail `Suhu.txt` mengandungi satu baris, iaitu `28,33,30,29`. Apakah nilai `$purata` selepas kod di bawah dilaksanakan?",
        code: "$f = fopen(\"Suhu.txt\", \"r\");\n$arrSuhu = explode(',', fgets($f));\n$bilangan = count($arrSuhu);\n$jumlah = 0;\nfor ($x = 0; $x < $bilangan; $x++)\n{\n    $jumlah = $jumlah + $arrSuhu[$x];\n}\n$purata = $jumlah / $bilangan;\nfclose($f);",
        accept: ["30"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "120", misconception: "mc-f5-3a-mean-no-divide" },
        ],
        explanation: "Jumlah ialah 28 + 33 + 30 + 29 = 120 dan bilangan elemen ialah 4. Purata = 120 / 4 = 30.",
      },
      {
        id: "f5-3.2.4-q14",
        kind: "input",
        skill: "trace",
        prompt: "Tatasusunan `$arr` menyimpan 5, 8, 4 dan 10. Apakah nilai `$jumlah` sejurus selepas ulangan dengan `$x` bernilai 2 selesai?",
        code: "$jumlah = 0;\nfor ($x = 0; $x < 4; $x++)\n{\n    $jumlah = $jumlah + $arr[$x];\n}",
        accept: ["17"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "13", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation: "$x bermula daripada 0. Selepas $x = 0, 1 dan 2, elemen yang dijumlahkan ialah 5 + 8 + 4 = 17. Nilai 10 hanya ditambah apabila $x = 3.",
      },
      {
        id: "f5-3.2.4-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Markah Hana ialah 80 dan markah Ivan ialah 79. Apakah gred yang diberikan oleh kod di bawah?",
        code: "if ($markah >= 80)\n    { $gred = \"A\"; }\nelseif ($markah >= 70)\n    { $gred = \"B\"; }\nelse\n    { $gred = \"C\"; }",
        options: [
          { id: "a", text: "Hana `A`, Ivan `B`" },
          { id: "b", text: "Hana `B`, Ivan `B`" },
          { id: "c", text: "Hana `A`, Ivan `C`" },
          { id: "d", text: "Hana `B`, Ivan `C`" },
        ],
        answer: "a",
        explanation: "80 memenuhi syarat >= 80, jadi Hana mendapat A. 79 tidak memenuhi syarat pertama tetapi memenuhi >= 70, jadi Ivan mendapat B.",
      },
      {
        id: "f5-3.2.4-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Skrip mengira purata dengan `$purata = $jumlah / 6;`. Hasilnya betul untuk fail yang ada 6 nombor, tetapi salah apabila fail mengandungi 9 nombor. Apakah pembetulan terbaik?",
        options: [
          { id: "a", text: "`$purata = $jumlah * $bilangan;`" },
          { id: "b", text: "`$purata = $jumlah / $jumlah;`" },
          { id: "c", text: "`$purata = $jumlah / $bilangan;`" },
          { id: "d", text: "`$purata = $jumlah + $bilangan;`" },
        ],
        answer: "c",
        explanation: "Purata ialah jumlah dibahagi dengan bilangan elemen. $bilangan daripada count() berubah mengikut data, jadi kod itu betul bagi sebarang saiz fail.",
      },
      {
        id: "f5-3.2.4-q17",
        kind: "order",
        skill: "apply",
        prompt: "Fail `Jualan.txt` menyimpan jualan harian dalam satu baris yang dipisahkan dengan koma. Susun langkah skrip untuk mencari purata jualan.",
        steps: [
          { id: "s1", text: "Buka `Jualan.txt` dalam mod `r`" },
          { id: "s2", text: "Baca baris dan pisahkan nilainya dengan `explode()`" },
          { id: "s3", text: "Dapatkan bilangan nilai dengan `count()`" },
          { id: "s4", text: "Tambah setiap nilai kepada jumlah dalam gelung `for`" },
          { id: "s5", text: "Bahagikan jumlah dengan bilangan nilai" },
          { id: "s6", text: "Paparkan purata jualan" },
        ],
        explanation: "Nilai mesti dibaca dan dipisahkan sebelum dikira. count() diperlukan dahulu kerana gelung for dan pembahagian menggunakan bilangan itu.",
      },
      {
        id: "f5-3.2.4-q18",
        kind: "input",
        skill: "apply",
        prompt: "Setiap baris `Matematik.txt` ditulis dalam bentuk nama diikuti markah, contohnya `Lim,85`. Lengkapkan indeks untuk mengambil markah.",
        code: "$medan = explode(',', fgets($f));\n$markah = $medan[____];",
        accept: ["1"],
        inputMode: "numeric",
        placeholder: "Indeks",
        traps: [
          { answer: "2", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation: "Item pertama selepas explode() berada pada indeks 0 (nama), jadi markah berada pada indeks 1.",
      },
    ],
  },

  // =========================================================================
  // 5. f5-3.2.5 — Menggunakan Data yang Diimport daripada Fail Pangkalan Data
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items (~368s)
  // =========================================================================
  {
    id: "f5-3.2.5",
    code: "3.2.5",
    title: "Menggunakan Data yang Diimport daripada Fail Pangkalan Data",
    titleMs: "Menggunakan Data yang Diimport dari Fail Pangkalan Data untuk Menyelesaikan Masalah",
    game: "code-complete",
    objective:
      "Melaksanakan empat langkah berturutan capaian pangkalan data MySQL dalam PHP menggunakan mysqli_connect(), mysqli_select_db(), mysqli_query(), mysqli_fetch_array() dan mysqli_close().",
    draw: 9,
    items: [
      {
        id: "f5-3.2.5-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk membuat sambungan ke pelayan pangkalan data MySQL pada komputer tempatan (`localhost`).",
        code: '$con = ____("localhost", "root", "");',
        accept: ["mysqli_connect"],
        placeholder: "Fungsi sambungan MySQLi",
        traps: [
          { answer: "mysqli_select_db", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "mysqli_query", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "fopen", misconception: "mc-f5-3b-file-handle-order" },
        ],
        explanation:
          "Fungsi `mysqli_connect(\"hoskomputer\", \"namapengguna\", \"katalaluan\")` merupakan langkah pertama untuk membina sambungan antara skrip PHP dengan pelayan MySQL.",
      },
      {
        id: "f5-3.2.5-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Selepas sambungan `$con` berjaya dibuat, lengkapkan nama fungsi PHP pada `____` untuk memilih pangkalan data bernama `dbPelajar`.",
        code: '$con = mysqli_connect("localhost", "root", "");\n____($con, "dbPelajar");',
        accept: ["mysqli_select_db"],
        placeholder: "Fungsi pilih pangkalan data",
        traps: [
          { answer: "mysqli_connect", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "mysqli_query", misconception: "mc-f5-3b-mysqli-sequence" },
        ],
        explanation:
          "Langkah kedua ialah memilih nama pangkalan data MySQL yang ingin digunakan menerusi `mysqli_select_db($con, \"dbPelajar\")`.",
      },
      {
        id: "f5-3.2.5-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk melaksanakan pernyataan pertanyaan SQL bagi mendapatkan semua rekod daripada jadual `MURID`.",
        code: '$hasil = ____($con, "SELECT * FROM MURID");',
        accept: ["mysqli_query"],
        placeholder: "Fungsi laksana pertanyaan",
        traps: [
          { answer: "mysqli_fetch_array", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "mysqli_select_db", misconception: "mc-f5-3b-mysqli-sequence" },
        ],
        explanation:
          "Fungsi `mysqli_query($con, \"SELECT * FROM MURID\")` menghantar pernyataan SQL ke pangkalan data dan memulangkan set keputusan ke dalam `$hasil`.",
      },
      {
        id: "f5-3.2.5-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` di dalam syarat gelung `while` bagi mengambil satu demi satu baris rekod daripada `$hasil` sebagai tatasusunan `$row`.",
        code: '$hasil = mysqli_query($con, "SELECT * FROM MURID");\nwhile ($row = ____($hasil)) {\n    $nama = $row[\'NAMA\'];\n    print $nama . "<br>";\n}',
        accept: ["mysqli_fetch_array", "mysqli_fetch_assoc"],
        placeholder: "Fungsi ambil baris rekod",
        traps: [
          { answer: "mysqli_query", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "mysqli_num_rows", misconception: "mc-f5-3b-mysqli-sequence" },
          { answer: "fgets", misconception: "mc-f5-3b-file-handle-order" },
        ],
        explanation:
          "Fungsi `mysqli_fetch_array($hasil)` (atau `mysqli_fetch_assoc`) mengekstrak setiap baris keputusan pertanyaan ke dalam tatasusunan `$row` supaya nilai medan seperti `$row['NAMA']` dapat dicapai.",
      },
      {
        id: "f5-3.2.5-q05",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan nama fungsi PHP pada `____` untuk menamatkan sambungan `$con` ke pangkalan data MySQL pada penghujung skrip `Senarai.php`.",
        code: 'print "</table>";\n____($con);',
        accept: ["mysqli_close"],
        placeholder: "Fungsi tamat sambungan",
        traps: [
          { answer: "fclose", misconception: "mc-f5-3b-file-handle-order" },
          { answer: "mysq1i_close", misconception: "mc-f5-3b-mysqli-sequence" },
        ],
        explanation:
          "Langkah keempat dan terakhir dalam interaksi pangkalan data ialah menamatkan sambungan menggunakan `mysqli_close($con);`.",
      },
      {
        id: "f5-3.2.5-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Jadual `MURID` mempunyai medan `NOMURID`, `NAMA`, `KELAS`, dan `NEGERILAHIR`. Lengkapkan kunci tatasusunan pada `$row['____']` untuk mengambil negeri kelahiran murid.",
        code: "while ($row = mysqli_fetch_array($hasil)) {\n    $negeri = $row['____'];\n}",
        accept: ["NEGERILAHIR"],
        placeholder: "Nama medan jadual",
        traps: [
          { answer: "negeri", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "MURID", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        explanation:
          "Indeks bersekutu pada `$row` mesti sepadan tepat dengan nama lajur/medan di dalam jadual pangkalan data, iaitu `'NEGERILAHIR'`.",
      },
      {
        id: "f5-3.2.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah keempat-empat langkah capaian pangkalan data dalam PHP (sambung → pilih pangkalan data → buat pertanyaan → tamatkan sambungan) disifatkan sebagai langkah berturutan (sequential)?",
        options: [
          {
            id: "a",
            text: "Pertanyaan tidak boleh dilaksanakan sebelum sambungan ke pelayan dibuat dan pangkalan data dipilih terlebih dahulu",
          },
          {
            id: "b",
            text: "Kesemua empat fungsi tersebut boleh dipanggil dalam sebarang susunan rawak tanpa menjejaskan output",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
          {
            id: "c",
            text: "Sambungan pangkalan data mesti ditutup dengan `mysqli_close()` sebelum `mysqli_query()` dilaksanakan",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
          {
            id: "d",
            text: "Setiap langkah perlu ditulis di dalam empat pelayar web yang berlainan",
          },
        ],
        answer: "a",
        explanation:
          "Setiap langkah bergantung pada hasil langkah sebelumnya: `$con` daripada `mysqli_connect()` diperlukan oleh `mysqli_select_db()` dan `mysqli_query()`, sebelum akhirnya ditutup dengan `mysqli_close($con)`.",
      },
      {
        id: "f5-3.2.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi blok semakan `if (!$con) { die('Sambungan Gagal' . mysqli_connect_error()); }` sejurus selepas `mysqli_connect()`?",
        options: [
          {
            id: "a",
            text: "Menghentikan skrip dan memaparkan punca ralat jika sambungan ke pelayan MySQL gagal",
          },
          {
            id: "b",
            text: "Memadamkan pangkalan data secara automatik apabila sambungan berjaya dibuat supaya data lama tidak bertindih",
          },
          {
            id: "c",
            text: "Menyenaraikan semua rekod daripada jadual `MURID` apabila `$con` bernilai benar",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
          {
            id: "d",
            text: "Menyulitkan kata laluan pengguna di dalam pelayar web",
          },
        ],
        answer: "a",
        explanation:
          "Jika sambungan gagal, `$con` bernilai palsu (`!$con` menjadi benar). Fungsi `die()` menamatkan skrip dengan segera sambil mencetak mesej ralat sambungan `mysqli_connect_error()`.",
      },
      {
        id: "f5-3.2.5-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengapakah medan sensitif dalam jadual pangkalan data seperti kata laluan dan nombor kad kredit lazimnya disimpan dalam bentuk yang telah dienkripsikan (encrypted)?",
        options: [
          {
            id: "a",
            text: "Supaya data sulit tidak dapat dibaca oleh pihak tidak sah jika pangkalan data diceroboh",
          },
          {
            id: "b",
            text: "Supaya fungsi `mysqli_connect()` tidak lagi memerlukan nama hos dan nama pengguna semasa membuat sambungan",
          },
          {
            id: "c",
            text: "Untuk menukarkan jadual MySQL kepada fail teks `.txt` biasa",
          },
          {
            id: "d",
            text: "Kerana MySQL tidak mampu menyimpan aksara huruf biasa di dalam medan `varchar`",
          },
        ],
        answer: "a",
        explanation:
          "Enkripsi (penyulitan) melindungi data sensitif seperti kata laluan dan nombor kad kredit supaya tidak dapat dibaca dalam teks biasa oleh pihak yang tidak dibenarkan.",
      },
      {
        id: "f5-3.2.5-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod PHP mengikut empat langkah berturutan yang betul untuk menyambung ke pangkalan data `dbPelajar`, mendapatkan rekod `MURID`, dan menutup sambungan.",
        steps: [
          { id: "s1", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s2", text: "if (!$con) { die('Sambungan Gagal' . mysqli_connect_error()); }" },
          { id: "s3", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s4", text: '$hasil = mysqli_query($con, "SELECT * FROM MURID");' },
          { id: "s5", text: "mysqli_close($con);" },
        ],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "Urutan wajib ialah: buat sambungan (`mysqli_connect`), sahkan sambungan (`if (!$con)`), pilih pangkalan data (`mysqli_select_db`), jalankan pertanyaan (`mysqli_query`), dan tutup sambungan (`mysqli_close`).",
      },
      {
        id: "f5-3.2.5-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula bahagian atur cara `Senarai.php` untuk memaparkan semua rekod jadual `MURID` di dalam jadual HTML selepas pangkalan data dipilih.",
        steps: [
          { id: "s1", text: 'print "<table border=\'1\'><tr><th>No Murid</th><th>Nama</th></tr>";' },
          { id: "s2", text: '$hasil = mysqli_query($con, "SELECT * FROM MURID");' },
          { id: "s3", text: "while ($row = mysqli_fetch_array($hasil)) {" },
          { id: "s4", text: "  $nomurid = $row['NOMURID']; $nama = $row['NAMA'];" },
          { id: "s5", text: '  print "<tr><td>" . $nomurid . "</td><td>" . $nama . "</td></tr>"; }' },
          { id: "s6", text: 'print "</table>"; mysqli_close($con);' },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5", "s6"]],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "Kepala jadual dicetak dan `mysqli_query()` dijalankan (dua langkah ini boleh ditulis dalam sebarang tertib) sebelum gelung `while ($row = mysqli_fetch_array($hasil))` mengekstrak setiap medan dan mencetak baris `<tr>`, diikuti penutup `</table>` dan `mysqli_close($con)`.",
      },
      {
        id: "f5-3.2.5-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam `mysqli_connect(\"localhost\",\"root\",\"\")`, apakah yang diwakili oleh `\"root\"`?",
        options: [
          { id: "a", text: "Nama pengguna pangkalan data" },
          { id: "b", text: "Nama pangkalan data yang dipilih" },
          { id: "c", text: "Kata laluan pangkalan data" },
          { id: "d", text: "Nama jadual yang hendak dicapai" },
        ],
        answer: "a",
        explanation: "Tiga nilai itu ialah nama hos (localhost), nama pengguna (root) dan kata laluan (kosong). Nama pangkalan data dipilih kemudian dengan mysqli_select_db.",
      },
      {
        id: "f5-3.2.5-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Sambungan kepada pelayan telah disimpan dalam `$con`. Pernyataan manakah memilih pangkalan data `dbKoperasi` dengan betul?",
        options: [
          { id: "a", text: "`mysqli_query($con, \"dbKoperasi\");`" },
          { id: "b", text: "`mysqli_select_db($con, \"dbKoperasi\");`" },
          { id: "c", text: "`mysqli_connect($con, \"dbKoperasi\");`" },
          { id: "d", text: "`mysqli_close($con, \"dbKoperasi\");`" },
        ],
        answer: "b",
        explanation: "mysqli_select_db menerima sambungan dan nama pangkalan data. mysqli_query pula menerima pernyataan SQL, bukan nama pangkalan data.",
      },
      {
        id: "f5-3.2.5-q14",
        kind: "input",
        skill: "trace",
        prompt: "Jadual `GURU` mempunyai 5 rekod. Berapakah kali perkataan `Cikgu` dicetak oleh kod di bawah?",
        code: "$hasil = mysqli_query($con, \"SELECT * FROM GURU\");\nwhile ($row = mysqli_fetch_array($hasil))\n{\n    print \"Cikgu \".$row['NAMA'].\"<br>\";\n}",
        accept: ["5"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Pertanyaan SELECT tanpa WHERE mengambil kelima-lima rekod. Setiap ulangan while mengambil satu rekod, jadi print dilaksanakan 5 kali.",
      },
      {
        id: "f5-3.2.5-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Rekod semasa dalam `$row` mempunyai `NOMURID` CL009, `NAMA` Farah, `KELAS` 5 Bakti dan `NEGERILAHIR` Johor. Apakah output kod di bawah?",
        code: "print $row['NAMA'].\"-\".$row['KELAS'];",
        options: [
          { id: "a", text: "CL009-Farah" },
          { id: "b", text: "NAMA-KELAS" },
          { id: "c", text: "5 Bakti-Farah" },
          { id: "d", text: "Farah-5 Bakti" },
        ],
        answer: "d",
        explanation: "Nilai diambil daripada rekod dengan nama medan sebagai kunci. $row['NAMA'] memberikan Farah dan $row['KELAS'] memberikan 5 Bakti.",
      },
      {
        id: "f5-3.2.5-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Skrip di bawah tidak dapat memaparkan rekod daripada jadual `AHLI` dalam pangkalan data `dbKelab`. Langkah manakah yang tertinggal?",
        code: "$con = mysqli_connect(\"localhost\",\"root\",\"\");\n$hasil = mysqli_query($con,\"SELECT * FROM AHLI\");\nwhile ($row = mysqli_fetch_array($hasil))\n{\n    print $row['NAMA'];\n}\nmysqli_close($con);",
        options: [
          { id: "a", text: "Membuat sambungan" },
          { id: "b", text: "Membuat pertanyaan" },
          { id: "c", text: "Memilih pangkalan data" },
          { id: "d", text: "Menamatkan sambungan" },
        ],
        answer: "c",
        explanation: "Empat langkahnya berturutan: sambung, pilih pangkalan data, buat pertanyaan dan tamatkan sambungan. mysqli_select_db($con,\"dbKelab\") perlu ada sebelum mysqli_query.",
      },
      {
        id: "f5-3.2.5-q17",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan pemboleh ubah yang mesti dihantar kepada `mysqli_fetch_array` supaya rekod buku dapat dibaca.",
        code: "$senarai = mysqli_query($con, \"SELECT * FROM BUKU\");\nwhile ($row = mysqli_fetch_array(____))\n{\n    print $row['TAJUK'];\n}",
        accept: ["$senarai", "senarai"],
        placeholder: "Nama pemboleh ubah",
        explanation: "Hasil mysqli_query disimpan dalam $senarai. mysqli_fetch_array mengambil rekod daripada hasil pertanyaan itu, bukan daripada sambungan $con.",
      },
      {
        id: "f5-3.2.5-q18",
        kind: "order",
        skill: "understand",
        prompt: "Sebuah laman web memaparkan senarai ubat daripada pangkalan data farmasi. Susun kerja yang dilakukan oleh skrip PHP.",
        steps: [
          { id: "s1", text: "Buat sambungan ke pelayan pangkalan data" },
          { id: "s2", text: "Pilih pangkalan data farmasi" },
          { id: "s3", text: "Hantar pertanyaan SELECT terhadap jadual ubat" },
          { id: "s4", text: "Ambil dan paparkan rekod satu demi satu" },
          { id: "s5", text: "Tamatkan sambungan ke pangkalan data" },
        ],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation: "Langkah-langkah ini berturutan. Data tidak boleh diperoleh tanpa sambungan, dan sambungan ditamatkan selepas semua rekod dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 6. f5-3.2.6 — Melakukan Pengesahsahihan (Validation) pada Data Input Pengguna
  // game: "bug-hunt", draw: 9, 7 bug + 4 mcq = 11 items (~356s)
  // =========================================================================
  {
    id: "f5-3.2.6",
    code: "3.2.6",
    title: "Melakukan Pengesahsahihan (Validation) pada Data Input Pengguna",
    titleMs: "Melakukan Pengesahsahihan (Validation) pada Data Input daripada Pengguna",
    game: "bug-hunt",
    objective:
      "Mengesan dan membaiki ralat logik serta sintaks dalam kod pengesahsahihan input pengguna menggunakan $_SERVER['REQUEST_METHOD'], empty(), filter_var(..., FILTER_VALIDATE_EMAIL), is_numeric(), strlen() dan htmlspecialchars().",
    draw: 9,
    items: [
      {
        id: "f5-3.2.6-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Atur cara `DaftarPelajar.php` ini sepatutnya memaparkan ralat apabila alamat e-mel TIDAK mengikut format yang sah, tetapi sebaliknya memaparkan ralat apabila e-mel adalah sah! Tekan baris yang mengandungi ralat logik tersebut.",
        lines: [
          'if (empty($_POST["email"])) {',
          '    $errEmail = "Sila Masukkan email";',
          "} else {",
          '    $email = $_POST["email"];',
          "    if (filter_var($email, FILTER_VALIDATE_EMAIL))",
          '        $errEmail = "Alamat email dimasukkan tidak mengikut format";',
          "    else",
          '        $errEmail = "";',
          "}",
        ],
        answer: 4,
        lineTraps: {
          "0": "mc-f5-3b-validation-logic",
          "3": "mc-f5-3b-form-name-mismatch",
        },
        explanation:
          "Baris ke-5 tertinggal operator penafian `!`. Ia sepatutnya ditulis `if (!filter_var($email, FILTER_VALIDATE_EMAIL))` supaya mesej ralat hanya ditetapkan apabila format e-mel TIDAK sah.",
      },
      {
        id: "f5-3.2.6-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Skrip ini sepatutnya memaparkan `\"Sila Masukkan Nama\"` apabila medan `Nama` dibiarkan kosong, tetapi ia memaparkan ralat apabila pengguna TELAH mengisi nama. Tekan baris yang salah.",
        lines: [
          'if ($_SERVER["REQUEST_METHOD"] == "POST") {',
          '    if (!empty($_POST["Nama"]))',
          '        $errName = "Sila Masukkan Nama";',
          "    else",
          '        $errName = "";',
          "}",
        ],
        answer: 1,
        lineTraps: {
          "0": "mc-f5-3b-post-vs-get",
          "2": "mc-f5-3b-validation-logic",
        },
        explanation:
          "Baris ke-2 menggunakan `!empty(...)` (tidak kosong) sedangkan kita mahu mengesan medan kosong. Ia mesti ditulis `if (empty($_POST[\"Nama\"]))`.",
      },
      {
        id: "f5-3.2.6-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Borang pendaftaran ini dihantar menggunakan `method=\"POST\"`, namun blok pengesahsahihan PHP tidak pernah dilaksanakan selepas butang `Daftar` diklik. Tekan baris yang bermasalah.",
        lines: [
          "<?php",
          '$errNoMurid = "";',
          'if ($_SERVER["REQUEST_METHOD"] == "GET") {',
          '    if (empty($_POST["NoMurid"]))',
          '        $errNoMurid = "Sila Masukkan Nombor Murid";',
          "}",
          "?>",
          '<form method="POST" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">',
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f5-3b-validation-logic",
          "7": "mc-f5-3b-client-vs-server",
        },
        explanation:
          "Baris ke-3 menyemak `\"GET\"` sedangkan borang dihantar melalui `method=\"POST\"`. Ia sepatutnya `if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\")`.",
      },
      {
        id: "f5-3.2.6-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Dalam `DaftarPelajar.php`, mesej pengesahsahihan seperti `Sila Masukkan Nama` sepatutnya dipaparkan dalam warna merah `#FF0000`, tetapi ia dipaparkan dalam warna hitam biasa. Label `Nama Murid *` pula dipaparkan dengan tulisan tebal seperti yang dikehendaki. Tekan baris yang menyebabkan masalah ini.",
        lines: [
          "<head>",
          "<title>Daftar Maklumat Murid Baru</title>",
          "<style>",
          "error { color: #FF0000; }",
          ".tajuk { font-weight: bold; }",
          "</style>",
          "</head>",
          '<td class="tajuk">Nama Murid *</td>',
          '<td><span class="error"><?php echo $errName; ?></span></td>',
        ],
        answer: 3,
        lineTraps: {
          "8": "mc-f5-3b-client-vs-server",
        },
        explanation:
          "Pemilih bagi atribut `class` mesti dimulakan dengan tanda titik, seperti `.tajuk` pada baris ke-5 yang berfungsi. Baris ke-4 `error { ... }` memilih elemen bernama `<error>` yang tidak wujud, maka ia mesti ditulis `.error { color: #FF0000; }` supaya `<span class=\"error\">` dipaparkan merah.",
      },
      {
        id: "f5-3.2.6-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pengesahsahihan markah ujian ini mesti menerima angka dalam julat `0` hingga `100` sahaja. Namun, markah negatif seperti `-15` atau markah `120` masih diterima sebagai sah! Tekan baris syarat yang salah.",
        lines: [
          '$markah = $_POST["markah"];',
          "if (empty($markah) && $markah !== '0') {",
          '    $errMarkah = "Sila masukkan markah";',
          "} elseif (!is_numeric($markah)) {",
          '    $errMarkah = "Markah mestilah angka";',
          "} elseif ($markah < 0 && $markah > 100) {",
          '    $errMarkah = "Markah mestilah antara 0 hingga 100";',
          "}",
        ],
        answer: 5,
        lineTraps: {
          "3": "mc-f5-3b-validation-logic",
        },
        explanation:
          "Tiada nombor yang boleh menjadi kurang daripada 0 DAN lebih besar daripada 100 serentak! Operator logik pada baris ke-6 sepatutnya menggunakan ATAU (`||`), iaitu `elseif ($markah < 0 || $markah > 100)`.",
      },
      {
        id: "f5-3.2.6-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Walaupun pengguna telah menaip nombor murid di dalam kotak teks, atur cara sentiasa memaparkan ralat `\"Sila Masukkan Nombor Murid\"`. Borang HTML (dua baris terakhir) adalah betul dan mengikut buku teks. Tekan baris PHP yang salah.",
        lines: [
          'if ($_SERVER["REQUEST_METHOD"] == "POST") {',
          '    if (empty($_POST["NomborMurid"]))',
          '        $errNoMurid = "Sila Masukkan Nombor Murid";',
          "    else",
          '        $errNoMurid = "";',
          "}",
          '<td>No Murid *</td>',
          '<td><input name="NoMurid" type="text" size="5"></td>',
        ],
        answer: 1,
        lineTraps: {
          "7": "mc-f5-3b-form-name-mismatch",
        },
        explanation:
          "Elemen `<input>` menggunakan atribut `name=\"NoMurid\"`, tetapi baris ke-2 menyemak `$_POST[\"NomborMurid\"]` yang tidak wujud (maka `empty()` sentiasa benar). Ia mesti `$_POST[\"NoMurid\"]`.",
      },
      {
        id: "f5-3.2.6-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Skrip ini mahu memastikan kata laluan sekurang-kurangnya 8 aksara panjang, tetapi ia menolak kata laluan 10 aksara dan menerima kata laluan 3 aksara! Tekan baris yang salah.",
        lines: [
          '$pass = $_POST["katalaluan"];',
          "if (empty($pass)) {",
          '    $errPass = "Kata laluan wajib diisi";',
          "} elseif (strlen($pass) > 8) {",
          '    $errPass = "Kata laluan mestilah sekurang-kurangnya 8 aksara";',
          "} else {",
          '    $errPass = "";',
          "}",
        ],
        answer: 3,
        lineTraps: {
          "1": "mc-f5-3b-validation-logic",
        },
        explanation:
          "Untuk memastikan panjang minimum 8 aksara, ralat patut dicetuskan apabila panjang kurang daripada 8 (`strlen($pass) < 8`), bukannya `> 8`.",
      },
      {
        id: "f5-3.2.6-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi `htmlspecialchars($_SERVER[\"PHP_SELF\"])` pada atribut `action` borang dalam `DaftarPelajar.php`?",
        options: [
          {
            id: "a",
            text: "Menukar aksara khas seperti `<` dan `>` kepada entiti HTML untuk menghalang suntikan skrip",
          },
          {
            id: "b",
            text: "Menyemak sama ada alamat e-mel pengguna mempunyai simbol `@` dan nama domain yang sah",
            misconception: "mc-f5-3b-validation-logic",
          },
          {
            id: "c",
            text: "Menyimpan data borang secara automatik ke dalam jadual MySQL tanpa menggunakan `mysqli_query()`",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
          {
            id: "d",
            text: "Memastikan semua kotak teks yang bertanda `*` tidak dibiarkan kosong sebelum borang dihantar ke pelayan",
            misconception: "mc-f5-3b-validation-logic",
          },
        ],
        answer: "a",
        explanation:
          "Fungsi `htmlspecialchars()` menukarkan aksara khas HTML (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `\"` → `&quot;`, `'` → `&#039;`) untuk mengelakkan eksploitasi skrip berbahaya melalui URL borang.",
      },
      {
        id: "f5-3.2.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah maksud simbol asterisk (`*`) yang diletakkan pada label medan seperti `No Murid *`, `Nama Murid *`, dan `E-mail *` dalam borang pendaftaran?",
        options: [
          {
            id: "a",
            text: "Menandakan medan wajib yang mesti diisi oleh pengguna sebelum data disimpan",
          },
          {
            id: "b",
            text: "Menandakan bahawa kandungan medan tersebut akan dipaparkan sebagai simbol `*` seperti medan kata laluan",
            misconception: "mc-f5-3b-form-name-mismatch",
          },
          {
            id: "c",
            text: "Menandakan medan pilihan yang boleh diabaikan oleh pengguna",
          },
          {
            id: "d",
            text: "Menandakan medan tersebut hanya menerima nilai perpuluhan sahaja",
          },
        ],
        answer: "a",
        explanation:
          "Bukan semua medan dalam borang wajib diisi (contohnya alamat atau telefon pilihan), manakala medan bertanda `*` ialah medan wajib yang mesti disahkan tidak kosong sebelum disimpan.",
      },
      {
        id: "f5-3.2.6-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pembangun laman web turut mempertimbangkan pengesahsahihan data input pada komputer pelanggan menggunakan JavaScript selain pengesahsahihan PHP di pelayan?",
        options: [
          {
            id: "a",
            text: "Pengguna menerima maklum balas segera kerana borang yang gagal disahkan tidak dihantar ke pelayan",
          },
          {
            id: "b",
            text: "Kerana pengesahsahihan JavaScript pada pelayar sudah memadai sepenuhnya dan tidak boleh dipintas langsung oleh penggodam",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Kerana PHP tidak mempunyai sebarang fungsi untuk menyemak medan kosong atau format e-mel",
            misconception: "mc-f5-3b-validation-logic",
          },
          {
            id: "d",
            text: "Supaya pangkalan data MySQL boleh dipindahkan ke dalam pelayar pelanggan",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        answer: "a",
        explanation:
          "Pengesahsahihan sebelah pelanggan dengan JavaScript memberikan maklum balas serta-merta tanpa menunggu penghantaran ke pelayan, manakala pengesahsahihan sebelah pelayan kekal wajib untuk keselamatan data.",
      },
      {
        id: "f5-3.2.6-q11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara berikut, yang manakah BUKAN antara empat cara lazim pengesahsahihan (validation) pada input pengguna dalam borang laman web?",
        options: [
          {
            id: "a",
            text: "Membuat fail sandaran `.sql` menggunakan menu Export setiap kali pengguna menaip satu aksara",
          },
          {
            id: "b",
            text: "Memastikan kandungan medan input yang wajib diisi dengan data tidak dibiarkan kosong",
          },
          {
            id: "c",
            text: "Menyemak sama ada kandungan medan mematuhi format yang ditetapkan seperti e-mel atau nombor telefon",
          },
          {
            id: "d",
            text: "Menyemak kandungan medan angka sama ada mematuhi kriteria julat tertentu seperti markah antara 0 hingga 100",
          },
        ],
        answer: "a",
        explanation:
          "Empat cara lazim pengesahsahihan input ialah: menyemak medan wajib tidak kosong, menyemak pematuhan format (e-mel/telefon), menyemak kriteria angka (contohnya 0–100), dan menyemak sama ada borang telah dihantar ke pelayan.",
      },
      {
        id: "f5-3.2.6-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Kumpulan manakah menyenaraikan empat medan input yang biasa terdapat dalam borang laman web?",
        options: [
          { id: "a", text: "Kotak teks, pelayan web, senarai pilih, kunci primer" },
          { id: "b", text: "Fail teks, butang radio, pangkalan data, butang hantar" },
          { id: "c", text: "Kotak teks, butang radio, senarai pilih, butang hantar" },
          { id: "d", text: "Kotak teks, butang radio, gelung while, fail sandaran" },
        ],
        answer: "c",
        explanation: "Borang biasanya mengandungi kotak teks (textbox), butang radio (radio button), senarai pilih (listbox) dan butang hantar (submit button).",
      },
      {
        id: "f5-3.2.6-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Medan `No Murid` ialah medan wajib dalam borang pendaftaran, tetapi pengguna membiarkannya kosong. Apakah yang berlaku semasa data disimpan ke dalam pangkalan data?",
        options: [
          { id: "a", text: "Pendaftaran berjaya seperti biasa" },
          { id: "b", text: "Pangkalan data mengisi nombor secara rawak" },
          { id: "c", text: "Semua rekod murid lain dipadamkan" },
          { id: "d", text: "Ralat berlaku dan pendaftaran gagal" },
        ],
        answer: "d",
        explanation: "Medan wajib mesti diisi. Jika kosong, ralat berlaku semasa data disimpan dan proses pendaftaran gagal, sebab itu semakan medan kosong diperlukan.",
      },
      {
        id: "f5-3.2.6-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah input pengguna perlu melalui pengesahsahihan (validation) sebelum disimpan?",
        options: [
          { id: "a", text: "Untuk menukar borang daripada HTML kepada SQL" },
          { id: "b", text: "Untuk mengelakkan ralat semasa data disimpan" },
          { id: "c", text: "Untuk mempercepat sambungan Internet pengguna" },
          { id: "d", text: "Untuk membuat salinan sandaran pangkalan data" },
        ],
        answer: "b",
        explanation: "Pengesahsahihan memastikan input lengkap dan mengikut format. Dengan itu, ralat semasa menyimpan data ke dalam pangkalan data dapat dielakkan.",
      },
      {
        id: "f5-3.2.6-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Laman `Daftar.php` baru dibuka dan pengguna belum menekan butang Hantar. Mengapakah tiada mesej ralat dipaparkan oleh kod di bawah?",
        code: "if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\")\n{\n    if (empty($_POST[\"emel\"]))\n    {\n        print \"Sila masukkan e-mel\";\n    }\n}",
        options: [
          { id: "a", text: "Borang itu belum dihantar kepada pelayan" },
          { id: "b", text: "Medan `emel` telah diisi dengan betul" },
          { id: "c", text: "Fungsi `empty()` tidak boleh menyemak e-mel" },
          { id: "d", text: "Pelayar tidak dapat memaparkan kod PHP" },
        ],
        answer: "a",
        explanation: "Baris pertama menyemak sama ada borang telah dihantar dengan kaedah POST. Selagi borang belum dihantar, semakan medan di dalamnya tidak dilaksanakan.",
      },
      {
        id: "f5-3.2.6-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah sekolah menerima pendaftaran melalui borang (form) dalam talian. Mengapakah borang ini perlu dilindungi dengan pengesahsahihan data yang betul?",
        options: [
          { id: "a", text: "Borang tanpa semakan tidak boleh memaparkan warna" },
          { id: "b", text: "Pelayan tidak boleh menerima lebih daripada satu borang" },
          { id: "c", text: "Borang dalam talian tidak boleh mempunyai kotak teks" },
          { id: "d", text: "Penggodam boleh mendapatkan data melalui borang" },
        ],
        answer: "d",
        explanation: "Borang ialah salah satu laluan yang digunakan oleh penggodam untuk mendapatkan data. Pengesahsahihan yang betul membantu melindungi data dalam borang itu.",
      },
      {
        id: "f5-3.2.6-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Skrip menerima markah hanya jika `$markah >= 0 && $markah <= 100` adalah benar. Pengguna menaip empat nilai: 100, 0, 101 dan 55. Nilai manakah ditolak?",
        options: [
          { id: "a", text: "101" },
          { id: "b", text: "100" },
          { id: "c", text: "0" },
          { id: "d", text: "55" },
        ],
        answer: "a",
        explanation: "Tanda sama dengan (=) dalam kedua-dua syarat membolehkan 0 dan 100 diterima. 101 melebihi 100, jadi syarat kedua palsu dan nilai itu ditolak.",
      },
      {
        id: "f5-3.2.6-q18",
        kind: "bug",
        skill: "debug",
        prompt: "Mesej \"Sila Masukkan Kelas\" tidak muncul apabila kotak `kelas` dibiarkan kosong tetapi kotak `nama` telah diisi. Tekan baris yang salah.",
        lines: [
          "if (empty($_POST[\"nama\"]))",
          "    { $ralatNama = \"Sila Masukkan Nama\"; }",
          "if (empty($_POST[\"nama\"]))",
          "    { $ralatKelas = \"Sila Masukkan Kelas\"; }",
        ],
        answer: 2,
        explanation: "Baris ketiga menyemak semula medan nama, bukan medan kelas. Baris itu perlu ditulis if (empty($_POST[\"kelas\"])).",
      },
      {
        id: "f5-3.2.6-q19",
        kind: "bug",
        skill: "debug",
        prompt: "Borang mempunyai kotak bernama `emel` dan `telefon`. Pengguna menaip alamat e-mel yang sah, tetapi mesej ralat e-mel tetap keluar. Tekan baris yang salah.",
        lines: [
          "$emel = $_POST[\"telefon\"];",
          "$ralatEmel = \"\";",
          "if (!filter_var($emel, FILTER_VALIDATE_EMAIL))",
          "{",
          "    $ralatEmel = \"Format e-mel tidak sah\";",
          "}",
          "print $ralatEmel;",
        ],
        answer: 0,
        lineTraps: { "2": "mc-f5-3b-validation-logic" },
        explanation: "Nilai yang disemak datang daripada kotak telefon, jadi formatnya bukan e-mel. Baris pertama perlu mengambil $_POST[\"emel\"].",
      },
    ],
  },

  // =========================================================================
  // 7. f5-3.2.7 — Membina, Mengemas Kini, Membuat Sandaran (Backup) dan Memulihkan (Restore) Pangkalan Data
  // game: "parsons", draw: 8, 5 order + 5 mcq = 10 items (~360s)
  // =========================================================================
  {
    id: "f5-3.2.7",
    code: "3.2.7",
    title: "Membina, Mengemas Kini, Membuat Sandaran (Backup) dan Memulihkan (Restore) Pangkalan Data",
    titleMs: "Membina, Mengemas kini, Membuat Sandaran (Backup) dan Memulihkan Pangkalan Data",
    game: "parsons",
    objective:
      "Menyusun prosedur melancarkan pelayan XAMPP serta menggunakan antara muka phpMyAdmin untuk membina pangkalan data, mengemas kini struktur medan jadual, membuat sandaran (Export .sql), dan memulihkan pangkalan data (Import .sql).",
    draw: 8,
    items: [
      {
        id: "f5-3.2.7-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah melancarkan persekitaran pelayan dan membuka antara muka `phpMyAdmin` pada komputer tempatan.",
        steps: [
          { id: "s1", text: "Buka tetingkap XAMPP Control Panel" },
          { id: "s2", text: "Klik butang 'Start' pada bahagian Apache dan MySQL sehingga kedua-duanya berwarna hijau" },
          { id: "s3", text: "Buka pelayar web dan taip http://localhost/dashboard pada bar alamat" },
          { id: "s4", text: "Klik menu 'phpMyAdmin' pada halaman papan pemuka XAMPP" },
        ],
        explanation:
          "Sebelum membina atau mencapai pangkalan data, Web Server Apache dan pangkalan data MySQL mesti diaktifkan daripada XAMPP Control Panel terlebih dahulu sebelum melayari `http://localhost/dashboard` dan memilih `phpMyAdmin`.",
      },
      {
        id: "f5-3.2.7-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah membina pangkalan data baharu bernama `dbPelajar` menggunakan aplikasi `phpMyAdmin`.",
        steps: [
          { id: "s1", text: "Klik menu 'Databases' pada bahagian kiri atas tetingkap phpMyAdmin" },
          { id: "s2", text: "Masukkan nama pangkalan data 'dbPelajar' di dalam ruangan 'Create database'" },
          { id: "s3", text: "Pilih piawaian penyusunan 'utf8_general_ci' pada ruangan 'Collation'" },
          { id: "s4", text: "Klik butang 'Create' untuk membina pangkalan data baharu tersebut" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        explanation:
          "Dalam `phpMyAdmin`, pangkalan data baharu dibina melalui menu `Databases` → isi nama pada `Create database` dan pilih Collation `utf8_general_ci` (dua ruangan ini boleh diisi dalam sebarang tertib) → klik `Create`.",
      },
      {
        id: "f5-3.2.7-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah untuk mengemas kini struktur jadual (mengubah atau menghapuskan medan) di dalam pangkalan data `dbPelajar` menerusi `phpMyAdmin`.",
        steps: [
          { id: "s1", text: "Log masuk ke dalam halaman phpMyAdmin" },
          { id: "s2", text: "Klik pangkalan data 'dbPelajar' dan pilih jadual yang ingin dikemas kini" },
          { id: "s3", text: "Klik tab menu 'Structure' untuk memaparkan senarai medan jadual" },
          { id: "s4", text: "Klik 'Change' untuk mengubah medan atau klik 'Drop' untuk menghapuskan medan" },
        ],
        explanation:
          "Pengemaskinian struktur medan jadual dalam `phpMyAdmin` dilakukan melalui tab `Structure`, menggunakan tindakan `Change` (ubah) atau `Drop` (hapus).",
      },
      {
        id: "f5-3.2.7-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah membuat data sandaran (`backup`) bagi pangkalan data `dbPelajar` menggunakan `phpMyAdmin`.",
        steps: [
          { id: "s1", text: "Log masuk ke dalam halaman phpMyAdmin" },
          { id: "s2", text: "Klik nama pangkalan data 'dbPelajar' yang ingin dibuat sandaran" },
          { id: "s3", text: "Klik menu 'Export' pada bar navigasi atas" },
          { id: "s4", text: "Taip nama fail sandaran seperti 'dbPelajarBackup' pada ruangan templat" },
          { id: "s5", text: "Klik butang 'Go' untuk memuat turun fail sandaran 'dbPelajarBackup.sql'" },
        ],
        misconception: "mc-f5-3b-backup-vs-restore",
        explanation:
          "Proses sandaran (`backup`) dalam `phpMyAdmin` menggunakan menu `Export` dan menghasilkan fail bersambungan `.sql` (contohnya `dbPelajarBackup.sql`).",
      },
      {
        id: "f5-3.2.7-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah memulihkan (`restore`) semula pangkalan data daripada fail sandaran `.sql` menggunakan `phpMyAdmin`.",
        steps: [
          { id: "s1", text: "Log masuk ke dalam halaman phpMyAdmin" },
          { id: "s2", text: "Klik nama pangkalan data sasaran yang ingin dipulihkan" },
          { id: "s3", text: "Klik menu 'Import' pada bar navigasi atas" },
          { id: "s4", text: "Klik butang 'Choose File' pada ruangan 'File to import' dan pilih fail sandaran .sql" },
          { id: "s5", text: "Klik butang 'GO' untuk memulihkan pangkalan data kepada keadaan asal" },
        ],
        misconception: "mc-f5-3b-backup-vs-restore",
        explanation:
          "Proses pemulihan (`restore`) memerlukan fail sandaran `.sql` yang sedia ada dan dilaksanakan menerusi menu `Import` → `Choose File` → `GO`.",
      },
      {
        id: "f5-3.2.7-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam aplikasi `phpMyAdmin`, pasangan menu manakah yang BETUL bagi proses membuat sandaran (`backup`) dan memulihkan (`restore`) pangkalan data?",
        options: [
          {
            id: "a",
            text: "Sandaran (`backup`) menggunakan menu `Export`, manakala pemulihan (`restore`) menggunakan menu `Import`",
          },
          {
            id: "b",
            text: "Sandaran (`backup`) menggunakan menu `Import`, manakala pemulihan (`restore`) menggunakan menu `Export`",
            misconception: "mc-f5-3b-backup-vs-restore",
          },
          {
            id: "c",
            text: "Kedua-dua sandaran dan pemulihan dilakukan menerusi butang `Drop` pada tab `Structure`",
          },
          {
            id: "d",
            text: "Sandaran (`backup`) menggunakan menu `Collation`, manakala pemulihan (`restore`) menggunakan menu `Change`",
          },
        ],
        answer: "a",
        explanation:
          "Arahan `Export` mengeluarkan struktur serta data pangkalan data ke dalam fail sandaran `.sql`, manakala arahan `Import` memasukkan semula fail `.sql` tersebut untuk memulihkan pangkalan data.",
      },
      {
        id: "f5-3.2.7-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi pemilihan `Collation` (seperti `utf8_general_ci`) semasa membina pangkalan data baharu dalam `phpMyAdmin`?",
        options: [
          {
            id: "a",
            text: "Menetapkan piawaian pengekodan dan penyusunan huruf serta angka dalam pangkalan data",
          },
          {
            id: "b",
            text: "Menetapkan kata laluan pentadbir bagi pelayan Apache dan MySQL dalam pakej XAMPP sebelum pangkalan data dibina",
          },
          {
            id: "c",
            text: "Membuat jadual sandaran automatik setiap jam ke dalam fail teks `.txt`",
            misconception: "mc-f5-3b-backup-vs-restore",
          },
          {
            id: "d",
            text: "Menghapuskan semua medan yang mempunyai data berulang",
          },
        ],
        answer: "a",
        explanation:
          "`Collation` mengandungi piawaian penyusunan huruf dan angka dalam jadual pangkalan data; buku teks menetapkan pemilihan `utf8_general_ci`.",
      },
      {
        id: "f5-3.2.7-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pentadbir sistem lazimnya menamakan fail sandaran dengan menyertakan tarikh dan masa seperti `BackupdbPelajar_2016-12-31_08_45_11.sql`?",
        options: [
          {
            id: "a",
            text: "Memudahkan pentadbir memilih fail sandaran yang terkini semasa proses pemulihan (Restore)",
          },
          {
            id: "b",
            text: "Kerana MySQL menolak sebarang fail `.sql` yang tidak mengandungi tarikh tahun 2016",
          },
          {
            id: "c",
            text: "Supaya fail sandaran tersebut dapat dibuka dan dipulihkan tanpa perlu menghidupkan servis MySQL dalam XAMPP",
          },
          {
            id: "d",
            text: "Untuk memadamkan pangkalan data asal sebaik sahaja jam menunjukkan pukul 8.45 pagi",
          },
        ],
        answer: "a",
        explanation:
          "Penamaan fail sandaran yang menyertakan tarikh dan masa memudahkan pentadbir memilih salinan sandaran yang tepat dan terkini apabila berlaku kehilangan atau kerosakan data.",
      },
      {
        id: "f5-3.2.7-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah sambungan fail (file extension) yang terhasil apabila pangkalan data MySQL berjaya dibuat sandaran menerusi fungsi `Export` dalam `phpMyAdmin`?",
        options: [
          { id: "a", text: "`.sql` (contohnya `dbPelajarBackup.sql`)" },
          { id: "b", text: "`.php` (contohnya `dbPelajarBackup.php`)", misconception: "mc-f5-3b-client-vs-server" },
          { id: "c", text: "`.html` (contohnya `dbPelajarBackup.html`)" },
          { id: "d", text: "`.exe` (contohnya `dbPelajarBackup.exe`)" },
        ],
        answer: "a",
        explanation:
          "Fail sandaran pangkalan data MySQL disimpan dengan sambungan `.sql` yang mengandungi arahan-arahan SQL bagi membina semula struktur jadual dan memasukkan semula rekod data.",
      },
      {
        id: "f5-3.2.7-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kemudahan membuat sandaran (`backup`) dan pemulihan (`restore`) dianggap saling melengkapi bagi menjamin keselamatan data?",
        options: [
          {
            id: "a",
            text: "Fail sandaran tidak berguna tanpa keupayaan memulihkannya apabila data rosak, dan pemulihan memerlukan fail sandaran",
          },
          {
            id: "b",
            text: "Proses pemulihan (`restore`) boleh mengembalikan semua rekod yang terpadam walaupun tiada sebarang fail sandaran pernah dibuat",
            misconception: "mc-f5-3b-backup-vs-restore",
          },
          {
            id: "c",
            text: "Kedua-duanya bertujuan menggantikan keperluan kata laluan pengguna pada laman web",
          },
          {
            id: "d",
            text: "Sandaran dan pemulihan hanya digunakan sekali sahaja semasa memasang perisian XAMPP",
          },
        ],
        answer: "a",
        explanation:
          "Sandaran menyimpan salinan selamat pangkalan data, manakala pemulihan mengembalikan salinan tersebut ke dalam sistem apabila berlaku kerosakan; kedua-duanya pelengkap utama keselamatan data.",
      },
      {
        id: "f5-3.2.7-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Pernyataan manakah menerangkan phpMyAdmin dengan betul?",
        options: [
          { id: "a", text: "Bahasa penskripan untuk membina borang" },
          { id: "b", text: "Pelayar web yang dipasang bersama XAMPP" },
          { id: "c", text: "Aplikasi GUI berasaskan web untuk MySQL" },
          { id: "d", text: "Fail teks yang menyimpan rekod murid" },
        ],
        answer: "c",
        explanation: "phpMyAdmin menyediakan antara muka grafik (GUI) yang dibuka dalam pelayar web supaya pangkalan data MySQL mudah diuruskan.",
      },
      {
        id: "f5-3.2.7-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara yang berikut, yang manakah BUKAN kegunaan phpMyAdmin?",
        options: [
          { id: "a", text: "Membina pangkalan data baharu untuk koperasi" },
          { id: "b", text: "Mereka bentuk borang HTML untuk laman web" },
          { id: "c", text: "Mengemas kini struktur jadual pangkalan data" },
          { id: "d", text: "Memulihkan pangkalan data daripada fail sandaran" },
        ],
        answer: "b",
        explanation: "phpMyAdmin digunakan untuk membina, mengemas kini, membuat sandaran dan memulihkan pangkalan data. Borang HTML ditulis dalam fail laman web.",
      },
      {
        id: "f5-3.2.7-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Cakera komputer pelayan sebuah koperasi rosak dan semua data jualan hilang. Tindakan manakah yang sepatutnya dilakukan sebelum kejadian ini?",
        options: [
          { id: "a", text: "Menukar Collation pangkalan data" },
          { id: "b", text: "Menghapuskan medan yang tidak digunakan" },
          { id: "c", text: "Membuat sandaran pangkalan data" },
          { id: "d", text: "Menamakan semula jadual jualan" },
        ],
        answer: "c",
        explanation: "Sandaran memelihara keselamatan data jika berlaku kerosakan atau kehilangan. Tanpa fail sandaran, tiada data yang boleh dipulihkan.",
      },
      {
        id: "f5-3.2.7-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Pada hari Isnin, sandaran dibuat ketika jadual mempunyai 50 rekod. Pada hari Rabu, sandaran baharu dibuat dengan 62 rekod. Pada hari Jumaat, jadual mempunyai 70 rekod apabila pangkalan data rosak. Berapakah rekod selepas sandaran terkini dipulihkan?",
        options: [
          { id: "a", text: "62 rekod" },
          { id: "b", text: "50 rekod" },
          { id: "c", text: "70 rekod" },
          { id: "d", text: "112 rekod" },
        ],
        answer: "a",
        explanation: "Pemulihan mengembalikan pangkalan data kepada keadaan semasa sandaran terkini dibuat, iaitu hari Rabu dengan 62 rekod. Rekod yang ditambah selepas itu tidak ada dalam fail sandaran.",
      },
      {
        id: "f5-3.2.7-q15",
        kind: "mcq",
        skill: "debug",
        prompt: "Dalam panel kawalan XAMPP, Apache berwarna hijau tetapi MySQL tidak. Apakah yang perlu dilakukan sebelum pangkalan data boleh dibina?",
        options: [
          { id: "a", text: "Klik butang Stop bagi Apache" },
          { id: "b", text: "Import fail sandaran yang terkini" },
          { id: "c", text: "Pasang pelayar web yang baharu" },
          { id: "d", text: "Klik butang Start bagi MySQL" },
        ],
        answer: "d",
        explanation: "Warna hijau menunjukkan servis sedang berjalan. Apache dan MySQL kedua-duanya mesti dilancarkan sebelum phpMyAdmin digunakan untuk membina pangkalan data.",
      },
      {
        id: "f5-3.2.7-q16",
        kind: "order",
        skill: "apply",
        prompt: "Pangkalan data `dbKelab` perlu disandarkan hari ini dan dipulihkan selepas ia rosak minggu depan. Susun tindakan yang betul dalam phpMyAdmin.",
        steps: [
          { id: "s1", text: "Pilih `dbKelab` dan klik menu Export" },
          { id: "s2", text: "Beri nama fail sandaran dan klik Go" },
          { id: "s3", text: "Klik menu Import selepas pangkalan data rosak" },
          { id: "s4", text: "Klik Choose File dan cari fail sandaran" },
          { id: "s5", text: "Klik Go untuk memulihkan pangkalan data" },
        ],
        misconception: "mc-f5-3b-backup-vs-restore",
        explanation: "Export menghasilkan fail sandaran .sql. Fail itu mesti wujud terlebih dahulu sebelum Import boleh memulihkan pangkalan data.",
      },
      {
        id: "f5-3.2.7-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam tab Structure phpMyAdmin, medan `Tel` perlu ditukar kepada `NoTelefon` tanpa membuang medan itu. Pautan manakah yang perlu diklik pada baris medan `Tel`?",
        options: [
          { id: "a", text: "Drop" },
          { id: "b", text: "Change" },
          { id: "c", text: "Export" },
          { id: "d", text: "Import" },
        ],
        answer: "b",
        explanation: "Change membolehkan nama atau ciri medan diubah. Drop pula menghapuskan medan itu daripada jadual.",
      },
    ],
  },

  // =========================================================================
  // 8. f5-3.2.8 — Melaksanakan Pertanyaan (Query) Pangkalan Data dalam PHP
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items (~368s)
  // =========================================================================
  {
    id: "f5-3.2.8",
    code: "3.2.8",
    title: "Melaksanakan Pertanyaan (Query) Pangkalan Data dalam PHP",
    titleMs: "Melaksanakan Beberapa Bentuk Pertanyaan (Query) Pangkalan Data",
    game: "code-complete",
    objective:
      "Membezakan Pertanyaan Tindakan dan Pertanyaan Memilih dalam SQL serta melengkapkan pernyataan CREATE TABLE, INSERT INTO, dan SELECT ... WHERE dalam skrip carian PHP.",
    draw: 9,
    items: [
      {
        id: "f5-3.2.8-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan kata kunci SQL pada `____` untuk membina sebuah jadual baharu bernama `PENGGUNA` di dalam pangkalan data.",
        code: "____ TABLE PENGGUNA (\n  NAMAPENGGUNA varchar(10) NOT NULL,\n  KATALALUAN varchar(10) NOT NULL,\n  JENISPENGGUNA int(1) NOT NULL\n);",
        accept: ["CREATE"],
        placeholder: "Kata kunci SQL",
        traps: [
          { answer: "SELECT", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "INSERT", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "MAKE", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        explanation:
          "Pernyataan `CREATE TABLE` ialah Pertanyaan Tindakan SQL yang digunakan untuk mencipta struktur jadual baharu berserta jenis data setiap medan.",
      },
      {
        id: "f5-3.2.8-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan dua kata kunci SQL pada `____` untuk menambah satu rekod murid baharu ke dalam jadual `MURID`.",
        code: '____ MURID VALUES ("1", "Siti Khadijah Sofia", "4 Bistari 1", "Kedah");',
        accept: ["INSERT INTO"],
        placeholder: "Dua kata kunci SQL",
        traps: [
          { answer: "SELECT FROM", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "ADD INTO", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "UPDATE", misconception: "mc-f5-3b-sql-missing-where" },
        ],
        explanation:
          "Arahan Pertanyaan Tindakan `INSERT INTO nama_jadual VALUES (...)` digunakan bagi memasukkan baris rekod baharu ke dalam jadual pangkalan data.",
      },
      {
        id: "f5-3.2.8-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci klausa penapisan SQL pada `____` bagi memilih semua rekod murid yang berasal dari negeri `'KEDAH'` sahaja.",
        code: "SELECT * FROM MURID ____ NEGERILAHIR = 'KEDAH';",
        accept: ["WHERE"],
        placeholder: "Kata kunci syarat SQL",
        traps: [
          { answer: "IF", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "VALUES", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        explanation:
          "Dalam Pertanyaan Memilih (`SELECT`), klausa `WHERE` menetapkan kriteria carian supaya hanya baris yang memenuhi syarat `NEGERILAHIR = 'KEDAH'` dipulangkan.",
      },
      {
        id: "f5-3.2.8-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam `Negeri.php`, elemen senarai pilih ditulis sebagai `<select id=\"PilihanNegeri\" name=\"Negeri\">`. Lengkapkan kunci `$_POST[\"____\"]` dalam `PelajarNegeri.php` untuk mengambil negeri yang dipilih pengguna.",
        code: '<!-- Negeri.php -->\n<select id="PilihanNegeri" name="Negeri">\n  <option value="Johor">Johor</option>\n</select>\n\n<!-- PelajarNegeri.php -->\n$namaNegeri = $_POST["____"];',
        accept: ["Negeri"],
        placeholder: "Kunci $_POST",
        traps: [
          { answer: "PilihanNegeri", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "Johor", misconception: "mc-f5-3b-form-name-mismatch" },
          { answer: "select", misconception: "mc-f5-3b-form-name-mismatch" },
        ],
        explanation:
          "PHP mengambil nilai pilihan `<select>` berdasarkan atribut `name=\"Negeri\"` (bukannya atribut `id=\"PilihanNegeri\"`).",
      },
      {
        id: "f5-3.2.8-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan pengendali SQL pada `____` untuk mencari semua murid yang namanya bermula dengan perkataan `'Siti'` diikuti sebarang aksara (`'Siti%'`).",
        code: "SELECT * FROM MURID WHERE NAMA ____ 'Siti%';",
        accept: ["LIKE"],
        placeholder: "Pengendali padanan corak SQL",
        traps: [
          { answer: "=", misconception: "mc-f5-3b-query-action-vs-select" },
          { answer: "==", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        explanation:
          "Pengendali `LIKE` digunakan bersama aksara kad liar `%` dalam klausa `WHERE` untuk pencarian padanan corak teks separa.",
      },
      {
        id: "f5-3.2.8-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak arahan MySQL di bawah (Latihan Pengukuhan 3.2 Soalan 9). Apakah nilai yang disimpan di dalam medan/lajur `b` pada jadual `TEST` selepas arahan ini dilaksanakan?",
        code: "INSERT INTO TEST (a, b, c) VALUES (1, 2, 3);",
        inputMode: "numeric",
        accept: ["2"],
        placeholder: "Nilai medan b",
        traps: [
          { answer: "1", misconception: "mc-f5-3b-sql-missing-where" },
          { answer: "3", misconception: "mc-f5-3b-sql-missing-where" },
        ],
        explanation:
          "Nilai dalam `VALUES (1, 2, 3)` dipadankan mengikut tertib senarai medan `(a, b, c)`: `a = 1`, `b = 2`, dan `c = 3`.",
      },
      {
        id: "f5-3.2.8-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan tepat antara **Pertanyaan Tindakan** dengan **Pertanyaan Memilih** dalam pangkalan data SQL?",
        options: [
          {
            id: "a",
            text: "Pertanyaan Tindakan mencipta jadual atau mengubah data, manakala Pertanyaan Memilih mengambil data untuk dipaparkan",
          },
          {
            id: "b",
            text: "Pertanyaan Tindakan hanya menggunakan arahan `SELECT`, manakala Pertanyaan Memilih menggunakan arahan `CREATE TABLE` dan `INSERT INTO`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c",
            text: "Pertanyaan Memilih memadamkan setiap rekod sebaik sahaja rekod tersebut dipaparkan pada skrin pelayar",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "d",
            text: "Pertanyaan Tindakan dijalankan dalam HTML biasa tanpa memerlukan pelayan MySQL",
            misconception: "mc-f5-3b-client-vs-server",
          },
        ],
        answer: "a",
        explanation:
          "Pertanyaan Tindakan mengubah struktur atau kandungan pangkalan data (`CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`), manakala Pertanyaan Memilih (`SELECT`) mengekstrak data sedia ada untuk dipaparkan, dicetak, atau disalin.",
      },
      {
        id: "f5-3.2.8-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan hasil antara pernyataan `SELECT * FROM MURID;` dengan `SELECT NAMA, KELAS FROM MURID;`?",
        options: [
          {
            id: "a",
            text: "`SELECT *` mengambil semua medan jadual `MURID`, manakala `SELECT NAMA, KELAS` hanya mengambil dua medan itu",
          },
          {
            id: "b",
            text: "`SELECT *` hanya mengambil baris pertama jadual, manakala `SELECT NAMA, KELAS` mengambil semua baris",
          },
          {
            id: "c",
            text: "`SELECT NAMA, KELAS` merupakan Pertanyaan Tindakan yang menghapuskan medan `NOMURID` dan `NEGERILAHIR` daripada jadual",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "d",
            text: "Kedua-duanya menghasilkan ralat kerana SQL tidak membenarkan pemilihan lebih daripada satu medan",
          },
        ],
        answer: "a",
        explanation:
          "Simbol `*` dalam `SELECT *` mewakili semua lajur/medan dalam jadual, manakala menyenaraikan `NAMA, KELAS` mengehadkan hasil pertanyaan kepada dua lajur tersebut sahaja.",
      },
      {
        id: "f5-3.2.8-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam pernyataan `CREATE TABLE MURID ( ..., UNIQUE KEY NOMURID (NOMURID) );`, apakah fungsi kekangan `UNIQUE KEY` pada medan `NOMURID`?",
        options: [
          {
            id: "a",
            text: "Memastikan tiada dua rekod murid dalam jadual mempunyai nilai `NOMURID` yang sama",
          },
          {
            id: "b",
            text: "Membenarkan semua murid berkongsi nilai `NOMURID` yang sama di dalam jadual",
          },
          {
            id: "c",
            text: "Menyulitkan nama murid secara automatik apabila dipaparkan dalam jadual HTML",
          },
          {
            id: "d",
            text: "Menghalang medan `NOMURID` daripada digunakan dalam klausa `WHERE`",
          },
        ],
        answer: "a",
        explanation:
          "`UNIQUE KEY` menjamin keunikan nilai dalam lajur `NOMURID` supaya setiap rekod murid mempunyai pengecam yang berbeza.",
      },
      {
        id: "f5-3.2.8-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod PHP dalam `PelajarNegeri.php` untuk menerima pilihan negeri daripada borang, melaksanakan Pertanyaan Memilih berparameter `NEGERILAHIR`, dan memaparkan keputusannya.",
        steps: [
          { id: "s1", text: '$namaNegeri = $_POST["Negeri"];' },
          { id: "s2", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s3", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s4", text: '$sql = "SELECT * FROM MURID WHERE NEGERILAHIR = \'" . $namaNegeri . "\'";' },
          { id: "s5", text: "$result = mysqli_query($con, $sql);" },
          { id: "s6", text: 'while ($row = mysqli_fetch_array($result)) { print $row["NAMA"] . "<br>"; }' },
          { id: "s7", text: "mysqli_close($con);" },
        ],
        altOrders: [
          ["s1", "s2", "s4", "s3", "s5", "s6", "s7"],
          ["s1", "s4", "s2", "s3", "s5", "s6", "s7"],
          ["s2", "s1", "s3", "s4", "s5", "s6", "s7"],
          ["s2", "s1", "s4", "s3", "s5", "s6", "s7"],
          ["s2", "s3", "s1", "s4", "s5", "s6", "s7"],
        ],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "Skrip mengambil `$_POST[\"Negeri\"]`, menyambung dan memilih `dbPelajar`, membina rentetan `$sql` dengan klausa `WHERE NEGERILAHIR`, menjalankan `mysqli_query()`, memaparkan baris melalui `mysqli_fetch_array()`, dan menutup sambungan. `$namaNegeri` dan `$sql` boleh disediakan sebelum atau selepas sambungan dibuat, asalkan `$sql` dibina selepas `$namaNegeri` dan sebelum `mysqli_query()`.",
      },
      {
        id: "f5-3.2.8-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula struktur elemen HTML dalam `Negeri.php` bagi membentuk kotak senarai pilihan negeri yang menghantar data ke `PelajarNegeri.php`.",
        steps: [
          { id: "s1", text: '<form action="PelajarNegeri.php" method="POST">' },
          { id: "s2", text: '  Pilih Negeri: <select id="PilihanNegeri" name="Negeri">' },
          { id: "s3", text: '    <option value="Johor">Johor</option>' },
          { id: "s4", text: '    <option value="Kedah">Kedah</option>' },
          { id: "s5", text: "  </select>" },
          { id: "s6", text: '  <input type="submit" value="Proses" name="submit">' },
          { id: "s7", text: "</form>" },
        ],
        altOrders: [["s1", "s2", "s4", "s3", "s5", "s6", "s7"]],
        explanation:
          "Elemen `<option>` mesti berada di dalam pasangan `<select>...</select>`, dan kedua-dua `<select>` serta butang `<input type=\"submit\">` mesti berada di dalam `<form action=\"PelajarNegeri.php\" method=\"POST\">...</form>`. Tertib dua elemen `<option>` hanya menentukan tertib paparan dalam senarai, jadi Johor atau Kedah boleh disenaraikan dahulu.",
      },
      {
        id: "f5-3.2.8-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Maklumat ahli telah disimpan dalam pangkalan data. Mekanisme manakah digunakan untuk memperoleh semula maklumat itu?",
        options: [
          { id: "a", text: "Pengesahsahihan (validation)" },
          { id: "b", text: "Pertanyaan (query)" },
          { id: "c", text: "Sandaran (backup)" },
          { id: "d", text: "Penormalan" },
        ],
        answer: "b",
        explanation: "Pertanyaan ialah mekanisme untuk memperoleh semula maklumat dalam pangkalan data. Pengesahsahihan pula menyemak input sebelum data disimpan.",
      },
      {
        id: "f5-3.2.8-q13",
        kind: "input",
        skill: "recall",
        prompt: "Struktur pertanyaan mengikut format yang telah ditetapkan. Apakah singkatan nama bahasa yang digunakan oleh kebanyakan sistem pengurusan pangkalan data untuk menulis pertanyaan?",
        accept: ["SQL", "Structured Query Language"],
        placeholder: "Tiga huruf",
        explanation: "Kebanyakan sistem pengurusan pangkalan data menggunakan Structured Query Language (SQL). PHP hanya menghantar pernyataan SQL itu kepada MySQL.",
      },
      {
        id: "f5-3.2.8-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dilakukan oleh sesuatu pertanyaan terhadap data dalam pangkalan data?",
        options: [
          { id: "a", text: "Menukar data dalam jadual kepada fail gambar yang kecil" },
          { id: "b", text: "Memindahkan pangkalan data ke komputer pelanggan" },
          { id: "c", text: "Menyemak format e-mel sebelum borang dihantar" },
          { id: "d", text: "Mencari dan menyusun data daripada satu atau lebih jadual" },
        ],
        answer: "d",
        explanation: "Pertanyaan mencari dan menyusun data mengikut kriteria carian, dan datanya boleh diambil daripada satu atau lebih jadual.",
      },
      {
        id: "f5-3.2.8-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Guru menjalankan pertanyaan untuk mendapatkan senarai murid dari Kedah. Apakah yang boleh dilakukan dengan hasil pertanyaan itu?",
        options: [
          { id: "a", text: "Dipaparkan, dicetak atau disimpan" },
          { id: "b", text: "Dipaparkan pada skrin sahaja" },
          { id: "c", text: "Disimpan sahaja tanpa paparan" },
          { id: "d", text: "Dicetak sahaja oleh pentadbir" },
        ],
        answer: "a",
        explanation: "Hasil pertanyaan boleh dipaparkan pada skrin, dicetak atau disalin/disimpan mengikut keperluan pengguna.",
      },
      {
        id: "f5-3.2.8-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Antara empat pertanyaan di bawah, yang manakah pertanyaan tindakan?",
        options: [
          { id: "a", text: "`SELECT KELAS FROM MURID WHERE NOMURID = 'CL003';`", misconception: "mc-f5-3b-query-action-vs-select" },
          { id: "b", text: "`SELECT * FROM MURID WHERE KELAS = '5A' AND NEGERILAHIR = 'KEDAH';`", misconception: "mc-f5-3b-query-action-vs-select" },
          { id: "c", text: "`UPDATE MURID SET KELAS = '5A' WHERE NOMURID = 'CL003';`" },
          { id: "d", text: "`SELECT NOMURID, KELAS FROM MURID;`", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        answer: "c",
        explanation: "UPDATE mengemas kini data, jadi ia pertanyaan tindakan. SELECT hanya mengambil data yang sedia ada, jadi ia pertanyaan memilih.",
      },
      {
        id: "f5-3.2.8-q17",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna memilih `KEDAH` daripada senarai pilih `Negeri`. Berdasarkan jadual `MURID` di bawah, berapakah rekod yang ditemui oleh pertanyaan itu?",
        code: "NOMURID   NEGERILAHIR\nCL001     KEDAH\nCL002     PERAK\nCL003     KEDAH\nCL004     JOHOR\nCL005     KEDAH\n\n$namaNegeri = $_POST[\"Negeri\"];\n$sql = \"SELECT * FROM MURID WHERE NEGERILAHIR = '\".$namaNegeri.\"'\";\n$hasil = mysqli_query($con, $sql);",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Nilai KEDAH dicantumkan ke dalam pernyataan SQL sebagai WHERE NEGERILAHIR = 'KEDAH'. Rekod yang sepadan ialah CL001, CL003 dan CL005.",
      },
      {
        id: "f5-3.2.8-q18",
        kind: "order",
        skill: "understand",
        prompt: "Pengguna mahu melihat senarai murid mengikut negeri. Susun peristiwa daripada pilihan pengguna sehingga senarai dipaparkan.",
        steps: [
          { id: "s1", text: "Pengguna memilih negeri daripada senarai pilih" },
          { id: "s2", text: "Pengguna menekan butang hantar" },
          { id: "s3", text: "Skrip mengambil nama negeri melalui `$_POST`" },
          { id: "s4", text: "Nama negeri dicantumkan ke dalam pernyataan SQL" },
          { id: "s5", text: "`mysqli_query` menjalankan pernyataan SQL itu" },
          { id: "s6", text: "Rekod murid yang sepadan dipaparkan" },
        ],
        explanation: "Nilai pilihan hanya sampai kepada skrip selepas borang dihantar. Pernyataan SQL mesti lengkap dahulu sebelum dijalankan dan hasilnya dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 9. f5-3.2.9 — Membina Daftar (Sign Up) dan Log Masuk (Login) pada Laman Web
  // game: "parsons", draw: 8, 5 order + 5 mcq = 10 items (~360s)
  // =========================================================================
  {
    id: "f5-3.2.9",
    code: "3.2.9",
    title: "Membina Daftar (Sign Up) dan Log Masuk (Login) pada Laman Web",
    titleMs: "Membina Daftar (Sign Up) dan Log Masuk (Login) dalam Suatu Laman Web",
    game: "parsons",
    objective:
      "Membina aliran lengkap pendaftaran ahli baharu (INSERT INTO PENGGUNA) dan pengesahan log masuk pengguna berdaftar (SELECT ... WHERE, mysqli_num_rows(), header('location:...'), serta $_GET).",
    draw: 8,
    items: [
      {
        id: "f5-3.2.9-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod `ProsesDaftar.php` untuk menyimpan maklumat pendaftaran ahli baharu Kelab Catur ke dalam jadual `PENGGUNA` dan melencong ke `Admin.php`.",
        steps: [
          { id: "s1", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s2", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s3", text: "$namapengguna = $_POST['namapengguna']; $katalaluan = $_POST['katalaluan']; $jenis = $_POST['jenis'];" },
          { id: "s4", text: '$sql = "INSERT INTO PENGGUNA (NAMAPENGGUNA, KATALALUAN, JENISPENGGUNA) VALUES (\'$namapengguna\', \'$katalaluan\', \'$jenis\')";' },
          { id: "s5", text: "$result = mysqli_query($con, $sql);" },
          { id: "s6", text: "header('location:Admin.php'); mysqli_close($con);" },
        ],
        altOrders: [
          ["s1", "s3", "s2", "s4", "s5", "s6"],
          ["s1", "s3", "s4", "s2", "s5", "s6"],
          ["s3", "s1", "s2", "s4", "s5", "s6"],
          ["s3", "s1", "s4", "s2", "s5", "s6"],
          ["s3", "s4", "s1", "s2", "s5", "s6"],
        ],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "`ProsesDaftar.php` menyambung ke `dbPelajar`, membaca data borang `$_POST`, membina arahan `INSERT INTO PENGGUNA`, melaksanakan `mysqli_query()`, lalu menghalakan pelayar ke halaman seterusnya dengan `header('location:Admin.php')`. Bacaan `$_POST` dan pembinaan `$sql` boleh dibuat sebelum atau selepas sambungan, asalkan `$sql` dibina selepas data dibaca dan sebelum `mysqli_query()`.",
      },
      {
        id: "f5-3.2.9-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod `ProsesMasuk.php` untuk menyemak sama ada nama pengguna dan kata laluan wujud di dalam jadual `PENGGUNA` semasa proses log masuk.",
        steps: [
          { id: "s1", text: '$con = mysqli_connect("localhost", "root", ""); mysqli_select_db($con, "dbPelajar");' },
          { id: "s2", text: "$namapengguna = $_POST['namapengguna']; $katalaluan = $_POST['katalaluan'];" },
          { id: "s3", text: '$rekod = mysqli_query($con, "SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA = \'$namapengguna\' AND KATALALUAN = \'$katalaluan\'");' },
          { id: "s4", text: "$hasil = mysqli_num_rows($rekod);" },
          { id: "s5", text: 'if ($hasil > 0) { header("location:Masuk.php?namapengguna=" . $namapengguna); }' },
          { id: "s6", text: 'else { header("location:LogMasuk.php"); }' },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5", "s6"]],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "Proses log masuk mencari rekod yang sepadan dengan kedua-dua `NAMAPENGGUNA` dan `KATALALUAN`, mengira bilangan baris ditemui menggunakan `mysqli_num_rows($rekod)`, dan melencong ke `Masuk.php` jika `$hasil > 0` atau kembali ke `LogMasuk.php` jika gagal. Sambungan dan bacaan `$_POST` boleh ditulis dalam sebarang tertib kerana kedua-duanya hanya diperlukan semasa `mysqli_query()`.",
      },
      {
        id: "f5-3.2.9-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris kod `Masuk.php` untuk mengambil parameter `namapengguna` daripada URL hasil lencongan dan memaparkannya pada halaman utama ahli.",
        steps: [
          { id: "s1", text: "<html><?php" },
          { id: "s2", text: "$nama = $_GET['namapengguna'];" },
          { id: "s3", text: "?><head><title>Laman Utama</title></head>" },
          { id: "s4", text: "<body><p>Selamat Datang, Nama Pengguna: <?php print $nama; ?></p>" },
          { id: "s5", text: '<a href="KelabCatur.php">Log Keluar</a></body></html>' },
        ],
        misconception: "mc-f5-3b-post-vs-get",
        explanation:
          "Kerana `ProsesMasuk.php` menghantar nama pengguna menerusi URL `Masuk.php?namapengguna=...`, halaman `Masuk.php` wajib mencapainya menggunakan `$_GET['namapengguna']` sebelum mencetak `$nama`.",
      },
      {
        id: "f5-3.2.9-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula struktur borang HTML dalam `LogMasuk.php` supaya pengguna dapat memasukkan nama pengguna serta kata laluan dan menghantarnya ke `ProsesMasuk.php`.",
        steps: [
          { id: "s1", text: '<form action="ProsesMasuk.php" method="POST">' },
          { id: "s2", text: '  Nama Pengguna: <input name="namapengguna" size="10" type="text">' },
          { id: "s3", text: '  Katalaluan: <input name="katalaluan" size="15" type="password">' },
          { id: "s4", text: '  <input name="submit" value="Masuk" type="submit">' },
          { id: "s5", text: "</form>" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"]],
        explanation:
          "Borang log masuk menetapkan `action=\"ProsesMasuk.php\"` dan `method=\"POST\"`, menyediakan kotak teks `namapengguna`, medan `type=\"password\"` bagi `katalaluan`, dan butang hantar `type=\"submit\"`. Kotak nama pengguna dan kata laluan boleh disusun dalam sebarang tertib kerana kedua-duanya tetap dihantar ke `ProsesMasuk.php`.",
      },
      {
        id: "f5-3.2.9-q05",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun aliran interaksi lengkap seorang pengguna baharu bermula daripada pendaftaran keahlian sehinggalah berjaya melihat halaman utama ahli kelab.",
        steps: [
          { id: "s1", text: "Pengguna mengisi maklumat ahli baharu pada borang DaftarAhli.php" },
          { id: "s2", text: "ProsesDaftar.php menyimpan rekod ahli ke jadual PENGGUNA menggunakan INSERT INTO" },
          { id: "s3", text: "Pengguna memasukkan nama pengguna dan kata laluan pada borang LogMasuk.php" },
          { id: "s4", text: "ProsesMasuk.php mengesahkan rekod wujud dengan SELECT dan mysqli_num_rows() > 0" },
          { id: "s5", text: "Masuk.php memaparkan nama pengguna yang diambil melalui $_GET['namapengguna']" },
        ],
        explanation:
          "Pendaftaran (`INSERT INTO`) mencipta akaun dalam pangkalan data terlebih dahulu, diikuti log masuk (`SELECT` + `mysqli_num_rows`) yang melencongkan ahli yang sah ke halaman `Masuk.php`.",
      },
      {
        id: "f5-3.2.9-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi `mysqli_num_rows($rekod)` dalam skrip `ProsesMasuk.php`?",
        options: [
          {
            id: "a",
            text: "Mengira bilangan baris rekod yang dipulangkan oleh pertanyaan `SELECT` dalam `$rekod`",
          },
          {
            id: "b",
            text: "Menambah satu baris rekod pengguna baharu ke dalam jadual `PENGGUNA`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c",
            text: "Mengambil nilai teks medan `NAMAPENGGUNA` sebagai sebuah tatasusunan bersekutu",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
          {
            id: "d",
            text: "Menghapuskan semua baris yang mempunyai kata laluan yang salah",
          },
        ],
        answer: "a",
        explanation:
          "Jika `mysqli_num_rows($rekod)` memulangkan nilai `> 0`, bermakna terdapat rekod ahli yang sepadan dengan nama pengguna dan kata laluan yang dimasukkan.",
      },
      {
        id: "f5-3.2.9-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam `ProsesMasuk.php`, apabila log masuk berjaya, pernyataan `header(\"location:Masuk.php?namapengguna=\" . $namapengguna);` dilaksanakan. Bagaimanakah `Masuk.php` membaca nilai `namapengguna` tersebut?",
        options: [
          {
            id: "a",
            text: "Menggunakan `$_GET['namapengguna']` kerana nilai tersebut dihantar sebagai parameter pada URL",
          },
          {
            id: "b",
            text: "Menggunakan `$_POST['namapengguna']` kerana semua lencongan `header()` menghantar borang POST",
            misconception: "mc-f5-3b-post-vs-get",
          },
          {
            id: "c",
            text: "Menggunakan `fopen('namapengguna', 'r')` kerana parameter URL disimpan sebagai fail teks",
            misconception: "mc-f5-3b-file-handle-order",
          },
          {
            id: "d",
            text: "Menggunakan `mysqli_connect('namapengguna')` terus pada tag `<title>`",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
        ],
        answer: "a",
        explanation:
          "Apa-apa parameter yang disertakan selepas tanda `?` pada URL (seperti `Masuk.php?namapengguna=Ali`) merupakan rentetan pertanyaan HTTP GET dan dicapai dengan `$_GET['namapengguna']`.",
      },
      {
        id: "f5-3.2.9-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pernyataan SQL manakah yang digunakan dalam proses **Daftar (`Sign Up`)** berbanding proses **Log Masuk (`Login`)**?",
        options: [
          {
            id: "a",
            text: "Daftar menggunakan `INSERT INTO PENGGUNA`, manakala Log Masuk menggunakan `SELECT ... WHERE`",
          },
          {
            id: "b",
            text: "Daftar menggunakan `SELECT * FROM PENGGUNA`, manakala Log Masuk menggunakan `CREATE TABLE PENGGUNA`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c",
            text: "Daftar menggunakan `UPDATE PENGGUNA`, manakala Log Masuk menggunakan `DROP TABLE PENGGUNA`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "d",
            text: "Kedua-dua Daftar dan Log Masuk hanya menggunakan `INSERT INTO` tanpa `SELECT`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
        ],
        answer: "a",
        explanation:
          "Pendaftaran menambah rekod baharu ke pangkalan data menggunakan Pertanyaan Tindakan `INSERT INTO`, manakala log masuk menyemak kewujudan rekod menggunakan Pertanyaan Memilih `SELECT ... WHERE`.",
      },
      {
        id: "f5-3.2.9-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah yang berlaku dalam `ProsesMasuk.php` sekiranya seorang pengguna memasukkan kata laluan yang salah sehingga `$hasil = mysqli_num_rows($rekod)` bernilai `0`?",
        options: [
          {
            id: "a",
            text: "Cabang `else` dilaksanakan dan `header(\"location:LogMasuk.php\")` mengembalikan pengguna ke halaman log masuk",
          },
          {
            id: "b",
            text: "Pengguna tetap dibawa masuk ke `Masuk.php` tetapi tanpa memaparkan nama pengguna",
          },
          {
            id: "c",
            text: "Skrip mendaftarkan kata laluan baharu tersebut secara automatik ke dalam jadual `PENGGUNA`",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "d",
            text: "Rekod asal pengguna di dalam pangkalan data dipadamkan serta-merta",
          },
        ],
        answer: "a",
        explanation:
          "Apabila `$hasil` ialah `0`, syarat `if ($hasil > 0)` bernilai palsu, lalu blok `else` melencongkan pelayar kembali ke `LogMasuk.php`.",
      },
      {
        id: "f5-3.2.9-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kebanyakan laman web seperti portal kelab sekolah, sistem pekerja syarikat dan media sosial mewajibkan pendaftaran (`sign up`) serta log masuk (`login`)?",
        options: [
          {
            id: "a",
            text: "Untuk mengesahkan pengguna ialah ahli berdaftar sebelum membenarkan capaian kepada maklumat",
          },
          {
            id: "b",
            text: "Kerana pelayan Apache tidak dapat memaparkan sebarang imej `.png` tanpa jadual `PENGGUNA`",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Untuk menghalang penggunaan bahasa SQL di sebelah pelayan web",
          },
          {
            id: "d",
            text: "Supaya semua pelawat awam dapat mengubah struktur jadual pangkalan data melalui `phpMyAdmin` selepas mendaftar",
          },
        ],
        answer: "a",
        explanation:
          "Mekanisme daftar dan log masuk mengehadkan perkongsian data, gambar, artikel dan fungsi sistem hanya kepada ahli atau pekerja berdaftar yang telah disahkan.",
      },
      {
        id: "f5-3.2.9-q11",
        kind: "mcq",
        skill: "trace",
        prompt: "Pengguna mengisi borang di bawah dan menekan butang Daftar. Apakah yang diterima oleh `ProsesDaftar.php`?",
        code: "<form action=\"ProsesDaftar.php\" method=\"POST\">\n<input name=\"namapengguna\" type=\"text\">\n<input name=\"katalaluan\" type=\"password\">\n<select name=\"jenis\">\n    <option value=\"Ahli Biasa\">Ahli Biasa</option>\n    <option value=\"Pengerusi\">Pengerusi</option>\n</select>\n<input type=\"submit\" value=\"Daftar\">\n</form>",
        options: [
          { id: "a", text: "Nama pengguna dan kata laluan sahaja" },
          { id: "b", text: "Jenis keahlian sahaja kerana ia dipilih daripada senarai" },
          { id: "c", text: "Nombor murid, kelas dan negeri lahir pengguna itu" },
          { id: "d", text: "Nama pengguna, kata laluan dan jenis keahlian" },
        ],
        answer: "d",
        explanation: "Atribut action menghantar borang kepada ProsesDaftar.php. Ketiga-tiga elemen yang mempunyai name dihantar: namapengguna, katalaluan dan jenis.",
      },
      {
        id: "f5-3.2.9-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Laman web manakah yang paling memerlukan pendaftaran (sign up) sebelum datanya boleh dicapai?",
        options: [
          { id: "a", text: "Laman umum yang memaparkan waktu operasi sebuah muzium" },
          { id: "b", text: "Laman keahlian persatuan sekolah yang berkongsi gambar ahli" },
          { id: "c", text: "Laman iklan yang memaparkan harga barang sebuah kedai" },
          { id: "d", text: "Laman umum yang memaparkan peta sebuah taman negara" },
        ],
        answer: "b",
        explanation: "Laman web keahlian hanya berkongsi gambar, video atau artikel dengan ahli berdaftar. Maklumat umum pula memang untuk dilihat oleh semua orang.",
      },
      {
        id: "f5-3.2.9-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Laman ahli mempunyai kod `<a href=\"KelabCatur.php\">Log Keluar</a>`. Apakah yang berlaku apabila ahli mengklik Log Keluar?",
        options: [
          { id: "a", text: "Laman `KelabCatur.php` dibuka" },
          { id: "b", text: "Rekod ahli itu dipadamkan" },
          { id: "c", text: "Laman `Log Keluar.php` dibuka" },
          { id: "d", text: "Borang pendaftaran dihantar semula" },
        ],
        answer: "a",
        explanation: "Atribut href menentukan laman yang dituju oleh pautan. Teks Log Keluar hanya dipaparkan kepada pengguna.",
      },
      {
        id: "f5-3.2.9-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `PENGGUNA` di bawah mempunyai dua rekod. Seorang pengguna menaip nama pengguna `aina` dan kata laluan `naga2`. Apakah nilai `$hasil` dan keputusan log masuk?",
        code: "NAMAPENGGUNA   KATALALUAN\naina           bunga1\nchong          naga2\n\n$rekod = mysqli_query($con, \"SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA = '$nama' AND KATALALUAN = '$katalaluan'\");\n$hasil = mysqli_num_rows($rekod);",
        options: [
          { id: "a", text: "`1`, log masuk berjaya" },
          { id: "b", text: "`2`, log masuk berjaya" },
          { id: "c", text: "`0`, log masuk gagal" },
          { id: "d", text: "`2`, log masuk gagal" },
        ],
        answer: "c",
        explanation: "AND memerlukan nama pengguna dan kata laluan sepadan dalam rekod yang sama. Kata laluan naga2 milik chong, jadi tiada rekod ditemui dan nilainya 0.",
      },
      {
        id: "f5-3.2.9-q15",
        kind: "order",
        skill: "understand",
        prompt: "Devi mendaftar sebagai ahli baharu kelab. Susun peristiwa daripada borang sehingga pendaftarannya disimpan.",
        steps: [
          { id: "s1", text: "Devi mengisi nama pengguna, kata laluan dan jenis keahlian" },
          { id: "s2", text: "Devi menekan butang Daftar" },
          { id: "s3", text: "Skrip proses mengambil input borang melalui `$_POST`" },
          { id: "s4", text: "Skrip proses menjalankan `INSERT INTO`" },
          { id: "s5", text: "Rekod Devi wujud dalam jadual pengguna" },
        ],
        explanation: "Input hanya dihantar selepas butang ditekan. Skrip proses mengambil input itu dahulu, kemudian menyimpannya sebagai rekod baharu dengan INSERT INTO.",
      },
      {
        id: "f5-3.2.9-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Alamat `Masuk.php?namapengguna=devi` dibuka dalam pelayar. Apakah yang dicetak oleh kod di bawah dalam `Masuk.php`?",
        code: "$nama = $_GET['namapengguna'];\nprint \"Selamat datang \".$nama;",
        options: [
          { id: "a", text: "Selamat datang devi" },
          { id: "b", text: "Selamat datang namapengguna" },
          { id: "c", text: "Selamat datang Masuk.php" },
          { id: "d", text: "Selamat datang $nama" },
        ],
        answer: "a",
        explanation: "$_GET['namapengguna'] mengambil nilai selepas tanda sama dengan dalam alamat laman, iaitu devi. Nilai itu kemudian dicantumkan dengan teks.",
      },
    ],
  },

  // =========================================================================
  // 10. f5-3.2.10 — Pengesahan Pengguna dan Pengemaskinian Data dalam Pangkalan Data
  // game: "bug-hunt", draw: 9, 7 bug + 4 mcq = 11 items (~356s)
  // =========================================================================
  {
    id: "f5-3.2.10",
    code: "3.2.10",
    title: "Pengesahan Pengguna dan Pengemaskinian Data dalam Pangkalan Data",
    titleMs: "Pengesahan Pengguna dan Pengemaskinian Data dalam Pangkalan Data",
    game: "bug-hunt",
    objective:
      "Mengesan dan membetulkan ralat dalam atur cara pengesahan sesi pengguna (session_start(), $_SESSION) serta aliran pengemaskinian rekod pangkalan data (Senarai.php → Kemaskini.php → ProsesKemaskini.php dengan UPDATE ... SET ... WHERE).",
    draw: 9,
    items: [
      {
        id: "f5-3.2.10-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Skrip pengesahan pengguna `Sahkan.php` ini gagal menyimpan status `$_SESSION['PenggunaSah'] = 1` merentas halaman walaupun log masuk berjaya! Tekan baris pertama yang bermasalah kerana kehilangan fungsi permulaan sesi.",
        lines: [
          "<?php",
          "$_SESSION['PenggunaSah'] = 0;",
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "dbPelajar");',
          "$namapengguna = $_POST['namapengguna'];",
          "$katalaluan = $_POST['katalaluan'];",
          '$rekod = mysqli_query($con, "SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA=\'$namapengguna\' AND KATALALUAN=\'$katalaluan\'");',
          "if (mysqli_num_rows($rekod) > 0) { $_SESSION['PenggunaSah'] = 1; }",
          "?>",
        ],
        answer: 1,
        lineTraps: {
          "6": "mc-f5-3b-query-action-vs-select",
          "7": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Pemboleh ubah `$_SESSION['PenggunaSah']` digunakan tanpa memanggil `session_start();` terlebih dahulu! Fungsi `session_start();` wajib dipanggil pada permulaan skrip sebelum sebarang capaian ke `$_SESSION`.",
      },
      {
        id: "f5-3.2.10-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "BAHAYA! Apabila guru mengemas kini maklumat seorang murid dalam `ProsesKemaskini.php`, KESEMUA rekod murid di dalam jadual `MURID` bertukar menjadi nama, kelas dan negeri murid tersebut! Tekan baris yang menyebabkan bencana ini.",
        lines: [
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "dbPelajar");',
          "$nomurid = $_POST['nomurid'];",
          "$nama = $_POST['nama'];",
          "$kelas = $_POST['kelas'];",
          "$negeri = $_POST['negeri'];",
          '$sql = "UPDATE MURID SET NAMA = \'$nama\', KELAS = \'$kelas\', NEGERILAHIR = \'$negeri\'";',
          "$result = mysqli_query($con, $sql);",
          "header('location:Senarai.php');",
        ],
        answer: 6,
        lineTraps: {
          "2": "mc-f5-3b-post-vs-get",
          "7": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Pernyataan `UPDATE` pada baris ke-7 tertinggal klausa `WHERE NOMURID = '$nomurid'`. Tanpa `WHERE`, SQL mengemas kini setiap baris di dalam jadual `MURID`!",
      },
      {
        id: "f5-3.2.10-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pengguna mengklik pautan `<a href='Kemaskini.php?nomurid=CL001'>Kemaskini</a>` daripada `Senarai.php`, tetapi `Kemaskini.php` gagal memperoleh nilai `CL001` sehingga borang kosong. Tekan baris yang salah dalam `Kemaskini.php`.",
        lines: [
          "<?php",
          "$noM = $_POST['nomurid'];",
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "dbPelajar");',
          '$sql = "SELECT * FROM MURID WHERE NOMURID = \'" . $noM . "\'";',
          "$result = mysqli_query($con, $sql);",
          "$row = mysqli_fetch_array($result);",
          "?>",
        ],
        answer: 1,
        lineTraps: {
          "4": "mc-f5-3b-query-action-vs-select",
          "6": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Pautan hiperteks `<a href='Kemaskini.php?nomurid=CL001'>` menghantar parameter menerusi URL (HTTP GET), bukannya borang POST. Baris ke-2 wajib menggunakan `$noM = $_GET['nomurid'];`.",
      },
      {
        id: "f5-3.2.10-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Teliti kod `Kemaskini.php` di bawah (sambungan `$con` telah dibuat lebih awal). Borang dipaparkan dengan nama murid yang betul, tetapi selepas guru menukar nama dan menekan butang Simpan, `ProsesKemaskini.php` tidak mengemas kini sebarang rekod. Tekan baris yang menyebabkan masalah ini.",
        lines: [
          "$noM = $_GET['nomurid'];",
          '$sql = "SELECT * FROM MURID WHERE NOMURID = \'" . $noM . "\'";',
          "$result = mysqli_query($con, $sql);",
          "$row = mysqli_fetch_array($result);",
          "$nama = htmlspecialchars($row['NAMA'], ENT_QUOTES);",
          '<form action="ProsesKemaskini.php" method="POST">',
          '  <input type="hidden" name="nomurid" value="<?php print $noP; ?>">',
          '  <input name="nama" type="text" value="<?php print $nama; ?>">',
          '  <input type="submit" value="Simpan">',
          "</form>",
        ],
        answer: 6,
        lineTraps: {
          "0": "mc-f5-3b-post-vs-get",
          "4": "mc-f5-3b-validation-logic",
        },
        explanation:
          "Nombor murid disimpan dalam pemboleh ubah `$noM` pada baris pertama, tetapi baris ke-7 mencetak `$noP` yang tidak pernah ditakrifkan, maka medan tersembunyi `nomurid` dihantar kosong dan klausa `WHERE NOMURID = ''` tidak sepadan dengan sebarang rekod. Ia mesti mencetak `<?php print $noM; ?>` (atau `$row['NOMURID']`). Buku teks hlm. 272 juga tercetak `$noP`; itu kesilapan cetak.",
      },
      {
        id: "f5-3.2.10-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Dalam `Senarai.php`, setiap baris jadual memaparkan nombor dan nama murid dengan betul, tetapi setiap pautan Kemaskini membuka `Kemaskini.php?nomurid=` tanpa nombor murid. Tekan baris yang salah.",
        lines: [
          '$hasil = mysqli_query($con, "SELECT * FROM MURID");',
          "while ($row = mysqli_fetch_array($hasil)) {",
          '    $lnk = "<a href=\'Kemaskini.php?nomurid=$nomurid\'>Kemaskini</a>";',
          '    print "<tr><td>" . $row[\'NOMURID\'] . "</td>";',
          '    print "<td>" . $row[\'NAMA\'] . "</td>";',
          '    print "<td>" . $lnk . "</td></tr>";',
          "}",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f5-3b-mysqli-sequence",
          "1": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Baris ke-3 menggunakan `$nomurid` yang tidak pernah diumpukkan di dalam gelung, maka nilainya kosong. Buku teks hlm. 270 juga mempunyai kesilapan ini. Baris itu sepatutnya mengambil nombor murid terus daripada rekod: `$lnk = \"<a href='Kemaskini.php?nomurid=\" . $row['NOMURID'] . \"'>Kemaskini</a>\";`.",
      },
      {
        id: "f5-3.2.10-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Skrip `ProsesKemaskini.php` ini dihentikan oleh ralat maut `Call to undefined function`. Tekan baris yang menyebabkan ralat tersebut.",
        lines: [
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "dbPelajar");',
          "$nomurid = $_POST['nomurid'];",
          "$nama = $_POST['nama'];",
          '$sql = "UPDATE MURID SET NAMA = \'$nama\' WHERE NOMURID = \'$nomurid\'";',
          "$result = mysqli_query($con, $sql);",
          "mysq1i_close($con);",
          "header('location:Senarai.php');",
        ],
        answer: 6,
        lineTraps: {
          "4": "mc-f5-3b-sql-missing-where",
          "5": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Baris ke-7 mengeja angka `1` (`mysq1i_close`) dan bukannya huruf kecil `l`! Ejaan fungsi PHP yang betul ialah `mysqli_close($con);`. Buku teks hlm. 263 juga tersilap cetak di sini.",
      },
      {
        id: "f5-3.2.10-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Rekod murid tidak dikemas kini oleh `ProsesKemaskini.php` dan `mysqli_query()` memulangkan `false`. Tekan baris yang salah.",
        lines: [
          "$nomurid = $_POST['nomurid'];",
          "$nama = $_POST['nama'];",
          "$kelas = $_POST['kelas'];",
          '$sql = "UPDATE MURID VALUES (\'$nama\', \'$kelas\') WHERE NOMURID = \'$nomurid\'";',
          "$result = mysqli_query($con, $sql);",
          "header('location:Senarai.php');",
        ],
        answer: 3,
        lineTraps: {
          "0": "mc-f5-3b-post-vs-get",
          "4": "mc-f5-3b-mysqli-sequence",
        },
        explanation:
          "Arahan `UPDATE` dalam SQL wajib menggunakan klausa `SET medan = 'nilai'`, iaitu `UPDATE MURID SET NAMA = '$nama', KELAS = '$kelas' WHERE NOMURID = '$nomurid'`, bukannya `VALUES (...)`.",
      },
      {
        id: "f5-3.2.10-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kepentingan utama pengesahan pengguna (`user verification`) sebelum membenarkan sebarang perubahan atau pengemaskinian dilakukan ke atas pangkalan data?",
        options: [
          {
            id: "a",
            text: "Mengehadkan perubahan pangkalan data kepada pengguna sah mengikut peringkat hak capaian masing-masing",
          },
          {
            id: "b",
            text: "Membolehkan semua pelawat tanpa kata laluan memadamkan jadual pangkalan data dengan lebih pantas",
          },
          {
            id: "c",
            text: "Menggantikan keperluan klausa `WHERE` dalam pernyataan SQL `UPDATE`",
            misconception: "mc-f5-3b-sql-missing-where",
          },
          {
            id: "d",
            text: "Menukar semua pangkalan data MySQL kepada fail teks `.txt` selepas pengguna log masuk supaya lebih mudah disunting",
          },
        ],
        answer: "a",
        explanation:
          "Pengesahan pengguna memastikan hanya pengguna yang dibenarkan (contohnya pekerja syarikat atau pentadbir) dapat mencapai dan mengubah data mengikut peringkat hak capaian masing-masing.",
      },
      {
        id: "f5-3.2.10-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam borang `Kemaskini.php`, mengapakah elemen `<input type=\"hidden\" name=\"nomurid\" value=\"<?php print $noM; ?>\">` diperlukan sedangkan `No Murid` sudah dipaparkan sebagai teks biasa di skrin?",
        options: [
          {
            id: "a",
            text: "Menghantar `nomurid` ke `ProsesKemaskini.php` melalui `$_POST` tanpa membenarkan pengguna menyuntingnya",
          },
          {
            id: "b",
            text: "Memaparkan nombor murid sebagai simbol asterisk `*` seperti medan kata laluan supaya tidak dapat dibaca",
            misconception: "mc-f5-3b-input-type",
          },
          {
            id: "c",
            text: "Menukar kaedah borang daripada `POST` kepada `GET` secara automatik",
            misconception: "mc-f5-3b-post-vs-get",
          },
          {
            id: "d",
            text: "Kerana teks biasa dalam tag `<p><b>...</b></p>` sudah dihantar secara automatik ke dalam `$_POST` bersama borang",
            misconception: "mc-f5-3b-form-name-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "Teks biasa di dalam `<p>` tidak dihantar bersama data borang. Medan `<input type=\"hidden\">` menyimpan dan menghantar `nomurid` ke `ProsesKemaskini.php` untuk digunakan dalam klausa `WHERE NOMURID = '$nomurid'` tanpa boleh diubah oleh pengguna.",
      },
      {
        id: "f5-3.2.10-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah urutan tiga langkah utama dalam proses pengemaskinian data pangkalan data menerusi laman web seperti dalam Rajah 3.2.55?",
        options: [
          {
            id: "a",
            text: "Senaraikan semua rekod → Paparkan satu rekod terpilih dalam borang → Simpan kemas kini ke pangkalan data",
          },
          {
            id: "b",
            text: "Padam semua rekod jadual → Cipta jadual baharu → Import fail sandaran `.sql` yang mengandungi data terkini",
            misconception: "mc-f5-3b-backup-vs-restore",
          },
          {
            id: "c",
            text: "Jalankan `UPDATE` tanpa `WHERE` → Buka borang kosong → Paparkan senarai rekod yang telah dikemas kini",
            misconception: "mc-f5-3b-sql-missing-where",
          },
          {
            id: "d",
            text: "Tutup sambungan `mysqli_close()` → Pilih rekod → Buka sambungan `mysqli_connect()`",
            misconception: "mc-f5-3b-mysqli-sequence",
          },
        ],
        answer: "a",
        explanation:
          "Aliran pengemaskinian bermula dengan `Senarai.php` (memaparkan semua rekod dengan pautan pilih), diikuti `Kemaskini.php` (mengambil & memaparkan 1 rekod terpilih dalam borang), dan diakhiri `ProsesKemaskini.php` (`UPDATE ... SET ... WHERE`).",
      },
      {
        id: "f5-3.2.10-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam `Kemaskini.php`, mengapakah fungsi `htmlspecialchars($row['NAMA'], ENT_QUOTES)` digunakan sebelum nilai `$nama` dimasukkan ke dalam atribut `value='<?php print $nama; ?>'`?",
        options: [
          {
            id: "a",
            text: "Supaya tanda petikan dalam nama seperti `Dato' Ali` tidak menamatkan atribut `value='...'` lebih awal",
          },
          {
            id: "b",
            text: "Menukar semua huruf kecil dalam nama murid kepada huruf besar sebelum dipaparkan di dalam kotak teks borang",
          },
          {
            id: "c",
            text: "Memisahkan nama penuh murid kepada beberapa elemen tatasusunan berdasarkan koma",
            misconception: "mc-f5-3b-explode-index",
          },
          {
            id: "d",
            text: "Menyemak sama ada nama murid tersebut merupakan alamat e-mel yang sah",
            misconception: "mc-f5-3b-validation-logic",
          },
        ],
        answer: "a",
        explanation:
          "Bendera `ENT_QUOTES` dalam `htmlspecialchars()` menukar kedua-dua tanda petikan tunggal dan berkembar kepada entiti HTML supaya nilai yang mengandungi tanda `'` dipaparkan dengan lengkap dan selamat di dalam kotak input.",
      },
      {
        id: "f5-3.2.10-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah laman web perlu mengesahkan pengguna sebelum data boleh diubah. Jadual manakah yang mesti ada dalam pangkalan data?",
        options: [
          { id: "a", text: "Jadual yang menyimpan nama pelayar dan saiz skrin" },
          { id: "b", text: "Jadual yang menyimpan nama pengguna dan kata laluan" },
          { id: "c", text: "Jadual yang menyimpan nama fail sandaran dan tarikhnya" },
          { id: "d", text: "Jadual yang menyimpan warna dan logo laman web" },
        ],
        answer: "b",
        explanation: "Input nama pengguna dan kata laluan dibandingkan dengan rekod dalam jadual itu. Tanpa jadual ini, tiada rekod untuk dipadankan.",
      },
      {
        id: "f5-3.2.10-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Alamat seorang murid perlu diubah melalui laman web. Apakah yang perlu dilakukan terlebih dahulu?",
        options: [
          { id: "a", text: "Menghapuskan semua rekod dalam jadual" },
          { id: "b", text: "Mencipta jadual baharu untuk alamat itu" },
          { id: "c", text: "Memadamkan sesi pengguna yang disahkan" },
          { id: "d", text: "Mencari rekod murid itu dalam jadual" },
        ],
        answer: "d",
        explanation: "Rekod yang hendak dikemas kini mesti dicari dahulu dalam jadual. Selepas rekod yang betul dipaparkan, barulah datanya diubah.",
      },
      {
        id: "f5-3.2.10-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Laman `Sah.php` memaparkan mesej mengikut nilai `$_SESSION['PenggunaSah']`. Seorang pengguna menaip kata laluan yang salah, dan nilai itu kekal `0`. Apakah mesej yang dipaparkan?",
        code: "session_start();\nif ($_SESSION['PenggunaSah'] == 1)\n    { print \"Anda Pengguna Yang Sah\"; }\nelse\n    { print \"Anda Pengguna Tidak Sah\"; }",
        options: [
          { id: "a", text: "`Anda Pengguna Yang Sah`" },
          { id: "b", text: "`0`" },
          { id: "c", text: "`Anda Pengguna Tidak Sah`" },
          { id: "d", text: "Tiada mesej kerana sesi dipadamkan" },
        ],
        answer: "c",
        explanation: "Nilai 0 bermaksud tiada rekod yang sepadan. Syarat == 1 palsu, jadi bahagian else mencetak Anda Pengguna Tidak Sah.",
      },
      {
        id: "f5-3.2.10-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam sistem sekolah, guru boleh mengubah markah, tetapi murid hanya boleh melihat markah sendiri. Konsep manakah ditunjukkan oleh situasi ini?",
        options: [
          { id: "a", text: "Setiap pengguna mempunyai pangkalan data yang berasingan" },
          { id: "b", text: "Murid tidak perlu disahkan sebelum log masuk ke sistem" },
          { id: "c", text: "Peringkat pengguna berbeza mempunyai hak capaian berbeza" },
          { id: "d", text: "Markah disimpan dalam fail teks pada telefon murid" },
        ],
        answer: "c",
        explanation: "Peringkat pengguna yang berbeza diberikan hak capaian dan aktiviti yang berbeza. Ini membataskan perubahan yang boleh dibuat pada pangkalan data.",
      },
      {
        id: "f5-3.2.10-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Selepas guru mengemas kini rekod murid, medan `KELAS` menunjukkan nama murid dan bukan kelasnya. Tekan baris yang salah.",
        lines: [
          "$nomurid = $_POST['nomurid'];",
          "$nama = $_POST['nama'];",
          "$kelas = $_POST['nama'];",
          "$sql = \"UPDATE MURID SET NAMA = '$nama', KELAS = '$kelas' WHERE NOMURID = '$nomurid'\";",
          "mysqli_query($con, $sql);",
          "header('location:Senarai.php');",
        ],
        answer: 2,
        explanation: "Pemboleh ubah $kelas mengambil nilai daripada kotak nama. Baris itu perlu ditulis $kelas = $_POST['kelas']; supaya kelas yang betul disimpan.",
      },
      {
        id: "f5-3.2.10-q17",
        kind: "bug",
        skill: "debug",
        prompt: "Pengguna yang menaip kata laluan betul dianggap tidak sah, manakala pengguna yang salah pula dianggap sah. Tekan baris yang perlu dibetulkan.",
        lines: [
          "session_start();",
          "$_SESSION['PenggunaSah'] = 0;",
          "$hasil = mysqli_num_rows($rekod);",
          "if ($hasil == 0)",
          "{",
          "    $_SESSION['PenggunaSah'] = 1;",
          "}",
        ],
        answer: 3,
        explanation: "Pengguna sah jika sekurang-kurangnya satu rekod ditemui. Syarat itu perlu ditulis if ($hasil > 0), bukan if ($hasil == 0).",
      },
      {
        id: "f5-3.2.10-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Guru mengklik pautan `Kemaskini.php?nomurid=CL005` dalam senarai murid. Rekod manakah dipaparkan dalam borang oleh kod di bawah?",
        code: "$noM = $_GET['nomurid'];\n$hasil = mysqli_query($con, \"SELECT * FROM MURID WHERE NOMURID = '$noM'\");\n$row = mysqli_fetch_array($hasil);",
        options: [
          { id: "a", text: "Semua rekod dalam jadual MURID" },
          { id: "b", text: "Lima rekod pertama dalam jadual MURID" },
          { id: "c", text: "Rekod murid yang terakhir didaftarkan" },
          { id: "d", text: "Rekod murid CL005 sahaja" },
        ],
        answer: "d",
        explanation: "$_GET['nomurid'] mengambil CL005 daripada alamat laman. WHERE kemudian memilih rekod yang mempunyai nombor murid itu sahaja.",
      },
    ],
  },

  // =========================================================================
  // 11. f5-3.2 — BOSS: Cabaran Penguasaan 3.2: Bahasa Penskripan Pelayan (PHP)
  // boss: true, game: "escape-room", draw: 9, 11 mixed items (~401s)
  // Mix: 2 mcq (60) + 2 multi (80) + 2 input (80) + 2 bug (90) + 1 match (60) + 1 sort (60) + 1 order (60) = 490 -> 490/11*9 = 401s
  // =========================================================================
  {
    id: "f5-3.2",
    code: "3.2",
    title: "Cabaran Penguasaan 3.2: Bahasa Penskripan Pelayan (PHP)",
    titleMs: "Cabaran Penguasaan 3.2: Bahasa Penskripan Pelayan (PHP)",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan keseluruhan kemahiran Bab 3.2 merangkumi konsep pelanggan-pelayan, pemprosesan fail teks PHP, capaian & pertanyaan MySQL, pengesahsahihan borang, sandaran/pemulihan phpMyAdmin, pendaftaran/log masuk, serta sesi dan pengemaskinian rekod.",
    draw: 9,
    items: [
      {
        id: "f5-3.2-b01",
        kind: "match",
        skill: "recall",
        prompt:
          "Kunci 1: Padankan setiap fungsi PHP dengan tugas tepatnya dalam pembangunan laman web pelayan.",
        pairs: [
          {
            id: "p1",
            left: "fopen('data.txt', 'a')",
            right: "Membuka fail teks untuk menambah data baharu di penghujung fail",
          },
          {
            id: "p2",
            left: "explode(',', fgets($f))",
            right: "Membaca sebaris teks daripada fail dan memecahkannya kepada tatasusunan mengikut koma",
          },
          {
            id: "p3",
            left: "mysqli_fetch_array($hasil)",
            right: "Mengambil satu baris rekod daripada keputusan pertanyaan SQL sebagai tatasusunan",
          },
          {
            id: "p4",
            left: "filter_var($e, FILTER_VALIDATE_EMAIL)",
            right: "Menyemak sama ada rentetan input mematuhi format alamat e-mel yang sah",
          },
          {
            id: "p5",
            left: "session_start()",
            right: "Memulakan atau menyambung sesi pengguna sebelum mencapai pemboleh ubah $_SESSION",
          },
        ],
        explanation: "Perhatikan petunjuk dalam nama fungsi: mod `'a'` ialah append (tambah di hujung), `explode` memecahkan teks, `fetch` mengambil rekod, dan `filter_var` dengan `VALIDATE_EMAIL` menyemak e-mel. `session_start()` mesti dipanggil dahulu sebelum `$_SESSION` digunakan.",
      },
      {
        id: "f5-3.2-b02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 2: Asingkan pernyataan SQL berikut kepada kategori **Pertanyaan Tindakan** atau **Pertanyaan Memilih**.",
        buckets: [
          { id: "tindakan", label: "Pertanyaan Tindakan" },
          { id: "memilih", label: "Pertanyaan Memilih" },
        ],
        cards: [
          {
            id: "c1",
            text: "CREATE TABLE MURID (NOMURID int(11), NAMA varchar(30));",
            bucket: "tindakan",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c2",
            text: "INSERT INTO PENGGUNA VALUES ('ali', '1234', 1);",
            bucket: "tindakan",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c3",
            text: "UPDATE MURID SET KELAS = '5 Sains 1' WHERE NOMURID = 'CL001';",
            bucket: "tindakan",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c4",
            text: "SELECT * FROM MURID WHERE NEGERILAHIR = 'Kedah';",
            bucket: "memilih",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
          {
            id: "c5",
            text: "SELECT NAMA, KELAS FROM MURID;",
            bucket: "memilih",
            misconception: "mc-f5-3b-query-action-vs-select",
          },
        ],
        explanation: "`CREATE`, `INSERT` dan `UPDATE` mengubah pangkalan data, jadi ketiga-tiganya ialah pertanyaan tindakan. `SELECT` hanya membaca dan memaparkan rekod tanpa mengubahnya.",
      },
      {
        id: "f5-3.2-b03",
        kind: "multi",
        skill: "understand",
        prompt:
          "Kunci 3: Pilih SEMUA pernyataan yang BENAR mengenai pemprosesan bahasa penskripan pelayan PHP dan keselamatannya.",
        options: [
          {
            id: "a",
            text: "Kod PHP dilaksanakan sepenuhnya pada komputer pelayan web dan keputusannya dihantar kepada pelayar sebagai HTML",
          },
          {
            id: "b",
            text: "Pengesahsahihan data wajar dilakukan di sebelah klien (responsif) dan juga di sebelah pelayan (keselamatan pangkalan data)",
          },
          {
            id: "c",
            text: "Fungsi htmlspecialchars() menukarkan aksara khas seperti < dan > kepada entiti HTML seperti &lt; dan &gt;",
          },
          {
            id: "d",
            text: "Pelayar web pelanggan boleh melihat kod sumber sambungan mysqli_connect() melalui fungsi 'View Page Source'",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "e",
            text: "Mod capaian fopen('fail.txt', 'w') mengekalkan semua rekod lama dan menambah teks baharu di hujung fail",
            misconception: "mc-f5-3b-fopen-mode-overwrite",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "PHP dilaksanakan di pelayan, jadi kodnya tidak kelihatan melalui 'View Page Source'. Pengesahan di sebelah klien memberi respons cepat, manakala pengesahan di sebelah pelayan memberi keselamatan. `htmlspecialchars()` menghalang suntikan skrip, dan mod `'w'` memadamkan kandungan asal fail.",
      },
      {
        id: "f5-3.2-b04",
        kind: "multi",
        skill: "apply",
        prompt:
          "Kunci 4: Pilih SEMUA tindakan yang BETUL dalam pengurusan pangkalan data MySQL menggunakan XAMPP dan `phpMyAdmin`.",
        options: [
          {
            id: "a",
            text: "Servis Apache dan MySQL perlu diklik 'Start' pada XAMPP Control Panel sebelum membuka phpMyAdmin",
          },
          {
            id: "b",
            text: "Menu 'Export' digunakan untuk membuat fail sandaran (.sql) pangkalan data",
          },
          {
            id: "c",
            text: "Menu 'Import' digunakan untuk memulihkan (restore) pangkalan data daripada fail sandaran (.sql)",
          },
          {
            id: "d",
            text: "Tab 'Structure' membolehkan pentadbir mengubah medan ('Change') atau menghapuskan medan ('Drop')",
          },
          {
            id: "e",
            text: "Proses pemulihan (restore) boleh mengembalikan semua data tanpa memerlukan sebarang fail sandaran yang pernah dibuat",
            misconception: "mc-f5-3b-backup-vs-restore",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Apache & MySQL wajib dihidupkan dahulu; dalam `phpMyAdmin`, `Structure` mengurus medan jadual, `Export` menghasilkan fail sandaran `.sql`, dan `Import` memulihkan pangkalan data daripada fail sandaran `.sql` yang telah sedia ada.",
      },
      {
        id: "f5-3.2-b05",
        kind: "input",
        skill: "trace",
        prompt:
          "Kunci 5: Jejak skrip PHP di bawah yang mengimport markah daripada sebaris teks dan mengira purata. Apakah nilai akhir `$purata` yang dicetak?",
        code: '<?php\n$baris = "Ali,80,70,90";\n$medan = explode(\',\', $baris);\n$jumlah = $medan[1] + $medan[2] + $medan[3];\n$purata = $jumlah / 3;\necho $purata;\n?>',
        inputMode: "numeric",
        accept: ["80"],
        placeholder: "Nilai output $purata",
        traps: [
          { answer: "240", misconception: "mc-f5-3b-explode-index" },
          { answer: "60", misconception: "mc-f5-3b-explode-index" },
        ],
        explanation:
          "`$medan[0]` ialah `\"Ali\"`, manakala `$medan[1] = 80`, `$medan[2] = 70`, dan `$medan[3] = 90`. Jumlah ialah `80 + 70 + 90 = 240`, dan `$purata = 240 / 3 = 80`.",
      },
      {
        id: "f5-3.2-b06",
        kind: "input",
        skill: "apply",
        prompt:
          "Kunci 6: Lengkapkan pemboleh ubah superglobal PHP pada `____` (termasuk tanda `$`) untuk membaca nilai `nomurid` apabila pengguna membuka pautan `Kemaskini.php?nomurid=M105`.",
        code: '<?php\n$noM = ____[\'nomurid\'];\n?>',
        accept: ["$_GET"],
        placeholder: "Contoh: $_...",
        traps: [
          { answer: "$_POST", misconception: "mc-f5-3b-post-vs-get" },
          { answer: "$_SESSION", misconception: "mc-f5-3b-session-start-missing" },
          { answer: "$_SERVER", misconception: "mc-f5-3b-post-vs-get" },
        ],
        explanation:
          "Parameter yang dihantar melalui rentetan pertanyaan URL (`?nomurid=M105`) dibaca pada halaman sasaran menggunakan pemboleh ubah superglobal `$_GET['nomurid']`.",
      },
      {
        id: "f5-3.2-b07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 7: Skrip pendaftaran ahli kelab `ProsesDaftar.php` di bawah gagal menyimpan jenis keahlian yang dipilih pada borang `DaftarAhli.php`. Tekan baris yang mengandungi ralat.",
        lines: [
          '<!-- DaftarAhli.php: <select name="jenis">...</select> -->',
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "dbPelajar");',
          "$namapengguna = $_POST['namapengguna'];",
          "$katalaluan = $_POST['katalaluan'];",
          "$jenis = $_POST['Ahli'];",
          '$sql = "INSERT INTO PENGGUNA (NAMAPENGGUNA, KATALALUAN, JENISPENGGUNA) VALUES (\'$namapengguna\', \'$katalaluan\', \'$jenis\')";',
          "$result = mysqli_query($con, $sql);",
        ],
        answer: 5,
        lineTraps: {
          "2": "mc-f5-3b-mysqli-sequence",
          "6": "mc-f5-3b-query-action-vs-select",
        },
        explanation:
          "Dalam borang `DaftarAhli.php`, elemen pilihan dinamakan `<select name=\"jenis\">`. Maka baris ke-6 mesti membaca `$_POST['jenis']` dan bukannya `$_POST['Ahli']`. Buku teks hlm. 263 juga tersilap cetak di sini.",
      },
      {
        id: "f5-3.2-b08",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 8: Skrip pembacaan fail teks `Biodata.php` ini langsung tidak memasuki gelung `while` walaupun fail `Biodata.txt` mempunyai 50 rekod murid! Tekan baris yang menyebabkan gelung dilangkau.",
        lines: [
          '$f = fopen("Biodata.txt", "r");',
          "$jumpa = False;",
          "while (feof($f)) {",
          "    $medan = explode(',', fgets($f));",
          "    if (strcmp($nama, $medan[0]) == 0) {",
          "        $jumpa = True;",
          "        break;",
          "    }",
          "}",
          "fclose($f);",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f5-3b-fopen-mode-overwrite",
          "4": "mc-f5-3b-strcmp-return",
        },
        explanation:
          "Pada permulaan fail yang tidak kosong, `feof($f)` bernilai `False`. Tanpa tanda penafian `!`, syarat `while (feof($f))` terus palsu dan gelung tidak pernah berjalan. Ia wajib ditulis `while (!feof($f))`.",
      },
      {
        id: "f5-3.2-b09",
        kind: "order",
        skill: "apply",
        prompt:
          "Kunci 9: Susun semula baris kod lengkap `ProsesKemaskini.php` untuk mengemas kini rekod seorang murid dalam pangkalan data `dbPelajar` dan kembali ke halaman `Senarai.php`.",
        steps: [
          { id: "s1", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s2", text: "if (!$con) { die('Sambungan Gagal' . mysqli_connect_error()); }" },
          { id: "s3", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s4", text: "$nomurid = $_POST['nomurid']; $nama = $_POST['nama']; $kelas = $_POST['kelas'];" },
          { id: "s5", text: '$sql = "UPDATE MURID SET NAMA = \'$nama\', KELAS = \'$kelas\' WHERE NOMURID = \'$nomurid\'";' },
          { id: "s6", text: "$result = mysqli_query($con, $sql); mysqli_close($con);" },
          { id: "s7", text: "header('location:Senarai.php');" },
        ],
        altOrders: [
          ["s1", "s2", "s4", "s3", "s5", "s6", "s7"],
          ["s1", "s2", "s4", "s5", "s3", "s6", "s7"],
          ["s1", "s4", "s2", "s3", "s5", "s6", "s7"],
          ["s1", "s4", "s2", "s5", "s3", "s6", "s7"],
          ["s1", "s4", "s5", "s2", "s3", "s6", "s7"],
          ["s4", "s1", "s2", "s3", "s5", "s6", "s7"],
          ["s4", "s1", "s2", "s5", "s3", "s6", "s7"],
          ["s4", "s1", "s5", "s2", "s3", "s6", "s7"],
          ["s4", "s5", "s1", "s2", "s3", "s6", "s7"],
        ],
        misconception: "mc-f5-3b-mysqli-sequence",
        explanation:
          "Atur cara membuat dan mengesahkan sambungan, memilih `dbPelajar`, mengambil input `$_POST` termasuk kunci `nomurid`, melaksanakan `UPDATE ... SET ... WHERE NOMURID = '$nomurid'`, menutup sambungan, dan melencong semula ke `Senarai.php`. Input `$_POST` dan rentetan `$sql` boleh disediakan sebelum atau di antara langkah sambungan, asalkan `$sql` dibina selepas input dibaca; semakan `if (!$con)` pula mesti dibuat selepas `mysqli_connect()` dan sebelum `mysqli_select_db()`.",
      },
      {
        id: "f5-3.2-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 10: Sebuah sekolah mahu menaik taraf sistem kehadiran lewat murid daripada simpanan fail teks (`Lewat.txt`) kepada pangkalan data MySQL (`dbDisiplin`). Apakah kelebihan utama peralihan ini?",
        options: [
          {
            id: "a",
            text: "Rekod boleh dicari, ditapis dan dikemas kini terus dengan SQL tanpa membaca dan memisahkan setiap baris fail teks",
          },
          {
            id: "b",
            text: "Membolehkan pelayar web mencapai rekod murid terus tanpa memerlukan sebarang bahasa penskripan pelayan seperti PHP",
            misconception: "mc-f5-3b-client-vs-server",
          },
          {
            id: "c",
            text: "Menghapuskan keperluan melakukan pengesahsahihan input pengguna pada borang pendaftaran",
            misconception: "mc-f5-3b-validation-logic",
          },
          {
            id: "d",
            text: "Memastikan semua kata laluan pengguna dipaparkan secara terbuka pada URL pelayar",
            misconception: "mc-f5-3b-post-vs-get",
          },
        ],
        answer: "a",
        explanation:
          "Pangkalan data MySQL memudahkan pertanyaan bersyarat (`SELECT ... WHERE`), pengemaskinian rekod tertentu (`UPDATE ... WHERE`), kekangan keunikan (`UNIQUE KEY`), serta pengurusan sandaran dan pemulihan menerusi SQL.",
      },
      {
        id: "f5-3.2-b11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Kunci 11: Jejak kod pengesahan sesi di bawah apabila seorang pengguna memasukkan nama pengguna dan kata laluan yang SAH (1 rekod ditemui dalam jadual `PENGGUNA`). Apakah nilai akhir `$_SESSION['PenggunaSah']`?",
        code: '<?php\nsession_start();\n$_SESSION[\'PenggunaSah\'] = 0;\n// Pertanyaan SELECT menemui 1 rekod yang sepadan\n$hasil = mysqli_num_rows($rekod);\nif ($hasil > 0) {\n    $_SESSION[\'PenggunaSah\'] = 1;\n} else {\n    $_SESSION[\'PenggunaSah\'] = 0;\n}\n?>',
        options: [
          { id: "a", text: "`1`" },
          { id: "b", text: "`0`", misconception: "mc-f5-3b-mysqli-sequence" },
          { id: "c", text: "`True` sebagai teks rentetan `'PenggunaSah'`" },
          {
            id: "d",
            text: "Ralat kerana `session_start()` tidak dibenarkan berada pada baris pertama blok PHP",
            misconception: "mc-f5-3b-session-start-missing",
          },
        ],
        answer: "a",
        explanation:
          "Apabila 1 rekod ditemui, `$hasil = mysqli_num_rows($rekod)` bernilai `1` (`> 0`), maka cabang `if` menetapkan `$_SESSION['PenggunaSah'] = 1;` bagi menandakan pengguna telah disahkan.",
      },
      {
        id: "f5-3.2-b12",
        kind: "match",
        skill: "apply",
        prompt: "Kunci 12: Padankan setiap keperluan dengan mod capaian `fopen()` yang sesuai.",
        pairs: [
          { id: "p1", left: "Membaca senarai harga sahaja", right: "`r`", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { id: "p2", left: "Menulis skor baharu bermula dari permulaan fail", right: "`w`", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { id: "p3", left: "Menulis log pelawat bermula dari penghujung fail", right: "`a`", misconception: "mc-f5-3b-fopen-mode-overwrite" },
          { id: "p4", left: "Membaca dan menulis bermula dari permulaan fail", right: "`r+`", misconception: "mc-f5-3b-fopen-mode-overwrite" },
        ],
        explanation: "r untuk membaca sahaja, w untuk menulis dari permulaan dan a untuk menulis dari penghujung. Tanda + pada r+ menambah keupayaan menulis kepada mod membaca.",
      },
      {
        id: "f5-3.2-b13",
        kind: "order",
        skill: "apply",
        prompt: "Kunci 13: Susun kerja membina laman web kelab yang mempunyai daftar dan log masuk, sehingga seorang ahli berjaya masuk.",
        steps: [
          { id: "s1", text: "Lancarkan Apache dan MySQL dalam XAMPP" },
          { id: "s2", text: "Bina pangkalan data `dbKelab` dalam phpMyAdmin" },
          { id: "s3", text: "Cipta jadual `PENGGUNA` dengan `CREATE TABLE`" },
          { id: "s4", text: "Ahli mendaftar dan rekodnya disimpan dengan `INSERT INTO`" },
          { id: "s5", text: "Ahli log masuk dan `SELECT` mencari rekodnya" },
          { id: "s6", text: "Laman ahli dipaparkan kerana rekod ditemui" },
        ],
        explanation: "Pelayan mesti berjalan sebelum pangkalan data dan jadual dibina. Rekod ahli pula mesti disimpan semasa daftar sebelum log masuk dapat menemuinya.",
      },
      {
        id: "f5-3.2-b14",
        kind: "sort",
        skill: "understand",
        prompt: "Kunci 14: Kelaskan setiap fungsi PHP mengikut sumber data yang dikendalikannya.",
        buckets: [
          { id: "fail", label: "Fail teks" },
          { id: "db", label: "Pangkalan data MySQL" },
        ],
        cards: [
          { id: "c1", text: "fopen()", bucket: "fail" },
          { id: "c2", text: "mysqli_connect()", bucket: "db" },
          { id: "c3", text: "feof()", bucket: "fail" },
          { id: "c4", text: "mysqli_query()", bucket: "db" },
          { id: "c5", text: "fgets()", bucket: "fail" },
          { id: "c6", text: "mysqli_fetch_array()", bucket: "db" },
          { id: "c7", text: "fwrite()", bucket: "fail" },
          { id: "c8", text: "mysqli_close()", bucket: "db" },
        ],
        explanation: "Fungsi fail teks bermula dengan huruf f, contohnya fopen dan fgets. Fungsi untuk berinteraksi dengan MySQL bermula dengan mysqli_.",
      },
      {
        id: "f5-3.2-b15",
        kind: "input",
        skill: "trace",
        prompt: "Kunci 15: Setiap baris `Pesanan.txt` menyimpan nama barang, kuantiti dan harga seunit. Fail itu mempunyai tiga baris: `Pen,3,2`, `Buku,4,5` dan `Fail,2,3`. Apakah nilai akhir `$jumlah`?",
        code: "$f = fopen(\"Pesanan.txt\", \"r\");\n$jumlah = 0;\nwhile (!feof($f))\n{\n    $medan = explode(',', fgets($f));\n    $jumlah = $jumlah + $medan[1] * $medan[2];\n}\nfclose($f);",
        accept: ["32"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Setiap ulangan menambah kuantiti x harga: 3 x 2 = 6, 4 x 5 = 20 dan 2 x 3 = 6. Jumlahnya ialah 6 + 20 + 6 = 32.",
      },
      {
        id: "f5-3.2-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 16: Skrip ini sepatutnya menyenaraikan nama ahli kelab, tetapi tiada nama dipaparkan. Sambungan dan pertanyaan telah berjaya. Tekan baris yang salah.",
        lines: [
          "$con = mysqli_connect(\"localhost\",\"root\",\"\");",
          "mysqli_select_db($con,\"dbKelab\");",
          "$hasil = mysqli_query($con,\"SELECT * FROM AHLI\");",
          "while ($row = mysqli_fetch_array($con))",
          "{",
          "    print $row['NAMA'].\"<br>\";",
          "}",
          "mysqli_close($con);",
        ],
        answer: 3,
        explanation: "mysqli_fetch_array mengambil rekod daripada hasil pertanyaan, iaitu $hasil. $con hanyalah sambungan ke pangkalan data dan tidak menyimpan rekod.",
      },
      {
        id: "f5-3.2-b17",
        kind: "multi",
        skill: "analyse",
        prompt: "Kunci 17: Borang ujian mempunyai medan nama (wajib), e-mel (wajib), telefon (tidak wajib) dan markah. Pilih SEMUA semakan pengesahsahihan yang sesuai.",
        options: [
          { id: "a", text: "Medan nama tidak kosong" },
          { id: "b", text: "Medan telefon mesti diisi oleh semua pengguna" },
          { id: "c", text: "E-mel mengikut format alamat e-mel" },
          { id: "d", text: "Markah berada antara 0 hingga 100" },
          { id: "e", text: "Nama mengandungi angka sahaja" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Medan wajib diperiksa supaya tidak kosong, e-mel diperiksa formatnya dan markah diperiksa julatnya. Medan yang tidak wajib boleh dibiarkan kosong.",
      },
      {
        id: "f5-3.2-b18",
        kind: "mcq",
        skill: "trace",
        prompt: "Kunci 18: Sebaris fail teks mengandungi `Hana,5 Amanah,69`, iaitu nama, kelas dan markah. Apakah output kod di bawah?",
        code: "$medan = explode(',', \"Hana,5 Amanah,69\");\nif ($medan[2] >= 70)\n    { $gred = \"B\"; }\nelseif ($medan[2] >= 60)\n    { $gred = \"C\"; }\nelse\n    { $gred = \"D\"; }\nprint $medan[0].\"-\".$gred;",
        options: [
          { id: "a", text: "Hana-B" },
          { id: "b", text: "Hana-C" },
          { id: "c", text: "5 Amanah-C" },
          { id: "d", text: "Hana-69" },
        ],
        answer: "b",
        explanation: "$medan[0] ialah Hana dan $medan[2] ialah 69. Markah 69 tidak mencapai 70 tetapi memenuhi >= 60, jadi gred ialah C.",
      },
    ],
  },
];

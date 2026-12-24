import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f4-1a-ct-confused":
    "Keliru antara empat teknik pemikiran komputasional — leraian (memecah masalah), pengecaman corak (mencari persamaan), peniskalaan (mengabaikan ciri spesifik untuk membina model), dan algoritma (langkah penyelesaian).",
  "mc-f4-1a-abstraction-keeps-detail":
    "Menganggap peniskalaan menyimpan semua ciri spesifik seperti warna atau hiasan, sedangkan peniskalaan mengekalkan ciri umum yang penting dan mengabaikan butiran tidak relevan.",
  "mc-f4-1a-cost-direct-indirect":
    "Keliru antara kos langsung (melibatkan aktiviti projek secara terus seperti gaji pekerja projek) dengan kos tak langsung (seperti kos keselamatan dan bil telefon).",
  "mc-f4-1a-crashing-cost-inverse":
    "Menganggap memendekkan tempoh masa projek akan menjimatkan kos, sedangkan kos siap masa tercepat (crashing cost) meningkat apabila tempoh masa projek menurun.",
  "mc-f4-1a-gantt-vs-pert":
    "Keliru fungsi Carta Gantt (jadual bar tempoh masa dan pertindihan aktiviti) dengan Carta PERT (urutan tugas serta penentuan masa minimum dan maksimum aktiviti).",
  "mc-f4-1a-ps-steps-order":
    "Melangkau atau menyusun terbalik 8 langkah proses penyelesaian masalah — contohnya menjana penyelesaian sebelum mengumpulkan data dan menentukan masalah utama.",
  "mc-f4-1a-ps-idea-vs-action":
    "Keliru antara fasa menjana idea/penyelesaian (menyenaraikan cadangan), menentukan tindakan (memilih pilihan terbaik), dengan melaksanakan penyelesaian.",
  "mc-f4-1a-ipo-confused":
    "Keliru membezakan data Input (data mentah yang dibaca daripada pengguna), Proses (pengiraan matematik atau ujian logik), dan Output (maklumat hasil yang dipaparkan).",
  "mc-f4-1a-flowchart-symbols":
    "Menggunakan simbol piawai carta alir yang salah — seperti menukar segi empat selari (Input/Output), segi empat tepat (Proses), rombus (Syarat), dan kapsul (Terminal Mula/Tamat).",
  "mc-f4-1a-selection-vs-loop":
    "Keliru struktur kawalan pilihan (JIKA...TAMAT_JIKA yang memilih satu cabang sekali sahaja) dengan struktur kawalan pengulangan (SELAGI...TAMAT_SELAGI yang berpatah balik ke nod syarat).",
  "mc-f4-1a-relational-operator":
    "Salah menggunakan operator hubungan seperti menukar '>' dengan '>=' sehingga nilai sempadan tersisih, atau menggunakan '=' dan bukannya '==' dalam ujian syarat.",
  "mc-f4-1a-syntax-in-algorithm":
    "Menganggap ralat sintaks wujud dalam algoritma, sedangkan ralat sintaks hanya berlaku akibat kecuaian penulisan kod bahasa pengaturcaraan seperti Java dan dikesan oleh pengkompil.",
  "mc-f4-1a-logic-vs-runtime":
    "Keliru antara ralat logik (atur cara berjalan tetapi memberi output salah akibat formula/syarat tersilap) dengan ralat masa larian (atur cara terhenti/gagal seperti pembahagian sifar atau gelung tak terhingga).",
  "mc-f4-1a-trace-old-value":
    "Menggunakan nilai asal pemboleh ubah dan bukannya nilai terkini selepas penyataan umpukan baharu menindih nilai lama dalam jadual surihan.",
  "mc-f4-1a-loop-off-by-one":
    "Tersilap mengira bilangan ulangan gelung (off-by-one) apabila pembilang bermula daripada 0 berbanding 1 atau syarat menggunakan '<' berbanding '<='.",
  "mc-f4-1a-datatype-memory":
    "Keliru kapasiti ingatan jenis data Java mengikut jadual piawai (boolean 1 bit, char 2 bait, int 4 bait, float 4 bait, double 8 bait, String >10 bait) atau terlupa penukaran 1 bait = 8 bit.",
  "mc-f4-1a-primitive-vs-nonprimitive":
    "Menganggap String sebagai jenis data primitif, sedangkan dalam Java String dan Array ialah jenis data bukan primitif (data berstruktur).",
  "mc-f4-1a-datatype-mismatch":
    "Memilih jenis data Java yang tidak sepadan dengan nilai — seperti menggunakan int untuk nombor perpuluhan, char untuk berbilang aksara, atau petik tunggal untuk String.",
  "mc-f4-1a-scope-global-local":
    "Keliru skop pemboleh ubah sejagat (diisytiharkan di luar fungsi dalam kelas dan boleh diakses semua fungsi) dengan pemboleh ubah setempat (hanya sah di dalam fungsi ia diisytiharkan).",
  "mc-f4-1a-scope-shadowing":
    "Menganggap pemboleh ubah setempat yang berkongsi nama sama dengan pemboleh ubah sejagat akan merujuk nilai sejagat, sedangkan rujukan dibuat terhadap pemboleh ubah setempat yang terdekat.",
  "mc-f4-1a-final-constant":
    "Terlupa kata kunci 'final' semasa mengisytiharkan pemalar dalam Java atau cuba mengubah semula nilai pemalar sewaktu pelaksanaan atur cara.",
  "mc-f4-1a-java-syntax-literal":
    "Kesilapan sintaks pengisytiharan atau literal Java — seperti menulis 'string' huruf kecil (sepatutnya 'String'), tiada akhiran 'f' pada float, huruf besar 'True'/'False', atau tertinggal ';'.",
  "mc-f4-1a-assignment-direction":
    "Terbalik arah penyataan umpukan (menulis nilai di sebelah kiri '='), sedangkan dalam Java nilai atau ungkapan di sebelah kanan disimpan ke dalam pemboleh ubah di sebelah kiri.",
  "mc-f4-1a-operator-precedence":
    "Mengira ungkapan aritmetik semata-mata dari kiri ke kanan tanpa mengutamakan kurungan '()' serta operasi darab '*' dan bahagi '/' sebelum tambah '+' dan tolak '-'.",
  "mc-f4-1a-int-division":
    "Mengabaikan pembahagian integer dalam Java (contohnya 1 / 2 menghasilkan 0 dan bukannya 0.5 kerana kedua-dua operan bertulis sebagai integer).",
  "mc-f4-1a-scanner-io":
    "Salah menggunakan kaedah bacaan Scanner (nextInt, nextDouble, next, nextLine), keliru print dengan println, atau terlupa bahawa JOptionPane.showInputDialog memulangkan rentetan String.",
  "mc-f4-1a-wrong-operator":
    "Tersilap membaca operator aritmetik dalam ungkapan semasa menjejak, contohnya menolak atau menambah apabila ungkapan sebenarnya menambah atau mendarab.",
  "mc-f4-1a-kos-masa-sumber":
    "Keliru mengelaskan sesuatu perkara projek kepada aspek kos, masa atau sumber, contohnya menganggap perbelanjaan gaji sebagai sumber manusia atau tarikh projek sebagai sumber.",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f4-1.1.1 — Keperluan Penyelesaian Masalah Berstrategi
  // =========================================================================
  {
    id: "f4-1.1.1",
    code: "1.1.1",
    title: "Keperluan Penyelesaian Masalah Berstrategi",
    titleMs: "Keperluan Penyelesaian Masalah Berstrategi",
    game: "match-up",
    objective:
      "Menerangkan faedah strategi penyelesaian masalah serta memadankan empat teknik pemikiran komputasional dengan situasi penyelesaian masalah.",
    draw: 8,
    items: [
      {
        id: "f4-1.1.1-q01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap teknik pemikiran komputasional dengan takrifannya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Teknik Leraian (Decomposition)",
            right: "Memecahkan masalah kompleks kepada bahagian yang lebih kecil dan terkawal",
          },
          {
            id: "p2",
            left: "Pengecaman Corak (Pattern Recognition)",
            right: "Mencari persamaan ciri antara masalah dan dalam bahagian-bahagian masalah",
          },
          {
            id: "p3",
            left: "Peniskalaan (Abstraction)",
            right: "Menumpukan ciri umum penting untuk membina model dan mengabaikan ciri spesifik",
          },
          {
            id: "p4",
            left: "Algoritma (Algorithms)",
            right: "Membangunkan pelan langkah demi langkah atau peraturan untuk menyelesaikan masalah",
          },
        ],
        explanation:
          "Empat teknik pemikiran komputasional ialah Leraian, Pengecaman Corak, Peniskalaan, dan Algoritma yang saling melengkapi untuk menangani masalah kompleks.",
      },
      {
        id: "f4-1.1.1-q02",
        kind: "match",
        skill: "understand",
        prompt: "Padankan contoh kajian kes sebuah basikal dengan teknik pemikiran komputasional yang diaplikasikan.",
        pairs: [
          {
            id: "p1",
            left: "Mengasingkan kajian basikal kepada roda, hendal, pedal dan rantai",
            right: "Teknik Leraian",
          },
          {
            id: "p2",
            left: "Mengenal pasti semua basikal berkongsi ciri dua roda berputar dan hendal",
            right: "Pengecaman Corak",
          },
          {
            id: "p3",
            left: "Mengabaikan warna rangka, saiz roda dan bakul untuk membentuk model basikal",
            right: "Peniskalaan",
          },
          {
            id: "p4",
            left: "Menulis pseudokod semakan ciri langkah demi langkah bagi mengenal pasti basikal",
            right: "Algoritma",
          },
        ],
        explanation:
          "Melalui kajian basikal, leraian memecahkan komponen, pengecaman corak melihat persamaan fungsi, peniskalaan mengabaikan hiasan spesifik, dan algoritma menyusun langkah semakan.",
      },
      {
        id: "f4-1.1.1-q03",
        kind: "match",
        skill: "apply",
        prompt:
          "Kelas anda menjalankan Kempen Mengurangkan Penggunaan Elektrik di sekolah. Padankan tindakan berikut dengan teknik pemikiran komputasional yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Memecahkan audit elektrik mengikut blok kelas, makmal komputer, kantin dan pejabat",
            right: "Teknik Leraian",
          },
          {
            id: "p2",
            left: "Mendapati kipas dan lampu kerap dibiarkan terpasang waktu rehat di hampir semua kelas",
            right: "Pengecaman Corak",
          },
          {
            id: "p3",
            left: "Mengetepikan jenama lampu dan warna dinding, lalu memfokuskan bilangan jam suis dibuka",
            right: "Peniskalaan",
          },
          {
            id: "p4",
            left: "Menyediakan jadual langkah mematikan suis oleh ketua kelas setiap kali tamat sesi",
            right: "Algoritma",
          },
        ],
        explanation:
          "Masalah peningkatan bil elektrik diurus secara sistematik apabila dipecahkan mengikut lokasi, dikenal pasti corak pembaziran, diniskalakan faktor utama, dan ditetapkan peraturan tindakan.",
      },
      {
        id: "f4-1.1.1-q04",
        kind: "match",
        skill: "recall",
        prompt: "Padankan istilah asas pengaturcaraan dan penyelesaian masalah berikut dengan keterangannya.",
        pairs: [
          {
            id: "p1",
            left: "Unit Pemprosesan Utama (CPU)",
            right: "Komponen perkakasan komputer yang melaksanakan arahan yang diterima",
          },
          {
            id: "p2",
            left: "Sintaks",
            right: "Peraturan penulisan spesifik yang diperlukan komputer untuk melaksanakan arahan dengan tepat",
          },
          {
            id: "p3",
            left: "Model",
            right: "Perwakilan masalah atau idea umum yang terbentuk selepas proses peniskalaan",
          },
          {
            id: "p4",
            left: "Jeannette M. Wing",
            right: "Tokoh pengasas yang mentafsirkan konsep pemikiran komputasional",
          },
        ],
        explanation:
          "Pengatur cara menterjemah penyelesaian masalah kepada algoritma dan sintaks bahasa pengaturcaraan supaya dapat dilaksanakan oleh CPU.",
      },
      {
        id: "f4-1.1.1-q05",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap faedah penggunaan strategi penyelesaian masalah dengan contoh situasinya.",
        pairs: [
          {
            id: "p1",
            left: "Meningkatkan kemahiran berfikir",
            right: "Menganalisis pelbagai laluan alternatif secara kritis sebelum membuat keputusan",
          },
          {
            id: "p2",
            left: "Menggalakkan pembelajaran kendiri",
            right: "Meneroka sendiri punca ralat dan mencuba pendekatan baharu tanpa bergantung sepenuhnya pada orang lain",
          },
          {
            id: "p3",
            left: "Membantu pengembangan sesuatu konsep",
            right: "Mengembangkan idea asas pengiraan kalori harian kepada reka bentuk aplikasi pemakanan",
          },
          {
            id: "p4",
            left: "Mewujudkan komunikasi dua hala",
            right: "Berbincang dan bertukar maklum balas antara ahli pasukan semasa merangka pelan penyelesaian",
          },
        ],
        explanation:
          "Empat keperluan utama penyelesaian masalah berstrategi ialah meningkatkan kemahiran berfikir, menggalakkan pembelajaran kendiri, membantu pengembangan konsep, dan mewujudkan komunikasi dua hala.",
      },
      {
        id: "f4-1.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara berikut, yang manakah BUKAN faedah penggunaan strategi dalam penyelesaian masalah mengikut sukatan Sains Komputer?",
        options: [
          { id: "a", text: "Menghapuskan pengujian atur cara" },
          { id: "b", text: "Meningkatkan kemahiran berfikir" },
          { id: "c", text: "Menggalakkan pembelajaran kendiri" },
          { id: "d", text: "Mewujudkan komunikasi dua hala" },
        ],
        answer: "a",
        explanation:
          "Strategi penyelesaian masalah meningkatkan kemahiran berfikir, pembelajaran kendiri, pengembangan konsep dan komunikasi dua hala, namun pengujian tetap wajib dijalankan.",
      },
      {
        id: "f4-1.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Ketika membina model sebuah basikal, Amir mengekalkan ciri dua roda, hendal dan pedal tetapi mengabaikan warna merah jambu serta bakul pada hendal. Apakah teknik yang digunakan oleh Amir?",
        options: [
          { id: "a", text: "Peniskalaan (Abstraction)" },
          { id: "b", text: "Teknik Leraian (Decomposition)", misconception: "mc-f4-1a-ct-confused" },
          { id: "c", text: "Pengecaman Corak (Pattern Recognition)", misconception: "mc-f4-1a-ct-confused" },
          { id: "d", text: "Pengkompilan Sintaks" },
        ],
        answer: "a",
        explanation:
          "Peniskalaan menapis dan mengekalkan ciri umum yang penting bagi membentuk model masalah sambil mengetepikan ciri spesifik seperti warna atau bakul.",
      },
      {
        id: "f4-1.1.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah kesan sekiranya seorang murid gagal melakukan peniskalaan antara ciri umum dengan ciri spesifik semasa menyelesaikan masalah reka bentuk basikal?",
        options: [
          { id: "a", text: "Model penyelesaian menjadi tidak tepat kerana terikat kepada ciri spesifik seperti berbakul" },
          { id: "b", text: "Masalah menjadi mustahil untuk dipecahkan kepada bahagian-bahagian kecil", misconception: "mc-f4-1a-ct-confused" },
          { id: "c", text: "Model menjadi lebih tepat dan sesuai untuk semua jenis basikal kerana menyimpan semua butiran hiasan", misconception: "mc-f4-1a-abstraction-keeps-detail" },
          { id: "d", text: "CPU akan membaiki ciri spesifik tersebut secara automatik tanpa arahan pengatur cara" },
        ],
        answer: "a",
        explanation:
          "Tanpa peniskalaan yang betul, ciri spesifik dianggap wajib lalu menghasilkan penyelesaian sempit atau tidak tepat bagi mewakili masalah umum.",
      },
      {
        id: "f4-1.1.1-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Siti menggunakan aplikasi Waze untuk merancang perjalanan terdekat dan bebas kesesakan dari KL Sentral ke KLCC, kemudian memandu mengikut arahan belokan satu demi satu. Apakah padanan konsep yang tepat?",
        options: [
          { id: "a", text: "Merancang perjalanan ialah pemikiran komputasional; mengikut arahan langkah demi langkah ialah pengaturcaraan" },
          { id: "b", text: "Merancang perjalanan ialah pengaturcaraan; mengikut arahan langkah demi langkah ialah peniskalaan", misconception: "mc-f4-1a-ct-confused" },
          { id: "c", text: "Kedua-duanya ialah ralat sintaks dalam sistem navigasi" },
          { id: "d", text: "Mengikut arahan langkah demi langkah ialah teknik leraian sahaja", misconception: "mc-f4-1a-ct-confused" },
        ],
        answer: "a",
        explanation:
          "Merancang pilihan laluan optimum melibatkan pemikiran komputasional, manakala melaksanakan urutan arahan langkah demi langkah selari dengan konsep pengaturcaraan.",
      },
      {
        id: "f4-1.1.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sebelum memenangi permainan Pacman, pemain mengenal pasti item yang perlu dimakan, laluan selamat, halangan yang perlu dielakkan dan cara memusnahkan musuh. Mengapakah pecahan perkara ini penting sebelum menulis algoritma?",
        options: [
          { id: "a", text: "Supaya masalah kompleks difahami dalam bahagian kecil yang mudah diurus" },
          { id: "b", text: "Supaya semua warna latar belakang permainan disimpan sebagai ciri wajib model", misconception: "mc-f4-1a-abstraction-keeps-detail" },
          { id: "c", text: "Supaya komputer boleh menulis objektif permainan sendiri tanpa sebarang sintaks" },
          { id: "d", text: "Supaya langkah penilaian tidak perlu dijalankan selepas permainan tamat" },
        ],
        answer: "a",
        explanation:
          "Teknik leraian memecahkan sistem atau permainan yang kompleks kepada aspek-aspek kecil yang terkawal agar cara penyelesaiannya difahami dengan jelas.",
      },
      {
        id: "f4-1.1.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **masalah** dalam bab Strategi Penyelesaian Masalah?",
        options: [
          { id: "a", text: "Kesilapan ejaan yang ditemui oleh pengkompil semasa kod atur cara ditulis" },
          { id: "b", text: "Satu set langkah arahan yang disusun untuk mendapatkan sesuatu hasil" },
          { id: "c", text: "Keraguan, situasi tidak diingini, cabaran atau peluang dalam kehidupan" },
          { id: "d", text: "Peraturan yang diperlukan komputer untuk melaksanakan arahan dengan tepat" },
        ],
        answer: "c",
        explanation: "Masalah bukan sekadar perkara buruk. Buku teks mentakrifkannya sebagai keraguan, situasi yang tidak diingini, cabaran dan juga **peluang** yang dihadapi dalam kehidupan seseorang.",
      },
      {
        id: "f4-1.1.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Dina meneliti setiap butiran aduan tentang talian Internet makmal yang perlahan sehingga dia menemui cara untuk memulihkannya. Apakah nama bagi keseluruhan proses ini?",
        options: [
          { id: "a", text: "Penterjemahan kod" },
          { id: "b", text: "Penyelesaian masalah" },
          { id: "c", text: "Peniskalaan" },
          { id: "d", text: "Pengecaman corak" },
        ],
        answer: "b",
        explanation: "Penyelesaian masalah ialah proses mengkaji butiran sesuatu masalah untuk mendapatkan satu penyelesaian. Peniskalaan dan pengecaman corak hanyalah dua teknik yang boleh membantu proses itu.",
      },
      {
        id: "f4-1.1.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dapat dilakukan dengan bantuan **pemikiran komputasional** apabila kita berhadapan dengan masalah yang kompleks?",
        options: [
          { id: "a", text: "Memahami masalah itu dan membangunkan penyelesaian yang munasabah" },
          { id: "b", text: "Menyerahkan semua keputusan kepada komputer tanpa memahami masalah itu" },
          { id: "c", text: "Mengelakkan masalah itu supaya algoritma tidak perlu dibina langsung" },
          { id: "d", text: "Menghafal penyelesaian lama dan menggunakannya untuk semua masalah baharu" },
        ],
        answer: "a",
        explanation: "Pemikiran komputasional membantu kita **memahami** masalah yang kompleks dahulu, kemudian **membangunkan penyelesaian yang munasabah**. Cara penyelesaian mesti jelas sebelum komputer digunakan.",
      },
      {
        id: "f4-1.1.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Hakim menulis algoritma membuat air kopi:\n1. Didihkan air\n2. Masukkan serbuk kopi ke dalam cawan\n3. Tuang air panas\n4. Kacau\n\nAdiknya mengacau cawan dahulu, kemudian barulah menuang air. Apakah ciri algoritma yang tidak dipatuhi oleh adiknya?",
        options: [
          { id: "a", text: "Arahan ditulis dalam bahasa pengaturcaraan Java" },
          { id: "b", text: "Arahan boleh dijalankan ikut pilihan sesiapa sahaja" },
          { id: "c", text: "Arahan menyimpan semua ciri spesifik seperti warna cawan", misconception: "mc-f4-1a-abstraction-keeps-detail" },
          { id: "d", text: "Arahan dijalankan mengikut susunan yang dirancang" },
        ],
        answer: "d",
        explanation: "Dalam algoritma, setiap arahan dikenal pasti dan dijalankan mengikut susunan yang dirancang. Apabila langkah 4 dibuat sebelum langkah 3, hasilnya tidak seperti yang dikehendaki.",
      },
      {
        id: "f4-1.1.1-q15",
        kind: "match",
        skill: "apply",
        prompt: "Kelab Komputer mahu membina aplikasi pinjaman buku untuk pusat sumber sekolah. Padankan setiap kerja dengan teknik pemikiran komputasional yang digunakan.",
        pairs: [
          { id: "p1", left: "Membahagikan aplikasi kepada bahagian daftar, pinjam dan pulang", right: "Teknik Leraian", misconception: "mc-f4-1a-ct-confused" },
          { id: "p2", left: "Mendapati setiap pinjaman mempunyai nama peminjam, judul dan tarikh", right: "Pengecaman Corak", misconception: "mc-f4-1a-ct-confused" },
          { id: "p3", left: "Mengabaikan warna kulit buku lalu membina model rekod pinjaman", right: "Peniskalaan", misconception: "mc-f4-1a-ct-confused" },
          { id: "p4", left: "Menulis langkah meminjam buku satu demi satu dari mula hingga tamat", right: "Algoritma", misconception: "mc-f4-1a-ct-confused" },
        ],
        explanation: "Leraian memecahkan masalah, pengecaman corak mencari persamaan, peniskalaan mengabaikan ciri spesifik untuk membentuk model, dan algoritma menyusun penyelesaian langkah demi langkah.",
      },
      {
        id: "f4-1.1.1-q16",
        kind: "mcq",
        skill: "recall",
        prompt: "Setiap hari kita membuat pilihan, contohnya memilih jalan ke sekolah. Kemahiran manakah yang amat diperlukan supaya seseorang berkebolehan merancang strategi penyelesaian masalah?",
        options: [
          { id: "a", text: "Kemahiran menaip dengan pantas" },
          { id: "b", text: "Kemahiran membuat keputusan" },
          { id: "c", text: "Kemahiran melukis gambar rajah" },
          { id: "d", text: "Kemahiran menghafal kata kunci" },
        ],
        answer: "b",
        explanation: "Merancang strategi bermaksud memilih cara yang terbaik antara beberapa cara. Oleh itu, kemahiran membuat keputusan amat diperlukan.",
      },
    ],
  },

  // =========================================================================
  // 2. f4-1.1.2 — Ciri-ciri Penyelesaian Masalah Berkesan
  // =========================================================================
  {
    id: "f4-1.1.2",
    code: "1.1.2",
    title: "Ciri-ciri Penyelesaian Masalah Berkesan",
    titleMs: "Ciri-ciri Penyelesaian Masalah Berkesan",
    game: "group-sort",
    objective:
      "Mengelaskan aspek kos, masa dan sumber serta membezakan kos langsung, kos tak langsung, kos siap masa tercepat, Carta Gantt dan Carta PERT.",
    draw: 8,
    items: [
      {
        id: "f4-1.1.2-q01",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap perkara projek pembangunan perisian berikut mengikut tiga ciri penyelesaian masalah berkesan.",
        buckets: [
          { id: "kos", label: "Kos" },
          { id: "masa", label: "Masa" },
          { id: "sumber", label: "Sumber" },
        ],
        cards: [
          { id: "c1", text: "Perbelanjaan gaji bulanan pengatur cara projek", bucket: "kos", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c2", text: "Bayaran penyenggaraan pelayan dan lesen perisian", bucket: "kos" },
          { id: "c3", text: "Tarikh mula dan tarikh jangkaan projek siap dalam Carta Gantt", bucket: "masa", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c4", text: "Tempoh pelaksanaan setiap aktiviti supaya tidak lewat", bucket: "masa" },
          { id: "c5", text: "Pasukan tenaga mahir jurutera perisian dan pereka pangkalan data", bucket: "sumber" },
          { id: "c6", text: "Perkakasan komputer dan peralatan rangkaian organisasi", bucket: "sumber" },
        ],
        explanation:
          "Keberkesanan penyelesaian masalah dinilai berdasarkan tiga ciri utama iaitu Kos (perbelanjaan wang/penyenggaraan), Masa (jadual & tempoh siap), dan Sumber (manusia, kewangan, teknologi).",
      },
      {
        id: "f4-1.1.2-q02",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan perbelanjaan projek berikut kepada Kos Langsung dan Kos Tak Langsung.",
        buckets: [
          { id: "langsung", label: "Kos Langsung" },
          { id: "taklangsung", label: "Kos Tak Langsung" },
        ],
        cards: [
          { id: "c1", text: "Gaji pengatur cara yang membina kod aplikasi projek", bucket: "langsung", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "c2", text: "Upah penguji perisian khusus bagi modul projek tersebut", bucket: "langsung", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "c3", text: "Pembelian komponen perkakasan khusus untuk sistem projek", bucket: "langsung", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "c4", text: "Kos kawalan keselamatan bangunan pejabat syarikat", bucket: "taklangsung", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "c5", text: "Bil telefon bulanan am pentadbiran pejabat", bucket: "taklangsung", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "c6", text: "Bayaran kebersihan dan utiliti ruang lobi syarikat", bucket: "taklangsung", misconception: "mc-f4-1a-cost-direct-indirect" },
        ],
        explanation:
          "Kos langsung melibatkan aktiviti projek secara terus (seperti gaji pekerja projek), manakala kos tak langsung melibatkan aktiviti sokongan umum seperti kos keselamatan dan bil telefon.",
      },
      {
        id: "f4-1.1.2-q03",
        kind: "sort",
        skill: "analyse",
        prompt: "Bandingkan ciri-ciri alat pengurusan projek berikut dan masukkan ke dalam kategori Carta Gantt atau Carta PERT.",
        buckets: [
          { id: "gantt", label: "Carta Gantt" },
          { id: "pert", label: "Carta PERT" },
        ],
        cards: [
          { id: "c1", text: "Senarai aktiviti di sebelah kiri dan skala tempoh masa di bahagian atas", bucket: "gantt", misconception: "mc-f4-1a-gantt-vs-pert" },
          { id: "c2", text: "Setiap aktiviti diwakili oleh panjang satu bar mengikut tarikh mula dan akhir", bucket: "gantt", misconception: "mc-f4-1a-gantt-vs-pert" },
          { id: "c3", text: "Memaparkan aktiviti-aktiviti projek yang bertindih secara sepintas lalu", bucket: "gantt", misconception: "mc-f4-1a-gantt-vs-pert" },
          { id: "c4", text: "Menunjukkan aliran urutan tugas yang perlu dilaksanakan dalam projek", bucket: "pert", misconception: "mc-f4-1a-gantt-vs-pert" },
          { id: "c5", text: "Menentukan masa minimum dan masa maksimum bagi pelaksanaan aktiviti projek", bucket: "pert", misconception: "mc-f4-1a-gantt-vs-pert" },
        ],
        explanation:
          "Carta Gantt menggunakan bar mendatar untuk melihat jadual serta pertindihan aktiviti mengikut masa, manakala Carta PERT menunjukkan urutan tugas serta masa minimum dan maksimum pelaksanaan.",
      },
      {
        id: "f4-1.1.2-q04",
        kind: "sort",
        skill: "apply",
        prompt: "Kelaskan contoh aset organisasi berikut kepada Sumber Kewangan, Sumber Manusia, atau Sumber Teknologi.",
        buckets: [
          { id: "kewangan", label: "Sumber Kewangan" },
          { id: "manusia", label: "Sumber Manusia" },
          { id: "teknologi", label: "Sumber Teknologi" },
        ],
        cards: [
          { id: "c1", text: "Dana peruntukan modal pembangunan projek RM50,000", bucket: "kewangan" },
          { id: "c2", text: "Tabung penajaan tunai untuk pelaksanaan sistem", bucket: "kewangan" },
          { id: "c3", text: "Pengurus projek dan pasukan pengatur cara Java", bucket: "manusia" },
          { id: "c4", text: "Pegawai pemantau penjadualan aktiviti", bucket: "manusia" },
          { id: "c5", text: "Perisian IDE NetBeans dan pangkalan data awan", bucket: "teknologi" },
          { id: "c6", text: "Komputer pelayan berkelajuan tinggi dan rangkaian gentian optik", bucket: "teknologi" },
        ],
        explanation:
          "Sumber projek merangkumi sumber kewangan (peruntukan wang/dana), sumber manusia (staf dan kepakaran), serta sumber teknologi (perkakasan dan perisian).",
      },
      {
        id: "f4-1.1.2-q05",
        kind: "sort",
        skill: "analyse",
        prompt: "Tentukan sama ada situasi pelaksanaan projek berikut menggambarkan Tempoh Normal atau Kos Siap Masa Tercepat (Crashing Cost).",
        buckets: [
          { id: "normal", label: "Projek Tempoh Normal" },
          { id: "cepat", label: "Kos Siap Masa Tercepat (Crashing Cost)" },
        ],
        cards: [
          { id: "c1", text: "Projek disiapkan mengikut masa dan peruntukan kos asal yang dirancang", bucket: "normal" },
          { id: "c2", text: "Bilangan pekerja sedia ada dikekalkan mengikut jadual biasa 4 bulan", bucket: "normal" },
          { id: "c3", text: "Usaha maksimum digembleng untuk menyiapkan projek dalam masa terpendek", bucket: "cepat", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c4", text: "Menambah bilangan pengatur cara baharu kerana tempoh siap dipendekkan kepada 1 bulan", bucket: "cepat", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c5", text: "Jumlah kos meningkat apabila tempoh masa projek diturunkan secara mendadak", bucket: "cepat", misconception: "mc-f4-1a-crashing-cost-inverse" },
        ],
        explanation:
          "Projek tempoh normal mematuhi masa dan kos asal, manakala kos siap masa tercepat (crashing cost) meningkat apabila tempoh projek disingkatkan kerana memerlukan sumber tambahan seperti penambahan pekerja.",
      },
      {
        id: "f4-1.1.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang berlaku kepada kos siap masa tercepat (crashing cost) apabila tempoh masa menyiapkan sesuatu projek diturunkan?",
        options: [
          { id: "a", text: "Kos siap masa tercepat akan meningkat" },
          { id: "b", text: "Kos siap masa tercepat akan menurun secara berkadaran", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c", text: "Kos siap masa tercepat menjadi sifar kerana projek siap awal", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "d", text: "Tiada sebarang perubahan pada kos mahupun sumber manusia" },
        ],
        answer: "a",
        explanation:
          "Menyiapkan projek dalam masa tersingkat memerlukan usaha maksimum seperti bayaran kerja lebih masa atau penambahan pekerja, maka kos siap masa tercepat meningkat apabila tempoh masa menurun.",
      },
      {
        id: "f4-1.1.2-q07",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara maklumat berikut, yang manakah DAPAT dilihat secara sepintas lalu melalui sebuah Carta Gantt?",
        options: [
          { id: "a", text: "Aktiviti, tempohnya, aktiviti bertindih serta tarikh mula dan tamat projek" },
          { id: "b", text: "Ralat sintaks yang terdapat di dalam kod Java yang ditulis oleh pengatur cara" },
          { id: "c", text: "Jumlah bil elektrik dan bil telefon bulanan syarikat sepanjang projek", misconception: "mc-f4-1a-cost-direct-indirect" },
          { id: "d", text: "Kapasiti bait setiap pemboleh ubah dalam ingatan komputer" },
        ],
        answer: "a",
        explanation:
          "Carta Gantt memaparkan senarai aktiviti, waktu mula dan akhir setiap aktiviti, tempoh pelaksanaan, aktiviti bertindih, serta jangkaan mula dan tamat keseluruhan projek.",
      },
      {
        id: "f4-1.1.2-q08",
        kind: "mcq",
        skill: "analyse",
        prompt: "Apakah kesan rantaian apabila sesebuah projek mengalami masalah kekurangan sumber (seperti kekurangan staf mahir atau bahan)?",
        options: [
          { id: "a", text: "Projek lewat disiapkan, seterusnya kos projek meningkat" },
          { id: "b", text: "Projek dapat disiapkan lebih cepat dengan kos yang lebih rendah", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c", text: "Masa projek tertunda tetapi kos keseluruhan projek pasti berkurang" },
          { id: "d", text: "Carta PERT tidak lagi memerlukan urutan tugas" },
        ],
        answer: "a",
        explanation:
          "Kekurangan sumber akan melambatkan pelaksanaan aktiviti projek, dan sebarang kelewatan menyiapkan projek akan meningkatkan kos keseluruhan.",
      },
      {
        id: "f4-1.1.2-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang pengatur cara memerlukan 4 bulan untuk menyiapkan modul kehadiran murid tetapi akan mengambil cuti bersalin selama 3 bulan dalam tempoh tersebut. Apakah tindakan pengurusan sumber paling wajar diambil oleh pengurus projek?",
        options: [
          { id: "a", text: "Mengagihkan semula tugas atau melantik pengganti mengikut Carta Gantt" },
          { id: "b", text: "Menghentikan keseluruhan projek selama 3 bulan tanpa memaklumkan pelanggan" },
          { id: "c", text: "Membuang langkah pengujian supaya modul terus diserahkan tanpa semakan" },
          { id: "d", text: "Menukar semua kos langsung kepada kos keselamatan pejabat", misconception: "mc-f4-1a-cost-direct-indirect" },
        ],
        answer: "a",
        explanation:
          "Penjadualan sumber yang rapi, termasuk penyerahan kod/dokumentasi sebelum bercuti dan pengagihan semula tugas kepada tenaga mahir lain atau pengganti mengikut keutamaan dalam Carta Gantt, memastikan projek siap mengikut tempoh dengan kos terkawal.",
      },
      {
        id: "f4-1.1.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara berikut, yang manakah merupakan langkah penjadualan sumber projek yang disarankan bagi mengelakkan kekurangan sumber?",
        options: [
          { id: "a", text: "Menggunakan sistem baris gilir mengikut keutamaan dan melantik pegawai pemantau" },
          { id: "b", text: "Memulakan semua projek serentak tanpa mengambil kira sumber kewangan sedia ada" },
          { id: "c", text: "Menyerahkan pengurusan sumber sepenuhnya kepada pengguna akhir sistem" },
          { id: "d", text: "Mengelakkan sebarang penjadualan aktiviti sehingga projek hampir tamat" },
        ],
        answer: "a",
        explanation:
          "Penjadualan sumber memerlukan pemantauan pegawai/unit, sistem baris gilir mengikut keutamaan projek, pengurusan teliti sumber sedia ada/kewangan, dan penjadualan aktiviti yang seimbang.",
      },
      {
        id: "f4-1.1.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Siapakah yang bertanggungjawab merancang sumber projek, dan apakah tujuan perancangan sumber yang baik?",
        options: [
          { id: "a", text: "Pihak pengurusan; untuk menambah bilangan aktiviti yang bertindih" },
          { id: "b", text: "Pengguna aplikasi; untuk mendapatkan keputusan yang optimum" },
          { id: "c", text: "Pengguna aplikasi; untuk memendekkan senarai aktiviti dalam carta Gantt" },
          { id: "d", text: "Pihak pengurusan; untuk mendapatkan keputusan yang optimum" },
        ],
        answer: "d",
        explanation: "Perancangan sumber ialah tanggungjawab **pihak pengurusan**. Sumber kewangan, manusia dan teknologi dirancang dengan baik supaya keputusan yang **optimum** diperoleh.",
      },
      {
        id: "f4-1.1.2-q12",
        kind: "sort",
        skill: "apply",
        prompt: "Koperasi sekolah merancang projek Hari Jualan. Asingkan setiap butiran kepada aspek **kos**, **masa** atau **sumber**.",
        buckets: [
          { id: "kos", label: "Kos" },
          { id: "masa", label: "Masa" },
          { id: "sumber", label: "Sumber" },
        ],
        cards: [
          { id: "c1", text: "Sewa khemah berharga RM400", bucket: "kos", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c2", text: "Bayaran mencetak poster sebanyak RM60", bucket: "kos", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c3", text: "Persediaan mesti siap dalam dua minggu", bucket: "masa", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c4", text: "Jualan bermula pada 3 Mac dan berakhir pada 5 Mac", bucket: "masa", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c5", text: "Lapan orang ahli koperasi sebagai petugas", bucket: "sumber", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c6", text: "Dua buah komputer riba milik sekolah", bucket: "sumber", misconception: "mc-f4-1a-kos-masa-sumber" },
        ],
        explanation: "Kos ialah harga yang perlu dibayar. Masa ialah tempoh yang ditetapkan untuk siap. Sumber ialah staf, bahan dan aset yang boleh digunakan oleh organisasi.",
      },
      {
        id: "f4-1.1.2-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Carta Gantt di bawah menunjukkan projek membina laman web kelab. Dua aktiviti manakah yang **bertindih**?",
        code: "Aktiviti            Jan   Feb   Mac   Apr   Mei\nKumpul maklumat     ###\nTulis kandungan           #########\nBina halaman                    #########\nUji laman web                               ###",
        options: [
          { id: "a", text: "Kumpul maklumat dan Tulis kandungan" },
          { id: "b", text: "Bina halaman dan Uji laman web" },
          { id: "c", text: "Tulis kandungan dan Bina halaman" },
          { id: "d", text: "Kumpul maklumat dan Uji laman web" },
        ],
        answer: "c",
        explanation: "Bar `Tulis kandungan` merangkumi Februari dan Mac, manakala bar `Bina halaman` merangkumi Mac dan April. Kedua-duanya berjalan pada bulan Mac, jadi aktiviti itu bertindih.",
      },
      {
        id: "f4-1.1.2-q14",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan penyataan tentang sumber projek kepada **langkah penjadualan sumber** atau **kesan kekurangan sumber**.",
        buckets: [
          { id: "langkah", label: "Langkah penjadualan sumber" },
          { id: "kesan", label: "Kesan kekurangan sumber" },
        ],
        cards: [
          { id: "c1", text: "Pegawai atau unit memantau penjadualan sumber", bucket: "langkah" },
          { id: "c2", text: "Projek beratur mengikut keutamaan dalam sistem baris gilir", bucket: "langkah" },
          { id: "c3", text: "Aktiviti dijadualkan supaya seimbang sepanjang projek", bucket: "langkah" },
          { id: "c4", text: "Projek menjadi lambat untuk disiapkan", bucket: "kesan" },
          { id: "c5", text: "Kos projek turut meningkat", bucket: "kesan" },
        ],
        explanation: "Penjadualan sumber dibuat **sebelum** masalah berlaku untuk mengelakkan kekurangan. Jika sumber tetap tidak cukup, projek lambat siap dan kosnya meningkat.",
      },
      {
        id: "f4-1.1.2-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Jawatankuasa projek sedang membincangkan aspek **kos** sahaja. Persoalan manakah yang sesuai dibangkitkan?",
        options: [
          { id: "a", text: "Adakah perbelanjaan itu akan menambah produktiviti?" },
          { id: "b", text: "Bilakah setiap aktiviti akan bermula dan berakhir?", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "c", text: "Siapakah yang akan memantau penjadualan sumber?", misconception: "mc-f4-1a-kos-masa-sumber" },
          { id: "d", text: "Aktiviti manakah yang bertindih pada bulan Februari?", misconception: "mc-f4-1a-kos-masa-sumber" },
        ],
        answer: "a",
        explanation: "Tiga persoalan kos ialah: berapakah kos projek, adakah kos itu menambah **produktiviti**, dan bolehkah kos itu menyelesaikan masalah. Pilihan lain menyentuh masa atau sumber.",
      },
      {
        id: "f4-1.1.2-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah projek aplikasi dirancang siap dalam 6 bulan dengan kos RM30 000. Pelanggan mahu projek itu siap dalam 3 bulan, lalu pengurus menambah bilangan pekerja. Ramalan kos manakah yang munasabah?",
        options: [
          { id: "a", text: "Lebih daripada RM30 000" },
          { id: "b", text: "Tepat RM15 000", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c", text: "Kekal RM30 000" },
          { id: "d", text: "Antara RM15 000 hingga RM30 000", misconception: "mc-f4-1a-crashing-cost-inverse" },
        ],
        answer: "a",
        explanation: "Kos siap masa tercepat **meningkat** apabila tempoh projek menurun. Pekerja tambahan perlu dibayar supaya projek siap lebih awal, jadi kos melebihi rancangan asal.",
      },
      {
        id: "f4-1.1.2-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Selepas projek pameran tamat, didapati banyak kertas, cat dan tenaga pekerja telah dibazirkan. Apakah yang sepatutnya dilakukan untuk mengelakkan pembaziran sumber seperti ini?",
        options: [
          { id: "a", text: "Memendekkan tempoh projek kepada separuh" },
          { id: "b", text: "Menambah staf pada saat akhir" },
          { id: "c", text: "Membuat perancangan yang rapi" },
          { id: "d", text: "Menangguhkan pembelian sehingga projek tamat" },
        ],
        answer: "c",
        explanation: "Pembaziran sumber dapat dielakkan dengan **perancangan yang rapi**, iaitu dengan mengetahui sumber yang diperlukan sebelum projek dijalankan.",
      },
    ],
  },

  // =========================================================================
  // 3. f4-1.1.3 — Proses Penyelesaian Masalah
  // =========================================================================
  {
    id: "f4-1.1.3",
    code: "1.1.3",
    title: "Proses Penyelesaian Masalah",
    titleMs: "Proses Penyelesaian Masalah",
    game: "rank-order",
    objective:
      "Menyusun dan mengaplikasikan lapan langkah model generik proses penyelesaian masalah mengikut urutan yang betul.",
    draw: 8,
    items: [
      {
        id: "f4-1.1.3-q01",
        kind: "order",
        skill: "recall",
        prompt: "Susun semula kesemua lapan langkah dalam model generik Proses Penyelesaian Masalah dari langkah pertama hingga langkah kelapan.",
        steps: [
          { id: "s1", text: "Mengumpulkan dan menganalisis data" },
          { id: "s2", text: "Menentukan masalah" },
          { id: "s3", text: "Menjana idea – menghapuskan halangan" },
          { id: "s4", text: "Menjana penyelesaian" },
          { id: "s5", text: "Menentukan tindakan" },
          { id: "s6", text: "Melaksanakan penyelesaian" },
          { id: "s7", text: "Membuat penilaian" },
          { id: "s8", text: "Membuat penambahbaikan" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation:
          "Lapan proses penyelesaian masalah bermula dengan kumpul & analisis data, tentukan masalah, jana idea (hapus halangan), jana penyelesaian, tentukan tindakan, laksanakan penyelesaian, buat penilaian, dan buat penambahbaikan.",
      },
      {
        id: "f4-1.1.3-q02",
        kind: "order",
        skill: "understand",
        prompt: "Susun empat fasa awal proses penyelesaian masalah sebelum sesuatu pilihan terbaik dilaksanakan.",
        steps: [
          { id: "s1", text: "Mengumpul data tentang punca, skop dan kesan masalah" },
          { id: "s2", text: "Mengenal pasti masalah paling utama dan masalah kedua" },
          { id: "s3", text: "Menyenaraikan idea awal sambil menapis dan menghapuskan halangan" },
          { id: "s4", text: "Merangka senarai rancangan penyelesaian yang sesuai" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation:
          "Data mesti dikumpul dahulu untuk menentukan masalah utama, diikuti penjanaan idea bagi menghapuskan halangan sebelum merangka senarai penyelesaian.",
      },
      {
        id: "f4-1.1.3-q03",
        kind: "order",
        skill: "understand",
        prompt: "Susun empat fasa akhir proses penyelesaian masalah selepas senarai penyelesaian berjaya dijana.",
        steps: [
          { id: "s1", text: "Menentukan tindakan terbaik daripada senarai idea penyelesaian" },
          { id: "s2", text: "Melaksanakan penyelesaian menggunakan alat dan teknik yang dipilih" },
          { id: "s3", text: "Membuat penilaian sama ada hasil mencapai tahap memuaskan" },
          { id: "s4", text: "Membuat penambahbaikan terhadap kekurangan yang masih wujud" },
        ],
        misconception: "mc-f4-1a-ps-idea-vs-action",
        explanation:
          "Selepas menjana penyelesaian (langkah 4), kita memilih tindakan terbaik (langkah 5), melaksanakannya (langkah 6), menilai impak (langkah 7), dan menambah baik (langkah 8).",
      },
      {
        id: "f4-1.1.3-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan kajian kes aduan bonggol jalan di Jalan Maju kepada Majlis Perbandaran Sandakan (MPS), susun tindakan pegawai MPS mengikut tertib proses penyelesaian masalah.",
        steps: [
          { id: "s1", text: "Meneliti surat aduan bahawa terdapat 9 bonggol dan 5 kes kemalangan berlaku" },
          { id: "s2", text: "Menentukan isu berkaitan seperti kesesakan, air bertakung, ambulans lambat dan kemalangan" },
          { id: "s3", text: "Menapis aduan dan mencadangkan papan peringatan, baiki saliran serta kurangkan bonggol" },
          { id: "s4", text: "Berbincang dengan penduduk untuk memilih pemasangan papan peringatan dan lampu berkelip dahulu" },
          { id: "s5", text: "Memasang papan peringatan dan tiang lampu berkelip dengan peruntukan kos serta sumber" },
          { id: "s6", text: "Menilai sama ada kadar kemalangan di Jalan Maju berkurangan dan menambah baik jika perlu" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation:
          "Pegawai MPS bermula dengan analisis surat aduan (langkah 1), penentuan masalah (langkah 2), jana idea & penyelesaian (langkah 3–4), tentukan tindakan (langkah 5), laksanakan (langkah 6), serta nilai & tambah baik (langkah 7–8).",
      },
      {
        id: "f4-1.1.3-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun persoalan semakan kendiri berikut mengikut urutan langkah proses penyelesaian masalah dari awal hingga akhir.",
        steps: [
          { id: "s1", text: "Sejauh manakah masalah tersebut memberikan kesan dan bilakah perlu diselesaikan?" },
          { id: "s2", text: "Adakah masalah ini merupakan masalah yang paling utama?" },
          { id: "s3", text: "Adakah pilihan tindakan ini yang terbaik berbanding pilihan lain?" },
          { id: "s4", text: "Bolehkah tindakan ini berjaya dilaksanakan menggunakan alat yang dipilih?" },
          { id: "s5", text: "Adakah hasil yang dicapai memuaskan dan apakah penambahbaikan yang boleh dicadangkan?" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation:
          "Persoalan panduan bergerak daripada skop/tempoh kesan (langkah 1), masalah utama (langkah 2), pemilihan tindakan (langkah 5), pelaksanaan (langkah 6), hinggalah penilaian & penambahbaikan (langkah 7–8).",
      },
      {
        id: "f4-1.1.3-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah langkah PERTAMA dalam model generik lapan proses penyelesaian masalah?",
        options: [
          { id: "a", text: "Mengumpulkan dan menganalisis data" },
          { id: "b", text: "Menentukan masalah", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c", text: "Melaksanakan penyelesaian", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Menentukan tindakan", misconception: "mc-f4-1a-ps-idea-vs-action" },
        ],
        answer: "a",
        explanation:
          "Sebelum masalah utama dapat ditentukan dengan tepat, data mengenai punca, kesan dan skop situasi mestilah dikumpulkan dan dianalisis terlebih dahulu.",
      },
      {
        id: "f4-1.1.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah fokus utama pada langkah ke-5 iaitu 'Menentukan tindakan'?",
        options: [
          { id: "a", text: "Memilih penyelesaian terbaik dengan mengambil kira kos, masa dan sumber" },
          { id: "b", text: "Mengumpul soal selidik daripada pengguna bagi mencari punca masalah", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c", text: "Menilai sama ada penyelesaian yang telah siap dilaksanakan mencapai sasaran", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Mengenal pasti masalah sampingan sebelum memahami masalah utama", misconception: "mc-f4-1a-ps-steps-order" },
        ],
        answer: "a",
        explanation:
          "Pada langkah menentukan tindakan, pasukan menilai senarai penyelesaian yang dijana dan memilih tindakan paling sesuai untuk dilaksanakan terlebih dahulu.",
      },
      {
        id: "f4-1.1.3-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Selepas melaksanakan langkah penyelesaian, pasukan projek mendapati pada fasa 'Membuat penilaian' bahawa hasil yang diperoleh masih TIDAK memuaskan dan gagal menyelesaikan masalah. Apakah tindakan sewajarnya?",
        options: [
          { id: "a", text: "Mencari tindakan lain atau idea baharu untuk penambahbaikan" },
          { id: "b", text: "Menutup projek serta-merta dan mengabaikan masalah pengguna" },
          { id: "c", text: "Mengubah data asal supaya kelihatan seolah-olah masalah telah selesai" },
          { id: "d", text: "Memadamkan semua rekod penilaian agar tiada kelemahan dikesan" },
        ],
        answer: "a",
        explanation:
          "Jika penilaian mendapati tahap keberkesanan tidak memuaskan, penyelesai masalah perlu mencari tindakan lain atau mengemukakan perbincangan dan idea baharu dalam fasa penambahbaikan.",
      },
      {
        id: "f4-1.1.3-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Jawatankuasa disiplin sekolah sedang menyemak rekod kehadiran bulanan murid Tingkatan 4 untuk melihat kekerapan dan waktu berlakunya gejala ponteng. Aktiviti ini berada pada langkah yang mana?",
        options: [
          { id: "a", text: "Mengumpulkan dan menganalisis data" },
          { id: "b", text: "Melaksanakan penyelesaian", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "c", text: "Membuat penilaian", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Membuat penambahbaikan", misconception: "mc-f4-1a-ps-steps-order" },
        ],
        answer: "a",
        explanation:
          "Menyemak rekod kehadiran bagi memahami punca dan skop gejala ponteng merupakan proses mengumpulkan dan menganalisis data (langkah 1).",
      },
      {
        id: "f4-1.1.3-q10",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah perbezaan antara langkah 'Menjana penyelesaian' (langkah 4) dengan 'Melaksanakan penyelesaian' (langkah 6)?",
        options: [
          { id: "a", text: "Menjana penyelesaian merancang langkah, manakala melaksanakan penyelesaian menjalankannya" },
          { id: "b", text: "Menjana penyelesaian dijalankan selepas penilaian, manakala melaksanakan penyelesaian dijalankan pada awal projek", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c", text: "Kedua-dua langkah melakukan perkara yang sama tanpa memerlukan pemilihan tindakan", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "d", text: "Menjana penyelesaian hanya melibatkan perkakasan, manakala melaksanakan penyelesaian hanya melibatkan kertas soal selidik" },
        ],
        answer: "a",
        explanation:
          "Langkah 4 merangka cadangan rancangan penyelesaian, langkah 5 memilih tindakan terbaik, dan langkah 6 melaksanakannya secara nyata menggunakan alat serta teknik yang ditetapkan.",
      },
      {
        id: "f4-1.1.3-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Langkah yang sesuai dalam proses penyelesaian masalah bergantung kepada apa?",
        options: [
          { id: "a", text: "Jenama komputer yang digunakan oleh murid" },
          { id: "b", text: "Bilangan ahli yang ada dalam kumpulan" },
          { id: "c", text: "Panjang laporan yang perlu dihantar kepada guru" },
          { id: "d", text: "Jenis masalah yang ingin diselesaikan" },
        ],
        answer: "d",
        explanation: "Proses penyelesaian masalah melibatkan langkah yang sesuai mengikut **jenis masalah**. Model generik lapan proses digunakan sebagai panduan.",
      },
      {
        id: "f4-1.1.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Model lapan proses penyelesaian masalah dipanggil model **generik**. Apakah maksud perkataan itu bagi model ini?",
        options: [
          { id: "a", text: "Model khas yang hanya sesuai untuk satu masalah sahaja" },
          { id: "b", text: "Model umum yang boleh menjadi panduan untuk pelbagai masalah" },
          { id: "c", text: "Model yang langkahnya boleh disusun mengikut apa-apa urutan", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Model yang dihasilkan oleh komputer tanpa bantuan manusia" },
        ],
        answer: "b",
        explanation: "Generik bermaksud **umum**. Oleh itu, model ini menjadi panduan untuk masalah yang berlainan, walaupun butiran kerja pada setiap langkah berbeza.",
      },
      {
        id: "f4-1.1.3-q13",
        kind: "order",
        skill: "apply",
        prompt: "Murid sebuah sekolah sering lewat masuk ke kelas selepas rehat kerana barisan di kantin terlalu panjang. Susun tindakan pengawas mengikut proses penyelesaian masalah.",
        steps: [
          { id: "s1", text: "Merekod panjang barisan dan masa menunggu pada setiap hari" },
          { id: "s2", text: "Mengenal pasti bahawa kaunter bayaran yang tunggal ialah masalah paling utama" },
          { id: "s3", text: "Menyenaraikan idea seperti kaunter kedua, kupon dan rehat bergilir" },
          { id: "s4", text: "Memilih penggunaan kupon sebagai idea yang terbaik" },
          { id: "s5", text: "Menjual dan menggunakan kupon makanan di kantin" },
          { id: "s6", text: "Menyemak sama ada masa menunggu sudah berkurang" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation: "Data dikumpulkan dahulu, kemudian masalah utama ditentukan, idea dijana, tindakan terbaik dipilih dan dilaksanakan. Penilaian hanya boleh dibuat selepas penyelesaian dilaksanakan.",
      },
      {
        id: "f4-1.1.3-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Pasukan Aina mempunyai senarai empat idea untuk mengurangkan sampah plastik di kantin. Hari ini mereka membandingkan idea itu dan memilih satu yang terbaik. Proses manakah yang sedang mereka lakukan?",
        options: [
          { id: "a", text: "Menjana idea", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "b", text: "Melaksanakan penyelesaian", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "c", text: "Menentukan masalah", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Menentukan tindakan" },
        ],
        answer: "d",
        explanation: "Menentukan tindakan bermaksud membuat **pilihan yang terbaik** daripada senarai idea yang sudah ada. Idea itu telah dijana lebih awal dan belum dilaksanakan lagi.",
      },
      {
        id: "f4-1.1.3-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sistem kad kehadiran baharu berjaya dan hasilnya memuaskan. Namun murid mencadangkan supaya kad itu turut memaparkan nama kelas, lalu pasukan projek menambah ciri tersebut. Proses manakah yang ditunjukkan oleh kerja menambah ciri itu?",
        options: [
          { id: "a", text: "Membuat penilaian", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "b", text: "Membuat penambahbaikan" },
          { id: "c", text: "Mengumpulkan dan menganalisis data", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Menjana idea dan menghapuskan halangan", misconception: "mc-f4-1a-ps-idea-vs-action" },
        ],
        answer: "b",
        explanation: "Penilaian menyemak sama ada hasil memuaskan. Selepas itu, kekurangan yang masih ada diperbaiki mengikut keperluan dalam proses **membuat penambahbaikan**.",
      },
      {
        id: "f4-1.1.3-q16",
        kind: "order",
        skill: "understand",
        prompt: "Susun persoalan yang ditanya oleh pasukan aplikasi bas sekolah mengikut urutan proses penyelesaian masalah.",
        steps: [
          { id: "s1", text: "Sejauh manakah kelewatan bas memberikan kesan kepada murid?" },
          { id: "s2", text: "Antara kelewatan dan bas sesak, manakah masalah yang utama?" },
          { id: "s3", text: "Apakah idea yang boleh disenaraikan untuk mengatasi kelewatan?" },
          { id: "s4", text: "Antara semua idea dalam senarai, manakah yang patut dipilih?" },
          { id: "s5", text: "Adakah aplikasi yang telah digunakan itu memberikan hasil yang memuaskan?" },
          { id: "s6", text: "Apakah penambahbaikan yang boleh dicadangkan kepada aplikasi itu?" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation: "Persoalan tentang kesan muncul ketika mengumpul data, diikuti masalah utama, idea dan pilihan terbaik. Persoalan tentang hasil dan penambahbaikan hanya sesuai selepas penyelesaian dilaksanakan.",
      },
      {
        id: "f4-1.1.3-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Selain membantu murid menyelesaikan masalah, apakah lagi sumbangan **pengaturcaraan** kepada cara murid berfikir?",
        options: [
          { id: "a", text: "Membantu berfikir secara kreatif dan inovatif" },
          { id: "b", text: "Membolehkan proses penilaian ditinggalkan", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c", text: "Menjadikan semua masalah sama jenis dan sama langkah" },
          { id: "d", text: "Menggantikan pemikiran murid dengan pemikiran komputer" },
        ],
        answer: "a",
        explanation: "Pengaturcaraan membantu murid berfikir secara **kreatif dan inovatif**, menyelesaikan masalah dan melaksanakan semua proses dengan betul. Murid tetap perlu berfikir sendiri.",
      },
    ],
  },

  // =========================================================================
  // 4. f4-1.1 — BOSS: Cabaran Penguasaan 1.1: Strategi Penyelesaian Masalah
  // =========================================================================
  {
    id: "f4-1.1",
    code: "1.1",
    title: "Cabaran Penguasaan 1.1: Strategi Penyelesaian Masalah",
    titleMs: "Cabaran Penguasaan 1.1: Strategi Penyelesaian Masalah",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan pemikiran komputasional, ciri penyelesaian masalah berkesan (kos, masa, sumber), dan 8 langkah proses penyelesaian masalah dalam situasi sebenar.",
    draw: 9,
    items: [
      {
        id: "f4-1.1-b01",
        kind: "match",
        skill: "apply",
        prompt:
          "Puan Sabariah merancang lawatan sambil belajar kelas 4 Mesra. Padankan tugasan perancangan beliau dengan teknik pemikiran komputasional yang digunakan.",
        pairs: [
          {
            id: "p1",
            left: "Membahagikan urusan lawatan kepada pengangkutan, penginapan, makanan dan aktiviti",
            right: "Teknik Leraian",
          },
          {
            id: "p2",
            left: "Meneliti persamaan jadual dan bajet daripada tiga kertas kerja lawatan tahun lepas",
            right: "Pengecaman Corak",
          },
          {
            id: "p3",
            left: "Memfokuskan jumlah peserta dan kos utama sambil mengabaikan warna baju setiap murid",
            right: "Peniskalaan",
          },
          {
            id: "p4",
            left: "Menyusun tatacara langkah demi langkah pendaftaran hingga kepulangan murid",
            right: "Algoritma",
          },
        ],
        explanation:
          "Keempat-empat teknik pemikiran komputasional memudahkan perancangan projek lawatan yang kompleks secara tersusun.",
      },
      {
        id: "f4-1.1-b02",
        kind: "match",
        skill: "recall",
        prompt: "Padankan konsep pengurusan projek berikut dengan keterangan yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Kos langsung",
            right: "Kos yang terlibat secara terus dengan aktiviti projek seperti gaji pekerja projek",
          },
          {
            id: "p2",
            left: "Kos tak langsung",
            right: "Kos yang tidak terlibat secara langsung dengan projek seperti bil telefon dan keselamatan",
          },
          {
            id: "p3",
            left: "Kos siap masa tercepat (crashing cost)",
            right: "Kos usaha maksimum untuk menyiapkan projek dalam tempoh masa terpendek",
          },
          {
            id: "p4",
            left: "Carta PERT",
            right: "Alat pengurusan projek bagi menentukan urutan tugas serta masa minimum dan maksimum aktiviti",
          },
        ],
        explanation:
          "Kawalan kos dan penjadualan masa menggunakan Carta Gantt serta Carta PERT memastikan projek tidak mengalami kelewatan yang meningkatkan perbelanjaan.",
      },
      {
        id: "f4-1.1-b03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Pak Ali menilai tiga pilihan jalan pulang dari bandar ke rumahnya. Kelaskan setiap faktor pertimbangan berikut kepada aspek Kos, Masa, atau Sumber.",
        buckets: [
          { id: "kos", label: "Kos" },
          { id: "masa", label: "Masa" },
          { id: "sumber", label: "Sumber" },
        ],
        cards: [
          { id: "c1", text: "Bayaran kutipan tol RM2.00 di lebuh raya", bucket: "kos" },
          { id: "c2", text: "Perbelanjaan wang untuk pembelian bahan api tambahan", bucket: "kos" },
          { id: "c3", text: "Kelewatan menunggu giliran di lima buah lampu isyarat", bucket: "masa" },
          { id: "c4", text: "Tempoh minit perjalanan untuk tiba sebelum waktu malam", bucket: "masa" },
          { id: "c5", text: "Bekalan petrol sedia ada di dalam tangki kereta dan jarak laluan", bucket: "sumber" },
          { id: "c6", text: "Keadaan fizikal kenderaan yang digunakan oleh Pak Ali", bucket: "sumber" },
        ],
        explanation:
          "Pemilihan jalan terbaik mengambil kira keseimbangan antara kos (bayaran tol/belanja), masa (kelancaran lampu isyarat/tempoh), dan sumber (bahan api/kenderaan/jarak).",
      },
      {
        id: "f4-1.1-b04",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan aktiviti penyelesaian masalah berikut mengikut fasa: Analisis & Penjanaan (Langkah 1–4) atau Tindakan & Semakan (Langkah 5–8).",
        buckets: [
          { id: "awal", label: "Fasa Analisis & Penjanaan (Langkah 1–4)" },
          { id: "akhir", label: "Fasa Tindakan & Semakan (Langkah 5–8)" },
        ],
        cards: [
          { id: "c1", text: "Mengumpulkan dan menganalisis data punca kes demam denggi", bucket: "awal", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c2", text: "Menentukan masalah utama takungan air dan sampah di tempat letak kereta", bucket: "awal", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c3", text: "Menjana idea menghapuskan halangan dan merangka senarai penyelesaian", bucket: "awal", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "c4", text: "Menentukan tindakan gotong-royong serta jadual semburan kabus terbaik", bucket: "akhir", misconception: "mc-f4-1a-ps-idea-vs-action" },
          { id: "c5", text: "Melaksanakan kerja pembersihan menggunakan peralatan majlis perbandaran", bucket: "akhir" },
          { id: "c6", text: "Membuat penilaian penurunan kes denggi dan membuat penambahbaikan berkala", bucket: "akhir" },
        ],
        explanation:
          "Langkah 1 hingga 4 memfokuskan pemahaman data, penentuan masalah dan penjanaan penyelesaian, manakala langkah 5 hingga 8 melibatkan pemilihan tindakan, pelaksanaan, penilaian dan penambahbaikan.",
      },
      {
        id: "f4-1.1-b05",
        kind: "order",
        skill: "apply",
        prompt:
          "Syarikat X perlu membangunkan aplikasi kehadiran murid dalam tempoh 3 bulan. Susun langkah kerja pasukan mengikut model 8 proses penyelesaian masalah.",
        steps: [
          { id: "s1", text: "Mengumpul dan menganalisis rekod kehadiran manual serta aduan guru bertugas" },
          { id: "s2", text: "Menentukan masalah utama iaitu kelewatan pengiraan peratus kehadiran harian" },
          { id: "s3", text: "Menjana idea mengatasi kekangan capaian Internet dan menyenaraikan reka bentuk aplikasi" },
          { id: "s4", text: "Memilih reka bentuk aplikasi imbasan kod QR sebagai tindakan terbaik" },
          { id: "s5", text: "Membangunkan dan melaksanakan sistem imbasan kehadiran di pintu sekolah" },
          { id: "s6", text: "Menilai ketepatan laporan harian serta menambah baik kelajuan imbasan" },
        ],
        misconception: "mc-f4-1a-ps-steps-order",
        explanation:
          "Proses pembangunan aplikasi yang sistematik mematuhi aliran daripada pengumpulan data, penentuan masalah, penjanaan penyelesaian, pemilihan tindakan, pelaksanaan, hinggalah penilaian dan penambahbaikan.",
      },
      {
        id: "f4-1.1-b06",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun aliran bagaimana penyelesaian masalah diterjemahkan sehingga dilaksanakan oleh perkakasan komputer.",
        steps: [
          { id: "s1", text: "Pengatur cara memahami masalah dan merancang strategi penyelesaian" },
          { id: "s2", text: "Cara penyelesaian diterjemahkan kepada perwakilan algoritma (pseudokod atau carta alir)" },
          { id: "s3", text: "Algoritma ditulis dalam bahasa pengaturcaraan mengikut peraturan sintaks yang tepat" },
          { id: "s4", text: "Unit Pemprosesan Utama (CPU) melaksanakan arahan untuk menghasilkan output penyelesaian" },
        ],
        misconception: "mc-f4-1a-ct-confused",
        explanation:
          "Penyelesaian masalah bermula dengan pemahaman manusia, dirangka sebagai algoritma, dikodkan mengikut sintaks spesifik, dan akhirnya diproses oleh CPU.",
      },
      {
        id: "f4-1.1-b07",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA penyataan yang BENAR mengenai pengurusan masa dan kos dalam penyelesaian masalah berkesan.",
        options: [
          { id: "a", text: "Aktiviti pelaksanaan projek yang tertunda atau lewat disiapkan akan meningkatkan kos" },
          { id: "b", text: "Menyiapkan projek dalam masa tersingkat (crashing) lazimnya meningkatkan kos kerana penambahan sumber" },
          { id: "c", text: "Panjang setiap bar dalam Carta Gantt mewakili tarikh mula dan tarikh akhir aktiviti berkenaan" },
          { id: "d", text: "Kekurangan sumber manusia akan mempercepat tempoh siap projek tanpa sebarang kos tambahan", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "e", text: "Gaji pengatur cara projek dikategorikan sebagai kos tak langsung syarikat", misconception: "mc-f4-1a-cost-direct-indirect" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Kelewatan mahupun pemendekan masa ekstrem kedua-duanya meningkatkan kos; Carta Gantt pula memaparkan tempoh mula hingga akhir setiap aktiviti melalui panjang bar.",
      },
      {
        id: "f4-1.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Dalam aktiviti menggosok gigi menggunakan pemikiran komputasional, pilih SEMUA ciri yang merupakan CIRI UMUM (corak penting model) dan bukannya ciri spesifik.",
        options: [
          { id: "a", text: "Menggunakan berus gigi dan ubat gigi untuk membersihkan permukaan gigi" },
          { id: "b", text: "Membilas mulut dengan air bersih selepas memberus" },
          { id: "c", text: "Pemegang berus gigi mestilah berwarna biru muda", misconception: "mc-f4-1a-abstraction-keeps-detail" },
          { id: "d", text: "Ubat gigi mestilah berperisa strawberi sahaja", misconception: "mc-f4-1a-abstraction-keeps-detail" },
          { id: "e", text: "Cawan kumur mestilah bercorak kartun", misconception: "mc-f4-1a-abstraction-keeps-detail" },
        ],
        answer: ["a", "b"],
        explanation:
          "Melalui pengecaman corak dan peniskalaan, penggunaan berus/ubat gigi serta membilas mulut ialah ciri umum model menggosok gigi, manakala warna berus, perisa dan corak cawan ialah ciri spesifik yang diabaikan.",
      },
      {
        id: "f4-1.1-b09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sepuluh orang ahli Persatuan Pencinta Alam Sekitar ingin bergerak sejauh 850 meter dari Resort Pantai Damai ke Kampung Budaya Sarawak. Berjalan kaki mengambil masa 11 minit tanpa tambang, manakala menaiki tiga buah teksi mengambil masa 3 minit dengan bayaran tambang. Jika cuaca baik dan tiada kecemasan masa, pilihan manakah paling efektif beserta justifikasinya?",
        options: [
          { id: "a", text: "Berjalan kaki kerana jarak 850 m dekat, tiada tambang dan 11 minit masih munasabah" },
          { id: "b", text: "Menyewa bas persiaran mewah kerana kos siap masa tercepat sentiasa paling murah", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c", text: "Membatalkan lawatan kerana sebarang pergerakan melebihi 500 m gagal memenuhi kriteria algoritma" },
          { id: "d", text: "Menaiki teksi secara berulang-alik sebanyak sepuluh kali supaya tempoh masa meningkat" },
        ],
        answer: "a",
        explanation:
          "Keputusan berkesan menyeimbangkan kos, masa dan sumber: bagi jarak pendek 850 m tanpa kekangan masa kritikal, berjalan kaki mengoptimumkan penjimatan kos dengan tempoh 11 minit yang berpatutan.",
      },
      {
        id: "f4-1.1-b10",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah langkah yang dilakukan sejurus SELEPAS langkah 'Menjana idea – menghapuskan halangan' dalam model 8 proses penyelesaian masalah?",
        options: [
          { id: "a", text: "Menjana penyelesaian" },
          { id: "b", text: "Menentukan masalah", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "c", text: "Melaksanakan penyelesaian", misconception: "mc-f4-1a-ps-steps-order" },
          { id: "d", text: "Membuat penilaian", misconception: "mc-f4-1a-ps-steps-order" },
        ],
        answer: "a",
        explanation:
          "Urutan langkah ke-3 dan ke-4 ialah: (3) Menjana idea – menghapuskan halangan, diikuti oleh (4) Menjana penyelesaian.",
      },
      {
        id: "f4-1.1-b11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Syarikat X sedang membina aplikasi kehadiran murid (tempoh 3 bulan) dan pada masa sama menerima projek baharu aplikasi tiket bas (juga tempoh 3 bulan). Antara berikut, pendekatan manakah paling tepat mengikut pengurusan kos, masa dan sumber?",
        options: [
          { id: "a", text: "Memetakan aktiviti bertindih dalam Carta Gantt dan mengagihkan tenaga mahir secara seimbang" },
          { id: "b", text: "Membiarkan pengatur cara bekerja tanpa sebarang jadual sehingga salah satu projek terbengkalai" },
          { id: "c", text: "Menggunakan Carta Gantt semata-mata untuk mengira gaji bersih tahunan pekerja", misconception: "mc-f4-1a-gantt-vs-pert" },
          { id: "d", text: "Mengabaikan semakan sumber sedia ada kerana dua projek serentak tidak memerlukan kos tambahan", misconception: "mc-f4-1a-crashing-cost-inverse" },
        ],
        answer: "a",
        explanation:
          "Apabila mengendalikan berbilang projek serentak, pengurus projek perlu menyenaraikan keperluan kedua-dua projek, menyusun tempoh aktiviti dalam Carta Gantt, dan menjadualkan sumber tenaga mahir serta kos dengan teliti.",
      },
      {
        id: "f4-1.1-b12",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Masalah", right: "Keraguan, cabaran, peluang atau situasi yang tidak diingini" },
          { id: "p2", left: "Penyelesaian masalah", right: "Proses mengkaji butiran untuk mendapatkan satu penyelesaian" },
          { id: "p3", left: "Pemikiran komputasional", right: "Membolehkan kita memahami masalah kompleks dan membina penyelesaian munasabah" },
          { id: "p4", left: "Algoritma", right: "Satu set langkah arahan untuk menyelesaikan masalah" },
        ],
        explanation: "Masalah ialah perkara yang dihadapi, penyelesaian masalah ialah prosesnya, pemikiran komputasional ialah cara berfikir yang membantu, dan algoritma ialah pelan langkahnya.",
      },
      {
        id: "f4-1.1-b13",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA maklumat yang dapat dilihat sepintas lalu pada sebuah carta Gantt.",
        options: [
          { id: "a", text: "Tempoh masa setiap aktiviti" },
          { id: "b", text: "Gaji setiap pekerja projek" },
          { id: "c", text: "Aktiviti yang bertindih" },
          { id: "d", text: "Bilangan komputer yang diperlukan" },
          { id: "e", text: "Tarikh projek dijangka tamat" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Carta Gantt memaparkan aktiviti mengikut masa: senarai aktiviti, bila bermula dan berakhir, tempoh, aktiviti bertindih serta tarikh projek dijangka tamat. Maklumat gaji dan alat tidak ditunjukkan.",
      },
      {
        id: "f4-1.1-b14",
        kind: "input",
        skill: "apply",
        prompt: "Rania mahu membina permainan komputer yang besar. Dia memecahkannya kepada watak, peta, markah dan bunyi supaya setiap bahagian mudah diuruskan. Taip nama teknik pemikiran komputasional yang digunakan.",
        accept: ["leraian", "teknik leraian", "decomposition", "teknik leraian (decomposition)", "leraian (decomposition)"],
        inputMode: "text",
        placeholder: "Nama teknik",
        explanation: "Memecahkan masalah kepada bahagian yang lebih kecil dan terkawal ialah teknik **leraian** (Decomposition).",
      },
      {
        id: "f4-1.1-b15",
        kind: "order",
        skill: "analyse",
        prompt: "Murid mahu membina algoritma menjaga pokok di taman sekolah. Susun kerja mereka mengikut urutan empat teknik pemikiran komputasional, daripada masalah yang besar hingga langkah arahan.",
        steps: [
          { id: "s1", text: "Memecahkan kerja penjagaan kepada menyiram, membaja dan merumput" },
          { id: "s2", text: "Mencari persamaan pada bahagian kecil itu, iaitu setiap pokok perlu air dan baja" },
          { id: "s3", text: "Mengabaikan warna pasu dan membentuk satu model penjagaan pokok" },
          { id: "s4", text: "Menulis langkah penjagaan berdasarkan model itu dari mula hingga tamat" },
        ],
        misconception: "mc-f4-1a-ct-confused",
        explanation: "Leraian menghasilkan bahagian kecil, corak dicari pada bahagian itu, peniskalaan membentuk model, dan barulah algoritma dibina berdasarkan model.",
      },
      {
        id: "f4-1.1-b16",
        kind: "sort",
        skill: "apply",
        prompt: "Sekolah akan menganjurkan Pertandingan Robotik. Asingkan sumber berikut mengikut jenisnya.",
        buckets: [
          { id: "wang", label: "Sumber kewangan" },
          { id: "manusia", label: "Sumber manusia" },
          { id: "tek", label: "Sumber teknologi" },
        ],
        cards: [
          { id: "c1", text: "Sumbangan RM5 000 daripada PIBG", bucket: "wang" },
          { id: "c2", text: "Kutipan yuran penyertaan peserta", bucket: "wang" },
          { id: "c3", text: "Tiga orang hakim jemputan", bucket: "manusia" },
          { id: "c4", text: "Murid yang bertugas di meja pendaftaran", bucket: "manusia" },
          { id: "c5", text: "Sepuluh buah komputer makmal", bucket: "tek" },
          { id: "c6", text: "Perisian mengawal pergerakan robot", bucket: "tek" },
        ],
        explanation: "Wang ialah sumber kewangan, orang yang bertugas ialah sumber manusia, manakala komputer dan perisian ialah sumber teknologi.",
      },
      {
        id: "f4-1.1-b17",
        kind: "multi",
        skill: "analyse",
        prompt: "Tiga projek dirancang siap dalam 4 bulan dengan kos RM8 000. Jadual menunjukkan keadaan sebenar. Pilih SEMUA penyataan yang betul.",
        code: "Projek   Siap dalam   Kos sebenar\nP        4 bulan      RM8 000\nQ        2 bulan      RM13 000\nR        6 bulan      RM11 000",
        options: [
          { id: "a", text: "Projek P mengikut tempoh yang normal" },
          { id: "b", text: "Projek Q lebih murah kerana tempohnya singkat", misconception: "mc-f4-1a-crashing-cost-inverse" },
          { id: "c", text: "Projek Q melibatkan kos siap masa tercepat" },
          { id: "d", text: "Kelewatan projek R meningkatkan kosnya" },
          { id: "e", text: "Projek R mengikut masa dan kos yang diperuntukkan" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Projek P mengikut masa dan kos yang diperuntukkan. Projek Q dipendekkan, jadi kosnya naik. Projek R tertunda, dan kelewatan juga menaikkan kos.",
      },
      {
        id: "f4-1.1-b18",
        kind: "mcq",
        skill: "understand",
        prompt: "Kamal terus menulis algoritma walaupun dia belum tahu cara menyelesaikan masalah pelanggannya. Apakah yang sepatutnya dilakukan oleh Kamal dahulu?",
        options: [
          { id: "a", text: "Menyemak ralat sintaks dalam algoritma", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "b", text: "Membeli komputer yang mempunyai CPU lebih laju" },
          { id: "c", text: "Memahami cara penyelesaian masalah itu" },
          { id: "d", text: "Meminta CPU menterjemahkan masalah kepada kod" },
        ],
        answer: "c",
        explanation: "Pengatur cara perlu **memahami cara penyelesaian** dahulu, kemudian barulah menterjemahkannya kepada algoritma. CPU hanya melaksanakan arahan yang diterima.",
      },
    ],
  },

  // =========================================================================
  // 5. f4-1.2.1 — Penggunaan Algoritma untuk Menyelesaikan Masalah
  // =========================================================================
  {
    id: "f4-1.2.1",
    code: "1.2.1",
    title: "Penggunaan Algoritma untuk Menyelesaikan Masalah",
    titleMs: "Penggunaan Algoritma untuk Menyelesaikan Masalah",
    game: "group-sort",
    objective:
      "Mengenal pasti ciri-ciri wajib algoritma, membina analisis Input-Proses-Output (IPO), serta mengelaskan simbol dan kata kunci perwakilan pseudokod dan carta alir.",
    draw: 8,
    items: [
      {
        id: "f4-1.2.1-q01",
        kind: "sort",
        skill: "apply",
        prompt:
          "Sebuah perisian meminta tahun kelahiran pengguna untuk menghitung dan memaparkan umur. Asingkan elemen berikut mengikut analisis Input-Proses-Output (IPO).",
        buckets: [
          { id: "input", label: "Input" },
          { id: "proses", label: "Proses" },
          { id: "output", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Tahun kelahiran yang dimasukkan oleh pengguna", bucket: "input", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c2", text: "Mendapatkan tahun semasa daripada sistem komputer", bucket: "proses", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c3", text: "Menghitung umur = tahun_semasa - tahun_kelahiran", bucket: "proses", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c4", text: "Menolak nilai tahun lahir daripada tahun semasa", bucket: "proses" },
          { id: "c5", text: "Nilai umur pengguna yang dipaparkan pada skrin", bucket: "output", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation:
          "Pengguna hanya memasukkan tahun_kelahiran, jadi itulah Input. Mendapatkan tahun_semasa daripada sistem komputer dan menolak kedua-dua tahun ialah langkah Proses. Nilai umur yang terpapar di skrin ialah Output.",
      },
      {
        id: "f4-1.2.1-q02",
        kind: "sort",
        skill: "recall",
        prompt: "Kelaskan perkataan arahan algoritma berikut kepada kumpulan nod Input atau nod Output.",
        buckets: [
          { id: "in", label: "Perkataan Nod Input" },
          { id: "out", label: "Perkataan Nod Output" },
        ],
        cards: [
          { id: "c1", text: "BACA", bucket: "in", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c2", text: "INPUT", bucket: "in" },
          { id: "c3", text: "DAPATKAN", bucket: "in", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c4", text: "PAPAR", bucket: "out" },
          { id: "c5", text: "CETAK", bucket: "out", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c6", text: "LAPORKAN", bucket: "out", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation:
          "Perkataan lazim bagi nod input ialah baca, input atau dapatkan; manakala bagi nod output ialah papar, cetak, tulis, output atau laporkan.",
      },
      {
        id: "f4-1.2.1-q03",
        kind: "sort",
        skill: "recall",
        prompt: "Padankan fungsi atau bentuk geometri berikut ke dalam kategori simbol piawai Carta Alir yang betul.",
        buckets: [
          { id: "terminal", label: "Terminal Mula / Tamat (Kapsul)" },
          { id: "io", label: "Input / Output (Segi Empat Selari)" },
          { id: "proses", label: "Proses (Segi Empat Tepat)" },
          { id: "syarat", label: "Syarat (Rombus)" },
        ],
        cards: [
          { id: "c1", text: "Menandakan permulaan dan penamat algoritma dalam carta alir", bucket: "terminal", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c2", text: "Membaca data pengguna atau memaparkan hasil ke skrin", bucket: "io", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c3", text: "Melaksanakan ungkapan matematik atau umpukan nilai", bucket: "proses", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c4", text: "Menguji syarat dengan 1 anak panah masuk dan 2 anak panah keluar", bucket: "syarat", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c5", text: "Mewakili penyataan jumlah = nombor1 + nombor2", bucket: "proses", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c6", text: "Mewakili penyataan INPUT jejari", bucket: "io", misconception: "mc-f4-1a-flowchart-symbols" },
        ],
        explanation:
          "Simbol piawai carta alir menggunakan kapsul untuk Terminal Mula/Tamat, segi empat selari untuk Input/Output, segi empat tepat untuk Proses, dan rombus untuk Syarat.",
      },
      {
        id: "f4-1.2.1-q04",
        kind: "sort",
        skill: "understand",
        prompt: "Bandingkan ciri-ciri perwakilan algoritma berikut dan asingkan kepada Pseudokod atau Carta Alir.",
        buckets: [
          { id: "pseudo", label: "Pseudokod" },
          { id: "carta", label: "Carta Alir" },
        ],
        cards: [
          { id: "c1", text: "Ditulis dalam bahasa pertuturan harian manusia mengikut nombor turutan baris", bucket: "pseudo" },
          { id: "c2", text: "Menggunakan kata kunci berpasangan seperti MULA dan TAMAT pada senarai baris", bucket: "pseudo" },
          { id: "c3", text: "Menggunakan simbol grafik piawai bagi mewakili nod arahan", bucket: "carta", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c4", text: "Menghubungkan nod menggunakan garis penghubung beranak panah aliran aktiviti", bucket: "carta" },
          { id: "c5", text: "Menggunakan simbol bulatan kecil sebagai penghubung bahagian yang terpisah", bucket: "carta", misconception: "mc-f4-1a-flowchart-symbols" },
        ],
        explanation:
          "Pseudokod memerihalkan langkah algoritma menggunakan teks bahasa harian bernombor siri, manakala carta alir mewakilinya secara grafik menggunakan nod dan anak panah aliran.",
      },
      {
        id: "f4-1.2.1-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Sebuah aplikasi mengira pendapatan bersih pekerja berdasarkan jumlah jam kerja, upah sejam dan potongan PERKESO. Kelaskan butiran berikut mengikut Carta IPO.",
        buckets: [
          { id: "in", label: "Input" },
          { id: "proc", label: "Proses" },
          { id: "out", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Jumlah jam bekerja dan kadar upah sejam", bucket: "in", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c2", text: "Nilai potongan caruman PERKESO", bucket: "in", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c3", text: "pendapatan_kasar = jumlah_jam * upah_sejam", bucket: "proc", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c4", text: "pendapatan_bersih = pendapatan_kasar - potongan_PERKESO", bucket: "proc", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c5", text: "Paparan jumlah pendapatan kasar dan pendapatan bersih pada skrin", bucket: "out", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation:
          "Data mentah (jam kerja, upah sejam, potongan PERKESO) ialah Input; pengiraan formula ialah Proses; paparan gaji kasar dan gaji bersih ialah Output.",
      },
      {
        id: "f4-1.2.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah tiga ciri wajib yang mesti dipenuhi oleh sesuatu algoritma yang baik?",
        options: [
          { id: "a", text: "Butiran jelas, boleh dilaksanakan, dan mempunyai batasan" },
          { id: "b", text: "Ditulis dalam kod Java, tiada batasan masa, dan menggunakan grafik warna", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Ringkas tanpa butiran, berulang tanpa henti, dan bergantung pada jenama komputer" },
          { id: "d", text: "Mengandungi sekurang-kurangnya sepuluh pemboleh ubah sejagat" },
        ],
        answer: "a",
        explanation:
          "Rajah ciri-ciri wajib algoritma menetapkan bahawa setiap algoritma mestilah mempunyai butiran jelas, boleh dilaksanakan, dan mempunyai batasan (permulaan serta pengakhiran yang menghasilkan output).",
      },
      {
        id: "f4-1.2.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam algoritma membeli air tin daripada mesin layan diri, arahan 'Masukkan wang secukupnya' diperincikan lagi kepada langkah memasukkan syiling ke slot dan menyemak baki sehingga sifar. Apakah nama proses ini?",
        options: [
          { id: "a", text: "Penghalusan algoritma" },
          { id: "b", text: "Pengkompilan kod sumber kepada kod mesin", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Penghapusan batasan algoritma" },
          { id: "d", text: "Pengisytiharan pemalar sejagat" },
        ],
        answer: "a",
        explanation:
          "Apabila sesuatu arahan umum dalam algoritma masih kabur, pengatur cara melakukan penghalusan dengan menambahkan arahan-arahan terperinci supaya jelas dan boleh dilaksanakan.",
      },
      {
        id: "f4-1.2.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah peraturan penting yang mesti dipatuhi semasa melukis anak panah aliran aktiviti dalam carta alir?",
        options: [
          { id: "a", text: "Hujung anak panah mesti bersentuhan dengan simbol nod yang dihubungkannya" },
          { id: "b", text: "Garis anak panah mesti dilukis putus-putus dan tidak boleh menyentuh mana-mana nod" },
          { id: "c", text: "Nod rombus syarat mesti mempunyai dua anak panah masuk dan satu anak panah keluar", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "d", text: "Semua anak panah wajib menghala dari bawah ke atas sahaja" },
        ],
        answer: "a",
        explanation:
          "Ketika melukis carta alir, pastikan anak panah bersentuhan dengan nod simbolnya; jika terputus atau tergantung, carta alir tersebut dikira tidak lengkap.",
      },
      {
        id: "f4-1.2.1-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Adam mengambil gambar keluarganya menggunakan telefon pintar dan menghantar gambar tersebut kepada datuk dan neneknya di kampung. Apakah OUTPUT bagi situasi sistem telefon pintar tersebut?",
        options: [
          { id: "a", text: "Gambar keluarga yang diterima dan dipaparkan pada peranti datuk dan nenek" },
          { id: "b", text: "Gambar asal yang baru dirakam oleh kamera Adam sebagai input", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c", text: "Proses penghantaran data melalui perkakasan dan perisian rangkaian", misconception: "mc-f4-1a-ipo-confused" },
          { id: "d", text: "Kapasiti bateri telefon pintar Adam" },
        ],
        answer: "a",
        explanation:
          "Input ialah gambar keluarga yang diambil oleh Adam, Proses ialah penghantaran menggunakan perkakasan dan perisian, manakala Output ialah gambar yang diterima oleh datuk dan nenek.",
      },
      {
        id: "f4-1.2.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah perkaitan sebenar antara algoritma dengan atur cara komputer?",
        options: [
          { id: "a", text: "Atur cara komputer ialah algoritma yang ditulis dalam bahasa pengaturcaraan" },
          { id: "b", text: "Pseudokod ialah bahasa pengaturcaraan komputer yang terus difahami oleh CPU tanpa terjemahan", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Algoritma hanya boleh ditulis selepas atur cara siap dikompil", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "d", text: "Carta alir hanya digunakan untuk perkakasan dan tidak berkaitan dengan perisian" },
        ],
        answer: "a",
        explanation:
          "Algoritma ialah pelan logik penyelesaian masalah (seperti pseudokod atau carta alir), manakala atur cara komputer ialah terjemahan algoritma tersebut dalam bahasa pengaturcaraan.",
      },
      {
        id: "f4-1.2.1-q11",
        kind: "sort",
        skill: "apply",
        prompt: "Hana mereka algoritma untuk mesin menjual tiket bas. Asingkan kerja Hana mengikut langkah menghasilkan algoritma.",
        buckets: [
          { id: "analisis", label: "Analisis masalah" },
          { id: "umum", label: "Tulis arahan umum" },
          { id: "halus", label: "Halusi arahan" },
        ],
        cards: [
          { id: "c1", text: "Mengenal pasti input: destinasi dan wang", bucket: "analisis" },
          { id: "c2", text: "Mengenal pasti output: tiket bercetak", bucket: "analisis" },
          { id: "c3", text: "Menulis arahan `Terima bayaran`", bucket: "umum" },
          { id: "c4", text: "Menulis arahan `Cetak tiket`", bucket: "umum" },
          { id: "c5", text: "Memecahkan `Terima bayaran` kepada langkah memasukkan wang dan menyemak baki", bucket: "halus" },
          { id: "c6", text: "Menambah butiran pada arahan yang masih kurang jelas", bucket: "halus" },
        ],
        explanation: "Masalah dianalisis dahulu untuk mengenal pasti input, proses dan output. Kemudian arahan umum ditulis, dan arahan yang kurang jelas dihalusi dengan arahan terperinci.",
      },
      {
        id: "f4-1.2.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Algoritma di bawah direka untuk memberitahu pengguna luas sebuah kertas. Mengapakah algoritma ini belum memenuhi ciri **batasan**?",
        code: "1. Mula\n2. INPUT panjang\n3. INPUT lebar\n4. luas = panjang * lebar\n5. Tamat",
        options: [
          { id: "a", text: "Input yang dibaca terlalu banyak untuk satu algoritma" },
          { id: "b", text: "Output yang dikehendaki belum dihasilkan" },
          { id: "c", text: "Arahan yang ditulis tidak menggunakan bahasa Java", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "d", text: "Baris pertama sepatutnya mengandungi formula luas" },
        ],
        answer: "b",
        explanation: "Arahan terakhir algoritma mestilah menghasilkan **output yang dikehendaki**, dan inilah batasan algoritma. Di sini `luas` dihitung tetapi tidak dipaparkan, jadi baris seperti `PAPAR luas` perlu ditambah.",
      },
      {
        id: "f4-1.2.1-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Penyataan manakah memberikan takrif **komputer** yang lengkap?",
        options: [
          { id: "a", text: "Alat elektronik yang menyimpan data sahaja, manakala semua pemprosesan input dilakukan oleh penggunanya sendiri" },
          { id: "b", text: "Alat elektronik yang memaparkan maklumat tetapi tidak berupaya menyimpan data, maklumat atau atur cara" },
          { id: "c", text: "Alat elektronik yang menerima dan memproses data input menjadi maklumat serta menyimpan data dan maklumat" },
          { id: "d", text: "Satu set arahan yang ditulis langkah demi langkah dalam bahasa pertuturan untuk menyelesaikan masalah" },
        ],
        answer: "c",
        explanation: "Komputer **menerima** dan **memproses** data input, menghasilkan maklumat sebagai output, serta **menyimpan** data dan maklumat. Satu set arahan pula ialah algoritma.",
      },
      {
        id: "f4-1.2.1-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Farid mahu membina aplikasi mengira kos tambang. Urutan kerja manakah yang betul?",
        options: [
          { id: "a", text: "Analisis IPO → tulis algoritma → tulis kod" },
          { id: "b", text: "Tulis algoritma → analisis IPO → tulis kod" },
          { id: "c", text: "Tulis kod → tulis algoritma → analisis IPO" },
          { id: "d", text: "Analisis IPO → tulis kod → tulis algoritma" },
        ],
        answer: "a",
        explanation: "Analisis IPO dibuat **sebelum** algoritma ditulis supaya data input, proses dan output jelas. Selepas itu, algoritma menjadi panduan untuk menulis kod.",
      },
      {
        id: "f4-1.2.1-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Suresh menaip pseudokod ke dalam komputer dan terkejut kerana komputer tidak dapat menjalankannya. Apakah sebabnya?",
        options: [
          { id: "a", text: "Pseudokod mesti ditulis tanpa nombor baris" },
          { id: "b", text: "Pseudokod hanya boleh dijalankan jika dilukis sebagai carta alir" },
          { id: "c", text: "Pseudokod yang ditaipnya mengandungi ralat sintaks Java", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "d", text: "Pseudokod bukan bahasa pengaturcaraan" },
        ],
        answer: "d",
        explanation: "Pseudokod ditulis dalam **bahasa pertuturan harian** untuk menerangkan penyelesaian kepada manusia. Komputer memerlukan kod dalam bahasa pengaturcaraan seperti Java.",
      },
      {
        id: "f4-1.2.1-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Lina mula melukis carta alir untuk atur cara yang membaca `harga` lalu mengira `cukai`. Susunan lukisan manakah yang betul?",
        options: [
          { id: "a", text: "Nod Mula → garis penghubung → nod proses → garis penghubung → nod input" },
          { id: "b", text: "Nod input → garis penghubung → nod Mula → garis penghubung → nod proses" },
          { id: "c", text: "Nod Mula → garis penghubung → nod input → garis penghubung → nod proses" },
          { id: "d", text: "Nod Mula → nod input → nod proses → nod Tamat → garis penghubung" },
        ],
        answer: "c",
        explanation: "Lukisan bermula dengan nod terminal Mula. Garis penghubung dilukis selepas setiap nod, dan nod input dilukis sebelum nod proses kerana data perlu dibaca dahulu.",
      },
      {
        id: "f4-1.2.1-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Benda manakah di rumah yang merupakan contoh **algoritma** dalam kehidupan harian?",
        options: [
          { id: "a", text: "Gambar almari dalam katalog" },
          { id: "b", text: "Manual memasang almari" },
          { id: "c", text: "Resit pembelian almari" },
          { id: "d", text: "Senarai harga pelbagai almari" },
        ],
        answer: "b",
        explanation: "Algoritma ialah satu set arahan yang diikuti langkah demi langkah sehingga tugasan selesai. Manual memasang perabot dan resepi memasak memberikan arahan seperti itu.",
      },
      {
        id: "f4-1.2.1-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Yusuf cuba menulis algoritma, tetapi satu proses dalam penyelesaiannya langsung tidak dapat dihuraikan dengan arahan asas komputer. Apakah kesimpulan yang wajar?",
        options: [
          { id: "a", text: "Proses itu mungkin tidak sesuai dilaksanakan oleh komputer" },
          { id: "b", text: "Proses itu akan dihuraikan sendiri oleh komputer apabila atur cara dijalankan" },
          { id: "c", text: "Proses itu perlu dilukis sebagai bulatan kecil dalam carta alir" },
          { id: "d", text: "Proses itu perlu diletakkan selepas nod terminal Tamat" },
        ],
        answer: "a",
        explanation: "Algoritma dibina daripada arahan asas. Jika sesuatu proses tidak dapat dihuraikan dengan arahan asas komputer, proses itu berkemungkinan tidak sesuai untuk komputer.",
      },
      {
        id: "f4-1.2.1-q19",
        kind: "sort",
        skill: "apply",
        prompt: "Aplikasi tambah nilai prabayar menerima nombor telefon dan jumlah tambah nilai, kemudian memaparkan baki baharu. Asingkan butiran mengikut analisis IPO.",
        buckets: [
          { id: "input", label: "Input" },
          { id: "proses", label: "Proses" },
          { id: "output", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Nombor telefon yang ditaip oleh pengguna", bucket: "input", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c2", text: "Jumlah tambah nilai yang dipilih oleh pengguna", bucket: "input", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c3", text: "baki_baharu = baki_lama + tambah_nilai", bucket: "proses", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c4", text: "Paparan baki baharu pada skrin", bucket: "output", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c5", text: "Mesej \"Tambah nilai berjaya\" pada skrin", bucket: "output", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation: "Input ialah data yang dibaca daripada pengguna, proses mengubah data itu dengan formula, dan output ialah perkara yang dipaparkan pada skrin.",
      },
    ],
  },

  // =========================================================================
  // 6. f4-1.2.2 — Algoritma Struktur Kawalan Urutan, Pilihan dan Pengulangan
  // =========================================================================
  {
    id: "f4-1.2.2",
    code: "1.2.2",
    title: "Algoritma Struktur Kawalan Urutan, Pilihan dan Pengulangan",
    titleMs: "Algoritma Struktur Kawalan Urutan, Pilihan dan Pengulangan",
    game: "parsons",
    objective:
      "Membina dan menyusun pseudokod serta menganalisis carta alir bagi struktur kawalan urutan, pilihan (JIKA...JIKA_TIDAK) dan pengulangan (SELAGI).",
    draw: 8,
    items: [
      {
        id: "f4-1.2.2-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris pseudokod struktur kawalan urutan berikut untuk menerima jejari bulatan, mengira ukur lilit serta luas, dan memaparkan hasilnya.",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "PI = 3.142" },
          { id: "s3", text: "INPUT jejari" },
          { id: "s4", text: "ukur_lilit = 2 * PI * jejari" },
          { id: "s5", text: "luas = PI * jejari * jejari" },
          { id: "s6", text: "OUTPUT ukur_lilit, luas" },
          { id: "s7", text: "TAMAT" },
        ],
        altOrders: [
          ["s1", "s3", "s2", "s4", "s5", "s6", "s7"],
          ["s1", "s2", "s3", "s5", "s4", "s6", "s7"],
          ["s1", "s3", "s2", "s5", "s4", "s6", "s7"],
        ],
        misconception: "mc-f4-1a-ipo-confused",
        explanation:
          "Dalam struktur kawalan urutan, nilai pemalar PI dan input jejari mestilah diperoleh sebelum formula ukur_lilit dan luas dihitung, kemudian barulah hasilnya dipaparkan. Tertib antara `PI = 3.142` dengan `INPUT jejari`, dan antara dua baris formula, boleh ditukar kerana kedua-duanya tidak bergantung antara satu sama lain.",
      },
      {
        id: "f4-1.2.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod struktur kawalan pilihan untuk menyemak kelayakan memohon lesen memandu (umur minimum 17 tahun).",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "PAPAR \"Masukkan umur pemohon:\"" },
          { id: "s3", text: "INPUT umur" },
          { id: "s4", text: "JIKA umur >= 17 MULA_JIKA" },
          { id: "s5", text: "  OUTPUT \"Anda boleh pohon lesen.\"" },
          { id: "s6", text: "TAMAT_JIKA" },
          { id: "s7", text: "JIKA_TIDAK MULA_JIKA_TIDAK" },
          { id: "s8", text: "  OUTPUT \"Anda belum cukup umur.\"" },
          { id: "s9", text: "TAMAT_JIKA_TIDAK DAN TAMAT" },
        ],
        misconception: "mc-f4-1a-selection-vs-loop",
        explanation:
          "Blok pilihan KSSM menguji syarat selepas JIKA (diapit MULA_JIKA dan TAMAT_JIKA) diikuti cabang palsu JIKA_TIDAK (diapit MULA_JIKA_TIDAK dan TAMAT_JIKA_TIDAK).",
      },
      {
        id: "f4-1.2.2-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod struktur kawalan pilihan menggunakan operator modulo (%) untuk menentukan sama ada nombor bola ping pong ialah genap ('E') atau ganjil ('A').",
        steps: [
          { id: "s1", text: "MULA DAN INPUT NOMBOR_BOLA" },
          { id: "s2", text: "JIKA NOMBOR_BOLA % 2 == 0 MULA_JIKA" },
          { id: "s3", text: "  OUTPUT \"E\"" },
          { id: "s4", text: "TAMAT_JIKA" },
          { id: "s5", text: "JIKA_TIDAK MULA_JIKA_TIDAK" },
          { id: "s6", text: "  OUTPUT \"A\"" },
          { id: "s7", text: "TAMAT_JIKA_TIDAK" },
          { id: "s8", text: "TAMAT" },
        ],
        misconception: "mc-f4-1a-relational-operator",
        explanation:
          "Ujian NOMBOR_BOLA % 2 == 0 menyemak sama ada baki pembahagian dengan 2 ialah sifar (genap -> 'E'); jika baki bukan sifar, cabang JIKA_TIDAK memaparkan 'A'.",
      },
      {
        id: "f4-1.2.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod struktur kawalan pengulangan untuk mencetak ayat 'Saya gembira hadir ke sekolah hari ini.' sebanyak 5 kali.",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "pembilang = 0" },
          { id: "s3", text: "SELAGI pembilang < 5 MULA_SELAGI" },
          { id: "s4", text: "  OUTPUT \"Saya gembira hadir ke sekolah hari ini.\"" },
          { id: "s5", text: "  pembilang = pembilang + 1" },
          { id: "s6", text: "TAMAT_SELAGI" },
          { id: "s7", text: "TAMAT" },
        ],
        altOrders: [["s1", "s2", "s3", "s5", "s4", "s6", "s7"]],
        misconception: "mc-f4-1a-selection-vs-loop",
        explanation:
          "Pemboleh ubah pembilang dimulakan dengan 0 sebelum SELAGI, kemudian di dalam blok MULA_SELAGI...TAMAT_SELAGI mesej dipaparkan dan pembilang ditambah 1 setiap pusingan. Dua baris dalam gelung boleh ditukar tempat kerana mesej tidak menggunakan nilai pembilang; ayat tetap dipaparkan 5 kali.",
      },
      {
        id: "f4-1.2.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod pengulangan berasaskan syarat berhenti (sentinel) yang terus memaparkan nombor bola selagi nombor yang diambil bukan negatif.",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "INPUT NOMBOR_BOLA" },
          { id: "s3", text: "SELAGI NOMBOR_BOLA > -1 MULA_SELAGI" },
          { id: "s4", text: "  OUTPUT NOMBOR_BOLA" },
          { id: "s5", text: "  AMBIL BOLA SETERUSNYA DAN INPUT NOMBOR_BOLA" },
          { id: "s6", text: "TAMAT_SELAGI" },
          { id: "s7", text: "TAMAT" },
        ],
        misconception: "mc-f4-1a-selection-vs-loop",
        explanation:
          "Nilai awal NOMBOR_BOLA dibaca sebelum gelung SELAGI diuji; di dalam gelung, nombor dipaparkan dan bola baharu dibaca supaya gelung berhenti sebaik sahaja nombor negatif (-1 atau -2) ditemui.",
      },
      {
        id: "f4-1.2.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan reka bentuk carta alir yang paling ketara antara struktur kawalan pengulangan dengan struktur kawalan pilihan?",
        options: [
          { id: "a", text: "Dalam struktur pengulangan, anak panah keputusan 'Benar' berpatah balik ke nod syarat selepas blok penyataan untuk diuji semula" },
          { id: "b", text: "Struktur pengulangan menggunakan simbol segi empat tepat untuk menguji syarat manakala pilihan menggunakan rombus", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "c", text: "Dalam struktur pilihan, kedua-dua cabang 'Benar' dan 'Palsu' dilaksanakan serentak setiap kali", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "d", text: "Struktur pengulangan tidak mempunyai anak panah keputusan 'Palsu'" },
        ],
        answer: "a",
        explanation:
          "Dalam carta alir pengulangan, laluan 'Benar' melaksanakan blok penyataan lalu berpatah balik ke atas nod syarat; apabila syarat menjadi 'Palsu', aliran keluar meninggalkan gelung.",
      },
      {
        id: "f4-1.2.2-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Pengguna memasukkan nilai `ketinggian` dalam sentimeter. Ungkapan logik manakah yang betul untuk menguji sama ada ketinggian mencapai sekurang-kurangnya minimum 150 cm?",
        options: [
          { id: "a", text: "ketinggian >= 150" },
          { id: "b", text: "ketinggian > 150", misconception: "mc-f4-1a-relational-operator" },
          { id: "c", text: "ketinggian <= 150", misconception: "mc-f4-1a-relational-operator" },
          { id: "d", text: "ketinggian = 150", misconception: "mc-f4-1a-relational-operator" },
        ],
        answer: "a",
        explanation:
          "'Minimum 150 cm' bermaksud nilai 150 termasuk sebagai layak, maka operator hubungan yang tepat ialah `>= 150` (atau `> 149`). Menggunakan `> 150` akan menolak nilai tepat 150.",
      },
      {
        id: "f4-1.2.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam Jadual Operator Hubungan, apakah maksud operator `!=` dan `==` apabila digunakan dalam syarat algoritma?",
        options: [
          { id: "a", text: "`!=` bermaksud tidak sama dengan, manakala `==` bermaksud sama dengan" },
          { id: "b", text: "`!=` bermaksud umpukan nilai, manakala `==` bermaksud pembahagian baki", misconception: "mc-f4-1a-relational-operator" },
          { id: "c", text: "`!=` bermaksud lebih kecil daripada, manakala `==` bermaksud lebih besar daripada", misconception: "mc-f4-1a-relational-operator" },
          { id: "d", text: "Kedua-duanya digunakan untuk mengumpukkan nilai kepada pemboleh ubah", misconception: "mc-f4-1a-assignment-direction" },
        ],
        answer: "a",
        explanation:
          "Operator hubungan `!=` menguji ketaksamaan (tidak sama dengan) manakala `==` menguji kesamaan dua nilai untuk menghasilkan keputusan Benar atau Palsu.",
      },
      {
        id: "f4-1.2.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan antara mendapatkan nilai pemboleh ubah secara 'input interaktif' berbanding secara 'umpukan tetap' dalam algoritma?",
        options: [
          { id: "a", text: "Input interaktif menerima nilai pengguna, manakala umpukan tetap memberi nilai yang sama setiap kali" },
          { id: "b", text: "Umpukan tetap memerlukan pengguna menaip nilai baharu pada papan kekunci setiap kali algoritma dijalankan", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c", text: "Input interaktif meletakkan pemboleh ubah penerima di sebelah kanan simbol `=`", misconception: "mc-f4-1a-assignment-direction" },
          { id: "d", text: "Umpukan tetap hanya boleh digunakan di dalam struktur kawalan pengulangan seperti SELAGI" },
        ],
        answer: "a",
        explanation:
          "Penyataan `INPUT` menjadikan algoritma interaktif kerana menerima data pengguna, manakala umpukan seperti `tahun_lahir = 1963` menetapkan nilai yang sama setiap kali dijalankan.",
      },
      {
        id: "f4-1.2.2-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Cikgu Hashim mengarahkan murid berlari mengelilingi padang sebanyak 20 pusingan tanpa henti. Jika `pusingan = 1` sebelum gelung bermula, syarat `SELAGI` manakah yang akan mengulang tepat 20 kali apabila `pusingan = pusingan + 1` berada di dalam gelung?",
        options: [
          { id: "a", text: "SELAGI pusingan <= 20 MULA_SELAGI" },
          { id: "b", text: "SELAGI pusingan < 20 MULA_SELAGI", misconception: "mc-f4-1a-loop-off-by-one" },
          { id: "c", text: "SELAGI pusingan == 20 MULA_SELAGI", misconception: "mc-f4-1a-relational-operator" },
          { id: "d", text: "SELAGI pusingan > 20 MULA_SELAGI", misconception: "mc-f4-1a-relational-operator" },
        ],
        answer: "a",
        explanation:
          "Apabila `pusingan` bermula daripada 1, syarat `pusingan <= 20` membenarkan pusingan ke-1 hingga ke-20 dilaksanakan (20 kali) sebelum berhenti pada nilai 21.",
      },
      {
        id: "f4-1.2.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam pseudokod, baris `INPUT umur` menyimpan data yang ditaip ke dalam `umur`. Apakah sebenarnya `umur`?",
        options: [
          { id: "a", text: "Kata kunci yang memulakan struktur kawalan pengulangan" },
          { id: "b", text: "Mesej yang dipaparkan pada skrin sebelum pengguna menaip" },
          { id: "c", text: "Nod carta alir yang menguji sama ada syarat dipenuhi" },
          { id: "d", text: "Ruang memori khusus untuk menerima dan menyimpan data" },
        ],
        answer: "d",
        explanation: "`umur` ialah **pemboleh ubah**, iaitu ruang memori yang dikhususkan untuk menerima dan menyimpan data. `INPUT` pula ialah penyataan yang menerima data daripada papan kekunci.",
      },
      {
        id: "f4-1.2.2-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Nilai pemboleh ubah `harga` ialah 85. Apakah hasil ungkapan logik `harga > 100`?",
        options: [
          { id: "a", text: "Benar", misconception: "mc-f4-1a-relational-operator" },
          { id: "b", text: "Palsu" },
          { id: "c", text: "15" },
          { id: "d", text: "85" },
        ],
        answer: "b",
        explanation: "Ungkapan logik hanya menghasilkan **Benar** atau **Palsu**, bukan nombor. Oleh sebab 85 tidak lebih besar daripada 100, hasilnya ialah Palsu.",
      },
      {
        id: "f4-1.2.2-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah simbol `*` dan `/` digunakan untuk darab dan bahagi dalam ungkapan algoritma?",
        options: [
          { id: "a", text: "Simbol itu mengira dengan lebih pantas berbanding simbol darab" },
          { id: "b", text: "Simbol itu menunjukkan hasil pengiraan mesti nombor bulat" },
          { id: "c", text: "Simbol darab dan bahagi sudah digunakan sebagai operator hubungan" },
          { id: "d", text: "Papan kekunci piawai tiada simbol darab dan bahagi" },
        ],
        answer: "d",
        explanation: "Papan kekunci piawai tiada kekunci untuk simbol darab dan bahagi matematik. Oleh itu, asterisk `*` digunakan untuk darab dan garis sendeng `/` untuk bahagi.",
      },
      {
        id: "f4-1.2.2-q14",
        kind: "order",
        skill: "apply",
        prompt: "Pemain bola keranjang mesti setinggi sekurang-kurangnya 170 cm. Susun baris pseudokod ini supaya mesej yang betul dipaparkan.",
        steps: [
          { id: "s1", text: "INPUT tinggi" },
          { id: "s2", text: "JIKA tinggi >= 170 MULA_JIKA" },
          { id: "s3", text: "    OUTPUT \"Layak menyertai pasukan\"" },
          { id: "s4", text: "TAMAT_JIKA" },
          { id: "s5", text: "JIKA_TIDAK MULA_JIKA_TIDAK" },
          { id: "s6", text: "    OUTPUT \"Belum cukup tinggi\"" },
          { id: "s7", text: "TAMAT_JIKA_TIDAK" },
        ],
        explanation: "Data dibaca dahulu sebelum syarat diuji. Blok untuk keputusan Benar berada antara `MULA_JIKA` dan `TAMAT_JIKA`, manakala blok Palsu berada antara `MULA_JIKA_TIDAK` dan `TAMAT_JIKA_TIDAK`.",
      },
      {
        id: "f4-1.2.2-q15",
        kind: "order",
        skill: "apply",
        prompt: "Susun pseudokod yang memaparkan kiraan menurun 5, 4, 3, 2, 1 dan akhirnya perkataan `Lancar!`.",
        steps: [
          { id: "s1", text: "kiraan = 5" },
          { id: "s2", text: "SELAGI kiraan > 0 MULA_SELAGI" },
          { id: "s3", text: "    OUTPUT kiraan" },
          { id: "s4", text: "    kiraan = kiraan - 1" },
          { id: "s5", text: "TAMAT_SELAGI" },
          { id: "s6", text: "OUTPUT \"Lancar!\"" },
        ],
        explanation: "Nilai awal diberikan sebelum gelung. Dalam gelung, `kiraan` dipaparkan dahulu dan kemudian dikurangkan 1. Apabila `kiraan` menjadi 0, syarat Palsu dan `Lancar!` dipaparkan sekali.",
      },
      {
        id: "f4-1.2.2-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun pseudokod urutan untuk menerima dua nombor dan memaparkan puratanya.",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "INPUT nombor1, nombor2" },
          { id: "s3", text: "jumlah = nombor1 + nombor2" },
          { id: "s4", text: "purata = jumlah / 2" },
          { id: "s5", text: "OUTPUT purata" },
          { id: "s6", text: "TAMAT" },
        ],
        explanation: "Dalam struktur kawalan urutan, arahan dilaksanakan satu per satu. `jumlah` mesti dihitung sebelum `purata`, dan `purata` mesti ada nilai sebelum dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 7. f4-1.2.3 — Menguji dan Membaiki Ralat dalam Algoritma
  // =========================================================================
  {
    id: "f4-1.2.3",
    code: "1.2.3",
    title: "Menguji dan Membaiki Ralat dalam Algoritma",
    titleMs: "Menguji dan Membaiki Ralat dalam Algoritma",
    game: "bug-hunt",
    objective:
      "Mengesan dan membaiki ralat logik serta potensi ralat masa larian dalam algoritma melalui teknik semakan meja (desk-checking).",
    draw: 9,
    items: [
      {
        id: "f4-1.2.3-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini sepatutnya meminta nama pengguna dan memaparkan 'Hello ' diikuti nama pengguna (contohnya: `Hello Adam`). Tekan baris yang mengandungi ralat algoritma.",
        lines: [
          "MULA",
          "INPUT nama",
          "PAPAR \"Hello \"",
          "TAMAT",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f4-1a-ipo-confused",
        },
        explanation:
          "Baris ke-3 hanya memaparkan rentetan `\"Hello \"` tanpa menyertakan pemboleh ubah `nama`. Ia sepatutnya dibaiki menjadi `PAPAR \"Hello \" + nama`.",
      },
      {
        id: "f4-1.2.3-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini bertujuan menentukan luas bulatan menggunakan formula matematik luas = π × jejari², tetapi memberikan output yang salah. Tekan baris yang mempunyai ralat logik (fungsi yang salah).",
        lines: [
          "MULA",
          "PI = 3.142",
          "INPUT jejari",
          "luas = 2 * PI * jejari",
          "OUTPUT luas",
          "TAMAT",
        ],
        answer: 3,
        lineTraps: {
          "4": "mc-f4-1a-ipo-confused",
        },
        explanation:
          "Baris ke-4 menggunakan formula ukur lilit (`2 * PI * jejari`) dan bukannya formula luas bulatan (`PI * jejari * jejari`). Ini ialah contoh klasik ralat logik fungsi yang salah.",
      },
      {
        id: "f4-1.2.3-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kriteria perisian menetapkan kedua-dua nilai `ukur_lilit` DAN `luas` bulatan mesti dipaparkan kepada pengguna. Tekan baris yang menyebabkan ralat fungsi tidak lengkap.",
        lines: [
          "MULA",
          "PI = 3.142",
          "INPUT jejari",
          "ukur_lilit = 2 * PI * jejari",
          "luas = PI * jejari * jejari",
          "OUTPUT ukur_lilit",
          "TAMAT",
        ],
        answer: 5,
        lineTraps: {
          "3": "mc-f4-1a-logic-vs-runtime",
          "4": "mc-f4-1a-logic-vs-runtime",
        },
        explanation:
          "Walaupun `luas` telah dihitung pada baris ke-5, baris ke-6 hanya memaparkan `ukur_lilit` sahaja. Ia perlu dibaiki kepada `OUTPUT ukur_lilit, luas` supaya memenuhi semua kriteria.",
      },
      {
        id: "f4-1.2.3-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini mengira purata bagi tiga markah ujian, tetapi menghasilkan nilai yang jauh lebih besar daripada markah sebenar. Tekan baris yang mengandungi ralat keutamaan ungkapan.",
        lines: [
          "MULA",
          "INPUT m1, m2, m3",
          "purata = m1 + m2 + m3 / 3",
          "PAPAR purata",
          "TAMAT",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f4-1a-ipo-confused",
        },
        explanation:
          "Dalam Java, bahagi dibuat sebelum tambah. Tanpa kurungan, hanya `m3` dibahagikan dengan 3 (`m3 / 3`). Baris ke-3 mesti ditulis sebagai `purata = (m1 + m2 + m3) / 3`.",
      },
      {
        id: "f4-1.2.3-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Syarat layak memohon lesen memandu ialah berumur 17 tahun dan ke atas. Namun apabila diuji dengan input `17`, algoritma memaparkan `Tidak dibenarkan`. Tekan baris yang bersalah.",
        lines: [
          "MULA",
          "INPUT umur",
          "JIKA umur > 17 MULA_JIKA",
          "  OUTPUT \"Permohonan dibenarkan\"",
          "TAMAT_JIKA",
          "JIKA_TIDAK MULA_JIKA_TIDAK",
          "  OUTPUT \"Tidak dibenarkan\"",
          "TAMAT_JIKA_TIDAK",
          "TAMAT",
        ],
        answer: 2,
        lineTraps: {
          "5": "mc-f4-1a-selection-vs-loop",
        },
        explanation:
          "Syarat `umur > 17` mengecualikan pemohon berumur tepat 17 tahun. Ia sepatutnya ditulis `JIKA umur >= 17 MULA_JIKA` atau `JIKA umur > 16 MULA_JIKA`.",
      },
      {
        id: "f4-1.2.3-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma pengulangan ini sepatutnya mencetak perkataan `Ulang` sebanyak 3 kali lalu berhenti, tetapi ia terperangkap dalam gelung tak terhingga (ralat masa larian). Tekan baris yang menyebabkan nilai pembilang gagal meningkat.",
        lines: [
          "MULA",
          "kira = 0",
          "SELAGI kira < 3 MULA_SELAGI",
          "  OUTPUT \"Ulang\"",
          "  kira = kira * 1",
          "TAMAT_SELAGI",
          "TAMAT",
        ],
        answer: 4,
        lineTraps: {
          "2": "mc-f4-1a-loop-off-by-one",
        },
        explanation:
          "Memandangkan `kira` bermula dengan `0`, penyataan `kira = kira * 1` mengekalkan nilai `kira` sebagai `0` buat selama-lamanya sehingga syarat `kira < 3` sentiasa Benar. Ia sepatutnya `kira = kira + 1`.",
      },
      {
        id: "f4-1.2.3-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini mempunyai kesilapan urutan baris kerana menghitung `jumlah` sebelum nilai `harga_barang` dibaca daripada pengguna. Tekan baris yang diletakkan terlalu awal.",
        lines: [
          "MULA",
          "cukai = 2",
          "jumlah = harga_barang + cukai",
          "INPUT harga_barang",
          "PAPAR jumlah",
          "TAMAT",
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f4-1a-ipo-confused",
        },
        explanation:
          "Pada baris ke-3, pemboleh ubah `harga_barang` belum mempunyai nilai kerana `INPUT harga_barang` hanya berlaku pada baris ke-4. Struktur kawalan urutan yang salah ini mengakibatkan ralat.",
      },
      {
        id: "f4-1.2.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah pengujian algoritma (desk-checking) mesti dilakukan SEBELUM algoritma ditulis sebagai kod atur cara komputer?",
        options: [
          { id: "a", text: "Kerana membaiki ralat di peringkat kod lebih lama dan lebih mahal" },
          { id: "b", text: "Kerana ralat sintaks Java hanya boleh dikesan menggunakan kertas dan pensel sebelum menaip kod", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Kerana pengkompil Java tidak membenarkan sebarang kod disunting selepas disimpan" },
          { id: "d", text: "Kerana jadual pengujian algoritma boleh menggantikan CPU sepenuhnya" },
        ],
        answer: "a",
        explanation:
          "Semakan meja (desk-checking) menggunakan kertas dan pensel mengesan ralat logik lebih awal sebelum pengekodan, sekali gus menjimatkan masa dan kos pembaikan.",
      },
      {
        id: "f4-1.2.3-q09",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara penyataan berikut, yang manakah BENAR mengenai hubungan antara ralat algoritma dengan jenis-jenis ralat atur cara?",
        options: [
          { id: "a", text: "Ralat algoritma menyebabkan ralat logik atau masa larian, bukan ralat sintaks" },
          { id: "b", text: "Ralat sintaks berpunca secara langsung daripada ralat logik dalam carta alir", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Ralat logik sentiasa dikesan secara automatik oleh pengkompil bahasa pengaturcaraan", misconception: "mc-f4-1a-logic-vs-runtime" },
          { id: "d", text: "Ralat masa larian hanya berlaku apabila pseudokod tidak mempunyai nombor baris" },
        ],
        answer: "a",
        explanation:
          "Ralat sintaks tidak wujud dalam algoritma (ia berpunca daripada kecuaian menulis bahasa pengaturcaraan seperti Java), manakala ralat algoritma mengakibatkan ralat logik atau ralat masa larian.",
      },
      {
        id: "f4-1.2.3-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Jika sebuah pseudokod mempunyai 3 pemboleh ubah (`x`, `y`, dan `jumlah`), berapakah jumlah lajur yang perlu disediakan dalam Jadual Pengujian Tahap Algoritma mengikut format buku teks?",
        options: [
          { id: "a", text: "5 lajur (No, x, y, jumlah dan I/O)" },
          { id: "b", text: "3 lajur (x, y dan jumlah sahaja)" },
          { id: "c", text: "4 lajur (tanpa lajur I/O)" },
          { id: "d", text: "6 lajur (lajur Input dan Output diasingkan)" },
        ],
        answer: "a",
        explanation:
          "Formula bilangan lajur jadual pengujian tahap algoritma ialah `bilangan pemboleh ubah + 2`, iaitu lajur pertama untuk nombor baris (`No`), diikuti setiap pemboleh ubah, dan lajur terakhir `I/O`.",
      },
      {
        id: "f4-1.2.3-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara situasi berikut, yang manakah akan mencetuskan RALAT MASA LARIAN (run-time error) apabila atur cara dilaksanakan?",
        options: [
          { id: "a", text: "Membahagikan sesuatu nombor dengan sifar semasa atur cara berjalan" },
          { id: "b", text: "Tertinggal tanda koma bertitik `;` pada hujung penyataan Java", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Menggunakan formula tambah dan bukannya tolak tetapi atur cara tetap tamat dengan lancar", misconception: "mc-f4-1a-logic-vs-runtime" },
          { id: "d", text: "Menulis komen penerangan menggunakan tanda `//` di sebelah kod" },
        ],
        answer: "a",
        explanation:
          "Pembahagian dengan sifar, rujukan objek kosong (`NullPointerException`), dan gelung tanpa henti menyebabkan kegagalan semasa atur cara sedang berlari (ralat masa larian).",
      },
      {
        id: "f4-1.2.3-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah **matlamat** pengujian algoritma?",
        options: [
          { id: "a", text: "Mencari ralat sintaks supaya pengkompil tidak perlu digunakan lagi nanti", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "b", text: "Menterjemahkan algoritma kepada kod Java dan terus menjalankannya" },
          { id: "c", text: "Memastikan logiknya betul dan memikirkan pembaikan supaya lebih efisien" },
          { id: "d", text: "Memastikan algoritma ditulis dengan bilangan baris yang paling banyak" },
        ],
        answer: "c",
        explanation: "Pengujian algoritma memastikan **logiknya betul** dan membantu kita memikirkan pembaikan supaya algoritma **lebih efisien**, sebelum kod ditulis.",
      },
      {
        id: "f4-1.2.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Algoritma yang telah diuji mempunyai empat ciri. Antara yang berikut, yang manakah **BUKAN** salah satu ciri itu?",
        options: [
          { id: "a", text: "Ditulis dalam satu bahasa pengaturcaraan sahaja" },
          { id: "b", text: "Lengkap, iaitu memenuhi semua keperluan penyelesaian masalah" },
          { id: "c", text: "Efisien, iaitu pantas dan tidak memakan banyak ruang memori" },
          { id: "d", text: "Mudah difahami, maka mudah ditulis sebagai atur cara" },
        ],
        answer: "a",
        explanation: "Empat ciri itu ialah mudah difahami, lengkap, efisien dan memenuhi kriteria reka bentuk perisian. Algoritma tidak terikat kepada mana-mana bahasa pengaturcaraan.",
      },
      {
        id: "f4-1.2.3-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Luas bulatan berjejari 5 cm sepatutnya 78.55, tetapi atur cara memaparkan 78 tanpa titik perpuluhan. Apakah punca yang paling mungkin?",
        options: [
          { id: "a", text: "Jenis data untuk `luas` tidak sesuai" },
          { id: "b", text: "Formula lilitan digunakan untuk mengira `luas`" },
          { id: "c", text: "Baris yang memaparkan `luas` telah tertinggal" },
          { id: "d", text: "Atur cara membahagikan nilai `luas` dengan sifar", misconception: "mc-f4-1a-logic-vs-runtime" },
        ],
        answer: "a",
        explanation: "Ini ralat logik jenis **output yang tidak tepat**. Bahagian perpuluhan hilang kerana jenis data tidak sesuai atau umpukan tidak betul. Formula lilitan akan memberikan 31.42, bukan 78.",
      },
      {
        id: "f4-1.2.3-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Kod sebuah aplikasi berjaya dikompil. Namun apabila dijalankan, aplikasi itu menjadi sangat perlahan dan kemudian tidak responsif. Apakah jenis ralat ini?",
        options: [
          { id: "a", text: "Ralat sintaks", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "b", text: "Ralat ejaan kata kunci" },
          { id: "c", text: "Ralat masa larian" },
          { id: "d", text: "Ralat fungsi tidak lengkap", misconception: "mc-f4-1b-error-type-confusion" },
        ],
        answer: "c",
        explanation: "Ralat masa larian timbul apabila atur cara **dijalankan**. Tandanya termasuk atur cara tidak dapat dimulakan, menjadi sangat perlahan atau tidak responsif.",
      },
      {
        id: "f4-1.2.3-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Pseudokod di bawah akan diuji menggunakan jadual pengujian tahap algoritma. Berapakah baris dan lajur yang diperlukan (tidak termasuk baris tajuk)?",
        code: "1. Mula\n2. INPUT sisi\n3. luas = sisi * sisi\n4. kos = luas * 3\n5. PAPAR kos\n6. Tamat",
        options: [
          { id: "a", text: "6 baris dan 3 lajur" },
          { id: "b", text: "5 baris dan 6 lajur" },
          { id: "c", text: "4 baris dan 5 lajur" },
          { id: "d", text: "6 baris dan 5 lajur" },
        ],
        answer: "d",
        explanation: "Bilangan baris jadual sama dengan bilangan baris algoritma, iaitu 6. Bilangan lajur = bilangan pemboleh ubah + 2. Terdapat 3 pemboleh ubah (`sisi`, `luas`, `kos`), jadi 3 + 2 = 5 lajur.",
      },
      {
        id: "f4-1.2.3-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Semasa menguji sebuah pseudokod, Devi keliru kerana ayatnya panjang dan markah yang sama dipanggil `markah`, `skor` dan `mata` pada baris berlainan. Apakah pembaikan yang sesuai?",
        options: [
          { id: "a", text: "Tambah baris pseudokod untuk fungsi yang tertinggal" },
          { id: "b", text: "Gunakan bahasa yang mudah, ringkas dan konsisten" },
          { id: "c", text: "Buang salah satu cabang daripada struktur kawalan pilihan" },
          { id: "d", text: "Tukar semua ayat itu kepada penyataan bahasa Java dahulu", misconception: "mc-f4-1a-syntax-in-algorithm" },
        ],
        answer: "b",
        explanation: "Masalahnya ialah algoritma **susah difahami**. Semak penggunaan bahasa: gunakan bahasa yang mudah, ringkas dan konsisten, contohnya satu nama sahaja untuk satu nilai.",
      },
      {
        id: "f4-1.2.3-q18",
        kind: "mcq",
        skill: "debug",
        prompt: "Dalam pseudokod di bawah, syarat gelung sentiasa menghasilkan Palsu. Apakah yang patut disemak dahulu?",
        code: "1. Mula\n2. bil = 10\n3. SELAGI bil < 5 MULA_SELAGI\n4.    OUTPUT \"Hadir\"\n5.    bil = bil + 1\n6. TAMAT_SELAGI\n7. Tamat",
        options: [
          { id: "a", text: "Sama ada komputer mempunyai memori yang cukup untuk mengulang" },
          { id: "b", text: "Sama ada kod Java sudah ditulis tanpa ralat sintaks", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Sama ada blok itu berulang terlalu banyak kali sehingga tidak berhenti" },
          { id: "d", text: "Sama ada blok pengulangan itu benar-benar diperlukan" },
        ],
        answer: "d",
        explanation: "`bil` bermula dengan 10, jadi `bil < 5` terus Palsu dan blok itu tidak pernah dilaksanakan. Semak sama ada blok pengulangan benar-benar diperlukan.",
      },
      {
        id: "f4-1.2.3-q19",
        kind: "bug",
        skill: "analyse",
        prompt: "Algoritma ini memaparkan luas sebuah segi empat sama dengan betul, tetapi kurang **efisien**. Tekan baris yang harus dibuang kerana nilainya tidak digunakan langsung.",
        lines: [
          "MULA",
          "INPUT sisi",
          "perimeter = 4 * sisi",
          "luas = sisi * sisi",
          "PAPAR luas",
          "TAMAT",
        ],
        answer: 2,
        explanation: "Nilai `perimeter` dihitung tetapi tidak dipaparkan atau digunakan dalam mana-mana baris lain. Penyataan yang tidak digunakan langsung harus dibuang supaya algoritma lebih efisien.",
      },
      {
        id: "f4-1.2.3-q20",
        kind: "bug",
        skill: "debug",
        prompt: "Seorang pelanggan membeli 3 buah buku berharga RM5 sebuah dan membayar RM20. Baki dijangka ialah RM5, tetapi algoritma memaparkan 15. Tekan baris yang mengandungi ralat logik.",
        lines: [
          "MULA",
          "INPUT harga, kuantiti, bayaran",
          "jumlah = harga * kuantiti",
          "baki = bayaran - harga",
          "PAPAR baki",
          "TAMAT",
        ],
        answer: 3,
        explanation: "Baki mesti ditolak daripada **jumlah** harga, iaitu 20 - 15 = 5. Baris itu menolak harga sebuah buku sahaja, iaitu 20 - 5 = 15. Pembaikannya: `baki = bayaran - jumlah`.",
      },
      {
        id: "f4-1.2.3-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Algoritma ini sepatutnya memaparkan 1, 2, 3, 4 dan kemudian berhenti, tetapi gelungnya tidak pernah tamat. Nilai `i` sudah bertambah dengan betul. Tekan baris yang salah.",
        lines: [
          "MULA",
          "i = 1",
          "SELAGI i > 0 MULA_SELAGI",
          "    OUTPUT i",
          "    i = i + 1",
          "TAMAT_SELAGI",
          "TAMAT",
        ],
        answer: 2,
        explanation: "`i` bermula dengan 1 dan terus bertambah, jadi `i > 0` sentiasa Benar. Syarat yang betul ialah `i <= 4` supaya gelung berhenti selepas memaparkan 4.",
      },
    ],
  },

  // =========================================================================
  // 8. f4-1.2.4 — Mengesan Nilai Pemboleh Ubah pada Setiap Tahap (Jadual Surihan)
  // =========================================================================
  {
    id: "f4-1.2.4",
    code: "1.2.4",
    title: "Mengesan Nilai Pemboleh Ubah pada Setiap Tahap dalam Algoritma",
    titleMs: "Pengesanan Nilai Pemboleh Ubah pada Setiap Tahap dalam Algoritma",
    game: "trace-predict",
    objective:
      "Mengesan perubahan nilai pemboleh ubah baris demi baris dalam algoritma menggunakan jadual surihan (jadual pemboleh ubah).",
    draw: 10,
    items: [
      {
        id: "f4-1.2.4-q01",
        kind: "input",
        skill: "trace",
        prompt: "Jejak pseudokod di bawah. Apakah nilai pemboleh ubah `z` sebaik sahaja baris 4 selesai dilaksanakan?",
        code: "1. Mula\n2. Input z = 100\n3. z = z / 2\n4. z = z * 4\n5. z = z * 0.25 + z\n6. PAPAR z\n7. Tamat",
        accept: ["200"],
        inputMode: "numeric",
        placeholder: "Nilai z pada baris 4",
        traps: [
          { answer: "50", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "250", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "400", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Baris 2: z = 100. Baris 3: z = 100 / 2 = 50. Baris 4: z = 50 * 4 = 200. (Baris 5 kemudian menjadikannya 250, tetapi pada tahap baris 4 nilainya ialah 200).",
      },
      {
        id: "f4-1.2.4-q02",
        kind: "input",
        skill: "trace",
        prompt: "Jejak algoritma di bawah. Apakah nilai akhir `z` selepas baris 5 dilaksanakan?",
        code: "1. Mula\n2. Input z = 75\n3. z = z / 5\n4. z = z * 6\n5. z = z * 0.30 + z\n6. PAPAR z\n7. Tamat",
        accept: ["117", "117.0"],
        inputMode: "numeric",
        placeholder: "Nilai z selepas baris 5",
        traps: [
          { answer: "90", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "27", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "15", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Baris 2: z = 75 → Baris 3: 75 / 5 = 15 → Baris 4: 15 * 6 = 90 → Baris 5: 90 * 0.30 + 90 = 27 + 90 = 117.",
      },
      {
        id: "f4-1.2.4-q03",
        kind: "input",
        skill: "trace",
        prompt: "Jejak perubahan pemboleh ubah `a` dan `b`. Berapakah nilai `a` selepas baris 5?",
        code: "1. Mula\n2. a = 12\n3. b = 5\n4. a = a + b\n5. a = a - 3\n6. PAPAR a\n7. Tamat",
        accept: ["14"],
        inputMode: "numeric",
        placeholder: "Nilai a pada baris 5",
        traps: [
          { answer: "17", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "9", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "12", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Baris 2: a = 12, Baris 3: b = 5, Baris 4: a = 12 + 5 = 17, Baris 5: a = 17 - 3 = 14.",
      },
      {
        id: "f4-1.2.4-q04",
        kind: "input",
        skill: "trace",
        prompt: "Algoritma berikut menukar nilai antara dua pemboleh ubah menggunakan `temp`. Apakah nilai `x` selepas baris 6?",
        code: "1. Mula\n2. x = 25\n3. y = 40\n4. temp = x\n5. x = y\n6. y = temp\n7. Tamat",
        accept: ["40"],
        inputMode: "numeric",
        placeholder: "Nilai x selepas baris 6",
        traps: [
          { answer: "25", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "65", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Baris 4 menyimpan nilai asal x (25) dalam `temp`. Baris 5 mengumpuk nilai y (40) kepada `x`. Baris 6 mengubah `y` kepada 25, manakala `x` kekal 40.",
      },
      {
        id: "f4-1.2.4-q05",
        kind: "input",
        skill: "trace",
        prompt: "Jejak struktur kawalan pilihan di bawah. Apakah nilai `bayaran` pada baris 9?",
        code: "1. Mula\n2. harga = 120\n3. JIKA harga >= 100 MULA_JIKA\n4.   diskaun = 20\n5. TAMAT_JIKA\n6. JIKA_TIDAK MULA_JIKA_TIDAK\n7.   diskaun = 5\n8. TAMAT_JIKA_TIDAK\n9. bayaran = harga - diskaun\n10. Tamat",
        accept: ["100"],
        inputMode: "numeric",
        placeholder: "Nilai bayaran",
        traps: [
          { answer: "115", misconception: "mc-f4-1a-relational-operator" },
          { answer: "120", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "20", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation:
          "Oleh sebab `harga` (120) memenuhi syarat `>= 100`, cabang Benar dilaksanakan (`diskaun = 20`) dan cabang `JIKA_TIDAK` diabaikan. Maka `bayaran = 120 - 20 = 100`.",
      },
      {
        id: "f4-1.2.4-q06",
        kind: "input",
        skill: "trace",
        prompt: "Jejak gelung `SELAGI` berikut dengan teliti. Berapakah nilai `jumlah` sebaik sahaja gelung tamat pada baris 7?",
        code: "1. Mula\n2. i = 1\n3. jumlah = 0\n4. SELAGI i <= 3 MULA_SELAGI\n5.   jumlah = jumlah + (i * 2)\n6.   i = i + 1\n7. TAMAT_SELAGI\n8. Tamat",
        accept: ["12"],
        inputMode: "numeric",
        placeholder: "Nilai akhir jumlah",
        traps: [
          { answer: "6", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "20", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "4", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Pusingan 1 (i=1): jumlah = 0 + 2 = 2, i=2. Pusingan 2 (i=2): jumlah = 2 + 4 = 6, i=3. Pusingan 3 (i=3): jumlah = 6 + 6 = 12, i=4 (syarat i <= 3 menjadi Palsu).",
      },
      {
        id: "f4-1.2.4-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak gelung di bawah. Berapakah nilai pemboleh ubah pembilang `i` pada saat syarat `i <= 3` dinilai sebagai Palsu untuk keluar daripada gelung?",
        code: "1. Mula\n2. i = 1\n3. SELAGI i <= 3 MULA_SELAGI\n4.   PAPAR i\n5.   i = i + 1\n6. TAMAT_SELAGI\n7. Tamat",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Nilai i apabila gelung berhenti",
        traps: [
          { answer: "3", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "2", misconception: "mc-f4-1a-loop-off-by-one" },
        ],
        explanation:
          "Selepas `i = 3` dipaparkan, baris 5 menambah `i` menjadi `4`. Apabila berpatah balik ke baris 3, ujian `4 <= 3` menghasilkan Palsu lalu gelung berhenti dengan `i = 4`.",
      },
      {
        id: "f4-1.2.4-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam jadual pengujian tahap algoritma, apakah nilai awal bagi pemboleh ubah jenis data teks (seperti `nama`) pada baris `1. Mula` sebelum sebarang input atau umpukan dibuat?",
        options: [
          { id: "a", text: "null" },
          { id: "b", text: "\"Hello\"", misconception: "mc-f4-1a-trace-old-value" },
          { id: "c", text: "0.0", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "d", text: "true", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Mengikut nota buku teks KSSM, `null` ialah nilai bagi pemboleh ubah jenis data teks yang belum diumpuk dengan sebarang nilai.",
      },
      {
        id: "f4-1.2.4-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang berlaku kepada nilai semua pemboleh ubah dalam jadual surihan apabila algoritma tiba pada baris terakhir `Tamat`?",
        options: [
          { id: "a", text: "Semua nilai pemboleh ubah dibersihkan (ditandakan `–`) kerana pelaksanaan algoritma telah tamat" },
          { id: "b", text: "Semua nilai pemboleh ubah didarabkan dengan dua secara automatik" },
          { id: "c", text: "Pemboleh ubah menyimpan nilai tersebut secara kekal di dalam cakera keras selepas tamat", misconception: "mc-f4-1a-trace-old-value" },
          { id: "d", text: "Baris `Tamat` mencetak semula semua nilai pemboleh ubah ke lajur I/O", misconception: "mc-f4-1a-ipo-confused" },
        ],
        answer: "a",
        explanation:
          "Pemboleh ubah ialah ruang simpanan sementara; apabila tiba di baris `Tamat`, semua nilai dalam jadual pemboleh ubah dibersihkan (`–`).",
      },
      {
        id: "f4-1.2.4-q10",
        kind: "mcq",
        skill: "trace",
        prompt: "Teliti pseudokod di bawah. Apakah urutan perubahan nilai `k` dari baris 2 hingga baris 4?",
        code: "1. Mula\n2. k = 20\n3. k = k - 6\n4. k = k / 2\n5. Tamat",
        options: [
          { id: "a", text: "Baris 2: 20 → Baris 3: 14 → Baris 4: 7" },
          { id: "b", text: "Baris 2: 20 → Baris 3: 14 → Baris 4: 10", misconception: "mc-f4-1a-trace-old-value" },
          { id: "c", text: "Baris 2: 20 → Baris 3: 26 → Baris 4: 13" },
          { id: "d", text: "Baris 2: 20 → Baris 3: 20 → Baris 4: 20", misconception: "mc-f4-1a-trace-old-value" },
        ],
        answer: "a",
        explanation:
          "Pada baris 3, `k` menjadi `20 - 6 = 14`. Pada baris 4, nilai terkini `14` digunakan (bukan nilai asal 20), menghasilkan `14 / 2 = 7`.",
      },
      {
        id: "f4-1.2.4-q11",
        kind: "mcq",
        skill: "trace",
        prompt: "Tanpa menggunakan pemboleh ubah ketiga `temp`, apakah nilai akhir `(p, q)` selepas baris 4?",
        code: "1. Mula\n2. p = 8, q = 3\n3. p = q\n4. q = p\n5. Tamat",
        options: [
          { id: "a", text: "p = 3 dan q = 3" },
          { id: "b", text: "p = 3 dan q = 8", misconception: "mc-f4-1a-trace-old-value" },
          { id: "c", text: "p = 8 dan q = 8", misconception: "mc-f4-1a-assignment-direction" },
          { id: "d", text: "p = 8 dan q = 3", misconception: "mc-f4-1a-trace-old-value" },
        ],
        answer: "a",
        explanation:
          "Baris 3 menindih nilai `p` dengan nilai `q` (3), menyebabkan nilai asal 8 hilang. Maka pada baris 4, `q = p` mengumpukkan nilai 3 kepada `q` juga.",
      },
      {
        id: "f4-1.2.4-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam Jadual Pengujian Tahap Algoritma, bilakah sesuatu nilai ditulis di dalam lajur `I/O`?",
        options: [
          { id: "a", text: "Hanya pada baris yang membaca input pengguna atau baris yang memaparkan output program" },
          { id: "b", text: "Pada setiap baris pengiraan matematik walaupun tiada penyataan INPUT atau PAPAR", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c", text: "Pada baris MULA dan baris TAMAT sahaja" },
          { id: "d", text: "Apabila berlaku ralat sintaks sahaja", misconception: "mc-f4-1a-syntax-in-algorithm" },
        ],
        answer: "a",
        explanation:
          "Lajur `I/O` dikhaskan untuk merekodkan nilai input yang dimasukkan oleh pengguna dan output yang dipamerkan oleh penyataan `PAPAR`/`OUTPUT`; baris proses dalaman ditandakan `–` pada lajur `I/O`.",
      },
      {
        id: "f4-1.2.4-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Sebuah pseudokod menggunakan pemboleh ubah `x` dan `y`. Apakah persediaan yang lengkap untuk jadual yang mengesan nilai pemboleh ubahnya?",
        options: [
          { id: "a", text: "Baris bernombor bagi setiap baris algoritma, serta satu lajur dikongsi oleh `x`, `y` dan I/O" },
          { id: "b", text: "Baris bernombor bagi setiap baris algoritma, lajur I/O, serta lajur `x` dan `y`" },
          { id: "c", text: "Lajur I/O serta lajur `x` dan `y`, dengan baris hanya untuk penyataan yang memaparkan output" },
          { id: "d", text: "Baris bernombor bagi setiap baris algoritma, serta lajur `x` dan `y` tanpa lajur I/O" },
        ],
        answer: "b",
        explanation: "Tiga persediaannya ialah: baris bernombor untuk **setiap** baris algoritma, lajur input dan output, serta satu lajur khas bagi **setiap** pemboleh ubah.",
      },
      {
        id: "f4-1.2.4-q14",
        kind: "input",
        skill: "trace",
        prompt: "Jejak algoritma di bawah. Apakah nilai `jumlah` semasa baris 6 dilaksanakan?",
        code: "1. Mula\n2. harga = 50\n3. bil = 3\n4. jumlah = harga * bil\n5. harga = 40\n6. PAPAR jumlah\n7. Tamat",
        accept: ["150"],
        inputMode: "numeric",
        explanation: "`jumlah` diumpuk pada baris 4: 50 * 3 = 150. Baris 5 hanya mengubah `harga`, jadi `jumlah` kekal 150 kerana tiada baris lain yang mengira semula nilainya.",
      },
      {
        id: "f4-1.2.4-q15",
        kind: "input",
        skill: "trace",
        prompt: "Jejak gelung di bawah menggunakan jadual pemboleh ubah. Apakah nilai `k` apabila algoritma tiba pada baris 8?",
        code: "1. Mula\n2. n = 16\n3. k = 1\n4. SELAGI n > 2 MULA_SELAGI\n5.    n = n / 2\n6.    k = k + 1\n7. TAMAT_SELAGI\n8. PAPAR k\n9. Tamat",
        accept: ["4"],
        inputMode: "numeric",
        traps: [
          { answer: "3", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "5", misconception: "mc-f4-1a-loop-off-by-one" },
        ],
        explanation: "`n` berubah 16 → 8 → 4 → 2, iaitu tiga ulangan. `k` bertambah 1 pada setiap ulangan: 1 → 2 → 3 → 4. Apabila `n` ialah 2, syarat `n > 2` Palsu dan gelung berhenti.",
      },
      {
        id: "f4-1.2.4-q16",
        kind: "input",
        skill: "trace",
        prompt: "Jejak struktur kawalan pilihan di bawah. Apakah nilai `kuasa` pada baris 10?",
        code: "1. Mula\n2. suhu = 28\n3. JIKA suhu > 30 MULA_JIKA\n4.    kipas = 3\n5. TAMAT_JIKA\n6. JIKA_TIDAK MULA_JIKA_TIDAK\n7.    kipas = 1\n8. TAMAT_JIKA_TIDAK\n9. kuasa = kipas * 40\n10. PAPAR kuasa\n11. Tamat",
        accept: ["40"],
        inputMode: "numeric",
        traps: [
          { answer: "120", misconception: "mc-f4-1a-relational-operator" },
        ],
        explanation: "`suhu` ialah 28, jadi `suhu > 30` Palsu dan blok `JIKA_TIDAK` memberikan `kipas = 1`. Maka `kuasa` = 1 * 40 = 40.",
      },
      {
        id: "f4-1.2.4-q17",
        kind: "input",
        skill: "trace",
        prompt: "Gaji harian `gaji` ditambah sebanyak 10%, kemudian ditolak RM15. Apakah nilai `gaji` sebaik sahaja baris 4 selesai?",
        code: "1. Mula\n2. gaji = 200\n3. gaji = (gaji * 0.10) + gaji\n4. gaji = gaji - 15\n5. PAPAR gaji\n6. Tamat",
        accept: ["205", "205.0", "205.00"],
        inputMode: "numeric",
        traps: [
          { answer: "185", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation: "Baris 3: 10% daripada 200 ialah 20, jadi `gaji` = 20 + 200 = 220. Baris 4: 220 - 15 = 205. Nilai terkini, bukan nilai asal 200, digunakan pada baris 4.",
      },
      {
        id: "f4-1.2.4-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Lajur jadual pengujian ialah `No | x | y | I/O`. Yang manakah isi yang betul untuk **baris 4** algoritma ini?",
        code: "1. Mula\n2. x = 6\n3. y = x + 4\n4. x = y * 2\n5. PAPAR x\n6. Tamat",
        options: [
          { id: "a", text: "4 | 20 | 10 | –" },
          { id: "b", text: "4 | 6 | 10 | –" },
          { id: "c", text: "4 | 20 | 10 | 20" },
          { id: "d", text: "4 | 20 | 20 | –" },
        ],
        answer: "a",
        explanation: "Pada baris 3, `y` = 6 + 4 = 10. Pada baris 4, `x` = 10 * 2 = 20 manakala `y` kekal 10. Lajur I/O kosong kerana `x` hanya dipaparkan pada baris 5.",
      },
      {
        id: "f4-1.2.4-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Selepas baris 4 dilaksanakan, apakah nilai `x` dan `y`?",
        code: "1. Mula\n2. x = 9\n3. y = x\n4. x = x + 1\n5. PAPAR y\n6. Tamat",
        options: [
          { id: "a", text: "x = 10 dan y = 10" },
          { id: "b", text: "x = 9 dan y = 9", misconception: "mc-f4-1a-trace-old-value" },
          { id: "c", text: "x = 10 dan y = 9" },
          { id: "d", text: "x = 9 dan y = 10" },
        ],
        answer: "c",
        explanation: "Baris 3 menyimpan nilai `x` pada masa itu, iaitu 9, ke dalam `y`. Baris 4 mengubah `x` sahaja kepada 10, jadi `y` kekal 9.",
      },
      {
        id: "f4-1.2.4-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah urutan semua nilai `x` dari baris 2 sehingga gelung tamat?",
        code: "1. Mula\n2. x = 3\n3. i = 1\n4. SELAGI i <= 3 MULA_SELAGI\n5.    x = x * 2\n6.    i = i + 1\n7. TAMAT_SELAGI\n8. Tamat",
        options: [
          { id: "a", text: "3, 6, 9, 12" },
          { id: "b", text: "3, 6, 12, 24" },
          { id: "c", text: "3, 6, 12" },
          { id: "d", text: "6, 12, 24, 48" },
        ],
        answer: "b",
        explanation: "`x` bermula dengan 3. Gelung berulang tiga kali (`i` = 1, 2, 3) dan setiap kali nilai **terkini** `x` digandakan: 6, 12, kemudian 24.",
      },
    ],
  },

  // =========================================================================
  // 9. f4-1.2.5 — Mengenal Pasti Output yang Betul dari Algoritma Berdasarkan Input
  // =========================================================================
  {
    id: "f4-1.2.5",
    code: "1.2.5",
    title: "Mengenal Pasti Output yang Betul dari Algoritma Berdasarkan Input",
    titleMs: "Mengenal Pasti Output yang Betul dari Algoritma Berdasarkan Input yang Diberi",
    game: "trace-predict",
    objective:
      "Menentukan output sebenar daripada algoritma urutan, pilihan dan pengulangan berdasarkan input uji serta mengesahkan ketepatannya dengan output dijangka.",
    draw: 10,
    items: [
      {
        id: "f4-1.2.5-q01",
        kind: "input",
        skill: "trace",
        prompt: "Sekiranya pengguna memasukkan `x = 15` dan `y = 31`, apakah output yang dipaparkan oleh algoritma ini?",
        code: "1. Mula\n2. INPUT x\n3. INPUT y\n4. jumlah = x + y\n5. PAPAR jumlah\n6. Tamat",
        accept: ["46"],
        inputMode: "numeric",
        placeholder: "Output algoritma",
        traps: [
          { answer: "1531", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "16", misconception: "mc-f4-1a-wrong-operator" },
        ],
        explanation:
          "Dengan input integer `x = 15` dan `y = 31`, baris 4 menghitung `15 + 31 = 46`, dan baris 5 memaparkan `46`.",
      },
      {
        id: "f4-1.2.5-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Sekiranya pengguna memasukkan `jam_kerja = 8`, `upah_sejam = 12` dan `perkeso = 6`, apakah output yang dipaparkan pada baris 7?",
        code: "1. Mula\n2. INPUT jam_kerja\n3. INPUT upah_sejam\n4. INPUT perkeso\n5. kasar = jam_kerja * upah_sejam\n6. bersih = kasar - perkeso\n7. PAPAR bersih\n8. Tamat",
        accept: ["90"],
        inputMode: "numeric",
        placeholder: "Output bersih",
        traps: [
          { answer: "96", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "48", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "`kasar = 8 * 12 = 96`, kemudian `bersih = 96 - 6 = 90`. Oleh sebab baris 7 memaparkan `bersih`, output ialah `90`.",
      },
      {
        id: "f4-1.2.5-q03",
        kind: "input",
        skill: "trace",
        prompt: "Jika input `markah` ialah `78`, apakah perkataan output yang dipaparkan oleh algoritma di bawah?",
        code: "1. Mula\n2. INPUT markah\n3. JIKA markah >= 80 MULA_JIKA\n4.   OUTPUT \"Cemerlang\"\n5. TAMAT_JIKA\n6. JIKA_TIDAK MULA_JIKA_TIDAK\n7.   OUTPUT \"Kepujian\"\n8. TAMAT_JIKA_TIDAK\n9. Tamat",
        accept: ["Kepujian"],
        inputMode: "text",
        placeholder: "Taip output",
        traps: [
          { answer: "Cemerlang", misconception: "mc-f4-1a-relational-operator" },
        ],
        explanation:
          "Bagi `markah = 78`, ujian `78 >= 80` menghasilkan Palsu. Maka aliran masuk ke blok `JIKA_TIDAK` dan memaparkan `Kepujian`.",
      },
      {
        id: "f4-1.2.5-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam permainan bola ping pong di dalam kelas, 4 biji bola dikeluarkan berturut-turut dengan nombor `4`, `7`, `10`, dan `3`. Jika setiap nombor melalui peraturan di bawah dan huruf output dicantumkan sebaris (seperti `AEAA`), apakah gabungan 4 huruf yang terhasil?",
        code: "JIKA NOMBOR_BOLA % 2 == 0 MULA_JIKA\n  OUTPUT \"E\"\nTAMAT_JIKA\nJIKA_TIDAK MULA_JIKA_TIDAK\n  OUTPUT \"A\"\nTAMAT_JIKA_TIDAK",
        accept: ["EAEA"],
        inputMode: "text",
        placeholder: "Contoh: AEAA",
        traps: [
          { answer: "AEAE", misconception: "mc-f4-1a-relational-operator" },
          { answer: "EEAA", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Nombor genap (`% 2 == 0`) menghasilkan `E` manakala ganjil menghasilkan `A`: 4→E, 7→A, 10→E, 3→A, membentuk `EAEA`.",
      },
      {
        id: "f4-1.2.5-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Bola dikeluarkan satu demi satu mengikut turutan input: `5`, `2`, `8`, `-1`, `6`. Jika digit output ditulis bercantum tanpa ruang mengikut aktiviti buku teks, apakah output yang terhasil?",
        code: "1. MULA\n2. INPUT NOMBOR_BOLA\n3. SELAGI NOMBOR_BOLA > -1 MULA_SELAGI\n4.   OUTPUT NOMBOR_BOLA\n5.   INPUT NOMBOR_BOLA\n6. TAMAT_SELAGI\n7. TAMAT",
        accept: ["528"],
        inputMode: "numeric",
        placeholder: "Digit output bercantum",
        traps: [
          { answer: "528-1", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "5286", misconception: "mc-f4-1a-selection-vs-loop" },
          { answer: "52", misconception: "mc-f4-1a-loop-off-by-one" },
        ],
        explanation:
          "5 (> -1, papar 5), 2 (> -1, papar 2), 8 (> -1, papar 8), kemudian input `-1` menyebabkan syarat `-1 > -1` menjadi Palsu lalu gelung tamat serta-merta sebelum `6` dibaca. Output ialah `528`.",
      },
      {
        id: "f4-1.2.5-q06",
        kind: "input",
        skill: "trace",
        prompt: "Diberi input `n = 4`, apakah nilai `hasil` yang dipaparkan pada baris 8?",
        code: "1. Mula\n2. INPUT n\n3. hasil = 1\n4. SELAGI n > 1 MULA_SELAGI\n5.   hasil = hasil * n\n6.   n = n - 1\n7. TAMAT_SELAGI\n8. PAPAR hasil\n9. Tamat",
        accept: ["24"],
        inputMode: "numeric",
        placeholder: "Nilai hasil",
        traps: [
          { answer: "10", misconception: "mc-f4-1a-wrong-operator" },
          { answer: "6", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "4", misconception: "mc-f4-1a-selection-vs-loop" },
        ],
        explanation:
          "Gelung mendarab nilai `n` secara menurun: `1 * 4 = 4` (n jadi 3) → `4 * 3 = 12` (n jadi 2) → `12 * 2 = 24` (n jadi 1, gelung berhenti). Output ialah `24`.",
      },
      {
        id: "f4-1.2.5-q07",
        kind: "input",
        skill: "trace",
        prompt: "Jika pengguna memasukkan `jejari = 10`, apakah output `ukur_lilit` yang dipaparkan?",
        code: "1. Mula\n2. PI = 3.142\n3. INPUT jejari\n4. ukur_lilit = 2 * PI * jejari\n5. OUTPUT ukur_lilit\n6. Tamat",
        accept: ["62.84"],
        inputMode: "numeric",
        placeholder: "Nilai ukur lilit",
        traps: [
          { answer: "314.2", misconception: "mc-f4-1a-logic-vs-runtime" },
          { answer: "31.42", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "`ukur_lilit = 2 * 3.142 * 10 = 62.84`.",
      },
      {
        id: "f4-1.2.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pemboleh ubah `z` berubah daripada `100` (baris 2) → `50` (baris 3) → `200` (baris 4) → `250` (baris 5), dan penyataan `PAPAR z` hanya dipanggil pada baris 6. Nilai manakah yang menjadi output algoritma?",
        options: [
          { id: "a", text: "250 sahaja, iaitu nilai `z` semasa `PAPAR z` dilaksanakan" },
          { id: "b", text: "Kesemua nilai 100, 50, 200 dan 250 dipaparkan serentak", misconception: "mc-f4-1a-ipo-confused" },
          { id: "c", text: "100 sahaja, kerana nilai pertama tidak boleh ditindih", misconception: "mc-f4-1a-trace-old-value" },
          { id: "d", text: "Tiada sebarang output kerana z telah diubah lebih daripada sekali" },
        ],
        answer: "a",
        explanation:
          "Output algoritma ditentukan oleh nilai semasa di dalam pemboleh ubah tepat pada baris penyataan `PAPAR` dilaksanakan, iaitu `250`.",
      },
      {
        id: "f4-1.2.5-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Bagaimanakah kesahihan dan ketepatan output sesuatu algoritma disahkan semasa pengujian?",
        options: [
          { id: "a", text: "Dengan membandingkan Output Diperoleh dengan Output Dijangka bagi beberapa input uji" },
          { id: "b", text: "Dengan menguji satu input sahaja, iaitu sifar, dan mengabaikan semua input yang lain" },
          { id: "c", text: "Dengan mengira bilangan baris dan perkataan di dalam pseudokod algoritma" },
          { id: "d", text: "Dengan memastikan tiada simbol kurungan digunakan dalam mana-mana formula" },
        ],
        answer: "a",
        explanation:
          "Satu-satunya cara mengesahkan ketepatan output algoritma adalah dengan membandingkan Output Diperoleh dengan Output Dijangka (hitungan manual) merentasi beberapa kes input uji.",
      },
      {
        id: "f4-1.2.5-q10",
        kind: "mcq",
        skill: "trace",
        prompt: "Jika pengguna memasukkan `jawapan = \"Palsu\"`, apakah paparan yang terhasil daripada algoritma berikut?",
        code: "1. MULA\n2. INPUT jawapan\n3. JIKA jawapan == \"Benar\" MULA_JIKA\n4.   OUTPUT \"Ambil baju dari ampaian.\"\n5.   OUTPUT \"Simpan dalam bakul.\"\n6. TAMAT_JIKA\n7. JIKA_TIDAK MULA_JIKA_TIDAK\n8.   OUTPUT \"Sidai baju di ampaian.\"\n9. TAMAT_JIKA_TIDAK\n10. TAMAT",
        options: [
          { id: "a", text: "Sidai baju di ampaian." },
          { id: "b", text: "Ambil baju dari ampaian. Simpan dalam bakul.", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "c", text: "Simpan dalam bakul. Sidai baju di ampaian.", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "d", text: "Tiada sebarang paparan pada skrin" },
        ],
        answer: "a",
        explanation:
          "Apabila `jawapan` ialah `\"Palsu\"`, ujian `jawapan == \"Benar\"` bernilai Palsu; blok `MULA_JIKA...TAMAT_JIKA` dilangkau dan hanya blok `JIKA_TIDAK` (`Sidai baju di ampaian.`) dipaparkan.",
      },
      {
        id: "f4-1.2.5-q11",
        kind: "mcq",
        skill: "trace",
        prompt: "Berapakah kali perkataan `Hebat` akan dipaparkan apabila algoritma di bawah dijalankan dengan input `x = 10`?",
        code: "1. MULA\n2. INPUT x\n3. SELAGI x < 5 MULA_SELAGI\n4.   OUTPUT \"Hebat\"\n5.   x = x + 1\n6. TAMAT_SELAGI\n7. OUTPUT \"Selesai\"\n8. TAMAT",
        options: [
          { id: "a", text: "0 kali (hanya 'Selesai' dipaparkan)" },
          { id: "b", text: "1 kali kerana blok SELAGI sentiasa jalan sekurang-kurangnya sekali", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "c", text: "5 kali", misconception: "mc-f4-1a-loop-off-by-one" },
          { id: "d", text: "Tak terhingga", misconception: "mc-f4-1a-logic-vs-runtime" },
        ],
        answer: "a",
        explanation:
          "Dengan `x = 10`, syarat `10 < 5` terus bernilai Palsu pada semakan pertama, maka blok di dalam `SELAGI` diabaikan sepenuhnya dan hanya `Selesai` dipaparkan.",
      },
      {
        id: "f4-1.2.5-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sebuah algoritma diuji dengan input `x = 0` dan `y = 0` untuk mencari hasil darab `x * y`, tetapi pengatur cara tersilap menulis `x + y`. Output Diperoleh (`0`) kebetulan sama dengan Output Dijangka (`0`). Apakah pengajaran penting daripada kes ini?",
        options: [
          { id: "a", text: "Pengujian perlu diulang dengan beberapa pasangan input uji yang berbeza" },
          { id: "b", text: "Satu ujian yang berjaya sudah memadai untuk membuktikan algoritma sempurna 100%" },
          { id: "c", text: "Nilai sifar tidak dibenarkan dalam mana-mana jadual surihan" },
          { id: "d", text: "Operasi tambah dan darab mempunyai fungsi yang sama dalam algoritma" },
        ],
        answer: "a",
        explanation:
          "Buku teks menegaskan bahawa walaupun Output Diperoleh menyamai Output Dijangka bagi satu input, langkah pengujian perlu diulangi dengan beberapa input uji berbeza bagi mengelakkan kebetulan palsu. Contohnya, dengan `x = 4` dan `y = 5`, Output Dijangka `20` tetapi Output Diperoleh `9`, lalu ralat itu terdedah.",
      },
      {
        id: "f4-1.2.5-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Lima kerja untuk menentukan sama ada output algoritma betul diberikan di bawah. Urutan manakah yang betul?",
        code: "P: Lukis jadual dan kesan nilai\nQ: Hitung keputusan dijangka\nR: Tentukan pemboleh ubah\nS: Bandingkan kedua-dua output\nT: Pilih data ujian",
        options: [
          { id: "a", text: "R → P → T → S → Q" },
          { id: "b", text: "T → S → R → P → Q" },
          { id: "c", text: "R → T → Q → P → S" },
          { id: "d", text: "Q → P → R → T → S" },
        ],
        answer: "c",
        explanation: "Tentukan pemboleh ubah, pilih data ujian, hitung keputusan dijangka secara manual, lukis jadual untuk mengesan nilai, dan akhirnya bandingkan output algoritma dengan output dijangka.",
      },
      {
        id: "f4-1.2.5-q14",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna memasukkan `harga = 45` dan `bil = 4`. Apakah output algoritma ini?",
        code: "1. Mula\n2. INPUT harga\n3. INPUT bil\n4. jumlah = harga * bil\n5. diskaun = jumlah * 0.10\n6. bayaran = jumlah - diskaun\n7. PAPAR bayaran\n8. Tamat",
        accept: ["162", "162.0", "162.00"],
        inputMode: "numeric",
        traps: [
          { answer: "18", misconception: "mc-f4-1b-discount-vs-net" },
        ],
        explanation: "`jumlah` = 45 * 4 = 180. `diskaun` = 180 * 0.10 = 18. `bayaran` = 180 - 18 = 162, dan nilai inilah yang dipaparkan pada baris 7.",
      },
      {
        id: "f4-1.2.5-q15",
        kind: "input",
        skill: "trace",
        prompt: "Algoritma ini menukar suhu Celsius kepada Fahrenheit. Hitung **output dijangka** bagi input `c = 25`.",
        code: "1. Mula\n2. INPUT c\n3. f = (c * 9 / 5) + 32\n4. PAPAR f\n5. Tamat",
        accept: ["77", "77.0"],
        inputMode: "numeric",
        explanation: "Kira kurungan dahulu: 25 * 9 = 225, kemudian 225 / 5 = 45. Selepas itu 45 + 32 = 77. Output algoritma sepatutnya sama dengan nilai yang dihitung secara manual ini.",
      },
      {
        id: "f4-1.2.5-q16",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna memasukkan nombor satu demi satu: `6`, `4`, `9`, `0`. Apakah output yang dipaparkan?",
        code: "1. Mula\n2. jumlah = 0\n3. INPUT nombor\n4. SELAGI nombor != 0 MULA_SELAGI\n5.    jumlah = jumlah + nombor\n6.    INPUT nombor\n7. TAMAT_SELAGI\n8. PAPAR jumlah\n9. Tamat",
        accept: ["19"],
        inputMode: "numeric",
        explanation: "Gelung berulang selagi nombor bukan 0: `jumlah` menjadi 6, 10, kemudian 19. Apabila 0 dimasukkan, syarat Palsu, gelung tamat dan 19 dipaparkan.",
      },
      {
        id: "f4-1.2.5-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Seorang penonton berumur 12 tahun menggunakan algoritma tiket wayang di bawah. Apakah output yang dipaparkan?",
        code: "1. Mula\n2. INPUT umur\n3. JIKA umur < 12 MULA_JIKA\n4.    OUTPUT \"Tiket kanak-kanak\"\n5. TAMAT_JIKA\n6. JIKA_TIDAK MULA_JIKA_TIDAK\n7.    OUTPUT \"Tiket dewasa\"\n8. TAMAT_JIKA_TIDAK\n9. OUTPUT \"Selamat menonton\"\n10. Tamat",
        options: [
          { id: "a", text: "Tiket dewasa, kemudian Selamat menonton" },
          { id: "b", text: "Tiket kanak-kanak, kemudian Selamat menonton", misconception: "mc-f4-1a-relational-operator" },
          { id: "c", text: "Tiket dewasa sahaja" },
          { id: "d", text: "Tiket kanak-kanak sahaja", misconception: "mc-f4-1a-relational-operator" },
        ],
        answer: "a",
        explanation: "12 tidak lebih kecil daripada 12, jadi `umur < 12` Palsu dan blok `JIKA_TIDAK` dilaksanakan. Baris 9 berada di luar kedua-dua blok, jadi baris itu sentiasa dilaksanakan.",
      },
      {
        id: "f4-1.2.5-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Algoritma ini mempunyai dua baris `PAPAR`. Apakah dua nilai yang dipaparkan, mengikut urutan?",
        code: "1. Mula\n2. x = 5\n3. PAPAR x\n4. x = x * 3\n5. PAPAR x\n6. Tamat",
        options: [
          { id: "a", text: "15, kemudian 15" },
          { id: "b", text: "5, kemudian 5", misconception: "mc-f4-1a-trace-old-value" },
          { id: "c", text: "15, kemudian 5" },
          { id: "d", text: "5, kemudian 15" },
        ],
        answer: "d",
        explanation: "Output bergantung kepada nilai `x` **semasa** `PAPAR` dilaksanakan. Pada baris 3, `x` ialah 5. Pada baris 5, `x` sudah menjadi 5 * 3 = 15.",
      },
      {
        id: "f4-1.2.5-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah semua nombor yang dipaparkan oleh algoritma di bawah?",
        code: "1. Mula\n2. i = 2\n3. SELAGI i <= 8 MULA_SELAGI\n4.    PAPAR i\n5.    i = i + 2\n6. TAMAT_SELAGI\n7. Tamat",
        options: [
          { id: "a", text: "2, 4, 6", misconception: "mc-f4-1a-loop-off-by-one" },
          { id: "b", text: "2, 4, 6, 8, 10", misconception: "mc-f4-1a-loop-off-by-one" },
          { id: "c", text: "2, 4, 6, 8" },
          { id: "d", text: "4, 6, 8, 10" },
        ],
        answer: "c",
        explanation: "`i` dipaparkan sebelum ditambah 2, jadi paparan bermula dengan 2. Apabila `i` ialah 8, `8 <= 8` masih Benar. Apabila `i` menjadi 10, syarat Palsu dan gelung berhenti.",
      },
      {
        id: "f4-1.2.5-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Peraturan: umur minimum untuk lesen ialah 17 tahun. Pengatur cara menulis syarat `umur > 17` yang salah. Input uji manakah yang akan menunjukkan output algoritma **berbeza** daripada output dijangka?",
        options: [
          { id: "a", text: "15" },
          { id: "b", text: "17" },
          { id: "c", text: "18" },
          { id: "d", text: "30" },
        ],
        answer: "b",
        explanation: "Bagi 17, output dijangka ialah layak, tetapi `17 > 17` Palsu, jadi algoritma memberikan tidak layak. Bagi 15, 18 dan 30, kedua-dua output sama, maka ralat itu tidak kelihatan. Sebab itulah beberapa input yang berbeza perlu diuji.",
      },
    ],
  },

  // =========================================================================
  // 10. f4-1.2.6 — Menterjemah Algoritma ke dalam Bahasa Pengaturcaraan Java
  // =========================================================================
  {
    id: "f4-1.2.6",
    code: "1.2.6",
    title: "Menterjemah Algoritma ke dalam Bahasa Pengaturcaraan Java",
    titleMs: "Terjemahan Algoritma ke dalam Bahasa Pengaturcaraan",
    game: "code-complete",
    objective:
      "Menterjemahkan setiap baris pseudokod atau carta alir kepada penyataan bahasa pengaturcaraan Java yang lengkap dan bebas ralat sintaks.",
    draw: 9,
    items: [
      {
        id: "f4-1.2.6-q01",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan tempat kosong `____` untuk menterjemah penyataan algoritma `PAPAR \"Hello \" + nama` kepada kod paparan Java dengan baris baharu.",
        code: "// Algoritma: PAPAR \"Hello \" + nama\nSystem.out.____(\"Hello \" + nama);",
        accept: ["println"],
        inputMode: "text",
        placeholder: "Kaedah paparan Java",
        traps: [
          { answer: "papar", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { answer: "output", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { answer: "nextLine", misconception: "mc-f4-1a-scanner-io" },
        ],
        explanation:
          "Penyataan algoritma `PAPAR` diterjemahkan kepada `System.out.println(...)` dalam Java untuk mencetak teks berserta baris baharu.",
      },
      {
        id: "f4-1.2.6-q02",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Dalam Contoh 20 buku teks, baris algoritma `Mula` diterjemahkan kepada kepala kaedah utama Java. Isi kata kunci yang tertinggal pada `____`.",
        code: "public static ____ main(String[] args) {",
        accept: ["void"],
        inputMode: "text",
        placeholder: "Kata kunci Java",
        traps: [
          { answer: "int", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "mula", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { answer: "class", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Titik mula pelaksanaan atur cara Java ditulis sebagai `public static void main(String[] args) {`.",
      },
      {
        id: "f4-1.2.6-q03",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Terjemahkan baris algoritma `INPUT nama` (sebaris teks penuh) kepada panggilan kaedah `Scanner` Java dengan mengisi tempat kosong `____`.",
        code: "String nama = new java.util.Scanner(System.in).____();",
        accept: ["nextLine", "nextLine()"],
        inputMode: "text",
        placeholder: "Kaedah Scanner untuk sebaris teks",
        traps: [
          { answer: "nextInt", misconception: "mc-f4-1a-scanner-io" },
          { answer: "nextDouble", misconception: "mc-f4-1a-scanner-io" },
          { answer: "input", misconception: "mc-f4-1a-syntax-in-algorithm" },
        ],
        explanation:
          "Mengikut Contoh 20 buku teks, `INPUT nama` diterjemahkan kepada `String nama = new java.util.Scanner(System.in).nextLine();` bagi membaca sebaris rentetan teks.",
      },
      {
        id: "f4-1.2.6-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Setiap penyataan arahan dalam Java wajib diakhiri dengan satu simbol tanda baca supaya tidak berlaku ralat sintaks. Taipkan simbol tersebut.",
        code: "int umur = 16____",
        accept: [";"],
        inputMode: "text",
        placeholder: "Simbol penamat penyataan",
        traps: [
          { answer: ":", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: ".", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: ",", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Dalam bahasa pengaturcaraan Java, setiap penyataan umpukan, pengisytiharan atau paparan diakhiri dengan koma bertitik (`;`).",
      },
      {
        id: "f4-1.2.6-q05",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Terjemahkan struktur kawalan pilihan algoritma `JIKA umur >= 17 MULA_JIKA` kepada kata kunci syarat dalam Java pada ruangan `____`.",
        code: "____ (umur >= 17) {\n    System.out.println(\"Anda boleh pohon lesen.\");\n}",
        accept: ["if"],
        inputMode: "text",
        placeholder: "Kata kunci pilihan Java",
        traps: [
          { answer: "jika", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { answer: "while", misconception: "mc-f4-1a-selection-vs-loop" },
          { answer: "else", misconception: "mc-f4-1a-selection-vs-loop" },
        ],
        explanation:
          "Kata kunci pseudokod `JIKA <syarat> MULA_JIKA` diterjemahkan kepada `if (<syarat>) {` dalam bahasa pengaturcaraan Java.",
      },
      {
        id: "f4-1.2.6-q06",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Terjemahkan kata kunci pengulangan pseudokod `SELAGI pembilang < 5 MULA_SELAGI` kepada kata kunci gelung Java pada ruangan `____`.",
        code: "____ (pembilang < 5) {\n    System.out.println(\"Saya hadir ke sekolah.\");\n    pembilang = pembilang + 1;\n}",
        accept: ["while"],
        inputMode: "text",
        placeholder: "Kata kunci gelung Java",
        traps: [
          { answer: "selagi", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { answer: "if", misconception: "mc-f4-1a-selection-vs-loop" },
          { answer: "switch", misconception: "mc-f4-1a-selection-vs-loop" },
        ],
        explanation:
          "Struktur kawalan pengulangan `SELAGI <syarat> MULA_SELAGI` sepadan dengan gelung `while (<syarat>) {` dalam Java.",
      },
      {
        id: "f4-1.2.6-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah buku teks menyatakan bahawa sesuatu algoritma bersifat 'universal'?",
        options: [
          { id: "a", text: "Ia tidak bersandarkan satu bahasa dan boleh diterjemahkan ke Java, Python atau C#" },
          { id: "b", text: "Algoritma boleh terus dijalankan oleh CPU tanpa perlu diterjemahkan ke kod komputer", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Semua bahasa pengaturcaraan di dunia wajib menggunakan sintaks koma bertitik yang sama", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "Algoritma hanya boleh ditulis dalam bahasa Inggeris sahaja" },
        ],
        answer: "a",
        explanation:
          "Algoritma mewakili logik penyelesaian secara bebas bahasa; oleh itu satu algoritma yang sama boleh ditukar kepada kod Java, Python, C#, Visual Basic dan lain-lain.",
      },
      {
        id: "f4-1.2.6-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara baris kod Java berikut, yang manakah merupakan terjemahan yang TEPAT bagi baris algoritma `luas = PI * jejari * jejari`?",
        options: [
          { id: "a", text: "double luas = PI * jejari * jejari;" },
          { id: "b", text: "PI * jejari * jejari = luas;", misconception: "mc-f4-1a-assignment-direction" },
          { id: "c", text: "double luas = PI x jejari x jejari;", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "PAPAR luas = PI * jejari * jejari", misconception: "mc-f4-1a-syntax-in-algorithm" },
        ],
        answer: "a",
        explanation:
          "Dalam Java, pemboleh ubah berserta jenis datanya berada di sebelah kiri `=`, pendaraban menggunakan simbol asterik `*`, dan penyataan diakhiri dengan `;`.",
      },
      {
        id: "f4-1.2.6-q09",
        kind: "mcq",
        skill: "apply",
        prompt: "Apakah padanan terjemahan simbol penutup `Tamat` dalam Contoh 20 bagi kaedah `main` Java?",
        options: [
          { id: "a", text: "Pendakap kerinting penutup `}`" },
          { id: "b", text: "Perkataan `TAMAT;` di dalam kod Java", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Simbol komen `// Tamat Kelas` sahaja tanpa pendakap", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "Penyataan `Scanner.closeProgram();`" },
        ],
        answer: "a",
        explanation:
          "Blok `public static void main(String[] args) {` yang mewakili `Mula` ditutup dengan pendakap kerinting penutup `}` bagi mewakili `Tamat`.",
      },
      {
        id: "f4-1.2.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java berikut mengikut terjemahan algoritma Contoh 20 untuk meminta nama pengguna dan memaparkan ucapan sapaan.",
        steps: [
          { id: "s1", text: "public static void main(String[] args) {" },
          { id: "s2", text: "  System.out.print(\"Masukkan nama pengguna: \");" },
          { id: "s3", text: "  String nama = new java.util.Scanner(System.in).nextLine();" },
          { id: "s4", text: "  System.out.println(\"Hello \" + nama);" },
          { id: "s5", text: "} // penutup main" },
        ],
        misconception: "mc-f4-1a-ipo-confused",
        explanation:
          "Terjemahan mematuhi urutan algoritma: buka blok `main`, papar gesaan nama, baca input pengguna ke dalam `nama`, papar ucapan `Hello ` + `nama`, dan tutup blok `main`.",
      },
      {
        id: "f4-1.2.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun terjemahan kod Java bagi algoritma yang mengumpukkan mesej `\"Hello Malaysia\"` ke dalam pemboleh ubah `x` dan memaparkannya (Rajah 1.2).",
        steps: [
          { id: "s1", text: "public class HelloMalaysia {" },
          { id: "s2", text: "  public static void main(String[] args) {" },
          { id: "s3", text: "    String x;" },
          { id: "s4", text: "    x = \"Hello Malaysia\";" },
          { id: "s5", text: "    System.out.println(x);" },
          { id: "s6", text: "  } } // tamat kaedah main dan kelas" },
        ],
        misconception: "mc-f4-1a-java-syntax-literal",
        explanation:
          "Rajah 1.2 menunjukkan struktur asas kelas Java `HelloMalaysia`, kaedah `main`, pengisytiharan `String x;`, umpukan `x = \"Hello Malaysia\";`, paparan `System.out.println(x);`, dan dua pendakap `} }` yang menutup kaedah `main` serta kelas.",
      },
      {
        id: "f4-1.2.6-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Algoritma boleh diterjemahkan ke dalam pelbagai bahasa. Senarai manakah mengandungi **bahasa pengaturcaraan** sahaja?",
        options: [
          { id: "a", text: "Visual Basic, Java, C#" },
          { id: "b", text: "Java, pseudokod, C#" },
          { id: "c", text: "Carta alir, Visual Basic, Java" },
          { id: "d", text: "C#, algoritma, Visual Basic" },
        ],
        answer: "a",
        explanation: "Visual Basic (VB), Java dan C# ialah bahasa pengaturcaraan yang sering digunakan. Pseudokod dan carta alir pula ialah cara mewakili algoritma, bukan bahasa pengaturcaraan.",
      },
      {
        id: "f4-1.2.6-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Selain Java, terdapat banyak bahasa pengaturcaraan yang popular. Antara yang berikut, yang manakah **BUKAN** bahasa pengaturcaraan?",
        options: [
          { id: "a", text: "Ruby" },
          { id: "b", text: "Perl" },
          { id: "c", text: "Logo" },
          { id: "d", text: "PERT" },
        ],
        answer: "d",
        explanation: "Ruby, Perl dan Logo ialah bahasa pengaturcaraan yang popular. PERT pula ialah carta, iaitu alat pengurusan projek untuk menunjukkan urutan tugas.",
      },
      {
        id: "f4-1.2.6-q14",
        kind: "input",
        skill: "apply",
        prompt: "Baris algoritma `Mula` diterjemahkan kepada baris Java di bawah. Taip nama kaedah yang tertinggal pada `____`.",
        code: "public static void ____(String[] args){",
        accept: ["main"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Satu perkataan",
        explanation: "`Mula` menjadi `public static void main(String[] args){`. Kaedah `main` ialah tempat atur cara Java mula dilaksanakan.",
      },
      {
        id: "f4-1.2.6-q15",
        kind: "input",
        skill: "apply",
        prompt: "Baris algoritma `INPUT nama` membaca teks yang ditaip oleh pengguna. Taip jenis data Java yang tertinggal pada `____`.",
        code: "____ nama = new java.util.Scanner(System.in).nextLine();",
        accept: ["String"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Jenis data",
        traps: [
          { answer: "string", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "char", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "`nama` menyimpan teks, jadi jenis datanya ialah `String`. Java membezakan huruf besar dan kecil, maka `string` dengan huruf kecil dianggap salah.",
      },
      {
        id: "f4-1.2.6-q16",
        kind: "input",
        skill: "apply",
        prompt: "Terjemahkan `PAPAR \"Selamat datang \", nama` kepada Java. Taip simbol yang menyambungkan teks dengan pemboleh ubah pada `____`.",
        code: "System.out.println(\"Selamat datang \" ____ nama);",
        accept: ["+"],
        inputMode: "text",
        placeholder: "Satu simbol",
        explanation: "Dalam pseudokod, tanda koma memisahkan perkara yang dipaparkan. Dalam Java, teks dan pemboleh ubah disambungkan dengan simbol `+`, contohnya `\"Hello \" + nama`.",
      },
      {
        id: "f4-1.2.6-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Baris Java di bawah ialah terjemahan bagi baris algoritma yang mana?",
        code: "String bandar = new java.util.Scanner(System.in).nextLine();",
        options: [
          { id: "a", text: "PAPAR bandar" },
          { id: "b", text: "INPUT bandar" },
          { id: "c", text: "Mula" },
          { id: "d", text: "bandar = \"Scanner\"" },
        ],
        answer: "b",
        explanation: "`Scanner(System.in)` membaca teks daripada papan kekunci dan menyimpannya dalam `bandar`. Inilah tugas baris `INPUT bandar` dalam algoritma.",
      },
      {
        id: "f4-1.2.6-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Kod Java manakah yang betul untuk baris algoritma `PAPAR \"Masukkan kelas:\"`?",
        options: [
          { id: "a", text: "System.in.print(\"Masukkan kelas:\");", misconception: "mc-f4-1a-scanner-io" },
          { id: "b", text: "print.System.out(\"Masukkan kelas:\");" },
          { id: "c", text: "PAPAR.out.print(\"Masukkan kelas:\");" },
          { id: "d", text: "System.out.print(\"Masukkan kelas:\");" },
        ],
        answer: "d",
        explanation: "`PAPAR` diterjemahkan kepada `System.out.print(...)` atau `System.out.println(...)`. `System.in` pula digunakan untuk membaca input daripada papan kekunci.",
      },
      {
        id: "f4-1.2.6-q19",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod Java supaya menjadi terjemahan algoritma di bawah.",
        code: "1. Mula\n2. PAPAR \"Bandar asal: \"\n3. INPUT bandar\n4. PAPAR \"Anda dari \", bandar\n5. Tamat",
        steps: [
          { id: "s1", text: "public static void main(String[] args){" },
          { id: "s2", text: "    System.out.print(\"Bandar asal: \");" },
          { id: "s3", text: "    String bandar = new java.util.Scanner(System.in).nextLine();" },
          { id: "s4", text: "    System.out.println(\"Anda dari \" + bandar);" },
          { id: "s5", text: "}" },
        ],
        explanation: "Setiap baris algoritma ditukar satu demi satu: `Mula` kepada `main`, `PAPAR` kepada `System.out`, `INPUT` kepada `Scanner`, dan `Tamat` kepada pendakap penutup `}`.",
      },
    ],
  },

  // =========================================================================
  // 11. f4-1.2 — BOSS: Cabaran Penguasaan 1.2: Algoritma
  // =========================================================================
  {
    id: "f4-1.2",
    code: "1.2",
    title: "Cabaran Penguasaan 1.2: Algoritma",
    titleMs: "Cabaran Penguasaan 1.2: Algoritma",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai analisis IPO, pembinaan pseudokod & carta alir struktur kawalan, penyahpepijatan ralat algoritma, jadual surihan, ramalan output, dan terjemahan ke Java.",
    draw: 9,
    items: [
      {
        id: "f4-1.2-b01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap konsep dalam subtopik Algoritma dengan keterangannya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Desk-checking (Semakan meja)",
            right: "Teknik menguji logik algoritma secara manual menggunakan kertas dan pensel sebelum pengekodan",
          },
          {
            id: "p2",
            left: "Ralat logik",
            right: "Ralat berpunca daripada algoritma seperti formula salah atau output tidak lengkap",
          },
          {
            id: "p3",
            left: "Ralat sintaks",
            right: "Ralat kecuaian tatabahasa bahasa pengaturcaraan yang dikesan oleh pengkompil",
          },
          {
            id: "p4",
            left: "Ralat masa larian",
            right: "Ralat semasa atur cara dijalankan seperti pembahagian sifar atau gelung tak terhingga",
          },
        ],
        explanation:
          "Membezakan semakan meja, ralat logik, ralat sintaks dan ralat masa larian membantu pengatur cara mencegah pepijat sejak peringkat reka bentuk algoritma.",
      },
      {
        id: "f4-1.2-b02",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan petikan algoritma berikut mengikut tiga struktur kawalan pengaturcaraan.",
        buckets: [
          { id: "urutan", label: "Struktur Kawalan Urutan" },
          { id: "pilihan", label: "Struktur Kawalan Pilihan" },
          { id: "ulangan", label: "Struktur Kawalan Pengulangan" },
        ],
        cards: [
          { id: "c1", text: "INPUT panjang → INPUT lebar → luas = panjang * lebar → PAPAR luas", bucket: "urutan" },
          { id: "c2", text: "tahun_lahir = 2010 → umur = 2026 - tahun_lahir → OUTPUT umur", bucket: "urutan" },
          { id: "c3", text: "JIKA kos_kereta < harga_tiket_bas MULA_JIKA ... JIKA_TIDAK ...", bucket: "pilihan", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "c4", text: "JIKA nombor % 2 == 0 MULA_JIKA OUTPUT \"Genap\" TAMAT_JIKA", bucket: "pilihan", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "c5", text: "SELAGI kiraan < 5 MULA_SELAGI INPUT nombor ... TAMAT_SELAGI", bucket: "ulangan", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "c6", text: "Anak panah Benar daripada rombus syarat berpatah balik ke atas nod syarat", bucket: "ulangan", misconception: "mc-f4-1a-selection-vs-loop" },
        ],
        explanation:
          "Urutan melaksanakan penyataan secara linear satu demi satu, Pilihan mencabang mengikut syarat JIKA, dan Pengulangan mengulang blok SELAGI syarat masih Benar.",
      },
      {
        id: "f4-1.2-b03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod untuk menerima dan menjumlahkan 5 nombor menggunakan struktur kawalan pengulangan, kemudian memaparkan puratanya (Latihan Formatif 1.2 Soalan 8).",
        steps: [
          { id: "s1", text: "MULA" },
          { id: "s2", text: "jumlah = 0, bil = 0" },
          { id: "s3", text: "SELAGI bil < 5 MULA_SELAGI" },
          { id: "s4", text: "  INPUT nombor" },
          { id: "s5", text: "  jumlah = jumlah + nombor" },
          { id: "s6", text: "  bil = bil + 1" },
          { id: "s7", text: "TAMAT_SELAGI" },
          { id: "s8", text: "purata = jumlah / 5" },
          { id: "s9", text: "PAPAR purata DAN TAMAT" },
        ],
        altOrders: [
          ["s1", "s2", "s3", "s6", "s4", "s5", "s7", "s8", "s9"],
          ["s1", "s2", "s3", "s4", "s6", "s5", "s7", "s8", "s9"],
        ],
        misconception: "mc-f4-1a-selection-vs-loop",
        explanation:
          "Pemboleh ubah `jumlah` dan `bil` dimulakan dengan 0 sebelum gelung `SELAGI bil < 5`. Di dalam gelung, `INPUT nombor` mesti mendahului `jumlah = jumlah + nombor`, manakala `bil = bil + 1` boleh diletakkan di mana-mana dalam badan gelung kerana `bil` hanya diuji pada syarat SELAGI. Selepas 5 pusingan, `purata = jumlah / 5` dikira dan dipaparkan.",
      },
      {
        id: "f4-1.2-b04",
        kind: "order",
        skill: "understand",
        prompt: "Susun empat langkah sistematik pengujian algoritma (desk-checking) mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Kenal pasti Output Dijangka melalui pengiraan manual tanpa algoritma" },
          { id: "s2", text: "Tentukan Output Diperoleh dengan menjejak jadual tahap algoritma menggunakan input uji" },
          { id: "s3", text: "Bandingkan Output Diperoleh dengan Output Dijangka" },
          { id: "s4", text: "Analisis punca percanggahan dan baiki ralat dalam algoritma" },
        ],
        misconception: "mc-f4-1a-logic-vs-runtime",
        explanation:
          "Pengujian algoritma bermula dengan menentukan Output Dijangka, menjejak Output Diperoleh, membandingkan kedua-duanya, dan membaiki algoritma jika berbeza.",
      },
      {
        id: "f4-1.2-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini bertujuan menghitung luas bersih dinding sebuah bilik untuk dicat (tidak termasuk keluasan sebuah tingkap), tetapi kos cat yang diperoleh menjadi terlalu mahal. Tekan baris yang mempunyai ralat logik.",
        lines: [
          "MULA",
          "INPUT luas_dinding",
          "INPUT luas_tingkap",
          "INPUT kos_sekaki",
          "luas_dicat = luas_dinding + luas_tingkap",
          "jumlah_kos = luas_dicat * kos_sekaki",
          "PAPAR jumlah_kos",
          "TAMAT",
        ],
        answer: 4,
        lineTraps: {
          "5": "mc-f4-1a-operator-precedence",
        },
        explanation:
          "Tingkap tidak dicat, maka keluasannya mesti ditolak daripada dinding: `luas_dicat = luas_dinding - luas_tingkap`, bukannya ditambah (`+`).",
      },
      {
        id: "f4-1.2-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Algoritma ini membandingkan kos memandu kereta dengan harga tiket bas dari Kemaman ke Kuantan, tetapi mesej cadangannya terbalik! Tekan baris syarat yang tersilap operator hubungan.",
        lines: [
          "MULA",
          "INPUT jarak_km, kos_petrol_sekm, harga_tiket_bas",
          "kos_kereta = jarak_km * kos_petrol_sekm",
          "JIKA kos_kereta > harga_tiket_bas MULA_JIKA",
          "  PAPAR \"Memandu kereta lebih menjimatkan\"",
          "TAMAT_JIKA",
          "JIKA_TIDAK MULA_JIKA_TIDAK",
          "  PAPAR \"Menaiki bas lebih menjimatkan\"",
          "TAMAT_JIKA_TIDAK",
          "TAMAT",
        ],
        answer: 3,
        lineTraps: {
          "2": "mc-f4-1a-logic-vs-runtime",
        },
        explanation:
          "Memandu kereta lebih menjimatkan hanya apabila `kos_kereta < harga_tiket_bas`. Penggunaan operator `>` menyebabkan cadangan memandu kereta keluar apabila kos kereta lebih mahal.",
      },
      {
        id: "f4-1.2-b07",
        kind: "input",
        skill: "trace",
        prompt: "Jejak algoritma di bawah dengan teliti. Apakah nilai akhir yang dipaparkan pada baris 7?",
        code: "1. Mula\n2. m = 40\n3. m = m / 4\n4. m = m + 15\n5. m = m * 2\n6. m = m - 8\n7. PAPAR m\n8. Tamat",
        accept: ["42"],
        inputMode: "numeric",
        placeholder: "Output m",
        traps: [
          { answer: "50", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "25", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Baris 2: 40 → Baris 3: 40/4 = 10 → Baris 4: 10+15 = 25 → Baris 5: 25*2 = 50 → Baris 6: 50-8 = 42 → Baris 7 memaparkan `42`.",
      },
      {
        id: "f4-1.2-b08",
        kind: "input",
        skill: "trace",
        prompt:
          "Jika input `bil_tiket = 4` dimasukkan untuk pembelian tiket Zoo Taiping secara dalam talian, berapakah `jumlah_bayar` yang dipaparkan?",
        code: "1. MULA\n2. harga_sekeping = 15\n3. INPUT bil_tiket\n4. jumlah = bil_tiket * harga_sekeping\n5. JIKA jumlah >= 50 MULA_JIKA\n6.   potongan = 10\n7. TAMAT_JIKA\n8. JIKA_TIDAK MULA_JIKA_TIDAK\n9.   potongan = 0\n10. TAMAT_JIKA_TIDAK\n11. jumlah_bayar = jumlah - potongan\n12. PAPAR jumlah_bayar\n13. TAMAT",
        accept: ["50"],
        inputMode: "numeric",
        placeholder: "Nilai jumlah_bayar",
        traps: [
          { answer: "60", misconception: "mc-f4-1a-relational-operator" },
          { answer: "10", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation:
          "`jumlah = 4 * 15 = 60`. Oleh sebab `60 >= 50` adalah Benar, `potongan = 10`. Maka `jumlah_bayar = 60 - 10 = 50`.",
      },
      {
        id: "f4-1.2-b09",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan kod Java pada ruangan `____` untuk menterjemah penyataan `PAPAR \"Jumlah: \" + jumlah` tanpa menukar baris selepas cetakan.",
        code: "System.____.print(\"Jumlah: \" + jumlah);",
        accept: ["out"],
        inputMode: "text",
        placeholder: "Objek aliran output Java",
        traps: [
          { answer: "in", misconception: "mc-f4-1a-scanner-io" },
          { answer: "scanner", misconception: "mc-f4-1a-scanner-io" },
        ],
        explanation:
          "`System.out` ialah aliran output piawai Java untuk memaparkan teks ke skrin konsol, manakala `System.in` digunakan untuk aliran input papan kekunci.",
      },
      {
        id: "f4-1.2-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa menyemak kecekapan algoritma, anda mendapati syarat dalam struktur kawalan pilihan `JIKA` sentiasa menghasilkan keputusan 'Benar' sahaja sepanjang masa bagi apa-apa input sekalipun. Apakah pembaikan yang disarankan oleh buku teks?",
        options: [
          { id: "a", text: "Buang cabang yang tidak pernah dicapai dan tukar kepada struktur kawalan urutan" },
          { id: "b", text: "Tambah lima lagi blok JIKA_TIDAK secara bertindih supaya kod menjadi lebih panjang" },
          { id: "c", text: "Tukar struktur pilihan tersebut kepada gelung SELAGI supaya berulang tanpa henti", misconception: "mc-f4-1a-selection-vs-loop" },
          { id: "d", text: "Biarkan penyataan yang tidak digunakan kerana ia mempercepat pelaksanaan CPU" },
        ],
        answer: "a",
        explanation:
          "Mengikut panduan membaiki algoritma tidak efisien, penyataan tidak digunakan harus dibuang; jika syarat pilihan sentiasa Benar (atau sentiasa Palsu), cabang berlebihan dibuang dan ditukar kepada struktur kawalan urutan.",
      },
      {
        id: "f4-1.2-b11",
        kind: "mcq",
        skill: "understand",
        prompt: "Tentukan penyataan yang BENAR berdasarkan Latihan Formatif 1.2 dalam buku teks.",
        options: [
          { id: "a", text: "Ralat logik berpunca daripada ralat algoritma serta kegagalan memenuhi kriteria reka bentuk" },
          { id: "b", text: "Pengujian algoritma hanya dibuat selepas kesemua kod Java siap ditulis dan dikompil", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "c", text: "Ralat sintaks berpunca secara langsung daripada ralat algoritma dalam carta alir", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "d", text: "Simbol rombus digunakan untuk mewakili permulaan dan penamat algoritma", misconception: "mc-f4-1a-flowchart-symbols" },
        ],
        answer: "a",
        explanation:
          "Pengujian algoritma dibuat sebelum kod Java ditulis; ralat sintaks TIDAK berpunca daripada algoritma, sebaliknya ralat logik berpunca daripada ralat algoritma termasuk kegagalan memenuhi kriteria.",
      },
      {
        id: "f4-1.2-b12",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap ralat algoritma dengan cara membaikinya.",
        pairs: [
          { id: "p1", left: "Susah faham", right: "Gunakan bahasa yang mudah, ringkas dan konsisten" },
          { id: "p2", left: "Tidak lengkap", right: "Tambah baris pseudokod untuk fungsi yang tertinggal" },
          { id: "p3", left: "Tidak efisien", right: "Buang penyataan yang tidak digunakan langsung" },
          { id: "p4", left: "Tidak penuhi kriteria", right: "Semak ungkapan, urutan baris dan umpukan nilai" },
        ],
        explanation: "Kenal pasti jenis ralat dahulu, kemudian pilih pembaikannya. Contohnya, output diperoleh yang berlainan daripada output dijangka menunjukkan algoritma tidak memenuhi kriteria.",
      },
      {
        id: "f4-1.2-b13",
        kind: "order",
        skill: "understand",
        prompt: "Susun kerja menghasilkan sebuah algoritma mengikut urutan dalam buku teks.",
        steps: [
          { id: "s1", text: "Mengenal pasti input, matlamat proses dan output masalah" },
          { id: "s2", text: "Menulis arahan umum untuk memproses input kepada output" },
          { id: "s3", text: "Menilai sama ada setiap arahan umum itu jelas dan boleh dilaksanakan" },
          { id: "s4", text: "Menghalusi arahan umum yang masih kurang jelas" },
          { id: "s5", text: "Memastikan arahan terakhir menghasilkan output yang dikehendaki" },
        ],
        explanation: "Masalah dianalisis dahulu, arahan umum ditulis, kejelasannya dinilai, dan arahan yang kurang jelas dihalusi. Arahan terakhir menghasilkan output, iaitu batasan algoritma.",
      },
      {
        id: "f4-1.2-b14",
        kind: "bug",
        skill: "debug",
        prompt: "Algoritma ini sepatutnya membaca 3 markah, tetapi berhenti selepas 2 markah sahaja. Nilai mula `bil = 1` adalah betul. Tekan baris yang mengandungi ralat.",
        lines: [
          "MULA",
          "jumlah = 0",
          "bil = 1",
          "SELAGI bil < 3 MULA_SELAGI",
          "    INPUT markah",
          "    jumlah = jumlah + markah",
          "    bil = bil + 1",
          "TAMAT_SELAGI",
          "PAPAR jumlah",
          "TAMAT",
        ],
        answer: 3,
        explanation: "Dengan `bil` bermula pada 1, syarat `bil < 3` Benar bagi 1 dan 2 sahaja. Syarat yang betul ialah `bil <= 3` supaya blok diulang tiga kali.",
      },
      {
        id: "f4-1.2-b15",
        kind: "input",
        skill: "trace",
        prompt: "Seorang pemain mendapat mata melalui algoritma di bawah. Apakah nilai yang dipaparkan pada baris 11?",
        code: "1. Mula\n2. bil = 1\n3. mata = 0\n4. SELAGI bil <= 3 MULA_SELAGI\n5.    mata = mata + 5\n6.    bil = bil + 1\n7. TAMAT_SELAGI\n8. JIKA mata > 12 MULA_JIKA\n9.    mata = mata + 10\n10. TAMAT_JIKA\n11. PAPAR mata\n12. Tamat",
        accept: ["25"],
        inputMode: "numeric",
        traps: [
          { answer: "20", misconception: "mc-f4-1a-loop-off-by-one" },
          { answer: "10", misconception: "mc-f4-1a-loop-off-by-one" },
        ],
        explanation: "Gelung berulang tiga kali, jadi `mata` = 5 + 5 + 5 = 15. Oleh sebab 15 > 12 Benar, bonus 10 ditambah dan `mata` menjadi 25.",
      },
      {
        id: "f4-1.2-b16",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA penyataan yang betul tentang **pseudokod**.",
        options: [
          { id: "a", text: "Boleh dilaksanakan terus oleh komputer" },
          { id: "b", text: "Ditulis dalam bahasa pertuturan manusia" },
          { id: "c", text: "Setiap arahan diletakkan pada baris baharu yang bernombor" },
          { id: "d", text: "Menggunakan simbol grafik bagi setiap arahan", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "e", text: "Bukan bahasa pengaturcaraan komputer" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Pseudokod ditulis dalam bahasa pertuturan dan bernombor, tetapi bukan bahasa pengaturcaraan. Simbol grafik digunakan dalam carta alir.",
      },
      {
        id: "f4-1.2-b17",
        kind: "sort",
        skill: "analyse",
        prompt: "Asingkan situasi berikut mengikut jenis ralat atur cara.",
        buckets: [
          { id: "sin", label: "Ralat sintaks" },
          { id: "log", label: "Ralat logik" },
          { id: "lar", label: "Ralat masa larian" },
        ],
        cards: [
          { id: "c1", text: "Kompiler melaporkan tanda `;` tertinggal", bucket: "sin", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "c2", text: "Kata kunci `public` ditulis sebagai `pulbic`", bucket: "sin", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "c3", text: "Dua output diperlukan, tetapi hanya satu dipaparkan", bucket: "log", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "c4", text: "Keluasan dihitung menggunakan formula ukur lilit", bucket: "log", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "c5", text: "Atur cara membahagikan nombor dengan sifar", bucket: "lar", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "c6", text: "Atur cara menjadi tidak responsif semasa dijalankan", bucket: "lar", misconception: "mc-f4-1b-error-type-confusion" },
        ],
        explanation: "Ralat sintaks dikesan oleh kompiler. Ralat logik memberikan fungsi atau output yang salah. Ralat masa larian timbul semasa atur cara dijalankan.",
      },
      {
        id: "f4-1.2-b18",
        kind: "match",
        skill: "apply",
        prompt: "Aishah melukis carta alir. Padankan setiap kandungan dengan bentuk nod yang perlu dilukis.",
        pairs: [
          { id: "p1", left: "INPUT harga", right: "Segi empat selari", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "p2", left: "jumlah = harga * 2", right: "Segi empat tepat", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "p3", left: "harga > 100 ?", right: "Rombus", misconception: "mc-f4-1a-flowchart-symbols" },
          { id: "p4", left: "Sambungan ke bahagian carta alir yang terpisah", right: "Bulatan kecil", misconception: "mc-f4-1a-flowchart-symbols" },
        ],
        explanation: "Input dan output menggunakan segi empat selari, pengiraan menggunakan segi empat tepat, syarat menggunakan rombus, dan bulatan kecil menyambungkan carta alir yang terpisah.",
      },
    ],
  },

  // =========================================================================
  // 12. f4-1.3.1 — Hubungan Jenis Data, Saiz Data dan Kapasiti Ingatan Komputer
  // =========================================================================
  {
    id: "f4-1.3.1",
    code: "1.3.1",
    title: "Hubungan Jenis Data, Saiz Data dan Kapasiti Ingatan Komputer",
    titleMs: "Hubungan antara Jenis Data, Saiz Data dan Kapasiti Ingatan Komputer",
    game: "conversion-sprint",
    objective:
      "Menghitung dan menghubungkaitkan kapasiti ingatan komputer (dalam bait dan bit) bagi setiap jenis data Java mengikut spesifikasi KSSM.",
    draw: 10,
    items: [
      {
        id: "f4-1.3.1-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Mengikut Jadual 1.6 buku teks Sains Komputer Tingkatan 4, berapakah kapasiti ingatan komputer (dalam unit **bait**) bagi satu pemboleh ubah jenis data `int` (Integer)?",
        accept: ["4", "4bait"],
        inputMode: "numeric",
        placeholder: "Bilangan bait",
        traps: [
          { answer: "8", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "2", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "32", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Jenis data `int` (Integer) memperuntukkan ruang memori sebanyak `4 bait` (32 bit) bagi menyimpan nilai antara -2,147,483,648 hingga 2,147,483,647.",
      },
      {
        id: "f4-1.3.1-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Berapakah kapasiti ingatan komputer (dalam unit **bait**) yang diperuntukkan bagi satu pemboleh ubah jenis data `double`?",
        accept: ["8", "8bait"],
        inputMode: "numeric",
        placeholder: "Bilangan bait",
        traps: [
          { answer: "4", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "2", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "64", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Jenis data nombor nyata berkejituan ganda `double` memerlukan `8 bait` ingatan komputer, iaitu dua kali ganda saiz `float` (4 bait).",
      },
      {
        id: "f4-1.3.1-q03",
        kind: "input",
        skill: "recall",
        prompt:
          "Berapakah kapasiti ingatan komputer (dalam unit **bait**) bagi menyimpan satu pemboleh ubah jenis data aksara `char`?",
        accept: ["2", "2bait"],
        inputMode: "numeric",
        placeholder: "Bilangan bait",
        traps: [
          { answer: "1", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "4", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "16", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Dalam Java (Jadual 1.6), jenis data `char` menyimpan satu aksara Unicode menggunakan kapasiti ingatan sebanyak `2 bait`.",
      },
      {
        id: "f4-1.3.1-q04",
        kind: "input",
        skill: "recall",
        prompt:
          "Berapakah kapasiti ingatan minimum (dalam unit **bit**) bagi satu pemboleh ubah jenis data `boolean` mengikut Jadual 1.6?",
        accept: ["1", "1bit"],
        inputMode: "numeric",
        placeholder: "Bilangan bit",
        traps: [
          { answer: "8", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "2", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "4", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Jenis data `boolean` hanya mewakili salah satu daripada dua keadaan iaitu `true` (1) atau `false` (0), maka kapasiti maklumatnya dalam Jadual 1.6 ialah `1 bit`.",
      },
      {
        id: "f4-1.3.1-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Hitung jumlah keseluruhan kapasiti ingatan komputer (dalam **bait**) yang diperuntukkan oleh pengisytiharan tiga pemboleh ubah di bawah.",
        code: "float panjang, lebar, luas;",
        accept: ["12", "12bait"],
        inputMode: "numeric",
        placeholder: "Jumlah bait",
        traps: [
          { answer: "4", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "24", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "6", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Setiap pemboleh ubah `float` menggunakan `4 bait`. Bagi 3 pemboleh ubah (`panjang`, `lebar`, `luas`), jumlah kapasiti ingatan ialah `3 × 4 bait = 12 bait`.",
      },
      {
        id: "f4-1.3.1-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berapakah jumlah keseluruhan kapasiti ingatan komputer (dalam **bait**) bagi semua pemboleh ubah yang diisytiharkan dalam petikan kod Java berikut?",
        code: "int umur = 16;\ndouble purata = 85.5;\nchar gred = 'A';",
        accept: ["14", "14bait"],
        inputMode: "numeric",
        placeholder: "Jumlah bait",
        traps: [
          { answer: "10", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "13", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "16", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Jumlah kapasiti ingatan = `int` (4 bait) + `double` (8 bait) + `char` (2 bait) = `14 bait`.",
      },
      {
        id: "f4-1.3.1-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Memandangkan `1 bait = 8 bit`, berapakah jumlah **bit** bagi satu pemboleh ubah `int` (4 bait) ditambah satu pemboleh ubah `char` (2 bait)?",
        accept: ["48", "48bit"],
        inputMode: "numeric",
        placeholder: "Jumlah bit",
        traps: [
          { answer: "6", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "32", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "64", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Jumlah bait ialah `4 + 2 = 6 bait`. Ditukar kepada bit: `6 bait × 8 bit = 48 bit`.",
      },
      {
        id: "f4-1.3.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt: "Mengikut Rajah 1.20 dalam buku teks, pasangan manakah yang dikategorikan sebagai **Data Bukan Primitif** (data berstruktur)?",
        options: [
          { id: "a", text: "String dan Array" },
          { id: "b", text: "int dan double", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
          { id: "c", text: "char dan boolean", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
          { id: "d", text: "float dan byte", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
        ],
        answer: "a",
        explanation:
          "Data primitif (tidak berstruktur) merangkumi `byte`, `short`, `int`, `long`, `float`, `double`, `char` dan `boolean`, manakala data bukan primitif (berstruktur) terdiri daripada gabungan nilai asas seperti `String` dan `Array`.",
      },
      {
        id: "f4-1.3.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah seorang pengatur cara perlu memilih jenis data yang bersesuaian apabila membangunkan sistem maklumat yang besar?",
        options: [
          { id: "a", text: "Untuk menjimatkan ruang ingatan dan memastikan setiap nilai muat dalam saiz yang sesuai" },
          { id: "b", text: "Supaya semua pemboleh ubah menggunakan kapasiti maksimum 8 bait tanpa mengira nilainya", misconception: "mc-f4-1a-datatype-memory" },
          { id: "c", text: "Kerana sistem operasi hanya membenarkan satu jenis data sahaja dalam satu atur cara" },
          { id: "d", text: "Supaya pemboleh ubah kekal disimpan di dalam RAM walaupun komputer dimatikan" },
        ],
        answer: "a",
        explanation:
          "Berdasarkan jenis data pemboleh ubah, sistem operasi memperuntukkan saiz memori yang sepadan; pemilihan jenis data yang tepat menjimatkan kapasiti ingatan komputer.",
      },
      {
        id: "f4-1.3.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah anggaran kapasiti ingatan komputer yang dinyatakan dalam Jadual 1.6 bagi jenis data `String`?",
        options: [
          { id: "a", text: "Melebihi 10 bait (>10 bait)" },
          { id: "b", text: "Tepat 2 bait sahaja bagi apa-apa panjang ayat", misconception: "mc-f4-1a-datatype-memory" },
          { id: "c", text: "Tepat 1 bit sahaja", misconception: "mc-f4-1a-datatype-memory" },
          { id: "d", text: "Tepat 4 bait sama seperti int", misconception: "mc-f4-1a-datatype-memory" },
        ],
        answer: "a",
        explanation:
          "Jadual 1.6 menyatakan `String` boleh mengandungi 0 hingga tiada had aksara dan menggunakan kapasiti ingatan `>10 bait`.",
      },
      {
        id: "f4-1.3.1-q11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang pengatur cara mengisytiharkan 1,000 pemboleh ubah nombor bulat kecil (umur murid antara 7 hingga 18 tahun) menggunakan `double` (8 bait) dan bukannya `int` (4 bait). Berapakah ruang ingatan yang dibazirkan?",
        options: [
          { id: "a", text: "4,000 bait dibazirkan (8,000 bait berbanding 4,000 bait)" },
          { id: "b", text: "Tiada pembaziran kerana `double` lebih kecil daripada `int`", misconception: "mc-f4-1a-datatype-memory" },
          { id: "c", text: "2,000 bait dijimatkan", misconception: "mc-f4-1a-datatype-memory" },
          { id: "d", text: "1,000 bit sahaja dibazirkan", misconception: "mc-f4-1a-datatype-memory" },
        ],
        answer: "a",
        explanation:
          "1,000 pemboleh ubah `double` memerlukan `8,000 bait`, sedangkan `int` hanya memerlukan `4,000 bait` (malah umur tidak mempunyai titik perpuluhan), menyebabkan pembaziran 4,000 bait.",
      },
      {
        id: "f4-1.3.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah perbezaan utama antara takrifan **Data Primitif** dengan **Data Bukan Primitif**?",
        options: [
          { id: "a", text: "Data primitif ialah nilai asas tidak berstruktur, manakala data bukan primitif gabungan nilai asas" },
          { id: "b", text: "Data primitif hanya untuk teks panjang, manakala data bukan primitif hanya untuk nilai benar/palsu", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
          { id: "c", text: "Data primitif tidak menggunakan sebarang ruang ingatan komputer semasa atur cara dijalankan" },
          { id: "d", text: "Data bukan primitif tidak perlu diisytiharkan sebelum digunakan dalam atur cara Java", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        answer: "a",
        explanation:
          "Data primitif merupakan nilai asas tidak berstruktur yang tidak boleh dipermudahkan lagi, manakala data bukan primitif (data berstruktur) dibentuk daripada gabungan nilai-nilai asas.",
      },
      {
        id: "f4-1.3.1-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan **jenis data** dalam bahasa pengaturcaraan?",
        options: [
          { id: "a", text: "Satu set arahan yang disusun untuk menyelesaikan masalah" },
          { id: "b", text: "Satu nama yang dipilih untuk mewakili pemboleh ubah atau fungsi" },
          { id: "c", text: "Satu set data yang nilai dan ciri-cirinya telah ditetapkan" },
          { id: "d", text: "Satu penanda yang ditulis oleh pengatur cara untuk menerangkan kod" },
        ],
        answer: "c",
        explanation: "Jenis data merujuk satu set data yang mempunyai **nilai dan ciri-ciri yang telah ditetapkan**. Contohnya, `char` menerima satu karakter sahaja, manakala `boolean` menerima true atau false.",
      },
      {
        id: "f4-1.3.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Antara nilai berikut, yang manakah **tidak** dapat disimpan dalam pemboleh ubah jenis `int`?",
        options: [
          { id: "a", text: "3000000000" },
          { id: "b", text: "2000000000" },
          { id: "c", text: "-2000000000" },
          { id: "d", text: "1000000" },
        ],
        answer: "a",
        explanation: "Nilai maksimum `int` ialah 2147483647 dan nilai minimumnya ialah -2147483648. Tiga bilion melebihi had maksimum itu, manakala nilai lain berada dalam had.",
      },
      {
        id: "f4-1.3.1-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam rajah jenis data, senarai manakah mengandungi jenis data daripada kumpulan **integer** sahaja?",
        options: [
          { id: "a", text: "byte, short, int, long" },
          { id: "b", text: "byte, short, float, long" },
          { id: "c", text: "short, int, long, double" },
          { id: "d", text: "char, int, long, String" },
        ],
        answer: "a",
        explanation: "Kumpulan integer terdiri daripada `byte`, `short`, `int` dan `long`. `float` dan `double` pula ialah nombor nyata, `char` ialah aksara, dan `String` ialah data bukan primitif.",
      },
      {
        id: "f4-1.3.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Berdasarkan maklumat apakah sistem operasi menentukan apa-apa yang boleh disimpan dalam ingatan untuk sesuatu pemboleh ubah?",
        options: [
          { id: "a", text: "Bilangan baris kod dalam atur cara itu" },
          { id: "b", text: "Bilangan fungsi yang menggunakan pemboleh ubah itu" },
          { id: "c", text: "Jenis data yang digunakan pada pemboleh ubah itu" },
          { id: "d", text: "Kedudukan pemboleh ubah itu dalam carta alir atur cara" },
        ],
        answer: "c",
        explanation: "Sistem operasi melihat **jenis data** pemboleh ubah. Contohnya, `int` diperuntukkan 4 bait untuk nombor bulat dan `char` 2 bait untuk satu karakter.",
      },
      {
        id: "f4-1.3.1-q17",
        kind: "input",
        skill: "apply",
        prompt: "Berapakah jumlah ingatan, dalam **bait**, untuk semua pemboleh ubah di bawah?",
        code: "char a, b, c, d, e;",
        accept: ["10", "10 bait"],
        inputMode: "numeric",
        traps: [
          { answer: "5", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation: "Satu pemboleh ubah `char` menggunakan 2 bait. Terdapat lima pemboleh ubah, jadi 5 × 2 = 10 bait.",
      },
      {
        id: "f4-1.3.1-q18",
        kind: "input",
        skill: "apply",
        prompt: "Hitung jumlah ingatan, dalam **bait**, yang digunakan oleh keempat-empat pemboleh ubah ini.",
        code: "float harga1, harga2;\ndouble jumlah;\nchar kod;",
        accept: ["18", "18 bait"],
        inputMode: "numeric",
        traps: [
          { answer: "26", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation: "Dua `float` = 2 × 4 = 8 bait, satu `double` = 8 bait dan satu `char` = 2 bait. Jumlahnya 8 + 8 + 2 = 18 bait.",
      },
      {
        id: "f4-1.3.1-q19",
        kind: "input",
        skill: "apply",
        prompt: "Semua pemboleh ubah dalam sebuah atur cara ialah jenis `double`. Jumlah ingatan yang digunakan ialah 32 bait. Berapakah bilangan pemboleh ubah itu?",
        accept: ["4"],
        inputMode: "numeric",
        traps: [
          { answer: "8", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation: "Satu `double` menggunakan 8 bait. Oleh itu, 32 ÷ 8 = 4 pemboleh ubah.",
      },
      {
        id: "f4-1.3.1-q20",
        kind: "input",
        skill: "analyse",
        prompt: "Seorang pengatur cara menukar 6 pemboleh ubah daripada `double` kepada `float` kerana nilainya kecil. Berapakah **bait** ingatan yang dijimatkan?",
        accept: ["24", "24 bait"],
        inputMode: "numeric",
        explanation: "Enam `double` menggunakan 6 × 8 = 48 bait, manakala enam `float` menggunakan 6 × 4 = 24 bait. Penjimatan ialah 48 - 24 = 24 bait.",
      },
    ],
  },

  // =========================================================================
  // 13. f4-1.3.2 — Pemilihan dan Penggunaan Jenis Data Java
  // =========================================================================
  {
    id: "f4-1.3.2",
    code: "1.3.2",
    title: "Pemilihan dan Penggunaan Jenis Data Java",
    titleMs: "Pemilihan dan Penggunaan Jenis Data yang Bersesuaian",
    game: "group-sort",
    objective:
      "Memilih dan mengelaskan jenis data Java (`int`, `float`, `double`, `char`, `String`, `boolean`) mengikut nilai literal dan situasi masalah.",
    draw: 8,
    items: [
      {
        id: "f4-1.3.2-q01",
        kind: "sort",
        skill: "apply",
        prompt: "Masukkan setiap contoh nilai literal Java berikut ke dalam bakul jenis data yang sepadan.",
        buckets: [
          { id: "int", label: "int" },
          { id: "double", label: "double" },
          { id: "char", label: "char" },
          { id: "string", label: "String" },
        ],
        cards: [
          { id: "c1", text: "2026", bucket: "int", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c2", text: "-45", bucket: "int", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c3", text: "3.142", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c4", text: "0.125", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "'@'", bucket: "char", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "'L'", bucket: "char", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c7", text: "\"meme@me.com\"", bucket: "string", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c8", text: "\"Pengunjung ke Malaysia\"", bucket: "string", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Nombor bulat ialah `int`, nombor perpuluhan piawai ialah `double`, satu aksara dalam petik tunggal `' '` ialah `char`, dan rentetan teks dalam petik berkembar `\" \"` ialah `String`.",
      },
      {
        id: "f4-1.3.2-q02",
        kind: "sort",
        skill: "apply",
        prompt:
          "Berdasarkan Latihan Formatif 1.3 (penghitungan markah dan profil murid), pilih jenis data paling sesuai bagi setiap maklumat berikut.",
        buckets: [
          { id: "string", label: "String" },
          { id: "char", label: "char" },
          { id: "int", label: "int" },
          { id: "double", label: "double" },
        ],
        cards: [
          { id: "c1", text: "Nama penuh murid (contoh: \"Nurul Aina\")", bucket: "string", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c2", text: "Kod jantina satu huruf ('L' atau 'P')", bucket: "char", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c3", text: "Bilangan mata pelajaran yang diambil (contoh: 9)", bucket: "int", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c4", text: "Purata markah peperiksaan (contoh: 82.75)", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "Indeks Jisim Badan / BMI murid (contoh: 21.4)", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "Gred pencapaian satu aksara ('A', 'B', 'C')", bucket: "char", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Nama penuh menggunakan `String`, kod satu huruf menggunakan `char`, bilangan diskret menggunakan `int`, dan purata atau BMI yang mempunyai perpuluhan menggunakan `double`.",
      },
      {
        id: "f4-1.3.2-q03",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan penyataan nilai Java berikut kepada `float`, `boolean`, atau `String`.",
        buckets: [
          { id: "float", label: "float" },
          { id: "bool", label: "boolean" },
          { id: "str", label: "String" },
        ],
        cards: [
          { id: "c1", text: "342.234f", bucket: "float", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c2", text: "56.50f", bucket: "float", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c3", text: "true", bucket: "bool", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c4", text: "false", bucket: "bool", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c5", text: "\"true\"", bucket: "str", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "\"342.234\"", bucket: "str", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Perhatikan perbezaan tanda petik: `true` dan `false` tanpa petik ialah `boolean`, nombor perpuluhan berakhiran `f` ialah `float`, manakala sebarang nilai di dalam tanda petik berkembar `\" \"` menjadi `String`!",
      },
      {
        id: "f4-1.3.2-q04",
        kind: "sort",
        skill: "analyse",
        prompt: "Tentukan sama ada setiap penyataan Java berikut **Sah (Bebas Ralat Sintaks)** atau **Tidak Sah (Ralat Sintaks)**.",
        buckets: [
          { id: "sah", label: "Sah dalam Java" },
          { id: "ralat", label: "Tidak Sah (Ralat Sintaks)" },
        ],
        cards: [
          { id: "c1", text: "char simbol = '@';", bucket: "sah", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c2", text: "boolean lulus = true;", bucket: "sah", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c3", text: "String bandar = \"Sandakan\";", bucket: "sah", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c4", text: "int berat = 54.8;", bucket: "ralat", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "char kod = 'AB';", bucket: "ralat", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "string nama = 'Ali';", bucket: "ralat", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "`int` tidak boleh menyimpan perpuluhan `54.8`, `char` hanya menerima SATU aksara sahaja (bukan `'AB'`), dan `String` wajib bermula dengan huruf besar `S` serta menggunakan petik berkembar `\"Ali\"`.",
      },
      {
        id: "f4-1.3.2-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Asingkan data aplikasi e-dagang berikut kepada kumpulan Nombor Bulat (`int`), Nombor Nyata (`double`), atau Pilihan Logik (`boolean`).",
        buckets: [
          { id: "int", label: "Nombor Bulat (int)" },
          { id: "double", label: "Nombor Nyata (double)" },
          { id: "bool", label: "Pilihan Logik (boolean)" },
        ],
        cards: [
          { id: "c1", text: "Kuantiti unit kasut di dalam troli belian", bucket: "int" },
          { id: "c2", text: "Bilangan baki stok barang di gudang", bucket: "int" },
          { id: "c3", text: "Harga sepasang kasut (contoh: 56.90)", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c4", text: "Kadar pertukaran mata wang (contoh: 3.03)", bucket: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "Status sama ada pelanggan ahli VIP atau bukan", bucket: "bool", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "Status pembayaran telah selesai (benar atau palsu)", bucket: "bool" },
        ],
        explanation:
          "Kuantiti unit ialah `int`, nilai wang dan kadar pertukaran mata wang berperpuluhan ialah `double`, dan status dua pilihan benar/palsu ialah `boolean`.",
      },
      {
        id: "f4-1.3.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah nombor telefon bimbit seperti `\"012-3456789\"` atau `\"0198765432\"` lebih sesuai disimpan menggunakan jenis data `String` dan bukannya `int`?",
        options: [
          { id: "a", text: "Kerana sifar di hadapan dan tanda `-` perlu dikekalkan, dan nombor itu tidak dikira" },
          { id: "b", text: "Kerana jenis data `String` hanya memerlukan 1 bit ruang ingatan bagi setiap nombor", misconception: "mc-f4-1a-datatype-memory" },
          { id: "c", text: "Kerana jenis data `int` hanya boleh menyimpan huruf abjad dan bukan digit", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "d", text: "Kerana nombor telefon perlu didarabkan dengan nilai Pi dalam setiap atur cara" },
        ],
        answer: "a",
        explanation:
          "Jika disimpan sebagai `int`, sifar di hadapan hilang (input `0198765432` dibaca sebagai `198765432`). Tanda `-` pula dianggap operator tolak jika ditulis dalam kod (`012-3456789` menjadi satu operasi tolak), atau mencetuskan ralat masa larian `InputMismatchException` jika dibaca dengan `nextInt()`. Nombor telefon juga tidak digunakan dalam pengiraan aritmetik, maka `String` lebih sesuai.",
      },
      {
        id: "f4-1.3.2-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Anda diminta membangunkan atur cara pembahagian dua nombor (contohnya `7` dibahagi `2` menghasilkan `3.5`). Jenis data manakah paling sesuai untuk menyimpan hasil pembahagian tersebut?",
        options: [
          { id: "a", text: "`double` atau `float`" },
          { id: "b", text: "`int`, kerana `7` dan `2` ialah integer", misconception: "mc-f4-1a-int-division" },
          { id: "c", text: "`String`, kerana `3.5` mengandungi tanda titik", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "d", text: "`boolean`", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Hasil pembahagian dua nombor lazimnya melibatkan nilai pecahan atau titik perpuluhan (nombor nyata), maka `double` atau `float` perlu digunakan supaya tidak kehilangan kejituan.",
      },
      {
        id: "f4-1.3.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara berikut, yang manakah merupakan tiga gaya tatatanda **komen** yang sah dalam bahasa pengaturcaraan Java?",
        options: [
          { id: "a", text: "`// komen`, `/* komen */`, dan `/** komen */`" },
          { id: "b", text: "`# komen`, `-- komen`, dan `<!-- komen -->`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "`%% komen`, `@@ komen`, dan `** komen **`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "`KOMEN:` pada permulaan baris tanpa simbol", misconception: "mc-f4-1a-syntax-in-algorithm" },
        ],
        answer: "a",
        explanation:
          "Dalam Java, tiga gaya komen yang ditetapkan ialah komen sebaris `// ...`, komen berbilang baris `/* ... */`, dan komen dokumentasi `/** ... */`.",
      },
      {
        id: "f4-1.3.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah perbezaan sintaks penulisan nilai antara jenis data `char` dengan `String` dalam Java?",
        options: [
          { id: "a", text: "`char` menggunakan petik tunggal (`'A'`), manakala `String` menggunakan petik berkembar (`\"A\"`)" },
          { id: "b", text: "`char` menggunakan tanda petik berkembar, manakala `String` menggunakan tanda petik tunggal", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "`char` ditulis dengan huruf besar `Char`, manakala `String` ditulis dengan huruf kecil `string`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "Tiada sebarang perbezaan tanda petik antara `char` dan `String`", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Java membezakan tanda petik dengan tegas: petik tunggal `' '` adalah khusus untuk satu aksara `char`, manakala petik berkembar `\" \"` adalah untuk objek `String` yang menyimpan sifar atau lebih aksara.",
      },
      {
        id: "f4-1.3.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah pasangan kata kunci nilai literal yang dibenarkan bagi pemboleh ubah jenis data `boolean` dalam Java?",
        options: [
          { id: "a", text: "`true` dan `false` (semua huruf kecil)" },
          { id: "b", text: "`True` dan `False` (huruf pertama besar)", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "`Benar` dan `Palsu`", misconception: "mc-f4-1a-syntax-in-algorithm" },
          { id: "d", text: "`1` dan `0`", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Dalam Java, kata kunci jenis data `boolean` hanya menerima literal `true` atau `false` dalam huruf kecil sepenuhnya.",
      },
      {
        id: "f4-1.3.2-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Satu bacaan saintifik ialah nombor perpuluhan yang sangat besar dan melebihi had `float`. Jenis data manakah yang perlu diisytiharkan untuk menyimpannya?",
        options: [
          { id: "a", text: "int" },
          { id: "b", text: "char" },
          { id: "c", text: "boolean" },
          { id: "d", text: "double" },
        ],
        answer: "d",
        explanation: "`double` digunakan untuk menyimpan **nombor perpuluhan yang besar**. `int` hanya untuk nombor tanpa perpuluhan, `char` untuk satu karakter dan `boolean` untuk true atau false.",
      },
      {
        id: "f4-1.3.2-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah fungsi baris pertama dalam kod Java di bawah?",
        code: "// Harga sepasang kasut dalam RM\ndouble harga = 56.00;",
        options: [
          { id: "a", text: "Mesej yang dipaparkan pada skrin apabila atur cara dijalankan" },
          { id: "b", text: "Penanda daripada pengatur cara yang menerangkan kod" },
          { id: "c", text: "Arahan yang mengisytiharkan pemboleh ubah bernama `harga`" },
          { id: "d", text: "Nilai teks yang disimpan dalam pemboleh ubah jenis `String`" },
        ],
        answer: "b",
        explanation: "Baris yang bermula dengan `//` ialah **komen**, iaitu penanda yang dibuat oleh pengatur cara untuk menerangkan kod dalam satu baris.",
      },
      {
        id: "f4-1.3.2-q13",
        kind: "sort",
        skill: "apply",
        prompt: "Pusat sumber sekolah membina sistem pinjaman buku. Asingkan data mengikut jenis data yang paling sesuai.",
        buckets: [
          { id: "i", label: "int" },
          { id: "d", label: "double" },
          { id: "s", label: "String" },
          { id: "b", label: "boolean" },
        ],
        cards: [
          { id: "c1", text: "Bilangan muka surat sebuah buku", bucket: "i", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c2", text: "Bilangan hari sebuah buku lewat dipulangkan", bucket: "i", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c3", text: "Denda lewat, contohnya RM0.20", bucket: "d", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c4", text: "Judul buku", bucket: "s", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "Nama penuh peminjam", bucket: "s", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "Sama ada buku sudah dipulangkan atau belum", bucket: "b", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "Bilangan ialah nombor bulat (`int`), denda mempunyai titik perpuluhan (`double`), judul dan nama ialah teks (`String`), manakala sudah atau belum ialah pilihan benar atau palsu (`boolean`).",
      },
      {
        id: "f4-1.3.2-q14",
        kind: "sort",
        skill: "analyse",
        prompt: "Tanda petik mengubah jenis data. Asingkan nilai Java berikut kepada `char`, `String` atau `boolean`.",
        buckets: [
          { id: "c", label: "char" },
          { id: "s", label: "String" },
          { id: "b", label: "boolean" },
        ],
        cards: [
          { id: "c1", text: "'t'", bucket: "c", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c2", text: "'7'", bucket: "c", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c3", text: "\"t\"", bucket: "s", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c4", text: "\"false\"", bucket: "s", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "\"7\"", bucket: "s", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "false", bucket: "b", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "Petik tunggal digunakan untuk satu aksara (`char`) dan petik berkembar untuk rentetan (`String`). Nilai `boolean` ditulis tanpa petik, jadi `\"false\"` ialah teks.",
      },
      {
        id: "f4-1.3.2-q15",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan nombor berikut kepada **integer** atau **nombor nyata**.",
        buckets: [
          { id: "i", label: "Integer" },
          { id: "n", label: "Nombor nyata" },
        ],
        cards: [
          { id: "c1", text: "0", bucket: "i" },
          { id: "c2", text: "-12", bucket: "i", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c3", text: "1500", bucket: "i" },
          { id: "c4", text: "0.5", bucket: "n", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c5", text: "7.0", bucket: "n", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c6", text: "-3.25", bucket: "n", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "Integer tidak mempunyai pecahan atau perpuluhan, sama ada positif, negatif atau sifar. Nombor yang ditulis dengan titik perpuluhan, termasuk 7.0, ialah nombor nyata.",
      },
      {
        id: "f4-1.3.2-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Baris Java `int suhu = 36.5;` menghasilkan ralat. Apakah pembaikan yang mengekalkan nilai 36.5?",
        options: [
          { id: "a", text: "char suhu = '36.5';" },
          { id: "b", text: "boolean suhu = 36.5;" },
          { id: "c", text: "int suhu == 36.5;" },
          { id: "d", text: "double suhu = 36.5;" },
        ],
        answer: "d",
        explanation: "36.5 mempunyai titik perpuluhan, jadi nilai itu ialah nombor nyata dan sesuai disimpan sebagai `double`. `int` hanya untuk nombor tanpa perpuluhan.",
      },
    ],
  },

  // =========================================================================
  // 14. f4-1.3.3 — Pemboleh Ubah Sejagat (Global) dan Setempat (Local)
  // =========================================================================
  {
    id: "f4-1.3.3",
    code: "1.3.3",
    title: "Pemboleh Ubah Sejagat (Global) dan Setempat (Local)",
    titleMs: "Perbezaan Pemboleh Ubah Sejagat dan Setempat",
    game: "group-sort",
    objective:
      "Membezakan ciri pengisytiharan, skop akses, jangka hayat dan keutamaan rujukan antara pemboleh ubah sejagat (global/static) dengan pemboleh ubah setempat (local) dalam Java.",
    draw: 8,
    items: [
      {
        id: "f4-1.3.3-q01",
        kind: "sort",
        skill: "understand",
        prompt: "Bandingkan ciri-ciri dalam Jadual 1.7 buku teks dan asingkan kepada Pemboleh Ubah Sejagat atau Pemboleh Ubah Setempat.",
        buckets: [
          { id: "sejagat", label: "Pemboleh Ubah Sejagat (Global)" },
          { id: "setempat", label: "Pemboleh Ubah Setempat (Local)" },
        ],
        cards: [
          { id: "c1", text: "Diisytiharkan di luar mana-mana fungsi di dalam kelas", bucket: "sejagat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "Boleh diakses di mana-mana fungsi dalam atur cara kelas tersebut", bucket: "sejagat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "Juga dikenali sebagai pemboleh ubah statik (static) di dalam Java", bucket: "sejagat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c4", text: "Diisytiharkan di dalam sesebuah fungsi atau subatur cara", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c5", text: "Tidak boleh diakses di luar fungsi tempat ia diisytiharkan", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c6", text: "Hanya sah digunakan bermula dari tempat diisytiharkan hingga penamat fungsi itu", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation:
          "Pemboleh ubah sejagat diisytiharkan di peringkat kelas (di luar fungsi, lazimnya dengan `static`) dan boleh diakses semua fungsi; pemboleh ubah setempat diisytiharkan di dalam fungsi dan terhad kepada fungsi itu sahaja.",
      },
      {
        id: "f4-1.3.3-q02",
        kind: "sort",
        skill: "apply",
        prompt:
          "Teliti kod Java di bawah (berdasarkan Rajah 1.21 dan Latihan Formatif 1.3). Kelaskan setiap pemboleh ubah kepada Sejagat atau Setempat.",
        code: "public class RekodSekolah {\n    static int kodSekolah = 105;\n    static double kadarYuran = 50.0;\n    public static void main(String[] args) {\n        int bilMurid = 35;\n        String namaKelas = \"4 Sains\";\n    }\n}",
        buckets: [
          { id: "global", label: "Pemboleh Ubah Sejagat" },
          { id: "local", label: "Pemboleh Ubah Setempat" },
        ],
        cards: [
          { id: "c1", text: "kodSekolah", bucket: "global", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "kadarYuran", bucket: "global", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "bilMurid", bucket: "local", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c4", text: "namaKelas", bucket: "local", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation:
          "`kodSekolah` dan `kadarYuran` berada di luar fungsi `main()` (peringkat kelas), manakala `bilMurid` dan `namaKelas` diisytiharkan di dalam blok `main()` (setempat).",
      },
      {
        id: "f4-1.3.3-q03",
        kind: "sort",
        skill: "apply",
        prompt:
          "Kelas `KiraMarkah` mempunyai dua fungsi iaitu `main()` dan `cetakSlip()`. Kelaskan pemboleh ubah dalam kod di bawah mengikut skopnya.",
        code: "public class KiraMarkah {\n    static String namaSekolah = \"SMK Seri Mutiara\";\n    static final int MARKAH_LULUS = 40;\n    public static void main(String[] args) {\n        int markahKuiz = 82;\n    }\n    public static void cetakSlip() {\n        double peratus = 82.0;\n    }\n}",
        buckets: [
          { id: "sejagat", label: "Skop Sejagat (Seluruh Kelas)" },
          { id: "setempat", label: "Skop Setempat (Satu Fungsi Sahaja)" },
        ],
        cards: [
          { id: "c1", text: "namaSekolah", bucket: "sejagat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "MARKAH_LULUS", bucket: "sejagat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "markahKuiz (hanya sah dalam main)", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c4", text: "peratus (hanya sah dalam cetakSlip)", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation:
          "`namaSekolah` dan `MARKAH_LULUS` boleh diakses oleh kedua-dua `main()` dan `cetakSlip()`, manakala `markahKuiz` dan `peratus` masing-masing terkurung dalam fungsi sendiri.",
      },
      {
        id: "f4-1.3.3-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Berdasarkan struktur kelas di bawah, tentukan sama ada penyataan akses pemboleh ubah yang dicadangkan **Dibenarkan** atau **Menghasilkan Ralat Skop**.",
        code: "public class UjianSkop {\n    static int mataSejagat = 100;\n    public static void fungsiA() {\n        int bonusA = 20;\n    }\n    public static void fungsiB() {\n        int bonusB = 50;\n    }\n}",
        buckets: [
          { id: "ok", label: "Dibenarkan (Sah)" },
          { id: "err", label: "Tidak Dibenarkan (Luar Skop)" },
        ],
        cards: [
          { id: "c1", text: "Mengakses mataSejagat di dalam fungsiA()", bucket: "ok", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "Mengakses mataSejagat di dalam fungsiB()", bucket: "ok", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "Mengakses bonusA di dalam fungsiA()", bucket: "ok" },
          { id: "c4", text: "Mengakses bonusA di dalam fungsiB()", bucket: "err", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c5", text: "Mengakses bonusB di dalam fungsiA()", bucket: "err", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation:
          "`mataSejagat` boleh diakses oleh semua fungsi dalam kelas, tetapi `bonusA` tidak wujud di dalam `fungsiB()` dan `bonusB` tidak wujud di dalam `fungsiA()`.",
      },
      {
        id: "f4-1.3.3-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Ketika mereka bentuk aplikasi kantin sekolah, tentukan data yang wajar dijadikan Pemboleh Ubah/Pemalar Sejagat berbanding Pemboleh Ubah Setempat.",
        buckets: [
          { id: "sejagat", label: "Sesuai Dijadikan Sejagat" },
          { id: "setempat", label: "Sesuai Dijadikan Setempat" },
        ],
        cards: [
          { id: "c1", text: "Nama rasmi kantin sekolah yang dirujuk oleh semua fungsi laporan dan resit", bucket: "sejagat" },
          { id: "c2", text: "Kadar diskaun tetap sekolah yang dikongsi merentasi semua modul kiraan", bucket: "sejagat" },
          { id: "c3", text: "Pemboleh ubah pembilang sementara `i` untuk gelung di dalam satu fungsi sahaja", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c4", text: "Pemboleh ubah `bakiSementara` yang hanya digunakan ketika mengira pulangan wang satu transaksi", bucket: "setempat", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation:
          "Nilai yang perlu dikongsi oleh banyak fungsi sesuai dijadikan sejagat, manakala nilai kerja sementara dalam satu fungsi elok dijadikan setempat supaya terurus dan selamat.",
      },
      {
        id: "f4-1.3.3-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku sekiranya sebuah pemboleh ubah setempat di dalam fungsi `main()` mempunyai **nama yang sama** dengan pemboleh ubah sejagat kelas tersebut?",
        options: [
          { id: "a", text: "Di dalam fungsi tersebut, rujukan hanya dibuat terhadap pemboleh ubah yang terdekat iaitu pemboleh ubah setempat" },
          { id: "b", text: "Nilai pemboleh ubah sejagat akan sentiasa mengatasi dan memadamkan pemboleh ubah setempat", misconception: "mc-f4-1a-scope-shadowing" },
          { id: "c", text: "Komputer akan menjumlahkan kedua-dua nilai sejagat dan setempat secara automatik" },
          { id: "d", text: "Sistem operasi akan memadamkan keseluruhan fail kod sumber Java" },
        ],
        answer: "a",
        explanation:
          "Mengikut Jadual 1.7 buku teks, apabila nama pemboleh ubah setempat sama dengan pemboleh ubah sejagat, rujukan di dalam fungsi itu dibuat terhadap pemboleh ubah terdekat iaitu pemboleh ubah setempat.",
      },
      {
        id: "f4-1.3.3-q07",
        kind: "mcq",
        skill: "trace",
        prompt: "Berdasarkan peraturan keutamaan skop tersebut, apakah output yang akan dipaparkan oleh kod Java di bawah?",
        code: "public class UjiNamaSama {\n    static int markah = 100;\n    public static void main(String[] args) {\n        int markah = 75;\n        System.out.println(markah);\n    }\n}",
        options: [
          { id: "a", text: "75" },
          { id: "b", text: "100", misconception: "mc-f4-1a-scope-shadowing" },
          { id: "c", text: "175", misconception: "mc-f4-1a-scope-shadowing" },
          { id: "d", text: "0" },
        ],
        answer: "a",
        explanation:
          "Di dalam `main()`, `int markah = 75;` ialah pemboleh ubah setempat yang terdekat, maka `System.out.println(markah);` memaparkan `75`.",
      },
      {
        id: "f4-1.3.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku jika dua fungsi berbeza (contohnya `kiraLuas()` dan `kiraPerimeter()`) masing-masing mengisytiharkan pemboleh ubah setempat bernama `hasil`?",
        options: [
          { id: "a", text: "Tiada konflik kerana skop setiap pemboleh ubah setempat terasing dalam fungsinya" },
          { id: "b", text: "Berlaku ralat sintaks kerana nama pemboleh ubah tidak boleh berulang di mana-mana fungsi", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c", text: "Nilai `hasil` dalam `kiraLuas()` akan menindih nilai `hasil` dalam `kiraPerimeter()`", misconception: "mc-f4-1a-scope-global-local" },
          { id: "d", text: "Kedua-dua pemboleh ubah automatik bertukar menjadi pemalar sejagat" },
        ],
        answer: "a",
        explanation:
          "Jadual 1.7 menjelaskan bahawa jika dua fungsi menggunakan nama pemboleh ubah setempat yang sama, tiada masalah akan berlaku kerana skopnya berasingan.",
      },
      {
        id: "f4-1.3.3-q09",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam bahasa pengaturcaraan Java, pemboleh ubah sejagat yang boleh terus diakses oleh kaedah `public static void main` diisytiharkan di peringkat kelas menggunakan kata kunci apa?",
        options: [
          { id: "a", text: "static (contohnya: `static int m = 100;`)" },
          { id: "b", text: "local (contohnya: `local int m = 100;`)", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "global (contohnya: `global int m = 100;`)", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "scanner (contohnya: `scanner int m = 100;`)", misconception: "mc-f4-1a-scanner-io" },
        ],
        answer: "a",
        explanation:
          "Java tidak mempunyai kata kunci `global`; sebaliknya pemboleh ubah sejagat di peringkat kelas dikenal sebagai pemboleh ubah statik dan diisytiharkan dengan kata kunci `static`.",
      },
      {
        id: "f4-1.3.3-q10",
        kind: "mcq",
        skill: "analyse",
        prompt: "Mengapakah kod Java di bawah gagal dikompil pada baris `System.out.println(n);`?",
        code: "public class ContohSkop {\n    public static void kira() {\n        int n = 90;\n    }\n    public static void main(String[] args) {\n        System.out.println(n);\n    }\n}",
        options: [
          { id: "a", text: "Kerana `n` ialah pemboleh ubah setempat `kira()` dan tidak wujud dalam `main()`" },
          { id: "b", text: "Kerana nilai `90` melebihi had maksimum yang boleh disimpan oleh jenis data `int`", misconception: "mc-f4-1a-datatype-memory" },
          { id: "c", text: "Kerana fungsi `main()` tidak membenarkan penggunaan `System.out.println`", misconception: "mc-f4-1a-scanner-io" },
          { id: "d", text: "Kerana nama pemboleh ubah yang hanya satu huruf seperti `n` tidak dibenarkan", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        answer: "a",
        explanation:
          "Pemboleh ubah setempat `n` hanya wujud dan sah di dalam blok `kira()`; cubaan mengaksesnya di dalam `main()` berada di luar skopnya.",
      },
      {
        id: "f4-1.3.3-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Pemboleh ubah dan pemalar mempunyai **skop**. Apakah yang dimaksudkan dengan skop?",
        options: [
          { id: "a", text: "Nilai paling besar yang boleh disimpan dalam pemboleh ubah" },
          { id: "b", text: "Kawasan pemboleh ubah atau pemalar boleh digunakan secara sah" },
          { id: "c", text: "Bilangan bait ingatan yang diperuntukkan kepada pemboleh ubah atau pemalar" },
          { id: "d", text: "Nama yang dipilih oleh pengatur cara untuk pemboleh ubah atau pemalar" },
        ],
        answer: "b",
        explanation: "Skop ialah **kawasan** pemboleh ubah atau pemalar boleh digunakan secara sah. Dua skopnya ialah sejagat (global) dan setempat (local).",
      },
      {
        id: "f4-1.3.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Pemboleh ubah sejagat `skorTertinggi` diisytiharkan dalam sebuah permainan. Sampai bilakah pemboleh ubah itu boleh digunakan?",
        options: [
          { id: "a", text: "Hingga akhir program" },
          { id: "b", text: "Hingga fungsi pertama tamat", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c", text: "Hingga nilainya diubah buat kali pertama" },
          { id: "d", text: "Hingga pemboleh ubah setempat diisytiharkan" },
        ],
        answer: "a",
        explanation: "Pemboleh ubah sejagat boleh diakses di mana-mana fungsi dan boleh digunakan **hingga ke akhir program**. Pemboleh ubah setempat pula terhad kepada fungsinya sahaja.",
      },
      {
        id: "f4-1.3.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah tatacara menggunakan pemboleh ubah `jumlah`. Apakah yang berlaku kepada ruang memori untuk `jumlah` apabila tatacara itu telah tamat?",
        options: [
          { id: "a", text: "Ruang memori itu menjadi dua kali lebih besar" },
          { id: "b", text: "Ruang memori itu bertukar menjadi pemalar sejagat" },
          { id: "c", text: "Peruntukan ruang memori itu turut tamat" },
          { id: "d", text: "Ruang memori itu dikhaskan untuk `jumlah` buat selama-lamanya" },
        ],
        answer: "c",
        explanation: "Ruang memori diperuntukkan semasa tatacara berjalan. Apabila tatacara tamat, **ruang memori yang diperuntukkan juga tamat**, jadi nilai `jumlah` tidak lagi disimpan.",
      },
      {
        id: "f4-1.3.3-q14",
        kind: "sort",
        skill: "apply",
        prompt: "Teliti kod kedai buku di bawah. Asingkan setiap pemboleh ubah mengikut skopnya.",
        code: "public class KedaiBuku {\n    static String namaKedai = \"Ilmu Jaya\";\n    static double jualanHarian = 0.0;\n\n    public static void main(String[] args) {\n        int bilBuku = 3;\n        double jumlahHarga = 45.90;\n    }\n\n    public static void kiraBaki() {\n        double baki = 4.10;\n    }\n}",
        buckets: [
          { id: "g", label: "Pemboleh ubah sejagat" },
          { id: "l", label: "Pemboleh ubah setempat" },
        ],
        cards: [
          { id: "c1", text: "namaKedai", bucket: "g", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "jualanHarian", bucket: "g", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "bilBuku", bucket: "l", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c4", text: "jumlahHarga", bucket: "l", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c5", text: "baki", bucket: "l", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation: "`namaKedai` dan `jualanHarian` diisytiharkan di luar mana-mana fungsi, jadi skopnya sejagat. Tiga yang lain diisytiharkan di dalam `main` atau `kiraBaki`, jadi skopnya setempat.",
      },
      {
        id: "f4-1.3.3-q15",
        kind: "sort",
        skill: "analyse",
        prompt: "Semak penyataan tentang skop pemboleh ubah dalam Java. Asingkan kepada **Betul** atau **Salah**.",
        buckets: [
          { id: "b", label: "Betul" },
          { id: "s", label: "Salah" },
        ],
        cards: [
          { id: "c1", text: "Dua fungsi boleh menggunakan nama pemboleh ubah setempat yang sama", bucket: "b", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c2", text: "Pemboleh ubah sejagat boleh diakses di mana-mana fungsi", bucket: "b", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c3", text: "Jika namanya sama, pemboleh ubah setempat yang dirujuk", bucket: "b", misconception: "mc-f4-1a-scope-shadowing" },
          { id: "c4", text: "Pemboleh ubah setempat boleh diakses di luar fungsinya", bucket: "s", misconception: "mc-f4-1a-scope-global-local" },
          { id: "c5", text: "Pemboleh ubah sejagat mesti diisytiharkan di dalam `main`", bucket: "s", misconception: "mc-f4-1a-scope-global-local" },
        ],
        explanation: "Pemboleh ubah setempat terikat kepada fungsinya, jadi nama yang sama dalam dua fungsi tidak bermasalah. Pemboleh ubah sejagat pula diisytiharkan di luar mana-mana fungsi.",
      },
      {
        id: "f4-1.3.3-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Dalam kod di bawah, nilai `stok` manakah yang dirujuk oleh fungsi `semak()` dan fungsi `lapor()`?",
        code: "public class Stor {\n    static int stok = 40;\n\n    public static void semak() {\n        int stok = 12;\n        System.out.println(stok);\n    }\n\n    public static void lapor() {\n        System.out.println(stok);\n    }\n}",
        options: [
          { id: "a", text: "semak(): 40, lapor(): 40", misconception: "mc-f4-1a-scope-shadowing" },
          { id: "b", text: "semak(): 12, lapor(): 40" },
          { id: "c", text: "semak(): 12, lapor(): 12", misconception: "mc-f4-1a-scope-global-local" },
          { id: "d", text: "semak(): 40, lapor(): 12", misconception: "mc-f4-1a-scope-shadowing" },
        ],
        answer: "b",
        explanation: "Dalam `semak()`, pemboleh ubah setempat `stok` ialah yang terdekat, jadi nilainya 12. `lapor()` tidak mempunyai `stok` setempat, maka pemboleh ubah sejagat bernilai 40 dirujuk.",
      },
    ],
  },
  // -------------------------------------------------------------------------
  // 1.3.4 — Pengisytiharan, Permulaan dan Penetapan Nilai pada Pemboleh Ubah dan Pemalar
  // -------------------------------------------------------------------------
  {
    id: "f4-1.3.4",
    code: "1.3.4",
    title: "Pengisytiharan, Permulaan dan Penetapan Nilai Pemboleh Ubah & Pemalar",
    titleMs: "Pengisytiharan, Permulaan dan Penetapan Nilai Pemboleh Ubah & Pemalar",
    objective:
      "Mengisytiharkan, memulakan dan menetapkan nilai pada pemboleh ubah serta pemalar menggunakan kata kunci jenis data dan final dalam Java.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f4-1.3.4-q01",
        kind: "input",
        caseSensitive: true,
        skill: "recall",
        prompt:
          "Lengkapkan kata kunci Java bagi mengisytiharkan pemalar `BILANGAN_HARI_DALAM_SEMINGGU` supaya nilainya kekal `7` sepanjang pelaksanaan atur cara (hlm. 67 buku teks).",
        code: "_____ int BILANGAN_HARI_DALAM_SEMINGGU = 7;",
        accept: ["final"],
        placeholder: "Kata kunci pemalar Java...",
        traps: [
          { answer: "const", misconception: "mc-f4-1a-final-constant" },
          { answer: "constant", misconception: "mc-f4-1a-final-constant" },
          { answer: "tetap", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Dalam Java, pemalar diisytiharkan menggunakan kata kunci huruf kecil `final` diikuti jenis data, nama pemalar dan nilai tetapnya.",
      },
      {
        id: "f4-1.3.4-q02",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan jenis data Java yang tepat bagi mengisytiharkan dan menetapkan nilai rentetan teks `\"hardeep\"` kepada pemboleh ubah `nama`.",
        code: "______ nama = \"hardeep\";",
        accept: ["String"],
        placeholder: "Jenis data Java...",
        traps: [
          { answer: "char", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "int", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "string", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Rentetan berbilang aksara dalam tanda petik berkembar `\"hardeep\"` menggunakan jenis data `String` (huruf besar `S`).",
      },
      {
        id: "f4-1.3.4-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam pengisytiharan `float` Java pada halaman 67 buku teks, lengkapkan literal nombor termasuk huruf akhiran wajib bagi nilai `342.234`.",
        code: "float y = ________;",
        accept: ["342.234f", "342.234F"],
        placeholder: "Nilai literal float...",
        traps: [
          { answer: "342.234", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "\"342.234\"", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Literal perpuluhan dalam Java dianggap `double` secara lalai; bagi pemboleh ubah bertipe `float`, akhiran `f` seperti `342.234f` wajib disertakan.",
      },
      {
        id: "f4-1.3.4-q04",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan penetapan nilai aksara tunggal `L` (mewakili jantina Lelaki dalam Kerja Individu 16) kepada pemboleh ubah `char jantina`.",
        code: "char jantina = ___;",
        accept: ["'L'"],
        placeholder: "Literal char...",
        traps: [
          { answer: "\"L\"", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "L", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Jenis data `char` menyimpan satu aksara tunggal yang wajib diapit dengan tanda petik tunggal `'L'`, bukannya petik berkembar `\"L\"`.",
      },
      {
        id: "f4-1.3.4-q05",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan nilai Boolean Java bagi menetapkan keadaan benar pada pemboleh ubah `boolean v`.",
        code: "boolean v = ____;",
        accept: ["true"],
        placeholder: "Literal boolean...",
        traps: [
          { answer: "1", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "True", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "\"true\"", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Dalam Java, literal Boolean ditulis dengan huruf kecil sepenuhnya iaitu `true` atau `false` tanpa tanda petik.",
      },
      {
        id: "f4-1.3.4-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Apakah istilah dalam Sains Komputer (Tahukah Anda, hlm. 64) bagi nama yang digunakan untuk mewakili objek, pemboleh ubah, pemalar, prosedur dan fungsi?",
        accept: ["pencam", "identifier"],
        placeholder: "Masukkan istilah...",
        traps: [
          { answer: "operator", misconception: "mc-f4-1a-operator-precedence" },
          { answer: "literal", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Pencam (identifier) ialah nama khusus yang diberikan oleh pengatur cara bagi mewakili pemboleh ubah, pemalar, kelas, prosedur atau fungsi.",
      },
      {
        id: "f4-1.3.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Manakah antara berikut menggabungkan **pengisytiharan** dan **penetapan nilai awal** pemboleh ubah dalam satu baris penyataan Java yang sah?",
        options: [
          { id: "a", text: "`int bilanganPengunjung = 199;`" },
          { id: "b", text: "`int bilanganPengunjung == 199;`", misconception: "mc-f4-1a-relational-operator" },
          { id: "c", text: "`199 = int bilanganPengunjung;`", misconception: "mc-f4-1a-assignment-direction" },
          { id: "d", text: "`int bilanganPengunjung = 199` (tanpa koma bertitik)", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        answer: "a",
        explanation:
          "Sintaks Java untuk pengisytiharan berserta penetapan nilai ialah `JenisData NamaPembolehUbah = nilai;` diakhiri tanda koma bertitik `;`.",
      },
      {
        id: "f4-1.3.4-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang akan berlaku jika sebuah atur cara Java cuba melaksanakan baris kedua dalam segmen kod berikut?",
        code: "final double PI = 3.142;\nPI = 3.14;",
        options: [
          {
            id: "a",
            text: "Ralat sintaks kerana nilai pemalar `final` tidak boleh diubah.",
          },
          {
            id: "b",
            text: "Nilai `PI` dikemas kini menjadi `3.14` tanpa sebarang masalah.",
            misconception: "mc-f4-1a-final-constant",
          },
          {
            id: "c",
            text: "Nilai `PI` digandakan menjadi `6.282`.",
            misconception: "mc-f4-1a-trace-old-value",
          },
          {
            id: "d",
            text: "Jenis data `PI` bertukar secara automatik daripada `double` kepada `float`.",
            misconception: "mc-f4-1a-datatype-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "Pemboleh ubah yang diisytiharkan dengan `final` ialah pemalar; sebarang cubaan mengumpukkan nilai baharu kepadanya ditolak oleh pengkompil Java (`cannot assign a value to final variable`).",
      },
      {
        id: "f4-1.3.4-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Manakah penyataan Java yang sah untuk mengisytiharkan tiga pemboleh ubah bertipe `double` serentak dalam satu baris seperti contoh pada halaman 66 buku teks?",
        options: [
          { id: "a", text: "`double s = 0.123, t = 1.1, u = s + t;`" },
          { id: "b", text: "`double s = 0.123; double, t = 1.1; u = s + t;`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "`Double(s, t, u) = (0.123, 1.1, s + t);`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "`int s = 0.123, t = 1.1, u = s + t;`", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Beberapa pemboleh ubah daripada jenis data yang sama boleh diisytiharkan dan dimulakan serentak dengan memisahkannya menggunakan tanda koma `,` dan diakhiri `;`.",
      },
      {
        id: "f4-1.3.4-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java berikut untuk membentuk kelas lengkap yang mengisytiharkan pemboleh ubah secara berasingan dahulu sebelum menetapkan nilainya.",
        steps: [
          { id: "s1", text: "public class PembolehUbah {" },
          { id: "s2", text: "    public static void main(String[] args) {" },
          { id: "s3", text: "        String tajukKempen;" },
          { id: "s4", text: "        tajukKempen = \"Pengunjung ke Malaysia\";" },
          { id: "s5", text: "        System.out.println(tajukKempen);" },
          { id: "s6", text: "    } }" },
        ],
        misconception: "mc-f4-1a-java-syntax-literal",
        explanation:
          "Pemboleh ubah `tajukKempen` wajib diisytiharkan jenis datanya (`String tajukKempen;`) terlebih dahulu sebelum diumpukkan nilai dan dipaparkan.",
      },
      {
        id: "f4-1.3.4-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java bagi mengira lilitan bulatan menggunakan pemalar `final double PI`.",
        steps: [
          { id: "s1", text: "final double PI = 3.142;" },
          { id: "s2", text: "int jejari = 7;" },
          { id: "s3", text: "double lilitan = 2 * PI * jejari;" },
          { id: "s4", text: "System.out.println(\"Lilitan: \" + lilitan);" },
        ],
        altOrders: [["s2", "s1", "s3", "s4"]],
        misconception: "mc-f4-1a-final-constant",
        explanation:
          "Pemalar `PI` dan pemboleh ubah `jejari` diisytiharkan serta diberi nilai awal dahulu (dalam mana-mana tertib) sebelum digunakan dalam formula `2 * PI * jejari`.",
      },
      {
        id: "f4-1.3.4-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Penyataan manakah menerangkan **pemboleh ubah** dengan tepat?",
        options: [
          { id: "a", text: "Ruang simpanan kekal yang memegang nilai selepas program tamat" },
          { id: "b", text: "Nilai tetap yang tidak berubah semasa atur cara dijalankan" },
          { id: "c", text: "Ruang simpanan sementara untuk nombor, teks dan objek" },
          { id: "d", text: "Nota pengatur cara yang diabaikan semasa atur cara dijalankan" },
        ],
        answer: "c",
        explanation: "Pemboleh ubah ialah ruang simpanan **sementara** untuk nombor, teks dan objek. Selepas program tamat, pemboleh ubah tidak lagi memegang sebarang nilai.",
      },
      {
        id: "f4-1.3.4-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Harga tiket disimpan dalam pemboleh ubah `hargaTiket`. Harga itu naik daripada RM12.00 kepada RM15.00 semasa atur cara berjalan. Apakah yang berlaku kepada pemboleh ubah itu?",
        options: [
          { id: "a", text: "Nilainya berubah tetapi namanya kekal" },
          { id: "b", text: "Namanya berubah tetapi nilainya kekal" },
          { id: "c", text: "Nama dan nilainya kedua-duanya berubah" },
          { id: "d", text: "Nama dan nilainya kedua-duanya kekal" },
        ],
        answer: "a",
        explanation: "Nama `hargaTiket` ialah rujukan yang **kekal sama**. Hanya nilai yang disimpan di dalamnya berubah daripada 12.00 kepada 15.00.",
      },
      {
        id: "f4-1.3.4-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah atur cara menyimpan jumlah markah seorang murid. Nama pemboleh ubah manakah yang paling sesuai?",
        options: [
          { id: "a", text: "x", misconception: "mc-f4-1b-identifier-rules" },
          { id: "b", text: "namaMurid" },
          { id: "c", text: "purataTinggi" },
          { id: "d", text: "jumlahMarkah" },
        ],
        answer: "d",
        explanation: "Nama pemboleh ubah sepatutnya **konsisten dengan nilainya**. `jumlahMarkah` terus memberitahu pembaca kod apa yang disimpan, sama seperti `kosKasut` untuk kos sepasang kasut.",
      },
      {
        id: "f4-1.3.4-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Sebelum sesuatu atur cara dibangunkan, pemboleh ubah dan pemalar perlu melalui tiga proses. Apakah tiga proses itu?",
        options: [
          { id: "a", text: "Pengumpulan data, pengujian dan penambahbaikan" },
          { id: "b", text: "Input data, proses pengiraan dan paparan output" },
          { id: "c", text: "Pengisytiharan, permulaan dan penetapan nilai" },
          { id: "d", text: "Analisis masalah, penulisan pseudokod dan lukisan carta alir" },
        ],
        answer: "c",
        explanation: "Tiga proses itu ialah **pengisytiharan** (memberikan jenis data dan nama), **permulaan** dan **penetapan nilai**.",
      },
      {
        id: "f4-1.3.4-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Setiap pemboleh ubah dalam Java mempunyai jenis tertentu. Apakah yang ditentukan oleh **jenis** itu?",
        options: [
          { id: "a", text: "Bilangan fungsi yang boleh ditulis dalam kelas itu dan namanya" },
          { id: "b", text: "Saiz dan susun atur memori serta operasi yang boleh digunakan" },
          { id: "c", text: "Kedudukan pemboleh ubah itu dalam baris kod dan warna tulisannya" },
          { id: "d", text: "Tempoh masa yang diambil oleh pengatur cara untuk menulis kod itu" },
        ],
        answer: "b",
        explanation: "Jenis pemboleh ubah menentukan **saiz dan susun atur memori** serta **set operasi** yang boleh digunakan. Contohnya, `int` boleh ditambah dan ditolak kerana menyimpan nombor.",
      },
      {
        id: "f4-1.3.4-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Apabila baris `System.out.println(umur);` dilaksanakan, apakah yang digunakan oleh komputer untuk mencari nilai itu dalam memori?",
        options: [
          { id: "a", text: "Nama pemboleh ubah `umur`" },
          { id: "b", text: "Nombor baris kod itu" },
          { id: "c", text: "Komen di sebelah kod itu" },
          { id: "d", text: "Nama kelas atur cara itu" },
        ],
        answer: "a",
        explanation: "Komputer menggunakan **nama pemboleh ubah** sebagai rujukan untuk mencari nilainya dalam memori. Sebab itu, setiap pemboleh ubah perlu diberikan nama.",
      },
      {
        id: "f4-1.3.4-q18",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan jenis data yang tertinggal pada `____` supaya pengisytiharan ini betul.",
        code: "____ lampuMenyala = false;",
        accept: ["boolean"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Jenis data",
        traps: [
          { answer: "Boolean", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "String", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "`false` ialah salah satu daripada dua nilai Boolean, jadi jenis datanya ialah `boolean`. Kata kunci ini ditulis dengan huruf kecil.",
      },
      {
        id: "f4-1.3.4-q19",
        kind: "input",
        skill: "apply",
        prompt: "Satu jenis data tertinggal pada `____`. Jenis manakah yang membolehkan kedua-dua nilai perpuluhan ini ditulis **tanpa** huruf `f` di hujungnya?",
        code: "____ s, t;\ns = 0.5;\nt = 1.1;",
        accept: ["double"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Jenis data",
        traps: [
          { answer: "float", misconception: "mc-f4-1a-java-syntax-literal" },
          { answer: "int", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "Nilai perpuluhan tanpa akhiran `f` disimpan sebagai `double`. Jika `float` digunakan, nilainya perlu ditulis sebagai `0.5f` dan `1.1f`.",
      },
      {
        id: "f4-1.3.4-q20",
        kind: "order",
        skill: "apply",
        prompt: "Gred awal seorang murid ialah B, kemudian dikemas kini kepada A selepas semakan. Susun kod supaya output ialah `Gred terkini : A`.",
        steps: [
          { id: "s1", text: "char gred;" },
          { id: "s2", text: "gred = 'B';" },
          { id: "s3", text: "gred = 'A';" },
          { id: "s4", text: "System.out.println(\"Gred terkini : \" + gred);" },
        ],
        explanation: "Pemboleh ubah mesti diisytiharkan sebelum digunakan. Nilai `'B'` ditetapkan dahulu, kemudian digantikan oleh `'A'`, dan nilai terkini dipaparkan pada baris terakhir.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.5 — Penggunaan Penyataan Umpukan dan Penyataan Aritmetik
  // -------------------------------------------------------------------------
  {
    id: "f4-1.3.5",
    code: "1.3.5",
    title: "Penyataan Umpukan dan Penyataan Aritmetik Java",
    titleMs: "Penyataan Umpukan dan Penyataan Aritmetik Java",
    objective:
      "Menggunakan penyataan umpukan tunggal atau berangkai serta menilai ungkapan aritmetik mengikut keutamaan operasi dalam Java.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f4-1.3.5-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak contoh ungkapan aritmetik pada Rajah 1.23 buku teks (hlm. 68) dan nyatakan nilai akhir `hasil`.",
        code: "int hasil = 30 - 5 + ((2 * 3) / 3);\nSystem.out.println(hasil);",
        accept: ["27"],
        placeholder: "Masukkan nilai integer...",
        traps: [
          { answer: "23", misconception: "mc-f4-1a-operator-precedence" },
          { answer: "29", misconception: "mc-f4-1a-operator-precedence" },
          { answer: "15", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "`2 * 3 = 6`, kemudian `6 / 3 = 2`. Seterusnya dari kiri ke kanan: `30 - 5 + 2 = 25 + 2 = 27`.",
      },
      {
        id: "f4-1.3.5-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak penyataan umpukan berangkai (Rajah 1.22(b) buku teks) di bawah dan nyatakan nilai yang dipaparkan.",
        code: "int p, q, r;\np = q = r = 255;\nq = q - 55;\nSystem.out.println(p + q);",
        accept: ["455"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "510", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "400", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "`p`, `q`, dan `r` masing-masing menerima nilai awal `255`. Selepas `q = q - 55`, nilai `q` menjadi `200` manakala `p` kekal `255`. Maka `255 + 200 = 455`.",
      },
      {
        id: "f4-1.3.5-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan Jadual 1.8 buku teks (hlm. 69), apakah nilai akhir `i` yang dicetak oleh kod berikut?",
        code: "int i = 30;\nint j = 20;\ni = i * j;\nSystem.out.println(i);",
        accept: ["600"],
        placeholder: "Masukkan nilai i...",
        traps: [
          { answer: "30", misconception: "mc-f4-1a-trace-old-value" },
          { answer: "50", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "Nilai `i * j` iaitu `30 * 20 = 600` diumpukkan semula ke dalam pemboleh ubah `i`, menindih nilai lama `30`.",
      },
      {
        id: "f4-1.3.5-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Berhati-hati dengan pembahagian integer dalam Java! Apakah output tepat yang dicetak apabila `(1 / 2)` ditulis menggunakan dua literal integer?",
        code: "int tapak = 6;\nint tinggi = 4;\ndouble luas = (1 / 2) * tapak * tinggi;\nSystem.out.println(luas);",
        accept: ["0.0"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "12.0", misconception: "mc-f4-1a-int-division" },
          { answer: "12", misconception: "mc-f4-1a-int-division" },
        ],
        explanation:
          "Dalam Java, `1 / 2` ialah pembahagian dua integer yang menghasilkan `0` (bahagian perpuluhan dipangkas sebelum didarab), maka `luas` bernilai sifar. Oleh sebab `luas` bertipe `double`, `println` mencetak `0.0`. Sebab itulah Contoh 21 buku teks menulis `(1.0 / 2)` supaya hasilnya `12.0`!",
      },
      {
        id: "f4-1.3.5-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Apakah output tepat yang dicetak oleh segmen kod pengiraan markah berikut?",
        code: "int m1 = 75, m2 = 85, m3 = 80;\ndouble purata = (m1 + m2 + m3) / 3.0;\nSystem.out.println(purata);",
        accept: ["80.0"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "240.0", misconception: "mc-f4-1a-operator-precedence" },
          { answer: "186.67", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "Kurungan memastikan ketiga-tiga markah dijumlahkan dahulu (`75 + 85 + 80 = 240`), kemudian dibahagikan dengan `3.0` menghasilkan `double` `80.0`. Java mencetak nilai `double` dengan titik perpuluhan, maka outputnya `80.0` dan bukan `80`.",
      },
      {
        id: "f4-1.3.5-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak nilai `bayaran` selepas potongan baucar RM3.00 dan kiraan dua unit di bawah.",
        code: "int hargaSeunit = 18;\nint potongan = 3;\nint bayaran = 2 * (hargaSeunit - potongan);\nSystem.out.println(bayaran);",
        accept: ["30"],
        placeholder: "Masukkan jumlah bayaran...",
        traps: [
          { answer: "33", misconception: "mc-f4-1a-operator-precedence" },
          { answer: "15", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Ungkapan dalam kurungan dinilai dahulu: `18 - 3 = 15`, kemudian `2 * 15 = 30`.",
      },
      {
        id: "f4-1.3.5-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Operator modulus `%` dalam Java memulangkan baki pembahagian integer. Apakah nilai yang dicetak oleh kod berikut?",
        code: "int jumlahMurid = 29;\nint saizKumpulan = 6;\nint baki = jumlahMurid % saizKumpulan;\nSystem.out.println(baki);",
        accept: ["5"],
        placeholder: "Masukkan baki...",
        traps: [
          { answer: "4", misconception: "mc-f4-1a-int-division" },
          { answer: "4.83", misconception: "mc-f4-1a-int-division" },
        ],
        explanation:
          "`29` dibahagi `6` ialah `4` kumpulan penuh (`4 * 6 = 24`) dengan baki `5`. Maka `29 % 6` memulangkan `5`.",
      },
      {
        id: "f4-1.3.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Manakah antara penyataan umpukan Java berikut adalah **tidak sah** dan mencetuskan ralat sintaks?",
        options: [
          { id: "a", text: "`10 + 20 = jawapan;`" },
          { id: "b", text: "`jawapan = 10 + 20;`", misconception: "mc-f4-1a-assignment-direction" },
          { id: "c", text: "`p = q = r = 255;`", misconception: "mc-f4-1a-assignment-direction" },
          { id: "d", text: "`i = i - j;`", misconception: "mc-f4-1a-trace-old-value" },
        ],
        answer: "a",
        explanation:
          "Dalam penyataan umpukan Java, sebelah kiri simbol `=` wajib terdiri daripada satu nama pemboleh ubah penerima, manakala ungkapan kiraan berada di sebelah kanan.",
      },
      {
        id: "f4-1.3.5-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang murid ingin mengira purata tiga markah `berat1`, `berat2` dan `berat3` dalam Java. Manakah penyataan aritmetik yang bebas daripada ralat logik keutamaan operasi?",
        options: [
          { id: "a", text: "`double purata = (berat1 + berat2 + berat3) / 3.0;`" },
          { id: "b", text: "`double purata = berat1 + berat2 + berat3 / 3.0;`", misconception: "mc-f4-1a-operator-precedence" },
          { id: "c", text: "`char purata = (berat1 + berat2 + berat3) * 3;`", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "d", text: "`int purata = (berat1 * berat2 * berat3) / 3;`", misconception: "mc-f4-1a-operator-precedence" },
        ],
        answer: "a",
        explanation:
          "Dalam Java, bahagi dibuat sebelum tambah. Tanpa kurungan pada `(berat1 + berat2 + berat3)`, hanya `berat3` dibahagikan dengan `3.0`.",
      },
      {
        id: "f4-1.3.5-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berdasarkan Jadual 1.8 buku teks, manakah padanan simbol operasi matematik dengan notasi pengaturcaraan Java yang betul?",
        options: [
          { id: "a", text: "Darab `×` ditulis sebagai `*` dan bahagi `÷` ditulis sebagai `/`" },
          { id: "b", text: "Darab `×` ditulis sebagai `x` dan bahagi `÷` ditulis sebagai `:`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "c", text: "Darab `×` ditulis sebagai `^` dan bahagi `÷` ditulis sebagai `%`", misconception: "mc-f4-1a-int-division" },
          { id: "d", text: "Tambah `+` ditulis sebagai `&&` dan tolak `−` ditulis sebagai `--`", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        answer: "a",
        explanation:
          "Dalam Java, pendaraban diwakili oleh asterisk `*` manakala pembahagian diwakili oleh garis miring `/`.",
      },
      {
        id: "f4-1.3.5-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output lengkap yang dipaparkan oleh `System.out.println(\"Hasil Tambah ialah: \" + 10 + 20);` berbanding `System.out.println(\"Hasil Tambah ialah: \" + (10 + 20));`?",
        options: [
          {
            id: "a",
            text: "Tanpa kurungan mencetak `Hasil Tambah ialah: 1020`, dengan kurungan mencetak `Hasil Tambah ialah: 30`.",
          },
          {
            id: "b",
            text: "Kedua-duanya mencetak `Hasil Tambah ialah: 30`.",
            misconception: "mc-f4-1a-operator-precedence",
          },
          {
            id: "c",
            text: "Kedua-duanya mencetak `Hasil Tambah ialah: 1020`.",
            misconception: "mc-f4-1a-operator-precedence",
          },
          {
            id: "d",
            text: "Tanpa kurungan mencetak `Hasil Tambah ialah: 30`, dengan kurungan mencetak `Hasil Tambah ialah: 1020`.",
            misconception: "mc-f4-1a-operator-precedence",
          },
        ],
        answer: "a",
        explanation:
          "Apabila operator `+` bermula dengan `String` di sebelah kiri tanpa kurungan, Java mencantumkan `10` dan `20` sebagai teks (`1020`); kurungan `(10 + 20)` memaksa operasi tambah matematik dilakukan dahulu (`30`).",
      },
      {
        id: "f4-1.3.5-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Latihan Formatif 1.3 Soalan 8 (hlm. 73), mengapakah jenis data `double` lebih sesuai berbanding `int` untuk menyimpan hasil pembahagian dua nombor dalam sebuah atur cara am?",
        options: [
          {
            id: "a",
            text: "Kerana bahagian perpuluhan hasil bahagi hilang jika disimpan sebagai `int`.",
          },
          {
            id: "b",
            text: "Kerana jenis data `int` tidak membenarkan penggunaan operator `/` dalam Java.",
            misconception: "mc-f4-1a-int-division",
          },
          {
            id: "c",
            text: "Kerana `double` menggunakan ruang ingatan lebih kecil (1 bit) berbanding `int`.",
            misconception: "mc-f4-1a-datatype-memory",
          },
          {
            id: "d",
            text: "Kerana `double` boleh menyimpan teks mesej ralat secara terus.",
            misconception: "mc-f4-1a-datatype-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "Hasil bahagi dua nombor sering mengandungi bahagian pecahan yang dipangkas jika disimpan sebagai `int`. Jenis data nombor nyata `double` memelihara ketepatan titik perpuluhan bagi operasi pembahagian seperti `7.0 / 2 = 3.5`.",
      },
      {
        id: "f4-1.3.5-q13",
        kind: "input",
        skill: "trace",
        prompt: "Jejak ungkapan berkurungan di bawah. Apakah nombor yang dipaparkan?",
        code: "int hasil = (50 - (4 * 5)) / 3;\nSystem.out.println(hasil);",
        accept: ["10"],
        inputMode: "numeric",
        explanation: "Kurungan paling dalam dikira dahulu: 4 * 5 = 20. Kemudian 50 - 20 = 30, dan akhirnya 30 / 3 = 10.",
      },
      {
        id: "f4-1.3.5-q14",
        kind: "input",
        skill: "trace",
        prompt: "Apakah nombor yang dipaparkan oleh kod ini?",
        code: "int y = 18;\nint x = y;\ny = 5;\nSystem.out.println(x);",
        accept: ["18"],
        inputMode: "numeric",
        explanation: "`x = y` menyimpan nilai `y` pada masa itu, iaitu 18, ke dalam `x`. Apabila `y` kemudian ditukar kepada 5, nilai `x` tidak berubah.",
      },
      {
        id: "f4-1.3.5-q15",
        kind: "input",
        skill: "trace",
        prompt: "Tiga pemboleh ubah diberikan nilai yang sama dalam satu penyataan. Apakah nombor yang dipaparkan?",
        code: "int a, b, c;\na = b = c = 12;\nc = c + 8;\nSystem.out.println(a + c);",
        accept: ["32"],
        inputMode: "numeric",
        traps: [
          { answer: "24", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation: "`a = b = c = 12` menjadikan ketiga-tiga pemboleh ubah 12. Kemudian hanya `c` berubah: 12 + 8 = 20. Jadi `a + c` = 12 + 20 = 32.",
      },
      {
        id: "f4-1.3.5-q16",
        kind: "input",
        skill: "trace",
        prompt: "Nilai `i` dikemas kini dua kali. Apakah nombor yang dipaparkan?",
        code: "int i = 48;\nint j = 6;\ni = i / j;\ni = i - 3;\nSystem.out.println(i);",
        accept: ["5"],
        inputMode: "numeric",
        traps: [
          { answer: "45", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation: "Baris ketiga: `i` = 48 / 6 = 8. Baris keempat menggunakan nilai terkini, jadi `i` = 8 - 3 = 5.",
      },
      {
        id: "f4-1.3.5-q17",
        kind: "input",
        skill: "trace",
        prompt: "Kod ini mengira luas sebuah segi tiga. Apakah nilai yang dipaparkan?",
        code: "double tinggi1 = 8;\ndouble tapak1 = 5;\ndouble luas = (0.5 * tinggi1) * tapak1;\nSystem.out.println(luas);",
        accept: ["20.0", "20", "20.00"],
        inputMode: "numeric",
        explanation: "Kurungan dikira dahulu: 0.5 * 8 = 4.0. Kemudian 4.0 * 5 = 20.0, iaitu separuh daripada tinggi darab tapak.",
      },
      {
        id: "f4-1.3.5-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Tiket dewasa berharga RM12 dan tiket kanak-kanak RM6. `d` ialah bilangan dewasa dan `k` ialah bilangan kanak-kanak. Penyataan manakah mengira `jumlah` yang betul?",
        options: [
          { id: "a", text: "jumlah = (12 + d) * (6 + k);" },
          { id: "b", text: "jumlah = (12 * d) + 6 + k;" },
          { id: "c", text: "jumlah = (12 + 6) * (d + k);" },
          { id: "d", text: "jumlah = (12 * d) + (6 * k);" },
        ],
        answer: "d",
        explanation: "Setiap harga didarab dengan bilangannya sendiri dahulu, kemudian kedua-dua hasil ditambah. Kurungan menunjukkan dengan jelas operasi darab dibuat dahulu.",
      },
      {
        id: "f4-1.3.5-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah maksud penyataan Java `mata = mata + 5;`?",
        options: [
          { id: "a", text: "Komputer menguji sama ada nilai `mata` sama dengan nilai `mata` tambah 5", misconception: "mc-f4-1b-assign-vs-equal" },
          { id: "b", text: "Nilai lama `mata` ditambah 5, lalu hasilnya disimpan semula dalam `mata`" },
          { id: "c", text: "Nilai lama `mata` dikekalkan, dan nilai baharu disimpan dalam pemboleh ubah lain" },
          { id: "d", text: "Penyataan itu ralat kerana nama yang sama tidak boleh muncul dua kali" },
        ],
        answer: "b",
        explanation: "Simbol `=` ialah **umpukan**, bukan ujian sama dengan. Ungkapan di sebelah kanan dikira dahulu menggunakan nilai lama, kemudian hasilnya disimpan dalam `mata`.",
      },
      {
        id: "f4-1.3.5-q20",
        kind: "mcq",
        skill: "recall",
        prompt: "Baris Java manakah ialah **penyataan umpukan**?",
        options: [
          { id: "a", text: "double p;" },
          { id: "b", text: "System.out.println(p);" },
          { id: "c", text: "import java.util.Scanner;" },
          { id: "d", text: "p = 0.123;" },
        ],
        answer: "d",
        explanation: "Penyataan umpukan memberikan nilai kepada pemboleh ubah menggunakan simbol `=`. `double p;` hanya mengisytiharkan pemboleh ubah tanpa memberikan nilai.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.6 — Penulisan Atur Cara untuk Input Papan Kekunci dan Paparan Output
  // -------------------------------------------------------------------------
  {
    id: "f4-1.3.6",
    code: "1.3.6",
    title: "Input Papan Kekunci dan Paparan Output dalam Java",
    titleMs: "Input Papan Kekunci dan Paparan Output dalam Java",
    objective:
      "Menulis atur cara Java menggunakan kelas java.util.Scanner untuk membaca pelbagai jenis input papan kekunci serta memaparkan output dengan System.out.println.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f4-1.3.6-q01",
        kind: "input",
        caseSensitive: true,
        skill: "recall",
        prompt:
          "Lengkapkan baris pertama atur cara Java (Contoh 21 buku teks, hlm. 70) bagi memanggil pustaka `Scanner` sebelum membaca input daripada papan kekunci.",
        code: "import java.util._______;\npublic class LuasSegiTiga {",
        accept: ["Scanner"],
        placeholder: "Nama kelas pustaka...",
        traps: [
          { answer: "Reader", misconception: "mc-f4-1a-scanner-io" },
          { answer: "System", misconception: "mc-f4-1a-scanner-io" },
          { answer: "Input", misconception: "mc-f4-1a-scanner-io" },
          { answer: "scanner", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Kelas `Scanner` dalam pakej `java.util` wajib diimport dengan huruf besar `S`: `import java.util.Scanner;`.",
      },
      {
        id: "f4-1.3.6-q02",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan kaedah objek `Scanner input` bagi membaca nilai integer `tapak` yang ditaip pengguna melalui papan kekunci.",
        code: "Scanner input = new Scanner(System.in);\nSystem.out.println(\"Sila masukkan nilai tapak : \");\nint tapak = input._________();",
        accept: ["nextInt"],
        placeholder: "Kaedah bacaan integer...",
        traps: [
          { answer: "next", misconception: "mc-f4-1a-scanner-io" },
          { answer: "nextDouble", misconception: "mc-f4-1a-scanner-io" },
          { answer: "readInt", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "Kaedah `input.nextInt()` digunakan khusus untuk membaca input integer (`int`) daripada papan kekunci.",
      },
      {
        id: "f4-1.3.6-q03",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 22 buku teks (`infoAnda`, hlm. 71), lengkapkan kaedah `Scanner` untuk membaca satu perkataan rentetan seperti `\"Haziq\"` ke dalam `String nama`.",
        code: "System.out.println(\"Siapakah nama anda? : \");\nString nama = input.____();",
        accept: ["next", "nextLine"],
        placeholder: "Kaedah bacaan String...",
        traps: [
          { answer: "nextString", misconception: "mc-f4-1a-scanner-io" },
          { answer: "nextChar", misconception: "mc-f4-1a-scanner-io" },
        ],
        explanation:
          "Dalam Java `Scanner`, tiada kaedah `nextString()`; rentetan dibaca menggunakan `input.next()` (satu perkataan) atau `input.nextLine()` (sebaris ayat).",
      },
      {
        id: "f4-1.3.6-q04",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Apakah kaedah `Scanner` yang sesuai digunakan untuk membaca nombor perpuluhan bertipe `double` seperti berat `54.5` kg?",
        code: "double berat = input.__________();",
        accept: ["nextDouble"],
        placeholder: "Kaedah bacaan double...",
        traps: [
          { answer: "nextInt", misconception: "mc-f4-1a-scanner-io" },
          { answer: "nextFloat", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation:
          "Bagi pemboleh ubah bertipe `double`, kaedah `input.nextDouble()` digunakan supaya titik perpuluhan dapat dibaca tanpa ralat.",
      },
      {
        id: "f4-1.3.6-q05",
        kind: "input",
        caseSensitive: true,
        skill: "apply",
        prompt:
          "Lengkapkan objek aliran input piawai di dalam kurungan pembina `new Scanner(...)` untuk membaca input daripada papan kekunci.",
        code: "Scanner input = new Scanner(_________);",
        accept: ["System.in"],
        placeholder: "Aliran input papan kekunci...",
        traps: [
          { answer: "System.out", misconception: "mc-f4-1a-scanner-io" },
          { answer: "Scanner.in", misconception: "mc-f4-1a-scanner-io" },
          { answer: "system.in", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation:
          "`System.in` merujuk aliran input piawai (papan kekunci), manakala `System.out` merujuk aliran output piawai (paparan skrin).",
      },
      {
        id: "f4-1.3.6-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak Contoh 21 buku teks (`luasSegiTiga`) apabila pengguna memasukkan `tapak = 6` dan `tinggi = 4`. Apakah output tepat yang dicetak?",
        code: "int tapak = 6;\nint tinggi = 4;\ndouble luas = (1.0 / 2) * tapak * tinggi;\nSystem.out.println(luas);",
        accept: ["12.0"],
        placeholder: "Masukkan output luas...",
        traps: [
          { answer: "0.0", misconception: "mc-f4-1a-int-division" },
          { answer: "24.0", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "`(1.0 / 2)` menilai kepada `0.5` (kerana `1.0` ialah nombor nyata), lalu `0.5 * 6 * 4 = 12.0`. Oleh sebab `luas` bertipe `double`, Java mencetak `12.0`.",
      },
      {
        id: "f4-1.3.6-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan antara atur cara yang menggunakan `Scanner` (`Contoh 21`) dengan atur cara yang diumpukkan nilai tetap dalam kod (`luasSegiTiga2`)?",
        options: [
          {
            id: "a",
            text: "Atur cara `Scanner` menerima nilai berbeza daripada pengguna setiap kali dijalankan.",
          },
          {
            id: "b",
            text: "Atur cara `Scanner` tidak memerlukan kaedah `public static void main(String[] args)`.",
            misconception: "mc-f4-1a-java-syntax-literal",
          },
          {
            id: "c",
            text: "Atur cara tanpa `Scanner` tidak boleh memaparkan sebarang output ke skrin.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "d",
            text: "Atur cara `Scanner` tidak perlu mengisytiharkan jenis data bagi pemboleh ubah penerima input.",
            misconception: "mc-f4-1a-datatype-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "`Scanner` menjadikan atur cara interaktif kerana pengguna bebas memasukkan nilai berbeza melalui papan kekunci setiap kali program dijalankan, tanpa menyunting semula kod sumber.",
      },
      {
        id: "f4-1.3.6-q08",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Merujuk Latihan Formatif 1.3 Soalan 9 (`purataBerat`, hlm. 74), mengapakah baris `Scanner input = new (System.in);` mencetuskan ralat sintaks?",
        options: [
          {
            id: "a",
            text: "Nama kelas `Scanner` tertinggal selepas kata kunci `new`.",
          },
          {
            id: "b",
            text: "`System.in` perlu digantikan dengan `System.out` kerana objek ini memaparkan input.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "c",
            text: "Kata kunci `new` tidak wujud dalam Java; objek dicipta tanpa sebarang kata kunci.",
            misconception: "mc-f4-1a-java-syntax-literal",
          },
          {
            id: "d",
            text: "Pemboleh ubah objek tidak dibenarkan dinamakan sebagai `input`.",
            misconception: "mc-f4-1a-java-syntax-literal",
          },
        ],
        answer: "a",
        explanation:
          "Penciptaan objek `Scanner` wajib menyebut pembina kelas selepas `new`, iaitu `Scanner input = new Scanner(System.in);`.",
      },
      {
        id: "f4-1.3.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan antara `System.out.println(\"Nama : \");` dengan `System.out.print(\"Nama : \");` dalam Java?",
        options: [
          {
            id: "a",
            text: "`println` berpindah ke baris baharu selepas mencetak; `print` kekal pada baris sama.",
          },
          {
            id: "b",
            text: "`print` hanya boleh mencetak nombor integer, manakala `println` hanya untuk rentetan `String`.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "c",
            text: "`println` membaca input papan kekunci, manakala `print` memaparkan output.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "d",
            text: "`print` memadamkan skrin konsol sebelum memaparkan output.",
            misconception: "mc-f4-1a-scanner-io",
          },
        ],
        answer: "a",
        explanation:
          "Akhiran `ln` pada `println` bermaksud *line* (baris baharu); `print` pula mencetak tanpa berpindah ke baris seterusnya.",
      },
      {
        id: "f4-1.3.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java berikut untuk membaca panjang serta lebar sebuah bilik daripada papan kekunci dan memaparkan luasnya.",
        steps: [
          { id: "s1", text: "import java.util.Scanner;" },
          { id: "s2", text: "public class LuasBilik { public static void main(String[] args) {" },
          { id: "s3", text: "    Scanner input = new Scanner(System.in);" },
          { id: "s4", text: "    double panjang = input.nextDouble();" },
          { id: "s5", text: "    double lebar = input.nextDouble();" },
          { id: "s6", text: "    System.out.println(\"Luas bilik: \" + (panjang * lebar)); } }" },
        ],
        altOrders: [["s1", "s2", "s3", "s5", "s4", "s6"]],
        misconception: "mc-f4-1a-scanner-io",
        explanation:
          "Import `java.util.Scanner` di bahagian paling atas, cipta objek `Scanner(System.in)` di dalam `main`, baca `panjang` dan `lebar` (dalam mana-mana tertib, kerana tiada gesaan dan hasil darab tidak berubah), kemudian cetak hasil darabnya.",
      },
      {
        id: "f4-1.3.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun penyataan Java berikut untuk membaca nama serta umur murid dan memaparkan maklumat tersebut seperti Contoh 22 buku teks.",
        steps: [
          { id: "s1", text: "Scanner input = new Scanner(System.in);" },
          { id: "s2", text: "System.out.println(\"Siapakah nama anda? : \");" },
          { id: "s3", text: "String nama = input.next();" },
          { id: "s4", text: "System.out.println(\"Berapakah umur anda? : \");" },
          { id: "s5", text: "int umur = input.nextInt();" },
          { id: "s6", text: "System.out.println(\"Nama : \" + nama + \", Umur : \" + umur);" },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5", "s6"]],
        misconception: "mc-f4-1a-scanner-io",
        explanation:
          "Objek `Scanner` mesti dicipta sebelum bacaan pertama (sama ada sebelum atau selepas gesaan pertama). Setiap gesaan dipaparkan sebelum membaca `String` (`input.next()`) dan `int` (`input.nextInt()`), diikuti cetakan ringkasan output.",
      },
      {
        id: "f4-1.3.6-q12",
        kind: "input",
        skill: "apply",
        prompt: "Baris pertama atur cara ini membolehkan `Scanner` digunakan. Taip kata kunci yang tertinggal pada `____`.",
        code: "____ java.util.Scanner;\npublic class InfoKelas {",
        accept: ["import"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Kata kunci",
        explanation: "Baris `import java.util.Scanner;` diletakkan di bahagian atas atur cara supaya `Scanner` boleh digunakan untuk membaca input.",
      },
      {
        id: "f4-1.3.6-q13",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan kata kunci pada `____` untuk mencipta objek `Scanner` yang membaca papan kekunci.",
        code: "Scanner input = ____ Scanner(System.in);",
        accept: ["new"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Kata kunci",
        explanation: "Objek `Scanner` dicipta dengan `new Scanner(System.in)`. `System.in` merujuk input daripada papan kekunci.",
      },
      {
        id: "f4-1.3.6-q14",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan jenis data pada `____` supaya sepadan dengan kaedah yang membaca nombor bulat.",
        code: "____ bilBuku = input.nextInt();",
        accept: ["int"],
        inputMode: "text",
        caseSensitive: true,
        placeholder: "Jenis data",
        traps: [
          { answer: "String", misconception: "mc-f4-1a-datatype-mismatch" },
          { answer: "Int", misconception: "mc-f4-1a-java-syntax-literal" },
        ],
        explanation: "`nextInt()` membaca nombor bulat daripada papan kekunci, jadi nilainya disimpan dalam pemboleh ubah jenis `int`.",
      },
      {
        id: "f4-1.3.6-q15",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna menaip `8` apabila kod ini dijalankan. Taip nombor yang muncul selepas `Luas : ` pada skrin.",
        code: "Scanner input = new Scanner(System.in);\nint sisi = input.nextInt();\nint luas = sisi * sisi;\nSystem.out.println(\"Luas : \" + luas);",
        accept: ["64"],
        inputMode: "numeric",
        traps: [
          { answer: "16", misconception: "mc-f4-1a-wrong-operator" },
        ],
        explanation: "`nextInt()` menyimpan 8 dalam `sisi`. Kemudian `luas` = 8 * 8 = 64, dan `println` memaparkan teks `Luas : ` diikuti nilai `luas`.",
      },
      {
        id: "f4-1.3.6-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Mengapakah baris `int hobi = input.next();` salah?",
        options: [
          { id: "a", text: "`next()` hanya memaparkan teks dan tidak membaca apa-apa input", misconception: "mc-f4-1a-scanner-io" },
          { id: "b", text: "`hobi` ialah kata kunci Java yang tidak boleh dijadikan nama" },
          { id: "c", text: "`next()` membaca teks, jadi jenisnya sepatutnya `String`" },
          { id: "d", text: "`input` mesti ditulis selepas `next()` dan bukan sebelumnya" },
        ],
        answer: "c",
        explanation: "Hobi ialah teks dan `next()` membaca teks. Oleh itu, baris yang betul ialah `String hobi = input.next();`. Nombor bulat pula dibaca dengan `nextInt()`.",
      },
      {
        id: "f4-1.3.6-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Baris Java di bawah menghasilkan ralat. Apakah kesilapannya?",
        code: "System.out.println(Sila masukkan berat 3 : );",
        options: [
          { id: "a", text: "Teks tidak ditulis dalam petik berkembar" },
          { id: "b", text: "Teks itu sepatutnya dibaca dengan `System.in`", misconception: "mc-f4-1a-scanner-io" },
          { id: "c", text: "Nombor 3 tidak boleh ada dalam teks output" },
          { id: "d", text: "Perkataan `println` perlu ditukar kepada `Scanner`", misconception: "mc-f4-1a-scanner-io" },
        ],
        answer: "a",
        explanation: "Teks yang hendak dipaparkan mesti berada dalam petik berkembar: `System.out.println(\"Sila masukkan berat 3 : \");`.",
      },
      {
        id: "f4-1.3.6-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Semasa kod di dalam `main` ini dijalankan, berapakah nilai yang perlu ditaip oleh pengguna?",
        code: "int harga = 9;\nint bil = 4;\nint jumlah = harga * bil;\nSystem.out.println(\"Jumlah : \" + jumlah);",
        options: [
          { id: "a", text: "Tiada, kerana nilai sudah diumpukkan dalam kod" },
          { id: "b", text: "Satu, iaitu nilai untuk `jumlah` sahaja" },
          { id: "c", text: "Dua, iaitu nilai untuk `harga` dan `bil`" },
          { id: "d", text: "Tiga, iaitu satu nilai bagi setiap pemboleh ubah" },
        ],
        answer: "a",
        explanation: "Kod ini tidak menggunakan `Scanner`. Nilai `harga` dan `bil` telah diumpukkan dalam atur cara, jadi jawapan dikira terus tanpa input daripada papan kekunci.",
      },
      {
        id: "f4-1.3.6-q19",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris atur cara Java yang meminta umur pengguna dan memaparkan umurnya lima tahun lagi.",
        steps: [
          { id: "s1", text: "import java.util.Scanner;" },
          { id: "s2", text: "public class UmurNanti { public static void main(String[] args) {" },
          { id: "s3", text: "    Scanner input = new Scanner(System.in);" },
          { id: "s4", text: "    System.out.println(\"Sila masukkan umur : \");" },
          { id: "s5", text: "    int umur = input.nextInt();" },
          { id: "s6", text: "    int nanti = umur + 5;" },
          { id: "s7", text: "    System.out.println(\"Lima tahun lagi : \" + nanti); } }" },
        ],
        altOrders: [
          ["s1", "s2", "s4", "s3", "s5", "s6", "s7"],
        ],
        explanation: "`Scanner` diimport dan objeknya dicipta sebelum input dibaca. Mesej dipaparkan sebelum pengguna menaip, kemudian nilai dihitung, dan akhirnya hasil dipaparkan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3 — Cabaran Penguasaan 1.3: Pemboleh Ubah, Pemalar dan Jenis Data (Boss)
  // -------------------------------------------------------------------------
  {
    id: "f4-1.3",
    code: "1.3",
    title: "Cabaran Penguasaan 1.3: Pemboleh Ubah, Pemalar dan Jenis Data",
    titleMs: "Cabaran Penguasaan 1.3: Pemboleh Ubah, Pemalar dan Jenis Data",
    objective:
      "Menguasai sepenuhnya jenis data dan kapasiti ingatan Java, skop pemboleh ubah sejagat/setempat, pemalar final, aritmetik serta input/output Scanner.",
    game: "escape-room",
    boss: true,
    draw: 9,
    items: [
      {
        id: "f4-1.3-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan setiap pengisytiharan Java berikut sebagai pemboleh ubah jenis data primitif, pemboleh ubah jenis data bukan primitif, atau pemalar (`final`).",
        buckets: [
          { id: "prim", label: "Pemboleh Ubah Jenis Data Primitif" },
          { id: "nonprim", label: "Pemboleh Ubah Jenis Data Bukan Primitif" },
          { id: "const", label: "Pemalar (final)" },
        ],
        cards: [
          {
            id: "c1",
            text: "`int markah = 88;` dan `char gred = 'A';`",
            bucket: "prim",
            misconception: "mc-f4-1a-primitive-vs-nonprimitive",
          },
          {
            id: "c2",
            text: "`String emel = \"murid@moe.edu.my\";`",
            bucket: "nonprim",
            misconception: "mc-f4-1a-primitive-vs-nonprimitive",
          },
          {
            id: "c3",
            text: "`final double KADAR_DISKAUN = 0.15;`",
            bucket: "const",
            misconception: "mc-f4-1a-final-constant",
          },
          {
            id: "c4",
            text: "`boolean hadir = true;` (kapasiti 1 bit)",
            bucket: "prim",
            misconception: "mc-f4-1a-datatype-memory",
          },
        ],
        explanation:
          "`markah`, `gred` dan `hadir` ialah pemboleh ubah jenis data primitif (`int`, `char`, `boolean`); `emel` ialah pemboleh ubah jenis data bukan primitif (`String`); `KADAR_DISKAUN` diisytiharkan dengan `final`, maka ia pemalar dan bukan lagi pemboleh ubah.",
      },
      {
        id: "f4-1.3-b02",
        kind: "input",
        skill: "apply",
        prompt:
          "Sebuah kelas Java mengisytiharkan `int a, b;` dan `double c;`. Berdasarkan Jadual 1.6 buku teks (`int` = 4 bait, `double` = 8 bait), berapakah jumlah keseluruhan ruang ingatan dalam unit **bait** yang diperuntukkan bagi ketiga-tiga pemboleh ubah itu?",
        accept: ["16", "16bait"],
        placeholder: "Jumlah bait...",
        traps: [
          { answer: "12", misconception: "mc-f4-1a-datatype-memory" },
          { answer: "128", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation:
          "Dua pemboleh ubah `int` mengambil `2 × 4 = 8` bait, ditambah satu pemboleh ubah `double` sebanyak `8` bait: `8 + 8 = 16` bait.",
      },
      {
        id: "f4-1.3-b03",
        kind: "input",
        skill: "trace",
        prompt:
          "Perhatikan kesan *shadowing* antara pemboleh ubah sejagat dan setempat dalam kod Java di bawah. Apakah nilai yang dicetak?",
        code: "public class UjiSkop {\n    static int mata = 100;\n    public static void main(String[] args) {\n        int mata = 45;\n        mata = mata + 15;\n        System.out.println(mata);\n    }\n}",
        accept: ["60"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "115", misconception: "mc-f4-1a-scope-shadowing" },
          { answer: "100", misconception: "mc-f4-1a-scope-shadowing" },
          { answer: "45", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation:
          "Menurut Jadual 1.7 buku teks, apabila pemboleh ubah setempat berkongsi nama yang sama dengan pemboleh ubah sejagat, rujukan dibuat kepada pemboleh ubah setempat yang terdekat (`45 + 15 = 60`).",
      },
      {
        id: "f4-1.3-b04",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak kod Java berikut dengan teliti dan nyatakan output nombor yang dipaparkan.",
        code: "int x = 25;\nint y = 4;\ndouble z = (x / y) + 1.5;\nSystem.out.println(z);",
        accept: ["7.5"],
        placeholder: "Masukkan nilai z...",
        traps: [
          { answer: "7.75", misconception: "mc-f4-1a-int-division" },
          { answer: "6.0", misconception: "mc-f4-1a-operator-precedence" },
        ],
        explanation:
          "Oleh sebab `x` dan `y` kedua-duanya `int`, `25 / 4` menghasilkan pembahagian integer `6` (bukan `6.25`). Kemudian `6 + 1.5 = 7.5`.",
      },
      {
        id: "f4-1.3-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Latihan Formatif 1.3 Soalan 9 (`purataBerat`), klik baris pengiraan yang mengandungi kesilapan jenis data serta formula purata yang salah.",
        lines: [
          "import java.util.Scanner;",
          "public class PurataBerat {",
          "    public static void main(String[] args) {",
          "        Scanner input = new Scanner(System.in);",
          "        int b1 = input.nextInt(), b2 = input.nextInt(), b3 = input.nextInt();",
          "        char purata = (b1 + b2 + b3) * 3;",
          "        System.out.println(\"Purata berat ialah : \" + purata);",
          "    }",
          "}",
        ],
        answer: 5,
        lineTraps: {
          "0": "mc-f4-1a-scanner-io",
          "3": "mc-f4-1a-scanner-io",
          "4": "mc-f4-1a-scanner-io",
        },
        explanation:
          "Baris 6 menggunakan jenis data `char` (aksara) dan mendarab `* 3`; ia sepatutnya menggunakan `double purata = (b1 + b2 + b3) / 3.0;` untuk mengira purata berat.",
      },
      {
        id: "f4-1.3-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mencetuskan ralat kompilasi kerana melanggar peraturan pemalar dalam Java.",
        lines: [
          "public class KiraDiskaun {",
          "    public static void main(String[] args) {",
          "        final double POTONGAN_BAUCAR = 3.00;",
          "        double hargaAsal = 25.50;",
          "        POTONGAN_BAUCAR = 5.00;",
          "        System.out.println(hargaAsal - POTONGAN_BAUCAR);",
          "    }",
          "}",
        ],
        answer: 4,
        lineTraps: {
          "2": "mc-f4-1a-final-constant",
          "3": "mc-f4-1a-datatype-mismatch",
          "5": "mc-f4-1a-operator-precedence",
        },
        explanation:
          "`POTONGAN_BAUCAR` telah diisytiharkan sebagai pemalar menggunakan `final` pada baris 3, maka cubaan mengubah nilainya pada baris 5 menyebabkan ralat kompilasi.",
      },
      {
        id: "f4-1.3-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java untuk mengira harga jualan suatu barang selepas ditolak pemalar baucar `RM3.00` (Kerja Individu 18, hlm. 72).",
        steps: [
          { id: "s1", text: "import java.util.Scanner;" },
          { id: "s2", text: "public class HargaBaucar { public static void main(String[] args) {" },
          { id: "s3", text: "    final double BAUCAR = 3.00;" },
          { id: "s4", text: "    Scanner input = new Scanner(System.in);" },
          { id: "s5", text: "    double hargaBarang = input.nextDouble();" },
          { id: "s6", text: "    System.out.println(\"Harga bersih RM: \" + (hargaBarang - BAUCAR)); } }" },
        ],
        altOrders: [
          ["s1", "s2", "s4", "s3", "s5", "s6"],
          ["s1", "s2", "s4", "s5", "s3", "s6"],
        ],
        misconception: "mc-f4-1a-scanner-io",
        explanation:
          "Pustaka `Scanner` diimport, pemalar `final double BAUCAR = 3.00;` dan objek `Scanner` disediakan, input `double` dibaca, lalu baki bayaran dicetak. Pengisytiharan `BAUCAR` boleh diletakkan di mana-mana dalam `main` asalkan sebelum baris cetakan yang menggunakannya.",
      },
      {
        id: "f4-1.3-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih **semua** pengisytiharan pemboleh ubah dan pemalar Java yang **sah** tanpa ralat sintaks.",
        options: [
          { id: "a", text: "`final int SISI_SEGI_EMPAT = 4;`" },
          { id: "b", text: "`float berat = 48.5f;`" },
          { id: "c", text: "`string namaMurid = 'Aisyah';`", misconception: "mc-f4-1a-java-syntax-literal" },
          { id: "d", text: "`boolean sukaMembaca = true;`" },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Pengisytiharan `string namaMurid = 'Aisyah';` mempunyai dua ralat sintaks Java: `string` ditulis huruf kecil (sepatutnya `String`) dan rentetan menggunakan petik tunggal (sepatutnya petik berkembar `\"Aisyah\"`). Tiga pengisytiharan lain sah: pemalar `final int`, literal `48.5f` berakhiran `f` bagi `float`, dan literal `true` huruf kecil bagi `boolean`.",
      },
      {
        id: "f4-1.3-b09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Latihan Formatif 1.3 Soalan 3 (hlm. 73), pasangan jenis data Java manakah yang paling tepat untuk mewakili `Nama murid`, `Jantina ('L'/'P')`, `Markah bulat`, dan `Purata markah`?",
        options: [
          { id: "a", text: "`String`, `char`, `int`, `double`" },
          { id: "b", text: "`char`, `String`, `boolean`, `int`", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "c", text: "`int`, `int`, `double`, `char`", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "d", text: "`String`, `boolean`, `char`, `float` tanpa akhiran", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        answer: "a",
        explanation:
          "Nama murid ialah rentetan `String`, kod jantina satu aksara ialah `char`, markah penuh ialah integer `int`, manakala purata markah berperpuluhan ialah `double`.",
      },
      {
        id: "f4-1.3-b10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah yang berlaku pada masa larian apabila atur cara memanggil `int umur = input.nextInt();` tetapi pengguna menaip perkataan `\"enam belas\"` pada papan kekunci?",
        options: [
          {
            id: "a",
            text: "Atur cara terhenti dengan ralat masa larian `InputMismatchException`.",
          },
          {
            id: "b",
            text: "Java menukar perkataan `\"enam belas\"` kepada integer `16` secara automatik.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "c",
            text: "Pemboleh ubah `umur` menerima nilai lalai `0` tanpa sebarang ralat.",
            misconception: "mc-f4-1a-scanner-io",
          },
          {
            id: "d",
            text: "Jenis data `umur` berubah kepada `String`.",
            misconception: "mc-f4-1a-datatype-mismatch",
          },
        ],
        answer: "a",
        explanation:
          "`nextInt()` hanya menerima jujukan digit integer yang sah; input huruf tidak sepadan dengan jenis data `int`, lalu mencetuskan `java.util.InputMismatchException` semasa masa larian.",
      },
      {
        id: "f4-1.3-b11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sebuah bilik mempunyai luas dinding keseluruhan `L_dinding`, sebuah pintu berkeluasan `L_pintu` dan dua buah tingkap yang masing-masing berkeluasan `L_tingkap` (Kerja Individu 18). Manakah ungkapan Java yang tepat bagi mengira luas dinding yang perlu dicat (tidak termasuk pintu dan dua tingkap)?",
        options: [
          { id: "a", text: "`L_dinding - (L_pintu + (2 * L_tingkap))`" },
          { id: "b", text: "`L_dinding - L_pintu + (2 * L_tingkap)`", misconception: "mc-f4-1a-operator-precedence" },
          { id: "c", text: "`(L_dinding - L_pintu) * 2 - L_tingkap`", misconception: "mc-f4-1a-operator-precedence" },
          { id: "d", text: "`L_dinding / (L_pintu + (2 * L_tingkap))`", misconception: "mc-f4-1a-operator-precedence" },
        ],
        answer: "a",
        explanation:
          "Jumlah keluasan bukaan ialah `(L_pintu + (2 * L_tingkap))`; tanpa kurungan luar, `(2 * L_tingkap)` akan ditambah kepada dinding dan bukannya ditolak.",
      },
      {
        id: "f4-1.3-b12",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap nilai Java dengan jenis data yang sepadan.",
        pairs: [
          { id: "p1", left: "\"4 Cekal\"", right: "String", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "p2", left: "'C'", right: "char", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "p3", left: "98", right: "int", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "p4", left: "12.75", right: "double", misconception: "mc-f4-1a-datatype-mismatch" },
          { id: "p5", left: "false", right: "boolean", misconception: "mc-f4-1a-datatype-mismatch" },
        ],
        explanation: "Petik berkembar menunjukkan `String`, petik tunggal menunjukkan `char`, nombor tanpa perpuluhan ialah `int`, nombor perpuluhan ialah `double`, dan `false` ialah nilai `boolean`.",
      },
      {
        id: "f4-1.3-b13",
        kind: "input",
        skill: "apply",
        prompt: "Berapakah jumlah ingatan, dalam **bait**, untuk semua pemboleh ubah dalam kod ini?",
        code: "double jarak, laju;\nint jam, minit;\nchar zon, blok;",
        accept: ["28", "28 bait"],
        inputMode: "numeric",
        traps: [
          { answer: "26", misconception: "mc-f4-1a-datatype-memory" },
        ],
        explanation: "Dua `double` = 2 × 8 = 16 bait, dua `int` = 2 × 4 = 8 bait dan dua `char` = 2 × 2 = 4 bait. Jumlahnya 16 + 8 + 4 = 28 bait.",
      },
      {
        id: "f4-1.3-b14",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna menaip `4`. Apakah nombor yang dipaparkan oleh kod ini?",
        code: "final int HARGA = 15;\nScanner input = new Scanner(System.in);\nint bil = input.nextInt();\nint jumlah = (HARGA * bil) + 10;\nSystem.out.println(jumlah);",
        accept: ["70"],
        inputMode: "numeric",
        explanation: "`bil` menerima 4. Kurungan dikira dahulu: 15 * 4 = 60, kemudian ditambah caj 10 menjadi 70. Nilai pemalar `HARGA` kekal 15.",
      },
      {
        id: "f4-1.3-b15",
        kind: "bug",
        skill: "debug",
        prompt: "Kod kedai ini tidak dapat dikompil kerana satu pemboleh ubah digunakan di luar skopnya. Tekan baris yang menyebabkan ralat itu.",
        lines: [
          "public class Kedai {",
          "    static int harga = 5;",
          "    public static void kira() {",
          "        int jumlah = harga * 3;",
          "    }",
          "    public static void main(String[] args) {",
          "        System.out.println(harga);",
          "        System.out.println(jumlah);",
          "    }",
          "}",
        ],
        answer: 7,
        lineTraps: { "3": "mc-f4-1a-scope-global-local", "6": "mc-f4-1a-scope-global-local" },
        explanation: "`jumlah` diisytiharkan di dalam `kira()`, jadi pemboleh ubah setempat ini tidak boleh diakses dalam `main`. `harga` pula ialah pemboleh ubah sejagat, maka baris yang memaparkannya betul.",
      },
      {
        id: "f4-1.3-b16",
        kind: "order",
        skill: "apply",
        prompt: "Dina membaca 2 jam sehari. Susun kod untuk menghitung dan memaparkan jumlah jam membaca dalam seminggu.",
        steps: [
          { id: "s1", text: "final int HARI_SEMINGGU = 7;" },
          { id: "s2", text: "int jamSehari = 2;" },
          { id: "s3", text: "int jamSeminggu = HARI_SEMINGGU * jamSehari;" },
          { id: "s4", text: "System.out.println(\"Jam membaca : \" + jamSeminggu);" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4"],
        ],
        explanation: "Pemalar dan pemboleh ubah mesti diisytiharkan sebelum digunakan dalam pengiraan. Dua baris pertama boleh bertukar tempat, tetapi hasil mesti dihitung sebelum dipaparkan.",
      },
      {
        id: "f4-1.3-b17",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA penyataan yang betul tentang pemboleh ubah dan pemalar dalam Java.",
        options: [
          { id: "a", text: "Nilai pemalar tetap semasa atur cara dijalankan" },
          { id: "b", text: "Pemboleh ubah memegang nilainya selepas program tamat" },
          { id: "c", text: "Kedua-duanya perlu diisytiharkan sebelum digunakan" },
          { id: "d", text: "Nama pemboleh ubah bertukar apabila nilainya berubah" },
          { id: "e", text: "Nilai pemboleh ubah boleh berubah semasa pemprosesan" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Pemalar mempunyai nilai yang tetap. Nilai pemboleh ubah boleh berubah, tetapi namanya kekal, dan pemboleh ubah tidak memegang nilai selepas program tamat.",
      },
      {
        id: "f4-1.3-b18",
        kind: "sort",
        skill: "analyse",
        prompt: "Lengkapkan rajah jenis data. Asingkan setiap jenis data kepada kumpulannya.",
        buckets: [
          { id: "i", label: "Primitif: Integer" },
          { id: "n", label: "Primitif: Nombor nyata" },
          { id: "b", label: "Bukan primitif" },
        ],
        cards: [
          { id: "c1", text: "short", bucket: "i" },
          { id: "c2", text: "long", bucket: "i" },
          { id: "c3", text: "float", bucket: "n" },
          { id: "c4", text: "double", bucket: "n" },
          { id: "c5", text: "String", bucket: "b", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
          { id: "c6", text: "Array", bucket: "b", misconception: "mc-f4-1a-primitive-vs-nonprimitive" },
        ],
        explanation: "`short` dan `long` tergolong dalam integer bersama-sama `byte` dan `int`. `float` dan `double` ialah nombor nyata. `String` dan `Array` ialah gabungan beberapa nilai asas, jadi bukan primitif.",
      },
    ],
  },
];

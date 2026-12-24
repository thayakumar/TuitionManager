import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f3-41-sistem-fail":
    "Mengelirukan data yang belum diproses dengan maklumat, atau gagal membezakan kelebihan sistem pangkalan data berpusat berbanding kelemahan sistem fail.",
  "mc-f3-41-entiti-atribut":
    "Terbalik antara entiti (jadual/objek segi empat tepat dalam ERD) dengan atribut (lajur/medan bulatan bujur dalam ERD) serta rekod (baris data).",
  "mc-f3-41-kekunci":
    "Keliru antara kekunci primer (nilai unik, tidak boleh kosong/null, satu sahaja per jadual) dengan kekunci asing (mengaitkan jadual hubungan, boleh berulang atau lebih daripada satu).",
  "mc-f3-41-kekardinalan":
    "Tersilap menentukan hubungan kekardinalan one to one (1:1) dan one to many (1:M) atau menggunakan simbol ERD yang salah bagi hubungan (sepatutnya rombus).",
  "mc-f3-41-objek-access":
    "Mengelirukan empat objek utama Microsoft Access (Table, Query, Form, Report), jenis data medan (AutoNumber, Short Text maks 255 aksara, Long Text, Number, Date/Time) atau fungsi Enforce Referential Integrity.",
  "mc-f3-41-borang-laporan":
    "Keliru simbol pemilihan medan Form/Report Wizard (>, >>, <, <<) atau jenis susun atur borang (Columnar, Tabular, Datasheet, Justified) dan laporan (Stepped, Block, Outline).",
  "mc-f3-41-sintaks-sql":
    "Tersalah susun klausa SQL (SELECT → FROM → WHERE → ORDER BY), lupa tanda petikan pada kriteria teks WHERE, atau terbalik antara ASC (menaik) dengan DESC (menurun).",
  "mc-f3-41-sql-dbms":
    "Keliru antara SQL (bahasa untuk mencapai dan memanipulasi data) dengan DBMS atau perisian lain, atau tersalah ingat maksud singkatan SQL dan DBMS.",
  "mc-f3-41-boolean-sql":
    "Mengelirukan hasil pertanyaan SQL operator OR (memenuhi salah satu kriteria) dengan operator AND (wajib memenuhi kedua-dua kriteria serentak).",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 4.1.1 — Maksud dan Penggunaan Pangkalan Data dan SQL
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.1",
    code: "4.1.1",
    title: "Maksud & Penggunaan Pangkalan Data dan SQL",
    titleMs: "Maksud dan Penggunaan Pangkalan Data dan SQL",
    game: "group-sort",
    objective:
      "Menerangkan perbezaan data dengan maklumat, evolusi sistem fail kepada pangkalan data serta maksud dan penggunaan SQL.",
    draw: 8,
    items: [
      {
        id: "f3-4.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 4.5 buku teks, asingkan ciri-ciri berikut kepada **Sistem Fail** atau **Sistem Pangkalan Data**.",
        buckets: [
          { id: "fail", label: "Sistem Fail" },
          { id: "db", label: "Sistem Pangkalan Data" },
        ],
        cards: [
          { id: "c1", text: "Capaian ke atas data lambat dan tidak boleh dilakukan secara serentak", bucket: "fail", misconception: "mc-f3-41-sistem-fail" },
          { id: "c2", text: "Kerap berlaku pengulangan data dan perkongsian data terhad", bucket: "fail", misconception: "mc-f3-41-sistem-fail" },
          { id: "c3", text: "Keselamatan data kurang terjamin", bucket: "fail", misconception: "mc-f3-41-sistem-fail" },
          { id: "c4", text: "Data boleh dicapai oleh semua pihak secara serentak dalam masa singkat", bucket: "db", misconception: "mc-f3-41-sistem-fail" },
          { id: "c5", text: "Kawalan data secara berpusat mengelakkan perulangan data yang sama", bucket: "db", misconception: "mc-f3-41-sistem-fail" },
          { id: "c6", text: "Mempunyai kata laluan khusus dan sandaran data yang mantap", bucket: "db", misconception: "mc-f3-41-sistem-fail" },
        ],
        explanation:
          "Evolusi daripada sistem fail kepada sistem pangkalan data menyelesaikan masalah capaian lambat, pengulangan data dan keselamatan data.",
      },
      {
        id: "f3-4.1.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 4.2 buku teks, asingkan ciri berikut kepada **Sistem Fail Secara Manual** atau **Sistem Fail Secara Elektronik**.",
        buckets: [
          { id: "manual", label: "Sistem Fail Secara Manual" },
          { id: "elektronik", label: "Sistem Fail Secara Elektronik" },
        ],
        cards: [
          { id: "c1", text: "Data disimpan dalam fail kertas di dalam kabinet fail", bucket: "manual", misconception: "mc-f3-41-sistem-fail" },
          { id: "c2", text: "Memerlukan ruang fizikal yang besar dan rekod sukar diubah", bucket: "manual", misconception: "mc-f3-41-sistem-fail" },
          { id: "c3", text: "Data direkod dalam fail komputer dan disimpan pada peranti storan", bucket: "elektronik", misconception: "mc-f3-41-sistem-fail" },
          { id: "c4", text: "Rekod lebih senang diubah menggunakan komputer", bucket: "elektronik", misconception: "mc-f3-41-sistem-fail" },
        ],
        explanation:
          "Sistem fail terbahagi kepada manual (kertas & kabinet) dan elektronik (storan komputer), namun kedua-duanya belum bersepadu seperti pangkalan data.",
      },
      {
        id: "f3-4.1.1-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 4.1 buku teks, asingkan pernyataan berikut kepada konsep **Data** atau **Maklumat**.",
        buckets: [
          { id: "data", label: "Data" },
          { id: "maklumat", label: "Maklumat" },
        ],
        cards: [
          { id: "c1", text: "Fakta mentah yang belum diproses dan belum memberi makna lengkap", bucket: "data", misconception: "mc-f3-41-sistem-fail" },
          { id: "c2", text: 'Perkataan terasing seperti "Bunga Raya", "Hibiscus", "28 Julai 1960"', bucket: "data", misconception: "mc-f3-41-sistem-fail" },
          { id: "c3", text: "Hasil pengumpulan, pemprosesan dan penganalisisan data yang bermakna", bucket: "maklumat", misconception: "mc-f3-41-sistem-fail" },
          { id: "c4", text: "Profil lengkap Bunga Kebangsaan yang digunakan untuk membuat keputusan", bucket: "maklumat", misconception: "mc-f3-41-sistem-fail" },
        ],
        explanation:
          "Data ialah fakta mentah yang belum diproses; apabila dikumpul, diproses dan dianalisis, ia menjadi maklumat yang bermakna.",
      },
      {
        id: "f3-4.1.1-q04",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan peranan individu dan bahasa berikut dalam persekitaran pangkalan data (halaman 114 & 117 buku teks).",
        buckets: [
          { id: "peranan", label: "Peranan Manusia" },
          { id: "sql", label: "Ciri Bahasa SQL" },
        ],
        cards: [
          { id: "c1", text: "Pentadbir pangkalan data memastikan sistem sentiasa berfungsi dan terkini", bucket: "peranan", misconception: "mc-f3-41-sistem-fail" },
          { id: "c2", text: "Penganalisis pangkalan data menganalisis serta menyediakan laporan data", bucket: "peranan", misconception: "mc-f3-41-sistem-fail" },
          { id: "c3", text: "Bahasa pengaturcaraan aras tinggi generasi keempat (4GL)", bucket: "sql", misconception: "mc-f3-41-sintaks-sql" },
          { id: "c4", text: "Tidak sensitif huruf besar atau huruf kecil pada kata kuncinya", bucket: "sql", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "Pentadbir dan penganalisis mengurus sistem, manakala SQL ialah bahasa generasi keempat yang tidak sensitif huruf besar/kecil.",
      },
      {
        id: "f3-4.1.1-q05",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan contoh sistem berikut sama ada merupakan aplikasi **Sistem Pangkalan Data** sebenar atau **Bukan Pangkalan Data**.",
        buckets: [
          { id: "ya", label: "Contoh Sistem Pangkalan Data" },
          { id: "bukan", label: "Bukan Sistem Pangkalan Data" },
        ],
        cards: [
          { id: "c1", text: "Sistem Analisis Peperiksaan Sekolah (SAPS)", bucket: "ya", misconception: "mc-f3-41-sistem-fail" },
          { id: "c2", text: "Sistem Inventori Barangan di pasar raya", bucket: "ya", misconception: "mc-f3-41-sistem-fail" },
          { id: "c3", text: "SABRE System (tempahan penerbangan IBM 1960)", bucket: "ya", misconception: "mc-f3-41-sistem-fail" },
          { id: "c4", text: "Kalkulator poket asas tanpa storan rekod", bucket: "bukan", misconception: "mc-f3-41-sistem-fail" },
        ],
        explanation:
          "SAPS, Sistem Inventori Pasar Raya, SABRE (1960) dan IMS Apollo (1968) ialah contoh sistem pangkalan data dalam buku teks.",
      },
      {
        id: "f3-4.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah takrifan **pangkalan data** mengikut halaman 114 buku teks?",
        options: [
          { id: "a", text: "Koleksi data yang saling berhubung dan disimpan secara berpusat tanpa pengulangan data" },
          { id: "b", text: "Koleksi fail elektronik berasingan bagi setiap jabatan tanpa kawalan berpusat", misconception: "mc-f3-41-sistem-fail" },
          { id: "c", text: "Hasil pemprosesan dan penganalisisan data sehingga menjadi bermakna", misconception: "mc-f3-41-sistem-fail" },
          { id: "d", text: "Fail kertas yang disusun mengikut abjad di dalam kabinet fail berpusat di pejabat sekolah", misconception: "mc-f3-41-sistem-fail" },
        ],
        answer: "a",
        explanation:
          "Pangkalan data ialah tempat pengumpulan dan penyimpanan koleksi data yang saling berhubung secara berpusat tanpa pengulangan data yang tidak dikehendaki. Fail elektronik berasingan dan fail kertas dalam kabinet ialah sistem fail, manakala data yang telah diproses sehingga bermakna ialah maklumat.",
      },
      {
        id: "f3-4.1.1-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah maksud singkatan **SQL** dan apakah kegunaan utamanya?",
        options: [
          { id: "a", text: "Structured Query Language, bahasa untuk mencapai dan memanipulasi data" },
          { id: "b", text: "Structured Query Language, perisian pangkalan data seperti Microsoft Access", misconception: "mc-f3-41-sql-dbms" },
          { id: "c", text: "Standard Query List, senarai soalan yang disimpan dalam pangkalan data", misconception: "mc-f3-41-sql-dbms" },
          { id: "d", text: "Structured Question Language, bahasa pengaturcaraan umum seperti Python", misconception: "mc-f3-41-sql-dbms" },
        ],
        answer: "a",
        explanation:
          "SQL (Structured Query Language) ialah bahasa aras tinggi generasi keempat untuk menyimpan, memanipulasi dan mendapatkan data daripada pangkalan data. Microsoft Access ialah DBMS (perisian), bukan SQL, dan SQL bukan bahasa pengaturcaraan umum seperti Python.",
      },
      {
        id: "f3-4.1.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Adakah pernyataan `SELECT * FROM murid;` memberi hasil yang sama dengan `select * from murid;` dalam SQL?",
        options: [
          { id: "a", text: "Ya, kata kunci SQL tidak sensitif huruf besar/kecil" },
          { id: "b", text: "Tidak, huruf kecil mencetuskan ralat sintaks serta-merta", misconception: "mc-f3-41-sintaks-sql" },
          { id: "c", text: "Tidak, hanya huruf besar dikenali sebagai kata kunci SQL", misconception: "mc-f3-41-sintaks-sql" },
          { id: "d", text: "Ya, tetapi hanya jika nama jadual juga ditulis dalam huruf kecil", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Nota fakta halaman 117 menegaskan SQL tidak sensitif huruf; kata kuncinya boleh ditulis dalam huruf besar mahupun huruf kecil.",
      },
      {
        id: "f3-4.1.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara berikut, yang manakah merupakan **kebaikan** menggunakan sistem pangkalan data mengikut Rajah 4.3 buku teks?",
        options: [
          { id: "a", text: "Mengelakkan pengulangan data serta menjaga integriti dan keselamatan data" },
          { id: "b", text: "Membolehkan setiap jabatan menyimpan salinan data sendiri secara berasingan", misconception: "mc-f3-41-sistem-fail" },
          { id: "c", text: "Mengehadkan capaian data kepada seorang pengguna pada satu masa", misconception: "mc-f3-41-sistem-fail" },
          { id: "d", text: "Menyimpan data dalam fail kertas supaya tidak boleh digodam", misconception: "mc-f3-41-sistem-fail" },
        ],
        answer: "a",
        explanation:
          "Rajah 4.3 menyenaraikan empat kebaikan sistem pangkalan data: memudahkan capaian, pengurusan dan pengemaskinian data, mengelakkan pengulangan data, menjaga integriti data dan menjaga keselamatan data. Salinan berasingan bagi setiap jabatan, capaian seorang demi seorang dan fail kertas ialah ciri sistem fail.",
      },
      {
        id: "f3-4.1.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah nama sistem pangkalan data pertama yang diperkenalkan pada tahun 1960 oleh IBM untuk membantu American Airlines mengurus penempahan penerbangan?",
        options: [
          { id: "a", text: "SABRE System" },
          { id: "b", text: "SAPS", misconception: "mc-f3-41-sistem-fail" },
          { id: "c", text: "IBM IMS" },
          { id: "d", text: "Oracle Database" },
        ],
        answer: "a",
        explanation:
          "Fakta halaman 115 menyatakan SABRE System diperkenalkan pada tahun 1960 oleh IBM bersama American Airlines. IBM IMS ialah DBMS yang dibangunkan kemudian untuk program angkasa Apollo, SAPS ialah sistem analisis peperiksaan sekolah, dan Oracle Database ialah DBMS yang lebih moden.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.2 — Entiti dan Atribut
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.2",
    code: "4.1.2",
    title: "Entiti dan Atribut",
    titleMs: "Entiti dan Atribut",
    game: "group-sort",
    objective:
      "Menyenaraikan dan membezakan entiti, atribut, medan dan rekod serta simbol piawainya dalam Gambar Rajah Perhubungan Entiti (ERD).",
    draw: 8,
    items: [
      {
        id: "f3-4.1.2-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 4.3 (persekitaran kantin sekolah, Rajah 4.10 buku teks), asingkan item berikut kepada **Entiti** atau **Atribut**.",
        buckets: [
          { id: "entiti", label: "Entiti" },
          { id: "atribut", label: "Atribut" },
        ],
        cards: [
          { id: "c1", text: "PEKERJA", bucket: "entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "MAKANAN", bucket: "entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Nombor_Telefon", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c4", text: "Alamat", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c5", text: "Jenis_Makanan", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c6", text: "Harga", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
        ],
        explanation:
          "`PEKERJA` dan `MAKANAN` ialah objek kumpulan unik (entiti), manakala `Nombor_Telefon`, `Alamat`, `Jenis_Makanan` dan `Harga` menerangkan ciri-cirinya (atribut).",
      },
      {
        id: "f3-4.1.2-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 4.6 dan Jadual 4.1 buku teks, asingkan ciri berikut kepada **Entiti** atau **Atribut**.",
        buckets: [
          { id: "entiti", label: "Entiti" },
          { id: "atribut", label: "Atribut" },
        ],
        cards: [
          { id: "c1", text: "Diwakili oleh simbol segi empat tepat dalam ERD", bucket: "entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "Diwakili sebagai satu jadual hubungan dalam pangkalan data", bucket: "entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Kumpulan objek sama jenis seperti orang, tempat atau benda", bucket: "entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c4", text: "Diwakili oleh bentuk bulatan bujur (oval) dalam ERD", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c5", text: "Merupakan lajur atau medan dalam jadual pangkalan data", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c6", text: "Menerangkan ciri-ciri sesuatu entiti", bucket: "atribut", misconception: "mc-f3-41-entiti-atribut" },
        ],
        explanation:
          "Entiti dilukis dengan segi empat tepat (jadual), manakala atribut dilukis dengan bulatan bujur (lajur/medan).",
      },
      {
        id: "f3-4.1.2-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bagi persekitaran **Pusat Sumber Sekolah** (Uji Minda 4.2), asingkan item berikut kepada atribut bagi entiti **BUKU** atau atribut bagi entiti **AHLI_MURID**.",
        buckets: [
          { id: "buku", label: "Atribut Entiti BUKU" },
          { id: "murid", label: "Atribut Entiti AHLI_MURID" },
        ],
        cards: [
          { id: "c1", text: "Nombor_ISBN", bucket: "buku", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "Judul_Buku", bucket: "buku", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Nama_Pengarang", bucket: "buku", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c4", text: "ID_Murid", bucket: "murid", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c5", text: "Tingkatan_Kelas", bucket: "murid", misconception: "mc-f3-41-entiti-atribut" },
        ],
        explanation:
          "Setiap atribut diletakkan pada entiti yang diterangkannya secara langsung.",
      },
      {
        id: "f3-4.1.2-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Aktiviti 4.5 (rekod hospital mempunyai data pesakit dan data doktor/wad), asingkan atribut berikut kepada entiti **PESAKIT** atau entiti **RAWATAN_WAD**.",
        buckets: [
          { id: "pesakit", label: "Atribut Entiti PESAKIT" },
          { id: "wad", label: "Atribut Entiti RAWATAN_WAD" },
        ],
        cards: [
          { id: "c1", text: "ID_Pesakit", bucket: "pesakit", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "Tarikh_Lahir", bucket: "pesakit", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Alamat_Rumah", bucket: "pesakit", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c4", text: "No_Wad dan No_Katil", bucket: "wad", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c5", text: "Nama_Doktor", bucket: "wad", misconception: "mc-f3-41-entiti-atribut" },
        ],
        explanation:
          "Butiran peribadi pesakit diletakkan dalam entiti PESAKIT, manakala maklumat penempatan katil dan doktor rawatan diletakkan dalam entiti RAWATAN_WAD.",
      },
      {
        id: "f3-4.1.2-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Jadual 4.1 buku teks, asingkan istilah jadual hubungan berikut mengikut strukturnya.",
        buckets: [
          { id: "jadual", label: "Mewakili Entiti" },
          { id: "lajur", label: "Mewakili Atribut" },
          { id: "baris", label: "Mewakili Satu Rekod" },
        ],
        cards: [
          { id: "c1", text: "Keseluruhan jadual hubungan MURID", bucket: "jadual", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "Medan menegak seperti ID_Murid, Nama dan Jantina", bucket: "lajur", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Satu baris lengkap milik '2016020, Lee Yong Yong, 4.10.01, Lelaki'", bucket: "baris", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c4", text: "Satu baris lengkap milik '2016288, Elizabeth Paul, 30.4.01, Perempuan'", bucket: "baris", misconception: "mc-f3-41-entiti-atribut" },
        ],
        explanation:
          "Dalam jadual hubungan: jadual = entiti, lajur (medan) = atribut, dan baris = satu rekod.",
      },
      {
        id: "f3-4.1.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam Gambar Rajah Perhubungan Entiti (ERD), apakah simbol piawai bagi **entiti** dan **atribut** (Rajah 4.7 buku teks)?",
        options: [
          { id: "a", text: "Entiti: segi empat tepat; Atribut: bulatan bujur (oval)" },
          { id: "b", text: "Entiti: bulatan bujur; Atribut: segi empat tepat", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Entiti: segi empat tepat; Atribut: rombus (diamond)", misconception: "mc-f3-41-entiti-atribut" },
          { id: "d", text: "Entiti: rombus (diamond); Atribut: bulatan bujur (oval)", misconception: "mc-f3-41-kekardinalan" },
        ],
        answer: "a",
        explanation:
          "Simbol piawai ERD mewakili entiti dengan segi empat tepat dan atribut dengan bulatan bujur. Simbol rombus pula mewakili hubungan antara entiti, bukan entiti atau atribut.",
      },
      {
        id: "f3-4.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam sebuah jadual pangkalan data hubungan, **setiap satu baris mendatar** yang mengandungi himpunan data lengkap bagi seorang murid dikenali sebagai:",
        options: [
          { id: "a", text: "Rekod" },
          { id: "b", text: "Medan (Field)", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Pertanyaan (Query)", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Klausa SQL", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Himpunan atribut pada satu baris jadual membentuk satu rekod, manakala himpunan rekod membentuk entiti.",
      },
      {
        id: "f3-4.1.2-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 4.2 (persekitaran makmal komputer, Rajah 4.9 buku teks), yang manakah merupakan pasangan **Entiti → Atribut** yang betul?",
        options: [
          { id: "a", text: "Entiti: KOMPUTER → Atribut: Nombor_Siri, Jenama, Model" },
          { id: "b", text: "Entiti: Nombor_Siri → Atribut: KOMPUTER, Jenama, Model", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Entiti: MAKMAL → Atribut: KOMPUTER, Nombor_Siri, Jenama", misconception: "mc-f3-41-entiti-atribut" },
          { id: "d", text: "Entiti: Jenama → Atribut: KOMPUTER, Model, Buatan, Harga", misconception: "mc-f3-41-entiti-atribut" },
        ],
        answer: "a",
        explanation:
          "Rajah 4.9 melakarkan entiti `KOMPUTER` yang mempunyai empat atribut: `Nombor_Siri`, `Jenama`, `Model` dan `Buatan`. `KOMPUTER` ialah entiti, jadi ia tidak boleh menjadi atribut, manakala `Nombor_Siri` dan `Jenama` ialah atribut, bukan entiti.",
      },
      {
        id: "f3-4.1.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah reka bentuk pangkalan data antara sebuah hospital dengan sebuah pasar raya adalah berbeza?",
        options: [
          { id: "a", text: "Setiap organisasi mempunyai entiti dan atribut yang berbeza" },
          { id: "b", text: "SQL hanya boleh digunakan oleh hospital, bukan oleh pasar raya", misconception: "mc-f3-41-sql-dbms" },
          { id: "c", text: "Hospital tidak dibenarkan mempunyai lebih daripada satu entiti", misconception: "mc-f3-41-entiti-atribut" },
          { id: "d", text: "Pasar raya hanya menggunakan sistem fail manual", misconception: "mc-f3-41-sistem-fail" },
        ],
        answer: "a",
        explanation:
          "Entiti wujud berdasarkan persekitaran tempat pangkalan data dibangunkan (contohnya PESAKIT/DOKTOR di hospital berbanding BARANGAN/PEMBEKAL di pasar raya).",
      },
      {
        id: "f3-4.1.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam perisian pangkalan data hubungan, istilah **lajur** pada sesuatu jadual juga dikenali sebagai:",
        options: [
          { id: "a", text: "Medan (field) yang mewakili satu atribut" },
          { id: "b", text: "Rekod (record) yang mewakili satu baris data", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Kekunci primer yang mengenal pasti setiap rekod", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Entiti yang mewakili keseluruhan jadual", misconception: "mc-f3-41-entiti-atribut" },
        ],
        answer: "a",
        explanation:
          "Setiap lajur dalam jadual dipanggil medan (field) dan mewakili satu atribut bagi entiti tersebut. Baris ialah rekod, keseluruhan jadual ialah entiti, dan kekunci primer hanyalah satu medan khas.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.3 — Kekunci Primer dan Kekunci Asing
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.3",
    code: "4.1.3",
    title: "Kekunci Primer dan Kekunci Asing",
    titleMs: "Kekunci Primer dan Kekunci Asing",
    game: "odd-one-out",
    objective:
      "Mengenal pasti, menerangkan dan membezakan peranan kekunci primer (primary key) serta kekunci asing (foreign key) dalam jadual hubungan.",
    draw: 10,
    items: [
      {
        id: "f3-4.1.3-q01",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA pernyataan yang BENAR mengenai **Kekunci Primer (Primary Key)** mengikut Rajah 4.11 dan halaman 123 buku teks.",
        options: [
          { id: "a", text: "Mempunyai nilai yang unik bagi mengenal pasti setiap rekod dalam jadual" },
          { id: "b", text: "Tidak boleh mengandungi data yang berulang atau sama" },
          { id: "c", text: "Tidak boleh ditinggalkan kosong (null)" },
          { id: "d", text: "Boleh mempunyai tiga kekunci primer berasingan dalam satu jadual yang sama", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Kekunci primer mestilah unik, tidak berulang, tidak boleh kosong (`null`), dan hanya terdapat satu kekunci primer dalam sesebuah jadual.",
      },
      {
        id: "f3-4.1.3-q02",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA pernyataan yang menerangkan **kepentingan Kekunci Primer** mengikut Rajah 4.12 buku teks.",
        options: [
          { id: "a", text: "Mengelakkan pertindihan rekod lama dan baharu" },
          { id: "b", text: "Memelihara integriti data" },
          { id: "c", text: "Menjimatkan ruang storan komputer dan memberi nilai unik untuk simpanan data" },
          { id: "d", text: "Menyulitkan pangkalan data menggunakan Caesar Cipher", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Rajah 4.12 menyenaraikan empat kepentingan kekunci primer: mengelakkan pertindihan rekod, memelihara integriti data, menjimatkan storan dan memberi nilai unik.",
      },
      {
        id: "f3-4.1.3-q03",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA atribut yang **SESUAI** dijadikan sebagai **Kekunci Primer** bagi entiti `MURID`.",
        options: [
          { id: "a", text: "ID_Murid (cth. SM101, SM102)" },
          { id: "b", text: "No_Kad_Pengenalan" },
          { id: "c", text: "Jantina (Lelaki / Perempuan)", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Rumah_Sukan (Garuda / Helang)", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b"],
        explanation:
          "`ID_Murid` dan `No_Kad_Pengenalan` adalah unik bagi setiap individu, manakala `Jantina` dan `Rumah_Sukan` berulang bagi ramai murid.",
      },
      {
        id: "f3-4.1.3-q04",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA pernyataan yang BENAR mengenai **Kekunci Asing (Foreign Key)** (Rajah 4.11 & halaman 123 buku teks).",
        options: [
          { id: "a", text: "Merupakan atribut dalam satu jadual yang merujuk kepada kekunci primer dalam jadual hubungan yang lain" },
          { id: "b", text: "Berfungsi mengaitkan rekod-rekod daripada dua atau lebih entiti yang mempunyai hubungan" },
          { id: "c", text: "Sebuah jadual hubungan boleh mempunyai lebih daripada satu kekunci asing" },
          { id: "d", text: "Wajib mempunyai nilai yang tidak pernah berulang walaupun dalam hubungan 1:M", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Kekunci asing menghubungkan dua jadual hubungan, boleh wujud lebih daripada satu dalam sesebuah jadual, dan nilainya boleh berulang dalam hubungan satu-ke-banyak (`1:M`).",
      },
      {
        id: "f3-4.1.3-q05",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA atribut yang **TIDAK SESUAI** dijadikan kekunci primer dalam sebuah pangkalan data sekolah.",
        options: [
          { id: "a", text: "Nama_Murid (kerana dua murid boleh berkongsi nama yang sama)" },
          { id: "b", text: "Tarikh_Lahir (kerana ramai murid lahir pada tarikh yang sama)" },
          { id: "c", text: "Kaum (kerana nilainya berulang)" },
          { id: "d", text: "No_Daftar_Sekolah yang unik bagi setiap murid", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Nama, tarikh lahir dan kaum boleh berulang antara murid berbeza, maka ketiga-tiganya tidak boleh menjadi kekunci primer.",
      },
      {
        id: "f3-4.1.3-q06",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 4.4 buku teks:\n- Entiti `BUTIR_MURID`: `(ID_Murid, Nama, Jantina, Kaum, Agama)`\n- Entiti `BUTIR_PENJAGA`: `(No_Daftar, ID_Murid, Nama_Ibu, Nama_Bapa, No_Telefon)`\nPilih SEMUA padanan kekunci yang BETUL.",
        options: [
          { id: "a", text: "`ID_Murid` ialah kekunci primer bagi entiti `BUTIR_MURID`" },
          { id: "b", text: "`No_Daftar` ialah kekunci primer bagi entiti `BUTIR_PENJAGA`" },
          { id: "c", text: "`ID_Murid` di dalam `BUTIR_PENJAGA` ialah kekunci asing" },
          { id: "d", text: "`Nama_Bapa` ialah kekunci primer bagi `BUTIR_PENJAGA`", misconception: "mc-f3-41-kekunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "`ID_Murid` mengenal pasti murid secara unik dalam `BUTIR_MURID` dan bertindak sebagai kekunci asing di dalam `BUTIR_PENJAGA` (yang mempunyai kekunci primer `No_Daftar`).",
      },
      {
        id: "f3-4.1.3-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Uji Minda 4.4 (halaman 122 buku teks): satu borang hanya mengandungi **nama, jantina, kaum, alamat rumah dan nombor telefon bimbit** sahaja. Antara atribut tersebut, yang manakah paling sesuai dipilih sebagai kekunci primer?",
        options: [
          { id: "a", text: "Nombor telefon bimbit" },
          { id: "b", text: "Alamat rumah", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Nama penuh", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Gabungan nama dan jantina", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Kekunci primer mesti unik bagi setiap rekod. Nombor telefon bimbit peribadi lazimnya berbeza bagi setiap individu. Alamat rumah dikongsi oleh adik-beradik, nama penuh boleh sama antara dua orang, dan gabungan nama dengan jantina juga boleh berulang. Dalam reka bentuk sebenar, atribut ID khas lebih baik ditambah.",
      },
      {
        id: "f3-4.1.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan antara kekunci primer dan kekunci asing dari segi kemasukan nilai kosong (`null`) mengikut jadual halaman 123 buku teks?",
        options: [
          { id: "a", text: "Kekunci primer tidak boleh kosong; kekunci asing boleh kosong" },
          { id: "b", text: "Kedua-dua kekunci tidak boleh menerima nilai kosong (null)", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Kekunci primer boleh kosong, manakala kekunci asing tidak boleh kosong", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Kedua-dua kekunci boleh kosong selagi nilainya tidak berulang", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Jadual perbandingan halaman 123 menyatakan kekunci primer tidak boleh menerima nilai kosong (`null`), manakala kekunci asing boleh menerima nilai kosong.",
      },
      {
        id: "f3-4.1.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Jadual `BUKU` mempunyai medan `(Kod_Buku, Judul, ID_Murid, ISBN, Tarikh_Pinjaman)` yang dihubungkan dengan jadual `MURID (ID_Murid, Nama, Kelas)`. Apakah kekunci primer dan kekunci asing dalam jadual `BUKU`?",
        options: [
          { id: "a", text: "Kekunci primer: `Kod_Buku`; Kekunci asing: `ID_Murid`" },
          { id: "b", text: "Kekunci primer: `ID_Murid`; Kekunci asing: `Judul`", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Kekunci primer: `Tarikh_Pinjaman`; Kekunci asing: `Kod_Buku`", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Tiada kekunci asing dalam jadual `BUKU`", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 125 buku teks, setiap naskhah buku dikenal pasti secara unik oleh `Kod_Buku` (kekunci primer), manakala `ID_Murid` memautkan buku kepada peminjam dalam jadual `MURID` (kekunci asing).",
      },
      {
        id: "f3-4.1.3-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Di manakah kedudukan lazim kekunci primer dalam susunan lajur sesebuah jadual pangkalan data (nota fakta halaman 121)?",
        options: [
          { id: "a", text: "Pada medan pertama di sebelah paling kiri jadual" },
          { id: "b", text: "Pada baris pertama di bahagian paling atas jadual", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Pada medan terakhir di sebelah paling kanan jadual", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Di mana-mana medan, asalkan nilainya nombor", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Kekunci primer ialah satu medan (lajur), bukan baris, dan kebiasaannya diletakkan pada medan pertama di sebelah kiri jadual. Nilainya tidak semestinya nombor, contohnya `SM101`.",
      },
      {
        id: "f3-4.1.3-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pengatur cara pangkalan data tidak boleh memasukkan dua rekod murid yang kedua-duanya mempunyai `ID_Murid = 'SM101'` ke dalam jadual `MURID`?",
        options: [
          { id: "a", text: "`ID_Murid` ialah kekunci primer yang mesti unik" },
          { id: "b", text: "`ID_Murid` ialah kekunci asing yang tidak boleh berulang", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Huruf `S` tidak dibenarkan dalam medan jenis `Short Text`", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Jadual `MURID` hanya boleh menyimpan satu rekod sahaja", misconception: "mc-f3-41-entiti-atribut" },
        ],
        answer: "a",
        explanation:
          "Kekunci primer menjamin keunikan setiap rekod dan menolak nilai pendua secara automatik. Kekunci asing pula boleh berulang, dan `Short Text` menerima huruf serta nombor.",
      },
      {
        id: "f3-4.1.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam jadual `BUKU` halaman 125, murid `PSS002` (Adam Aqil) muncul pada dua baris buku berbeza (`F101` dan `F102`). Mengapakah `PSS002` dibenarkan berulang di dalam jadual `BUKU`?",
        options: [
          { id: "a", text: "Dalam `BUKU`, `ID_Murid` ialah kekunci asing" },
          { id: "b", text: "Dalam `BUKU`, `ID_Murid` ialah kekunci primer", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Setiap jadual boleh mempunyai lebih daripada satu kekunci primer", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Kekunci primer `ID_Murid` dalam `MURID` boleh berulang", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Dalam jadual `BUKU`, `ID_Murid` ialah kekunci asing. Nilai kekunci asing boleh berulang untuk mewakili seorang murid yang meminjam lebih daripada sebuah buku. Kekunci primer pula mesti unik dan hanya ada satu bagi setiap jadual.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.4 — Kekardinalan antara Entiti dalam Hubungan
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.4",
    code: "4.1.4",
    title: "Kekardinalan Hubungan Entiti (1:1 & 1:M)",
    titleMs: "Kekardinalan (Cardinality) antara Entiti dalam Hubungan",
    game: "group-sort",
    objective:
      "Mengenal pasti dan menjelaskan kekardinalan one to one (1:1) serta one to many (1:M) dalam Gambar Rajah Perhubungan Entiti (ERD).",
    draw: 8,
    items: [
      {
        id: "f3-4.1.4-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Jadual 4.2, Contoh 4.5 dan Uji Kendiri 4.1 buku teks, asingkan setiap situasi hubungan entiti berikut kepada **One to One (1:1)** atau **One to Many (1:M)**.",
        buckets: [
          { id: "satu", label: "One to One (1:1)" },
          { id: "banyak", label: "One to Many (1:M)" },
        ],
        cards: [
          { id: "c1", text: "Seorang pengetua menguruskan sebuah sekolah sahaja", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c2", text: "Seorang guru kelas menguruskan satu kelas sahaja", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c3", text: "Seorang warganegara memiliki satu Pasport Malaysia Antarabangsa", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c4", text: "Seorang murid meminjam banyak buku di perpustakaan", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
          { id: "c5", text: "Seorang murid mendaftar lebih daripada satu acara sukan", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
          { id: "c6", text: "Seorang guru menyemak banyak folio yang dihantar oleh murid", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
        ],
        explanation:
          "Hubungan 1:1 memadankan tepat satu rekod dengan satu rekod, manakala hubungan 1:M memadankan satu rekod dengan satu atau banyak rekod.",
      },
      {
        id: "f3-4.1.4-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Aktiviti 4.3 (folio digital ASK, halaman 126 buku teks), asingkan pernyataan berikut mengikut kekardinalannya.",
        buckets: [
          { id: "satu", label: "Hubungan 1:1" },
          { id: "banyak", label: "Hubungan 1:M" },
        ],
        cards: [
          { id: "c1", text: "Setiap seorang murid perlu menyiapkan satu tugasan folio uniknya sendiri", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c2", text: "Setiap murid mempunyai satu nombor kad pengenalan sahaja", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c3", text: "Setiap murid merujuk pelbagai sumber rujukan bagi tugasan tersebut", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
          { id: "c4", text: "Seorang guru mata pelajaran menyemak kesemua folio murid kelas itu", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
        ],
        explanation:
          "Satu murid → satu tugasan folio dan satu murid → satu nombor kad pengenalan ialah `1:1`. Satu murid → banyak sumber rujukan dan satu guru → banyak folio murid ialah `1:M`.",
      },
      {
        id: "f3-4.1.4-q03",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan komponen Gambar Rajah Perhubungan Entiti (ERD) berikut mengikut bentuk simbol geometri piawainya.",
        buckets: [
          { id: "segiempat", label: "Segi Empat Tepat" },
          { id: "bujur", label: "Bulatan Bujur (Oval)" },
          { id: "rombus", label: "Rombus (Berlian)" },
        ],
        cards: [
          { id: "c1", text: "Entiti MURID dan entiti BUKU", bucket: "segiempat", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c2", text: "Atribut ID_Murid dan Judul", bucket: "bujur", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c3", text: "Hubungan kata kerja 'meminjam'", bucket: "rombus", misconception: "mc-f3-41-kekardinalan" },
          { id: "c4", text: "Hubungan kata kerja 'mengurus'", bucket: "rombus", misconception: "mc-f3-41-kekardinalan" },
        ],
        explanation:
          "Dalam ERD, entiti dilukis sebagai segi empat tepat, atribut sebagai bulatan bujur, dan hubungan kata kerja sebagai rombus.",
      },
      {
        id: "f3-4.1.4-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan situasi dunia sebenar berikut kepada kekardinalan **1:1** atau **1:M**.",
        buckets: [
          { id: "satu", label: "One to One (1:1)" },
          { id: "banyak", label: "One to Many (1:M)" },
        ],
        cards: [
          { id: "c1", text: "Sebuah kereta berdaftar mempunyai satu nombor plat pendaftaran sahaja", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c2", text: "Sebuah negara mempunyai satu ibu negara rasmi", bucket: "satu", misconception: "mc-f3-41-kekardinalan" },
          { id: "c3", text: "Sebuah rumah sukan dianggotai oleh ramai murid", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
          { id: "c4", text: "Seorang pelanggan membuat banyak pesanan belian dalam talian", bucket: "banyak", misconception: "mc-f3-41-kekardinalan" },
        ],
        explanation:
          "Satu rumah sukan mempunyai ramai ahli (`1:M`) dan seorang pelanggan mempunyai banyak pesanan (`1:M`), berbeza dengan nombor plat kereta (`1:1`).",
      },
      {
        id: "f3-4.1.4-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Dalam lakaran ERD `MURID [1] — <meminjam> — [M] BUKU`, asingkan tafsiran setiap bahagian notasi tersebut.",
        buckets: [
          { id: "ent", label: "Nama Entiti" },
          { id: "hub", label: "Kata Kerja Hubungan" },
          { id: "kard", label: "Notasi Kekardinalan" },
        ],
        cards: [
          { id: "c1", text: "MURID dan BUKU", bucket: "ent", misconception: "mc-f3-41-kekardinalan" },
          { id: "c2", text: "meminjam", bucket: "hub", misconception: "mc-f3-41-kekardinalan" },
          { id: "c3", text: "Simbol 1 di sebelah MURID", bucket: "kard", misconception: "mc-f3-41-kekardinalan" },
          { id: "c4", text: "Simbol M di sebelah BUKU", bucket: "kard", misconception: "mc-f3-41-kekardinalan" },
        ],
        explanation:
          "`MURID` dan `BUKU` ialah entiti, `meminjam` ialah kata kerja hubungan di dalam rombus, dan `1` serta `M` ialah petunjuk kekardinalan.",
      },
      {
        id: "f3-4.1.4-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah yang dimaksudkan dengan **kekardinalan (cardinality)** dalam pangkalan data hubungan?",
        options: [
          { id: "a", text: "Perhubungan bilangan rekod antara satu entiti dengan entiti lain" },
          { id: "b", text: "Bilangan atribut (medan) yang dimiliki oleh satu entiti dalam jadual", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Bilangan rekod (baris) yang disimpan dalam satu jadual", misconception: "mc-f3-41-entiti-atribut" },
          { id: "d", text: "Simbol rombus yang mewakili hubungan dalam ERD", misconception: "mc-f3-41-kekardinalan" },
        ],
        answer: "a",
        explanation:
          "Halaman 124 menerangkan kekardinalan merujuk kepada perhubungan antara entiti-entiti dalam satu pangkalan data seperti `1:1` dan `1:M`. Bilangan atribut atau rekod dalam satu jadual bukan kekardinalan, dan rombus hanyalah simbol hubungan dalam ERD.",
      },
      {
        id: "f3-4.1.4-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam Gambar Rajah Perhubungan Entiti (ERD), apakah jenis perkataan dan bentuk simbol yang digunakan untuk mewakili **hubungan** antara dua entiti?",
        options: [
          { id: "a", text: "Kata kerja di dalam simbol rombus" },
          { id: "b", text: "Kata nama khas di dalam simbol bulatan", misconception: "mc-f3-41-kekardinalan" },
          { id: "c", text: "Nombor perpuluhan di dalam segi tiga", misconception: "mc-f3-41-kekardinalan" },
          { id: "d", text: "Arahan SQL di dalam kapsul", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Perhubungan antara dua entiti lazimnya ditulis menggunakan kata kerja (seperti *mengurus*, *meminjam*, *mendaftar*) di dalam simbol rombus.",
      },
      {
        id: "f3-4.1.4-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Selain kekardinalan `one to one (1:1)` dan `one to many (1:M)`, apakah satu lagi jenis kekardinalan yang dinyatakan dalam nota fakta halaman 125 buku teks?",
        options: [
          { id: "a", text: "Many to many (M:N)" },
          { id: "b", text: "Many to one (M:1)", misconception: "mc-f3-41-kekardinalan" },
          { id: "c", text: "Zero to many (0:M)", misconception: "mc-f3-41-kekardinalan" },
          { id: "d", text: "Entity to attribute (E:A)", misconception: "mc-f3-41-entiti-atribut" },
        ],
        answer: "a",
        explanation:
          "Nota fakta halaman 125 menyebut jenis kekardinalan ketiga iaitu *many to many* (`M:N`). `M:1` hanyalah hubungan `1:M` yang dibaca dari arah bertentangan, manakala hubungan entiti dengan atribut bukan kekardinalan.",
      },
      {
        id: "f3-4.1.4-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam satu sekolah, sebuah `JABATAN` (contohnya Bidang Sains & Matematik) mempunyai ramai `GURU`, manakala setiap guru bernaung di bawah satu `JABATAN` utama sahaja. Apakah kekardinalan antara `JABATAN` dan `GURU`?",
        options: [
          { id: "a", text: "One to many (1:M)" },
          { id: "b", text: "One to one (1:1)", misconception: "mc-f3-41-kekardinalan" },
          { id: "c", text: "Tiada hubungan langsung", misconception: "mc-f3-41-kekardinalan" },
          { id: "d", text: "Many to many (M:N)", misconception: "mc-f3-41-kekardinalan" },
        ],
        answer: "a",
        explanation:
          "Satu rekod `JABATAN` berhubung dengan banyak rekod `GURU`, menghasilkan hubungan `1:M` dari `JABATAN` kepada `GURU`. Hubungan ini bukan `M:N` kerana setiap guru bernaung di bawah satu jabatan sahaja.",
      },
      {
        id: "f3-4.1.4-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Bagaimanakah hubungan `1:M` antara `MURID (1)` dan `BUKU (M)` direalisasikan di dalam jadual hubungan pangkalan data?",
        options: [
          { id: "a", text: "`ID_Murid` dari `MURID` menjadi kekunci asing dalam `BUKU`" },
          { id: "b", text: "Semua judul buku disimpan dalam satu medan jadual `MURID`", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "`ID_Buku` daripada `BUKU` menjadi kekunci asing di dalam `MURID`", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "`ID_Murid` menjadi kekunci primer dalam jadual `BUKU`", misconception: "mc-f3-41-kekunci" },
        ],
        answer: "a",
        explanation:
          "Dalam hubungan `1:M`, kekunci primer pada bahagian `1` (`MURID.ID_Murid`) menjadi kekunci asing pada bahagian `M` (`BUKU.ID_Murid`). Jika `ID_Buku` diletakkan dalam `MURID`, seorang murid hanya boleh dikaitkan dengan sebuah buku; `ID_Murid` pula tidak boleh menjadi kekunci primer `BUKU` kerana ia berulang.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.5 — Membina Pangkalan Data (Jadual, Atribut & Hubungan)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.5",
    code: "4.1.5",
    title: "Membina Pangkalan Data dalam DBMS",
    titleMs: "Membina Pangkalan Data (Entiti, Atribut & Hubungan)",
    game: "match-up",
    objective:
      "Membina pangkalan data menggunakan DBMS (Microsoft Access) merangkumi empat objek pangkalan data, jenis data medan, kekunci primer dan hubungan integriti rujukan.",
    draw: 8,
    items: [
      {
        id: "f3-4.1.5-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Merujuk Jadual 4.3 buku teks, padankan empat objek utama pangkalan data dalam Microsoft Access dengan kegunaannya.",
        pairs: [
          {
            id: "p1",
            left: "Jadual (Table)",
            right: "Menyimpan data sesuatu entiti mengikut lajur (medan/atribut) dan baris (rekod)",
          },
          {
            id: "p2",
            left: "Pertanyaan (Query)",
            right: "Meminta dan mencapai data tertentu daripada satu atau lebih jadual",
          },
          {
            id: "p3",
            left: "Borang (Form)",
            right: "Antara muka pengguna yang memudahkan kemasukan, paparan dan pengubahan data",
          },
          {
            id: "p4",
            left: "Laporan (Report)",
            right: "Menyediakan persembahan data berformat daripada jadual atau pertanyaan untuk dicetak",
          },
        ],
        explanation:
          "Empat objek teras dalam Microsoft Access ialah Table, Query, Form dan Report.",
      },
      {
        id: "f3-4.1.5-q02",
        kind: "match",
        skill: "recall",
        prompt:
          "Merujuk Jadual 4.4 buku teks, padankan jenis data (*data type*) medan dalam Microsoft Access dengan penerangannya.",
        pairs: [
          {
            id: "p1",
            left: "AutoNumber",
            right: "Menjana nombor pembilang unik secara automatik dalam susunan menaik",
          },
          {
            id: "p2",
            left: "Text / Short Text",
            right: "Menyimpan teks aksara dengan panjang maksimum terhad kepada 255 aksara",
          },
          {
            id: "p3",
            left: "Memo / Long Text",
            right: "Menyimpan teks panjang sehingga satu Gigabait",
          },
          {
            id: "p4",
            left: "Number",
            right: "Hanya menyimpan nilai angka untuk pengiraan",
          },
          {
            id: "p5",
            left: "Date/Time",
            right: "Menyimpan nilai tarikh dan masa bagi tahun 100 hingga 9999",
          },
        ],
        explanation:
          "Pemilihan jenis data yang tepat bagi setiap medan (atribut) menjimatkan storan dan menjaga ketepatan input.",
      },
      {
        id: "f3-4.1.5-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Merujuk Rajah 4.23 (halaman 136 buku teks), padankan tiga kotak pilihan dalam tetingkap **Edit Relationships** dengan fungsinya.",
        pairs: [
          {
            id: "p1",
            left: "Enforce Referential Integrity",
            right: "Memastikan nilai kekunci asing pada suatu jadual wujud sebagai kekunci primer dalam jadual rujukan",
          },
          {
            id: "p2",
            left: "Cascade Update Related Fields",
            right: "Mengemas kini kekunci asing secara automatik apabila kekunci primer berkaitan berubah",
          },
          {
            id: "p3",
            left: "Cascade Delete Related Records",
            right: "Menghapuskan rekod kekunci asing berkaitan apabila rekod kekunci primer dihapuskan",
          },
        ],
        explanation:
          "Ketiga-tiga pilihan integriti rujukan mengekalkan keselarasan data antara jadual induk dan jadual berkaitan.",
      },
      {
        id: "f3-4.1.5-q04",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan paparan dan menu dalam Microsoft Access dengan tugas yang dilakukan.",
        pairs: [
          {
            id: "p1",
            left: "Design View pada Jadual",
            right: "Mencipta nama medan (Field Name), memilih jenis data dan menetapkan Primary Key",
          },
          {
            id: "p2",
            left: "Datasheet View pada Jadual",
            right: "Memasukkan rekod data secara terus ke dalam baris dan lajur jadual",
          },
          {
            id: "p3",
            left: "Database Tools >> Relationships",
            right: "Menghubungkaitkan atribut sepadan antara dua jadual (contohnya MURID dan MARKAH)",
          },
        ],
        explanation:
          "Design View membina struktur medan dan kekunci, Datasheet View mengisi rekod, dan Relationships membina talian hubungan.",
      },
      {
        id: "f3-4.1.5-q05",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan setiap atribut berikut dengan jenis data Microsoft Access yang paling sesuai.",
        pairs: [
          {
            id: "p1",
            left: "Nama_Murid dan Nama_Kelas",
            right: "Short Text",
          },
          {
            id: "p2",
            left: "Bilangan_Murid (cth. 35)",
            right: "Number",
          },
          {
            id: "p3",
            left: "Tarikh_Pendaftaran",
            right: "Date/Time",
          },
          {
            id: "p4",
            left: "Ulasan_Panjang_Kaunselor",
            right: "Long Text (Memo)",
          },
        ],
        explanation:
          "Nama menggunakan Short Text, bilangan murid menggunakan Number kerana nilainya angka sahaja, tarikh menggunakan Date/Time dan ulasan panjang menggunakan Long Text.",
      },
      {
        id: "f3-4.1.5-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah maksud singkatan **DBMS** dan apakah contoh perisian DBMS selain Microsoft Access yang disenaraikan pada halaman 127 buku teks?",
        options: [
          { id: "a", text: "Database Management System, contohnya MySQL dan Oracle" },
          { id: "b", text: "Database Management System, contohnya bahasa SQL dan Python", misconception: "mc-f3-41-sql-dbms" },
          { id: "c", text: "Data Base Machine Software, contohnya MySQL dan Oracle", misconception: "mc-f3-41-sql-dbms" },
          { id: "d", text: "Database Management System, contohnya Microsoft Excel dan Word", misconception: "mc-f3-41-sql-dbms" },
        ],
        answer: "a",
        explanation:
          "DBMS bermaksud Database Management System (Sistem Pengurusan Pangkalan Data). Contohnya Microsoft Access, MySQL, Oracle, DB2, Informix, Sybase, PostgreSQL dan SQL Server. SQL dan Python ialah bahasa, manakala Excel dan Word bukan perisian pangkalan data.",
      },
      {
        id: "f3-4.1.5-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Simbol manakah yang **TIDAK dibenarkan** terkandung di dalam nama atribut/medan dalam Microsoft Access?",
        options: [
          { id: "a", text: "Titik (`.`) dan tanda seruan (`!`) seperti `ID.Murid!`" },
          { id: "b", text: "Garis bawah (`_`) dan tanda sempang (`-`) seperti `ID_Murid`", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Huruf besar A hingga Z dan huruf kecil a hingga z", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Angka 1 hingga 9 pada hujung nama seperti `Markah1`", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Buku teks (hlm. 131) menyatakan nama atribut tidak boleh mengandungi simbol seperti titik (`.`), tanda seruan (`!`) dan tanda sama dengan (`=`). Huruf, angka, garis bawah dan tanda sempang dibenarkan.",
      },
      {
        id: "f3-4.1.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk nota fakta halaman 132 buku teks, mengapakah amalan menggunakan garis bawah `_` seperti `Nama_Murid` (tanpa ruang kosong) sangat digalakkan walaupun Access membenarkan ruang kosong?",
        options: [
          { id: "a", text: "Dalam pernyataan SQL, nama atribut tidak boleh dijarakkan dengan ruang kosong" },
          { id: "b", text: "Ruang kosong menukarkan jenis data medan itu kepada `Number`", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Garis bawah menjadikan medan itu kekunci primer secara automatik", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "Nama medan dengan garis bawah dipaparkan sebagai tajuk borang secara automatik", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "Dalam penulisan SQL (seperti `SELECT Nama_Murid FROM MURID`), nama atribut yang dijarakkan tanpa pengikat khas akan mencetuskan ralat sintaks.",
      },
      {
        id: "f3-4.1.5-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Uji Minda 4.13 (halaman 148): jika `ID_Murid` dalam jadual `MURID` menggunakan format `'SM101'` (`Short Text`), apakah jenis data yang WAJIB ditetapkan pada kekunci asing `ID_Murid` dalam jadual `MARKAH`?",
        options: [
          { id: "a", text: "`Short Text`" },
          { id: "b", text: "`Date/Time`", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "`Number`", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "`AutoNumber`", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Kekunci asing wajib sepadan jenis datanya dengan kekunci primer yang dirujuk, jadi `ID_Murid` dalam `MARKAH` juga `Short Text`. Untuk mewujudkan hubungan dan Enforce Referential Integrity, medan penghubung pada kedua-dua jadual mesti mempunyai jenis data yang sepadan; `AutoNumber` dan `Number` tidak boleh menyimpan nilai seperti `SM101`.",
      },
      {
        id: "f3-4.1.5-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.15 buku teks, apakah urutan langkah perancangan yang betul sebelum menghasilkan objek jadual, borang, pertanyaan dan laporan bagi sistem `SisMaP`?",
        options: [
          { id: "a", text: "Tujuan → Entiti → Atribut → Hubungan dan kekardinalan → Hasilkan pangkalan data" },
          { id: "b", text: "Tujuan → Atribut → Entiti → Hubungan dan kekardinalan → Hasilkan pangkalan data", misconception: "mc-f3-41-entiti-atribut" },
          { id: "c", text: "Entiti → Atribut → Tujuan → Hubungan dan kekardinalan → Hasilkan pangkalan data" },
          { id: "d", text: "Tujuan → Entiti → Atribut → Hasilkan pangkalan data → Hubungan dan kekardinalan" },
        ],
        answer: "a",
        explanation:
          "Rajah 4.15 menggariskan 5 langkah teratur: tujuan → entiti → atribut → hubungan/kekardinalan → pembinaan pangkalan data. Tujuan menentukan entiti yang diperlukan, atribut hanya boleh ditentukan selepas entiti dikenal pasti, dan hubungan dirancang sebelum pangkalan data dihasilkan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.6 — Menghasilkan Borang dan Memasukkan Data Melalui Borang
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.6",
    code: "4.1.6",
    title: "Menghasilkan Borang & Kemasukan Data",
    titleMs: "Menghasilkan Borang dan Memasukkan Data Melalui Borang",
    game: "parsons",
    objective:
      "Menghasilkan borang (form) menggunakan Form Wizard serta memasukkan dan mengurus rekod data melalui borang.",
    draw: 8,
    items: [
      {
        id: "f3-4.1.6-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.25 buku teks, susun langkah menghasilkan `BORANG MURID` menggunakan **Form Wizard** dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Pada bar menu, klik tab Create dan pilih Form Wizard" },
          { id: "s2", text: "Pilih jadual MURID dan klik butang >> untuk memindahkan semua medan ke Selected Fields, kemudian klik Next" },
          { id: "s3", text: "Pilih jenis susun atur Columnar dan klik Next" },
          { id: "s4", text: "Taipkan tajuk nama borang sebagai BORANG MURID dan klik Finish" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Form Wizard membimbing pembinaan borang melalui pemilihan jadual/medan (`>>`), pemilihan susun atur (`Columnar`), dan penamaan borang (`Finish`).",
      },
      {
        id: "f3-4.1.6-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.27 buku teks, susun langkah membina borang gabungan daripada **dua jadual berhubungan** (`MURID` dan `MARKAH`).",
        steps: [
          { id: "s1", text: "Klik tab Create >> Form Wizard, pilih jadual MURID dan klik >>" },
          { id: "s2", text: "Pilih pula jadual MARKAH dalam tetingkap yang sama, klik >> dan klik Next" },
          { id: "s3", text: "Pilih opsyen Form with subform(s) dan klik Next" },
          { id: "s4", text: "Pilih susun atur Datasheet bagi subform, namakan kedua-dua borang dan klik Finish" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Memilih medan daripada dua jadual berhubung menghasilkan satu borang utama berserta subborang (`Form with subform(s)`).",
      },
      {
        id: "f3-4.1.6-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.28 buku teks, susun langkah **menambah rekod baharu** ke dalam pangkalan data menggunakan borang yang telah dibina.",
        steps: [
          { id: "s1", text: "Buka borang dan klik ikon New (blank) record [>*] di bahagian bar navigasi bawah borang" },
          { id: "s2", text: "Taipkan data murid pada ruangan kosong Borang Murid dan data markah pada Subform" },
          { id: "s3", text: "Tekan kekunci Enter untuk menyimpan dan beralih ke kemasukan seterusnya" },
          { id: "s4", text: "Buka jadual MURID dan MARKAH untuk mengesahkan bilangan rekod baharu telah bertambah" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Rekod yang dimasukkan melalui borang akan disimpan secara automatik ke dalam jadual hubungan asal.",
      },
      {
        id: "f3-4.1.6-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Jika anda tersilap memindahkan kesemua medan ke `Selected Fields` dan hanya mahu memilih **dua medan tertentu sahaja**, susun tindakan pembetulan dalam tetingkap Form Wizard.",
        steps: [
          { id: "s1", text: "Klik butang << untuk memindahkan balik semua medan ke ruangan Available Fields" },
          { id: "s2", text: "Klik medan pertama yang dikehendaki dan klik butang tunggal >" },
          { id: "s3", text: "Klik medan kedua yang dikehendaki dan klik butang tunggal >, kemudian klik Next" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Butang `<<` memulangkan semua medan, manakala butang `>` memindahkan satu medan yang dipilih pada satu masa.",
      },
      {
        id: "f3-4.1.6-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran navigasi rekod pada bahagian bawah borang (Jadual 4.5): daripada rekod pertama, pergi ke rekod seterusnya, kemudian lompat ke rekod terakhir, dan akhirnya cipta rekod kosong baharu.",
        steps: [
          { id: "s1", text: "Klik butang |<" },
          { id: "s2", text: "Klik butang >" },
          { id: "s3", text: "Klik butang >|" },
          { id: "s4", text: "Klik butang >*" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Jadual 4.5 menerangkan fungsi butang navigasi rekod: `|<` (pertama), `<` (sebelumnya), `>` (berikutnya), `>|` (terakhir) dan `>*` (rekod baharu).",
      },
      {
        id: "f3-4.1.6-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi utama objek **borang (form)** dalam sebuah sistem pangkalan data?",
        options: [
          { id: "a", text: "Antara muka untuk memasukkan, memaparkan dan mengubah suai rekod" },
          { id: "b", text: "Memaparkan ringkasan data berkumpulan dalam format yang sedia untuk dicetak", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Menggantikan jadual supaya data tidak disimpan di dalam jadual", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Menapis rekod yang memenuhi kriteria tertentu daripada jadual", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Borang bertindak sebagai antara muka pengguna supaya kemasukan dan pengurusan rekod lebih teratur berbanding mengedit jadual mentah secara langsung. Data tetap disimpan dalam jadual; ringkasan bercetak ialah fungsi laporan dan penapisan rekod ialah fungsi pertanyaan.",
      },
      {
        id: "f3-4.1.6-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam tetingkap Form Wizard (halaman 141 buku teks), apakah perbezaan antara butang `>` dengan butang `>>`?",
        options: [
          { id: "a", text: "`>` memindahkan satu medan terpilih; `>>` memindahkan semua medan" },
          { id: "b", text: "`>` memindahkan semua medan; `>>` memindahkan satu medan terpilih", misconception: "mc-f3-41-borang-laporan" },
          { id: "c", text: "`>` memindahkan satu medan; `>>` mengembalikan semua medan ke senarai asal", misconception: "mc-f3-41-borang-laporan" },
          { id: "d", text: "`>` untuk isihan menaik; `>>` untuk isihan menurun", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "`>` memindahkan medan tunggal yang dipilih; `>>` memindahkan semua medan serentak ke ruangan medan terpilih. Butang `<` dan `<<` pula mengembalikan medan ke senarai asal.",
      },
      {
        id: "f3-4.1.6-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Merujuk jadual jenis susun atur borang pada halaman 142 buku teks, susun atur manakah yang **memaparkan rekod satu demi satu** pada skrin?",
        options: [
          { id: "a", text: "Columnar" },
          { id: "b", text: "Tabular (memaparkan semua rekod dalam bentuk jadual)", misconception: "mc-f3-41-borang-laporan" },
          { id: "c", text: "Datasheet (memaparkan semua rekod seperti helaian data)", misconception: "mc-f3-41-borang-laporan" },
          { id: "d", text: "Landscape", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "Susun atur `Columnar` memaparkan satu rekod pada satu masa supaya pengguna fokus mengisi medan tanpa tersalah baris.",
      },
      {
        id: "f3-4.1.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa memasukkan rekod baharu menggunakan `Borang Murid` yang mempunyai `Borang Markah (Subform)` (halaman 146–147), mengapakah pengguna TIDAK perlu menaip semula `ID_Murid` di dalam Subform?",
        options: [
          { id: "a", text: "Borang dan subborang berhubung melalui `ID_Murid`, jadi ia diisi automatik" },
          { id: "b", text: "Jadual `MARKAH` tidak mempunyai medan `ID_Murid` langsung", misconception: "mc-f3-41-kekunci" },
          { id: "c", text: "Subborang hanya memaparkan data dan tidak menyimpan sebarang rekod", misconception: "mc-f3-41-borang-laporan" },
          { id: "d", text: "`ID_Murid` ialah medan `AutoNumber` yang dijana sendiri oleh Access dalam setiap jadual", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Kelebihan `Form with subform(s)` ialah kekunci penghubung `ID_Murid` diselaraskan secara automatik tanpa perlu ditaip berulang kali.",
      },
      {
        id: "f3-4.1.6-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Jika jenis data sesuatu medan ditetapkan sebagai `Number`, apakah **nilai lalai (default value)** yang terpapar pada ruangan borang kosong baharu (nota fakta halaman 146)?",
        options: [
          { id: "a", text: "0" },
          { id: "b", text: "100", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Kosong (tiada nilai)", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "-1", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Dalam Microsoft Access, medan berjenis data `Number` diberikan nilai lalai sifar (`0`).",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.7 — Penggunaan Pernyataan-pernyataan SQL (SELECT, WHERE, ORDER BY)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.7",
    code: "4.1.7",
    title: "Pernyataan SQL: SELECT, WHERE & ORDER BY",
    titleMs: "Penggunaan Pernyataan-pernyataan SQL",
    game: "code-complete",
    objective:
      "Menggunakan arahan SQL yang melibatkan SELECT...FROM, SELECT...WHERE dan SELECT...ORDER BY (ASC/DESC).",
    draw: 9,
    items: [
      {
        id: "f3-4.1.7-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan simbol aksara khas dalam pernyataan SQL berikut untuk mencapai **kesemua atribut** daripada entiti `MURID` (Contoh 2 halaman 151 buku teks):\n\n`SELECT ____ FROM MURID;`",
        accept: ["*"],
        placeholder: "Taip satu simbol...",
        traps: [
          { answer: "ALL", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "#", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "Simbol asterisk (`*`) selepas `SELECT` mencapai kesemua atribut (medan) yang terdapat dalam jadual.",
      },
      {
        id: "f3-4.1.7-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci klausa SQL untuk menapis rekod yang memenuhi kriteria tertentu sahaja:\n\n`SELECT Nama_Murid, Kaum FROM MURID ____ Jantina = \"PEREMPUAN\";`",
        accept: ["WHERE"],
        placeholder: "Taip kata kunci SQL...",
        traps: [
          { answer: "IF", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "WHEN", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "Klausa `WHERE` digunakan untuk menyatakan syarat kriteria penapisan rekod.",
      },
      {
        id: "f3-4.1.7-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci SQL untuk mengisih hasil pertanyaan mengikut `Nama_Murid` secara **menaik (A hingga Z)** (Jadual 4.8 buku teks):\n\n`SELECT Nama_Murid FROM MURID ORDER BY Nama_Murid ____;`",
        accept: ["ASC"],
        placeholder: "ASC atau DESC",
        traps: [
          { answer: "DESC", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "UP", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "`ASC` (Ascending) mengisih rekod secara menaik dari A ke Z (atau nilai kecil ke besar).",
      },
      {
        id: "f3-4.1.7-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci SQL untuk mengisih rekod `ID_Guru` mengikut urutan **menurun (Z hingga A / besar ke kecil)** seperti Pertanyaan 4 Aktiviti 4.6:\n\n`SELECT ID_Guru, Nama_Guru FROM GURU_PENASIHAT ORDER BY ID_Guru ____;`",
        accept: ["DESC"],
        placeholder: "ASC atau DESC",
        traps: [
          { answer: "ASC", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "DOWN", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "`DESC` (Descending) mengisih rekod secara menurun dari Z ke A (contohnya GP05 hingga GP01).",
      },
      {
        id: "f3-4.1.7-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci SQL yang menyatakan nama entiti/jadual sumber bagi capaian data:\n\n`SELECT ID_Murid, Nama_Murid ____ MURID;`",
        accept: ["FROM"],
        placeholder: "Taip kata kunci SQL...",
        traps: [
          { answer: "IN", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "TABLE", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "Pernyataan `FROM` menyatakan secara spesifik nama entiti (jadual) tempat atribut dicapai.",
      },
      {
        id: "f3-4.1.7-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi jadual `MURID` (Rajah 4.30 buku teks: 8 orang murid yang terdiri daripada 4 `PEREMPUAN` dan 4 `LELAKI`). Berapakah bilangan baris rekod yang terpapar bagi pertanyaan berikut?\n\n```sql\nSELECT Nama_Murid, Jantina\nFROM MURID\nWHERE Jantina = \"PEREMPUAN\";\n```",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "8", misconception: "mc-f3-41-sintaks-sql" },
          { answer: "2", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "Hanya rekod yang memenuhi kriteria `Jantina = \"PEREMPUAN\"` dipulangkan, iaitu 4 rekod (Damia, Dhia, Jessica dan Devi).",
      },
      {
        id: "f3-4.1.7-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pernyataan `SELECT Nama_Murid FROM MURID WHERE Kaum = MELAYU;` tidak memaparkan senarai murid berkaum Melayu seperti yang dikehendaki (nota fakta halaman 152)?",
        options: [
          { id: "a", text: 'Nilai teks `MELAYU` tidak diapit tanda petikan (`"MELAYU"`)' },
          { id: "b", text: "Kata kunci `SELECT` mesti ditulis dalam huruf kecil", misconception: "mc-f3-41-sintaks-sql" },
          { id: "c", text: "Tanda koma bernoktah `;` tidak dibenarkan di hujung pernyataan", misconception: "mc-f3-41-sintaks-sql" },
          { id: "d", text: "Klausa `WHERE` mesti ditulis sebelum klausa `FROM`", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Kriteria berjenis teks dalam klausa `WHERE` wajib diletakkan di dalam tanda petikan (`\"MELAYU\"` atau `'MELAYU'`). Buku teks (hlm. 152) menyebut kesilapan ini ralat sintaks. Tanpa tanda petikan, `MELAYU` dianggap nama medan, bukan nilai teks: Access memaparkan kotak *Enter Parameter Value*, manakala DBMS lain melaporkan medan `MELAYU` tidak wujud.",
      },
      {
        id: "f3-4.1.7-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 4.6 (jadual `GURU_PENASIHAT`), pernyataan SQL manakah memaparkan `ID_Guru`, `ID_Murid`, `Nama_Guru` dan `Unit_Beruniform` khusus untuk unit **KADET POLIS** sahaja?",
        options: [
          { id: "a", text: 'SELECT ID_Guru, ID_Murid, Nama_Guru, Unit_Beruniform FROM GURU_PENASIHAT WHERE Unit_Beruniform = "KADET POLIS";' },
          { id: "b", text: "SELECT ID_Guru, ID_Murid, Nama_Guru, Unit_Beruniform FROM GURU_PENASIHAT WHERE Unit_Beruniform = KADET POLIS;", misconception: "mc-f3-41-sintaks-sql" },
          { id: "c", text: 'SELECT ID_Guru, ID_Murid, Nama_Guru, Unit_Beruniform FROM GURU_PENASIHAT ORDER BY Unit_Beruniform = "KADET POLIS";', misconception: "mc-f3-41-sintaks-sql" },
          { id: "d", text: 'SELECT ID_Guru, ID_Murid, Nama_Guru, Unit_Beruniform WHERE Unit_Beruniform = "KADET POLIS" FROM GURU_PENASIHAT;', misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Empat atribut yang dikehendaki disenaraikan selepas `SELECT`, diikuti `FROM GURU_PENASIHAT` dan syarat `WHERE Unit_Beruniform = \"KADET POLIS\"`. Nilai teks mesti diapit tanda petikan, `ORDER BY` hanya mengisih (tidak menapis), dan `FROM` mesti ditulis sebelum `WHERE`.",
      },
      {
        id: "f3-4.1.7-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam Microsoft Access, apakah urutan menu untuk membuka ruang menaip arahan SQL secara terus (Rajah 4.36 buku teks)?",
        options: [
          { id: "a", text: "Create >> Query Design, tambah jadual, kemudian View >> SQL View" },
          { id: "b", text: "Create >> Query Wizard, pilih jadual, kemudian View >> Design View", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Create >> Table Design, tambah medan, kemudian View >> SQL View", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Create >> Form Wizard, pilih jadual, kemudian View >> Layout View", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "Rajah 4.36 menunjukkan langkah `Create >> Query Design`, pilih jadual, klik `View >> SQL View`, taip pernyataan SQL dan klik `Run`. Table Design dan Form Wizard membina jadual dan borang, manakala Design View bukan ruang menaip SQL.",
      },
      {
        id: "f3-4.1.7-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun keempat-empat klausa pernyataan SQL berikut mengikut tertib sintaks piawai yang betul.",
        steps: [
          { id: "s1", text: "SELECT Nama_Murid, Jantina, Kaum" },
          { id: "s2", text: "FROM MURID" },
          { id: "s3", text: 'WHERE Jantina = "PEREMPUAN"' },
          { id: "s4", text: "ORDER BY Nama_Murid ASC;" },
        ],
        misconception: "mc-f3-41-sintaks-sql",
        explanation:
          "Urutan klausa SQL wajib mematuhi tertib `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
      },
      {
        id: "f3-4.1.7-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.36 buku teks, susun langkah melaksanakan dan menyimpan pertanyaan SQL sebagai `PERTANYAAN 1` dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Buka Query Design dan tukar paparan kepada SQL View" },
          { id: "s2", text: "Taipkan pernyataan SELECT * FROM MURID;" },
          { id: "s3", text: "Klik butang Run (!) untuk memaparkan hasil capaian data" },
          { id: "s4", text: "Klik kanan pada tab Query1, pilih Save dan namakannya PERTANYAAN 1" },
        ],
        misconception: "mc-f3-41-objek-access",
        explanation:
          "Selepas menaip kod dalam SQL View, klik Run untuk menguji output sebelum menyimpannya dengan nama yang bermakna.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.8 — Pernyataan SQL Melibatkan Ungkapan Boolean (OR & AND)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.8",
    code: "4.1.8",
    title: "Pernyataan SQL Ungkapan Boolean (OR & AND)",
    titleMs: "Penggunaan Pernyataan SQL yang Melibatkan Ungkapan Boolean",
    game: "trace-predict",
    objective:
      "Menggunakan dan menjejak hasil arahan SQL yang melibatkan operator logik OR dan operator logik AND dalam klausa WHERE.",
    draw: 10,
    items: [
      {
        id: "f3-4.1.8-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Contoh 4.6 (Rajah 4.37 & 4.38 buku teks), diberi 8 rekod `MURID`:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nBerapakah bilangan rekod yang dipaparkan bagi `WHERE Jantina = \"PEREMPUAN\" OR Kaum = \"MELAYU\"`?",
        accept: ["6"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "2", misconception: "mc-f3-41-boolean-sql" },
          { answer: "8", misconception: "mc-f3-41-boolean-sql" },
          { answer: "4", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Operator `OR` memilih rekod yang memenuhi salah satu atau kedua-dua syarat: SM101, SM102, SM103, SM106, SM107 dan SM108 (6 rekod; hanya SM104 dan SM105 tidak memenuhi kedua-duanya).",
      },
      {
        id: "f3-4.1.8-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Contoh 4.7 (Rajah 4.39 buku teks), diberi 8 rekod `MURID`:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nBerapakah bilangan rekod yang dipaparkan bagi `WHERE Jantina = \"PEREMPUAN\" AND Kaum = \"MELAYU\"`?",
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "6", misconception: "mc-f3-41-boolean-sql" },
          { answer: "4", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Operator `AND` hanya memilih rekod yang memenuhi KEDUA-DUA kriteria serentak, iaitu SM101 (Damia) dan SM102 (Dhia) = `2` rekod.",
      },
      {
        id: "f3-4.1.8-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi 8 rekod `MURID`:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nBerapakah bilangan rekod bagi pertanyaan:\n`SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Kaum = \"CINA\";`?",
        accept: ["1"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "5", misconception: "mc-f3-41-boolean-sql" },
          { answer: "2", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Hanya `SM104` (Tan Xue Lieh) memenuhi kedua-dua syarat `LELAKI` dan `CINA` serentak (`1` rekod).",
      },
      {
        id: "f3-4.1.8-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk jadual `GURU_PENASIHAT` (halaman 160 buku teks):\n- GP01: BAHASA MELAYU, KADET POLIS, BOLA JARING\n- GP02: BAHASA MELAYU, KADET POLIS, BOLA KERANJANG\n- GP03: MATEMATIK, KADET POLIS, BOLA KERANJANG\n- GP04: MATEMATIK, PANDU PUTERI, BADMINTON\n- GP05: SAINS, PANDU PUTERI, BADMINTON\n\nBerapakah rekod bagi `WHERE Persatuan = \"MATEMATIK\" AND Sukan = \"BADMINTON\"`?",
        accept: ["1"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "3", misconception: "mc-f3-41-boolean-sql" },
          { answer: "2", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Hanya `GP04` memenuhi kedua-dua `Persatuan = \"MATEMATIK\"` DAN `Sukan = \"BADMINTON\"`.",
      },
      {
        id: "f3-4.1.8-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan jadual `GURU_PENASIHAT` di bawah (halaman 160 buku teks), berapakah bilangan rekod yang dipaparkan bagi `WHERE Persatuan = \"SAINS\" OR Unit_Beruniform = \"KADET POLIS\"`?",
        code: "ID_Guru | Persatuan     | Unit_Beruniform | Sukan\nGP01    | BAHASA MELAYU | KADET POLIS     | BOLA JARING\nGP02    | BAHASA MELAYU | KADET POLIS     | BOLA KERANJANG\nGP03    | MATEMATIK     | KADET POLIS     | BOLA KERANJANG\nGP04    | MATEMATIK     | PANDU PUTERI    | BADMINTON\nGP05    | SAINS         | PANDU PUTERI    | BADMINTON",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "0", misconception: "mc-f3-41-boolean-sql" },
          { answer: "3", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "`KADET POLIS` mempunyai 3 rekod (`GP01, GP02, GP03`) dan `SAINS` mempunyai 1 rekod (`GP05`). Gabungan `OR` memulangkan `4` rekod.",
      },
      {
        id: "f3-4.1.8-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan operator Boolean SQL untuk mencapai rekod murid yang berada di kelas `'3 ASERTIF'` **ATAU** kelas `'3 BIJAK'`:\n\n`SELECT * FROM MURID WHERE Nama_Kelas = \"3 ASERTIF\" ____ Nama_Kelas = \"3 BIJAK\";`",
        accept: ["OR"],
        placeholder: "OR atau AND",
        traps: [
          { answer: "AND", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Seorang murid hanya berada dalam satu kelas pada satu masa; untuk memaparkan murid daripada kedua-dua kelas tersebut, operator `OR` wajib digunakan (jika guna `AND`, hasilnya 0 rekod!).",
      },
      {
        id: "f3-4.1.8-q07",
        kind: "input",
        skill: "recall",
        prompt:
          "Merujuk Jadual 4.9 dan 4.10 buku teks (`1` mewakili BENAR, `0` mewakili PALSU): apakah hasil bagi `1 AND 0` (`1 ∧ 0`)?",
        accept: ["0", "PALSU"],
        placeholder: "0 atau 1",
        traps: [
          { answer: "1", misconception: "mc-f3-41-boolean-sql" },
          { answer: "BENAR", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Dalam jadual kebenaran `AND` (`P ∧ Q`), jika salah satu kriteria bernilai `0` (PALSU), hasilnya ialah `0` (PALSU).",
      },
      {
        id: "f3-4.1.8-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bilakah ungkapan Boolean `kriteria_1 OR kriteria_2` dalam klausa `WHERE` memulangkan nilai `PALSU` (rekod tidak dipilih)?",
        options: [
          { id: "a", text: "Apabila kedua-dua kriteria bernilai PALSU" },
          { id: "b", text: "Apabila `kriteria_1` BENAR dan `kriteria_2` PALSU", misconception: "mc-f3-41-boolean-sql" },
          { id: "c", text: "Apabila kedua-dua kriteria bernilai BENAR", misconception: "mc-f3-41-boolean-sql" },
          { id: "d", text: "Apabila salah satu kriteria sahaja bernilai PALSU", misconception: "mc-f3-41-boolean-sql" },
        ],
        answer: "a",
        explanation:
          "Merujuk Jadual 4.9 buku teks, `P OR Q` hanya menghasilkan `PALSU` apabila `P = PALSU` dan `Q = PALSU`. Jika sekurang-kurangnya satu kriteria BENAR, hasil `OR` ialah BENAR dan rekod dipilih.",
      },
      {
        id: "f3-4.1.8-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Cikgu ingin mencari murid perempuan yang mendapat markah ASK sekurang-kurangnya 80 daripada jadual `KEPUTUSAN`. Klausa `WHERE` manakah yang betul?",
        options: [
          { id: "a", text: 'WHERE Jantina = "PEREMPUAN" AND ASK >= 80' },
          { id: "b", text: 'WHERE Jantina = "PEREMPUAN" OR ASK >= 80', misconception: "mc-f3-41-boolean-sql" },
          { id: "c", text: 'WHERE Jantina = "PEREMPUAN" AND >= 80', misconception: "mc-f3-41-sintaks-sql" },
          { id: "d", text: 'ORDER BY Jantina = "PEREMPUAN" AND ASK >= 80', misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Kedua-dua syarat (perempuan DAN markah >= 80) mesti dipenuhi serentak, dan nama atribut mesti ditulis lengkap pada kedua-dua belah `AND`.",
      },
      {
        id: "f3-4.1.8-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah klausa `WHERE Kaum = \"MELAYU\" OR \"CINA\"` tidak memaparkan murid berkaum CINA?",
        options: [
          { id: "a", text: 'Atribut perlu diulang: `Kaum = "MELAYU" OR Kaum = "CINA"`' },
          { id: "b", text: "Operator `OR` hanya memilih rekod yang memenuhi kriteria pertama", misconception: "mc-f3-41-boolean-sql" },
          { id: "c", text: "Operator `AND` sepatutnya digunakan untuk memilih dua kaum", misconception: "mc-f3-41-boolean-sql" },
          { id: "d", text: "Tanda petikan perlu dibuang: `Kaum = MELAYU OR CINA`", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "Sintaks umum halaman 158 menetapkan `WHERE kriteria_1 OR kriteria_2`, di mana setiap kriteria ialah ungkapan lengkap `atribut = nilai`. `\"CINA\"` sahaja bukan kriteria lengkap kerana ia tidak dibandingkan dengan `Kaum`, jadi dalam kebanyakan DBMS (contohnya SQLite dan MySQL) pernyataan ini berjalan tanpa mesej ralat tetapi hanya memaparkan murid MELAYU. `AND` pula memulangkan 0 rekod kerana seorang murid tidak boleh berkaum MELAYU dan CINA serentak.",
      },
      {
        id: "f3-4.1.8-q11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam tatatanda matematik logik pada halaman 158–159 buku teks, apakah simbol yang mewakili operator `OR` dan operator `AND`?",
        options: [
          { id: "a", text: "`OR` diwakili simbol `∨`, manakala `AND` diwakili simbol `∧`" },
          { id: "b", text: "`OR` diwakili simbol `∧`, manakala `AND` diwakili simbol `∨`", misconception: "mc-f3-41-boolean-sql" },
          { id: "c", text: "`OR` diwakili simbol `*`, manakala `AND` diwakili simbol `/`", misconception: "mc-f3-41-boolean-sql" },
          { id: "d", text: "Kedua-duanya diwakili simbol `#`", misconception: "mc-f3-41-boolean-sql" },
        ],
        answer: "a",
        explanation:
          "Buku teks menunjukkan jadual kebenaran `P ∨ Q` bagi operator `OR` dan `P ∧ Q` bagi operator `AND`.",
      },
      {
        id: "f3-4.1.8-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara dua pertanyaan berikut pada jadual yang sama:\n- Pertanyaan X: `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" OR Kaum = \"INDIA\";`\n- Pertanyaan Y: `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Kaum = \"INDIA\";`\nPernyataan manakah yang sentiasa benar?",
        options: [
          { id: "a", text: "X memulangkan bilangan rekod yang lebih banyak atau sama dengan Y" },
          { id: "b", text: "Y memulangkan bilangan rekod yang lebih banyak atau sama dengan X", misconception: "mc-f3-41-boolean-sql" },
          { id: "c", text: "X dan Y sentiasa memulangkan rekod yang tepat sama", misconception: "mc-f3-41-boolean-sql" },
          { id: "d", text: "X sentiasa memulangkan lebih banyak rekod daripada Y", misconception: "mc-f3-41-boolean-sql" },
        ],
        answer: "a",
        explanation:
          "Hasil `AND` ialah subset bagi hasil `OR`: setiap rekod yang memenuhi kedua-dua syarat pasti memenuhi sekurang-kurangnya satu syarat. Bilangannya boleh sama (contohnya jika semua murid LELAKI berkaum INDIA dan semua murid INDIA lelaki), tetapi Y tidak pernah lebih daripada X. Oleh itu X tidak semestinya lebih banyak, dan kedua-duanya tidak semestinya sama.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1.9 — Menjana Laporan Berdasarkan Hasil Pertanyaan (Query)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1.9",
    code: "4.1.9",
    title: "Menjana Laporan Berdasarkan Query",
    titleMs: "Menjana Laporan Berdasarkan Hasil Pertanyaan (Query)",
    game: "rank-order",
    objective:
      "Menjana laporan (report) berdasarkan hasil pertanyaan (query) menggunakan Report Wizard dalam Microsoft Access.",
    draw: 8,
    items: [
      {
        id: "f3-4.1.9-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 4.40 buku teks, susun langkah menjana laporan menggunakan **Report Wizard** dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Pada bar menu, klik tab Create dan pilih Report Wizard" },
          { id: "s2", text: "Pilih pertanyaan (Query) atau jadual sumber dan klik >> untuk memilih medan ke Selected Fields" },
          { id: "s3", text: "Tentukan tahap kumpulan/susunan medan dan pilih medan isihan (Ascending atau Descending)" },
          { id: "s4", text: "Pilih susun atur (Stepped/Block/Outline) serta orientasi halaman (Portrait/Landscape)" },
          { id: "s5", text: "Masukkan tajuk nama laporan dan klik Finish" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Report Wizard memandu pengguna memilih query sumber, medan, susunan isihan, susun atur/orientasi dan tajuk laporan sebelum klik Finish.",
      },
      {
        id: "f3-4.1.9-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Sekiranya laporan yang dikehendaki melibatkan gabungan maklumat daripada **beberapa jadual berbeza** dengan tapisan kriteria (halaman 161 buku teks), susun aliran kerja yang betul.",
        steps: [
          { id: "s1", text: "Pastikan jadual-jadual berkaitan telah mempunyai hubungan (Relationships)" },
          { id: "s2", text: "Bina dan simpan satu Pertanyaan (Query) untuk mencapai gabungan maklumat yang dikehendaki" },
          { id: "s3", text: "Lancarkan Create >> Report Wizard dan pilih Query tersebut pada senarai Tables/Queries" },
          { id: "s4", text: "Lengkapkan format laporan dan semak hasil laporan untuk cetakan" },
        ],
        misconception: "mc-f3-41-objek-access",
        explanation:
          "Apabila maklumat datang daripada beberapa jadual atau memerlukan kriteria tapisan, Query perlu dihasilkan terlebih dahulu sebelum menjana Report.",
      },
      {
        id: "f3-4.1.9-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Praktis Amali 4.6 (halaman 164 buku teks), susun langkah menghasilkan laporan cetakan bagi murid perempuan berkaum Melayu.",
        steps: [
          { id: "s1", text: 'Tulis pertanyaan SQL: SELECT * FROM MURID WHERE Jantina = "PEREMPUAN" AND Kaum = "MELAYU";' },
          { id: "s2", text: "Jalankan (Run) dan simpan pertanyaan tersebut sebagai OPERATOR AND" },
          { id: "s3", text: "Buka Report Wizard, pilih Query: OPERATOR AND dan pindahkan semua medan" },
          { id: "s4", text: "Janakan laporan dan cetak untuk semakan guru" },
        ],
        misconception: "mc-f3-41-borang-laporan",
        explanation:
          "Laporan dijana terus daripada hasil pertanyaan `OPERATOR AND` yang telah disimpan.",
      },
      {
        id: "f3-4.1.9-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun empat peringkat utama pembangunan sistem pangkalan data lengkap dari awal sehingga menghasilkan laporan akhir.",
        steps: [
          { id: "s1", text: "Bina Jadual (Table) entiti, tetapkan kekunci primer dan bina Relationships" },
          { id: "s2", text: "Bina Borang (Form) dan masukkan rekod-rekod data melalui borang" },
          { id: "s3", text: "Bina Pertanyaan (Query) menggunakan arahan SQL untuk menapis data khusus" },
          { id: "s4", text: "Jana Laporan (Report) berdasarkan hasil pertanyaan untuk pembentangan/cetakan" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f3-41-objek-access",
        explanation:
          "Jadual mesti dibina dahulu kerana objek lain bergantung padanya, dan laporan dijana terakhir daripada hasil pertanyaan. Borang dan pertanyaan ialah objek berasingan, jadi kedua-duanya boleh dibina dalam mana-mana urutan; buku teks menggunakan aliran Table → Form (kemasukan data) → Query (capaian/tapisan) → Report (persembahan/cetakan).",
      },
      {
        id: "f3-4.1.9-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun cara menamakan semula (*Rename*) sebuah laporan yang telah disimpan dalam panel All Access Objects (Uji Minda 4.16).",
        steps: [
          { id: "s1", text: "Pastikan tab laporan yang ingin dinamakan semula telah ditutup terlebih dahulu" },
          { id: "s2", text: "Klik kanan tetikus pada nama laporan tersebut di ruangan All Access Objects" },
          { id: "s3", text: "Pilih menu Rename, taip nama baharu laporan dan tekan Enter" },
        ],
        misconception: "mc-f3-41-objek-access",
        explanation:
          "Objek laporan dalam Access perlu ditutup dahulu sebelum boleh dinamakan semula melalui klik kanan >> Rename.",
      },
      {
        id: "f3-4.1.9-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Merujuk Rajah 4.41 (halaman 164 buku teks), apakah **tiga pilihan susun atur (layout)** laporan yang disediakan dalam Report Wizard?",
        options: [
          { id: "a", text: "Stepped, Block dan Outline" },
          { id: "b", text: "Columnar, Datasheet dan Justified", misconception: "mc-f3-41-borang-laporan" },
          { id: "c", text: "Short Text, Long Text dan AutoNumber", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Portrait, Landscape dan Stepped", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "Rajah 4.41 memaparkan tiga jenis susun atur laporan dalam Report Wizard iaitu Stepped, Block dan Outline. Columnar, Datasheet dan Justified ialah susun atur Form Wizard, Portrait dan Landscape ialah orientasi halaman, dan Short Text hingga AutoNumber ialah jenis data.",
      },
      {
        id: "f3-4.1.9-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah dua objek pangkalan data yang boleh dipilih sebagai sumber data semasa menjana **Laporan (Report)** (Uji Minda 4.15)?",
        options: [
          { id: "a", text: "Jadual (Table) atau Pertanyaan (Query)" },
          { id: "b", text: "Borang (Form) atau Laporan (Report) sedia ada", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Jadual (Table) sahaja", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Makro (Macro) atau Modul (Module)", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Dalam Langkah 2 Report Wizard (`Tables/Queries`), pengguna boleh memilih mana-mana Jadual atau Pertanyaan sedia ada. Pertanyaan juga boleh menjadi sumber, jadi jawapan bukan Jadual sahaja; borang, laporan, makro dan modul tidak disenaraikan sebagai sumber data.",
      },
      {
        id: "f3-4.1.9-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berapakah bilangan maksimum atribut (medan) yang boleh dimasukkan ke dalam sesebuah laporan Microsoft Access (nota fakta halaman 164)?",
        options: [
          { id: "a", text: "255 atribut" },
          { id: "b", text: "4 atribut sahaja", misconception: "mc-f3-41-borang-laporan" },
          { id: "c", text: "10 atribut sahaja", misconception: "mc-f3-41-borang-laporan" },
          { id: "d", text: "1 atribut sahaja", misconception: "mc-f3-41-borang-laporan" },
        ],
        answer: "a",
        explanation:
          "Nota fakta halaman 164 menyatakan bilangan maksimum atribut yang boleh dimasukkan dalam laporan ialah sebanyak 255.",
      },
      {
        id: "f3-4.1.9-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Selain menggunakan `Report Wizard`, bagaimanakah cara paling pantas untuk menjana laporan segera daripada satu jadual atau query yang sedang dipilih (nota fakta halaman 161)?",
        options: [
          { id: "a", text: "Klik ikon `Report` pada tab Create" },
          { id: "b", text: "Klik ikon `Report Design` pada tab Create", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Klik ikon `Form` pada tab Create", misconception: "mc-f3-41-borang-laporan" },
          { id: "d", text: "Klik `Print Preview` pada tab File", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Butang `Report` pada tab `Create` menjana laporan serta-merta dengan hanya satu klik berdasarkan jadual/query aktif. `Report Design` membuka laporan kosong untuk direka sendiri, `Form` menjana borang, dan `Print Preview` hanya mempratonton objek sedia ada.",
      },
      {
        id: "f3-4.1.9-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan tujuan utama antara objek **Borang (Form)** dengan objek **Laporan (Report)**?",
        options: [
          { id: "a", text: "Borang untuk memasukkan dan mengemas kini data; Laporan untuk persembahan dan cetakan" },
          { id: "b", text: "Borang untuk persembahan dan cetakan; Laporan untuk memasukkan dan mengemas kini data", misconception: "mc-f3-41-borang-laporan" },
          { id: "c", text: "Borang untuk menapis rekod dengan SQL; Laporan untuk menyimpan data secara kekal", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Borang dan Laporan kedua-duanya digunakan untuk memasukkan dan mengemas kini data", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Borang memudahkan input/edit rekod oleh pengguna, manakala Laporan memformatkan hasil data/pertanyaan untuk paparan kemas dan cetakan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.1 BOSS — Cabaran Penguasaan 4.1: Pangkalan Data dan SQL
  // -------------------------------------------------------------------------
  {
    id: "f3-4.1",
    code: "4.1",
    title: "Cabaran Penguasaan 4.1: Pangkalan Data & SQL",
    titleMs: "Cabaran Penguasaan 4.1: Pangkalan Data dan SQL",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai keseluruhan konsep pangkalan data hubungan, ERD, kekunci primer/asing, kekardinalan, objek Microsoft Access serta pernyataan SQL (SELECT, WHERE, ORDER BY, OR, AND).",
    draw: 9,
    items: [
      {
        id: "f3-4.1-b01",
        kind: "match",
        skill: "understand",
        prompt:
          "Pintu 1: Padankan setiap istilah pangkalan data hubungan dengan takrifannya.",
        pairs: [
          {
            id: "p1",
            left: "Entiti",
            right: "Kumpulan objek unik sama jenis yang diwakili sebagai satu jadual",
          },
          {
            id: "p2",
            left: "Atribut",
            right: "Ciri yang menerangkan entiti dan diwakili sebagai lajur (medan)",
          },
          {
            id: "p3",
            left: "Kekunci Primer",
            right: "Atribut unik yang tidak boleh kosong (null) bagi mengenal pasti setiap rekod",
          },
          {
            id: "p4",
            left: "Kekunci Asing",
            right: "Atribut yang mengaitkan satu jadual dengan kekunci primer jadual lain",
          },
        ],
        explanation:
          "Empat konsep asas ini membentuk struktur pangkalan data hubungan.",
      },
      {
        id: "f3-4.1-b02",
        kind: "order",
        skill: "apply",
        prompt:
          "Pintu 2: Susun pernyataan SQL lengkap untuk memilih `ID_Murid` dan `Nama_Murid` bagi murid lelaki berkaum Melayu, diisih mengikut nama secara menaik.",
        steps: [
          { id: "s1", text: "SELECT ID_Murid, Nama_Murid" },
          { id: "s2", text: "FROM MURID" },
          { id: "s3", text: 'WHERE Jantina = "LELAKI" AND Kaum = "MELAYU"' },
          { id: "s4", text: "ORDER BY Nama_Murid ASC;" },
        ],
        misconception: "mc-f3-41-sintaks-sql",
        explanation:
          "Pernyataan SQL disusun mengikut klausa `SELECT` → `FROM` → `WHERE (... AND ...)` → `ORDER BY ... ASC;`.",
      },
      {
        id: "f3-4.1-b03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Pintu 3: Asingkan susun atur (*layout*) berikut mengikut tetingkap yang memaparkannya dalam buku teks: **Form Wizard (Borang)** atau **Report Wizard berkumpulan (Laporan, Rajah 4.41)**, iaitu Report Wizard selepas aras kumpulan (*grouping*) dipilih.",
        buckets: [
          { id: "form", label: "Susun atur Form Wizard" },
          { id: "report", label: "Susun atur Report Wizard berkumpulan (Rajah 4.41)" },
        ],
        cards: [
          { id: "c1", text: "Columnar", bucket: "form", misconception: "mc-f3-41-borang-laporan" },
          { id: "c2", text: "Datasheet", bucket: "form", misconception: "mc-f3-41-borang-laporan" },
          { id: "c3", text: "Justified", bucket: "form", misconception: "mc-f3-41-borang-laporan" },
          { id: "c4", text: "Stepped Layout", bucket: "report", misconception: "mc-f3-41-borang-laporan" },
          { id: "c5", text: "Block Layout", bucket: "report", misconception: "mc-f3-41-borang-laporan" },
          { id: "c6", text: "Outline Layout", bucket: "report", misconception: "mc-f3-41-borang-laporan" },
        ],
        explanation:
          "Form Wizard menyediakan Columnar, Datasheet dan Justified (serta Tabular). Report Wizard yang menggunakan aras kumpulan (Rajah 4.41) menyediakan Stepped Layout, Block Layout dan Outline Layout. Tanpa aras kumpulan, Report Wizard juga menawarkan Columnar dan Justified, sebab itu bakul kedua dihadkan kepada Report Wizard berkumpulan.",
      },
      {
        id: "f3-4.1-b04",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 4: Apakah kata kunci SQL yang digunakan selepas nama atribut dalam `ORDER BY` untuk menyusun rekod mengikut abjad menurun (`Z` hingga `A`)?",
        accept: ["DESC"],
        placeholder: "Taip kata kunci...",
        traps: [
          { answer: "ASC", misconception: "mc-f3-41-sintaks-sql" },
        ],
        explanation:
          "`DESC` menyusun rekod secara menurun (Z–A atau besar ke kecil).",
      },
      {
        id: "f3-4.1-b05",
        kind: "input",
        skill: "trace",
        prompt:
          "Pintu 5: Jadual `BUKU` mempunyai 5 rekod:\n1. Sains, Rak A\n2. Matematik, Rak A\n3. Sejarah, Rak B\n4. Sains, Rak B\n5. Bahasa, Rak C\n\nBerapakah rekod yang dipulangkan oleh `SELECT * FROM BUKU WHERE Subjek = \"Sains\" OR Rak = \"A\"`?",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip bilangan rekod...",
        traps: [
          { answer: "1", misconception: "mc-f3-41-boolean-sql" },
          { answer: "4", misconception: "mc-f3-41-boolean-sql" },
        ],
        explanation:
          "Rekod yang memenuhi `Subjek = \"Sains\"` ATAU `Rak = \"A\"` ialah rekod #1 (Sains, A), #2 (Matematik, A) dan #4 (Sains, B) = `3` rekod.",
      },
      {
        id: "f3-4.1-b06",
        kind: "input",
        skill: "recall",
        prompt:
          "Pintu 6: Berapakah had panjang maksimum aksara bagi jenis data `Short Text` dalam Microsoft Access?",
        accept: ["255"],
        inputMode: "numeric",
        placeholder: "Taip nombor...",
        traps: [
          { answer: "100", misconception: "mc-f3-41-objek-access" },
          { answer: "1024", misconception: "mc-f3-41-objek-access" },
        ],
        explanation:
          "Jadual 4.4 menetapkan `Text / Short Text` terhad kepada maksimum `255` aksara.",
      },
      {
        id: "f3-4.1-b07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pintu 7: Klik baris pernyataan SQL berikut yang mengandungi **ralat sintaks**.",
        lines: [
          "SELECT ID_Murid, Nama_Murid, Nama_Kelas",
          "FROM MURID",
          "WHERE Nama_Kelas = 3 EFISIEN",
          "ORDER BY Nama_Murid ASC;",
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f3-41-sintaks-sql",
        },
        explanation:
          'Nilai rentetan teks `3 EFISIEN` pada klausa `WHERE` tidak diapit tanda petikan (`WHERE Nama_Kelas = "3 EFISIEN"`).',
      },
      {
        id: "f3-4.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pintu 8: Pilih SEMUA situasi yang mempunyai kekardinalan **One to Many (1:M)**.",
        options: [
          { id: "a", text: "Seorang ibu kandung melahirkan beberapa orang anak" },
          { id: "b", text: "Sebuah negeri mempunyai banyak daerah pentadbiran" },
          { id: "c", text: "Seorang pengetua mengetuai sebuah sekolah", misconception: "mc-f3-41-kekardinalan" },
          { id: "d", text: "Seorang guru penasihat membimbing ramai ahli persatuan" },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Ibu–anak, negeri–daerah dan guru penasihat–ahli persatuan ialah `1:M`, manakala pengetua–sekolah ialah `1:1`.",
      },
      {
        id: "f3-4.1-b09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pintu 9: Apakah yang berlaku apabila kotak **Enforce Referential Integrity** ditandakan semasa membina hubungan antara jadual `MURID` dan jadual `MARKAH`?",
        options: [
          { id: "a", text: "Rekod `MARKAH` tidak boleh merujuk `ID_Murid` yang tiada dalam `MURID`" },
          { id: "b", text: "Rekod `MURID` dipadam secara automatik apabila rekod `MARKAH` dipadam", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Setiap `ID_Murid` dalam `MARKAH` mesti unik dan tidak boleh berulang", misconception: "mc-f3-41-kekunci" },
          { id: "d", text: "`ID_Murid` dalam `MARKAH` ditukar menjadi medan jenis `AutoNumber`", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Enforce Referential Integrity memastikan setiap nilai kekunci asing merujuk kepada nilai kekunci primer yang sah dalam jadual induk, jadi markah tidak boleh dimasukkan bagi `ID_Murid` yang tidak wujud dalam `MURID`. Ia tidak memadam rekod induk, tidak menjadikan kekunci asing unik dan tidak mengubah jenis data.",
      },
      {
        id: "f3-4.1-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Pintu 10: Mengapakah pernyataan `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Jantina = \"PEREMPUAN\";` memulangkan **0 rekod**?",
        options: [
          { id: "a", text: "Tiada satu rekod boleh bernilai `LELAKI` dan `PEREMPUAN` serentak" },
          { id: "b", text: "Simbol `*` tidak boleh digabungkan dengan klausa `WHERE`", misconception: "mc-f3-41-sintaks-sql" },
          { id: "c", text: "Operator `AND` memerlukan dua atribut berbeza, bukan atribut yang sama", misconception: "mc-f3-41-boolean-sql" },
          { id: "d", text: "Nilai teks `LELAKI` dan `PEREMPUAN` perlu ditulis tanpa tanda petikan", misconception: "mc-f3-41-sintaks-sql" },
        ],
        answer: "a",
        explanation:
          "`AND` menuntut kedua-dua syarat benar pada rekod yang sama; bagi satu atribut bernilai tunggal, dua nilai eksklusif mesti digabungkan dengan `OR`.",
      },
      {
        id: "f3-4.1-b11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pintu 11: Objek Microsoft Access manakah yang digunakan untuk mengekstrak data daripada dua jadual berhubung sebelum dijana menjadi laporan berformat?",
        options: [
          { id: "a", text: "Pertanyaan (Query)" },
          { id: "b", text: "Borang dengan subborang (Form)", misconception: "mc-f3-41-objek-access" },
          { id: "c", text: "Jadual (Table)", misconception: "mc-f3-41-objek-access" },
          { id: "d", text: "Laporan (Report)", misconception: "mc-f3-41-objek-access" },
        ],
        answer: "a",
        explanation:
          "Query digunakan untuk mencapai dan menggabungkan maklumat daripada beberapa jadual sebelum dijana melalui Report Wizard. Jadual hanya menyimpan data, borang (termasuk subborang) digunakan untuk kemasukan data, dan laporan ialah hasil akhir yang memaparkan data tersebut.",
      },
    ],
  },
];

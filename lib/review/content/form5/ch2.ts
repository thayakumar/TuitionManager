import type { Checkpoint } from "@/lib/review/types";

/**
 * Bab 2: Pangkalan Data Lanjutan — 2.1 Bahasa Pertanyaan Berstruktur: SQL
 * Buku Teks KSSM Sains Komputer Tingkatan 5 (hlm. 59–121).
 */
export const misconceptions: Record<string, string> = {
  "mc-f5-2-strong-vs-weak-entity":
    "Keliru antara entiti kuat (wujud sendiri, segi empat tepat satu garisan) dengan entiti lemah (bergantung pada entiti kuat seperti TANGGUNGAN pada KAKITANGAN, diwakili segi empat tepat bergaris dua dan hubungan permata bergaris dua).",
  "mc-f5-2-attribute-types":
    "Tersilap membezakan enam jenis atribut ERD — atribut mudah/bernilai tunggal (bujur biasa), atribut kunci (bergaris bawah), atribut nilai gandaan (bujur bergaris dua seperti Kemahiran), atribut terbitan (bujur garis putus-putus seperti GajiTahunan) dan atribut komposit (dipecahkan kepada Jalan, Bandar, Poskod).",
  "mc-f5-2-cardinality-min-max":
    "Keliru antara kekardinalan minimum (mandatori satu '1' berbanding opsyenal kosong '0') dengan kekardinalan maksimum (satu berbanding banyak) dalam ERD.",
  "mc-f5-2-erd-to-schema-fk":
    "Tersilap meletakkan kunci asing semasa memetakan ERD ke skema hubungan — dalam 1:1 kunci primer pihak mandatori menjadi kunci asing; dalam 1:M kunci primer pihak '1' menjadi kunci asing pada jadual pihak 'M'; dalam M:N satu jadual persilangan baharu wajib dibentuk.",
  "mc-f5-2-normalisation-stages":
    "Mencampuradukkan syarat 1NF (nilai atomik & tiada kumpulan berulang), 2NF (menghapuskan kebergantungan fungsi separa pada kunci komposit/calon) dan 3NF (menghapuskan kebergantungan fungsi transitif antara atribut bukan kunci).",
  "mc-f5-2-sql-sublanguages":
    "Keliru pengelasan arahan SQL kepada DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE) dan DCL (GRANT, REVOKE).",
  "mc-f5-2-mysql-datatypes":
    "Tersilap memilih jenis data MySQL seperti mengelirukan CHAR (panjang tetap) dengan VARCHAR (panjang berubah), atau format tarikh piawai DATE iaitu YYYY-MM-DD.",
  "mc-f5-2-alter-modify-change":
    "Keliru dalam pernyataan ALTER TABLE antara ADD (tambah medan, boleh guna AFTER), MODIFY (ubah jenis/saiz medan tanpa tukar nama), CHANGE (ubah nama medan berserta jenis/saiz) dan DROP (hapus medan).",
  "mc-f5-2-delete-vs-drop":
    "Mengelirukan DELETE FROM (DML yang memadam rekod data dalam jadual) dengan DROP TABLE / ALTER TABLE DROP (DDL yang menghapuskan struktur jadual atau medan), atau terlupa klausa WHERE sehingga semua rekod terpadam/terkemas kini.",
  "mc-f5-2-group-order-having":
    "Keliru susunan dan fungsi klausa SELECT: ORDER BY menyusun secara menaik (ASC) secara lalai dan memerlukan DESC untuk menurun; GROUP BY mengumpulkan rekod sama; HAVING menapis kumpulan fungsi agregat manakala WHERE hanya menapis rekod individu.",
  "mc-f5-2-aggregate-functions":
    "Tersilap membezakan COUNT (mengira bilangan baris rekod) dengan SUM (menjumlahkan nilai angka medan), atau salah mengira AVG, MIN dan MAX berserta alias AS.",
  "mc-f5-2-percent-expression":
    "Tersilap menulis kenaikan peratus dalam ungkapan SQL, contohnya menulis 10% atau Harga + 10 dan bukannya Harga * 1.10.",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 2.1.1 — Melakar ERD bagi permasalahan yang diberikan
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.1",
    code: "2.1.1",
    title: "Melakar Rajah Hubungan Entiti (ERD)",
    titleMs: "Melakar Rajah Hubungan Entiti (ERD)",
    objective:
      "Mengenal pasti entiti kuat/lemah, enam jenis atribut, hubungan serta kekardinalan minimum dan maksimum bagi melakar ERD permasalahan.",
    game: "match-up",
    draw: 8,
    items: [
      {
        id: "f5-2.1.1-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap jenis atribut dalam Jadual 2.1.2 buku teks (hlm. 62) dengan keterangan dan contohnya.",
        pairs: [
          {
            id: "p1",
            left: "Atribut kunci",
            right: "Atribut unik yang digariskan untuk membezakan setiap rekod seperti NoKadPengenalan",
          },
          {
            id: "p2",
            left: "Atribut nilai gandaan",
            right: "Mempunyai lebih daripada satu nilai (bujur bergaris dua) seperti Kemahiran guru",
          },
          {
            id: "p3",
            left: "Atribut terbitan",
            right: "Terhasil daripada pengiraan atribut lain (bujur putus-putus) seperti GajiTahunan = gaji × 12",
          },
          {
            id: "p4",
            left: "Atribut komposit",
            right: "Boleh dipecahkan kepada beberapa bahagian kecil seperti Alamat (Jalan, Bandar, Poskod)",
          },
        ],
        explanation:
          "Notasi ERD Dr. Peter Chen membezakan atribut kunci (bergaris bawah), nilai gandaan (bujur bergaris dua), terbitan (bujur putus-putus) dan komposit (bercabang).",
      },
      {
        id: "f5-2.1.1-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan komponen struktur ERD pada halaman 60–63 buku teks dengan notasi simbolnya.",
        pairs: [
          { id: "p1", left: "Entiti kuat (contoh: MURID, GURU)", right: "Segi empat tepat satu garisan; boleh wujud tanpa bersandar pada entiti lain" },
          { id: "p2", left: "Entiti lemah (contoh: TANGGUNGAN)", right: "Segi empat tepat bergaris dua; kewujudannya bersandar pada entiti kuat" },
          { id: "p3", left: "Hubungan biasa (contoh: mengajar)", right: "Bentuk permata satu garisan yang dilabelkan dengan kata kerja" },
          { id: "p4", left: "Hubungan lemah (contoh: mempunyai)", right: "Bentuk permata bergaris dua yang menyatukan entiti kuat dengan entiti lemah" },
        ],
        explanation:
          "Entiti lemah seperti `TANGGUNGAN` bergantung pada `KAKITANGAN` dan diwakili oleh segi empat tepat bergaris dua bersama hubungan permata bergaris dua.",
      },
      {
        id: "f5-2.1.1-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan empat jenis hubungan kekardinalan dalam Jadual 2.1.3 (hlm. 64) dengan takrif kuantiti datanya.",
        pairs: [
          { id: "p1", left: "Mandatori Satu", right: "Nilai kekardinalan minimum ialah satu dan maksimum ialah satu" },
          { id: "p2", left: "Mandatori Banyak", right: "Nilai kekardinalan minimum ialah satu dan maksimum ialah banyak" },
          { id: "p3", left: "Opsyenal Satu", right: "Nilai kekardinalan minimum ialah kosong dan maksimum ialah satu" },
          { id: "p4", left: "Opsyenal Banyak", right: "Nilai kekardinalan minimum ialah kosong dan maksimum ialah banyak" },
        ],
        explanation:
          "Mandatori mempunyai kekardinalan minimum 1 (wajib terlibat), manakala opsyenal mempunyai kekardinalan minimum 0 (boleh tidak terlibat).",
      },
      {
        id: "f5-2.1.1-q04",
        kind: "match",
        skill: "apply",
        prompt:
          "Merujuk kajian kes Stor Sukan Sekolah pada halaman 65–66 buku teks, padankan setiap entiti dengan kunci primernya.",
        pairs: [
          { id: "p1", left: "BARANG", right: "NoBarang" },
          { id: "p2", left: "MURID", right: "IDMurid" },
          { id: "p3", left: "PINJAMAN", right: "NoPinjaman" },
          { id: "p4", left: "PEMBEKAL", right: "NoPembekal" },
        ],
        explanation:
          "Setiap entiti dalam pangkalan data stor sukan mempunyai satu kunci primer unik yang digariskan dalam ERD Rajah 2.1.7.",
      },
      {
        id: "f5-2.1.1-q05",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan empat langkah melakar ERD (hlm. 66) mengikut fungsi setiap langkah.",
        pairs: [
          { id: "p1", left: "Langkah 1", right: "Menyenaraikan semua entiti berserta atribut masing-masing" },
          { id: "p2", left: "Langkah 2", right: "Mengenal pasti kunci primer yang unik bagi setiap entiti" },
          { id: "p3", left: "Langkah 3", right: "Mengenal pasti kata kerja hubungan antara pasangan entiti" },
          { id: "p4", left: "Langkah 4", right: "Melakarkan simbol ERD lengkap berserta simbol kekardinalan" },
        ],
        explanation:
          "Lakaran ERD yang sistematik bermula dengan senarai entiti/atribut, penentuan kunci primer, penentuan kata kerja hubungan, dan lakaran kekardinalan.",
      },
      {
        id: "f5-2.1.1-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam sebuah sistem maklumat pekerja, atribut `Umur` tidak disimpan secara kekal tetapi dikira secara automatik daripada `TarikhSemasa - TarikhLahir`. Apakah jenis atribut `Umur` dalam ERD?",
        options: [
          { id: "a", text: "Atribut terbitan (diwakili oleh bujur bergaris putus-putus)" },
          { id: "b", text: "Atribut kunci (diwakili oleh teks bergaris bawah)", misconception: "mc-f5-2-attribute-types" },
          { id: "c", text: "Atribut komposit (dipecahkan kepada sub-atribut seperti Hari, Bulan dan Tahun)", misconception: "mc-f5-2-attribute-types" },
          { id: "d", text: "Atribut nilai gandaan (diwakili oleh bujur bergaris dua)", misconception: "mc-f5-2-attribute-types" },
        ],
        answer: "a",
        explanation:
          "Sama seperti `GajiTahunan` dalam Jadual 2.1.2, atribut yang nilainya terhasil berasaskan pengiraan atribut lain ialah atribut terbitan.",
      },
      {
        id: "f5-2.1.1-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Perhatikan situasi stor sukan pada halaman 66: *\"Seorang murid boleh membuat satu pinjaman atau tidak membuat sebarang pinjaman.\"*\nApakah kekardinalan pada pihak entiti `PINJAMAN` berhubung dengan `MURID`?",
        options: [
          { id: "a", text: "Opsyenal Satu (minimum kosong, maksimum satu)" },
          { id: "b", text: "Mandatori Satu (minimum satu, maksimum satu)", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "c", text: "Mandatori Banyak (minimum satu, maksimum banyak)", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "d", text: "Opsyenal Banyak (minimum kosong, maksimum banyak)", misconception: "mc-f5-2-cardinality-min-max" },
        ],
        answer: "a",
        explanation:
          "Ungkapan 'tidak membuat sebarang pinjaman' menunjukkan minimum `0` (opsyenal), manakala 'satu pinjaman' menunjukkan maksimum `1`, iaitu Opsyenal Satu.",
      },
      {
        id: "f5-2.1.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Siapakah tokoh sains komputer yang mengasaskan model *Entity Relationship Diagram (ERD)* pada tahun 1970-an?",
        options: [
          { id: "a", text: "Dr. Peter Chen" },
          { id: "b", text: "Julius Caesar" },
          { id: "c", text: "John von Neumann" },
          { id: "d", text: "George Boole" },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda (hlm. 62) menyatakan Dr. Peter Chen ialah pengasas ERD pada tahun 1970-an.",
      },
      {
        id: "f5-2.1.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Manakah antara tip melukis ERD pada halaman 64 buku teks yang **betul**?",
        options: [
          { id: "a", text: "Setiap entiti dilukis sekali sahaja dan hubungan yang bertindih disingkirkan" },
          { id: "b", text: "Entiti yang sama perlu dilukis berulang kali bagi setiap atribut yang dimilikinya" },
          { id: "c", text: "Simbol hubungan permata hendaklah dilabelkan dengan nombor integer dan bukannya kata kerja" },
          { id: "d", text: "Kunci primer tidak perlu digariskan di dalam ERD", misconception: "mc-f5-2-attribute-types" },
        ],
        answer: "a",
        explanation:
          "Dalam ERD yang kemas, setiap entiti hanya dilukis sekali, kunci primernya digariskan, hubungan dilabel dengan kata kerja dan hubungan bertindih disingkirkan.",
      },
      {
        id: "f5-2.1.1-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Latihan Pengukuhan 2.1 Soalan 2(b) (hlm. 117): *\"Di hospital, seorang pesakit boleh dirawat oleh beberapa orang doktor dan seorang doktor boleh merawat lebih daripada seorang pesakit.\"*\nApakah jenis hubungan kekardinalan maksimum antara `DOKTOR` dengan `PESAKIT`?",
        options: [
          { id: "a", text: "Banyak-ke-banyak (M:N)" },
          { id: "b", text: "Satu-ke-satu (1:1)", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "c", text: "Satu-ke-banyak (1:M): seorang doktor, banyak pesakit", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "d", text: "Satu-ke-banyak (1:M): seorang pesakit, banyak doktor", misconception: "mc-f5-2-cardinality-min-max" },
        ],
        answer: "a",
        explanation:
          "Seorang pesakit boleh dirawat oleh banyak doktor dan seorang doktor boleh merawat banyak pesakit. Apabila kedua-dua belah entiti boleh berhubung dengan lebih daripada satu rekod entiti pasangan, kekardinalan maksimumnya ialah banyak-ke-banyak (`M:N`), bukan `1:1` atau `1:M` dari mana-mana pihak.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.2 — Menghasilkan skema hubungan yang ternormal (0NF -> 3NF)
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.2",
    code: "2.1.2",
    title: "Menghasilkan Skema Hubungan yang Ternormal",
    titleMs: "Menghasilkan Skema Hubungan yang Ternormal",
    objective:
      "Memetakan ERD kepada skema hubungan serta melaksanakan proses penormalan daripada 0NF kepada 1NF, 2NF dan 3NF.",
    game: "parsons",
    draw: 8,
    items: [
      {
        id: "f5-2.1.2-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah memetakan Rajah Hubungan Entiti (ERD) kepada skema hubungan mengikut Rajah 2.1.9 buku teks (hlm. 70).",
        steps: [
          { id: "s1", text: "Tukarkan setiap entiti dalam ERD menjadi nama hubungan (jadual)" },
          { id: "s2", text: "Tukarkan setiap atribut bagi entiti tersebut menjadi nama medan dalam jadual" },
          { id: "s3", text: "Gariskan atribut unik yang dipilih sebagai kunci primer bagi setiap hubungan" },
          { id: "s4", text: "Tentukan kunci asing (bergaris putus-putus) berdasarkan jenis hubungan 1:1, 1:M atau M:N" },
        ],
        misconception: "mc-f5-2-erd-to-schema-fk",
        explanation:
          "Pemetaan ERD ke skema hubungan menukar entiti kepada nama jadual, atribut kepada medan, menandakan kunci primer, dan menempatkan kunci asing mengikut kekardinalan.",
      },
      {
        id: "f5-2.1.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun proses penormalan Jadual Pengurusan Inventori (hlm. 74–76) daripada bentuk tidak ternormal (`0NF`) sehingga `3NF`.",
        steps: [
          { id: "s1", text: "Kenal pasti jadual asal yang masih mempunyai kumpulan data berulang (contohnya Bola Sepak dan Bola Jaring dalam satu sel)" },
          { id: "s2", text: "Asingkan setiap item supaya bernilai atomik (satu nilai per sel) dan bentuk kunci primer gabungan NoBarang + IDMurid" },
          { id: "s3", text: "Hapuskan kebergantungan separa dengan memecahkan jadual kepada BARANG, MURID dan PINJAMAN" },
          { id: "s4", text: "Hapuskan kebergantungan transitif (Alamat bergantung pada NamaPembekal) dengan mencipta jadual PEMBEKAL" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation:
          "Penormalan bergerak secara berperingkat: jadual `0NF` yang mempunyai kumpulan berulang dijadikan `1NF` (nilai atomik dan kunci primer gabungan), kemudian `2NF` menghapuskan kebergantungan separa, dan `3NF` menghapuskan kebergantungan transitif.",
      },
      {
        id: "f5-2.1.2-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membentuk Bentuk Penormalan Kedua (`2NF`) seperti yang digariskan dalam ruangan Tahukah Anda pada halaman 75 buku teks.",
        steps: [
          { id: "s1", text: "Pastikan jadual sudah berada dalam Bentuk Penormalan Pertama (1NF)" },
          { id: "s2", text: "Periksa jadual yang mempunyai kunci primer gabungan (kunci calon seperti NoBarang dan IDMurid)" },
          { id: "s3", text: "Semak setiap atribut bukan kunci sama ada bergantung penuh pada kedua-dua kunci atau hanya salah satu kunci" },
          { id: "s4", text: "Keluarkan atribut yang mempunyai kebergantungan separa ke dalam jadual baharu berserta kunci penentunya" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation:
          "`2NF` menumpukan penghapusan kebergantungan separa pada jadual `1NF` yang mempunyai kunci primer komposit/gabungan.",
      },
      {
        id: "f5-2.1.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun cara memetakan hubungan banyak-ke-banyak (`M:N`) antara `PEMBEKAL` dengan `BAHAN_MENTAH` (Contoh 1(3), hlm. 72) kepada skema hubungan.",
        steps: [
          { id: "s1", text: "Bentuk jadual pertama PEMBEKAL(NoPembekal, Nama, Alamat) dengan NoPembekal sebagai kunci primer" },
          { id: "s2", text: "Bentuk jadual kedua BAHAN_MENTAH(NoBahan, JumlahUnit, Kos) dengan NoBahan sebagai kunci primer" },
          { id: "s3", text: "Cipta satu jadual penghubung baharu bernama PEMBEKAL_BAHAN_MENTAH" },
          { id: "s4", text: "Masukkan NoPembekal dan NoBahan sebagai kunci asing merangkap kunci komposit di dalam jadual penghubung itu" },
        ],
        altOrders: [["s2", "s1", "s3", "s4"]],
        misconception: "mc-f5-2-erd-to-schema-fk",
        explanation:
          "Jadual `PEMBEKAL` dan `BAHAN_MENTAH` dibentuk dahulu (dalam sebarang tertib) supaya kunci primer masing-masing diketahui. Dalam hubungan `M:N`, satu jadual penghubung baharu kemudian wajib dibentuk yang memegang kedua-dua kunci primer entiti asal sebagai kunci asing.",
      },
      {
        id: "f5-2.1.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengayaan 2 Soalan 9 (Keputusan Peperiksaan Kolej Gemilang, hlm. 121), susun langkah penormalan slip keputusan kursus tersebut ke `3NF`.",
        steps: [
          { id: "s1", text: "Senaraikan semua atribut daripada slip (KodKursus, NamaKursus, NamaPensyarah, NoBilik, NoPelajar, NamaPelajar, Gred) sebagai satu jadual bernilai atomik" },
          { id: "s2", text: "Tetapkan kunci primer komposit (KodKursus, NoPelajar) bagi mengenal pasti setiap baris gred pelajar" },
          { id: "s3", text: "Pisahkan PELAJAR(NoPelajar, NamaPelajar) dan KURSUS(KodKursus, NamaKursus, NamaPensyarah, NoBilik) daripada KEPUTUSAN(KodKursus, NoPelajar, Gred)" },
          { id: "s4", text: "Pisahkan PENSYARAH(NamaPensyarah, NoBilik) jika NoBilik bergantung pada NamaPensyarah dan bukannya KodKursus" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation:
          "Atribut slip disenaraikan sebagai satu jadual atomik dengan kunci primer komposit (`1NF`). Slip itu kemudian dipecahkan kepada `PELAJAR`, `KURSUS` dan `KEPUTUSAN` untuk menghapuskan kebergantungan separa (`2NF`), diikuti pemisahan kebergantungan transitif `NamaPensyarah → NoBilik` (`3NF`).",
      },
      {
        id: "f5-2.1.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam hubungan **satu-ke-banyak (`1:M`)** antara `PELANGGAN` (`1`) yang membuat banyak `PESANAN` (`M`) (Contoh 1(2), hlm. 72), bagaimanakah kunci asing ditentukan?",
        options: [
          { id: "a", text: "Kunci primer `NoPelanggan` (pihak Satu) menjadi kunci asing dalam jadual `PESANAN` (pihak Banyak)." },
          { id: "b", text: "Kunci primer `NoPesanan` daripada bahagian Banyak (`PESANAN`) menjadi kunci asing di dalam jadual `PELANGGAN`.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "Satu jadual ketiga `PELANGGAN_PESANAN` wajib dicipta untuk setiap hubungan 1:M.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "d", text: "Kedua-dua jadual tidak memerlukan sebarang kunci asing.", misconception: "mc-f5-2-erd-to-schema-fk" },
        ],
        answer: "a",
        explanation:
          "Peraturan emas hubungan `1:M` (hlm. 72): kunci primer pada bahagian Satu akan menjadi kunci asing pada jadual bahagian Banyak.",
      },
      {
        id: "f5-2.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam hubungan **satu-ke-satu (`1:1`)** antara `PENGETUA` (pihak mandatori) dengan `SEKOLAH` (Contoh 1(1), hlm. 71), kunci manakah yang dijadikan kunci asing?",
        options: [
          { id: "a", text: "`NoID` (kunci primer `PENGETUA`, pihak mandatori) menjadi kunci asing dalam `SEKOLAH`." },
          { id: "b", text: "Kunci asing dipilih secara rawak daripada atribut bukan kunci seperti `Alamat`.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "Kedua-dua `PENGETUA` dan `SEKOLAH` wajib digabungkan menjadi `0NF`.", misconception: "mc-f5-2-normalisation-stages" },
          { id: "d", text: "Kunci primer `SEKOLAH` (pihak opsyenal) menjadi kunci asing dalam jadual `PENGETUA`.", misconception: "mc-f5-2-erd-to-schema-fk" },
        ],
        answer: "a",
        explanation:
          "Jadual 2.1.4 buku teks menyatakan bahawa bagi hubungan `1:1`, kunci asing dipilih daripada kunci primer pihak entiti yang berada pada bahagian mandatori.",
      },
      {
        id: "f5-2.1.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah maksud **kebergantungan transitif** yang perlu dihapuskan bagi mencapai Bentuk Penormalan Ketiga (`3NF`)?",
        options: [
          { id: "a", text: "Atribut bukan kunci bergantung pada atribut bukan kunci yang lain dalam jadual yang sama." },
          { id: "b", text: "Terdapat dua nilai berbeza disimpan dalam satu sel medan yang sama.", misconception: "mc-f5-2-normalisation-stages" },
          { id: "c", text: "Semua atribut bukan kunci bergantung sepenuhnya kepada kunci primer tunggal.", misconception: "mc-f5-2-normalisation-stages" },
          { id: "d", text: "Atribut bukan kunci bergantung pada sebahagian sahaja daripada kunci primer gabungan.", misconception: "mc-f5-2-normalisation-stages" },
        ],
        answer: "a",
        explanation:
          "Pada halaman 76, `Alamat` bergantung kepada `NamaPembekal` sedangkan kedua-duanya ialah atribut bukan kunci dalam jadual `BARANG`: itulah kebergantungan transitif. Dua nilai dalam satu sel ialah masalah `1NF`, kebergantungan pada sebahagian kunci gabungan ialah kebergantungan separa (`2NF`), dan kebergantungan penuh pada kunci primer ialah keadaan yang dikehendaki.",
      },
      {
        id: "f5-2.1.2-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah istilah bagi ralat atau percanggahan data yang berlaku apabila pengguna mengemas kini jadual yang masih mengandungi data berulang?",
        options: [
          { id: "a", text: "Anomali" },
          { id: "b", text: "Kekardinalan", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "c", text: "Agregat", misconception: "mc-f5-2-aggregate-functions" },
          { id: "d", text: "Kunci komposit", misconception: "mc-f5-2-erd-to-schema-fk" },
        ],
        answer: "a",
        explanation:
          "Buku teks (hlm. 74 & Latihan Pengayaan 2 Soalan 5) mendefinisikan anomali sebagai ralat yang berlaku semasa mengemas kini jadual yang mengandungi data berulang.",
      },
      {
        id: "f5-2.1.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah antara berikut benar mengenai perbezaan notasi garis dan nilai `null` antara **kunci primer** dengan **kunci asing** dalam skema hubungan (hlm. 69)?",
        options: [
          { id: "a", text: "Kunci primer bergaris penuh dan tidak boleh `null`; kunci asing bergaris putus-putus dan boleh `null`." },
          { id: "b", text: "Kunci primer boleh menerima nilai `null`, manakala kunci asing tidak boleh menerima nilai `null`.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "Kunci primer digariskan putus-putus, manakala kunci asing digariskan penuh.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "d", text: "Setiap jadual boleh mempunyai lima kunci primer yang berasingan.", misconception: "mc-f5-2-erd-to-schema-fk" },
        ],
        answer: "a",
        explanation:
          "Halaman 69 menjelaskan kunci primer ditanda garis penuh dan wajib tidak `null`, manakala kunci asing ditanda garis putus-putus.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.3 — Membina pangkalan data hubungan menggunakan SQL: Table
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.3",
    code: "2.1.3",
    title: "Membina Pangkalan Data Hubungan Menggunakan SQL: Table",
    titleMs: "Membina Pangkalan Data Hubungan Menggunakan SQL: Table",
    objective:
      "Mencipta dan mengubah struktur jadual pangkalan data hubungan menggunakan pernyataan DDL SQL seperti CREATE TABLE, ALTER TABLE dan DROP TABLE.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f5-2.1.3-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan pernyataan SQL DDL (Contoh 2, hlm. 80) bagi mencipta sebuah jadual baharu bernama `barang`.",
        code: "______ _____ barang (\n    NoBarang VARCHAR(6) PRIMARY KEY,\n    Nama VARCHAR(10) NOT NULL\n);",
        accept: ["CREATE TABLE"],
        placeholder: "Arahan SQL dua perkataan...",
        traps: [
          { answer: "MAKE TABLE", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "INSERT TABLE", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Pernyataan DDL `CREATE TABLE nama_jadual (...)` digunakan untuk mencipta struktur jadual baharu dalam SQL.",
      },
      {
        id: "f5-2.1.3-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kekangan medan `NoBarang` di bawah supaya ia ditakrifkan sebagai kunci utama jadual.",
        code: "CREATE TABLE barang (\n    NoBarang VARCHAR(6) _______ ___,\n    Nama VARCHAR(10) NOT NULL\n);",
        accept: ["PRIMARY KEY"],
        placeholder: "Kekangan kunci utama...",
        traps: [
          { answer: "FOREIGN KEY", misconception: "mc-f5-2-erd-to-schema-fk" },
          { answer: "MAIN KEY", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Kata kunci `PRIMARY KEY` menetapkan medan unik yang tidak boleh menerima nilai `null` sebagai kunci utama jadual.",
      },
      {
        id: "f5-2.1.3-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 3(b) pada halaman 82–83 buku teks, kata kunci apakah yang diletakkan dalam `ALTER TABLE ... ADD` untuk menyisipkan medan baharu `Jumlah` betul-betul **selepas** medan `Kuantiti`?",
        code: "ALTER TABLE barang\nADD Jumlah INT(4) _____ Kuantiti;",
        accept: ["AFTER"],
        placeholder: "Kata kunci kedudukan...",
        traps: [
          { answer: "NEXT", misconception: "mc-f5-2-alter-modify-change" },
          { answer: "BEHIND", misconception: "mc-f5-2-alter-modify-change" },
        ],
        explanation:
          "Dalam MySQL, klausa `AFTER nama_medan` digunakan bersama `ALTER TABLE ... ADD` bagi menempatkan medan baharu di antara dua medan sedia ada.",
      },
      {
        id: "f5-2.1.3-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 4(a) (hlm. 84), lengkapkan kata kunci `ALTER TABLE` untuk meminda saiz medan `Alamat` daripada `VARCHAR(15)` kepada `VARCHAR(20)` **tanpa** menukar nama medan tersebut.",
        code: "ALTER TABLE barang\n______ Alamat VARCHAR(20);",
        accept: ["MODIFY"],
        placeholder: "Kata kunci pinda saiz/jenis...",
        traps: [
          { answer: "UPDATE", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "ADD", misconception: "mc-f5-2-alter-modify-change" },
        ],
        explanation:
          "`ALTER TABLE ... MODIFY` digunakan apabila hanya jenis data atau saiz medan diubah tanpa menukar nama medan.",
      },
      {
        id: "f5-2.1.3-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 4(b) (hlm. 85), lengkapkan kata kunci `ALTER TABLE` untuk menukar nama medan `Nama` kepada `NamaBarang` berserta saiz `VARCHAR(20)`.",
        code: "ALTER TABLE barang\n______ Nama NamaBarang VARCHAR(20);",
        accept: ["CHANGE"],
        placeholder: "Kata kunci tukar nama medan...",
        traps: [
          { answer: "MODIFY", misconception: "mc-f5-2-alter-modify-change" },
          { answer: "RENAME", misconception: "mc-f5-2-alter-modify-change" },
        ],
        explanation:
          "Untuk menukar nama medan sedia ada kepada nama medan baharu dalam MySQL, pernyataan `ALTER TABLE ... CHANGE nama_lama nama_baharu jenis(saiz)` digunakan.",
      },
      {
        id: "f5-2.1.3-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 6 (hlm. 87), lengkapkan pernyataan SQL DDL bagi menghapuskan keseluruhan struktur jadual `barang` daripada pangkalan data.",
        code: "____ TABLE barang;",
        accept: ["DROP"],
        placeholder: "Kata kunci hapus jadual...",
        traps: [
          { answer: "DELETE", misconception: "mc-f5-2-delete-vs-drop" },
          { answer: "REMOVE", misconception: "mc-f5-2-delete-vs-drop" },
        ],
        explanation:
          "`DROP TABLE nama_jadual;` menghapuskan keseluruhan struktur dan jadual daripada pangkalan data, berbeza dengan `DELETE` yang hanya memadam baris rekod.",
      },
      {
        id: "f5-2.1.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Manakah padanan kategori bahasa SQL dengan contoh arahannya yang **betul** mengikut halaman 77 buku teks?",
        options: [
          { id: "a", text: "DDL: `CREATE, ALTER, DROP` • DML: `SELECT, INSERT, UPDATE, DELETE` • DCL: `GRANT, REVOKE`" },
          { id: "b", text: "DDL: `SELECT, INSERT, UPDATE, DELETE` • DML: `CREATE, ALTER, DROP` • DCL: `GRANT, REVOKE`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c", text: "DDL: `CREATE, ALTER, DROP` • DML: `GRANT, REVOKE` • DCL: `SELECT, INSERT, UPDATE, DELETE`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "d", text: "DDL: `CREATE, DROP, DELETE` • DML: `SELECT, INSERT, UPDATE` • DCL: `ALTER, GRANT`", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "Bahasa Takrifan Data (DDL) mentakrif struktur (`CREATE, ALTER, DROP`), Bahasa Pengolahan Data (DML) mengolah rekod (`SELECT, INSERT, UPDATE, DELETE`), dan Bahasa Kawalan Data (DCL) mengawal kebenaran (`GRANT, REVOKE`).",
      },
      {
        id: "f5-2.1.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan Jadual 2.1.11 (hlm. 78), apakah perbezaan antara jenis data `CHAR` dengan `VARCHAR` dalam MySQL?",
        options: [
          {
            id: "a",
            text: "`CHAR` untuk rentetan panjang tetap (seperti Jantina); `VARCHAR` untuk rentetan panjang berubah (seperti Nama).",
          },
          {
            id: "b",
            text: "`CHAR` hanya boleh menyimpan nombor perpuluhan, manakala `VARCHAR` menyimpan tarikh.",
            misconception: "mc-f5-2-mysql-datatypes",
          },
          {
            id: "c",
            text: "`VARCHAR` terhad kepada 1 aksara sahaja manakala `CHAR` menyimpan 65,535 perkataan.",
            misconception: "mc-f5-2-mysql-datatypes",
          },
          {
            id: "d",
            text: "`CHAR` untuk rentetan panjang berubah (seperti Alamat); `VARCHAR` untuk rentetan panjang tetap (seperti Jantina).",
            misconception: "mc-f5-2-mysql-datatypes",
          },
        ],
        answer: "a",
        explanation:
          "`CHAR` memperuntukkan panjang tetap bagi data seragam seperti Jantina (`'L'`/`'P'`), manakala `VARCHAR` melaras panjang mengikut aksara sebenar bagi data tidak seragam seperti `Nama` dan `Alamat`. Kedua-duanya menyimpan rentetan, bukan nombor perpuluhan atau tarikh.",
      },
      {
        id: "f5-2.1.3-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam Jadual 2.1.11 (hlm. 78), apakah format piawai penyimpanan tarikh bagi jenis data `DATE` dalam MySQL?",
        options: [
          { id: "a", text: "`YYYY-MM-DD`" },
          { id: "b", text: "`DD-MM-YYYY`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "c", text: "`HH:MM:SS`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "d", text: "`MM-YYYY`", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "a",
        explanation:
          "MySQL menyimpan jenis data `DATE` dalam format empat digit tahun diikuti bulan dan hari: `YYYY-MM-DD` (manakala `TIME` ialah `HH:MM:SS`).",
      },
      {
        id: "f5-2.1.3-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah melancarkan `phpMyAdmin` melalui `XAMPP Control Panel` dan mencipta pangkalan data baharu `storsukan` (hlm. 79).",
        steps: [
          { id: "s1", text: "Buka XAMPP Control Panel dan klik butang Start pada modul Apache serta modul MySQL" },
          { id: "s2", text: "Klik butang Admin pada modul MySQL untuk melancarkan antara muka phpMyAdmin" },
          { id: "s3", text: "Klik pada tab Databases dan taipkan nama pangkalan data baharu iaitu storsukan" },
          { id: "s4", text: "Klik butang Create supaya pangkalan data storsukan terbentuk dan terpapar di panel kiri" },
        ],
        explanation:
          "Perkhidmatan Apache dan MySQL perlu dihidupkan dahulu pada XAMPP sebelum membuka phpMyAdmin dan mencipta pangkalan data melalui tab Databases.",
      },
      {
        id: "f5-2.1.3-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 3 (Sistem Tempahan Bilik Hotel, hlm. 88), susun baris pernyataan SQL bagi mencipta struktur jadual `TETAMU` dengan betul.",
        steps: [
          { id: "s1", text: "CREATE TABLE TETAMU (" },
          { id: "s2", text: "    NoTetamu VARCHAR(6) PRIMARY KEY," },
          { id: "s3", text: "    Nama VARCHAR(30) NOT NULL," },
          { id: "s4", text: "    Alamat VARCHAR(50), Pekerjaan VARCHAR(25)" },
          { id: "s5", text: ");" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"]],
        misconception: "mc-f5-2-sql-sublanguages",
        explanation:
          "Pernyataan `CREATE TABLE TETAMU (` dibuka dahulu, diikuti takrifan medan yang dipisahkan koma, dan ditutup dengan `);`. Baris medan terakhir (`Alamat ..., Pekerjaan ...`) tidak berakhir dengan koma, jadi ia mesti diletakkan sebelum `);`. Baris `NoTetamu ... PRIMARY KEY,` dan `Nama ... NOT NULL,` boleh bertukar tempat kerana susunan medan tidak mengubah struktur hubungan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.4 — Menggunakan SQL untuk memanipulasi data (INSERT, DELETE, UPDATE)
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.4",
    code: "2.1.4",
    title: "Menggunakan SQL untuk Memanipulasi Data",
    titleMs: "Menggunakan SQL untuk Memanipulasi Data",
    objective:
      "Menulis dan menjejak pernyataan DML SQL bagi menyisip (INSERT INTO), memadam (DELETE FROM) serta mengemas kini (UPDATE ... SET) rekod jadual.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f5-2.1.4-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci pada baris kedua pernyataan `INSERT INTO` (Contoh 7, hlm. 89) untuk memasukkan nilai rekod baharu ke dalam jadual `PELANGGAN`.",
        code: "INSERT INTO PELANGGAN (NoPelanggan, NamaPelanggan, AlamatPelanggan)\n______ ('1101', 'Haliza Hassan', '123 Petaling Jaya');",
        accept: ["VALUES"],
        placeholder: "Kata kunci SQL...",
        traps: [
          { answer: "SET", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "DATA", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Format piawai sisipan rekod SQL ialah `INSERT INTO nama_jadual (...) VALUES (...);`.",
      },
      {
        id: "f5-2.1.4-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan Contoh 7(b) (hlm. 90), jadual `barang` mempunyai 5 medan (`NoBarang, NamaBarang, Kuantiti, HargaSeunit, IDMurid`). Jika pernyataan `INSERT INTO barang (NoBarang, NamaBarang, Kuantiti) VALUES ('A06', 'Wisel', 12);` dilaksanakan, apakah nilai yang diterima oleh medan `HargaSeunit` dan `IDMurid`?",
        accept: ["null", "NULL"],
        placeholder: "Nilai lalai medan kosong...",
        traps: [
          { answer: "0", misconception: "mc-f5-2-mysql-datatypes" },
          { answer: "ralat", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        explanation:
          "Apabila sisipan hanya dibuat pada medan tertentu yang membenarkan nilai kosong, medan yang tidak disenaraikan akan menerima nilai `null` (Rajah 2.1.37).",
      },
      {
        id: "f5-2.1.4-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengukuhan 2.1 Soalan 6(c) (hlm. 118), lengkapkan pernyataan SQL bagi memadamkan rekod murid yang bernama `'Yurni Yusof'` daripada jadual `MURID`.",
        code: "______ ____ MURID\nWHERE Nama = 'Yurni Yusof';",
        accept: ["DELETE FROM"],
        placeholder: "Arahan dua perkataan...",
        traps: [
          { answer: "DROP FROM", misconception: "mc-f5-2-delete-vs-drop" },
          { answer: "DROP TABLE", misconception: "mc-f5-2-delete-vs-drop" },
          { answer: "REMOVE FROM", misconception: "mc-f5-2-delete-vs-drop" },
        ],
        explanation:
          "Untuk memadamkan baris rekod tertentu dalam jadual, arahan DML `DELETE FROM nama_jadual WHERE syarat;` digunakan.",
      },
      {
        id: "f5-2.1.4-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengukuhan 2.1 Soalan 6(a) (hlm. 118), lengkapkan kata kunci pada baris kedua untuk menukarkan nama `'Ana Azman'` kepada `'Anusha'` dalam jadual `MURID`.",
        code: "UPDATE MURID\n___ Nama = 'Anusha'\nWHERE Nama = 'Ana Azman';",
        accept: ["SET"],
        placeholder: "Kata kunci kemas kini...",
        traps: [
          { answer: "VALUES", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "TO", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Dalam pernyataan `UPDATE`, kata kunci `SET` menyatakan nilai baharu yang ingin ditetapkan pada medan sasaran.",
      },
      {
        id: "f5-2.1.4-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 4 Soalan 2 (hlm. 95), pihak hotel ingin menaikkan kadar `Harga` setiap bilik dalam jadual `BILIK` sebanyak `10%` (iaitu darab `1.10`). Lengkapkan ungkapan pengiraan di sebelah kanan `=`.",
        code: "UPDATE BILIK\nSET Harga = ____________;",
        accept: [
          "Harga * 1.1",
          "Harga * 1.10",
          "Harga + (Harga * 0.1)",
          "Harga + (Harga * 0.10)",
          "1.1 * Harga",
          "1.10 * Harga",
          "Harga + Harga * 0.1",
          "Harga + Harga * 0.10",
          "Harga + 0.1 * Harga",
          "Harga + (0.1 * Harga)",
          "Harga * 110 / 100",
          "(Harga * 110) / 100",
          "Harga * (110 / 100)",
          "Harga / 100 * 110",
          "Harga + Harga / 10",
          "Harga + (Harga / 10)",
          "Harga + Harga * 10 / 100",
          "Harga + (Harga * 10 / 100)",
          "Harga + (Harga * 10) / 100",
        ],
        placeholder: "Ungkapan harga baharu...",
        traps: [
          { answer: "10%", misconception: "mc-f5-2-percent-expression" },
          { answer: "Harga + 10", misconception: "mc-f5-2-percent-expression" },
        ],
        explanation:
          "Kenaikan 10% dikira dengan mendarab nilai semasa `Harga * 1.10` atau menambah `Harga * 0.1` kepada `Harga` (tanpa klausa `WHERE` supaya semua bilik dikemas kini serentak). `10%` bukan ungkapan SQL yang sah, manakala `Harga + 10` hanya menambah RM10 dan bukannya 10%.",
      },
      {
        id: "f5-2.1.4-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 9(b) (hlm. 94–95), klausa apakah yang wajib ditulis pada baris ketiga supaya penambahan stok `Kuantiti = Kuantiti + 10` hanya berlaku pada barang yang kuantitinya kurang daripada 25 unit?",
        code: "UPDATE BARANG\nSET Kuantiti = Kuantiti + 10\n_____ Kuantiti < 25;",
        accept: ["WHERE"],
        placeholder: "Klausa syarat SQL...",
        traps: [
          { answer: "IF", misconception: "mc-f5-2-group-order-having" },
          { answer: "HAVING", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Klausa `WHERE Kuantiti < 25` menapis rekod individu yang ingin dikemas kini; tanpa `WHERE`, kesemua rekod dalam jadual akan ditambah 10 unit.",
      },
      {
        id: "f5-2.1.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kesan melaksanakan pernyataan `DELETE FROM BARANG;` **tanpa** sebarang klausa `WHERE` (Contoh 8(b), hlm. 92)?",
        options: [
          {
            id: "a",
            text: "Semua rekod dalam `BARANG` dipadamkan tetapi struktur jadual kekal.",
          },
          {
            id: "b",
            text: "Struktur jadual `BARANG` dihapuskan terus daripada pangkalan data seperti `DROP TABLE`.",
            misconception: "mc-f5-2-delete-vs-drop",
          },
          {
            id: "c",
            text: "Hanya rekod pertama dalam jadual `BARANG` dipadamkan.",
            misconception: "mc-f5-2-delete-vs-drop",
          },
          {
            id: "d",
            text: "Tiada sebarang rekod dipadamkan dan MySQL memaparkan ralat sintaks.",
            misconception: "mc-f5-2-delete-vs-drop",
          },
        ],
        answer: "a",
        explanation:
          "Peringatan pada halaman 92 menegaskan `DELETE FROM BARANG;` memadamkan semua baris data tetapi mengekalkan struktur jadual, manakala `DROP TABLE` menghapuskan struktur jadual.",
      },
      {
        id: "f5-2.1.4-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Semasa menyisipkan data ke dalam jadual MySQL menggunakan `INSERT INTO`, jenis data manakah yang nilainya **wajib** diapit dengan tanda petik tunggal `' '` (hlm. 89)?",
        options: [
          { id: "a", text: "`CHAR`, `VARCHAR`, dan `DATE`" },
          { id: "b", text: "`INT` dan `DOUBLE` sahaja", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "c", text: "Nama jadual dan kata kunci `VALUES`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "d", text: "Tiada sebarang data yang memerlukan tanda petik tunggal dalam SQL", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "a",
        explanation:
          "Buku teks (hlm. 89) menyatakan setiap data bertipe rentetan dan tarikh seperti `CHAR`, `VARCHAR`, dan `DATE` perlu disisipkan menggunakan tanda petik tunggal `'...'`.",
      },
      {
        id: "f5-2.1.4-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengayaan 2 Soalan 10(e) (hlm. 121), manakah pernyataan SQL yang betul untuk mengemas kini `KodKawasan` daripada `'615'` kepada `'610'` dalam jadual `PELANGGAN`?",
        options: [
          { id: "a", text: "`UPDATE PELANGGAN SET KodKawasan = '610' WHERE KodKawasan = '615';`" },
          { id: "b", text: "`UPDATE PELANGGAN SET KodKawasan = '615' WHERE KodKawasan = '610';`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c", text: "`ALTER TABLE PELANGGAN MODIFY KodKawasan = '610';`", misconception: "mc-f5-2-alter-modify-change" },
          { id: "d", text: "`INSERT INTO PELANGGAN SET KodKawasan = '610';`", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "`SET KodKawasan = '610'` menetapkan nilai baharu, manakala `WHERE KodKawasan = '615'` memilih rekod pelanggan yang sedang berada di kawasan `615`.",
      },
      {
        id: "f5-2.1.4-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun klausa pernyataan SQL untuk mengemas kini kuantiti stok bola sepak (`NoBarang = 'A01'`) kepada `25` unit.",
        steps: [
          { id: "s1", text: "UPDATE BARANG" },
          { id: "s2", text: "SET Kuantiti = 25" },
          { id: "s3", text: "WHERE NoBarang = 'A01';" },
        ],
        misconception: "mc-f5-2-sql-sublanguages",
        explanation:
          "Urutan sintaks kemas kini SQL ialah `UPDATE nama_jadual` → `SET medan = nilai_baharu` → `WHERE syarat;`.",
      },
      {
        id: "f5-2.1.4-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 4 Soalan 3 (hlm. 95), susun pernyataan SQL untuk memadamkan rekod tempahan pelanggan yang mendaftar masuk pada `'2016-11-01'` daripada jadual `TEMPAHAN`.",
        steps: [
          { id: "s1", text: "DELETE" },
          { id: "s2", text: "FROM TEMPAHAN" },
          { id: "s3", text: "WHERE TarikhMasuk = '2016-11-01';" },
        ],
        misconception: "mc-f5-2-delete-vs-drop",
        explanation:
          "Urutan sintaks pemadaman rekod SQL bermula dengan kata kunci `DELETE`, diikuti klausa jadual `FROM TEMPAHAN`, dan klausa syarat `WHERE TarikhMasuk = '2016-11-01';`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.5 — Menggunakan SQL SELECT dengan GROUP BY dan ORDER BY
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.5",
    code: "2.1.5",
    title: "Menggunakan SQL SELECT dengan GROUP BY dan ORDER BY",
    titleMs: "Menggunakan SQL SELECT dengan GROUP BY dan ORDER BY",
    objective:
      "Mencapai semula data jadual menggunakan pernyataan SELECT, WHERE, GROUP BY serta mengisih hasil secara menaik atau menurun dengan ORDER BY.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f5-2.1.5-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan simbol singkatan dalam pernyataan `SELECT` (Contoh 10(a), hlm. 96–97) untuk memaparkan **semua medan** dalam jadual `PRODUK`.",
        code: "SELECT _ FROM PRODUK;",
        accept: ["*"],
        placeholder: "Simbol semua medan...",
        traps: [
          { answer: "ALL", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "%", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Simbol asterisk `*` dalam `SELECT * FROM PRODUK;` mewakili kesemua medan (lajur) yang terdapat dalam jadual tersebut.",
      },
      {
        id: "f5-2.1.5-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 11 (hlm. 98–99), lengkapkan klausa SQL untuk menggabungkan rekod `IDMurid` yang berulang dalam jadual `BARANG` supaya setiap peminjam dipaparkan sekali mengikut kumpulan.",
        code: "SELECT IDMurid\nFROM BARANG\n_____ __ IDMurid;",
        accept: ["GROUP BY"],
        placeholder: "Klausa pengumpulan...",
        traps: [
          { answer: "ORDER BY", misconception: "mc-f5-2-group-order-having" },
          { answer: "SORT BY", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "`GROUP BY IDMurid` menggabungkan beberapa rekod yang mempunyai nilai `IDMurid` yang sama kepada satu kumpulan.",
      },
      {
        id: "f5-2.1.5-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengukuhan 2.1 Soalan 6(b) (hlm. 118), lengkapkan kata kunci di hujung `ORDER BY` untuk mengisih semua rekod `MURID` mengikut urutan **menurun** berpandukan `No_Murid`.",
        code: "SELECT * FROM MURID\nORDER BY No_Murid ____;",
        accept: ["DESC"],
        placeholder: "Kata kunci urutan menurun...",
        traps: [
          { answer: "ASC", misconception: "mc-f5-2-group-order-having" },
          { answer: "DOWN", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Secara lalai `ORDER BY` menyusun secara menaik (`ASC`); kata kunci `DESC` wajib ditambah untuk susunan menurun.",
      },
      {
        id: "f5-2.1.5-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 5 Soalan 7 (hlm. 102, jadual `PRODUK`), lengkapkan operator logik dalam klausa `WHERE` untuk menyenaraikan produk yang namanya `'MEJA MAKAN'` **dan** diperbuat daripada kayu `'GETAH'`.",
        code: "SELECT Nama, Harga FROM PRODUK\nWHERE Nama = 'MEJA MAKAN' ___ JenisKayu = 'GETAH';",
        accept: ["AND"],
        placeholder: "Operator logik SQL...",
        traps: [
          { answer: "OR", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Apabila kedua-dua syarat wajib dipenuhi serentak, operator `AND` digunakan di dalam klausa `WHERE`. Buku teks menggunakan `AND`; `OR` pula memaparkan produk yang memenuhi salah satu syarat sahaja.",
      },
      {
        id: "f5-2.1.5-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk jadual `PRODUK` pada halaman 102: terdapat produk kayu `GETAH` (`P01, P05, P06, P09, P10`), `LAPIS` (`P02`), `JATI` (`P03, P07`), dan `NYATUH` (`P04, P08`). Berapakah bilangan baris kumpulan yang dipaparkan oleh `SELECT JenisKayu FROM PRODUK GROUP BY JenisKayu;`?",
        accept: ["4"],
        placeholder: "Bilangan baris output...",
        traps: [
          { answer: "10", misconception: "mc-f5-2-group-order-having" },
          { answer: "5", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Terdapat 4 nilai unik `JenisKayu` (`GETAH`, `LAPIS`, `JATI`, `NYATUH`), maka `GROUP BY JenisKayu` menggabungkan 10 rekod produk tersebut kepada `4` baris kumpulan.",
      },
      {
        id: "f5-2.1.5-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 5 Soalan 5 (hlm. 102), lengkapkan operator perbandingan ketaksamaan dalam SQL untuk menyenaraikan nama produk yang **tidak** diperbuat daripada kayu `'JATI'`.",
        code: "SELECT Nama FROM PRODUK\nWHERE JenisKayu __ 'JATI';",
        accept: ["<>", "!="],
        placeholder: "Simbol tidak sama dengan...",
        traps: [
          { answer: "=", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "==", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Dalam SQL, syarat 'tidak sama dengan' ditulis menggunakan operator `<>` (atau `!=`).",
      },
      {
        id: "f5-2.1.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Jika seseorang menulis `SELECT Nama, Harga FROM PRODUK ORDER BY Harga;` tanpa menyatakan `ASC` atau `DESC`, bagaimanakah hasil pertanyaan itu disusun?",
        options: [
          { id: "a", text: "Disusun secara menaik daripada harga paling rendah kepada harga paling tinggi." },
          { id: "b", text: "Disusun secara menurun daripada harga paling tinggi kepada harga paling rendah.", misconception: "mc-f5-2-group-order-having" },
          { id: "c", text: "MySQL memaparkan ralat sintaks kerana `ASC` wajib ditulis setiap masa.", misconception: "mc-f5-2-group-order-having" },
          { id: "d", text: "Semua harga yang sama digabungkan dan dijumlahkan.", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "a",
        explanation:
          "Halaman 99 menyatakan pada asasnya `ORDER BY` mengisih data mengikut susunan menaik secara lalai.",
      },
      {
        id: "f5-2.1.5-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 5 Soalan 6 (hlm. 102), manakah pernyataan SQL yang betul untuk memaparkan semua maklumat produk yang diperbuat daripada kayu `'NYATUH'` **atau** kayu `'JATI'`?",
        options: [
          { id: "a", text: "`SELECT * FROM PRODUK WHERE JenisKayu = 'NYATUH' OR JenisKayu = 'JATI';`" },
          { id: "b", text: "`SELECT * FROM PRODUK WHERE JenisKayu = 'NYATUH' AND JenisKayu = 'JATI';`", misconception: "mc-f5-2-group-order-having" },
          { id: "c", text: "`SELECT Nama FROM PRODUK GROUP BY 'NYATUH', 'JATI';`", misconception: "mc-f5-2-group-order-having" },
          { id: "d", text: "`SELECT * FROM PRODUK ORDER BY 'NYATUH', 'JATI';`", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "a",
        explanation:
          "Satu baris rekod hanya mempunyai satu jenis kayu pada satu masa; untuk memaparkan kedua-dua kumpulan produk kayu nyatuh dan kayu jati, syarat `WHERE` dihubungkan dengan `OR`.",
      },
      {
        id: "f5-2.1.5-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara tiga klausa asas `SELECT`, `FROM`, dan `WHERE` dalam Jadual 2.1.13 (hlm. 95), klausa manakah yang bersifat **pilihan** (opsyenal)?",
        options: [
          { id: "a", text: "`WHERE`, kerana ia hanya menapis rekod" },
          { id: "b", text: "`SELECT`, kerana nama jadual dalam `FROM` sudah mencukupi", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c", text: "`FROM`, kerana nama medan dalam `SELECT` sudah mencukupi", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "d", text: "Ketiga-tiga `SELECT`, `FROM` dan `WHERE` adalah pilihan", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "`SELECT` (medan yang dipaparkan) dan `FROM` (jadual sumber) wajib dinyatakan semasa mencapai data, manakala `WHERE` adalah pilihan kerana ia hanya diperlukan untuk menapis rekod tertentu (tanpanya, semua rekod dipaparkan).",
      },
      {
        id: "f5-2.1.5-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 5 Soalan 8 (hlm. 102), susun klausa SQL untuk menyenaraikan `Nama` dan `Harga` produk daripada kayu `'GETAH'` yang disusun secara menaik mengikut `Nama`.",
        steps: [
          { id: "s1", text: "SELECT Nama, Harga" },
          { id: "s2", text: "FROM PRODUK" },
          { id: "s3", text: "WHERE JenisKayu = 'GETAH'" },
          { id: "s4", text: "ORDER BY Nama ASC;" },
        ],
        misconception: "mc-f5-2-group-order-having",
        explanation:
          "Tertib klausa SQL yang sah ialah `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
      },
      {
        id: "f5-2.1.5-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun klausa SQL apabila menggabungkan penapisan `WHERE`, pengumpulan `GROUP BY` dan pengisihan `ORDER BY` dalam satu pertanyaan.",
        steps: [
          { id: "s1", text: "SELECT JenisKayu, COUNT(*) AS Bilangan" },
          { id: "s2", text: "FROM PRODUK" },
          { id: "s3", text: "WHERE Harga >= 100" },
          { id: "s4", text: "GROUP BY JenisKayu" },
          { id: "s5", text: "ORDER BY Bilangan DESC;" },
        ],
        misconception: "mc-f5-2-group-order-having",
        explanation:
          "`WHERE` wajib mendahului `GROUP BY`, dan `ORDER BY` sentiasa berada pada kedudukan paling akhir.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.6 — Menggunakan fungsi AVG, SUM, MAX, MIN dan COUNT
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.6",
    code: "2.1.6",
    title: "Menggunakan Fungsi Agregat AVG, SUM, MAX, MIN dan COUNT",
    titleMs: "Menggunakan Fungsi Agregat AVG, SUM, MAX, MIN dan COUNT",
    objective:
      "Menulis dan menjejak output fungsi agregat SUM, MIN, MAX, AVG dan COUNT bersama klausa AS, GROUP BY serta HAVING.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f5-2.1.6-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk jadual `PRODUK` (Aktiviti 6, hlm. 111): terdapat `10` baris produk (`P01` hingga `P10`). Apakah nilai tunggal yang dipulangkan oleh `SELECT COUNT(NoProduk) FROM PRODUK;`?",
        accept: ["10"],
        placeholder: "Nilai output...",
        traps: [
          { answer: "7800", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "4", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Fungsi `COUNT` menghitung bilangan baris rekod dalam jadual; terdapat 10 rekod produk daripada `P01` hingga `P10`.",
      },
      {
        id: "f5-2.1.6-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam jadual `PRODUK` (hlm. 111), terdapat dua rekod `'MEJA MAKAN'`: `P03` (`Harga = 800`, `Kuantiti = 500`, `JATI`) dan `P09` (`Harga = 300`, `Kuantiti = 200`, `GETAH`). Apakah output bagi pertanyaan Aktiviti 6 Soalan 2 di bawah?",
        code: "SELECT SUM(Kuantiti) FROM PRODUK\nWHERE Nama = 'MEJA MAKAN';",
        accept: ["700"],
        placeholder: "Jumlah kuantiti...",
        traps: [
          { answer: "2", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "1100", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation:
          "`SUM(Kuantiti)` menjumlahkan nilai medan `Kuantiti` bagi kedua-dua rekod `'MEJA MAKAN'`: `500 + 200 = 700`.",
      },
      {
        id: "f5-2.1.6-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam jadual `PRODUK` (hlm. 111), terdapat tiga rekod `'KERUSI'` dengan harga `60` (`P06`), `100` (`P07`), dan `110` (`P08`). Apakah tiga nilai berturut-turut (format `min,maks,purata`) yang dipulangkan oleh pertanyaan Aktiviti 6 Soalan 3 berikut?",
        code: "SELECT MIN(Harga), MAX(Harga), AVG(Harga)\nFROM PRODUK\nWHERE Nama = 'KERUSI';",
        accept: ["60,110,90", "60, 110, 90", "60,110,90.0"],
        placeholder: "min,maks,purata",
        traps: [
          { answer: "60,110,270", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "100,110,90", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation:
          "Harga terendah `MIN` ialah `60`, harga tertinggi `MAX` ialah `110`, dan purata `AVG` ialah `(60 + 100 + 110) / 3 = 270 / 3 = 90`.",
      },
      {
        id: "f5-2.1.6-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam jadual `PRODUK` (hlm. 111), tiga rekod `'MEJA KOMPUTER'` mempunyai kuantiti `1000` (`P02`), `500` (`P04`), dan `1000` (`P10`). Apakah output bagi `SELECT SUM(Kuantiti) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';` (Aktiviti 6 Soalan 8)?",
        accept: ["2500"],
        placeholder: "Jumlah kuantiti...",
        traps: [
          { answer: "3", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "995", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation:
          "Jumlah kuantiti ketiga-tiga rekod `'MEJA KOMPUTER'` ialah `1000 + 500 + 1000 = 2500`.",
      },
      {
        id: "f5-2.1.6-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 13(b) (Rajah 2.1.62, hlm. 104), apakah kata kunci SQL yang digunakan untuk memberikan nama lajur sementara (alias) `JumlahBarang` kepada hasil `SUM(Kuantiti)`?",
        code: "SELECT SUM(Kuantiti) __ JumlahBarang\nFROM BARANG;",
        accept: ["AS"],
        placeholder: "Kata kunci alias...",
        traps: [
          { answer: "TO", misconception: "mc-f5-2-sql-sublanguages" },
          { answer: "SET", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "Ungkapan `AS` menamakan semula tajuk lajur output fungsi agregat kepada nama yang lebih bermakna seperti `JumlahBarang`.",
      },
      {
        id: "f5-2.1.6-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 19 (hlm. 110) dan Aktiviti 6 Soalan 5, klausa apakah yang wajib digunakan selepas `GROUP BY JenisKayu` untuk menapis supaya hanya kumpulan yang mempunyai `COUNT(*) > 1` sahaja dipaparkan?",
        code: "SELECT JenisKayu, COUNT(*)\nFROM PRODUK\nGROUP BY JenisKayu\n______ COUNT(*) > 1;",
        accept: ["HAVING"],
        placeholder: "Klausa penapis kumpulan...",
        traps: [
          { answer: "WHERE", misconception: "mc-f5-2-group-order-having" },
          { answer: "ORDER BY", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation:
          "Klausa `WHERE` tidak boleh menapis hasil kumpulan fungsi agregat; sebaliknya `HAVING` digunakan selepas `GROUP BY` untuk menapis kumpulan data.",
      },
      {
        id: "f5-2.1.6-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam jadual `PRODUK` (hlm. 111), bilangan produk mengikut `JenisKayu` ialah: `GETAH` (5 produk), `JATI` (2 produk), `NYATUH` (2 produk), dan `LAPIS` (1 produk). Berapakah bilangan baris jenis kayu yang dipaparkan oleh pertanyaan `SELECT JenisKayu, COUNT(*) FROM PRODUK GROUP BY JenisKayu HAVING COUNT(*) > 1;`?",
        accept: ["3"],
        placeholder: "Bilangan baris output...",
        traps: [
          { answer: "4", misconception: "mc-f5-2-group-order-having" },
          { answer: "9", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation:
          "`LAPIS` hanya mempunyai `1` produk (tidak melebihi 1), maka hanya `3` kumpulan jenis kayu (`GETAH`, `JATI`, `NYATUH`) dipaparkan.",
      },
      {
        id: "f5-2.1.6-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah perbezaan utama antara fungsi agregat `COUNT(Kuantiti)` dengan `SUM(Kuantiti)`?",
        options: [
          {
            id: "a",
            text: "`COUNT` mengira bilangan rekod yang mempunyai nilai `Kuantiti`; `SUM` menjumlahkan nilai `Kuantiti`.",
          },
          {
            id: "b",
            text: "`COUNT` menjumlahkan nilai `Kuantiti`; `SUM` mengira bilangan rekod yang mempunyai nilai `Kuantiti`.",
            misconception: "mc-f5-2-aggregate-functions",
          },
          {
            id: "c",
            text: "`COUNT` mencari nilai `Kuantiti` paling besar; `SUM` mencari nilai purata `Kuantiti`.",
            misconception: "mc-f5-2-aggregate-functions",
          },
          {
            id: "d",
            text: "`COUNT` hanya boleh digunakan bersama `DELETE`, manakala `SUM` bersama `UPDATE`.",
            misconception: "mc-f5-2-sql-sublanguages",
          },
        ],
        answer: "a",
        explanation:
          "Jadual 2.1.14 (hlm. 102) menetapkan `COUNT` menghitung bilangan rekod, manakala `SUM` mengembalikan jumlah nilai angka medan tertentu. `COUNT(Kuantiti)` mengira rekod yang medan `Kuantiti`nya tidak kosong (bukan `NULL`), manakala `COUNT(*)` mengira semua rekod. Mencari nilai terbesar ialah tugas `MAX` dan purata ialah tugas `AVG`.",
      },
      {
        id: "f5-2.1.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pernyataan `SELECT IDMurid, COUNT(*) FROM BARANG WHERE COUNT(*) > 2 GROUP BY IDMurid;` mencetuskan ralat dalam SQL?",
        options: [
          {
            id: "a",
            text: "Kerana syarat `COUNT(*) > 2` mesti ditulis dalam `HAVING`, bukan `WHERE`.",
          },
          {
            id: "b",
            text: "Kerana fungsi agregat seperti `COUNT(*)` tidak boleh disenaraikan dalam klausa `SELECT`.",
            misconception: "mc-f5-2-aggregate-functions",
          },
          {
            id: "c",
            text: "Kerana klausa `GROUP BY` mesti ditulis sebelum klausa `WHERE`.",
            misconception: "mc-f5-2-group-order-having",
          },
          {
            id: "d",
            text: "Kerana nombor `2` wajib ditulis dalam tanda petik tunggal `'2'`.",
            misconception: "mc-f5-2-mysql-datatypes",
          },
        ],
        answer: "a",
        explanation:
          "Halaman 110 menjelaskan `WHERE` tidak boleh digunakan untuk menentukan kumpulan fungsi agregat; syarat kumpulan wajib menggunakan `HAVING` yang diletakkan selepas `GROUP BY`. `COUNT(*)` boleh disenaraikan dalam `SELECT`, `WHERE` sentiasa ditulis sebelum `GROUP BY`, dan nombor tidak perlu tanda petik.",
      },
      {
        id: "f5-2.1.6-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengayaan 2 Soalan 10(b) (hlm. 121, jadual `PELANGGAN`), manakah pernyataan SQL yang betul untuk menyenaraikan jumlah kos jualan (`Jumlah`) semua pelanggan **bagi setiap kawasan** (`KodKawasan`)?",
        options: [
          { id: "a", text: "`SELECT KodKawasan, SUM(Jumlah) FROM PELANGGAN GROUP BY KodKawasan;`" },
          { id: "b", text: "`SELECT KodKawasan, COUNT(Jumlah) FROM PELANGGAN ORDER BY KodKawasan;`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "c", text: "`SELECT SUM(KodKawasan) FROM PELANGGAN WHERE Jumlah;`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "d", text: "`SELECT KodKawasan, AVG(Jumlah) FROM PELANGGAN HAVING KodKawasan;`", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "a",
        explanation:
          "`SUM(Jumlah)` menghitung jumlah jualan, manakala `GROUP BY KodKawasan` mengumpulkannya mengikut setiap kod kawasan.",
      },
      {
        id: "f5-2.1.6-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Latihan Pengayaan 2 Soalan 10(c) (hlm. 121), pernyataan SQL manakah yang mendapatkan nilai minimum, maksimum dan purata jualan (`Jumlah`) untuk semua pelanggan dalam satu pertanyaan?",
        options: [
          { id: "a", text: "`SELECT MIN(Jumlah), MAX(Jumlah), AVG(Jumlah) FROM PELANGGAN;`" },
          { id: "b", text: "`SELECT LOW(Jumlah), HIGH(Jumlah), MEAN(Jumlah) FROM PELANGGAN;`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "c", text: "`SELECT SUM(Jumlah), COUNT(Jumlah) FROM PELANGGAN GROUP BY Jumlah;`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "d", text: "`UPDATE PELANGGAN SET MIN(Jumlah), MAX(Jumlah), AVG(Jumlah);`", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "SQL membenarkan beberapa fungsi agregat (`MIN`, `MAX`, `AVG`) dipanggil serentak dalam satu klausa `SELECT`.",
      },
      {
        id: "f5-2.1.6-q12",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Dalam jadual `PELANGGAN` (hlm. 121), tiga pelanggan di kawasan `'713'` mempunyai nilai `Jumlah`: Leona (`0.00`), Amy (`0.00`), dan Suria (`216.55`). Apakah hasil `SELECT COUNT(*), SUM(Jumlah) FROM PELANGGAN WHERE KodKawasan = '713';`?",
        options: [
          { id: "a", text: "`COUNT(*)` = `3` dan `SUM(Jumlah)` = `216.55`" },
          { id: "b", text: "`COUNT(*)` = `1` dan `SUM(Jumlah)` = `216.55`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "c", text: "`COUNT(*)` = `3` dan `SUM(Jumlah)` = `72.18`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "d", text: "`COUNT(*)` = `10` dan `SUM(Jumlah)` = `0.00`", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "a",
        explanation:
          "Ketiga-tiga baris pelanggan di kawasan `'713'` dikira oleh `COUNT(*)` (`3` rekod), manakala `0.00 + 0.00 + 216.55` menghasilkan `216.55`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.7 — Membina pangkalan data hubungan menggunakan SQL bagi menyelesaikan masalah
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1.7",
    code: "2.1.7",
    title: "Membina Pangkalan Data Hubungan dengan SQL bagi Menyelesaikan Masalah",
    titleMs: "Membina Pangkalan Data Hubungan dengan SQL bagi Menyelesaikan Masalah",
    objective:
      "Menghasilkan penyelesaian masalah pangkalan data hubungan secara menyeluruh daripada penormalan borang 0NF sehingga pembinaan jadual dan pertanyaan SQL dalam MySQL.",
    game: "parsons",
    draw: 8,
    items: [
      {
        id: "f5-2.1.7-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan kajian kes Rekod Sukan Sekolah pada halaman 112–115 buku teks, susun aliran kerja lengkap membina pangkalan data hubungan menggunakan MySQL daripada borang asal.",
        steps: [
          { id: "s1", text: "Teliti borang rekod sukan asal (0NF) dan laksanakan penormalan melalui 1NF, 2NF sehingga terbentuk skema hubungan 3NF" },
          { id: "s2", text: "Cipta pangkalan data baharu bernama sukan di dalam phpMyAdmin melalui tab Databases" },
          { id: "s3", text: "Bina struktur semua jadual 3NF menggunakan pernyataan CREATE TABLE berserta kunci primer pada tab SQL" },
          { id: "s4", text: "Masukkan rekod peserta, acara dan kedudukan menggunakan pernyataan INSERT INTO" },
          { id: "s5", text: "Capai, kemas kini dan analisis maklumat pingat rumah sukan menggunakan pernyataan SELECT, UPDATE dan fungsi agregat" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation:
          "Pembangunan pangkalan data SQL yang bebas anomali wajib bermula dengan penormalan ke `3NF` sebelum mencipta pangkalan data, jadual, menyisip data dan menjalankan pertanyaan.",
      },
      {
        id: "f5-2.1.7-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun proses penormalan Rekod Sukan Sekolah (Jadual 2.1.15 hingga Jadual 2.1.18, hlm. 112–113) sehingga mencapai `3NF`.",
        steps: [
          { id: "s1", text: "Kenal pasti atribut berulang pada borang peserta/acara dan tetapkan kunci primer gabungan (IDPeserta, NoAcara)" },
          { id: "s2", text: "Pisahkan kebergantungan separa kepada jadual PESERTA(IDPeserta, ...), ACARA(NoAcara, NamaAcara) dan KEDUDUKAN(IDPeserta, NoAcara, Pingat)" },
          { id: "s3", text: "Kenal pasti kebergantungan transitif dalam jadual PESERTA di mana Kategori (Bawah 15/18) bergantung pada Kelas" },
          { id: "s4", text: "Bentuk jadual baharu KATEGORI_PESERTA bagi memisahkan hubungan antara Kategori dengan Kelas" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation:
          "Atribut berulang dikenal pasti dan kunci primer gabungan ditetapkan dahulu (`1NF`). Jadual 2.1.17 (`2NF`) kemudian memecahkan `PESERTA`, `KEDUDUKAN` dan `ACARA`, manakala Jadual 2.1.18 (`3NF`) mengenal pasti dan memisahkan kebergantungan transitif `Kategori ↔ Kelas` ke dalam `KATEGORI_PESERTA`.",
      },
      {
        id: "f5-2.1.7-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Apabila sebuah pangkalan data `3NF` mempunyai jadual induk `PESERTA` serta `ACARA` dan jadual anak `KEDUDUKAN` yang merujuk kunci asing kedua-duanya, susun tertib pelaksanaan SQL yang betul.",
        steps: [
          { id: "s1", text: "Cipta jadual induk PESERTA dan ACARA terlebih dahulu menggunakan CREATE TABLE" },
          { id: "s2", text: "Cipta jadual penghubung KEDUDUKAN yang mempunyai kunci komposit (IDPeserta, NoAcara) serta rujukan kunci asing" },
          { id: "s3", text: "Sisipkan rekod induk ke dalam PESERTA dan ACARA menggunakan INSERT INTO" },
          { id: "s4", text: "Sisipkan rekod keputusan pingat ke dalam jadual KEDUDUKAN" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f5-2-erd-to-schema-fk",
        explanation:
          "Bagi memelihara integriti rujukan, jadual induk mesti dicipta sebelum jadual anak yang merujuknya melalui kunci asing, dan rekod induk mesti disisipkan sebelum rekod anak yang merujuknya. Rekod induk boleh disisipkan sama ada sebelum atau selepas jadual `KEDUDUKAN` dicipta.",
      },
      {
        id: "f5-2.1.7-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pernyataan SQL untuk membina jadual `ACARA` dalam pangkalan data `sukan` dan menyisipkan dua acara pertama (`100 m` dan `400 m`).",
        steps: [
          { id: "s1", text: "CREATE TABLE ACARA (NoAcara VARCHAR(4) PRIMARY KEY, NamaAcara VARCHAR(25) NOT NULL);" },
          { id: "s2", text: "INSERT INTO ACARA (NoAcara, NamaAcara) VALUES ('A01', '100 m');" },
          { id: "s3", text: "INSERT INTO ACARA (NoAcara, NamaAcara) VALUES ('A02', '400 m');" },
          { id: "s4", text: "SELECT * FROM ACARA ORDER BY NoAcara ASC;" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f5-2-sql-sublanguages",
        explanation:
          "Jadual dicipta dengan `CREATE TABLE` terlebih dahulu sebelum rekod disisipkan dengan `INSERT INTO` dan disemak dengan `SELECT`. Kedua-dua `INSERT INTO` boleh dilaksanakan dalam sebarang tertib kerana `ORDER BY NoAcara` memaparkan hasil yang sama.",
      },
      {
        id: "f5-2.1.7-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun klausa pertanyaan SQL yang menggabungkan jadual `PESERTA` dan `KEDUDUKAN` untuk menyenaraikan nama peserta yang memenangi pingat `'Emas'` mengikut tertib abjad.",
        steps: [
          { id: "s1", text: "SELECT PESERTA.NamaPeserta, KEDUDUKAN.NoAcara" },
          { id: "s2", text: "FROM PESERTA, KEDUDUKAN" },
          { id: "s3", text: "WHERE PESERTA.IDPeserta = KEDUDUKAN.IDPeserta AND KEDUDUKAN.Pingat = 'Emas'" },
          { id: "s4", text: "ORDER BY PESERTA.NamaPeserta ASC;" },
        ],
        misconception: "mc-f5-2-group-order-having",
        explanation:
          "Pertanyaan dua jadual memadankan kunci primer `PESERTA.IDPeserta` dengan kunci asing `KEDUDUKAN.IDPeserta` di dalam `WHERE`, menapis pingat `'Emas'`, dan mengisih nama.",
      },
      {
        id: "f5-2.1.7-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Jadual 2.1.17 (`2NF`, hlm. 113) bagi Rekod Sukan Sekolah, mengapakah atribut `Pingat` diletakkan di dalam jadual `KEDUDUKAN(IDPeserta, NoAcara, Pingat)` dan bukannya di dalam jadual `PESERTA` atau `ACARA`?",
        options: [
          {
            id: "a",
            text: "Kerana `Pingat` bergantung sepenuhnya pada gabungan `IDPeserta` dan `NoAcara`.",
          },
          {
            id: "b",
            text: "Kerana `Pingat` bergantung pada `IDPeserta` sahaja, iaitu sebahagian daripada kunci.",
            misconception: "mc-f5-2-normalisation-stages",
          },
          {
            id: "c",
            text: "Kerana `Pingat` bergantung pada `NoAcara` sahaja, iaitu sebahagian daripada kunci.",
            misconception: "mc-f5-2-normalisation-stages",
          },
          {
            id: "d",
            text: "Kerana `Pingat` merupakan kunci primer bagi jadual `ACARA`.",
            misconception: "mc-f5-2-erd-to-schema-fk",
          },
        ],
        answer: "a",
        explanation:
          "Contohnya Komala (`1000`) memenangi `'Gangsa'` dalam `A01` tetapi `'Emas'` dalam `A02`, dan peserta lain boleh memenangi pingat berbeza dalam acara yang sama. Jadi `Pingat` tidak bergantung pada `IDPeserta` sahaja atau `NoAcara` sahaja, tetapi mempunyai kebergantungan fungsi sepenuh terhadap kunci komposit `(IDPeserta, NoAcara)`. `Pingat` juga bukan kunci primer `ACARA`.",
      },
      {
        id: "f5-2.1.7-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam pangkalan data `sukan` (Jadual 2.1.18), pernyataan SQL manakah yang dapat menghitung bilangan pingat `'Emas'` yang dimenangi dalam jadual `KEDUDUKAN`?",
        options: [
          { id: "a", text: "`SELECT COUNT(*) FROM KEDUDUKAN WHERE Pingat = 'Emas';`" },
          { id: "b", text: "`SELECT SUM(Pingat) FROM KEDUDUKAN WHERE Pingat = 'Emas';`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "c", text: "`SELECT AVG(Pingat) FROM KEDUDUKAN WHERE Pingat = 'Emas';`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "d", text: "`ALTER TABLE KEDUDUKAN COUNT Pingat = 'Emas';`", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab `Pingat` menyimpan teks (`'Emas'`), fungsi `COUNT(*)` bersama `WHERE Pingat = 'Emas'` digunakan untuk mengira bilangan rekod kemenangan emas. `SUM` dan `AVG` hanya bermakna bagi medan angka, manakala `ALTER TABLE` mengubah struktur jadual dan tidak mengira rekod.",
      },
      {
        id: "f5-2.1.7-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah masalah utama jika pihak sekolah terus membina satu jadual tunggal `0NF` dalam MySQL tanpa melakukan penormalan terlebih dahulu?",
        options: [
          {
            id: "a",
            text: "Kelewahan data tinggi serta risiko anomali kemas kini, sisipan dan penghapusan.",
          },
          {
            id: "b",
            text: "MySQL tidak membenarkan penggunaan pernyataan `SELECT` pada jadual yang mempunyai lebih daripada tiga medan.",
            misconception: "mc-f5-2-sql-sublanguages",
          },
          {
            id: "c",
            text: "XAMPP akan memadamkan pangkalan data tersebut secara automatik selepas 24 jam.",
            misconception: "mc-f5-2-sql-sublanguages",
          },
          {
            id: "d",
            text: "Semua data rentetan `VARCHAR` akan bertukar menjadi `INT`.",
            misconception: "mc-f5-2-mysql-datatypes",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa penormalan, maklumat peserta seperti nama, kelas dan rumah sukan terpaksa diulang bagi setiap acara, lalu mengundang anomali apabila data dikemas kini atau dipadam.",
      },
      {
        id: "f5-2.1.7-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Latihan Pengayaan 2 Soalan 8 (Asrama Kolej Cemerlang, hlm. 120): setiap `ASRAMA` mempunyai banyak `BILIK`, dan setiap `BILIK` didiami oleh beberapa `PELAJAR`. Bagaimanakah penempatan kunci asing yang betul?",
        options: [
          {
            id: "a",
            text: "`NoAsrama` menjadi kunci asing dalam `BILIK`; `NoBilik` menjadi kunci asing dalam `PELAJAR`.",
          },
          {
            id: "b",
            text: "`NoBilik` menjadi kunci asing dalam `ASRAMA`; `NoPelajar` menjadi kunci asing dalam `BILIK`.",
            misconception: "mc-f5-2-erd-to-schema-fk",
          },
          {
            id: "c",
            text: "`NoBilik` menjadi kunci asing dalam jadual `ASRAMA`, manakala `NoAsrama` menjadi kunci primer `PELAJAR`.",
            misconception: "mc-f5-2-erd-to-schema-fk",
          },
          {
            id: "d",
            text: "Ketiga-tiga jadual tidak memerlukan sebarang kunci asing.",
            misconception: "mc-f5-2-erd-to-schema-fk",
          },
        ],
        answer: "a",
        explanation:
          "Kedua-dua hubungan `ASRAMA (1) — (M) BILIK` dan `BILIK (1) — (M) PELAJAR` ialah satu-ke-banyak, maka kunci primer pihak `1` ditempatkan sebagai kunci asing pada pihak `M`.",
      },
      {
        id: "f5-2.1.7-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam phpMyAdmin (hlm. 114), apakah perkara penting yang mesti dipastikan sebelum menaip pernyataan `CREATE TABLE PESERTA (...)` pada tab `SQL` dan menekan `Go`?",
        options: [
          {
            id: "a",
            text: "Pangkalan data `sukan` telah dipilih terlebih dahulu pada panel kiri.",
          },
          {
            id: "b",
            text: "Modul MySQL pada XAMPP Control Panel telah dimatikan terlebih dahulu.",
            misconception: "mc-f5-2-sql-sublanguages",
          },
          {
            id: "c",
            text: "Semua pangkalan data sistem MySQL telah dihapuskan terlebih dahulu.",
            misconception: "mc-f5-2-delete-vs-drop",
          },
          {
            id: "d",
            text: "Pernyataan `DELETE FROM PESERTA` telah dijalankan terlebih dahulu.",
            misconception: "mc-f5-2-delete-vs-drop",
          },
        ],
        answer: "a",
        explanation:
          "Langkah 2 pada halaman 114 mengingatkan pengguna supaya mengklik nama pangkalan data `sukan` dahulu sebelum membuka tab SQL, supaya jadual dicipta di dalam pangkalan data yang betul. MySQL mesti terus berjalan, pangkalan data sistem tidak perlu dihapuskan, dan `DELETE FROM` tidak boleh dijalankan pada jadual yang belum wujud.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1 — Cabaran Penguasaan 2.1: Pangkalan Data Lanjutan (SQL) (Boss)
  // -------------------------------------------------------------------------
  {
    id: "f5-2.1",
    code: "2.1",
    title: "Cabaran Penguasaan 2.1: Pangkalan Data Lanjutan (SQL)",
    titleMs: "Cabaran Penguasaan 2.1: Pangkalan Data Lanjutan (SQL)",
    objective:
      "Menguasai sepenuhnya lakaran ERD, penormalan sehingga 3NF, arahan DDL/DML SQL, klausa GROUP BY/ORDER BY/HAVING serta fungsi agregat.",
    game: "escape-room",
    boss: true,
    draw: 9,
    items: [
      {
        id: "f5-2.1-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan setiap arahan SQL berikut kepada Bahasa Takrifan Data (DDL), Bahasa Pengolahan Data (DML) atau Bahasa Kawalan Data (DCL).",
        buckets: [
          { id: "ddl", label: "DDL (Takrifan Struktur)" },
          { id: "dml", label: "DML (Pengolahan Rekod)" },
          { id: "dcl", label: "DCL (Kawalan Capaian)" },
        ],
        cards: [
          { id: "c1", text: "`CREATE TABLE`, `ALTER TABLE`, dan `DROP TABLE`", bucket: "ddl", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c2", text: "`INSERT INTO`, `UPDATE`, dan `DELETE FROM`", bucket: "dml", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c3", text: "`SELECT ... FROM ... WHERE ...`", bucket: "dml", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c4", text: "`GRANT` dan `REVOKE`", bucket: "dcl", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation:
          "DDL mentakrif struktur jadual (`CREATE, ALTER, DROP`), DML memanipulasi dan mencapai data (`SELECT, INSERT, UPDATE, DELETE`), manakala DCL mengawal hak capaian (`GRANT, REVOKE`).",
      },
      {
        id: "f5-2.1-b02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap konsep reka bentuk pangkalan data dalam Imbas Semula Bab 2 (hlm. 119) dengan takrifannya.",
        pairs: [
          { id: "p1", left: "Entiti lemah", right: "Entiti yang kewujudannya bersandar pada entiti kuat (segi empat tepat bergaris dua)" },
          { id: "p2", left: "Atribut nilai gandaan", right: "Atribut yang menyimpan lebih daripada satu nilai bagi satu entiti seperti Kemahiran" },
          { id: "p3", left: "Kebergantungan separa", right: "Atribut bukan kunci hanya bergantung pada sebahagian daripada kunci primer gabungan (dihapus pada 2NF)" },
          { id: "p4", left: "Kebergantungan transitif", right: "Kebergantungan fungsi antara dua atribut bukan kunci (dihapus pada 3NF)" },
        ],
        explanation:
          "Keempat-empat konsep ini merangkumi asas pemodelan ERD dan penormalan sehingga `3NF`.",
      },
      {
        id: "f5-2.1-b03",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Aktiviti 6 Soalan 7 (hlm. 111, jadual `PRODUK`): tiga rekod `'MEJA KOMPUTER'` masing-masing berharga `375` (`P02`), `500` (`P04`), dan `120` (`P10`). Apakah nilai yang dipulangkan oleh `SELECT AVG(Harga) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';`? Beri jawapan hingga 2 tempat perpuluhan.",
        accept: ["331.67", "331.667", "331.6667"],
        placeholder: "Purata harga (2 t.p.)...",
        traps: [
          { answer: "995", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "500", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation:
          "`(375 + 500 + 120) / 3 = 995 / 3 = 331.67`.",
      },
      {
        id: "f5-2.1-b04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan pernyataan SQL untuk menghapuskan hanya medan `Pekerjaan` daripada struktur jadual `TETAMU` (Aktiviti 3 Soalan 3, hlm. 88) tanpa memadam jadual tersebut.",
        code: "ALTER TABLE TETAMU\n____ Pekerjaan;",
        accept: ["DROP", "DROP COLUMN"],
        placeholder: "Kata kunci hapus medan...",
        traps: [
          { answer: "DELETE", misconception: "mc-f5-2-delete-vs-drop" },
          { answer: "REMOVE", misconception: "mc-f5-2-alter-modify-change" },
        ],
        explanation:
          "Format halaman 85 bagi menghapuskan satu medan daripada struktur jadual ialah `ALTER TABLE nama_jadual DROP nama_medan;`.",
      },
      {
        id: "f5-2.1-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Seorang murid ingin mengemas kini alamat pelanggan bernombor `'1100'` sahaja, tetapi pernyataannya secara tidak sengaja menukar alamat **kesemua pelanggan** di dalam jadual! Klik baris yang mengandungi kesilapan/kehilangan klausa.",
        lines: [
          "-- Tujuan: Kemas kini alamat pelanggan NoPelanggan = '1100' sahaja",
          "UPDATE PELANGGAN",
          "SET AlamatPelanggan = 'Bintulu, Sarawak';",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f5-2-sql-sublanguages",
        },
        explanation:
          "Pernyataan pada baris 3 terus ditamatkan dengan `;` tanpa klausa `WHERE NoPelanggan = '1100'`, menyebabkan semua rekod dalam jadual `PELANGGAN` ditukar alamatnya.",
      },
      {
        id: "f5-2.1-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris dalam pertanyaan SQL di bawah yang mencetuskan ralat sintaks kerana menggunakan klausa penapis yang salah terhadap fungsi agregat.",
        lines: [
          "SELECT RumahSukan, COUNT(*) AS BilPeserta",
          "FROM PESERTA",
          "GROUP BY RumahSukan",
          "WHERE COUNT(*) >= 5",
          "ORDER BY BilPeserta DESC;",
        ],
        answer: 3,
        lineTraps: {
          "0": "mc-f5-2-aggregate-functions",
          "2": "mc-f5-2-group-order-having",
          "4": "mc-f5-2-group-order-having",
        },
        explanation:
          "Pada baris 4, penapisan ke atas kumpulan fungsi agregat selepas `GROUP BY` wajib menggunakan klausa `HAVING COUNT(*) >= 5` dan bukannya `WHERE`.",
      },
      {
        id: "f5-2.1-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pernyataan SQL lengkap yang memaparkan jumlah jualan bagi setiap `KodKawasan` yang melebihi `RM500`, disusun secara menurun mengikut jumlah jualan.",
        steps: [
          { id: "s1", text: "SELECT KodKawasan, SUM(Jumlah) AS JumlahJualan" },
          { id: "s2", text: "FROM PELANGGAN" },
          { id: "s3", text: "GROUP BY KodKawasan" },
          { id: "s4", text: "HAVING SUM(Jumlah) > 500" },
          { id: "s5", text: "ORDER BY JumlahJualan DESC;" },
        ],
        misconception: "mc-f5-2-group-order-having",
        explanation:
          "Urutan penuh klausa `SELECT` ialah `SELECT` → `FROM` → (`WHERE`) → `GROUP BY` → `HAVING` → `ORDER BY`.",
      },
      {
        id: "f5-2.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih **semua** ciri yang wajib dipenuhi oleh sesebuah jadual hubungan supaya menepati syarat Model Hubungan Data / `1NF` (hlm. 69–70).",
        options: [
          { id: "a", text: "Setiap sel data dalam hubungan mempunyai satu nilai atomik sahaja (tiada kumpulan berulang)." },
          { id: "b", text: "Setiap atribut (medan) dalam jadual yang sama mempunyai nama yang berbeza." },
          { id: "c", text: "Susunan baris rekod dari atas ke bawah wajib diisih mengikut abjad sebelum jadual sah.", misconception: "mc-f5-2-normalisation-stages" },
          { id: "d", text: "Setiap rekod adalah unik dan dikenal pasti oleh kunci primer." },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Halaman 69 menyenaraikan ciri hubungan: nilai tunggal (atomik), nama atribut berbeza, rekod berbeza, manakala susunan atribut dan susunan rekod **tidak** mempunyai kepentingan.",
      },
      {
        id: "f5-2.1-b09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk Latihan Pengukuhan 2.1 Soalan 3 (hlm. 117): diberi skema `PELAJAR(NoPelajar <KP>, NamaPelajar, Alamat, NoTelefon)` dan `BILIK(NoBilik <KP>, Lokasi, NoPelajar <KA>)`. Apakah peranan `NoPelajar` dalam kedua-dua jadual tersebut?",
        options: [
          { id: "a", text: "Kunci primer dalam jadual `PELAJAR` dan kunci asing dalam jadual `BILIK`." },
          { id: "b", text: "Kunci asing dalam jadual `PELAJAR` dan kunci primer dalam jadual `BILIK`.", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "Atribut terbitan dalam kedua-dua jadual.", misconception: "mc-f5-2-attribute-types" },
          { id: "d", text: "Kunci primer bagi kedua-dua jadual tanpa kunci asing.", misconception: "mc-f5-2-erd-to-schema-fk" },
        ],
        answer: "a",
        explanation:
          "`NoPelajar` mengenal pasti setiap pelajar secara unik dalam `PELAJAR` (kunci primer) dan muncul dalam `BILIK` (bergaris putus-putus) sebagai kunci asing yang menghubungkan kedua-dua jadual.",
      },
      {
        id: "f5-2.1-b10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam perisian sumber terbuka **XAMPP** (hlm. 78), apakah yang diwakili oleh lima huruf `X-A-M-P-P`?",
        options: [
          { id: "a", text: "Rentas OS (`X`), `Apache`, `MySQL`, `PHP` dan `Perl`" },
          { id: "b", text: "`XML`, `Apache`, `MySQL`, `Python` dan `Pascal`" },
          { id: "c", text: "`XHTML`, `Android`, `MongoDB`, `PHP` dan `Python`" },
          { id: "d", text: "Rentas OS (`X`), `Access`, `MariaDB`, `PHP` dan `Python`" },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda (hlm. 78) menerangkan `XAMPP` ialah singkatan bagi `X` (empat OS: Windows, Linux, Mac OS, Solaris), `Apache`, `MySQL`, `PHP` dan `Perl`.",
      },
      {
        id: "f5-2.1-b11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Manakah pernyataan SQL yang betul untuk menambah medan baharu `NoTelefon` bertipe `VARCHAR(12)` ke dalam jadual `PELANGGAN` yang sedia ada (Latihan Pengukuhan 2.1 Soalan 5(c), hlm. 118)?",
        options: [
          { id: "a", text: "`ALTER TABLE PELANGGAN ADD NoTelefon VARCHAR(12);`" },
          { id: "b", text: "`INSERT INTO PELANGGAN ADD NoTelefon VARCHAR(12);`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c", text: "`UPDATE PELANGGAN MODIFY NoTelefon VARCHAR(12);`", misconception: "mc-f5-2-alter-modify-change" },
          { id: "d", text: "`CREATE FIELD NoTelefon VARCHAR(12) IN PELANGGAN;`", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        answer: "a",
        explanation:
          "Menambah medan baharu kepada struktur jadual sedia ada menggunakan pernyataan DDL `ALTER TABLE PELANGGAN ADD NoTelefon VARCHAR(12);`.",
      },
    ],
  },
];

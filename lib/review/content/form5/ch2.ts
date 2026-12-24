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
      {
        id: "f5-2.1.1-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah sekolah menyimpan data murid, buku dan pinjaman yang saling berkaitan. Data itu dikongsi oleh guru, pustakawan dan murid. Apakah istilah bagi himpunan data ini?",
        options: [
          { id: "a", text: "Rajah hubungan entiti" },
          { id: "b", text: "Kunci primer" },
          { id: "c", text: "Pangkalan data" },
          { id: "d", text: "Atribut komposit" },
        ],
        answer: "c",
        explanation: "Himpunan data berkaitan yang dikongsi oleh pelbagai kategori pengguna ialah pangkalan data. ERD pula ialah rajah untuk memodelkan data itu.",
      },
      {
        id: "f5-2.1.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah Rajah Hubungan Entiti (ERD) dilakar sebelum pangkalan data sebuah klinik dibina?",
        options: [
          { id: "a", text: "Untuk memodelkan data yang diperlukan oleh klinik itu" },
          { id: "b", text: "Untuk memasukkan rekod pesakit yang pertama ke dalam jadual" },
          { id: "c", text: "Untuk mengira ruang storan yang masih tinggal dalam pelayan" },
          { id: "d", text: "Untuk menyusun nama pesakit mengikut abjad" },
        ],
        answer: "a",
        explanation: "ERD ialah model asas pangkalan data. Rajah ini memodelkan data yang diperlukan oleh organisasi sebelum jadual dibina dan rekod dimasukkan.",
      },
      {
        id: "f5-2.1.1-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Kumpulan manakah menyenaraikan ketiga-tiga komponen asas ERD?",
        options: [
          { id: "a", text: "Entiti, jadual dan rekod" },
          { id: "b", text: "Atribut, kunci asing dan skema" },
          { id: "c", text: "Hubungan, rekod dan jenis data" },
          { id: "d", text: "Entiti, atribut dan hubungan" },
        ],
        answer: "d",
        explanation: "ERD dibina daripada tiga komponen asas: entiti, atribut dan hubungan. Jadual, rekod dan jenis data hanya muncul apabila pangkalan data dibina.",
      },
      {
        id: "f5-2.1.1-q14",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap istilah ERD dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Entiti", right: "Objek atau konsep yang unik seperti orang, tempat, benda atau peristiwa" },
          { id: "p2", left: "Atribut", right: "Ciri yang menghuraikan sesuatu objek dan juga dipanggil medan" },
          { id: "p3", left: "Hubungan", right: "Penyatuan yang menunjukkan cara dua objek berkongsi maklumat" },
          { id: "p4", left: "Kunci primer", right: "Nilai unik yang membezakan satu rekod daripada rekod yang lain" },
        ],
        explanation: "Contohnya, MURID ialah entiti, Nama ialah atribut MURID, dan mendaftar ialah hubungan antara MURID dengan KELAB.",
      },
      {
        id: "f5-2.1.1-q15",
        kind: "match",
        skill: "apply",
        prompt: "Dalam ERD perpustakaan, seorang murid meminjam buku. Padankan setiap unsur dengan cara melukisnya.",
        pairs: [
          { id: "p1", left: "Entiti `BUKU`", right: "Segi empat tepat" },
          { id: "p2", left: "Atribut `Tajuk`", right: "Bujur" },
          { id: "p3", left: "Hubungan `meminjam`", right: "Permata" },
          { id: "p4", left: "Kunci primer `NoBuku`", right: "Bujur dengan nama yang digariskan", misconception: "mc-f5-2-attribute-types" },
        ],
        explanation: "Entiti dilukis sebagai segi empat tepat, atribut sebagai bujur dan hubungan sebagai permata. Kunci primer ialah atribut juga, tetapi namanya digariskan.",
      },
      {
        id: "f5-2.1.1-q16",
        kind: "mcq",
        skill: "recall",
        prompt: "ERD mempunyai enam jenis atribut. Antara yang berikut, yang manakah BUKAN salah satu daripada enam jenis itu?",
        options: [
          { id: "a", text: "Atribut mudah" },
          { id: "b", text: "Atribut asing" },
          { id: "c", text: "Atribut terbitan" },
          { id: "d", text: "Atribut komposit" },
        ],
        answer: "b",
        explanation: "Enam jenis atribut ialah atribut mudah, bernilai tunggal, nilai gandaan, terbitan, kunci dan komposit. Istilah \"asing\" digunakan untuk kunci asing, bukan jenis atribut.",
      },
      {
        id: "f5-2.1.1-q17",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap jenis atribut dengan penerangan yang betul.",
        pairs: [
          { id: "p1", left: "Atribut mudah", right: "Tidak boleh dibahagikan lagi kepada beberapa bahagian", misconception: "mc-f5-2-attribute-types" },
          { id: "p2", left: "Atribut bernilai tunggal", right: "Menyimpan satu nilai sahaja, contohnya nombor kad pengenalan", misconception: "mc-f5-2-attribute-types" },
          { id: "p3", left: "Atribut nilai gandaan", right: "Menyimpan beberapa nilai serentak, contohnya kemahiran seorang guru", misconception: "mc-f5-2-attribute-types" },
          { id: "p4", left: "Atribut komposit", right: "Boleh dipecahkan, contohnya alamat kepada jalan, bandar dan poskod", misconception: "mc-f5-2-attribute-types" },
        ],
        explanation: "Mudah dan komposit membezakan sama ada atribut boleh dipecahkan. Bernilai tunggal dan nilai gandaan pula membezakan bilangan nilai yang disimpan.",
      },
      {
        id: "f5-2.1.1-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Bagi entiti `MURID`, seorang pelajar melukis dua kunci primer yang berasingan, iaitu `NoMurid` dan `NoKadPengenalan`. Mengapakah lakaran ini perlu dibetulkan?",
        options: [
          { id: "a", text: "Entiti tidak boleh mempunyai atribut yang unik" },
          { id: "b", text: "Setiap entiti hanya mempunyai satu kunci primer" },
          { id: "c", text: "Kunci primer mesti dilukis dengan bujur bergaris dua", misconception: "mc-f5-2-attribute-types" },
          { id: "d", text: "Kunci primer hanya diperlukan oleh entiti lemah", misconception: "mc-f5-2-strong-vs-weak-entity" },
        ],
        answer: "b",
        explanation: "Kedua-dua atribut itu unik, tetapi setiap entiti hanya mempunyai satu kunci primer. Pelajar itu perlu memilih salah satu.",
      },
      {
        id: "f5-2.1.1-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang guru bertanya: \"Berapa banyak data `KELAB` yang berkait dengan data `MURID`?\" Istilah ERD manakah menerangkan kuantiti ini?",
        options: [
          { id: "a", text: "Penormalan" },
          { id: "b", text: "Kebergantungan transitif" },
          { id: "c", text: "Integriti" },
          { id: "d", text: "Kekardinalan" },
        ],
        answer: "d",
        explanation: "Kekardinalan menunjukkan hubungan dari segi kuantiti data antara satu entiti dengan entiti yang lain, iaitu minimum dan maksimumnya.",
      },
      {
        id: "f5-2.1.1-q20",
        kind: "match",
        skill: "recall",
        prompt: "Pada hujung garis ERD yang menyentuh entiti, terdapat dua simbol kecil. Padankan jenis kekardinalan dengan pasangan simbolnya.",
        pairs: [
          { id: "p1", left: "Mandatori Satu", right: "Palang dan palang", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "p2", left: "Mandatori Banyak", right: "Palang dan garisan bercabang tiga", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "p3", left: "Opsyenal Satu", right: "Bulatan dan palang", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "p4", left: "Opsyenal Banyak", right: "Bulatan dan garisan bercabang tiga", misconception: "mc-f5-2-cardinality-min-max" },
        ],
        explanation: "Simbol dalam menunjukkan minimum: palang bermaksud satu dan bulatan bermaksud kosong. Simbol di sebelah entiti menunjukkan maksimum: palang bermaksud satu dan garisan bercabang bermaksud banyak.",
      },
      {
        id: "f5-2.1.1-q21",
        kind: "mcq",
        skill: "apply",
        prompt: "Seorang `PELANGGAN` baharu mungkin belum membuat sebarang `TEMPAHAN`, tetapi pelanggan lama boleh membuat banyak tempahan. Apakah kekardinalan pada pihak `TEMPAHAN`?",
        options: [
          { id: "a", text: "Opsyenal Banyak" },
          { id: "b", text: "Opsyenal Satu", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "c", text: "Mandatori Banyak", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "d", text: "Mandatori Satu", misconception: "mc-f5-2-cardinality-min-max" },
        ],
        answer: "a",
        explanation: "Minimum ialah kosong kerana pelanggan boleh tiada tempahan, jadi ia opsyenal. Maksimum ialah banyak, jadi jawapannya Opsyenal Banyak.",
      },
      {
        id: "f5-2.1.1-q22",
        kind: "mcq",
        skill: "apply",
        prompt: "Koperasi sekolah masih merekod jualan dalam buku dan mahu membangunkan sistem pangkalan data. Perkara manakah perlu dilakukan terlebih dahulu?",
        options: [
          { id: "a", text: "Memasukkan semua rekod jualan lama" },
          { id: "b", text: "Memilih warna untuk paparan laporan jualan" },
          { id: "c", text: "Mengenal pasti masalah sistem sedia ada" },
          { id: "d", text: "Membuat sandaran bagi pangkalan data baharu" },
        ],
        answer: "c",
        explanation: "Masalah, proses dan aliran data dalam sistem sedia ada perlu difahami dahulu. Barulah penyelesaiannya digambarkan dengan ERD.",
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
          "Susun langkah-langkah memetakan Rajah Hubungan Entiti (ERD) kepada skema hubungan (buku teks hlm. 69 dan 70).",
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
          "Susun langkah membentuk Bentuk Penormalan Kedua (`2NF`) berdasarkan halaman 75 buku teks.",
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
      {
        id: "f5-2.1.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Bagaimanakah model hubungan data mempersembahkan data dan hubungannya?",
        options: [
          { id: "a", text: "Dalam bentuk carta alir" },
          { id: "b", text: "Dalam bentuk bujur dan permata" },
          { id: "c", text: "Dalam bentuk senarai berpusat" },
          { id: "d", text: "Dalam bentuk jadual" },
        ],
        answer: "d",
        explanation: "Model hubungan data menyimpan data dalam bentuk jadual hubungan. Bujur dan permata pula ialah simbol dalam ERD.",
      },
      {
        id: "f5-2.1.2-q12",
        kind: "order",
        skill: "apply",
        prompt: "Susun kerja membangunkan pangkalan data sebuah klinik mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Kenal pasti masalah sistem rekod sedia ada" },
          { id: "s2", text: "Lakar Rajah Hubungan Entiti (ERD)" },
          { id: "s3", text: "Bina model hubungan data berdasarkan ERD" },
          { id: "s4", text: "Normalkan skema hubungan untuk mengurangkan anomali" },
          { id: "s5", text: "Cipta jadual pangkalan data dengan SQL" },
        ],
        explanation: "Model hubungan data ialah langkah seterusnya selepas ERD dilakar. Skemanya dinormalkan dahulu sebelum jadual sebenar dicipta.",
      },
      {
        id: "f5-2.1.2-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam model hubungan data, apakah yang dimaksudkan dengan \"hubungan\"?",
        options: [
          { id: "a", text: "Kata kerja yang ditulis di dalam bentuk permata" },
          { id: "b", text: "Jadual yang terdiri daripada rekod dan medan" },
          { id: "c", text: "Garis yang menyambungkan dua komputer dalam rangkaian" },
          { id: "d", text: "Nilai unik yang mengenal pasti satu rekod" },
        ],
        answer: "b",
        explanation: "Dalam ERD, hubungan ialah penyatuan antara entiti. Dalam model hubungan data pula, hubungan ialah jadual yang terdiri daripada rekod dan medan.",
      },
      {
        id: "f5-2.1.2-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teliti skema pangkalan data hotel di bawah. Ciri model hubungan data manakah yang tidak dipatuhi?",
        code: "BILIK (NoBilik, Jenis, Harga)\nTETAMU (NoTetamu, Nama, Alamat)\nBILIK (NoDewan, Kapasiti)",
        options: [
          { id: "a", text: "Nama setiap hubungan mesti berbeza" },
          { id: "b", text: "Nama setiap atribut dalam hubungan mesti berbeza" },
          { id: "c", text: "Setiap data mesti mempunyai satu nilai sahaja" },
          { id: "d", text: "Setiap hubungan mesti mempunyai kunci asing" },
        ],
        answer: "a",
        explanation: "Dua hubungan diberi nama yang sama, iaitu BILIK. Setiap hubungan (jadual) mesti mempunyai nama yang berbeza daripada nama hubungan yang lain.",
      },
      {
        id: "f5-2.1.2-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dihuraikan oleh skema?",
        options: [
          { id: "a", text: "Reka bentuk skrin yang dilihat oleh pengguna laman web" },
          { id: "b", text: "Senarai pengguna yang dibenarkan mencapai pangkalan data" },
          { id: "c", text: "Struktur logik keseluruhan sesuatu pangkalan data" },
          { id: "d", text: "Masa yang diambil untuk mencapai satu rekod" },
        ],
        answer: "c",
        explanation: "Skema menunjukkan struktur pangkalan data secara logik, iaitu nama hubungan, atribut dan kuncinya. Skema bukan rekod sebenar atau reka bentuk skrin.",
      },
      {
        id: "f5-2.1.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah hasil yang dikehendaki apabila proses penormalan dilakukan?",
        options: [
          { id: "a", text: "Model data logikal dengan anomali paling minimum" },
          { id: "b", text: "Satu jadual besar yang menggabungkan semua entiti", misconception: "mc-f5-2-normalisation-stages" },
          { id: "c", text: "Data berulang yang lebih banyak sebagai salinan", misconception: "mc-f5-2-normalisation-stages" },
          { id: "d", text: "Fail sandaran yang boleh dipulihkan kemudian" },
        ],
        answer: "a",
        explanation: "Penormalan meletakkan atribut ke dalam jadual yang betul supaya anomali menjadi paling minimum. Hasilnya beberapa jadual yang kemas, bukan satu jadual besar.",
      },
      {
        id: "f5-2.1.2-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Alamat pembekal Setia Sukan ditulis dalam tiga rekod. Pembekal itu berpindah, tetapi kerani menukar alamat dalam satu rekod sahaja. Apakah akibatnya?",
        options: [
          { id: "a", text: "Dua rekod yang lain dipadamkan secara automatik" },
          { id: "b", text: "Integriti berkurang dan data menjadi tidak tepat" },
          { id: "c", text: "Kunci primer jadual itu bertukar menjadi kunci asing" },
          { id: "d", text: "Jadual itu mencapai bentuk normal ketiga", misconception: "mc-f5-2-normalisation-stages" },
        ],
        answer: "b",
        explanation: "Data yang sama kini mempunyai alamat yang berlainan. Kegagalan mengubah semua rekod berulang mengurangkan integriti dan memberikan data yang tidak tepat.",
      },
      {
        id: "f5-2.1.2-q18",
        kind: "order",
        skill: "apply",
        prompt: "Jadual di bawah belum dinormalkan. Seorang murid boleh meminjam banyak buku dan setiap kelas ada seorang guru kelas. Susun langkah penormalannya sehingga bentuk normal ketiga.",
        code: "PINJAMAN (NoMurid, Nama, Kelas, GuruKelas, NoBuku, Tajuk, TarikhPinjam)",
        steps: [
          { id: "s1", text: "Hapuskan kumpulan berulang dan tetapkan NoMurid serta NoBuku sebagai kunci" },
          { id: "s2", text: "Kenal pasti Tajuk yang bergantung pada NoBuku sahaja" },
          { id: "s3", text: "Asingkan data buku dan data murid ke dalam jadual masing-masing" },
          { id: "s4", text: "Kenal pasti GuruKelas yang bergantung pada Kelas" },
          { id: "s5", text: "Asingkan Kelas dan GuruKelas ke dalam jadual baharu" },
        ],
        misconception: "mc-f5-2-normalisation-stages",
        explanation: "1NF menghapuskan kumpulan berulang. 2NF menghapuskan kebergantungan separa (Tajuk pada NoBuku), dan 3NF menghapuskan kebergantungan transitif (GuruKelas pada Kelas).",
      },
      {
        id: "f5-2.1.2-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu `KELAS` mempunyai banyak `MURID`, dan setiap murid berada dalam satu kelas sahaja. Skema manakah yang betul?",
        options: [
          { id: "a", text: "`KELAS (NoKelas, Nama, NoMurid)`\n`MURID (NoMurid, Nama)`", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "b", text: "`KELAS (NoKelas, Nama)`\n`MURID (NoMurid, Nama)`", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "`KELAS (Nama, NoMurid)`\n`MURID (NoMurid, NoKelas, Nama)`", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "d", text: "`KELAS (NoKelas, Nama)`\n`MURID (NoMurid, Nama, NoKelas)`" },
        ],
        answer: "d",
        explanation: "Dalam hubungan satu-ke-banyak, kunci primer pada bahagian satu (NoKelas) menjadi kunci asing pada bahagian banyak (MURID).",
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
          "Berdasarkan Contoh 6 (hlm. 88), lengkapkan pernyataan SQL DDL bagi menghapuskan keseluruhan struktur jadual `barang` daripada pangkalan data.",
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
      {
        id: "f5-2.1.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Cikgu Lim mahu melihat dan menukar rekod murid yang tersimpan dalam pangkalan data. Mengapakah SQL sesuai digunakan?",
        options: [
          { id: "a", text: "SQL dapat melukis rajah hubungan entiti" },
          { id: "b", text: "SQL dapat menukar gambar menjadi teks" },
          { id: "c", text: "SQL dapat mencapai dan mengemas kini data" },
          { id: "d", text: "SQL dapat mereka bentuk susun atur laman web" },
        ],
        answer: "c",
        explanation: "SQL atau Structured Query Language digunakan untuk mencapai dan mengemas kini data dari pangkalan data.",
      },
      {
        id: "f5-2.1.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah syarikat menukar komputernya daripada mesin IBM kepada mesin Microsoft. Mengapakah pernyataan SQL yang sama masih boleh digunakan?",
        options: [
          { id: "a", text: "SQL ditulis semula secara automatik setiap kali mesin ditukar" },
          { id: "b", text: "SQL hanya dijalankan oleh pelayar web, bukan oleh pangkalan data" },
          { id: "c", text: "SQL ialah bahasa piawai yang tidak bergantung pada jenis mesin" },
          { id: "d", text: "SQL ialah bahasa yang dicipta khas untuk mesin Microsoft sahaja" },
        ],
        answer: "c",
        explanation: "Berdasarkan ANSI, SQL ialah bahasa pengaturcaraan piawai untuk berhubung dengan pangkalan data. Piawaian ini tidak bergantung pada jenis mesin.",
      },
      {
        id: "f5-2.1.3-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah jenis data setiap medan perlu dipilih dengan betul?",
        options: [
          { id: "a", text: "Pilihan itu menentukan bilangan jadual yang boleh dicipta" },
          { id: "b", text: "Pilihan itu menentukan siapa yang boleh log masuk" },
          { id: "c", text: "Pilihan itu menentukan warna medan pada skrin" },
          { id: "d", text: "Pilihan itu mempengaruhi ruang storan dan prestasi" },
        ],
        answer: "d",
        explanation: "Jenis data menentukan data yang boleh disimpan dalam medan dan ruang storan yang diperlukan. Pilihan yang betul juga membantu prestasi pangkalan data.",
      },
      {
        id: "f5-2.1.3-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Medan `Ulasan` menyimpan string yang panjangnya mencecah 3000 aksara. Jenis data manakah yang sesuai?",
        options: [
          { id: "a", text: "`TINYTEXT`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "b", text: "`TEXT`" },
          { id: "c", text: "`INT`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "d", text: "`DATE`", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "b",
        explanation: "TINYTEXT hanya menyimpan string sehingga 255 aksara, manakala TEXT menyimpan string sehingga 65,535. INT ialah nombor dan DATE ialah tarikh. Nota: buku teks (hlm. 78) menyebut had ini sebagai patah perkataan, tetapi MySQL mengira aksara.",
      },
      {
        id: "f5-2.1.3-q16",
        kind: "input",
        skill: "apply",
        prompt: "Medan `Kuantiti` menyimpan nombor tanpa titik perpuluhan, contohnya 120. Lengkapkan jenis datanya.",
        code: "CREATE TABLE stok (\n    NoBarang VARCHAR(6) PRIMARY KEY,\n    Kuantiti ____ (3)\n);",
        accept: ["INT", "INTEGER"],
        placeholder: "Jenis data",
        traps: [
          { answer: "FLOAT", misconception: "mc-f5-2-mysql-datatypes" },
          { answer: "VARCHAR", misconception: "mc-f5-2-mysql-datatypes" },
          { answer: "CHAR", misconception: "mc-f5-2-mysql-datatypes" },
          { answer: "DOUBLE", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        explanation: "INT menyimpan nombor bulat, daripada -2,147,483,648 hingga 2,147,483,647. Nombor yang mempunyai titik perpuluhan pula menggunakan FLOAT atau DOUBLE.",
      },
      {
        id: "f5-2.1.3-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Medan `Suhu` menyimpan nombor kecil seperti 27.5. Medan `Hasil` menyimpan nombor besar seperti 98765432.75. Jenis data manakah yang paling sesuai?",
        options: [
          { id: "a", text: "`Suhu`: `FLOAT`, `Hasil`: `DOUBLE`" },
          { id: "b", text: "`Suhu`: `DOUBLE`, `Hasil`: `FLOAT`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "c", text: "`Suhu`: `INT`, `Hasil`: `DOUBLE`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "d", text: "`Suhu`: `FLOAT`, `Hasil`: `INT`", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "a",
        explanation: "Kedua-duanya mempunyai titik perpuluhan, jadi INT tidak sesuai. FLOAT untuk nombor kecil dan DOUBLE untuk nombor besar yang mempunyai titik perpuluhan.",
      },
      {
        id: "f5-2.1.3-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah kedai menyimpan tarikh dan waktu setiap jualan dalam satu medan, `MasaJualan`. Waktu kedai dibuka disimpan dalam medan lain, `MasaBuka`. Jenis data manakah yang betul?",
        options: [
          { id: "a", text: "`MasaJualan`: `TIME`, `MasaBuka`: `DATETIME`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "b", text: "`MasaJualan`: `DATE`, `MasaBuka`: `TIME`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "c", text: "`MasaJualan`: `DATETIME`, `MasaBuka`: `DATE`", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "d", text: "`MasaJualan`: `DATETIME`, `MasaBuka`: `TIME`" },
        ],
        answer: "d",
        explanation: "DATETIME menyimpan tarikh dan waktu sekali gus. TIME menyimpan waktu sahaja dengan format HH:MM:SS, manakala DATE menyimpan tarikh sahaja.",
      },
      {
        id: "f5-2.1.3-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara yang berikut, yang manakah BUKAN perkara yang perlu dipertimbangkan sebelum mencipta jadual?",
        options: [
          { id: "a", text: "Pengguna yang akan memadam rekod" },
          { id: "b", text: "Jenis data dan saiz maksimum medan" },
          { id: "c", text: "Medan yang akan menerima nilai null" },
          { id: "d", text: "Medan yang akan menjadi kunci utama" },
        ],
        answer: "a",
        explanation: "Sebelum mencipta jadual, kenal pasti jenis data dan saiz medan, medan yang menerima null dan medan kunci utama. Ketiga-tiganya ditulis dalam CREATE TABLE.",
      },
      {
        id: "f5-2.1.3-q20",
        kind: "input",
        skill: "apply",
        prompt: "Medan `NoTelefon` mesti ada nilai dan tidak boleh ditinggalkan kosong. Medan ini bukan kunci utama. Lengkapkan dua perkataan yang tertinggal.",
        code: "CREATE TABLE tetamu (\n    NoTetamu VARCHAR(6) PRIMARY KEY,\n    NoTelefon VARCHAR(12) ____ ____\n);",
        accept: ["NOT NULL"],
        placeholder: "Dua perkataan",
        explanation: "NOT NULL bermaksud medan itu perlu ada nilai dan tidak boleh ditinggalkan kosong. PRIMARY KEY pula hanya untuk kunci utama.",
      },
      {
        id: "f5-2.1.3-q21",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `buku` mempunyai medan `NoBuku`, `Tajuk` dan `Harga`. Apakah susunan medan selepas pernyataan di bawah dilaksanakan?",
        code: "ALTER TABLE buku\nADD Penerbit VARCHAR(20);",
        options: [
          { id: "a", text: "`Penerbit, NoBuku, Tajuk, Harga`" },
          { id: "b", text: "`NoBuku, Penerbit, Tajuk, Harga`", misconception: "mc-f5-2-alter-modify-change" },
          { id: "c", text: "`NoBuku, Tajuk, Harga, Penerbit`" },
          { id: "d", text: "`Harga, NoBuku, Penerbit, Tajuk`" },
        ],
        answer: "c",
        explanation: "Medan baharu ditambah selepas medan yang terakhir. Untuk meletakkannya di antara dua medan, pernyataan AFTER perlu digunakan.",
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
          "Merujuk Aktiviti 4 Soalan 2 (hlm. 96), pihak hotel ingin menaikkan kadar `Harga` setiap bilik dalam jadual `BILIK` sebanyak `10%` (iaitu darab `1.10`). Lengkapkan ungkapan pengiraan di sebelah kanan `=`.",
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
          "Apakah kesan melaksanakan pernyataan `DELETE FROM BARANG;` **tanpa** sebarang klausa `WHERE` (Contoh 8(b), hlm. 93)?",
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
          "Peringatan pada halaman 93 menegaskan `DELETE FROM BARANG;` memadamkan semua baris data tetapi mengekalkan struktur jadual, manakala `DROP TABLE` menghapuskan struktur jadual.",
      },
      {
        id: "f5-2.1.4-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Semasa menyisipkan data ke dalam jadual MySQL menggunakan `INSERT INTO`, jenis data manakah yang nilainya **wajib** diapit dengan tanda petik tunggal `' '` (hlm. 90)?",
        options: [
          { id: "a", text: "`CHAR`, `VARCHAR`, dan `DATE`" },
          { id: "b", text: "`INT` dan `DOUBLE` sahaja", misconception: "mc-f5-2-mysql-datatypes" },
          { id: "c", text: "Nama jadual dan kata kunci `VALUES`", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "d", text: "Tiada sebarang data yang memerlukan tanda petik tunggal dalam SQL", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "a",
        explanation:
          "Buku teks (hlm. 90) menyatakan setiap data bertipe rentetan dan tarikh seperti `CHAR`, `VARCHAR`, dan `DATE` perlu disisipkan menggunakan tanda petik tunggal `'...'`.",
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
          "Merujuk Aktiviti 4 Soalan 3 (hlm. 96), susun pernyataan SQL untuk memadamkan rekod tempahan pelanggan yang mendaftar masuk pada `'2016-11-01'` daripada jadual `TEMPAHAN`.",
        steps: [
          { id: "s1", text: "DELETE" },
          { id: "s2", text: "FROM TEMPAHAN" },
          { id: "s3", text: "WHERE TarikhMasuk = '2016-11-01';" },
        ],
        misconception: "mc-f5-2-delete-vs-drop",
        explanation:
          "Urutan sintaks pemadaman rekod SQL bermula dengan kata kunci `DELETE`, diikuti klausa jadual `FROM TEMPAHAN`, dan klausa syarat `WHERE TarikhMasuk = '2016-11-01';`.",
      },
      {
        id: "f5-2.1.4-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Medan jadual `BUKU` disusun sebagai `NoBuku`, `Tajuk`, `Harga`. Pernyataan manakah memasukkan satu rekod ke semua medan dengan betul?",
        options: [
          { id: "a", text: "`INSERT INTO BUKU VALUES ('Kimia', 'B01', 25);`" },
          { id: "b", text: "`INSERT INTO BUKU VALUES ('B01', 'Kimia', 25);`" },
          { id: "c", text: "`INSERT INTO BUKU VALUES (25, 'B01', 'Kimia');`" },
          { id: "d", text: "`INSERT INTO BUKU VALUES ('B01', 25, 'Kimia');`" },
        ],
        answer: "b",
        explanation: "Apabila data dimasukkan ke semua medan, nilainya mesti mengikut turutan medan dalam jadual: NoBuku, Tajuk, kemudian Harga.",
      },
      {
        id: "f5-2.1.4-q13",
        kind: "input",
        skill: "trace",
        prompt: "Jadual `BARANG` mempunyai rekod seperti di bawah. Berapakah nilai `Kuantiti` bagi barang `A03` selepas pernyataan UPDATE dilaksanakan?",
        code: "NoBarang   Kuantiti\nA01        12\nA02        30\nA03        20\nA04        45\n\nUPDATE BARANG\nSET Kuantiti = Kuantiti + 5\nWHERE Kuantiti < 25;",
        accept: ["25"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "Kuantiti A03 ialah 20, iaitu kurang daripada 25, jadi rekod itu dikemaskinikan: 20 + 5 = 25. A02 dan A04 tidak memenuhi syarat WHERE.",
      },
      {
        id: "f5-2.1.4-q14",
        kind: "input",
        skill: "trace",
        prompt: "Jadual `TEMPAHAN` mempunyai enam rekod seperti di bawah. Berapakah bilangan rekod yang tinggal selepas pernyataan DELETE dilaksanakan?",
        code: "NoTempahan   NoBilik\nT1           B1\nT2           B2\nT3           B3\nT4           B1\nT5           B2\nT6           B4\n\nDELETE FROM TEMPAHAN\nWHERE NoBilik = 'B2';",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "0", misconception: "mc-f5-2-delete-vs-drop" },
        ],
        explanation: "Hanya rekod yang memenuhi syarat WHERE dipadamkan, iaitu T2 dan T5. Maka 6 - 2 = 4 rekod masih tinggal.",
      },
      {
        id: "f5-2.1.4-q15",
        kind: "input",
        skill: "apply",
        prompt: "Murid `M12` bertukar kelas. Lengkapkan pernyataan SQL untuk mengubah rekodnya yang sudah ada dalam jadual.",
        code: "____ MURID\nSET Kelas = '5 Arif'\nWHERE NoMurid = 'M12';",
        accept: ["UPDATE"],
        placeholder: "Satu kata kunci",
        traps: [
          { answer: "ALTER", misconception: "mc-f5-2-sql-sublanguages" },
        ],
        explanation: "UPDATE digunakan untuk mengemaskinikan rekod yang sedia ada. INSERT INTO pula menambah rekod baharu.",
      },
      {
        id: "f5-2.1.4-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Medan `Faks` dalam jadual `PELANGGAN` tidak diperlukan lagi. Pernyataan manakah menghapuskan medan itu berserta strukturnya?",
        options: [
          { id: "a", text: "`DELETE Faks FROM PELANGGAN;`", misconception: "mc-f5-2-delete-vs-drop" },
          { id: "b", text: "`UPDATE PELANGGAN SET Faks = '';`" },
          { id: "c", text: "`ALTER TABLE PELANGGAN DROP Faks;`" },
          { id: "d", text: "`DROP TABLE PELANGGAN;`", misconception: "mc-f5-2-delete-vs-drop" },
        ],
        answer: "c",
        explanation: "DROP menghapuskan struktur medan, manakala DELETE hanya menghapuskan data. DROP TABLE pula akan membuang seluruh jadual.",
      },
      {
        id: "f5-2.1.4-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Pernyataan di bawah tidak menyimpan tarikh lahir dengan betul. Pembetulan manakah yang perlu dibuat?",
        code: "INSERT INTO MURID (NoMurid, Nama, TarikhLahir)\nVALUES ('M21', 'Chong', 2008-03-15);",
        options: [
          { id: "a", text: "Letakkan `2008-03-15` di dalam tanda petik" },
          { id: "b", text: "Buang tanda petik pada `'M21'` dan `'Chong'`" },
          { id: "c", text: "Gantikan `VALUES` dengan `SET`" },
          { id: "d", text: "Tukar tarikh kepada format `15-03-2008`", misconception: "mc-f5-2-mysql-datatypes" },
        ],
        answer: "a",
        explanation: "Data jenis char, varchar dan date mesti diapit dengan tanda petik, jadi tarikh itu perlu ditulis '2008-03-15'.",
      },
      {
        id: "f5-2.1.4-q18",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris SQL untuk menambah seorang tetamu baharu pada tiga medan sahaja.",
        steps: [
          { id: "s1", text: "INSERT INTO TETAMU" },
          { id: "s2", text: "(NoTetamu, Nama, Pekerjaan)" },
          { id: "s3", text: "VALUES" },
          { id: "s4", text: "('T09', 'Siva', 'Jurutera');" },
        ],
        explanation: "Nama jadual ditulis dahulu, diikuti nama medan yang ingin diisi. Kata kunci VALUES mendahului senarai nilai yang mengikut turutan medan itu.",
      },
      {
        id: "f5-2.1.4-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `BUKU` mempunyai tiga rekod dengan `Harga` 10, 20 dan 30. Apakah nilai `Harga` ketiga-tiga rekod itu selepas `UPDATE BUKU SET Harga = 15;` dilaksanakan?",
        options: [
          { id: "a", text: "15, 20, 30" },
          { id: "b", text: "25, 35, 45" },
          { id: "c", text: "10, 20, 15" },
          { id: "d", text: "15, 15, 15" },
        ],
        answer: "d",
        explanation: "Tiada WHERE dalam pernyataan itu, jadi semua rekod dikemaskinikan. SET menggantikan nilai lama dengan 15, bukan menambah 15.",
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
          "Lengkapkan simbol singkatan dalam pernyataan `SELECT` (Contoh 10(a), hlm. 97–98) untuk memaparkan **semua medan** dalam jadual `PRODUK`.",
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
          "Halaman 100 menyatakan pada asasnya `ORDER BY` mengisih data mengikut susunan menaik secara lalai.",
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
          "Antara tiga klausa asas `SELECT`, `FROM`, dan `WHERE` dalam Jadual 2.1.13 (hlm. 96), klausa manakah yang bersifat **pilihan** (opsyenal)?",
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
      {
        id: "f5-2.1.5-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Pengurus kedai hanya mahu melihat senarai barang dan tidak mahu mengubah sebarang rekod. Pernyataan SQL manakah yang sesuai?",
        options: [
          { id: "a", text: "`UPDATE`" },
          { id: "b", text: "`SELECT`" },
          { id: "c", text: "`INSERT INTO`" },
          { id: "d", text: "`DELETE`" },
        ],
        answer: "b",
        explanation: "SELECT digunakan untuk mencapai data daripada jadual. UPDATE, INSERT dan DELETE pula mengubah rekod dalam jadual.",
      },
      {
        id: "f5-2.1.5-q13",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan kata kunci yang memberitahu MySQL jadual mana yang hendak dicapai.",
        code: "SELECT Tajuk, Pengarang\n____ BUKU;",
        accept: ["FROM"],
        placeholder: "Satu kata kunci",
        explanation: "SELECT menyenaraikan medan yang ingin dipaparkan, manakala FROM menyatakan nama jadual yang hendak dicapai datanya.",
      },
      {
        id: "f5-2.1.5-q14",
        kind: "input",
        skill: "trace",
        prompt: "Berdasarkan jadual `ALAT` di bawah, nama barang manakah dipaparkan pada baris pertama hasil pertanyaan ini?",
        code: "Nama       Harga\nPensel     1.20\nFail       3.50\nPemadam    0.80\nPembaris   1.50\n\nSELECT Nama FROM ALAT ORDER BY Harga;",
        accept: ["Pemadam"],
        placeholder: "Nama barang",
        traps: [
          { answer: "Fail", misconception: "mc-f5-2-group-order-having" },
        ],
        explanation: "ORDER BY mengisih secara menaik jika DESC tidak ditulis. Harga paling rendah ialah 0.80, jadi Pemadam muncul dahulu.",
      },
      {
        id: "f5-2.1.5-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `UJIAN` menyimpan markah empat orang murid. Apakah urutan nama yang dipaparkan oleh pertanyaan di bawah?",
        code: "Nama     Markah\nAina     78\nBadrul   51\nChong    65\nDevi     92\n\nSELECT Nama FROM UJIAN ORDER BY Markah DESC;",
        options: [
          { id: "a", text: "Badrul, Chong, Aina, Devi", misconception: "mc-f5-2-group-order-having" },
          { id: "b", text: "Devi, Aina, Chong, Badrul" },
          { id: "c", text: "Aina, Badrul, Chong, Devi", misconception: "mc-f5-2-group-order-having" },
          { id: "d", text: "Devi, Chong, Badrul, Aina", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "b",
        explanation: "DESC mengisih markah secara menurun: 92 (Devi), 78 (Aina), 65 (Chong), 51 (Badrul). Nama tidak diisih mengikut abjad kerana medan isihan ialah Markah.",
      },
      {
        id: "f5-2.1.5-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Guru mahu memaparkan `Nama` dan `NoTelefon` sahaja bagi murid dalam kelas 5 Bestari. Pernyataan manakah yang betul?",
        options: [
          { id: "a", text: "`SELECT * FROM MURID WHERE Nama = '5 Bestari' AND NoTelefon;`" },
          { id: "b", text: "`SELECT MURID FROM Nama, NoTelefon WHERE Kelas = '5 Bestari';`" },
          { id: "c", text: "`SELECT Nama, NoTelefon WHERE Kelas = '5 Bestari' FROM MURID;`", misconception: "mc-f5-2-group-order-having" },
          { id: "d", text: "`SELECT Nama, NoTelefon FROM MURID WHERE Kelas = '5 Bestari';`" },
        ],
        answer: "d",
        explanation: "Medan yang ingin dipaparkan ditulis selepas SELECT, nama jadual selepas FROM dan syarat selepas WHERE.",
      },
      {
        id: "f5-2.1.5-q17",
        kind: "input",
        skill: "trace",
        prompt: "Berapakah bilangan rekod yang dipaparkan oleh pertanyaan di bawah?",
        code: "NoKasut   Warna   Harga\nK1        Merah   45\nK2        Biru    40\nK3        Merah   80\nK4        Merah   30\nK5        Hitam   25\n\nSELECT * FROM KASUT\nWHERE Warna = 'Merah' AND Harga < 50;",
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Nombor",
        explanation: "AND memerlukan kedua-dua syarat dipenuhi. Hanya K1 dan K4 berwarna Merah dan mempunyai Harga kurang daripada 50.",
      },
      {
        id: "f5-2.1.5-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "`SELECT Negeri FROM MURID;` memaparkan 8 baris. Apabila `GROUP BY Negeri` ditambah, hanya 3 baris dipaparkan. Mengapa?",
        options: [
          { id: "a", text: "Rekod dengan negeri yang sama digabungkan menjadi satu" },
          { id: "b", text: "Lima rekod murid dipadamkan daripada jadual itu" },
          { id: "c", text: "Hanya negeri yang bermula dengan huruf besar dipaparkan" },
          { id: "d", text: "Rekod disusun menurun dan baris terakhir disembunyikan" },
        ],
        answer: "a",
        explanation: "GROUP BY menggabungkan rekod kepada kumpulan kecil, jadi data yang berulang dipaparkan sekali sahaja. Rekod asal tidak berubah.",
      },
      {
        id: "f5-2.1.5-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `AHLI` mempunyai 40 rekod. Pertanyaan `SELECT Nama FROM AHLI;` tidak mempunyai WHERE. Apakah yang dipaparkan?",
        options: [
          { id: "a", text: "Nama daripada rekod pertama sahaja" },
          { id: "b", text: "Ralat kerana WHERE wajib ditulis" },
          { id: "c", text: "Nama bagi semua 40 rekod" },
          { id: "d", text: "Semua medan bagi 40 rekod" },
        ],
        answer: "c",
        explanation: "WHERE ialah pilihan. Tanpa WHERE, semua rekod dipaparkan, tetapi hanya medan Nama kerana itulah medan yang disenaraikan selepas SELECT.",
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
          "Merujuk jadual `PRODUK` (Aktiviti 6, hlm. 112): terdapat `10` baris produk (`P01` hingga `P10`). Apakah nilai tunggal yang dipulangkan oleh `SELECT COUNT(NoProduk) FROM PRODUK;`?",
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
          "Dalam jadual `PRODUK` (hlm. 112), terdapat dua rekod `'MEJA MAKAN'`: `P03` (`Harga = 800`, `Kuantiti = 500`, `JATI`) dan `P09` (`Harga = 300`, `Kuantiti = 200`, `GETAH`). Apakah output bagi pertanyaan Aktiviti 6 Soalan 2 di bawah?",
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
          "Dalam jadual `PRODUK` (hlm. 112), terdapat tiga rekod `'KERUSI'` dengan harga `60` (`P06`), `100` (`P07`), dan `110` (`P08`). Apakah tiga nilai berturut-turut (format `min,maks,purata`) yang dipulangkan oleh pertanyaan Aktiviti 6 Soalan 3 berikut?",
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
          "Dalam jadual `PRODUK` (hlm. 112), tiga rekod `'MEJA KOMPUTER'` mempunyai kuantiti `1000` (`P02`), `500` (`P04`), dan `1000` (`P10`). Apakah output bagi `SELECT SUM(Kuantiti) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';` (Aktiviti 6 Soalan 8)?",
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
          "Berdasarkan Contoh 13(b) (Rajah 2.1.62, hlm. 105), apakah kata kunci SQL yang digunakan untuk memberikan nama lajur sementara (alias) `JumlahBarang` kepada hasil `SUM(Kuantiti)`?",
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
          "Berdasarkan Contoh 19 (hlm. 111) dan Aktiviti 6 Soalan 5, klausa apakah yang wajib digunakan selepas `GROUP BY JenisKayu` untuk menapis supaya hanya kumpulan yang mempunyai `COUNT(*) > 1` sahaja dipaparkan?",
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
          "Dalam jadual `PRODUK` (hlm. 112), bilangan produk mengikut `JenisKayu` ialah: `GETAH` (5 produk), `JATI` (2 produk), `NYATUH` (2 produk), dan `LAPIS` (1 produk). Berapakah bilangan baris jenis kayu yang dipaparkan oleh pertanyaan `SELECT JenisKayu, COUNT(*) FROM PRODUK GROUP BY JenisKayu HAVING COUNT(*) > 1;`?",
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
          "Jadual 2.1.14 (hlm. 103) menetapkan `COUNT` menghitung bilangan rekod, manakala `SUM` mengembalikan jumlah nilai angka medan tertentu. `COUNT(Kuantiti)` mengira rekod yang medan `Kuantiti`nya tidak kosong (bukan `NULL`), manakala `COUNT(*)` mengira semua rekod. Mencari nilai terbesar ialah tugas `MAX` dan purata ialah tugas `AVG`.",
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
          "Halaman 111 menjelaskan `WHERE` tidak boleh digunakan untuk menentukan kumpulan fungsi agregat; syarat kumpulan wajib menggunakan `HAVING` yang diletakkan selepas `GROUP BY`. `COUNT(*)` boleh disenaraikan dalam `SELECT`, `WHERE` sentiasa ditulis sebelum `GROUP BY`, dan nombor tidak perlu tanda petik.",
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
      {
        id: "f5-2.1.6-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Jadual `SEWA` mempunyai 50 rekod. Berapakah nilai yang dikembalikan oleh `SELECT SUM(Bayaran) FROM SEWA;`?",
        options: [
          { id: "a", text: "50 nilai, kerana setiap rekod dipaparkan", misconception: "mc-f5-2-aggregate-functions" },
          { id: "b", text: "Dua nilai, iaitu nilai terendah dan tertinggi" },
          { id: "c", text: "Tiada nilai, kerana SUM mengubah rekod" },
          { id: "d", text: "Satu nilai, kerana data digabungkan" },
        ],
        answer: "d",
        explanation: "Fungsi agregat menggabungkan sekumpulan data dan mengembalikan nilai tunggal. Tanpa GROUP BY, keseluruhan jadual menjadi satu kumpulan.",
      },
      {
        id: "f5-2.1.6-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Kumpulan manakah menyenaraikan kelima-lima fungsi agregat SQL?",
        options: [
          { id: "a", text: "`SUM, MIN, MAX, AVG, ORDER`", misconception: "mc-f5-2-aggregate-functions" },
          { id: "b", text: "`SUM, MIN, MAX, AVG, COUNT`" },
          { id: "c", text: "`SUM, SET, MAX, AVG, COUNT`" },
          { id: "d", text: "`ADD, MIN, MAX, AVG, COUNT`" },
        ],
        answer: "b",
        explanation: "Lima fungsi agregat ialah SUM, MIN, MAX, AVG dan COUNT. ORDER BY mengisih data, SET digunakan dalam UPDATE dan ADD menambah medan.",
      },
      {
        id: "f5-2.1.6-q15",
        kind: "input",
        skill: "trace",
        prompt: "Jadual `KANTIN` menyimpan jualan empat hari. Apakah nilai yang dipaparkan oleh pertanyaan di bawah?",
        code: "Hari     Jualan\nIsnin    120\nSelasa   85\nRabu     95\nKhamis   200\n\nSELECT SUM(Jualan) FROM KANTIN;",
        accept: ["500"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "4", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "125", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "200", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "SUM mengembalikan jumlah nilai medan: 120 + 85 + 95 + 200 = 500.",
      },
      {
        id: "f5-2.1.6-q16",
        kind: "input",
        skill: "trace",
        prompt: "Jadual `UJIAN` menyimpan markah empat orang murid. Apakah nilai yang dipaparkan oleh pertanyaan di bawah?",
        code: "Nama    Markah\nHakim   60\nMei     75\nRavi    90\nSiti    55\n\nSELECT AVG(Markah) FROM UJIAN;",
        accept: ["70", "70.0", "70.00", "70.0000"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "280", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "4", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "90", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "AVG mengembalikan purata: (60 + 75 + 90 + 55) / 4 = 280 / 4 = 70.",
      },
      {
        id: "f5-2.1.6-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Medan `Suhu` dalam jadual `CUACA` menyimpan 31, 28, 35 dan 30. Apakah hasil `SELECT MIN(Suhu), MAX(Suhu) FROM CUACA;`?",
        options: [
          { id: "a", text: "28 dan 35" },
          { id: "b", text: "35 dan 28", misconception: "mc-f5-2-aggregate-functions" },
          { id: "c", text: "31 dan 30" },
          { id: "d", text: "28 dan 31" },
        ],
        answer: "a",
        explanation: "MIN mengembalikan nilai terendah (28) dan MAX mengembalikan nilai tertinggi (35). Hasilnya mengikut susunan fungsi selepas SELECT.",
      },
      {
        id: "f5-2.1.6-q18",
        kind: "input",
        skill: "trace",
        prompt: "Pertanyaan di bawah mengira ahli bagi setiap rumah sukan. Apakah bilangan yang dipaparkan bagi rumah `Merah`?",
        code: "NoMurid   Rumah\nM1        Merah\nM2        Biru\nM3        Merah\nM4        Kuning\nM5        Biru\nM6        Merah\n\nSELECT Rumah, COUNT(*)\nFROM AHLI\nGROUP BY Rumah;",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "6", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "GROUP BY mengumpulkan rekod mengikut Rumah, kemudian COUNT(*) mengira rekod dalam setiap kumpulan. Kumpulan Merah mempunyai 3 rekod: M1, M3 dan M6.",
      },
      {
        id: "f5-2.1.6-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Bilangan rekod setiap kelab: Robotik 5, Catur 2, Sains 3 dan Seni 1. Kelab manakah dipaparkan apabila `GROUP BY Kelab HAVING COUNT(*) > 2` digunakan?",
        options: [
          { id: "a", text: "Robotik, Sains dan Catur", misconception: "mc-f5-2-group-order-having" },
          { id: "b", text: "Catur dan Seni" },
          { id: "c", text: "Robotik dan Sains" },
          { id: "d", text: "Keempat-empat kelab", misconception: "mc-f5-2-group-order-having" },
        ],
        answer: "c",
        explanation: "HAVING memilih kumpulan yang memenuhi syarat. Lebih daripada 2 bermaksud 3 dan ke atas, jadi Catur yang mempunyai tepat 2 tidak dipaparkan.",
      },
      {
        id: "f5-2.1.6-q20",
        kind: "input",
        skill: "apply",
        prompt: "Guru mahu tahu bilangan murid yang mendaftar. Lengkapkan nama fungsi agregat yang sesuai.",
        code: "SELECT ____(NoMurid) AS BilanganMurid\nFROM PENDAFTARAN;",
        accept: ["COUNT"],
        placeholder: "Nama fungsi",
        traps: [
          { answer: "SUM", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "MAX", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "AVG", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "COUNT mengira bilangan rekod. SUM tidak sesuai kerana kita mahu bilangan murid, bukan jumlah nilai sesuatu medan.",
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
          "Susun proses penormalan Rekod Sukan Sekolah (Jadual 2.1.15 hingga Jadual 2.1.18, hlm. 113–114) sehingga mencapai `3NF`.",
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
          "Dalam phpMyAdmin (hlm. 115), apakah perkara penting yang mesti dipastikan sebelum menaip pernyataan `CREATE TABLE PESERTA (...)` pada tab `SQL` dan menekan `Go`?",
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
          "Langkah 2 pada halaman 115 mengingatkan pengguna supaya mengklik nama pangkalan data `sukan` dahulu sebelum membuka tab SQL, supaya jadual dicipta di dalam pangkalan data yang betul. MySQL mesti terus berjalan, pangkalan data sistem tidak perlu dihapuskan, dan `DELETE FROM` tidak boleh dijalankan pada jadual yang belum wujud.",
      },
      {
        id: "f5-2.1.7-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Koperasi memerlukan perisian sumber terbuka yang boleh menyimpan, menyusun dan mendapatkan semula data jualan. Perisian manakah yang sesuai?",
        options: [
          { id: "a", text: "MySQL" },
          { id: "b", text: "Notepad" },
          { id: "c", text: "Apache" },
          { id: "d", text: "Google Chrome" },
        ],
        answer: "a",
        explanation: "MySQL ialah perisian sumber terbuka pengurusan pangkalan data. Apache ialah pelayan web, manakala Notepad hanya menyunting teks.",
      },
      {
        id: "f5-2.1.7-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara yang berikut, yang manakah BUKAN sebab MySQL menjadi popular?",
        options: [
          { id: "a", text: "Mudah digunakan oleh pengguna" },
          { id: "b", text: "Tidak memerlukan sebarang jadual" },
          { id: "c", text: "Mempunyai prestasi yang tinggi" },
          { id: "d", text: "Boleh dipercayai untuk menguruskan data" },
        ],
        answer: "b",
        explanation: "MySQL popular kerana mudah digunakan, berprestasi tinggi dan boleh dipercayai. Data dalam MySQL tetap disimpan dalam jadual.",
      },
      {
        id: "f5-2.1.7-q13",
        kind: "order",
        skill: "apply",
        prompt: "Susun langkah dalam phpMyAdmin untuk membina pangkalan data `koperasi`, mencipta jadual `BARANG` dan mengisi datanya.",
        steps: [
          { id: "s1", text: "Klik tab Databases" },
          { id: "s2", text: "Taip nama koperasi dan klik butang Create" },
          { id: "s3", text: "Klik nama pangkalan data koperasi" },
          { id: "s4", text: "Klik tab SQL dan jalankan CREATE TABLE BARANG" },
          { id: "s5", text: "Jalankan INSERT INTO BARANG" },
        ],
        explanation: "Pangkalan data dicipta dahulu, kemudian dipilih supaya jadual berada di tempat yang betul. Data hanya boleh dimasukkan selepas jadual wujud.",
      },
      {
        id: "f5-2.1.7-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Kunci bagi jadual di bawah ialah `NoMurid` dan `NoKursus`. Semasa membentuk 2NF, atribut manakah kekal bersama kedua-dua kunci itu?",
        code: "KEPUTUSAN (NoMurid, NoKursus, NamaMurid, NamaKursus, Markah)",
        options: [
          { id: "a", text: "`NamaMurid`", misconception: "mc-f5-2-normalisation-stages" },
          { id: "b", text: "`NamaKursus`", misconception: "mc-f5-2-normalisation-stages" },
          { id: "c", text: "`NamaMurid` dan `NamaKursus`", misconception: "mc-f5-2-normalisation-stages" },
          { id: "d", text: "`Markah`" },
        ],
        answer: "d",
        explanation: "Markah bergantung pada murid dan kursus sekali gus. NamaMurid bergantung pada NoMurid sahaja dan NamaKursus pada NoKursus sahaja, jadi kedua-duanya dipindahkan ke jadual lain.",
      },
      {
        id: "f5-2.1.7-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam `PEKERJA (NoPekerja, Nama, KodJabatan, NamaJabatan)`, `NamaJabatan` bergantung pada `KodJabatan`. Skema 3NF manakah yang betul?",
        options: [
          { id: "a", text: "`PEKERJA (NoPekerja, Nama)`\n`JABATAN (KodJabatan, NamaJabatan)`", misconception: "mc-f5-2-normalisation-stages" },
          { id: "b", text: "`PEKERJA (NoPekerja, Nama, NamaJabatan)`\n`JABATAN (KodJabatan, NoPekerja)`", misconception: "mc-f5-2-normalisation-stages" },
          { id: "c", text: "`PEKERJA (NoPekerja, Nama, KodJabatan)`\n`JABATAN (KodJabatan, NamaJabatan)`" },
          { id: "d", text: "`PEKERJA (NoPekerja, KodJabatan, NamaJabatan)`\n`JABATAN (KodJabatan, Nama)`", misconception: "mc-f5-2-normalisation-stages" },
        ],
        answer: "c",
        explanation: "Atribut bukan kunci yang saling bergantung diasingkan ke dalam jadual baharu. KodJabatan kekal dalam PEKERJA sebagai kunci asing supaya kedua-dua jadual masih berhubung.",
      },
      {
        id: "f5-2.1.7-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun pernyataan SQL supaya paparan terakhir menunjukkan buku `B01` berharga 25.",
        steps: [
          { id: "s1", text: "CREATE TABLE BUKU (NoBuku VARCHAR(4) PRIMARY KEY, Harga INT);" },
          { id: "s2", text: "INSERT INTO BUKU VALUES ('B01', 20);" },
          { id: "s3", text: "UPDATE BUKU SET Harga = 25 WHERE NoBuku = 'B01';" },
          { id: "s4", text: "SELECT * FROM BUKU;" },
        ],
        explanation: "Jadual mesti wujud sebelum rekod dimasukkan, dan rekod mesti wujud sebelum dikemaskinikan. SELECT dijalankan akhir sekali untuk memaparkan harga baharu.",
      },
      {
        id: "f5-2.1.7-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah kelab memberikan borang yang jadualnya masih dalam bentuk 0NF. Apakah langkah pertama sebelum pangkalan data dibina?",
        options: [
          { id: "a", text: "Menjalankan fungsi agregat pada borang" },
          { id: "b", text: "Memasukkan data borang dengan INSERT INTO" },
          { id: "c", text: "Menghasilkan skema hubungan ternormal" },
          { id: "d", text: "Mengeksport borang sebagai fail sandaran" },
        ],
        answer: "c",
        explanation: "Jadual 0NF mempunyai data yang berulang. Skema hubungan ternormal dihasilkan dahulu, kemudian barulah pangkalan data dan jadual dicipta.",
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
          "Merujuk Aktiviti 6 Soalan 7 (hlm. 112, jadual `PRODUK`): tiga rekod `'MEJA KOMPUTER'` masing-masing berharga `375` (`P02`), `500` (`P04`), dan `120` (`P10`). Apakah nilai yang dipulangkan oleh `SELECT AVG(Harga) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';`? Beri jawapan hingga 2 tempat perpuluhan.",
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
          "Format halaman 86 bagi menghapuskan satu medan daripada struktur jadual ialah `ALTER TABLE nama_jadual DROP nama_medan;`.",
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
      {
        id: "f5-2.1-b12",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap tugas pengubahsuaian jadual dengan kata kunci yang digunakan bersama `ALTER TABLE`.",
        pairs: [
          { id: "p1", left: "Menambah medan `Emel`", right: "ADD", misconception: "mc-f5-2-alter-modify-change" },
          { id: "p2", left: "Membesarkan saiz medan `Alamat` daripada 15 kepada 30", right: "MODIFY", misconception: "mc-f5-2-alter-modify-change" },
          { id: "p3", left: "Menukar nama medan `Tel` kepada `NoTelefon`", right: "CHANGE", misconception: "mc-f5-2-alter-modify-change" },
          { id: "p4", left: "Menghapuskan medan `Faks`", right: "DROP", misconception: "mc-f5-2-alter-modify-change" },
        ],
        explanation: "ADD menambah medan, MODIFY menukar jenis atau saiz data, CHANGE menukar nama medan dan DROP menghapuskan medan.",
      },
      {
        id: "f5-2.1-b13",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan setiap pernyataan SQL mengikut kesannya.",
        buckets: [
          { id: "struktur", label: "Mengubah struktur jadual" },
          { id: "data", label: "Mengubah data dalam jadual" },
          { id: "papar", label: "Memaparkan data sahaja" },
        ],
        cards: [
          { id: "c1", text: "ALTER TABLE AHLI ADD Umur INT;", bucket: "struktur", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c2", text: "DROP TABLE AHLI;", bucket: "struktur", misconception: "mc-f5-2-delete-vs-drop" },
          { id: "c3", text: "UPDATE AHLI SET Umur = 17 WHERE NoAhli = 'A1';", bucket: "data", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c4", text: "DELETE FROM AHLI WHERE NoAhli = 'A2';", bucket: "data", misconception: "mc-f5-2-delete-vs-drop" },
          { id: "c5", text: "SELECT Nama FROM AHLI;", bucket: "papar", misconception: "mc-f5-2-sql-sublanguages" },
          { id: "c6", text: "SELECT COUNT(*) FROM AHLI;", bucket: "papar", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "ALTER dan DROP ialah DDL yang mengubah struktur. UPDATE dan DELETE mengubah data, manakala SELECT hanya mencapai data tanpa mengubahnya.",
      },
      {
        id: "f5-2.1-b14",
        kind: "order",
        skill: "apply",
        prompt: "Susun kerja membina pangkalan data kelab robotik, daripada ERD sehingga data pertama dimasukkan.",
        steps: [
          { id: "s1", text: "Senaraikan entiti dan atribut" },
          { id: "s2", text: "Kenal pasti kunci primer setiap entiti" },
          { id: "s3", text: "Lakarkan ERD berserta kekardinalan" },
          { id: "s4", text: "Petakan ERD kepada skema hubungan" },
          { id: "s5", text: "Cipta jadual dengan CREATE TABLE" },
          { id: "s6", text: "Masukkan rekod dengan INSERT INTO" },
        ],
        explanation: "ERD memerlukan entiti, atribut dan kunci primer dahulu. Skema dipetakan daripada ERD, kemudian jadual dicipta dan barulah rekod dimasukkan.",
      },
      {
        id: "f5-2.1-b15",
        kind: "input",
        skill: "trace",
        prompt: "Apakah nilai yang dipaparkan oleh pertanyaan di bawah?",
        code: "NoStok   Jenis        Kuantiti\nS1       Alat Tulis   40\nS2       Makanan      60\nS3       Alat Tulis   25\nS4       Alat Tulis   35\nS5       Makanan      30\n\nSELECT SUM(Kuantiti) FROM STOK\nWHERE Jenis = 'Alat Tulis';",
        accept: ["100"],
        inputMode: "numeric",
        placeholder: "Nombor",
        traps: [
          { answer: "3", misconception: "mc-f5-2-aggregate-functions" },
          { answer: "190", misconception: "mc-f5-2-aggregate-functions" },
        ],
        explanation: "WHERE memilih rekod Alat Tulis sahaja: S1, S3 dan S4. SUM menjumlahkan 40 + 25 + 35 = 100.",
      },
      {
        id: "f5-2.1-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Pengurus mahu produk yang paling mahal berada di atas senarai, tetapi produk paling murah pula muncul dahulu. Tekan baris yang perlu dibetulkan.",
        lines: [
          "SELECT Nama, Harga",
          "FROM PRODUK",
          "ORDER BY Harga;",
        ],
        answer: 2,
        explanation: "ORDER BY mengisih secara menaik jika tiada arahan lain. Baris itu perlu ditulis ORDER BY Harga DESC; supaya harga disusun menurun.",
      },
      {
        id: "f5-2.1-b17",
        kind: "bug",
        skill: "debug",
        prompt: "Setiap ahli mesti mempunyai `NoAhli` yang unik, tetapi dua ahli masih boleh disimpan dengan `NoAhli` yang sama. Tekan baris yang menyebabkan masalah ini.",
        lines: [
          "CREATE TABLE AHLI (",
          "    NoAhli VARCHAR(6) NOT NULL,",
          "    Nama VARCHAR(30) NOT NULL,",
          "    TarikhDaftar DATE",
          ");",
        ],
        answer: 1,
        explanation: "NOT NULL hanya menghalang nilai kosong. NoAhli perlu ditakrifkan sebagai PRIMARY KEY kerana kunci utama mesti unik dan tidak boleh null.",
      },
      {
        id: "f5-2.1-b18",
        kind: "multi",
        skill: "analyse",
        prompt: "Dalam ERD pusat tuisyen, setiap `GURU` mesti mengajar sekurang-kurangnya satu `KELAS` dan boleh mengajar banyak `KELAS`. Pilih SEMUA pernyataan yang betul.",
        options: [
          { id: "a", text: "Kekardinalan minimum pada pihak KELAS ialah satu" },
          { id: "b", text: "Hubungan mengajar dilukis dalam bentuk bujur" },
          { id: "c", text: "Kekardinalan maksimum pada pihak KELAS ialah banyak" },
          { id: "d", text: "Jenis kekardinalan pada pihak KELAS ialah Opsyenal Banyak", misconception: "mc-f5-2-cardinality-min-max" },
          { id: "e", text: "GURU dan KELAS dilukis sebagai segi empat tepat" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Minimum satu dan maksimum banyak ialah Mandatori Banyak, bukan opsyenal. Entiti dilukis sebagai segi empat tepat dan hubungan sebagai permata.",
      },
      {
        id: "f5-2.1-b19",
        kind: "mcq",
        skill: "apply",
        prompt: "Seorang `MURID` boleh menyertai banyak `KELAB`, dan satu `KELAB` mempunyai banyak `MURID`. Bagaimanakah hubungan ini dipetakan kepada skema?",
        options: [
          { id: "a", text: "Letakkan `NoKelab` sebagai kunci asing dalam jadual `MURID` sahaja", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "b", text: "Letakkan `NoMurid` sebagai kunci asing dalam jadual `KELAB` sahaja", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "c", text: "Gabungkan `MURID` dan `KELAB` menjadi satu jadual yang besar", misconception: "mc-f5-2-erd-to-schema-fk" },
          { id: "d", text: "Bentuk jadual baharu yang mengandungi `NoMurid` dan `NoKelab`" },
        ],
        answer: "d",
        explanation: "Dalam hubungan banyak-ke-banyak, jadual baharu perlu dibentuk. Kunci primer kedua-dua entiti menjadi kunci asing dalam jadual baharu itu.",
      },
    ],
  },
];

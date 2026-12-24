import type { Checkpoint } from "../../types";

/**
 * Bab 4.2: Struktur Kod Arahan (Function dan Procedure dalam Python 3.6.5)
 * Buku Teks KSSM Asas Sains Komputer Tingkatan 3 (hlm. 167–216).
 */
export const misconceptions: Record<string, string> = {
  "fn-vs-proc-return":
    "Function memulangkan satu atau lebih nilai kepada pemanggil menggunakan pernyataan return, manakala procedure melaksanakan tugas khusus tanpa memulangkan nilai (memulangkan None secara implisit dalam Python).",
  "fn-param-vs-arg":
    "Parameter ialah pemboleh ubah yang disenaraikan dalam takrifan def subatur cara, manakala argumen ialah nilai atau data sebenar yang dihantar semasa subatur cara dipanggil.",
  "fn-builtin-vs-user":
    "Built-in function tersedia dalam pustaka Python (seperti print, input, sum, max, min, len, abs, round) dan namanya tidak boleh diubah, manakala user-defined function ditulis sendiri oleh pengatur cara menggunakan def.",
  "fn-import-random":
    "Modul luaran seperti random wajib diimport terlebih dahulu dengan pernyataan import random sebelum memanggil random.randint(a, b); randint(a, b) merangkumi kedua-dua had a dan b.",
  "fn-def-syntax":
    "Takrifan function atau procedure dalam Python wajib bermula dengan kata kunci huruf kecil def diikuti nama subatur cara, tanda kurung parameter (), titik bertindih :, dan blok kod yang diinden.",
  "fn-missing-return":
    "Jika sebuah function terlupa meletakkan pernyataan return pada akhir pengiraan, pemanggil hanya menerima nilai lalai None dan bukannya hasil kiraan.",
  "fn-multi-return-order":
    "Dalam Python, pernyataan return boleh memulangkan beberapa nilai dipisahkan koma mengikut tertib tepat pemboleh ubah penerima seperti [nom1, nom2] = dptDuaNombor().",
  "fn-modular-testing":
    "Setiap function dan procedure bersifat modular, maka subatur cara perlu diuji serta dinyahpepijat secara berasingan terlebih dahulu sebelum digabungkan ke dalam atur cara utama.",
  "fn-param-mismatch":
    "Pemboleh ubah yang digunakan di dalam badan function mesti sepadan dengan nama parameter dalam kepala def; merujuk nama luar yang tidak ditakrifkan mencetuskan NameError.",
  "fn-input-str-type":
    "Fungsi input() sentiasa memulangkan data bertipe str; membandingkan atau mengira terus tanpa penukaran int() atau float() menghasilkan ralat logik atau TypeError.",
  "fn-zero-division":
    "Pembahagian seperti jumlah / bilangan apabila senarai kosong (bilangan == 0) mencetuskan ralat masa larian ZeroDivisionError dan perlu dikawal dengan struktur pilihan if bilangan > 0.",
  "fn-quoted-arg-literal":
    "Menghantar argumen bertanda petik seperti bilangturun(\"aksara\") menghantar rentetan literal \"aksara\" dan bukannya nilai di dalam pemboleh ubah aksara.",
  "fn-unbound-branch":
    "Pemboleh ubah tempatan yang dipulangkan oleh return mesti diberi nilai dalam setiap cabang struktur kawalan pilihan (if dan else) supaya tidak mencetuskan UnboundLocalError.",
  "fn-abs-round-profit":
    "Dalam pengiraan peratus untung/rugi ((h2 - h1) / h1) * 100, harga kos asal h1 menjadi pembawah, round(nilai, 2) membundarkan kepada 2 tempat perpuluhan, dan abs() mempositifkan nilai peratus kerugian.",
  "fn-operator-slip":
    "Tersilap membaca operator dalam badan function semasa menjejak, contohnya menambah apabila badan function mendarab atau menolak.",
  "fn-loop-count":
    "Tersilap mengira bilangan pusingan gelung while, contohnya mengira input yang tidak sah sahaja dan terlupa bahawa input sah yang terakhir juga dibaca di dalam gelung.",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 4.2.1 Menerangkan fungsi struktur Function dan Procedure dalam atur cara
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.1",
    code: "4.2.1",
    title: "Fungsi Function dan Procedure dalam Atur Cara",
    titleMs: "Fungsi Function dan Procedure dalam Atur Cara",
    objective:
      "Menerangkan fungsi struktur function dan procedure dalam menjadikan atur cara modular serta membezakan nilai pulangan, parameter dan argumen.",
    game: "group-sort",
    draw: 8,
    items: [
      {
        id: "f3-4.2.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan setiap ciri subatur cara berikut kepada sama ada Function atau Procedure mengikut konsep pengaturcaraan KSSM.",
        buckets: [
          { id: "fn", label: "Function" },
          { id: "proc", label: "Procedure" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memulangkan satu atau beberapa nilai kepada pemanggil menggunakan pernyataan return",
            bucket: "fn",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c2",
            text: "Melaksanakan tugas khusus seperti memaparkan menu tanpa memulangkan nilai kiraan",
            bucket: "proc",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c3",
            text: "Hasil panggilannya boleh terus disimpan ke dalam pemboleh ubah seperti baki = kiraBaki(220, 200)",
            bucket: "fn",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c4",
            text: "Dalam Python, dianggap sebagai implicit function yang memulangkan nilai lalai None",
            bucket: "proc",
            misconception: "fn-vs-proc-return",
          },
        ],
        explanation:
          "Function memproses data dan memulangkan nilai melalui return, manakala procedure menjalankan tindakan (seperti cetakan skrin) tanpa memulangkan nilai kiraan (memulangkan None secara implisit dalam Python).",
      },
      {
        id: "f3-4.2.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Berdasarkan segmen kod Python `def sambut(nama):` dan panggilan `sambut(\"Aina\")`, kelaskan setiap unsur kepada Parameter atau Argumen.",
        buckets: [
          { id: "param", label: "Parameter" },
          { id: "arg", label: "Argumen" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pemboleh ubah `nama` di dalam takrifan `def sambut(nama):`",
            bucket: "param",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "c2",
            text: "Data sebenar `\"Aina\"` semasa panggilan `sambut(\"Aina\")`",
            bucket: "arg",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "c3",
            text: "Pemboleh ubah `(panjang, lebar)` pada kepala `def kiraLuas(panjang, lebar):`",
            bucket: "param",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "c4",
            text: "Nilai `(12, 5)` yang dihantar dalam pernyataan `luas = kiraLuas(12, 5)`",
            bucket: "arg",
            misconception: "fn-param-vs-arg",
          },
        ],
        explanation:
          "Parameter ialah pemboleh ubah penerima dalam kepala takrifan def, manakala argumen ialah nilai atau data sebenar yang dihantar apabila subatur cara dipanggil.",
      },
      {
        id: "f3-4.2.1-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Dalam permainan simulasi ladang *MyStemVille*, kelaskan setiap tugasan berikut sama ada lebih sesuai dibina sebagai Function atau Procedure.",
        buckets: [
          { id: "fn", label: "Sesuai sebagai Function" },
          { id: "proc", label: "Sesuai sebagai Procedure" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mengira dan memulangkan baki dana selepas membeli Paddy Field (220 - 200 = 20)",
            bucket: "fn",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c2",
            text: "Memaparkan skrin ucapan selamat datang dan peraturan permainan",
            bucket: "proc",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c3",
            text: "Menentukan dan memulangkan jumlah mata ganjaran pemain",
            bucket: "fn",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c4",
            text: "Mencetak senarai pilihan tanaman pada menu utama",
            bucket: "proc",
            misconception: "fn-vs-proc-return",
          },
        ],
        explanation:
          "Sebarang subatur cara yang perlu menghantar semula nilai kiraan (seperti baki dana 20 dalam MyStemVille) dibina sebagai function, manakala paparan menu atau arahan dibina sebagai procedure.",
      },
      {
        id: "f3-4.2.1-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan pernyataan berikut kepada Kelebihan Subatur Cara Modular atau Amalan Atur Cara Tidak Modular.",
        buckets: [
          { id: "mod", label: "Kelebihan Subatur Cara Modular" },
          { id: "nonmod", label: "Atur Cara Tidak Modular" },
        ],
        cards: [
          {
            id: "c1",
            text: "Kod arahan yang sama boleh dipanggil berulang kali tanpa menyalin semula baris kod",
            bucket: "mod",
          },
          {
            id: "c2",
            text: "Mudah dinyahpepijat dan diselenggara kerana masalah dipecahkan kepada bahagian kecil",
            bucket: "mod",
          },
          {
            id: "c3",
            text: "Menulis blok pengiraan yang serupa berulang-ulang di setiap bahagian atur cara panjang",
            bucket: "nonmod",
          },
          {
            id: "c4",
            text: "Sukar disemak apabila berlaku ralat kerana semua arahan bercampur dalam satu blok tunggal",
            bucket: "nonmod",
          },
        ],
        explanation:
          "Penggunaan function dan procedure menjadikan atur cara kemas, teratur, bersifat modular, boleh diguna semula serta mudah dinyahpepijat.",
      },
      {
        id: "f3-4.2.1-q05",
        kind: "sort",
        skill: "recall",
        prompt:
          "Kelaskan komponen sintaks subatur cara Python berikut mengikut peranannya.",
        buckets: [
          { id: "definisi", label: "Komponen Takrifan Subatur Cara" },
          { id: "pulangan", label: "Komponen Penghantaran / Nilai Pulangan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Kata kunci `def` diikuti nama subatur cara dan titik bertindih `:`",
            bucket: "definisi",
            misconception: "fn-def-syntax",
          },
          {
            id: "c2",
            text: "Blok pernyataan badan subatur cara yang diinden dari jidar kiri",
            bucket: "definisi",
            misconception: "fn-def-syntax",
          },
          {
            id: "c3",
            text: "Pernyataan `return` yang menghantar hasil pemprosesan kepada pemanggil",
            bucket: "pulangan",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c4",
            text: "Nilai lalai `None` apabila subatur cara tamat tanpa pernyataan `return`",
            bucket: "pulangan",
            misconception: "fn-vs-proc-return",
          },
        ],
        explanation:
          "Takrifan subatur cara menggunakan `def nama(parameter):` dengan badan berinden, manakala `return` (atau `None` secara implisit bagi procedure) mengurus nilai pulangan.",
      },
      {
        id: "f3-4.2.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah perbezaan utama antara `function` dengan `procedure` dalam struktur kod arahan?",
        options: [
          {
            id: "a",
            text: "Function memulangkan nilai kepada pemanggil melalui `return`, manakala procedure tidak memulangkan nilai.",
          },
          {
            id: "b",
            text: "Procedure wajib mempunyai pernyataan return, manakala function tidak dibenarkan menggunakan return.",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c",
            text: "Function tidak boleh menerima sebarang parameter, manakala procedure wajib menerima sekurang-kurangnya dua parameter.",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "d",
            text: "Procedure hanya wujud sebagai built-in dalam Python dan tidak boleh ditulis oleh pengatur cara.",
            misconception: "fn-builtin-vs-user",
          },
        ],
        answer: "a",
        explanation:
          "Ciri penentu function ialah memulangkan satu atau lebih nilai menggunakan pernyataan `return`, sedangkan procedure menjalankan tugasan khusus tanpa memulangkan nilai.",
      },
      {
        id: "f3-4.2.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam bahasa pengaturcaraan Python, apakah nilai yang dipulangkan secara automatik oleh sebuah `procedure` (subatur cara tanpa pernyataan `return`) apabila dipanggil?",
        options: [
          { id: "a", text: "0", misconception: "fn-vs-proc-return" },
          { id: "b", text: "False", misconception: "fn-vs-proc-return" },
          { id: "c", text: "None" },
          { id: "d", text: "Rentetan kosong \"\"", misconception: "fn-vs-proc-return" },
        ],
        answer: "c",
        explanation:
          "Dalam Python, procedure ialah implicit function yang memulangkan nilai lalai `None` apabila tiada pernyataan `return` dinyatakan.",
      },
      {
        id: "f3-4.2.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Perhatikan kod di bawah. Apakah istilah yang tepat bagi `x, y` pada baris 1 dan `8, 3` pada baris 4?",
        code: "def tolak(x, y):\n    hasil = x - y\n    return hasil\n\njawapan = tolak(8, 3)",
        options: [
          {
            id: "a",
            text: "`x, y` ialah argumen; `8, 3` ialah parameter.",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "b",
            text: "`x, y` ialah parameter; `8, 3` ialah argumen.",
          },
          {
            id: "c",
            text: "Kedua-dua `x, y` dan `8, 3` ialah pemalar global.",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "d",
            text: "`x, y` ialah nilai pulangan; `8, 3` ialah built-in function.",
            misconception: "fn-builtin-vs-user",
          },
        ],
        answer: "b",
        explanation:
          "`x, y` dalam kepala takrifan `def tolak(x, y):` ialah parameter, manakala `8, 3` semasa panggilan `tolak(8, 3)` ialah argumen.",
      },
      {
        id: "f3-4.2.1-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam contoh permainan *MyStemVille* pada buku teks, pemain mempunyai baki 220 dan membeli Paddy Field berharga 200. Mengapakah subatur cara pengiraan baki dana sesuai ditulis sebagai `function`?",
        options: [
          {
            id: "a",
            text: "Kerana baki 20 perlu dipulangkan semula kepada atur cara utama untuk mengemas kini dana semasa pemain.",
          },
          {
            id: "b",
            text: "Kerana procedure tidak dibenarkan melakukan sebarang operasi tolak `-` di dalam badannya.",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c",
            text: "Kerana kata kunci `def` dalam Python hanya sah untuk pengiraan kewangan.",
            misconception: "fn-def-syntax",
          },
          {
            id: "d",
            text: "Kerana function tidak memerlukan sebarang argumen input daripada pemain.",
            misconception: "fn-param-vs-arg",
          },
        ],
        answer: "a",
        explanation:
          "Baki baharu (20) mesti dipulangkan melalui `return` supaya atur cara utama dapat menyimpan dan menggunakannya bagi pembelian seterusnya.",
      },
      {
        id: "f3-4.2.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah antara berikut **bukan** tujuan membahagikan atur cara yang besar kepada beberapa `function` dan `procedure`?",
        options: [
          {
            id: "a",
            text: "Menjadikan struktur kod arahan lebih kemas, teratur dan bersifat modular.",
          },
          {
            id: "b",
            text: "Membolehkan subatur cara yang sama diguna semula berulang kali tanpa menulis semula kod.",
          },
          {
            id: "c",
            text: "Memudahkan proses penyahpepijatan dan penyelenggaraan atur cara.",
          },
          {
            id: "d",
            text: "Menghalang pengatur cara daripada menggunakan struktur kawalan pilihan dan ulangan.",
          },
        ],
        answer: "d",
        explanation:
          "Function dan procedure boleh menggabungkan struktur jujukan, pilihan dan ulangan di dalamnya; tujuannya adalah modulariti, guna semula kod dan kemudahan penyelenggaraan.",
      },
      {
        id: "f3-4.2.1-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Masalah membina sistem kantin dibahagikan kepada submasalah: ambil pesanan, kira bayaran dan cetak resit. Apakah nama proses ini dan apakah tujuannya?",
        options: [
          { id: "a", text: "Leraian, supaya masalah lebih mudah diselesaikan" },
          { id: "b", text: "Dokumentasi, supaya masalah direkodkan dengan lengkap" },
          { id: "c", text: "Penyahpepijatan, supaya ralat dalam kod dapat dijejaki" },
          { id: "d", text: "Pengekodan, supaya masalah ditulis dalam bahasa Python" },
        ],
        answer: "a",
        explanation: "Leraian membahagikan masalah besar kepada beberapa submasalah. Setiap submasalah nampak kurang rumit dan algoritmanya lebih mudah dihasilkan.",
      },
      {
        id: "f3-4.2.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Semasa fasa pengekodan, algoritma bagi **tugas utama** dan **tugas kecil** diterjemahkan kepada apa?",
        options: [
          { id: "a", text: "Tugas utama: atur cara utama; tugas kecil: function atau procedure" },
          { id: "b", text: "Tugas utama: function atau procedure; tugas kecil: atur cara utama" },
          { id: "c", text: "Tugas utama: parameter dan argumen; tugas kecil: atur cara utama", misconception: "fn-param-vs-arg" },
          { id: "d", text: "Tugas utama: built-in function; tugas kecil: carta alir subtugas", misconception: "fn-builtin-vs-user" },
        ],
        answer: "a",
        explanation: "Tugas utama menjadi atur cara utama. Setiap tugas kecil menjadi subatur cara (function atau procedure) yang dipanggil oleh atur cara utama itu.",
      },
      {
        id: "f3-4.2.1-q13",
        kind: "sort",
        skill: "analyse",
        prompt: "Asingkan ciri subatur cara Python ini kepada **Function sahaja**, **Procedure sahaja** atau **Kedua-duanya**.",
        buckets: [
          { id: "f", label: "Function sahaja" },
          { id: "p", label: "Procedure sahaja" },
          { id: "k", label: "Kedua-duanya" },
        ],
        cards: [
          { id: "c1", text: "Memulangkan satu atau beberapa nilai kepada pemanggil", bucket: "f", misconception: "fn-vs-proc-return" },
          { id: "c2", text: "Hasil kiraannya boleh disimpan dalam pemboleh ubah", bucket: "f", misconception: "fn-vs-proc-return" },
          { id: "c3", text: "Hanya memulangkan nilai lalai `None`", bucket: "p", misconception: "fn-vs-proc-return" },
          { id: "c4", text: "Mempunyai nama khusus yang eksplisit", bucket: "k" },
          { id: "c5", text: "Melaksanakan urutan arahan bagi satu tugas khusus", bucket: "k" },
          { id: "c6", text: "Boleh digunakan berulang kali dalam atur cara lain", bucket: "k" },
        ],
        explanation: "Kedua-dua subatur cara ada nama khusus, melaksanakan satu tugas khusus dan boleh diguna semula. Bezanya, function memulangkan nilai manakala procedure hanya memulangkan `None`.",
      },
      {
        id: "f3-4.2.1-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Procedure `menu()` memaparkan senarai pilihan tanpa menerima sebarang argumen. Adakah ini dibenarkan?",
        options: [
          { id: "a", text: "Tidak, procedure mesti menerima satu argumen atau lebih", misconception: "fn-param-vs-arg" },
          { id: "b", text: "Tidak, senarai pilihan hanya boleh dipaparkan oleh function", misconception: "fn-vs-proc-return" },
          { id: "c", text: "Ya, procedure tidak semestinya menerima argumen" },
          { id: "d", text: "Ya, tetapi `menu()` mesti memulangkan senarai pilihan itu", misconception: "fn-vs-proc-return" },
        ],
        answer: "c",
        explanation: "Procedure tidak semestinya menerima input (argumen). `menu()` boleh terus melaksanakan tugasnya, iaitu memaparkan senarai pilihan.",
      },
      {
        id: "f3-4.2.1-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam satu permainan, tetingkap profil pemain dipaparkan setiap kali butang profil diklik. Mengapakah **procedure** sesuai untuk butang ini?",
        options: [
          { id: "a", text: "Tugas itu memulangkan profil baharu kepada pemanggil", misconception: "fn-vs-proc-return" },
          { id: "b", text: "Tugas itu berulang tetapi tidak memulangkan nilai" },
          { id: "c", text: "Tugas itu hanya boleh dilaksanakan sekali sahaja" },
          { id: "d", text: "Tugas itu mengira baki dana pemain selepas pembelian" },
        ],
        answer: "b",
        explanation: "Procedure sesuai bagi tugas yang dilaksanakan berulang kali tanpa pemulangan nilai, seperti memaparkan tetingkap profil.",
      },
      {
        id: "f3-4.2.1-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Semasa function di bawah dipanggil, nilai manakah yang diterima oleh parameter `l`?",
        code: "def isi_padu(p, l, t):\n    return p * l * t\n\nprint(isi_padu(5, 2, 3))",
        options: [
          { id: "a", text: "`5`", misconception: "fn-param-vs-arg" },
          { id: "b", text: "`3`", misconception: "fn-param-vs-arg" },
          { id: "c", text: "`30`", misconception: "fn-param-vs-arg" },
          { id: "d", text: "`2`" },
        ],
        answer: "d",
        explanation: "Argumen `5, 2, 3` dihantar kepada parameter `p, l, t` mengikut kedudukan. Jadi `p` menerima 5, `l` menerima 2 dan `t` menerima 3.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2.2 Memberi contoh penggunaan pernyataan function (built-in & user-defined)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.2",
    code: "4.2.2",
    title: "Penggunaan Pernyataan Function (Built-in dan User-defined)",
    titleMs: "Penggunaan Pernyataan Function (Built-in dan User-defined)",
    objective:
      "Memberi contoh serta menjejak output built-in function dalam pustaka Python dan user-defined function yang ditulis sendiri.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f3-4.2.2-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak kod Python di bawah (berdasarkan Contoh 4.8 buku teks) dan nyatakan output yang dipaparkan.",
        code: "jumlah = [87, 70, 80, 78]\nprint(sum(jumlah))",
        accept: ["315"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "4", misconception: "fn-builtin-vs-user" },
          { answer: "87", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "Built-in function `sum()` menjumlahkan semua elemen dalam senarai: 87 + 70 + 80 + 78 = 315.",
      },
      {
        id: "f3-4.2.2-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Nyatakan output yang tercetak apabila segmen kod berikut dilaksanakan.",
        code: "markah = [87, 70, 80, 78]\ntertinggi = max(markah)\nterendah = min(markah)\nprint(tertinggi - terendah)",
        accept: ["17"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "87", misconception: "fn-builtin-vs-user" },
          { answer: "70", misconception: "fn-builtin-vs-user" },
          { answer: "9", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "`max(markah)` memulangkan 87 dan `min(markah)` memulangkan 70. Maka 87 - 70 = 17.",
      },
      {
        id: "f3-4.2.2-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Apakah nilai indeks yang dipaparkan oleh sub-function `.index()` dalam kod di bawah?",
        code: "jumlah = [87, 70, 80, 78]\nterendah = min(jumlah)\nprint(jumlah.index(terendah))",
        accept: ["1"],
        placeholder: "Masukkan indeks...",
        traps: [
          { answer: "2", misconception: "fn-builtin-vs-user" },
          { answer: "70", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "`min(jumlah)` ialah 70. Dalam senarai Python berindeks mula 0 (`87` pada indeks 0, `70` pada indeks 1), `jumlah.index(70)` memulangkan `1`.",
      },
      {
        id: "f3-4.2.2-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak panggilan built-in function `abs()` dan `len()` di bawah, kemudian taip outputnya.",
        code: "kata = \"KRIPTO\"\nbeza = abs(-14)\nprint(len(kata) + beza)",
        accept: ["20"],
        placeholder: "Masukkan nilai...",
        traps: [
          { answer: "-8", misconception: "fn-abs-round-profit" },
          { answer: "14", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "`len(\"KRIPTO\")` memulangkan 6 aksara dan `abs(-14)` mempositifkan nilai negatif menjadi 14. Maka 6 + 14 = 20.",
      },
      {
        id: "f3-4.2.2-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Apakah nilai yang dipaparkan oleh built-in function `round()` dalam pernyataan berikut?",
        code: "purata = 78.8674\nprint(round(purata, 2))",
        accept: ["78.87"],
        placeholder: "Masukkan nilai bundar...",
        traps: [
          { answer: "78.86", misconception: "fn-abs-round-profit" },
          { answer: "79", misconception: "fn-abs-round-profit" },
        ],
        explanation:
          "`round(78.8674, 2)` membundarkan nilai perpuluhan kepada 2 tempat perpuluhan; digit ketiga ialah 7 (>= 5), maka hasilnya `78.87`.",
      },
      {
        id: "f3-4.2.2-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak *user-defined function* tempahan kek di bawah dan nyatakan output akhirnya.",
        code: "def jumlah_harga(biji, harga_sebiji):\n    jumlah = biji * harga_sebiji\n    return jumlah\n\nbayaran = jumlah_harga(3, 45)\nprint(bayaran)",
        accept: ["135"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "48", misconception: "fn-operator-slip" },
          { answer: "None", misconception: "fn-missing-return" },
        ],
        explanation:
          "User-defined function `jumlah_harga(3, 45)` mendarab 3 × 45 = 135 dan memulangkan 135 ke dalam pemboleh ubah `bayaran`.",
      },
      {
        id: "f3-4.2.2-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan baris pertama yang wajib ditulis bagi membolehkan `random.randint(1, 6)` digunakan dalam Python.",
        code: "______\ndadu = random.randint(1, 6)\nprint(dadu)",
        accept: ["import random"],
        placeholder: "Taip pernyataan Python...",
        traps: [
          { answer: "def random", misconception: "fn-import-random" },
          { answer: "random()", misconception: "fn-import-random" },
        ],
        explanation:
          "Modul `random` perlu dipanggil menggunakan pernyataan `import random` sebelum sub-function `random.randint(1, 6)` boleh dilaksanakan.",
      },
      {
        id: "f3-4.2.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Manakah pernyataan yang benar mengenai *built-in function* (fungsi dalaman) dalam Python?",
        options: [
          {
            id: "a",
            text: "Disimpan dalam pustaka Python, kod sumbernya tersembunyi dan nama fungsinya tidak boleh ditukar sesuka hati.",
          },
          {
            id: "b",
            text: "Wajib ditakrifkan semula menggunakan kata kunci `def` pada permulaan setiap fail atur cara baharu.",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "c",
            text: "Hanya terhad kepada fungsi `print()` dan `input()` sahaja dalam Python 3.6.5.",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "d",
            text: "Tidak boleh menerima senarai atau pemboleh ubah sebagai argumen.",
            misconception: "fn-param-vs-arg",
          },
        ],
        answer: "a",
        explanation:
          "Built-in functions disediakan siap di dalam pustaka Python dengan nama deskriptif tetap seperti `print()`, `sum()`, `max()`, `min()`, `len()`, `abs()` dan `round()`.",
      },
      {
        id: "f3-4.2.2-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara panggilan berikut dalam sebuah atur cara Python, yang manakah memanggil *user-defined function*?",
        options: [
          { id: "a", text: "`max(senarai_markah_ujian)`", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "`round(purata_markah_kelas, 2)`", misconception: "fn-builtin-vs-user" },
          { id: "c", text: "`kira_diskaun(harga, kadar)`" },
          { id: "d", text: "`len(nama_murid)`", misconception: "fn-builtin-vs-user" },
        ],
        answer: "c",
        explanation:
          "`max()`, `round()` dan `len()` ialah built-in function yang tersedia dalam pustaka Python. `kira_diskaun()` tiada dalam pustaka Python, maka ia mesti ditulis sendiri oleh pengatur cara menggunakan `def kira_diskaun(harga, kadar):`, iaitu user-defined function.",
      },
      {
        id: "f3-4.2.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah julat integer rawak yang boleh dijana oleh panggilan `random.randint(0, 5)` selepas `import random`?",
        options: [
          {
            id: "a",
            text: "Mana-mana integer daripada 0 hingga 5 termasuk kedua-dua 0 dan 5.",
          },
          {
            id: "b",
            text: "Integer daripada 0 hingga 4 sahaja (5 tidak termasuk seperti range).",
            misconception: "fn-import-random",
          },
          {
            id: "c",
            text: "Nombor perpuluhan rawak antara 0.0 hingga 5.0.",
            misconception: "fn-import-random",
          },
          {
            id: "d",
            text: "Hanya nilai 0 atau nilai 5 sahaja.",
            misconception: "fn-import-random",
          },
        ],
        answer: "a",
        explanation:
          "Berbeza dengan `range(0, 5)`, fungsi `random.randint(a, b)` memulangkan integer rawak `N` yang memenuhi `a <= N <= b` (termasuk 0 dan 5).",
      },
      {
        id: "f3-4.2.2-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output yang dipaparkan oleh kod Python berikut?",
        code: "x = 25.0\nprint(type(x))",
        options: [
          { id: "a", text: "`<class 'int'>`", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "`<class 'float'>`" },
          { id: "c", text: "`<class 'str'>`", misconception: "fn-input-str-type" },
          { id: "d", text: "`25`", misconception: "fn-builtin-vs-user" },
        ],
        answer: "b",
        explanation:
          "Nilai `25.0` mempunyai titik perpuluhan, maka built-in function `type(x)` memulangkan `<class 'float'>`.",
      },
      {
        id: "f3-4.2.2-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam contoh atur cara tempahan kek dalam buku teks, mengapakah pengatur cara membina `def jumlah_harga():` secara *user-defined* walaupun Python sudah mempunyai `sum()`?",
        options: [
          {
            id: "a",
            text: "Kerana kiraan khusus kuantiti setiap jenis kek × harga seunitnya tiada sebagai built-in function.",
          },
          {
            id: "b",
            text: "Kerana built-in function `sum()` tidak dibenarkan digunakan bersama fungsi `print()` dalam atur cara yang sama.",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "c",
            text: "Kerana Python melarang senarai harga kek digunakan di dalam atur cara utama.",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "d",
            text: "Kerana user-defined function tidak memerlukan kata kunci `return` untuk memulangkan jumlah harga.",
            misconception: "fn-missing-return",
          },
        ],
        answer: "a",
        explanation:
          "`sum()` hanya menjumlahkan nilai yang sedia ada, sedangkan kedai perlu mendarab kuantiti setiap jenis kek dengan harga seunitnya. Kiraan khusus seperti ini tiada sebagai built-in function, maka pengatur cara menulis user-defined function sendiri.",
      },
      {
        id: "f3-4.2.2-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Aiman menulis `print(max(6, 9))` tanpa sebarang baris `import`, dan atur caranya berjalan dengan betul. Mengapa?",
        options: [
          { id: "a", text: "`max` ditulis sendiri oleh Aiman dalam atur cara itu", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "Sesetengah built-in function boleh digunakan terus" },
          { id: "c", text: "Python tidak mempunyai fail library untuk sebarang function", misconception: "fn-builtin-vs-user" },
          { id: "d", text: "Semua function termasuk `random` tidak perlu `import`", misconception: "fn-import-random" },
        ],
        answer: "b",
        explanation: "Python ada sekumpulan built-in function seperti `print()` dan `max()` yang boleh digunakan terus. Function dalam library lain, seperti `random`, perlu dinyatakan dahulu di bahagian atas atur cara.",
      },
      {
        id: "f3-4.2.2-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Nama manakah yang paling sesuai menggantikan `xyz` bagi *user-defined function* di bawah?",
        code: "def xyz(meter):\n    return meter * 100",
        options: [
          { id: "a", text: "`fungsi_pertama`" },
          { id: "b", text: "`nilai_x_dan_y`" },
          { id: "c", text: "`cetak_resit`" },
          { id: "d", text: "`tukar_ke_cm`" },
        ],
        answer: "d",
        explanation: "User-defined function perlu mempunyai nama deskriptif yang mencerminkan tugasnya. Function ini menukar meter kepada sentimeter, jadi `tukar_ke_cm` paling jelas.",
      },
      {
        id: "f3-4.2.2-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Nama manakah yang **tidak boleh** diberikan kepada *user-defined function* dalam Python?",
        options: [
          { id: "a", text: "`while`" },
          { id: "b", text: "`ulang`" },
          { id: "c", text: "`semak_umur`" },
          { id: "d", text: "`papar`" },
        ],
        answer: "a",
        explanation: "Nama user-defined function tidak boleh bercanggah dengan kata kunci bahasa pengaturcaraan. `while` ialah kata kunci Python bagi gelung.",
      },
      {
        id: "f3-4.2.2-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Lina mahu mengubah **kod sumber** salah satu function dalam atur cara di bawah. Function manakah yang boleh diubahnya?",
        code: "def kira_gaji(jam):\n    return sum(jam) * 8.5\n\nprint(round(kira_gaji([4, 6, 5]), 2))",
        options: [
          { id: "a", text: "`round`", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "`print`", misconception: "fn-builtin-vs-user" },
          { id: "c", text: "`kira_gaji`" },
          { id: "d", text: "`sum`", misconception: "fn-builtin-vs-user" },
        ],
        answer: "c",
        explanation: "`kira_gaji` ialah user-defined function, jadi kod sumbernya boleh dilihat dan diubah. `sum`, `round` dan `print` ialah built-in function yang kod sumbernya tidak boleh dilihat.",
      },
      {
        id: "f3-4.2.2-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Bandingkan *built-in function* dengan *user-defined function*. Manakah **persamaan** kedua-duanya?",
        options: [
          { id: "a", text: "Ditulis sendiri oleh pengatur cara untuk tugas khas", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "Datang sekali dengan bahasa pengaturcaraan itu", misconception: "fn-builtin-vs-user" },
          { id: "c", text: "Ada nama, badan function dan pernyataan return" },
          { id: "d", text: "Kod sumbernya boleh dilihat dan diubah suai", misconception: "fn-builtin-vs-user" },
        ],
        answer: "c",
        explanation: "Kedua-dua jenis function mempunyai nama (pengepala), badan function (set arahan) dan pernyataan return. Penulis dan kod sumbernya yang berbeza.",
      },
      {
        id: "f3-4.2.2-q18",
        kind: "input",
        skill: "trace",
        prompt: "Nyatakan output bagi segmen kod di bawah.",
        code: "masa = [12, 9, 15, 11]\nprint(sum(masa) - max(masa))",
        accept: ["32"],
        inputMode: "numeric",
        explanation: "`sum(masa)` ialah 12 + 9 + 15 + 11 = 47 dan `max(masa)` ialah 15. Jadi 47 - 15 = 32.",
      },
      {
        id: "f3-4.2.2-q19",
        kind: "input",
        skill: "trace",
        prompt: "*User-defined function* di bawah mengira tambang teksi. Apakah output yang dipaparkan?",
        code: "def kira_tambang(km):\n    return 3 + km * 2\n\nprint(kira_tambang(6))",
        accept: ["15"],
        inputMode: "numeric",
        traps: [
          { answer: "18", misconception: "fn-operator-slip" },
        ],
        explanation: "Argumen 6 diterima oleh parameter `km`. Function mengira 3 + 6 * 2 = 3 + 12 = 15 dan memulangkannya kepada `print()`.",
      },
      {
        id: "f3-4.2.2-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Kod di bawah mencari peserta dengan markah tertinggi. Apakah outputnya?",
        code: "nama = [\"Ali\", \"Mei\", \"Siva\"]\nmarkah = [70, 91, 85]\nprint(nama[markah.index(max(markah))])",
        options: [
          { id: "a", text: "`Mei`" },
          { id: "b", text: "`Ali`" },
          { id: "c", text: "`Siva`" },
          { id: "d", text: "`91`" },
        ],
        answer: "a",
        explanation: "`max(markah)` memulangkan 91 dan `markah.index(91)` memulangkan indeks 1. Indeks bermula daripada 0, jadi `nama[1]` ialah `Mei`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2.3 Menulis pernyataan function dan procedure
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.3",
    code: "4.2.3",
    title: "Menulis Pernyataan Function dan Procedure Python",
    titleMs: "Menulis Pernyataan Function dan Procedure Python",
    objective:
      "Menulis takrifan serta panggilan function (pulangan nilai tunggal atau berbilang nilai) dan procedure dalam Python.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f3-4.2.3-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Isi kata kunci Python yang digunakan untuk memulakan takrifan sebuah `function` atau `procedure`.",
        code: "___ kuasa_dua(nombor):\n    return nombor * nombor",
        accept: ["def"],
        placeholder: "Kata kunci...",
        traps: [
          { answer: "function", misconception: "fn-def-syntax" },
          { answer: "define", misconception: "fn-def-syntax" },
          { answer: "proc", misconception: "fn-def-syntax" },
        ],
        explanation:
          "Dalam Python, kedua-dua function dan procedure ditakrifkan menggunakan kata kunci huruf kecil `def`.",
      },
      {
        id: "f3-4.2.3-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan pernyataan pada baris terakhir supaya function `tambah(x, y)` memulangkan hasil tambah `x + y`.",
        code: "def tambah(x, y):\n    jumlah = x + y\n    ______ jumlah",
        accept: ["return"],
        placeholder: "Kata kunci...",
        traps: [
          { answer: "print", misconception: "fn-missing-return" },
          { answer: "pulang", misconception: "fn-def-syntax" },
        ],
        explanation:
          "Pernyataan `return jumlah` memulangkan nilai kiraan kepada pernyataan pemanggil.",
      },
      {
        id: "f3-4.2.3-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 4.12 buku teks (lagu *Selamat Hari Jadi*), tulis baris panggilan `procedure` `lirik` dengan menghantar argumen rentetan `\"Ali\"`.",
        code: "def lirik(nama):\n    print(\"Selamat hari jadi\")\n    print(\"Selamat hari jadi kepada\", nama)\n\n# Panggil procedure lirik untuk Ali\n______",
        accept: ["lirik(\"Ali\")", "lirik('Ali')"],
        placeholder: "Tulis pernyataan panggilan...",
        traps: [
          { answer: "def lirik(\"Ali\")", misconception: "fn-def-syntax" },
          { answer: "lirik(nama)", misconception: "fn-param-vs-arg" },
          { answer: "lirik(Ali)", misconception: "fn-quoted-arg-literal" },
        ],
        explanation:
          "Procedure dipanggil terus dengan namanya berserta argumen rentetan dalam tanda petik: `lirik(\"Ali\")`.",
      },
      {
        id: "f3-4.2.3-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Function Python boleh memulangkan lebih daripada satu nilai (buku teks hlm. 176). Apakah output yang dicetak oleh kod berikut?",
        code: "def susun_naik(x, y):\n    if x > y:\n        return (y, x)\n    else:\n        return (x, y)\n\nkecil, besar = susun_naik(19, 7)\nprint(kecil, besar)",
        accept: ["7 19"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "19 7", misconception: "fn-multi-return-order" },
          { answer: "(7, 19)", misconception: "fn-multi-return-order" },
        ],
        explanation:
          "Kerana `19 > 7` adalah `True`, function memulangkan `(7, 19)` ke dalam `kecil, besar`. `print(kecil, besar)` mencetak `7 19`.",
      },
      {
        id: "f3-4.2.3-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kepala takrifan `procedure` `cetak_garis` yang menerima satu parameter bernama `panjang` (jangan lupa simbol penutup kepala blok).",
        code: "____________________\n    print(\"-\" * panjang)",
        accept: ["def cetak_garis(panjang):"],
        placeholder: "def ...",
        traps: [
          { answer: "def cetak_garis(panjang)", misconception: "fn-def-syntax" },
          { answer: "cetak_garis(panjang):", misconception: "fn-def-syntax" },
        ],
        explanation:
          "Kepala takrifan subatur cara mesti mempunyai `def`, nama subatur cara, `(panjang)` dan diakhiri titik bertindih `:`.",
      },
      {
        id: "f3-4.2.3-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam simulasi *Batu Seremban*, katakan `random.randint(0, x)` memulangkan nilai `4` apabila `x = 5`. Apakah output kod di bawah?",
        code: "def baki_batu(asal, dikutip):\n    return asal - dikutip\n\nprint(baki_batu(5, 4))",
        accept: ["1"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "9", misconception: "fn-operator-slip" },
          { answer: "-1", misconception: "fn-param-vs-arg" },
        ],
        explanation:
          "`asal` menerima 5 dan `dikutip` menerima 4, maka `5 - 4` memulangkan `1`.",
      },
      {
        id: "f3-4.2.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Perhatikan segmen kod di bawah. Mengapakah `cetak_salam` dikategorikan sebagai `procedure` dan bukannya `function`?",
        code: "def cetak_salam(waktu):\n    print(\"Selamat\", waktu)",
        options: [
          {
            id: "a",
            text: "Kerana ia hanya mencetak ke skrin tanpa pernyataan `return`.",
          },
          {
            id: "b",
            text: "Kerana ia menggunakan kata kunci `def` pada baris pertama takrifannya.",
            misconception: "fn-def-syntax",
          },
          {
            id: "c",
            text: "Kerana ia menerima satu parameter `waktu` sahaja dan bukannya dua.",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "d",
            text: "Kerana `print()` di dalamnya menjadikannya built-in function pustaka Python.",
            misconception: "fn-builtin-vs-user",
          },
        ],
        answer: "a",
        explanation:
          "Dalam Python, kedua-dua function dan procedure ditulis menggunakan `def`; ketiadaan nilai pulangan (`return`) menjadikannya procedure.",
      },
      {
        id: "f3-4.2.3-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Manakah cara panggilan yang betul bagi menyimpan dua nilai yang dipulangkan oleh `def kira_luas_perimeter(sisi): return luas, perimeter`?",
        options: [
          {
            id: "a",
            text: "`L, P = kira_luas_perimeter(6)`",
          },
          {
            id: "b",
            text: "`def L, P = kira_luas_perimeter(6):`",
            misconception: "fn-def-syntax",
          },
          {
            id: "c",
            text: "`return L, P = kira_luas_perimeter(6)`",
            misconception: "fn-multi-return-order",
          },
          {
            id: "d",
            text: "`kira_luas_perimeter(L, P, 6)`",
            misconception: "fn-param-vs-arg",
          },
        ],
        answer: "a",
        explanation:
          "Apabila function memulangkan dua nilai dipisahkan koma (`return luas, perimeter`), pemanggil menerimanya dengan dua pemboleh ubah di sebelah kiri `=` mengikut tertib yang sepadan.",
      },
      {
        id: "f3-4.2.3-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah yang berlaku sebaik sahaja pernyataan `return` dilaksanakan di dalam sesebuah `function`?",
        options: [
          {
            id: "a",
            text: "Function tamat serta-merta dan nilai pulangan dihantar kembali kepada baris pemanggil.",
          },
          {
            id: "b",
            text: "Function akan mengulang semula baris pertama `def` secara automatik seperti gelung `while`.",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c",
            text: "Semua baris kod selepas `return` di dalam blok yang sama tetap dijalankan sehingga habis.",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "d",
            text: "Nilai pulangan dicetak terus ke skrin walaupun tanpa fungsi `print()` dalam skrip `.py`.",
            misconception: "fn-missing-return",
          },
        ],
        answer: "a",
        explanation:
          "`return` menamatkan pelaksanaan subatur cara dengan serta-merta dan memulangkan nilai kepada pernyataan yang memanggilnya.",
      },
      {
        id: "f3-4.2.3-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Python berikut bagi membentuk *function* simulasi *Batu Seremban* dan panggilannya yang lengkap. Ikut amalan biasa: letakkan pernyataan `import` pada baris pertama.",
        steps: [
          { id: "s1", text: "import random" },
          { id: "s2", text: "def bilangan_batu(x):" },
          { id: "s3", text: "    hasil = random.randint(0, x)" },
          { id: "s4", text: "    return hasil" },
          { id: "s5", text: "dapat = bilangan_batu(7)" },
          { id: "s6", text: "print(\"Batu dapat dikutip:\", dapat)" },
        ],
        misconception: "fn-import-random",
        explanation:
          "Import modul `random` pada baris pertama (Python hanya mewajibkan import berlaku sebelum `random.randint` dipanggil, tetapi amalan biasa meletakkannya di atas), takrifkan `def bilangan_batu(x):` berserta pengiraan dan `return hasil`, kemudian panggil function dalam atur cara utama.",
      },
      {
        id: "f3-4.2.3-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod berikut untuk menulis *procedure* rangkap lagu *Chan Mali Chan* dan memanggilnya dua kali supaya atur cara memaparkan output di bawah (rangkap `kambing` dahulu, diikuti rangkap `itik`).",
        code: "Di mana dia anak kambing saya?\nChan mali chan, ketipung payung\nDi mana dia anak itik saya?\nChan mali chan, ketipung payung",
        steps: [
          { id: "s1", text: "def korus(haiwan):" },
          { id: "s2", text: "    print(\"Di mana dia anak\", haiwan, \"saya?\")" },
          { id: "s3", text: "    print(\"Chan mali chan, ketipung payung\")" },
          { id: "s4", text: "korus(\"kambing\")" },
          { id: "s5", text: "korus(\"itik\")" },
        ],
        misconception: "fn-def-syntax",
        explanation:
          "Procedure `korus(haiwan)` ditakrifkan terlebih dahulu dengan dua baris `print` berinden mengikut tertib output setiap rangkap, kemudian dipanggil dengan argumen `\"kambing\"` dahulu dan `\"itik\"` kemudian supaya rangkap dipaparkan mengikut tertib yang diminta.",
      },
      {
        id: "f3-4.2.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Pasangan **nama function** dan **tugas** manakah yang mengikut amalan penamaan yang baik?",
        options: [
          { id: "a", text: "`cetak_resit`: mengira umur pengguna" },
          { id: "b", text: "`semak_umur`: menjumlahkan harga barang" },
          { id: "c", text: "`abc`: menukar suhu kepada Fahrenheit" },
          { id: "d", text: "`kira_purata`: mengira purata markah" },
        ],
        answer: "d",
        explanation: "Nama function harus mencerminkan tugas khas yang dilakukannya. Hanya `kira_purata` memberitahu tugas sebenarnya.",
      },
      {
        id: "f3-4.2.3-q13",
        kind: "input",
        skill: "apply",
        prompt: "Procedure `garis` tidak mempunyai sebarang parameter. Tulis **baris pertama** takrifannya yang lengkap.",
        code: "________________\n    print(\"==========\")",
        accept: ["def garis():", "def garis( ):", "def garis ():", "def garis ( ):", "def garis() :", "def garis( ) :"],
        caseSensitive: true,
        traps: [
          { answer: "def garis:", misconception: "fn-def-syntax" },
          { answer: "def garis()", misconception: "fn-def-syntax" },
          { answer: "garis():", misconception: "fn-def-syntax" },
        ],
        explanation: "Takrifan bermula dengan `def`, diikuti nama procedure dan tanda kurungan. Jika tiada parameter, tanda kurungan dibiarkan kosong, dan baris itu diakhiri dengan titik bertindih.",
      },
      {
        id: "f3-4.2.3-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Baris 5 memanggil `tajuk()`. Selepas procedure itu **siap dilaksanakan**, baris manakah yang dilaksanakan seterusnya?",
        code: "1  def tajuk():\n2      print(\"RESIT\")\n3      print(\"-----\")\n4  print(\"Mula\")\n5  tajuk()\n6  print(\"Jumlah: RM12\")",
        options: [
          { id: "a", text: "Baris 1" },
          { id: "b", text: "Baris 6" },
          { id: "c", text: "Baris 4" },
          { id: "d", text: "Baris 5" },
        ],
        answer: "b",
        explanation: "Setelah procedure siap dilaksanakan, pelaksanaan kembali ke baris selepas pemanggilan procedure. Panggilan berada pada baris 5, jadi baris 6 dilaksanakan seterusnya.",
      },
      {
        id: "f3-4.2.3-q15",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod ini supaya function `kira_bayaran` ditakrifkan dahulu, kemudian dipanggil untuk 3 tiket berharga RM4 setiap satu.",
        steps: [
          { id: "s1", text: "def kira_bayaran(harga, bilangan):" },
          { id: "s2", text: "    jumlah = harga * bilangan" },
          { id: "s3", text: "    return jumlah" },
          { id: "s4", text: "bayaran = kira_bayaran(4, 3)" },
          { id: "s5", text: "print(\"Bayaran: RM\", bayaran)" },
        ],
        misconception: "fn-def-syntax",
        explanation: "Function ditakrifkan di permulaan atur cara. `jumlah` mesti dikira sebelum dipulangkan, dan nilai yang dipulangkan disimpan dalam `bayaran` sebelum dicetak.",
      },
      {
        id: "f3-4.2.3-q16",
        kind: "input",
        skill: "trace",
        prompt: "Function di bawah memulangkan **dua nilai**. Apakah output kod ini?",
        code: "def julat(a, b, c):\n    return min(a, b, c), max(a, b, c)\n\nkecil, besar = julat(8, 3, 11)\nprint(besar - kecil)",
        accept: ["8"],
        traps: [
          { answer: "-8", misconception: "fn-multi-return-order" },
        ],
        explanation: "`julat(8, 3, 11)` memulangkan 3 dan 11 mengikut tertib. Maka `kecil` ialah 3, `besar` ialah 11, dan 11 - 3 = 8.",
      },
      {
        id: "f3-4.2.3-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Function di bawah tidak dapat dilaksanakan. Apakah yang perlu dibaiki?",
        code: "1  def kira_umur(tahun):\n2  umur = 2030 - tahun\n3  return umur",
        options: [
          { id: "a", text: "Tanda `:` pada baris 1 perlu dibuang daripada takrifan", misconception: "fn-def-syntax" },
          { id: "b", text: "Parameter `tahun` pada baris 1 perlu diletak tanda petikan", misconception: "fn-def-syntax" },
          { id: "c", text: "Kata kunci `def` perlu diletakkan pada baris 3 bersama `return`", misconception: "fn-def-syntax" },
          { id: "d", text: "Baris 2 dan baris 3 perlu diinden dari jidar kiri" },
        ],
        answer: "d",
        explanation: "Badan function bermula sebaris selepas nama function dan mesti diinden dari jidar kiri. Tanpa inden, Python tidak tahu baris mana yang menjadi badan function.",
      },
      {
        id: "f3-4.2.3-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Cikgu Tan perlu mencetak sijil yang sama untuk 30 orang murid; hanya nama berbeza. Mengapakah procedure `cetak_sijil(nama)` lebih baik daripada menaip kod sijil 30 kali?",
        options: [
          { id: "a", text: "Procedure itu memulangkan nama murid kepada pemanggil", misconception: "fn-vs-proc-return" },
          { id: "b", text: "Masa menaip dijimatkan dan ralat berkurangan" },
          { id: "c", text: "Python hanya membenarkan `print` ditulis sekali sahaja" },
          { id: "d", text: "Procedure itu tidak perlu dipanggil untuk setiap murid", misconception: "fn-param-vs-arg" },
        ],
        answer: "b",
        explanation: "Kod sijil ditulis sekali sahaja, kemudian procedure dipanggil dengan nama yang berbeza sebagai argumen. Ini menjimatkan masa menaip, mengurangkan ralat dan menjadikan kod lebih kemas.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2.4 Menghasilkan atur cara yang melibatkan function dan procedure
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.4",
    code: "4.2.4",
    title: "Menghasilkan Atur Cara Melibatkan Function dan Procedure",
    titleMs: "Menghasilkan Atur Cara Melibatkan Function dan Procedure",
    objective:
      "Menghasilkan atur cara lengkap seperti Kalkulator Bermenu yang menggabungkan beberapa function dan procedure secara modular.",
    game: "parsons",
    draw: 8,
    items: [
      {
        id: "f3-4.2.4-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi membentuk *function* `dptPilihanPengguna()` dalam *Kalkulator Bermenu_2.py* (Contoh 4.13 buku teks) yang mengesahkan input 1 hingga 5.",
        steps: [
          { id: "s1", text: "def dptPilihanPengguna():" },
          { id: "s2", text: "    noPilihan = 0" },
          { id: "s3", text: "    while (noPilihan < 1) or (noPilihan > 5):" },
          { id: "s4", text: "        noPilihan = int(input(\"Pilihan anda [1 hingga 5]: \"))" },
          { id: "s5", text: "    return noPilihan" },
        ],
        misconception: "fn-def-syntax",
        explanation:
          "Pemboleh ubah `noPilihan` diset kepada 0 supaya gelung `while` meminta input sehingga pengguna memasukkan nombor sah 1..5, kemudian `return noPilihan` memulangkannya.",
      },
      {
        id: "f3-4.2.4-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi *function* `dptDuaNombor()` yang membaca dua integer daripada pengguna dan memulangkan kedua-duanya serentak.",
        steps: [
          { id: "s1", text: "def dptDuaNombor():" },
          { id: "s2", text: "    nombor1 = int(input(\"Masukkan nombor pertama: \"))" },
          { id: "s3", text: "    nombor2 = int(input(\"Masukkan nombor kedua: \"))" },
          { id: "s4", text: "    return nombor1, nombor2" },
        ],
        misconception: "fn-multi-return-order",
        explanation:
          "`dptDuaNombor()` membaca kedua-dua integer menggunakan `int(input(...))` dan memulangkan pasangan `nombor1, nombor2` melalui `return`.",
      },
      {
        id: "f3-4.2.4-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran bahagian **atur cara utama** bagi *Kalkulator Bermenu_2.py* supaya gelung menu berfungsi dengan betul sehingga pengguna memilih `5` (Tamat).",
        steps: [
          { id: "s1", text: "aktif = 1" },
          { id: "s2", text: "while aktif == 1:" },
          { id: "s3", text: "    menu()" },
          { id: "s4", text: "    jenisOperasi = dptPilihanPengguna()" },
          { id: "s5", text: "    if jenisOperasi == 5:" },
          { id: "s6", text: "        aktif = 0" },
          { id: "s7", text: "    else:" },
          { id: "s8", text: "        [nom1, nom2] = dptDuaNombor()" },
          { id: "s9", text: "        kiraCetak(jenisOperasi, nom1, nom2)" },
        ],
        misconception: "fn-multi-return-order",
        explanation:
          "Dalam gelung `while aktif == 1:`, procedure `menu()` dipaparkan, `dptPilihanPengguna()` diambil; jika 5 gelung ditamatkan (`aktif = 0`), jika tidak dua nombor diambil dan dihantar kepada procedure `kiraCetak()`.",
      },
      {
        id: "f3-4.2.4-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi *procedure* `kiraCetak(jenisOperator, a, b)` yang melaksanakan operasi tambah atau tolak dan mencetak jawapannya.",
        steps: [
          { id: "s1", text: "def kiraCetak(jenisOperator, a, b):" },
          { id: "s2", text: "    if jenisOperator == 1:" },
          { id: "s3", text: "        print(\"Output:\", a, \"+\", b, \"=\", a + b)" },
          { id: "s4", text: "    elif jenisOperator == 2:" },
          { id: "s5", text: "        print(\"Output:\", a, \"-\", b, \"=\", a - b)" },
        ],
        misconception: "fn-vs-proc-return",
        explanation:
          "`kiraCetak` menerima pilihan operator serta dua nombor `a` dan `b`, kemudian memilih operasi menggunakan `if-elif` dan terus mencetak output tanpa `return`.",
      },
      {
        id: "f3-4.2.4-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun atur cara modular bagi mengira bil elektrik yang mempunyai satu *procedure* tajuk dan satu *function* kiraan. Takrifkan kedua-dua subatur cara dahulu sebelum atur cara utama.",
        steps: [
          { id: "s1", text: "def papar_tajuk():" },
          { id: "s2", text: "    print(\"=== SISTEM BIL ELEKTRIK ===\")" },
          { id: "s3", text: "def kira_caj(unit):" },
          { id: "s4", text: "    return round(unit * 0.218, 2)" },
          { id: "s5", text: "papar_tajuk()" },
          { id: "s6", text: "jumlah = kira_caj(150)" },
          { id: "s7", text: "print(\"Jumlah RM:\", jumlah)" },
        ],
        altOrders: [
          ["s3", "s4", "s1", "s2", "s5", "s6", "s7"],
          ["s1", "s2", "s3", "s4", "s6", "s5", "s7"],
          ["s3", "s4", "s1", "s2", "s6", "s5", "s7"],
        ],
        misconception: "fn-vs-proc-return",
        explanation:
          "Kedua-dua subatur cara ditakrifkan dahulu (tertib antara dua takrifan itu bebas). Dalam atur cara utama, `papar_tajuk()` dan `jumlah = kira_caj(150)` boleh ditukar tempat kerana `kira_caj` tidak mencetak apa-apa, tetapi `print(\"Jumlah RM:\", jumlah)` mesti selepas `jumlah` dikira.",
      },
      {
        id: "f3-4.2.4-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam *Kalkulator Bermenu_2.py* (Contoh 4.13), terdapat empat subatur cara: `menu()`, `dptPilihanPengguna()`, `dptDuaNombor()` dan `kiraCetak(jenisOperator, a, b)`. Manakah pasangan yang merupakan **procedure**?",
        options: [
          {
            id: "a",
            text: "`menu()` dan `kiraCetak(jenisOperator, a, b)`",
          },
          {
            id: "b",
            text: "`dptPilihanPengguna()` dan `dptDuaNombor()`",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c",
            text: "`menu()` dan `dptDuaNombor()`",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "d",
            text: "Keempat-empatnya ialah function kerana semuanya menggunakan `def`.",
            misconception: "fn-def-syntax",
          },
        ],
        answer: "a",
        explanation:
          "`menu()` dan `kiraCetak()` hanya memaparkan teks/hasil ke skrin tanpa pernyataan `return`, manakala `dptPilihanPengguna()` dan `dptDuaNombor()` memulangkan nilai input kepada atur cara utama.",
      },
      {
        id: "f3-4.2.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi pernyataan `[nom1, nom2] = dptDuaNombor()` dalam atur cara utama *Kalkulator Bermenu_2.py*?",
        options: [
          {
            id: "a",
            text: "Menyimpan dua nilai yang dipulangkan oleh `dptDuaNombor()` ke dalam `nom1` dan `nom2`.",
          },
          {
            id: "b",
            text: "Menghantar nilai `nom1` dan `nom2` sebagai argumen kepada function `dptDuaNombor()`.",
            misconception: "fn-param-vs-arg",
          },
          {
            id: "c",
            text: "Menakrifkan procedure baharu `dptDuaNombor` yang menerima parameter `nom1` dan `nom2`.",
            misconception: "fn-def-syntax",
          },
          {
            id: "d",
            text: "Menukar `nom1` dan `nom2` menjadi rentetan teks sebelum dihantar ke `kiraCetak()`.",
            misconception: "fn-input-str-type",
          },
        ],
        answer: "a",
        explanation:
          "Apabila `dptDuaNombor()` berakhir dengan `return nombor1, nombor2`, pernyataan `[nom1, nom2] = dptDuaNombor()` mengumpukkan nilai pertama kepada `nom1` dan nilai kedua kepada `nom2`.",
      },
      {
        id: "f3-4.2.4-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Dalam `dptPilihanPengguna()`, gelung ditulis sebagai `while (noPilihan < 1) or (noPilihan > 5):`. Jika pengguna menaip `0`, kemudian `7`, dan akhirnya `3`, berapa kalikah baris `input()` di dalam gelung itu dilaksanakan?",
        options: [
          { id: "a", text: "1 kali", misconception: "fn-loop-count" },
          { id: "b", text: "2 kali", misconception: "fn-loop-count" },
          { id: "c", text: "3 kali" },
          { id: "d", text: "5 kali", misconception: "fn-loop-count" },
        ],
        answer: "c",
        explanation:
          "Nilai awal `0` memulakan gelung: cubaan pertama `0` (< 1, ulang), cubaan kedua `7` (> 5, ulang), cubaan ketiga `3` (syarat menjadi False lalu keluar gelung dan memulangkan 3) — sejumlah 3 kali.",
      },
      {
        id: "f3-4.2.4-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berdasarkan Rajah 4.58 dalam buku teks, manakah antara berikut menerangkan kepentingan penggunaan `function` dan `procedure` apabila membangunkan projek berkumpulan?",
        options: [
          {
            id: "a",
            text: "Subatur cara boleh diagihkan antara ahli kumpulan, dikongsi dan diguna semula.",
          },
          {
            id: "b",
            text: "Setiap ahli kumpulan terpaksa menulis keseluruhan atur cara dari mula hingga tamat secara berasingan.",
          },
          {
            id: "c",
            text: "Atur cara tidak perlu diuji lagi kerana penggunaan `def` menghapuskan semua ralat logik secara automatik.",
            misconception: "fn-modular-testing",
          },
          {
            id: "d",
            text: "Saiz fail kod sumber sentiasa menjadi sifar bait.",
          },
        ],
        answer: "a",
        explanation:
          "Pendekatan modular membolehkan subatur cara dipecahkan mengikut tugas, diuji berasingan, dikongsi serta diguna semula oleh rakan sepasukan, lalu menjimatkan masa dan mengurangkan ralat.",
      },
      {
        id: "f3-4.2.4-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Jejak kod lengkap di bawah dan tentukan output yang dipaparkan.",
        code: "def ganda(n):\n    return n * 2\n\ndef papar(teks, nilai):\n    print(teks, nilai)\n\nhasil = ganda(4) + ganda(3)\npapar(\"Jumlah:\", hasil)",
        options: [
          { id: "a", text: "`Jumlah: 14`" },
          { id: "b", text: "`Jumlah: 7`", misconception: "fn-vs-proc-return" },
          { id: "c", text: "`Jumlah: None`", misconception: "fn-missing-return" },
          { id: "d", text: "`teks nilai`", misconception: "fn-quoted-arg-literal" },
        ],
        answer: "a",
        explanation:
          "`ganda(4)` memulangkan 8 dan `ganda(3)` memulangkan 6; `hasil = 8 + 6 = 14`. Procedure `papar(\"Jumlah:\", 14)` mencetak `Jumlah: 14`.",
      },
      {
        id: "f3-4.2.4-q11",
        kind: "order",
        skill: "recall",
        prompt: "Susun **lima fasa pembangunan atur cara** mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Analisis Masalah" },
          { id: "s2", text: "Reka Bentuk Atur Cara" },
          { id: "s3", text: "Pengekodan" },
          { id: "s4", text: "Pengujian dan Penyahpepijatan" },
          { id: "s5", text: "Dokumentasi" },
        ],
        misconception: "fn-modular-testing",
        explanation: "Masalah dianalisis dahulu, kemudian penyelesaiannya direka bentuk dan dikodkan. Selepas atur cara diuji dan dibaiki, barulah dokumentasi dilengkapkan.",
      },
      {
        id: "f3-4.2.4-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Zikri mahu membina atur cara harga tiket zoo. Dia menulis: input ialah umur, proses ialah menentukan harga, output ialah harga tiket. Zikri berada dalam fasa manakah?",
        options: [
          { id: "a", text: "Pengekodan" },
          { id: "b", text: "Dokumentasi" },
          { id: "c", text: "Analisis Masalah" },
          { id: "d", text: "Pengujian dan Penyahpepijatan" },
        ],
        answer: "c",
        explanation: "Dalam fasa analisis masalah, kita mengenal pasti masalah serta input, proses dan outputnya sebelum mereka bentuk penyelesaian.",
      },
      {
        id: "f3-4.2.4-q13",
        kind: "mcq",
        skill: "analyse",
        prompt: "Kumpulan manakah yang sedang menjalankan aktiviti **fasa reka bentuk atur cara**?",
        options: [
          { id: "a", text: "Kumpulan A: menulis pseudokod dan melakar carta alir" },
          { id: "b", text: "Kumpulan B: mengenal pasti input, proses dan output masalah" },
          { id: "c", text: "Kumpulan C: menulis function dan procedure dalam Python" },
          { id: "d", text: "Kumpulan D: menjejaki dan membaiki ralat dalam function", misconception: "fn-modular-testing" },
        ],
        answer: "a",
        explanation: "Fasa reka bentuk melibatkan algoritma, pseudokod, carta alir dan antara muka pengguna. B ialah analisis masalah, C pengekodan, dan D pengujian dan penyahpepijatan.",
      },
      {
        id: "f3-4.2.4-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam pseudokod di bawah, langkah meminta dua nombor ditulis semula bagi setiap operasi. Apakah penambahbaikan yang menjadikannya lebih padat dan **bermodular**?",
        code: "Jika pilihan == 1\n    Papar \"Nombor pertama:\"\n    Setkan a = nombor yang dimasukkan\n    Papar \"Nombor kedua:\"\n    Setkan b = nombor yang dimasukkan\n    Papar a + b\nJika pilihan == 2\n    Papar \"Nombor pertama:\"\n    Setkan a = nombor yang dimasukkan\n    Papar \"Nombor kedua:\"\n    Setkan b = nombor yang dimasukkan\n    Papar a - b",
        options: [
          { id: "a", text: "Asingkan langkah itu menjadi satu subpseudokod" },
          { id: "b", text: "Padamkan langkah itu daripada kedua-dua operasi" },
          { id: "c", text: "Pindahkan langkah itu ke hujung pseudokod selepas Tamat" },
          { id: "d", text: "Salin langkah itu sekali lagi bagi setiap operasi baharu" },
        ],
        answer: "a",
        explanation: "Set pernyataan yang berulang diasingkan menjadi satu subpseudokod, contohnya `dptDuaNombor`, lalu dipanggil apabila perlu. Pseudokod menjadi lebih tersusun, padat, kemas dan bermodular.",
      },
      {
        id: "f3-4.2.4-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Reka bentuk atur cara Lina sudah siap. Apakah yang perlu dikenal pastinya semasa **fasa pengekodan**?",
        options: [
          { id: "a", text: "Masalah yang hendak diselesaikan oleh atur cara" },
          { id: "b", text: "Bentuk carta alir dan antara muka pengguna" },
          { id: "c", text: "Sintaks yang betul dan jenis data input" },
          { id: "d", text: "Submasalah yang diperoleh daripada proses leraian" },
        ],
        answer: "c",
        explanation: "Dalam fasa pengekodan, kita mengenal pasti sintaks bagi function, procedure, input, proses dan output, serta jenis data input. Pilihan lain dibuat dalam fasa analisis atau reka bentuk.",
      },
      {
        id: "f3-4.2.4-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah output apabila procedure di bawah dipanggil?",
        code: "def kiraCetak(jenisOperator, a, b):\n    if jenisOperator == 1:\n        print(\"Output:\", a + b)\n    elif jenisOperator == 2:\n        print(\"Output:\", a - b)\n    elif jenisOperator == 3:\n        print(\"Output:\", a * b)\n    elif jenisOperator == 4:\n        print(\"Output:\", a / b)\n\nkiraCetak(3, 6, 4)",
        options: [
          { id: "a", text: "`Output: 10`", misconception: "fn-operator-slip" },
          { id: "b", text: "`Output: 24`" },
          { id: "c", text: "`Output: 2`", misconception: "fn-operator-slip" },
          { id: "d", text: "`Output: 1.5`", misconception: "fn-operator-slip" },
        ],
        answer: "b",
        explanation: "Argumen pertama ialah 3, jadi `jenisOperator == 3` benar dan `a * b` dicetak: 6 * 4 = 24.",
      },
      {
        id: "f3-4.2.4-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun atur cara ini: takrifkan **function** `dptUmur` dahulu, kemudian **procedure** `cetakUmur`, dan akhirnya atur cara utama yang memanggil kedua-duanya.",
        steps: [
          { id: "s1", text: "def dptUmur():" },
          { id: "s2", text: "    umur = int(input(\"Umur anda: \"))" },
          { id: "s3", text: "    return umur" },
          { id: "s4", text: "def cetakUmur(u):" },
          { id: "s5", text: "    print(\"Anda berumur\", u, \"tahun\")" },
          { id: "s6", text: "nilai = dptUmur()" },
          { id: "s7", text: "cetakUmur(nilai)" },
        ],
        misconception: "fn-vs-proc-return",
        explanation: "`dptUmur` memulangkan nilai, jadi ia function. `cetakUmur` hanya memaparkan maklumat, jadi ia procedure. `nilai` mesti diperoleh dahulu sebelum dihantar kepada `cetakUmur`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2.5 Menguji atur cara dan membaiki ralat pada atur cara yang dihasilkan
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.5",
    code: "4.2.5",
    title: "Menguji Atur Cara dan Membaiki Ralat Function & Procedure",
    titleMs: "Menguji Atur Cara dan Membaiki Ralat Function & Procedure",
    objective:
      "Menguji subatur cara secara modular serta mengesan dan membaiki ralat sintaks, ralat masa larian dan ralat logik pada function dan procedure.",
    game: "bug-hunt",
    draw: 9,
    items: [
      {
        id: "f3-4.2.5-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Contoh 4.16 buku teks (pengiraan isi padu piramid), klik baris yang mencetuskan `NameError` apabila function ini diuji.",
        lines: [
          "def kira_Isipadu_piramid(a, b):",
          "    isipadu_piramid = (1/3) * (sisi * sisi) * tinggi",
          "    return (isipadu_piramid)",
          "",
          "print(kira_Isipadu_piramid(6, 5))",
        ],
        answer: 1,
        lineTraps: {
          "0": "fn-param-mismatch",
          "2": "fn-missing-return",
          "4": "fn-param-vs-arg",
        },
        explanation:
          "Kepala function pada baris 1 menakrifkan parameter `(a, b)`, tetapi baris 2 menggunakan pemboleh ubah `sisi` dan `tinggi` yang tidak pernah ditakrifkan (`NameError`). Ia sepatutnya `(1/3) * (a * a) * b` atau menukar parameter kepada `(sisi, tinggi)`.",
      },
      {
        id: "f3-4.2.5-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Contoh 4.17 buku teks, pengguna terus menaip `'X'` tanpa memasukkan sebarang nombor (maka `senaraiNo` kosong). Klik baris yang mencetuskan `ZeroDivisionError`.",
        lines: [
          "def kira_purata(senaraiNo):",
          "    jumlah = sum(senaraiNo)",
          "    bilangan = len(senaraiNo)",
          "    purata = jumlah / bilangan",
          "    return purata",
        ],
        answer: 3,
        lineTraps: {
          "1": "fn-builtin-vs-user",
          "2": "fn-builtin-vs-user",
          "4": "fn-missing-return",
        },
        explanation:
          "Apabila `senaraiNo` kosong, `len(senaraiNo)` ialah `0`. Pembahagian `jumlah / bilangan` pada baris 4 cuba membahagi dengan sifar lalu mencetuskan ralat masa larian `ZeroDivisionError` (perlu dikawal dengan `if bilangan > 0:`).",
      },
      {
        id: "f3-4.2.5-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Contoh 4.18 buku teks (kuiz tambah matematik), walaupun murid menaip jawapan yang betul bagi `3 + 4` iaitu `7`, atur cara tetap memaparkan `Salah!`. Klik baris yang perlu dibaiki supaya pemboleh ubah `jawapan` menyimpan nilai integer.",
        lines: [
          "def semak_jawapan(a, b):",
          "    jumlah = a + b",
          "    jawapan = input(\"Jawapan anda: \")",
          "    if jawapan == jumlah:",
          "        print(\"Tahniah! Jawapan betul.\")",
          "    else:",
          "        print(\"Salah! Jawapannya ialah\", jumlah)",
        ],
        answer: 2,
        lineTraps: {
          "1": "fn-param-vs-arg",
          "3": "fn-input-str-type",
          "6": "fn-quoted-arg-literal",
        },
        explanation:
          "Pada baris 3, `input()` memulangkan rentetan `\"7\"` (`str`), menyebabkan perbandingan `\"7\" == 7` pada baris 4 sentiasa `False` (ralat logik). Baris 3 mesti ditulis `jawapan = int(input(\"Jawapan anda: \"))` supaya `jawapan` menyimpan integer. Menukar baris 4 kepada `int(jawapan) == jumlah` juga membetulkan perbandingan, tetapi `jawapan` masih menyimpan rentetan.",
      },
      {
        id: "f3-4.2.5-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Aktiviti 4.12 buku teks, pengatur cara mahu mencetak simbol yang dimasukkan pengguna (contohnya `*`), tetapi atur cara sebaliknya mencetak perkataan `aksara`. Klik baris yang mempunyai ralat argumen.",
        lines: [
          "def bilangturun(simbol):",
          "    for i in range(3, 0, -1):",
          "        print(simbol * i)",
          "",
          "aksara = input(\"Masukkan satu simbol: \")",
          "bilangturun(\"aksara\")",
        ],
        answer: 5,
        lineTraps: {
          "0": "fn-param-vs-arg",
          "2": "fn-param-mismatch",
          "4": "fn-input-str-type",
        },
        explanation:
          "Baris 6 menulis `bilangturun(\"aksara\")` dengan tanda petik, lalu menghantar rentetan literal `\"aksara\"` dan bukannya nilai pemboleh ubah `aksara`. Ia mesti dipanggil sebagai `bilangturun(aksara)`.",
      },
      {
        id: "f3-4.2.5-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Perhatikan function `banding(x, y)` (Aktiviti 4.12). Apabila diuji dengan `banding(10, 4)`, ralat `UnboundLocalError: local variable 'kecil' referenced before assignment` berlaku. Klik baris dalam cabang `if` yang tidak lengkap.",
        lines: [
          "def banding(x, y):",
          "    if x > y:",
          "        besar = x",
          "    else:",
          "        besar = y",
          "        kecil = x",
          "    return kecil, besar",
        ],
        answer: 2,
        lineTraps: {
          "1": "fn-def-syntax",
          "4": "fn-multi-return-order",
          "6": "fn-unbound-branch",
        },
        explanation:
          "Apabila `x > y` bernilai `True` (contoh `10 > 4`), cabang `if` pada baris 3 hanya menetapkan `besar = x` tetapi terlupa menetapkan `kecil = y`, menyebabkan `return kecil, besar` gagal menemui nilai `kecil`. Ralat dilaporkan pada baris `return`, tetapi puncanya ialah cabang `if` itu: setiap pemboleh ubah yang dipulangkan mesti diberi nilai dalam setiap cabang.",
      },
      {
        id: "f3-4.2.5-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Function `kira_luas_segitiga` sepatutnya memulangkan nilai luas supaya `jumlah = kira_luas_segitiga(10, 6) + 5` dapat dikira, tetapi `TypeError` berlaku kerana `None + 5`. Klik baris dalam function yang silap.",
        lines: [
          "def kira_luas_segitiga(tapak, tinggi):",
          "    luas = 0.5 * tapak * tinggi",
          "    print(luas)",
          "",
          "jumlah = kira_luas_segitiga(10, 6) + 5",
          "print(jumlah)",
        ],
        answer: 2,
        lineTraps: {
          "0": "fn-def-syntax",
          "1": "fn-param-vs-arg",
          "4": "fn-param-vs-arg",
        },
        explanation:
          "Baris 3 hanya menggunakan `print(luas)` tanpa `return luas`, menyebabkan subatur cara memulangkan `None`. `None + 5` mencetuskan `TypeError`; baris 3 sepatutnya `return luas`.",
      },
      {
        id: "f3-4.2.5-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mengandungi **ralat sintaks** dalam takrifan procedure di bawah.",
        lines: [
          "def papar_markah(nama, skor)",
          "    if skor >= 80:",
          "        print(nama, \"Cemerlang\")",
          "    else:",
          "        print(nama, \"Baik\")",
        ],
        answer: 0,
        lineTraps: {
          "1": "fn-def-syntax",
          "2": "fn-quoted-arg-literal",
          "3": "fn-def-syntax",
        },
        explanation:
          "Kepala takrifan `def papar_markah(nama, skor)` pada baris 1 tertinggal titik bertindih `:` pada hujung baris (`SyntaxError`).",
      },
      {
        id: "f3-4.2.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengikut amalan pengujian atur cara modular dalam buku teks, bilakah setiap `function` dan `procedure` patut diuji?",
        options: [
          {
            id: "a",
            text: "Secara berasingan sebaik sahaja setiap subatur cara siap ditulis, sebelum digabungkan.",
          },
          {
            id: "b",
            text: "Hanya selepas kesemua beratus-ratus baris atur cara utama siap digabungkan sepenuhnya.",
            misconception: "fn-modular-testing",
          },
          {
            id: "c",
            text: "Tidak perlu diuji jika tiada ralat sintaks berwarna merah dipaparkan oleh IDLE semasa menaip.",
            misconception: "fn-modular-testing",
          },
          {
            id: "d",
            text: "Hanya procedure yang perlu diuji, kerana function yang memulangkan nilai sentiasa bebas ralat.",
            misconception: "fn-modular-testing",
          },
        ],
        answer: "a",
        explanation:
          "Pengujian unit secara modular (seperti memanggil `print(nama_fungsi(2, 3))` secara berasingan) memudahkan pengatur cara mengesan punca sebenar ralat sebelum integrasi.",
      },
      {
        id: "f3-4.2.5-q09",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Apakah jenis ralat apabila atur cara kuiz tambah berjalan lancar tanpa mesej ralat Python, tetapi memaparkan `Salah!` walaupun pengguna menaip jawapan matematik yang betul akibat tiada fungsi `int()`?",
        options: [
          { id: "a", text: "Ralat sintaks", misconception: "fn-def-syntax" },
          { id: "b", text: "Ralat masa larian", misconception: "fn-zero-division" },
          { id: "c", text: "Ralat logik" },
          { id: "d", text: "Ralat perkakasan", misconception: "fn-modular-testing" },
        ],
        answer: "c",
        explanation:
          "Atur cara berjaya dilaksanakan dari mula hingga tamat tanpa terhenti, namun menghasilkan output yang tidak menepati kehendak sebenar akibat perbandingan `str == int` yang bernilai `False` — ini ialah ralat logik.",
      },
      {
        id: "f3-4.2.5-q10",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Bagaimanakah cara terbaik mengelakkan `ZeroDivisionError` di dalam `def kira_purata(senaraiNo):` apabila `senaraiNo` mungkin kosong?",
        options: [
          {
            id: "a",
            text: "Menyemak `if len(senaraiNo) > 0:` sebelum pembahagian dilakukan.",
          },
          {
            id: "b",
            text: "Menukar fungsi `len(senaraiNo)` kepada `max(senaraiNo)` dalam pembahagian.",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "c",
            text: "Membuang pernyataan `return` daripada function tersebut.",
            misconception: "fn-missing-return",
          },
          {
            id: "d",
            text: "Meletakkan tanda petik pada `\"senaraiNo\"` semasa memanggil `sum()`.",
            misconception: "fn-quoted-arg-literal",
          },
        ],
        answer: "a",
        explanation:
          "Struktur kawalan pilihan `if bilangan > 0:` memastikan pembahagian hanya dijalankan apabila terdapat sekurang-kurangnya satu nombor dalam senarai.",
      },
      {
        id: "f3-4.2.5-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Selepas ralat pada Contoh 4.16 dibaiki menjadi kod di bawah, apakah output yang dicetak?",
        code: "def kira_Isipadu_piramid(sisi, tinggi):\n    isipadu = (1/3) * (sisi * sisi) * tinggi\n    return isipadu\n\nprint(round(kira_Isipadu_piramid(6, 5), 1))",
        options: [
          { id: "a", text: "`60.0`" },
          { id: "b", text: "`180.0`", misconception: "fn-param-vs-arg" },
          { id: "c", text: "`10.0`", misconception: "fn-param-vs-arg" },
          { id: "d", text: "`None`", misconception: "fn-missing-return" },
        ],
        answer: "a",
        explanation:
          "`(1/3) * (6 * 6) * 5 = (1/3) * 36 * 5 = 12 * 5 = 60.0`.",
      },
      {
        id: "f3-4.2.5-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah istilah bagi **ralat pengaturcaraan** dan bagi **proses menjejaki ralat** itu?",
        options: [
          { id: "a", text: "Ralat: nyahpepijat; menjejaki ralat: pepijat" },
          { id: "b", text: "Ralat: pepijat; menjejaki ralat: pengekodan" },
          { id: "c", text: "Ralat: sintaks; menjejaki ralat: dokumentasi" },
          { id: "d", text: "Ralat: pepijat; menjejaki ralat: nyahpepijat" },
        ],
        answer: "d",
        explanation: "Ralat pengaturcaraan dinamakan pepijat (bugs). Proses menjejaki ralat disebut nyahpepijat (debugging).",
      },
      {
        id: "f3-4.2.5-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Atur cara jualan tiket Hafiz sudah siap ditulis. Mengapakah dia masih perlu menguji dan membaiki ralat?",
        options: [
          { id: "a", text: "Atur cara yang diuji tidak memerlukan input lagi" },
          { id: "b", text: "Atur cara yang baik mesti bebas ralat" },
          { id: "c", text: "Pengujian menggantikan fasa analisis masalah", misconception: "fn-modular-testing" },
          { id: "d", text: "Python hanya menjalankan atur cara yang ada dokumentasi" },
        ],
        answer: "b",
        explanation: "Menguji dan membaiki ralat ialah satu fasa penting dalam pembangunan atur cara kerana atur cara yang baik harus bebas ralat.",
      },
      {
        id: "f3-4.2.5-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah **tiga kategori** ralat dalam pengaturcaraan?",
        options: [
          { id: "a", text: "Ralat sintaks, ralat parameter dan ralat argumen", misconception: "fn-param-vs-arg" },
          { id: "b", text: "Ralat input, ralat proses dan ralat output data" },
          { id: "c", text: "Ralat logik, ralat carta alir dan ralat pseudokod" },
          { id: "d", text: "Ralat sintaks, ralat masa larian dan ralat logik" },
        ],
        answer: "d",
        explanation: "Ralat dibahagikan kepada ralat sintaks (syntax error), ralat masa larian (runtime error) dan ralat logik (logic error).",
      },
      {
        id: "f3-4.2.5-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Seperti bahasa Melayu, bahasa pengaturcaraan mempunyai **tatabahasa, hukum dan peraturan** yang mengawal cara penggunaannya. Apakah istilah bagi set peraturan ini?",
        options: [
          { id: "a", text: "Sintaks" },
          { id: "b", text: "Algoritma" },
          { id: "c", text: "Argumen", misconception: "fn-param-vs-arg" },
          { id: "d", text: "Pseudokod" },
        ],
        answer: "a",
        explanation: "Sintaks ialah set tatabahasa, hukum dan peraturan sesuatu bahasa pengaturcaraan. Kod yang melanggarnya menghasilkan ralat sintaks.",
      },
      {
        id: "f3-4.2.5-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mengandungi **ralat sintaks** dalam atur cara resit ini.",
        lines: [
          "def papar_resit(jumlah):",
          "    print(\"RESIT\")",
          "    print \"Jumlah: RM\", jumlah",
          "    print(\"Terima kasih\")",
          "papar_resit(25)",
        ],
        answer: 2,
        explanation: "Data yang dicetak oleh `print` mesti berada dalam tanda kurungan: `print(\"Jumlah: RM\", jumlah)`. Tanpa kurungan, baris itu tidak menepati peraturan Python.",
      },
      {
        id: "f3-4.2.5-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang berlaku apabila penterjemah Python menemui baris kod yang mempunyai **ralat sintaks**?",
        options: [
          { id: "a", text: "Baris itu dilangkau dan baris yang seterusnya terus dilaksanakan" },
          { id: "b", text: "Baris itu dibaiki secara automatik tanpa sebarang mesej ralat" },
          { id: "c", text: "Atur cara terhenti dan mesej ralat dipaparkan" },
          { id: "d", text: "Atur cara terus berjalan hingga tamat tetapi memberi output salah" },
        ],
        answer: "c",
        explanation: "Penterjemah tidak memahami baris yang melanggar sintaks. Atur cara terhenti dan mesej ralat menunjukkan baris yang bermasalah. Output salah tanpa henti pula ialah tanda ralat logik.",
      },
      {
        id: "f3-4.2.5-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Dua murid menguji function `tiga_kali` dengan cara yang berlainan. Apakah output kedua-dua cara?",
        code: "def tiga_kali(n):\n    return n * 3\n\n# Cara A\nh = tiga_kali(5)\nprint(h)\n\n# Cara B\nprint(tiga_kali(5))",
        options: [
          { id: "a", text: "Cara A mencetak 15; Cara B mencetak `None`", misconception: "fn-missing-return" },
          { id: "b", text: "Cara A mencetak `h`; Cara B mencetak 15" },
          { id: "c", text: "Kedua-dua cara mencetak 15" },
          { id: "d", text: "Kedua-dua cara mencetak 5 sahaja" },
        ],
        answer: "c",
        explanation: "Cara A menyimpan nilai yang dipulangkan dalam `h` sebelum mencetaknya. Cara B terus mencetak nilai yang dipulangkan. Kedua-duanya menguji function yang sama dan memberi 15.",
      },
      {
        id: "f3-4.2.5-q19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara Devi mengandungi function `kira_luas` yang mempunyai ralat. Urutan semakan manakah yang **tertib**?",
        options: [
          { id: "a", text: "Uji function → baiki ralatnya → uji atur cara utama → uji panggilan function" },
          { id: "b", text: "Uji atur cara utama → uji panggilan function → uji function → baiki ralatnya", misconception: "fn-modular-testing" },
          { id: "c", text: "Baiki ralatnya → uji panggilan function → uji function → uji atur cara utama", misconception: "fn-modular-testing" },
          { id: "d", text: "Uji panggilan function → uji function → uji atur cara utama → baiki ralatnya", misconception: "fn-modular-testing" },
        ],
        answer: "a",
        explanation: "Function diuji dan dibaiki dahulu sehingga bebas ralat. Selepas itu barulah atur cara utama diuji, dan akhir sekali pernyataan yang memanggil function.",
      },
      {
        id: "f3-4.2.5-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sintaks atur cara Kavita betul dan atur caranya mula berjalan. Apabila pengguna memasukkan `0`, atur cara **terhenti secara tiba-tiba** dengan mesej ralat. Apakah jenis ralat ini?",
        options: [
          { id: "a", text: "Ralat sintaks" },
          { id: "b", text: "Ralat logik" },
          { id: "c", text: "Ralat dokumentasi" },
          { id: "d", text: "Ralat masa larian" },
        ],
        answer: "d",
        explanation: "Ralat masa larian timbul semasa atur cara sedang dilaksanakan dan menghentikannya secara tiba-tiba. Ralat sintaks dikesan pada baris yang salah tulis, dan ralat logik tidak menghentikan atur cara.",
      },
      {
        id: "f3-4.2.5-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Pelanggan membayar RM50 untuk barang RM35. Atur cara memaparkan `Baki: RM 85` tanpa sebarang mesej ralat, sedangkan baki sebenar ialah RM15. Klik baris yang mengandungi **ralat logik**.",
        lines: [
          "def kira_baki(bayar, harga):",
          "    baki = bayar + harga",
          "    return baki",
          "bayar = 50",
          "harga = 35",
          "print(\"Baki: RM\", kira_baki(bayar, harga))",
        ],
        answer: 1,
        lineTraps: { "2": "fn-operator-slip" },
        explanation: "Baki ialah bayaran tolak harga, jadi baris itu sepatutnya `baki = bayar - harga`. Ralat logik sukar dikesan kerana atur cara tetap berjalan tanpa mesej ralat.",
      },
      {
        id: "f3-4.2.5-q22",
        kind: "bug",
        skill: "debug",
        prompt: "Kod rahsia ialah integer `7`. Walaupun pengguna menaip `7`, atur cara tetap memaparkan `Salah`. Klik baris yang perlu ditukar supaya input dibandingkan sebagai **integer**.",
        lines: [
          "def semak(teka, rahsia):",
          "    if teka == rahsia:",
          "        print(\"Betul\")",
          "    else:",
          "        print(\"Salah\")",
          "rahsia = 7",
          "teka = input(\"Teka nombor: \")",
          "semak(teka, rahsia)",
        ],
        answer: 6,
        explanation: "`input()` memberi data jenis `str`, jadi `\"7\" == 7` bernilai palsu. Tukarkan baris itu kepada `teka = int(input(\"Teka nombor: \"))`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2.6 Gabungan struktur kod arahan dalam penyelesaian masalah
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2.6",
    code: "4.2.6",
    title: "Gabungan Struktur Kod Arahan dalam Penyelesaian Masalah",
    titleMs: "Gabungan Struktur Kod Arahan dalam Penyelesaian Masalah",
    objective:
      "Menghasilkan atur cara gabungan struktur jujukan, pilihan, ulangan, function dan procedure bagi menyelesaikan masalah seharian.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f3-4.2.6-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Contoh 4.19 buku teks (*Peratus Keuntungan dan Kerugian Tarmini*), lengkapkan baris `harga = ...` dalam function `inputPengguna` supaya input harga dipulangkan sebagai nombor perpuluhan.",
        code: "def inputPengguna(mesejInput):\n    print(mesejInput)\n    harga = ______(input())\n    return harga",
        accept: ["float"],
        placeholder: "Fungsi jenis data...",
        traps: [
          { answer: "str", misconception: "fn-input-str-type" },
          { answer: "abs", misconception: "fn-abs-round-profit" },
        ],
        explanation:
          "Harga barangan dalam Ringgit Malaysia melibatkan sen (titik perpuluhan), maka `float(input())` digunakan untuk menukar rentetan input kepada nombor perpuluhan.",
      },
      {
        id: "f3-4.2.6-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam `def kiraPeratus(h1, h2):` (Contoh 4.19), `h1` ialah harga kos dan `h2` ialah harga jualan. Apabila berlaku kerugian (`peratus < 0`), apakah *built-in function* yang digunakan untuk mempositifkan nilai peratus tersebut sebelum dicetak?",
        code: "if peratus > 0:\n    print(\"Keuntungan ialah\", peratus, \"%\")\nelse:\n    print(\"Kerugian ialah\", ___(peratus), \"%\")",
        accept: ["abs"],
        placeholder: "Nama built-in function...",
        traps: [
          { answer: "round", misconception: "fn-abs-round-profit" },
          { answer: "int", misconception: "fn-abs-round-profit" },
          { answer: "max", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "Apabila `h2 < h1`, nilai `peratus` adalah negatif (contoh `-15.0`). Fungsi `abs(peratus)` mempositifkannya menjadi `15.0` supaya ayat `Kerugian ialah 15.0 %` dipaparkan dengan kemas.",
      },
      {
        id: "f3-4.2.6-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak panggilan `kiraPeratus(50, 60)` di bawah (harga kos RM50, harga jualan RM60). Apakah nilai `peratus` yang dicetak?",
        code: "def kiraPeratus(h1, h2):\n    peratus = round(((h2 - h1) / h1) * 100, 2)\n    print(peratus)\n\nkiraPeratus(50, 60)",
        accept: ["20.0", "20"],
        placeholder: "Masukkan nilai peratus...",
        traps: [
          { answer: "16.67", misconception: "fn-abs-round-profit" },
          { answer: "10", misconception: "fn-abs-round-profit" },
          { answer: "-20.0", misconception: "fn-abs-round-profit" },
        ],
        explanation:
          "`((60 - 50) / 50) * 100 = (10 / 50) * 100 = 0.2 * 100 = 20.0`.",
      },
      {
        id: "f3-4.2.6-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak atur cara semakan BMI modular di bawah apabila berat `45` kg dan tinggi `1.5` m dihantar. Apakah output yang dicetak?",
        code: "def kira_bmi(berat, tinggi):\n    return round(berat / (tinggi ** 2), 1)\n\ndef status_bmi(nilai):\n    if nilai < 18.5:\n        print(\"Kurang berat\")\n    elif nilai < 25.0:\n        print(\"Normal\")\n    else:\n        print(\"Lebih berat\")\n\nb = kira_bmi(45, 1.5)\nstatus_bmi(b)",
        accept: ["Normal"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "20.0", misconception: "fn-vs-proc-return" },
          { answer: "Kurang berat", misconception: "fn-modular-testing" },
          { answer: "Lebih berat", misconception: "fn-modular-testing" },
        ],
        explanation:
          "`45 / (1.5 ** 2) = 45 / 2.25 = 20.0`. Dalam `status_bmi(20.0)`, `20.0 < 18.5` ialah `False`, manakala `20.0 < 25.0` ialah `True`, lalu mencetak `Normal`.",
      },
      {
        id: "f3-4.2.6-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak gabungan gelung `for`, `if` dan `function` bagi mengira jumlah mata lulus (>= 50) di bawah. Nyatakan output akhirnya.",
        code: "def lulus(m):\n    if m >= 50:\n        return 1\n    else:\n        return 0\n\nsen = [42, 65, 80, 49, 50]\nbil_lulus = 0\nfor skor in sen:\n    bil_lulus = bil_lulus + lulus(skor)\nprint(bil_lulus)",
        accept: ["3"],
        placeholder: "Masukkan bilangan...",
        traps: [
          { answer: "2", misconception: "fn-modular-testing" },
          { answer: "5", misconception: "fn-modular-testing" },
          { answer: "195", misconception: "fn-vs-proc-return" },
        ],
        explanation:
          "Markah yang memenuhi `m >= 50` ialah `65`, `80` dan `50` (setiap satu memulangkan `1`), maka `bil_lulus` ialah `3`.",
      },
      {
        id: "f3-4.2.6-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan syarat pada atur cara utama Contoh 4.19 bagi mengesan situasi tiada keuntungan mahupun kerugian (harga kos sama dengan harga jualan).",
        code: "h1 = inputPengguna(\"Masukkan harga kos RM:\")\nh2 = inputPengguna(\"Masukkan harga jualan RM:\")\nif ________:\n    print(\"Tiada keuntungan\")\nelse:\n    kiraPeratus(h1, h2)",
        accept: ["h1 == h2", "h2 == h1", "(h1 == h2)", "(h2 == h1)"],
        placeholder: "Tulis syarat perbandingan...",
        traps: [
          { answer: "h1 = h2", misconception: "fn-def-syntax" },
          { answer: "h1 > h2", misconception: "fn-abs-round-profit" },
        ],
        explanation:
          "Operator perbandingan kesamaan `h1 == h2` (atau `(h1 == h2)` berkurungan) menyemak sama ada harga kos dan harga jualan adalah sama sebelum memanggil `kiraPeratus(h1, h2)`.",
      },
      {
        id: "f3-4.2.6-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan aliran kerja pembangunan atur cara dalam Rajah 4.61 buku teks (Contoh 4.19), urutan manakah yang diamalkan oleh pengatur cara yang baik?",
        options: [
          {
            id: "a",
            text: "Bina dan uji function `inputPengguna` → bina dan uji procedure `kiraPeratus` → bina dan uji kod atur cara utama.",
          },
          {
            id: "b",
            text: "Tulis kod atur cara utama dahulu dan jalankannya tanpa menakrifkan sebarang function atau procedure.",
            misconception: "fn-modular-testing",
          },
          {
            id: "c",
            text: "Gabungkan semua kod tanpa sebarang ujian sehingga pengguna akhir melaporkan ralat.",
            misconception: "fn-modular-testing",
          },
          {
            id: "d",
            text: "Tukar semua function kepada pemalar rentetan supaya tidak perlu menggunakan `def`.",
            misconception: "fn-def-syntax",
          },
        ],
        answer: "a",
        explanation:
          "Rajah 4.61 menunjukkan setiap subatur cara (`inputPengguna`, diikuti `kiraPeratus`) dibina serta diuji secara berasingan dahulu sebelum diintegrasikan ke dalam atur cara utama.",
      },
      {
        id: "f3-4.2.6-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam formula `peratus = round(((h2 - h1) / h1) * 100, 2)`, apakah kesilapan logik yang berlaku jika pengatur cara tersilap menulis pembawah sebagai `h2` iaitu `((h2 - h1) / h2) * 100`?",
        options: [
          {
            id: "a",
            text: "Peratus untung atau rugi dikira berdasarkan harga jualan dan bukannya harga kos asal barangan.",
          },
          {
            id: "b",
            text: "Python akan mencetuskan `SyntaxError` kerana `h2` tidak boleh berada selepas tanda `/`.",
            misconception: "fn-def-syntax",
          },
          {
            id: "c",
            text: "Fungsi `round()` akan memadamkan semua tempat perpuluhan.",
            misconception: "fn-abs-round-profit",
          },
          {
            id: "d",
            text: "Nilai `h1` dan `h2` bertukar menjadi rentetan teks.",
            misconception: "fn-input-str-type",
          },
        ],
        answer: "a",
        explanation:
          "Secara matematik, peratus keuntungan atau kerugian mesti dibahagikan dengan harga kos asal (`h1`), bukannya harga jualan (`h2`).",
      },
      {
        id: "f3-4.2.6-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output penuh apabila atur cara di bawah dilaksanakan?",
        code: "def kira_diskaun(harga):\n    if harga >= 100:\n        return harga * 0.9\n    else:\n        return harga\n\nbakul = [120, 50]\njumlah = 0\nfor item in bakul:\n    jumlah = jumlah + kira_diskaun(item)\nprint(int(jumlah))",
        options: [
          { id: "a", text: "`158`" },
          { id: "b", text: "`170`", misconception: "fn-modular-testing" },
          { id: "c", text: "`153`", misconception: "fn-modular-testing" },
          { id: "d", text: "`108`", misconception: "fn-modular-testing" },
        ],
        answer: "a",
        explanation:
          "Item pertama `120 >= 100` mendapat diskaun 10%: `120 * 0.9 = 108.0`. Item kedua `50 < 100` kekal `50`. Jumlah = `108.0 + 50 = 158.0`, dicetak sebagai `158`.",
      },
      {
        id: "f3-4.2.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi lengkapkan *procedure* `kiraPeratus(h1, h2)` dalam Contoh 4.19 buku teks.",
        steps: [
          { id: "s1", text: "def kiraPeratus(h1, h2):" },
          { id: "s2", text: "    peratus = round(((h2 - h1) / h1) * 100, 2)" },
          { id: "s3", text: "    if peratus > 0:" },
          { id: "s4", text: "        print(\"Keuntungan ialah\", peratus, \"%\")" },
          { id: "s5", text: "    else:" },
          { id: "s6", text: "        print(\"Kerugian ialah\", abs(peratus), \"%\")" },
        ],
        misconception: "fn-abs-round-profit",
        explanation:
          "Procedure mengira `peratus` dibundarkan kepada 2 tempat perpuluhan, menyemak `if peratus > 0:` untuk keuntungan, dan menggunakan `abs(peratus)` pada cabang `else:` untuk kerugian.",
      },
      {
        id: "f3-4.2.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun atur cara utama *Peratus Keuntungan dan Kerugian* supaya ia memanggil `inputPengguna` dua kali dan membuat keputusan dengan betul.",
        steps: [
          { id: "s1", text: "h1 = inputPengguna(\"Masukkan harga kos RM:\")" },
          { id: "s2", text: "h2 = inputPengguna(\"Masukkan harga jualan RM:\")" },
          { id: "s3", text: "if h1 == h2:" },
          { id: "s4", text: "    print(\"Tiada keuntungan\")" },
          { id: "s5", text: "else:" },
          { id: "s6", text: "    kiraPeratus(h1, h2)" },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5", "s6"]],
        misconception: "fn-vs-proc-return",
        explanation:
          "Atur cara utama mendapatkan `h1` dan `h2` melalui function `inputPengguna()` (tertib dua baris input ini boleh ditukar kerana setiap gesaan menamakan harganya), menyemak kes `h1 == h2`, dan jika berbeza memanggil procedure `kiraPeratus(h1, h2)`.",
      },
      {
        id: "f3-4.2.6-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Encik Ismail menyelenggara atur cara yang ditulis oleh orang lain. Apakah kelebihan atur cara itu disusun secara sistematik, logik dan **bermodular**?",
        options: [
          { id: "a", text: "Atur cara itu tidak perlu diuji selepas diubah", misconception: "fn-modular-testing" },
          { id: "b", text: "Tugasan setiap modul mudah dikenal pasti" },
          { id: "c", text: "Semua ralat dalam atur cara dibaiki secara automatik" },
          { id: "d", text: "Function boleh digunakan tanpa ditakrifkan dahulu", misconception: "fn-def-syntax" },
        ],
        answer: "b",
        explanation: "Struktur yang sistematik, logik dan bermodular memudahkan pengatur cara dan penyenggara mengenal pasti tugasan setiap struktur atau modul.",
      },
      {
        id: "f3-4.2.6-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Siva memecahkan masalah bil air kepada tiga bahagian kecil: dapatkan bacaan meter, kira bayaran, dan paparkan bil. Apakah teknik dan fasa yang terlibat?",
        options: [
          { id: "a", text: "Teknik leraian, fasa pengujian dan penyahpepijatan" },
          { id: "b", text: "Teknik pengecaman corak, fasa dokumentasi" },
          { id: "c", text: "Teknik pengecaman corak, fasa menganalisis masalah" },
          { id: "d", text: "Teknik leraian, fasa menganalisis masalah" },
        ],
        answer: "d",
        explanation: "Dalam fasa menganalisis masalah, teknik leraian memecahkan masalah kepada bahagian kecil seperti input, proses dan output yang lebih mudah diuruskan.",
      },
      {
        id: "f3-4.2.6-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Semasa fasa reka bentuk, Tarmini mencari **corak** dalam dua rumus di bawah. Corak manakah yang betul?",
        code: "% keuntungan = (Harga Jualan - Harga Kos) / Harga Kos x 100\n% kerugian   = (Harga Kos - Harga Jualan) / Harga Kos x 100",
        options: [
          { id: "a", text: "Kedua-dua rumus membahagi beza harga dengan harga jualan" },
          { id: "b", text: "Kedua-dua rumus memerlukan harga kos dan harga jualan" },
          { id: "c", text: "Rumus keuntungan memerlukan satu input, rumus kerugian dua input" },
          { id: "d", text: "Rumus kerugian tidak perlu didarab dengan 100" },
        ],
        answer: "b",
        explanation: "Kedua-dua pengiraan menggunakan input yang sama (harga kos dan harga jualan) dan dibahagi dengan harga kos. Corak ini membolehkan satu procedure sahaja digunakan untuk kedua-duanya.",
      },
      {
        id: "f3-4.2.6-q15",
        kind: "order",
        skill: "apply",
        prompt: "Mei Hua mahu membina atur cara mengira peratus kehadiran. Susun kerjanya dari awal hingga akhir.",
        steps: [
          { id: "s1", text: "Leraikan masalah kepada bahagian input, proses dan output" },
          { id: "s2", text: "Sediakan algoritma bagi penyelesaian masalah itu" },
          { id: "s3", text: "Terjemahkan algoritma kepada pseudokod atau carta alir" },
          { id: "s4", text: "Kodkan function dan procedure, kemudian uji sehingga bebas ralat" },
          { id: "s5", text: "Kodkan atur cara utama yang memanggil subatur cara itu" },
          { id: "s6", text: "Uji atur cara lengkap dengan beberapa set data" },
        ],
        misconception: "fn-modular-testing",
        explanation: "Algoritma disediakan selepas analisis, kemudian diterjemahkan kepada pseudokod atau carta alir. Semasa pengekodan, subatur cara dibina dan diuji sebelum atur cara utama.",
      },
      {
        id: "f3-4.2.6-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam atur cara tempahan bas, proses manakah yang patut dijadikan **function** atau **procedure** supaya penyelesaian lebih mudah dan bermodular?",
        options: [
          { id: "a", text: "Memaparkan mesej alu-aluan di awal atur cara, berlaku sekali" },
          { id: "b", text: "Mengumpukkan nilai awal 0 kepada `jumlah`, berlaku sekali" },
          { id: "c", text: "Meminta dan menyemak nombor tempat duduk, berlaku 8 kali" },
          { id: "d", text: "Memaparkan mesej terima kasih sebelum tamat, berlaku sekali" },
        ],
        answer: "c",
        explanation: "Proses yang berulang perlu dijadikan function atau procedure supaya kodnya ditulis sekali sahaja dan dipanggil apabila diperlukan.",
      },
      {
        id: "f3-4.2.6-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Anda akan mengekod function `kira_diskaun(harga)`. Apakah yang harus ditentukan **sebelum** mengekodnya?",
        options: [
          { id: "a", text: "Jenis data input, proses dan output function itu" },
          { id: "b", text: "Kod atur cara utama yang lengkap dan bebas ralat", misconception: "fn-modular-testing" },
          { id: "c", text: "Mesej ralat yang akan dipaparkan oleh penterjemah" },
          { id: "d", text: "Nama built-in function yang akan ditukar namanya", misconception: "fn-builtin-vs-user" },
        ],
        answer: "a",
        explanation: "Tentukan jenis data input yang diterima oleh parameter, proses dan outputnya dahulu. Contohnya, `harga` jenis float, proses mengira diskaun, dan output ialah nilai diskaun.",
      },
      {
        id: "f3-4.2.6-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Set data ujian manakah yang menjadikan pengujian procedure di bawah **paling lengkap**?",
        code: "def semak_suhu(s):\n    if s > 0:\n        print(\"Atas takat beku\")\n    elif s == 0:\n        print(\"Takat beku\")\n    else:\n        print(\"Bawah takat beku\")",
        options: [
          { id: "a", text: "5, 0 dan -4" },
          { id: "b", text: "5, 9 dan 12" },
          { id: "c", text: "0, 0 dan 0" },
          { id: "d", text: "-4, -8 dan -9" },
        ],
        answer: "a",
        explanation: "Procedure perlu diuji dengan pelbagai situasi yang berlainan. Set `5, 0, -4` menguji ketiga-tiga cabang: panas, takat beku dan sejuk. Set lain hanya menguji satu cabang.",
      },
      {
        id: "f3-4.2.6-q19",
        kind: "input",
        skill: "trace",
        prompt: "Atur cara di bawah mengira jumlah harga tiket satu keluarga. Apakah outputnya?",
        code: "def harga_tiket(umur):\n    if umur < 13:\n        return 5\n    else:\n        return 10\n\njumlah = 0\nfor u in [8, 40, 12, 35]:\n    jumlah = jumlah + harga_tiket(u)\nprint(jumlah)",
        accept: ["30"],
        inputMode: "numeric",
        explanation: "Umur 8 dan 12 kurang daripada 13, jadi RM5 setiap satu. Umur 40 dan 35 ialah RM10 setiap satu. Jumlah: 5 + 10 + 5 + 10 = 30.",
      },
      {
        id: "f3-4.2.6-q20",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan kata kunci supaya atur cara diskaun ini **boleh digunakan berulang kali** selagi pengguna menaip `Y`.",
        code: "ulang = \"Y\"\n_____ ulang == \"Y\":\n    harga = float(input(\"Harga: \"))\n    print(\"Diskaun:\", harga * 0.1)\n    ulang = input(\"Teruskan? [Y/T] \")",
        accept: ["while"],
        caseSensitive: true,
        explanation: "Keseluruhan kod diletakkan dalam gelung `while` supaya atur cara dapat digunakan berulang kali tanpa dilaksanakan semula. Dengan `if`, kod hanya berjalan sekali.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4.2 Cabaran Penguasaan Bab 4.2: Function dan Procedure Python (Boss)
  // -------------------------------------------------------------------------
  {
    id: "f3-4.2",
    code: "4.2",
    title: "Cabaran Penguasaan: Function dan Procedure Python",
    titleMs: "Cabaran Penguasaan: Function dan Procedure Python",
    objective:
      "Menguasai sepenuhnya konsep, sintaks, penjejakan, penyahpepijatan serta gabungan struktur kod arahan melibatkan function dan procedure Python.",
    game: "escape-room",
    boss: true,
    draw: 9,
    items: [
      {
        id: "f3-4.2-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan setiap panggilan atau takrifan berikut kepada Built-in Function, User-defined Function atau Procedure.",
        buckets: [
          { id: "bi", label: "Built-in Function" },
          { id: "udf", label: "User-defined Function" },
          { id: "proc", label: "Procedure" },
        ],
        cards: [
          {
            id: "c1",
            text: "`sum(markah)` dan `round(purata, 2)` daripada pustaka Python",
            bucket: "bi",
            misconception: "fn-builtin-vs-user",
          },
          {
            id: "c2",
            text: "`def kira_faedah(pokok, kadar): return pokok * kadar`",
            bucket: "udf",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c3",
            text: "`def papar_menu(): print(\"1. Tambah  2. Keluar\")` (tiada return)",
            bucket: "proc",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "c4",
            text: "`abs(peratus)` dan `min(senarai_masa)`",
            bucket: "bi",
            misconception: "fn-builtin-vs-user",
          },
        ],
        explanation:
          "`sum`, `round`, `abs` dan `min` ialah built-in function Python; subatur cara `def` yang memulangkan nilai dengan `return` ialah user-defined function; subatur cara `def` tanpa `return` ialah procedure.",
      },
      {
        id: "f3-4.2-b02",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak kod Python di bawah dan nyatakan output akhirnya.",
        code: "skors = [64, 92, 75, 81]\nbeza = max(skors) - min(skors)\nprint(beza + skors.index(92))",
        accept: ["29"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "28", misconception: "fn-builtin-vs-user" },
          { answer: "30", misconception: "fn-builtin-vs-user" },
        ],
        explanation:
          "`max(skors) - min(skors) = 92 - 64 = 28`. Indeks bagi `92` dalam senarai ialah `1`. Maka `28 + 1 = 29`.",
      },
      {
        id: "f3-4.2-b03",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak function yang memulangkan dua nilai ini dan taip output yang dicetak.",
        code: "def tukar_tertib(a, b):\n    return b * 2, a + 3\n\nx, y = tukar_tertib(5, 2)\nprint(x - y)",
        accept: ["-4"],
        placeholder: "Masukkan output...",
        traps: [
          { answer: "4", misconception: "fn-multi-return-order" },
          { answer: "5", misconception: "fn-param-vs-arg" },
        ],
        explanation:
          "`a` menerima 5 dan `b` menerima 2. Nilai pertama yang dipulangkan, `b * 2 = 2 * 2 = 4`, disimpan dalam `x`, manakala nilai kedua, `a + 3 = 5 + 3 = 8`, disimpan dalam `y`. Maka `x - y = 4 - 8 = -4`. Jika tertib nilai pulangan diterbalikkan, jawapannya menjadi `4`.",
      },
      {
        id: "f3-4.2-b04",
        kind: "input",
        skill: "trace",
        prompt:
          "Tarmini membeli sepasang kasut pada harga kos RM80 (`h1 = 80`) dan menjualnya pada harga RM68 (`h2 = 68`). Apakah nilai nombor yang dicetak oleh `abs(round(((h2 - h1) / h1) * 100, 2))`?",
        accept: ["15.0", "15"],
        placeholder: "Masukkan peratus kerugian...",
        traps: [
          { answer: "-15.0", misconception: "fn-abs-round-profit" },
          { answer: "17.65", misconception: "fn-abs-round-profit" },
          { answer: "12", misconception: "fn-abs-round-profit" },
        ],
        explanation:
          "`((68 - 80) / 80) * 100 = (-12 / 80) * 100 = -15.0`. Fungsi `abs(-15.0)` mempositifkannya kepada `15.0`.",
      },
      {
        id: "f3-4.2-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pengatur cara mahu mengira purata markah menggunakan *function* `purata_senarai`, tetapi panggilan `print(purata_senarai(data) + 10)` mencetuskan `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. Klik baris punca pepijat tersebut.",
        lines: [
          "def purata_senarai(sen):",
          "    if len(sen) > 0:",
          "        p = sum(sen) / len(sen)",
          "        print(p)",
          "",
          "data = [70, 80, 90]",
          "print(purata_senarai(data) + 10)",
        ],
        answer: 3,
        lineTraps: {
          "1": "fn-zero-division",
          "2": "fn-builtin-vs-user",
          "6": "fn-param-vs-arg",
        },
        explanation:
          "Baris 4 menggunakan `print(p)` dan bukannya `return p`, menyebabkan `purata_senarai(data)` memulangkan `None` lalu gagal ditambah dengan `10`.",
      },
      {
        id: "f3-4.2-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang menyebabkan ralat `NameError` apabila kod di bawah dijalankan.",
        lines: [
          "def kira_perimeter(panjang, lebar):",
          "    perimeter = 2 * (p + l)",
          "    return perimeter",
          "",
          "print(kira_perimeter(8, 5))",
        ],
        answer: 1,
        lineTraps: {
          "0": "fn-param-mismatch",
          "2": "fn-missing-return",
          "4": "fn-param-vs-arg",
        },
        explanation:
          "Parameter yang ditakrifkan pada baris 1 ialah `(panjang, lebar)`, tetapi baris 2 merujuk pemboleh ubah `p` dan `l` yang tidak wujud, lalu mencetuskan `NameError: name 'p' is not defined`. Baris 2 sepatutnya `perimeter = 2 * (panjang + lebar)`.",
      },
      {
        id: "f3-4.2-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod berikut untuk membina atur cara modular yang menukar suhu Celsius ke Fahrenheit menggunakan `function` dan mencetak keputusannya. Takrifkan function dahulu sebelum atur cara utama.",
        steps: [
          { id: "s1", text: "def tukar_fahrenheit(celsius):" },
          { id: "s2", text: "    f = (celsius * 1.8) + 32" },
          { id: "s3", text: "    return round(f, 1)" },
          { id: "s4", text: "suhu_c = float(input(\"Suhu Celsius: \"))" },
          { id: "s5", text: "suhu_f = tukar_fahrenheit(suhu_c)" },
          { id: "s6", text: "print(\"Suhu Fahrenheit:\", suhu_f)" },
        ],
        misconception: "fn-def-syntax",
        explanation:
          "Takrifkan function `tukar_fahrenheit(celsius)` dengan `return round(f, 1)` terlebih dahulu, kemudian baca `float(input(...))`, panggil function dan cetak hasilnya.",
      },
      {
        id: "f3-4.2-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih **semua** pernyataan yang betul tentang penulisan dan pengujian `function` serta `procedure` dalam Python.",
        options: [
          {
            id: "a",
            text: "Setiap function dan procedure patut diuji secara berasingan sebelum digabungkan ke dalam atur cara utama.",
          },
          {
            id: "b",
            text: "Sebuah function dalam Python boleh memulangkan lebih daripada satu nilai menggunakan koma pada pernyataan `return`.",
          },
          {
            id: "c",
            text: "Procedure dalam Python wajib bermula dengan kata kunci `proc` dan bukannya `def`.",
            misconception: "fn-def-syntax",
          },
          {
            id: "d",
            text: "Menghantar argumen `kira(\"x\")` menghantar rentetan huruf `\"x\"` dan bukannya nilai pemboleh ubah `x`.",
          },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Dalam Python, kedua-dua function dan procedure menggunakan `def` (tiada kata kunci `proc`); pengujian modular berasingan, pulangan berbilang nilai melalui koma, dan perbezaan `\"x\"` berbanding `x` adalah benar.",
      },
      {
        id: "f3-4.2-b09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output yang dipaparkan oleh atur cara berikut?",
        code: "def mata_ganjaran(belanja):\n    if belanja >= 200:\n        return 30\n    elif belanja >= 100:\n        return 10\n    else:\n        return 0\n\nsen_resit = [85, 150, 220]\njumlah_mata = 0\nfor r in sen_resit:\n    jumlah_mata = jumlah_mata + mata_ganjaran(r)\nprint(jumlah_mata)",
        options: [
          { id: "a", text: "`40`" },
          { id: "b", text: "`50`", misconception: "fn-modular-testing" },
          { id: "c", text: "`30`", misconception: "fn-modular-testing" },
          { id: "d", text: "`455`", misconception: "fn-vs-proc-return" },
        ],
        answer: "a",
        explanation:
          "`mata_ganjaran(85)` → `0`, `mata_ganjaran(150)` → `10`, `mata_ganjaran(220)` → `30`. Jumlah mata = `0 + 10 + 30 = 40`.",
      },
      {
        id: "f3-4.2-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah panggilan `random.randint(1, 10)` terus pada baris pertama fail Python mencetuskan `NameError: name 'random' is not defined`?",
        options: [
          {
            id: "a",
            text: "Kerana modul `random` belum diimport menggunakan pernyataan `import random`.",
          },
          {
            id: "b",
            text: "Kerana `randint` hanya menerima nombor negatif sebagai argumen.",
            misconception: "fn-import-random",
          },
          {
            id: "c",
            text: "Kerana Python 3.6.5 tidak menyokong penjanaan nombor rawak.",
            misconception: "fn-import-random",
          },
          {
            id: "d",
            text: "Kerana `random.randint` ialah sebuah procedure yang tidak memulangkan sebarang nilai.",
            misconception: "fn-vs-proc-return",
          },
        ],
        answer: "a",
        explanation:
          "`random` ialah modul pustaka yang wajib dipanggil dengan `import random` pada bahagian atas kod sebelum fungsinya digunakan.",
      },
      {
        id: "f3-4.2-b11",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Dalam `def semak(n):`, jika `n` ialah nombor genap function memulangkan `\"Genap\"`, tetapi bagi nombor ganjil ia memulangkan `None`. Apakah puncanya?",
        code: "def semak(n):\n    if n % 2 == 0:\n        return \"Genap\"",
        options: [
          {
            id: "a",
            text: "Tiada `return` bagi kes ganjil, maka Python memulangkan nilai lalai `None`.",
          },
          {
            id: "b",
            text: "Operator modulus `%` tidak boleh digunakan di dalam badan sesebuah function.",
            misconception: "fn-def-syntax",
          },
          {
            id: "c",
            text: "Rentetan `\"Genap\"` tidak boleh dipulangkan oleh pernyataan `return` dalam Python.",
            misconception: "fn-vs-proc-return",
          },
          {
            id: "d",
            text: "Parameter `n` wajib dinamakan `nombor` supaya syarat `if` dapat dinilai.",
            misconception: "fn-param-vs-arg",
          },
        ],
        answer: "a",
        explanation:
          "Apabila `n` ganjil (`n % 2 == 0` adalah `False`), pelaksanaan sampai ke penghujung function tanpa menemui sebarang `return`, lalu Python memulangkan `None` secara implisit. Ia dibaiki dengan menambah cabang `else: return \"Ganjil\"`.",
      },
      {
        id: "f3-4.2-b12",
        kind: "sort",
        skill: "analyse",
        prompt: "Kelaskan setiap situasi kepada jenis ralat yang betul.",
        buckets: [
          { id: "s", label: "Ralat sintaks" },
          { id: "m", label: "Ralat masa larian" },
          { id: "l", label: "Ralat logik" },
        ],
        cards: [
          { id: "c1", text: "Tanda `:` tertinggal pada hujung baris `def kira(x)`", bucket: "s", misconception: "fn-def-syntax" },
          { id: "c2", text: "Baris ditulis `print \"Hai\"` tanpa tanda kurungan", bucket: "s" },
          { id: "c3", text: "Atur cara terhenti semasa cuba membahagi dengan sifar", bucket: "m", misconception: "fn-zero-division" },
          { id: "c4", text: "Atur cara berjalan, kemudian terhenti tiba-tiba kerana input tertentu", bucket: "m" },
          { id: "c5", text: "Purata dikira dengan pembahagi yang salah tetapi tiada mesej ralat", bucket: "l" },
          { id: "c6", text: "`semak()` memaparkan `Salah` bagi jawapan betul hingga atur cara tamat", bucket: "l", misconception: "fn-input-str-type" },
        ],
        explanation: "Ralat sintaks melanggar peraturan bahasa. Ralat masa larian menghentikan atur cara semasa sedang berjalan. Ralat logik tidak menghentikan atur cara tetapi outputnya salah.",
      },
      {
        id: "f3-4.2-b13",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap fasa pembangunan atur cara dengan aktivitinya.",
        pairs: [
          { id: "p1", left: "Analisis Masalah", right: "Mengenal pasti input, proses dan output" },
          { id: "p2", left: "Reka Bentuk Atur Cara", right: "Melakar carta alir dan antara muka pengguna" },
          { id: "p3", left: "Pengekodan", right: "Menulis arahan mengikut sintaks bahasa" },
          { id: "p4", left: "Pengujian dan Penyahpepijatan", right: "Menjejaki dan membaiki ralat", misconception: "fn-modular-testing" },
        ],
        explanation: "Analisis memahami masalah, reka bentuk merancang penyelesaian, pengekodan menulis atur cara, dan pengujian memastikan atur cara bebas ralat.",
      },
      {
        id: "f3-4.2-b14",
        kind: "bug",
        skill: "debug",
        prompt: "Function `kira_luas` telah diuji dan bebas ralat, tetapi atur cara ini mencetuskan `NameError`. Klik baris yang perlu dibaiki.",
        lines: [
          "def kira_luas(p, l):",
          "    return p * l",
          "panjang = 8",
          "lebar = 5",
          "luas = kira_luas(panjang, l)",
          "print(\"Luas:\", luas)",
        ],
        answer: 4,
        lineTraps: { "0": "fn-param-vs-arg", "1": "fn-param-mismatch" },
        explanation: "Dalam atur cara utama, tiada pemboleh ubah bernama `l`; nama itu ialah parameter function. Argumen yang betul ialah `kira_luas(panjang, lebar)`.",
      },
      {
        id: "f3-4.2-b15",
        kind: "input",
        skill: "trace",
        prompt: "Function di bawah mengira caj parkir. Taip output atur cara ini.",
        code: "def kira_caj(jam):\n    if jam <= 2:\n        return 3\n    else:\n        return 3 + (jam - 2) * 2\n\nprint(kira_caj(5) + kira_caj(1))",
        accept: ["12"],
        inputMode: "numeric",
        explanation: "`kira_caj(5)` memulangkan 3 + (5 - 2) * 2 = 9. `kira_caj(1)` memulangkan 3 kerana 1 <= 2. Jumlahnya 9 + 3 = 12.",
      },
      {
        id: "f3-4.2-b16",
        kind: "multi",
        skill: "analyse",
        prompt: "Pilih **semua** pernyataan yang betul tentang *built-in function* dan *user-defined function*.",
        options: [
          { id: "a", text: "Nama *built-in function* boleh ditukar mengikut kehendak pengatur cara", misconception: "fn-builtin-vs-user" },
          { id: "b", text: "Kod sumber *user-defined function* boleh dilihat dan diubah" },
          { id: "c", text: "Kedua-duanya mempunyai nama dan badan function" },
          { id: "d", text: "*User-defined function* boleh dinamakan `if` atau `def`", misconception: "fn-def-syntax" },
          { id: "e", text: "*Built-in function* sedia ada dalam library bahasa pengaturcaraan" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Built-in function sudah tersedia dan namanya tidak boleh diubah. User-defined function ditulis sendiri, jadi kodnya boleh diubah, tetapi namanya tidak boleh bercanggah dengan kata kunci.",
      },
      {
        id: "f3-4.2-b17",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod supaya atur cara mencetak kuasa tiga bagi 1, 2 dan 3. Takrifkan function dahulu.",
        steps: [
          { id: "s1", text: "def kuasa_tiga(n):" },
          { id: "s2", text: "    hasil = n * n * n" },
          { id: "s3", text: "    return hasil" },
          { id: "s4", text: "for i in [1, 2, 3]:" },
          { id: "s5", text: "    print(kuasa_tiga(i))" },
        ],
        misconception: "fn-def-syntax",
        explanation: "Function ditakrifkan di permulaan atur cara dan `hasil` dikira sebelum dipulangkan. Gelung `for` kemudian memanggil function itu bagi setiap nombor.",
      },
      {
        id: "f3-4.2-b18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara kedai buku ada dua subtugas: (i) mengira jumlah bayaran untuk digunakan dalam pengiraan diskaun, (ii) memaparkan resit di skrin. Pilihan subatur cara manakah yang paling sesuai?",
        options: [
          { id: "a", text: "(i) procedure, (ii) function", misconception: "fn-vs-proc-return" },
          { id: "b", text: "(i) procedure, (ii) procedure", misconception: "fn-vs-proc-return" },
          { id: "c", text: "(i) function, (ii) procedure" },
          { id: "d", text: "(i) parameter, (ii) argumen", misconception: "fn-param-vs-arg" },
        ],
        answer: "c",
        explanation: "Jumlah bayaran perlu dipulangkan untuk pengiraan seterusnya, jadi gunakan function. Memaparkan resit tidak memulangkan nilai, jadi procedure lebih sesuai.",
      },
    ],
  },
];

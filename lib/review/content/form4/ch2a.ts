import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f4-2a-data-vs-info":
    "Mengelirukan data mentah yang belum diproses dengan maklumat yang telah diproses serta dianalisis untuk membantu membuat keputusan.",
  "mc-f4-2a-integrity-consistency-swap":
    "Bertukar maksud antara integriti data (ketepatan dan kesahan data mengikut peraturan) dengan ketekalan data (keseragaman salinan data merentasi semua lokasi simpanan).",
  "mc-f4-2a-redundancy-is-backup":
    "Menganggap kelewahan data dalam jadual sebagai salinan keselamatan yang baik, sedangkan pertindihan data membazirkan ruang storan dan mencetuskan anomali kemasukan, kemas kini serta hapus.",
  "mc-f4-2a-hierarchy-vs-network":
    "Keliru antara model hierarki (struktur pepohon dengan satu induk sahaja, tidak menyokong M:N) dengan model rangkaian (menyokong banyak induk dan hubungan M:N melalui penunjuk).",
  "mc-f4-2a-relational-vs-oop":
    "Mengelirukan model hubungan berasaskan jadual lajur dan baris dengan model berorientasikan objek yang menyimpan kelas, atribut serta kaedah (method).",
  "mc-f4-2a-entity-vs-instance":
    "Menggunakan kata nama khusus atau nilai rekod individu (kejadian entiti seperti 'Adam') sebagai nama entiti, bukannya kata nama umum seperti 'MURID'.",
  "mc-f4-2a-entity-vs-attribute":
    "Keliru antara entiti (objek atau konsep unik yang diwakili sebuah jadual) dengan atribut (ciri deskriptif yang diwakili lajur dalam jadual).",
  "mc-f4-2a-cardinality-direction":
    "Tersilap menentukan kekardinalan (1:1, 1:M atau M:N) kerana hanya meneliti satu arah hubungan tanpa menyemak bilangan rekod pada kedua-dua entiti.",
  "mc-f4-2a-pk-non-unique-or-null":
    "Memilih atribut yang nilainya boleh berulang (seperti nama atau tarikh lahir) atau membenarkan nilai kosong (null) sebagai kunci primer.",
  "mc-f4-2a-pk-vs-fk":
    "Keliru antara peranan kunci primer (<KP>) yang mengenal pasti setiap rekod secara unik dalam jadual sendiri dengan kunci asing (<KA>) yang merujuk kunci primer jadual sasaran.",
  "mc-f4-2a-fk-placement-reversed":
    "Meletakkan kunci asing (<KA>) pada entiti bahagian 'satu' (1) dan bukannya pada entiti bahagian 'banyak' (M) dalam hubungan satu ke banyak (1:M).",
  "mc-f4-2a-erd-chen-symbols":
    "Tertukar simbol notasi Chen dalam ERD antara segi empat tepat (entiti), elips atau bulatan bujur (atribut) dan rombus (hubungan).",
  "mc-f4-2a-schema-syntax":
    "Tersilap menulis format penyataan teks skema hubungan NAMA_ENTITI(Atribut1 <KP>, Atribut2 <KA>) atau tertinggal penanda <KP> <KA> pada kunci komposit jadual penghubung.",
  "mc-f4-2a-fd-full-vs-partial":
    "Keliru antara kebergantungan fungsi sepenuh (bergantung pada kesemua atribut kunci komposit) dengan kebergantungan fungsi separa (bergantung pada salah satu atribut kunci komposit sahaja).",
  "mc-f4-2a-fd-partial-vs-transitive":
    "Menganggap kebergantungan antara dua atribut biasa (bukan kunci) sebagai kebergantungan fungsi separa, sedangkan keadaan itu ialah kebergantungan fungsi transitif.",
  "mc-f4-2a-nf-stage-order":
    "Tersilap urutan atau objektif peringkat penormalan: 1NF memastikan lajur atomik dan kunci primer, 2NF menghapuskan kebergantungan fungsi separa, manakala 3NF menghapuskan kebergantungan fungsi transitif.",
  "mc-f4-2a-erd-vs-normalisation":
    "Mencampurkan istilah penormalan (seperti kebergantungan separa dan transitif) dengan jenis atau peringkat ERD (konseptual, logikal dan fizikal).",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f4-2.1.1 — Integriti Data, Ketekalan Data dan Kelewahan Data
  // =========================================================================
  {
    id: "f4-2.1.1",
    code: "2.1.1",
    title: "Kepentingan Integriti Data, Ketekalan Data dan Kelewahan Data",
    titleMs: "Kepentingan Integriti Data, Ketekalan Data dan Kelewahan Data",
    game: "group-sort",
    objective:
      "Menjelaskan kepentingan integriti data, ketekalan data dan pengurangan kelewahan data serta membezakan isu kualiti data dan anomali dalam pangkalan data.",
    draw: 8,
    items: [
      {
        id: "f4-2.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap contoh berikut kepada kategori Data atau Maklumat.",
        buckets: [
          { id: "data", label: "Data" },
          { id: "maklumat", label: "Maklumat" },
        ],
        cards: [
          {
            id: "c1",
            text: "Markah ujian bulanan Sejarah bagi seorang murid 4 Dinamik iaitu 78",
            bucket: "data",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "c2",
            text: "Purata markah ujian bulanan Sejarah bagi keseluruhan kelas 4 Dinamik",
            bucket: "maklumat",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "c3",
            text: "Senarai mentah nombor kad pengenalan peserta kem kepimpinan",
            bucket: "data",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "c4",
            text: "Peratus kehadiran bulanan murid untuk mengenal pasti murid kerap ponteng",
            bucket: "maklumat",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "c5",
            text: "Bacaan harga seunit bagi satu kod bar barangan di kaunter",
            bucket: "data",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "c6",
            text: "Laporan analisis jualan tertinggi mengikut kategori produk pasar raya",
            bucket: "maklumat",
            misconception: "mc-f4-2a-data-vs-info",
          },
        ],
        explanation:
          "Data ialah fakta mentah yang belum diproses (seperti markah individu), manakala maklumat ialah hasil pengumpulan, pemprosesan dan penganalisisan data (seperti purata atau laporan analisis) untuk membuat keputusan.",
      },
      {
        id: "f4-2.1.1-q02",
        kind: "sort",
        skill: "analyse",
        prompt: "Kategorikan setiap situasi masalah pangkalan data berikut mengikut isu kualiti data yang tepat.",
        buckets: [
          { id: "integriti", label: "Isu Integriti Data" },
          { id: "ketekalan", label: "Isu Ketekalan Data" },
          { id: "kelewahan", label: "Isu Kelewahan Data" },
        ],
        cards: [
          {
            id: "c1",
            text: "Dua orang murid berbeza didaftarkan menggunakan nombor pendaftaran 123/16 yang sama",
            bucket: "integriti",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c2",
            text: "Tan mengemas kini nombor telefon pelanggan dalam diari tetapi terlupa mengemas kininya dalam buku nota",
            bucket: "ketekalan",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c3",
            text: "Butiran kad pengenalan dan nama Alia bt Roslan disimpan berulang sebanyak tiga baris dalam sistem fail",
            bucket: "kelewahan",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "c4",
            text: "Nama tingkatan yang sama direkodkan sebagai '4 Sains', 'Empat sains' dan '4 sains' pada baris berbeza",
            bucket: "ketekalan",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c5",
            text: "Nilai atribut markah peperiksaan dimasukkan sebagai -45 di luar julat domain 0 hingga 100",
            bucket: "integriti",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c6",
            text: "Senarai 25 orang murid kelas 5 Cerdas menjadi 27 rekod kerana dua rekod murid tersalin dua kali",
            bucket: "kelewahan",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
        ],
        explanation:
          "Integriti data menjamin ketepatan dan kesahan peraturan (keunikan entiti, rujukan, domain); ketekalan data menjamin keseragaman nilai merentasi salinan; kelewahan data merujuk pertindihan salinan data yang berulang.",
      },
      {
        id: "f4-2.1.1-q03",
        kind: "sort",
        skill: "understand",
        prompt: "Padankan setiap penyataan peraturan berikut kepada jenis integriti data yang betul.",
        buckets: [
          { id: "entiti", label: "Integriti Entiti" },
          { id: "rujukan", label: "Integriti Rujukan" },
          { id: "domain", label: "Integriti Domain" },
        ],
        cards: [
          {
            id: "c1",
            text: "Setiap rekod dalam jadual mesti mempunyai sekurang-kurangnya satu atribut unik seperti Nombor Murid",
            bucket: "entiti",
          },
          {
            id: "c2",
            text: "Dua jadual berbeza dihubungkan melalui perkongsian nilai atribut yang sama atau dibiarkan kosong jika tiada kaitan",
            bucket: "rujukan",
          },
          {
            id: "c3",
            text: "Nilai atribut yang dimasukkan mestilah sah mengikut batas jenis dan julat masalah yang ditetapkan",
            bucket: "domain",
          },
          {
            id: "c4",
            text: "Sistem menolak pendaftaran peserta baharu yang menggunakan ID Peserta sedia ada",
            bucket: "entiti",
          },
          {
            id: "c5",
            text: "Nilai KodVendor dalam jadual PRODUK mesti sepadan dengan KodVendor yang wujud dalam jadual VENDOR",
            bucket: "rujukan",
          },
          {
            id: "c6",
            text: "Atribut Jantina hanya membenarkan nilai 'Lelaki' atau 'Perempuan' sahaja",
            bucket: "domain",
          },
        ],
        explanation:
          "Tiga peraturan utama integriti data ialah integriti entiti (keunikan rekod), integriti rujukan (kesepadanan kunci penghubung antara dua jadual) dan integriti domain (kesahan jenis serta julat nilai atribut).",
      },
      {
        id: "f4-2.1.1-q18",
        kind: "multi",
        skill: "understand",
        prompt: "Nombor telefon seorang murid disimpan dalam tiga jadual yang berlainan. Pilih SEMUA kesan buruk data berulang ini.",
        options: [
          { id: "a", text: "Lebih banyak ruang simpanan digunakan" },
          { id: "b", text: "Data menjadi lebih boleh dipercayai kerana ada banyak salinan" },
          { id: "c", text: "Kemas kini mengambil masa yang lebih lama" },
          { id: "d", text: "Nombor lama mungkin tertinggal dalam salah satu jadual" },
          { id: "e", text: "Setiap rekod murid menjadi unik" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Data yang berulang dipanggil kelewahan data. Ia membazirkan ruang simpanan, dan semua salinan mesti dikemas kini supaya data kekal tekal.",
      },
      {
        id: "f4-2.1.1-q05",
        kind: "sort",
        skill: "understand",
        prompt: "Klasifikasikan ciri pengurusan data berikut mengikut peringkat evolusi sistem pemprosesan data.",
        buckets: [
          { id: "manual", label: "Sistem Pemprosesan Manual" },
          { id: "fail", label: "Sistem Pemprosesan Fail" },
          { id: "pd", label: "Sistem Pangkalan Data" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menggunakan tenaga manusia sepenuhnya serta menyimpan dokumen kertas di dalam fail dan kabinet",
            bucket: "manual",
          },
          {
            id: "c2",
            text: "Menyimpan dokumen digital secara berasingan tetapi sukar mengesan salinan data sama dalam fail berlainan",
            bucket: "fail",
          },
          {
            id: "c3",
            text: "Menyimpan koleksi data logikal berkaitan bersama strukturnya dalam ruang storan kecil untuk dikongsi pelbagai pengguna",
            bucket: "pd",
          },
          {
            id: "c4",
            text: "Memerlukan ruang bilik yang besar dan pencarian rekod menjadi sangat perlahan apabila kertas bertambah",
            bucket: "manual",
          },
          {
            id: "c5",
            text: "Mempunyai pengasingan data dan aplikasi, kurang pertindihan serta dilengkapi bahasa pertanyaan",
            bucket: "pd",
          },
        ],
        explanation:
          "Evolusi pengurusan data berkembang daripada Sistem Pemprosesan Manual (kertas/kabinet) kepada Sistem Pemprosesan Fail (fail digital berasingan yang mudah lewah) dan akhirnya Sistem Pangkalan Data yang cekap serta bersepadu.",
      },
      {
        id: "f4-2.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud integriti data dalam sistem pangkalan data?",
        options: [
          {
            id: "a",
            text: "Kesempurnaan, ketepatan dan kesahan data melalui keseluruhan kitaran hayat data",
          },
          {
            id: "b",
            text: "Pertindihan data berpunca daripada salinan data yang berulang di lokasi berlainan",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "c",
            text: "Penyimpanan salinan data yang banyak supaya semua fail mempunyai saiz maksimum",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "d",
            text: "Keupayaan menyimpan semua rekod di dalam memori meruap tanpa cakera keras",
          },
        ],
        answer: "a",
        explanation:
          "Integriti data merujuk kesempurnaan, ketepatan dan kesahan data (validation) mengikut peraturan yang ditetapkan sepanjang kitaran hayat data supaya maklumat tidak korup.",
      },
      {
        id: "f4-2.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku sekiranya kelewahan data dalam sesebuah pangkalan data tidak diatasi?",
        options: [
          {
            id: "a",
            text: "Kemas kini lambat, ruang storan dibazirkan dan data boleh menjadi tidak konsisten",
          },
          {
            id: "b",
            text: "Saiz pangkalan data menjadi semakin kecil dan capaian carian menjadi lebih pantas",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "c",
            text: "Semua jadual mencapai bentuk penormalan 3NF secara automatik",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "d",
            text: "Ketekalan data sentiasa terjamin walaupun hanya satu lokasi salinan dikemas kini",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
        ],
        answer: "a",
        explanation:
          "Kelewahan data menggunakan lebihan ruang storan komputer, melambatkan proses kemas kini, menjejaskan ketekalan jika kemas kini tidak menyeluruh dan boleh menyebabkan data menjadi korup.",
      },
      {
        id: "f4-2.1.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Jadual kelas menyenaraikan 30 orang murid Tingkatan 4 Sains bersama lajur `NamaGuruTingkatan`. Apabila guru tingkatan bertukar, kerani hanya mengemas kini 28 baris rekod sahaja. Apakah kesan langsung situasi ini?",
        options: [
          {
            id: "a",
            text: "Ketekalan data terjejas kerana nama guru tingkatan bagi kelas yang sama bercanggah",
          },
          {
            id: "b",
            text: "Data mencapai integriti rujukan yang lebih tinggi antara jadual",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c",
            text: "Kelewahan data berjaya dihapuskan sepenuhnya daripada jadual",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "d",
            text: "Kunci primer bagi setiap murid secara automatik bertukar menjadi nilai kosong (null)",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "Kelewahan menyimpan `NamaGuruTingkatan` pada setiap baris murid menyebabkan anomali kemas kini; apabila tidak semua salinan dikemas kini dengan rapi, ketekalan (konsistensi) data terjejas.",
      },
      {
        id: "f4-2.1.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Data kad pengenalan di Jabatan Pendaftaran Negara boleh dicapai oleh Jabatan Imigresen untuk permohonan pasport dan Jabatan Pengangkutan Jalan untuk lesen memandu. Ciri ini menunjukkan kelebihan pangkalan data dari segi...",
        options: [
          {
            id: "a",
            text: "Format piawai yang membolehkan data dikongsi merentasi sistem berbeza",
          },
          {
            id: "b",
            text: "Penggandaan fail manual secara berasingan di setiap pejabat daerah",
          },
          {
            id: "c",
            text: "Penghapusan keperluan sebarang kunci primer dalam rekod warganegara",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "d",
            text: "Penyimpanan data tanpa sebarang struktur supaya tidak boleh dikemas kini",
          },
        ],
        answer: "a",
        explanation:
          "Pangkalan data menyimpan data dalam format piawai (standard) supaya data yang sama boleh dikongsi dan digunakan semula oleh pelbagai pengguna melalui sistem berbeza tanpa pertindihan melampau.",
      },
      {
        id: "f4-2.1.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengapakah data yang dimasukkan ke dalam memori komputer perlu disimpan ke dalam cakera keras sebagai pangkalan data?",
        options: [
          {
            id: "a",
            text: "Data dalam memori utama hilang apabila bekalan elektrik terputus, tetapi cakera keras menyimpannya kekal",
          },
          {
            id: "b",
            text: "Memori utama komputer hanya boleh menyimpan imej dan tidak boleh menyimpan teks atau angka",
          },
          {
            id: "c",
            text: "Cakera keras secara automatik menukar fakta mentah kepada keputusan tanpa sebarang perisian",
            misconception: "mc-f4-2a-data-vs-info",
          },
          {
            id: "d",
            text: "Penyimpanan dalam cakera keras menghapuskan keperluan menggunakan Sistem Pengurusan Pangkalan Data (DBMS)",
          },
        ],
        answer: "a",
        explanation:
          "Memori komputer bersifat meruap (hilang apabila bekalan elektrik terputus), maka pangkalan data perlu disimpan pada storan sekunder seperti cakera keras supaya kekal dan mudah dicapai semula.",
      },
      {
        id: "f4-2.1.1-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Pangkalan data bukan koleksi data semata-mata. Apakah ciri yang membezakannya daripada koleksi data biasa?",
        options: [
          { id: "a", text: "Datanya hanya boleh dibuka oleh seorang pengguna supaya tidak dicapai oleh orang lain" },
          { id: "b", text: "Datanya dicetak pada kertas lalu disusun mengikut aturan tertentu di dalam kabinet fail" },
          { id: "c", text: "Datanya disimpan dalam format piawaian dan direka untuk dikongsi oleh banyak pengguna" },
          { id: "d", text: "Datanya disalin ke dalam banyak fail berasingan supaya setiap jabatan ada salinan sendiri", misconception: "mc-f4-2a-redundancy-is-backup" },
        ],
        answer: "c",
        explanation: "Pangkalan data menggunakan format piawaian (standard) dan direka khusus supaya banyak pengguna dapat berkongsi data yang sama secara efisien.",
      },
      {
        id: "f4-2.1.1-q12",
        kind: "mcq",
        skill: "analyse",
        prompt: "Peraturan sistem sekolah:\n• Nombor murid ditulis dalam format `nnn/nn` dan mesti unik.\n• Jantina ditulis `L` atau `P`.\n\nNombor `123/16` sudah digunakan oleh Adam. Aina ialah murid perempuan dan nombor muridnya ialah `125/16`. Input manakah yang memenuhi integriti data bagi rekod Aina?",
        options: [
          { id: "a", text: "`125/16`, Aina, `P`" },
          { id: "b", text: "`125-16`, Aina, `P`" },
          { id: "c", text: "`125/16`, Aina, `L`" },
          { id: "d", text: "`123/16`, Aina, `P`" },
        ],
        answer: "a",
        explanation: "Input mesti tepat dan juga mematuhi peraturan. `125-16` salah format, `L` tidak tepat bagi Aina, dan `123/16` tidak unik kerana sudah digunakan oleh Adam.",
      },
      {
        id: "f4-2.1.1-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Markah Sejarah Suraj disimpan dengan betul sebagai 78. Seminggu kemudian, nilai dalam pangkalan data didapati telah menjadi 87 walaupun tiada sesiapa berniat mengubahnya. Apakah yang telah berlaku?",
        options: [
          { id: "a", text: "Data itu lewah akibat salinan yang disimpan berulang" },
          { id: "b", text: "Data itu tekal kerana nilainya seragam di semua lokasi", misconception: "mc-f4-2a-integrity-consistency-swap" },
          { id: "c", text: "Data itu telah diproses menjadi maklumat yang berguna", misconception: "mc-f4-2a-data-vs-info" },
          { id: "d", text: "Data itu korup akibat integriti data yang lemah" },
        ],
        answer: "d",
        explanation: "Data korup ialah data yang terubah secara tidak sengaja daripada nilai asalnya. Hal ini boleh berlaku apabila integriti data lemah.",
      },
      {
        id: "f4-2.1.1-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah sesebuah organisasi perlu menjaga integriti data dalam pangkalan datanya?",
        options: [
          { id: "a", text: "Untuk menambah salinan data yang sama supaya data itu tidak perlu dikemas kini", misconception: "mc-f4-2a-redundancy-is-backup" },
          { id: "b", text: "Untuk mengelakkan perubahan yang tidak sengaja dan ralat semasa kemasukan data" },
          { id: "c", text: "Untuk membolehkan setiap pengguna mengubah nilai data mengikut kehendak masing-masing" },
          { id: "d", text: "Untuk menukarkan semua data berbentuk angka kepada gambar yang lebih mudah difahami" },
        ],
        answer: "b",
        explanation: "Integriti data mengelakkan perubahan yang tidak sengaja kepada maklumat dan memastikan tiada ralat dalam kemasukan data.",
      },
      {
        id: "f4-2.1.1-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pengetua menerima dua laporan pada hari yang sama. Laporan pertama menunjukkan 640 orang murid manakala laporan kedua menunjukkan 655 orang murid, kerana salinan data di dua lokasi tidak sama. Apakah kepentingan ketekalan data yang telah terjejas?",
        options: [
          { id: "a", text: "Data yang disimpan boleh dicapai tanpa menggunakan komputer" },
          { id: "b", text: "Data yang diperoleh boleh dipercayai dan tidak dipersoalkan" },
          { id: "c", text: "Data yang dimasukkan sentiasa ditaip oleh seorang kerani sahaja" },
          { id: "d", text: "Data yang sama boleh disalin sebanyak mungkin dalam banyak fail", misconception: "mc-f4-2a-redundancy-is-backup" },
        ],
        answer: "b",
        explanation: "Apabila salinan data tidak seragam, pengguna tidak tahu nilai mana yang betul. Ketekalan data memastikan data boleh dipercayai dan tidak dipersoalkan.",
      },
      {
        id: "f4-2.1.1-q16",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap penyataan kepada kumpulan yang betul.",
        buckets: [
          { id: "integriti", label: "Tujuan integriti data" },
          { id: "tekal", label: "Kepentingan ketekalan data" },
          { id: "lewah", label: "Akibat kelewahan data" },
        ],
        cards: [
          { id: "c1", text: "Data rosak sehingga tidak boleh digunakan lagi", bucket: "lewah" },
          { id: "c2", text: "Pangkalan data menjadi kurang efisien", bucket: "lewah" },
          { id: "c3", text: "Sumber simpanan komputer digunakan secara berlebihan", bucket: "lewah", misconception: "mc-f4-2a-redundancy-is-backup" },
          { id: "c4", text: "Pengguna mempercayai data dan tidak mempersoalkannya", bucket: "tekal", misconception: "mc-f4-2a-integrity-consistency-swap" },
          { id: "c5", text: "Data sama yang berulang di beberapa lokasi tetap seragam", bucket: "tekal" },
          { id: "c6", text: "Tiada ralat berlaku ketika data dimasukkan", bucket: "integriti" },
          { id: "c7", text: "Maklumat terhindar daripada perubahan yang tidak sengaja", bucket: "integriti", misconception: "mc-f4-2a-integrity-consistency-swap" },
        ],
        explanation: "Integriti menjaga ketepatan data, ketekalan menjaga keseragaman supaya data dipercayai, manakala kelewahan membazirkan simpanan, menjadikan data korup dan pangkalan data kurang efisien.",
      },
      {
        id: "f4-2.1.1-q17",
        kind: "sort",
        skill: "apply",
        prompt: "Sebuah klinik mempunyai jadual `PESAKIT`, `DOKTOR` dan `TEMUJANJI`. Asingkan setiap peraturan kepada jenis integriti data yang betul.",
        buckets: [
          { id: "entiti", label: "Integriti entiti" },
          { id: "rujukan", label: "Integriti rujukan" },
          { id: "domain", label: "Integriti domain" },
        ],
        cards: [
          { id: "c1", text: "Nombor pesakit `P001` tidak boleh diberikan kepada dua orang pesakit", bucket: "entiti" },
          { id: "c2", text: "Setiap rekod doktor ada ID doktor yang tersendiri", bucket: "entiti" },
          { id: "c3", text: "Nilai ID doktor dalam `TEMUJANJI` sama dengan ID doktor dalam `DOKTOR`", bucket: "rujukan" },
          { id: "c4", text: "ID doktor dibiarkan kosong jika temu janji belum dikaitkan dengan mana-mana doktor", bucket: "rujukan" },
          { id: "c5", text: "Umur pesakit mestilah antara 0 hingga 120 tahun", bucket: "domain" },
          { id: "c6", text: "Kumpulan darah hanya boleh diisi dengan A, B, AB atau O", bucket: "domain" },
        ],
        explanation: "Integriti entiti menjaga keunikan rekod, integriti rujukan menjaga atribut yang dikongsi oleh dua jadual, dan integriti domain memastikan nilai atribut betul bagi domain masalah.",
      },
    ],
  },

  // =========================================================================
  // 2. f4-2.1.2 — Model-model Pangkalan Data
  // =========================================================================
  {
    id: "f4-2.1.2",
    code: "2.1.2",
    title: "Model-model Pangkalan Data",
    titleMs: "Model-model Pangkalan Data",
    game: "match-up",
    objective:
      "Membezakan empat model pangkalan data iaitu hierarki, rangkaian, hubungan (relational) dan berorientasikan objek dari segi struktur, kelebihan serta batasan.",
    draw: 8,
    items: [
      {
        id: "f4-2.1.2-q01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap model pangkalan data dengan cara penyusunan struktur datanya.",
        pairs: [
          {
            id: "p1",
            left: "Model Hierarki",
            right: "Menyusun rekod dalam struktur pepohon satu induk kepada satu atau banyak anak",
          },
          {
            id: "p2",
            left: "Model Rangkaian",
            right: "Menghubungkan rekod melalui penunjuk dan membenarkan entiti mempunyai lebih daripada satu induk",
          },
          {
            id: "p3",
            left: "Model Hubungan (Relational)",
            right: "Menyusun data di dalam jadual dua dimensi yang terdiri daripada lajur dan baris",
          },
          {
            id: "p4",
            left: "Model Berorientasikan Objek",
            right: "Menyimpan takrifan kelas objek yang merangkumi atribut serta kaedah (method)",
          },
        ],
        explanation:
          "Empat model pangkalan data utama dibezakan oleh strukturnya: pepohon induk-anak (hierarki), graf penunjuk berbilang induk (rangkaian), jadual baris-lajur (hubungan) dan kelas objek berserta kaedah (berorientasikan objek).",
      },
      {
        id: "f4-2.1.2-q02",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap model pangkalan data dengan kelebihan atau ciri utamanya.",
        pairs: [
          {
            id: "p1",
            left: "Model Hierarki",
            right: "Model terawal dengan konsep mudah bagi hubungan satu induk ke banyak anak",
          },
          {
            id: "p2",
            left: "Model Rangkaian",
            right: "Mengatasi kelemahan model hierarki dengan mewakilkan hubungan banyak ke banyak (M:N)",
          },
          {
            id: "p3",
            left: "Model Hubungan",
            right: "Paling popular digunakan kerana mudah dibina, digunakan dan diuruskan tanpa struktur tetap awal",
          },
          {
            id: "p4",
            left: "Model Berorientasikan Objek",
            right: "Mempunyai prestasi pencarian terbaik bagi hubungan kompleks antara objek yang boleh diguna semula",
          },
        ],
        explanation:
          "Setiap model mempunyai kekuatan tersendiri: hierarki paling awal dan ringkas untuk 1:M, rangkaian menyelesaikan M:N, hubungan paling meluas dan mudah diurus, manakala berorientasikan objek cemerlang untuk struktur objek kompleks.",
      },
      {
        id: "f4-2.1.2-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap komponen dalam Model Pangkalan Data Berorientasikan Objek dengan penerangannya (contoh: kelas `Pensyarah`).",
        pairs: [
          {
            id: "p1",
            left: "Kelas (Class)",
            right: "Takrifan yang menggambarkan keadaan entiti objek sebenar seperti Pensyarah",
          },
          {
            id: "p2",
            left: "Atribut (Attributes)",
            right: "Data yang mewakili sifat objek seperti Nama, Staff_No dan Fakulti",
          },
          {
            id: "p3",
            left: "Kaedah (Method)",
            right: "Prosedur atau fungsi yang menjelaskan kelakuan objek seperti KemaskiniProfil()",
          },
          {
            id: "p4",
            left: "Kejadian Kelas (Class Instance)",
            right: "Objek khusus dalam kelas yang mempunyai nilai data tersendiri seperti Staff_No = 0421",
          },
        ],
        explanation:
          "Dalam model berorientasikan objek, kelas mentakrifkan rangka entiti dengan atribut (sifat) dan kaedah (kelakuan/fungsi), manakala setiap rekod objek sebenar dipanggil kejadian kelas.",
      },
      {
        id: "f4-2.1.2-q04",
        kind: "match",
        skill: "understand",
        prompt: "Padankan batasan, notasi atau fakta sejarah berikut dengan elemen yang berkaitan.",
        pairs: [
          {
            id: "p1",
            left: "Kelemahan Model Hierarki",
            right: "Tidak menyokong hubungan banyak entiti induk kepada banyak entiti anak",
          },
          {
            id: "p2",
            left: "Kelemahan Model Rangkaian",
            right: "Struktur penunjuk yang kompleks menyukarkan penambahan hubungan baharu",
          },
          {
            id: "p3",
            left: "Edgar Frank Codd",
            right: "Tokoh pemenang Turing Award di IBM yang mengemukakan idea pangkalan data hubungan",
          },
          {
            id: "p4",
            left: "Simbol hash (#) dalam rekod hierarki",
            right: "Penanda atribut unik yang dipilih sebagai kunci primer bagi sesuatu rekod entiti",
          },
        ],
        explanation:
          "Model hierarki tidak mampu mewakili M:N dan menanda kunci primer dengan `#`; model rangkaian sukar diubah suai apabila menambah hubungan baharu; Edgar F. Codd pula mengemukakan model hubungan semasa bekerja di IBM.",
      },
      {
        id: "f4-2.1.2-q05",
        kind: "match",
        skill: "apply",
        prompt: "Padankan keperluan senario sistem berikut dengan model pangkalan data yang paling tepat digambarkan.",
        pairs: [
          {
            id: "p1",
            left: "Sekolah → Kelas → Murid disusun mengikut aras induk-anak tunggal seperti pokok",
            right: "Model Pangkalan Data Hierarki",
          },
          {
            id: "p2",
            left: "Entiti Subjek dihubungkan terus kepada dua induk serentak iaitu Kelas dan Murid melalui penunjuk",
            right: "Model Pangkalan Data Rangkaian",
          },
          {
            id: "p3",
            left: "Jadual MURID dan SUBJEK digabungkan melalui kunci primer serta kunci asing dalam jadual PENDAFTARAN",
            right: "Model Pangkalan Data Hubungan",
          },
          {
            id: "p4",
            left: "Perisian kejuruteraan menyimpan objek multimedia berserta fungsi PaparKod() untuk diguna semula",
            right: "Model Pangkalan Data Berorientasikan Objek",
          },
        ],
        explanation:
          "Pemilihan model bergantung pada keperluan hubungan: pokok satu induk (hierarki), penunjuk berbilang induk (rangkaian), jadual berkunci primer/asing (hubungan), atau objek berserta kaedah perisian (berorientasikan objek).",
      },
      {
        id: "f4-2.1.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah Model Pangkalan Data Hierarki kurang sesuai digunakan untuk mewakili pendaftaran subjek oleh ramai murid?",
        options: [
          {
            id: "a",
            text: "Model hierarki tidak menyokong hubungan M:N, iaitu ramai murid mengambil subjek yang sama",
          },
          {
            id: "b",
            text: "Model hierarki tidak membenarkan sebarang atribut kunci primer ditandakan pada rekod",
          },
          {
            id: "c",
            text: "Model hierarki mewajibkan setiap rekod disimpan bersama kaedah (method) pengaturcaraan",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
          {
            id: "d",
            text: "Model hierarki hanya membenarkan satu entiti sahaja wujud di dalam keseluruhan pangkalan data",
          },
        ],
        answer: "a",
        explanation:
          "Dalam model hierarki, setiap entiti anak hanya boleh mempunyai satu entiti induk, jadi subjek seperti Fizik tidak dapat dihubungkan kepada ramai murid berbeza tanpa menduplikasi rekod subjek.",
      },
      {
        id: "f4-2.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Bagaimanakah Model Pangkalan Data Rangkaian mengatasi kelemahan utama yang terdapat pada Model Hierarki?",
        options: [
          {
            id: "a",
            text: "Satu entiti anak boleh mempunyai lebih daripada satu induk melalui penunjuk, menyokong M:N",
          },
          {
            id: "b",
            text: "Menghapuskan semua hubungan antara rekod dan menyimpan semua data dalam satu fail teks rata",
          },
          {
            id: "c",
            text: "Mengehadkan setiap induk supaya hanya boleh mempunyai tepat satu entiti anak sahaja",
            misconception: "mc-f4-2a-hierarchy-vs-network",
          },
          {
            id: "c4",
            text: "Menggantikan semua atribut data dengan fungsi matematik tanpa menyimpan sebarang rekod",
          },
        ],
        answer: "a",
        explanation:
          "Model rangkaian menggunakan penunjuk (pointer) yang membolehkan sesuatu entiti (contohnya `Subjek` atau `Pendaftaran`) mempunyai dua atau lebih induk sekali gus menyokong hubungan banyak ke banyak (`M:N`).",
      },
      {
        id: "f4-2.1.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah kelebihan utama Model Pangkalan Data Hubungan (Relational) sehingga menjadikannya model paling popular?",
        options: [
          {
            id: "a",
            text: "Mudah dibina, digunakan dan diuruskan dalam bentuk jadual baris dan lajur",
          },
          {
            id: "b",
            text: "Merupakan model pangkalan data terawal yang direka untuk komputer kerangka utama",
            misconception: "mc-f4-2a-hierarchy-vs-network",
          },
          {
            id: "c",
            text: "Menyimpan prosedur dan kaedah (method) bersama setiap baris jadual secara automatik",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
          {
            id: "d",
            text: "Tidak memerlukan sebarang kunci primer atau kunci asing untuk menggabungkan data antara jadual",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Model hubungan menyusun data dalam jadual dua dimensi (baris dan lajur) yang mudah difahami, fleksibel tanpa perlu menetapkan struktur fizikal awal yang kaku, dan menggabungkan jadual melalui kunci primer serta kunci asing.",
      },
      {
        id: "f4-2.1.2-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Teliti perwakilan kelas berikut dalam Model Pangkalan Data Berorientasikan Objek. Apakah komponen yang diwakili oleh `KemaskiniProfil()` dan `DapatkanKodPenyelidikan()`?",
        code: "Kelas: Pensyarah\n- Nama, Staff_No, Fakulti, Jantina\n- KemaskiniProfil()\n- DapatkanKodPenyelidikan()",
        options: [
          {
            id: "a",
            text: "Kaedah (method) yang menjelaskan kelakuan atau fungsi bagi objek Pensyarah",
          },
          {
            id: "b",
            text: "Kunci asing yang menghubungkan jadual Pensyarah kepada jadual Fakulti",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
          {
            id: "c",
            text: "Atribut komposit yang menyimpan nilai teks tetap bagi setiap rekod",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "d",
            text: "Kejadian kelas (class instance) bagi seorang pensyarah tertentu",
          },
        ],
        answer: "a",
        explanation:
          "`Nama`, `Staff_No`, `Fakulti` dan `Jantina` ialah atribut (sifat objek), manakala `KemaskiniProfil()` dan `DapatkanKodPenyelidikan()` ialah kaedah (method), iaitu prosedur atau fungsi yang menentukan kelakuan objek.",
      },
      {
        id: "f4-2.1.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara empat model pangkalan data yang dipelajari, model manakah yang mempunyai prestasi pencarian terbaik bagi hubungan kompleks antara objek?",
        options: [
          {
            id: "a",
            text: "Model Pangkalan Data Berorientasikan Objek",
          },
          {
            id: "b",
            text: "Model Pangkalan Data Hierarki",
            misconception: "mc-f4-2a-hierarchy-vs-network",
          },
          {
            id: "c",
            text: "Model Pangkalan Data Rangkaian",
          },
          {
            id: "d",
            text: "Model Pangkalan Data Hubungan",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
        ],
        answer: "a",
        explanation:
          "Berdasarkan perbandingan model pangkalan data dalam buku teks KSSM, Model Pangkalan Data Berorientasikan Objek sesuai untuk hubungan kompleks antara objek dan mempunyai prestasi pencarian terbaik. Model hierarki terhad kepada hubungan induk-anak, model rangkaian menyokong M:N tetapi strukturnya sukar diubah, manakala model hubungan paling popular kerana mudah dibina dan diurus.",
      },
      {
        id: "f4-2.1.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan model pangkalan data?",
        options: [
          { id: "a", text: "Pakej perisian yang digunakan untuk membangunkan dan menyelenggarakan pangkalan data" },
          { id: "b", text: "Organisasi tempat sesebuah pangkalan data direka bentuk, dibangunkan dan digunakan" },
          { id: "c", text: "Salinan kedua pangkalan data yang disimpan di lokasi lain untuk tujuan keselamatan" },
          { id: "d", text: "Penyusunan konseptual pangkalan data serta cara mentakrif dan menggunakan datanya" },
        ],
        answer: "d",
        explanation: "Model pangkalan data ialah penyusunan secara konseptual dan satu cara mentakrif serta menggunakan data. Pakej perisian pula ialah DBMS, dan organisasi ialah persekitaran.",
      },
      {
        id: "f4-2.1.2-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Teliti model pangkalan data hierarki sebuah syarikat di bawah. Entiti manakah yang menjadi anak kepada `Cawangan` dan pada masa yang sama menjadi induk kepada `Tanggungan`?",
        code: "Syarikat\n└── Cawangan\n    ├── Jabatan\n    └── Pekerja\n        └── Tanggungan",
        options: [
          { id: "a", text: "`Pekerja`" },
          { id: "b", text: "`Jabatan`" },
          { id: "c", text: "`Syarikat`" },
          { id: "d", text: "`Tanggungan`" },
        ],
        answer: "a",
        explanation: "`Pekerja` berada di bawah `Cawangan`, jadi ia ialah anak kepada `Cawangan`. `Tanggungan` pula berada di bawah `Pekerja`, jadi `Pekerja` ialah induknya. `Jabatan` tidak mempunyai anak.",
      },
      {
        id: "f4-2.1.2-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam rajah rekod model hierarki, rekod kelas `4 Amanah` hendak dihubungkan dengan rekod murid yang mengandungi empat atribut di bawah. Anak panah daripada rekod kelas perlu ditujukan kepada atribut yang manakah?",
        code: "ID murid # | Nama           | Tarikh Lahir | Alamat\n123/16     | Izati bt Ahmad | 04 Mei 2000  | PJ",
        options: [
          { id: "a", text: "`Nama`" },
          { id: "b", text: "`Tarikh Lahir`" },
          { id: "c", text: "`ID murid #`" },
          { id: "d", text: "`Alamat`" },
        ],
        answer: "c",
        explanation: "Anak panah ditujukan kepada atribut kunci primer dalam setiap rekod data. Simbol hash `#` menandakan bahawa `ID murid` ialah kunci primer.",
      },
      {
        id: "f4-2.1.2-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam model hierarki, `Subjek` hanya boleh dicapai melalui `Kelas` → `Murid` → `Subjek`. Dalam model rangkaian, `Subjek` mempunyai dua induk, iaitu `Kelas` dan `Murid`. Apakah kelebihan model rangkaian dalam situasi ini?",
        options: [
          { id: "a", text: "Semua Subjek dalam sesebuah Kelas boleh dicari secara terus" },
          { id: "b", text: "Setiap Subjek hanya boleh didaftarkan oleh seorang Murid sahaja", misconception: "mc-f4-2a-hierarchy-vs-network" },
          { id: "c", text: "Hubungan baharu antara entiti lebih mudah ditambah kemudian" },
          { id: "d", text: "Rekod Subjek disimpan dalam jadual yang ada lajur dan baris" },
        ],
        answer: "a",
        explanation: "Oleh sebab `Kelas` ialah induk kepada `Subjek`, carian boleh dibuat terus tanpa melalui `Murid`. Menambah hubungan baharu pula ialah kelemahan model rangkaian.",
      },
      {
        id: "f4-2.1.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teliti kelas `Kereta` dan dua kejadian kelasnya di bawah. Apakah yang dikongsi oleh kedua-dua kejadian kelas itu?",
        code: "Kelas    : Kereta\nAtribut  : Jenama, Warna\nKaedah   : Bergerak()\n\nKejadian 1: Jenama = Proton,  Warna = Merah\nKejadian 2: Jenama = Perodua, Warna = Biru",
        options: [
          { id: "a", text: "Nilai data bagi setiap atribut" },
          { id: "b", text: "Kaedah sahaja, bukan nama atribut" },
          { id: "c", text: "Nama atribut dan kaedah" },
          { id: "d", text: "Nama atribut serta semua nilai data" },
        ],
        answer: "c",
        explanation: "Setiap kejadian kelas mempunyai nilai data tersendiri, contohnya Merah dan Biru. Namun kedua-duanya masih berkongsi nama atribut dan kaedah yang ditakrifkan dalam kelas.",
      },
      {
        id: "f4-2.1.2-q16",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap tokoh atau model dengan fakta yang betul.",
        pairs: [
          { id: "p1", left: "E. F. Codd", right: "Mengemukakan idea pangkalan data hubungan semasa bekerja dengan IBM" },
          { id: "p2", left: "Larry Ellison", right: "Mencipta pangkalan data Oracle berdasarkan idea model hubungan" },
          { id: "p3", left: "Model hierarki", right: "Sering digunakan dalam sistem pengurusan maklumat keluaran syarikat IBM" },
          { id: "p4", left: "Model berorientasikan objek", right: "Kaedah baharu yang menyimpan takrifan objek untuk digunakan semula oleh perisian", misconception: "mc-f4-2a-relational-vs-oop" },
        ],
        explanation: "Codd mengemukakan idea model hubungan dan Larry Ellison membina Oracle berdasarkan idea itu. Model hierarki ialah model terawal, manakala model berorientasikan objek ialah kaedah yang baharu.",
      },
      {
        id: "f4-2.1.2-q17",
        kind: "match",
        skill: "apply",
        prompt: "Sebuah kedai telefon menggunakan model pangkalan data berorientasikan objek. Padankan setiap contoh dengan istilah yang betul.",
        pairs: [
          { id: "p1", left: "`Telefon`", right: "Kelas (class)" },
          { id: "p2", left: "`Jenama` dan `Harga`", right: "Atribut (attributes)" },
          { id: "p3", left: "`BuatPanggilan()`", right: "Kaedah (method)" },
          { id: "p4", left: "Telefon milik Siti dengan `Harga` = 899", right: "Kejadian kelas (class instance)", misconception: "mc-f4-2a-entity-vs-instance" },
        ],
        explanation: "Kelas menggambarkan objek secara umum, atribut ialah data tentang sifat objek, kaedah ialah kelakuan objek, dan objek sebenar dengan nilai tersendiri ialah kejadian kelas.",
      },
      {
        id: "f4-2.1.2-q18",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap ciri mengikut model pangkalan datanya.",
        buckets: [
          { id: "b1", label: "Model Hierarki" },
          { id: "b2", label: "Model Hubungan" },
        ],
        cards: [
          { id: "c1", text: "Strukturnya seperti pokok", bucket: "b1" },
          { id: "c2", text: "Setiap anak mempunyai satu induk sahaja", bucket: "b1" },
          { id: "c3", text: "Data disimpan dalam jadual", bucket: "b2" },
          { id: "c4", text: "Jadual dihubungkan melalui kunci", bucket: "b2" },
        ],
        explanation: "Model hierarki menyusun data dari induk kepada anak. Model hubungan menggunakan baris dan lajur, jadi ia mudah dibina dan digunakan.",
      },
    ],
  },

  // =========================================================================
  // 3. f4-2.1.3 — Entiti, Atribut, Set Hubungan dan Kekardinalan
  // =========================================================================
  {
    id: "f4-2.1.3",
    code: "2.1.3",
    title: "Entiti, Atribut, Set Hubungan dan Kekardinalan",
    titleMs: "Entiti, Atribut, Set Hubungan dan Kekardinalan dalam Pangkalan Data",
    game: "group-sort",
    objective:
      "Mengenal pasti entiti, atribut, set hubungan (<entiti subjek> <hubungan> <entiti objek>) dan jenis kekardinalan (1:1, 1:M, M:N) berdasarkan keperluan pengguna.",
    draw: 8,
    items: [
      {
        id: "f4-2.1.3-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Dalam persekitaran pangkalan data sekolah dan perbankan, asingkan setiap istilah berikut kepada kategori Entiti, Atribut atau Hubungan.",
        buckets: [
          { id: "entiti", label: "Entiti (Kata Nama Umum)" },
          { id: "atribut", label: "Atribut (Ciri Deskriptif)" },
          { id: "hubungan", label: "Hubungan (Kata Kerja)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Murid",
            bucket: "entiti",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c2",
            text: "Akaun",
            bucket: "entiti",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c3",
            text: "Tarikh_Lahir",
            bucket: "atribut",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c4",
            text: "Baki_Akaun",
            bucket: "atribut",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c5",
            text: "mendaftar",
            bucket: "hubungan",
          },
          {
            id: "c6",
            text: "meminjam",
            bucket: "hubungan",
          },
        ],
        explanation:
          "Entiti diwakili oleh kata nama umum bagi objek/konsep yang mempunyai rekod (`Murid`, `Akaun`); atribut menerangkan ciri entiti (`Tarikh_Lahir`, `Baki_Akaun`); hubungan diwakili oleh kata kerja (`mendaftar`, `meminjam`).",
      },
      {
        id: "f4-2.1.3-q02",
        kind: "sort",
        skill: "understand",
        prompt: "Bezakan sama ada setiap item berikut ialah Nama Entiti yang sesuai atau Kejadian Entiti (nilai rekod individu).",
        buckets: [
          { id: "nama_entiti", label: "Nama Entiti (Kata Nama Umum)" },
          { id: "kejadian", label: "Kejadian Entiti (Nilai Individu)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mata Pelajaran",
            bucket: "nama_entiti",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c2",
            text: "Sains Komputer",
            bucket: "kejadian",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c3",
            text: "Syarikat Penerbangan",
            bucket: "nama_entiti",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c4",
            text: "Malaysia Airlines",
            bucket: "kejadian",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c5",
            text: "Negeri",
            bucket: "nama_entiti",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c6",
            text: "Selangor",
            bucket: "kejadian",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
        ],
        explanation:
          "Nama entiti mestilah kata nama umum yang mewakili keseluruhan jadual (`Mata Pelajaran`, `Syarikat Penerbangan`, `Negeri`), manakala kata nama khusus seperti `Sains Komputer` atau `Selangor` ialah kejadian entiti (rekod).",
      },
      {
        id: "f4-2.1.3-q03",
        kind: "sort",
        skill: "apply",
        prompt: "Asingkan setiap keperluan hubungan pengguna berikut kepada kekardinalan `1:1`, `1:M` atau `M:N`.",
        buckets: [
          { id: "1:1", label: "Satu ke Satu (1:1)" },
          { id: "1:M", label: "Satu ke Banyak (1:M)" },
          { id: "M:N", label: "Banyak ke Banyak (M:N)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Seorang warganegara mempunyai satu kad pengenalan sahaja dan satu kad pengenalan dimiliki seorang warganegara",
            bucket: "1:1",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c2",
            text: "Sebuah syarikat pengeluar kereta mengeluarkan banyak model kereta, dan setiap model milik satu pengeluar itu sahaja",
            bucket: "1:M",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c3",
            text: "Ramai pelanggan di sebuah pasar raya membeli pelbagai jenis barangan",
            bucket: "M:N",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c4",
            text: "Seorang pengetua mengetuai sebuah sekolah pada satu masa dan sebuah sekolah mempunyai seorang pengetua",
            bucket: "1:1",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c5",
            text: "Seorang murid mengambil beberapa mata pelajaran dan setiap mata pelajaran diambil oleh ramai murid",
            bucket: "M:N",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c6",
            text: "Sebuah kelas tingkatan menempatkan ramai murid, tetapi setiap murid ditempatkan di satu kelas sahaja",
            bucket: "1:M",
            misconception: "mc-f4-2a-cardinality-direction",
          },
        ],
        explanation:
          "Kekardinalan ditentukan dengan menyemak kedua-dua arah hubungan: 1:1 (satu rekod A dengan tepat satu rekod B), 1:M (satu rekod A dengan banyak rekod B, tetapi satu B hanya satu A) dan M:N (banyak A dengan banyak B).",
      },
      {
        id: "f4-2.1.3-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Berdasarkan sintaks set hubungan `<entiti subjek> <hubungan> <entiti objek>` bagi penyataan 'Pelanggan bank mendepositkan wang ke dalam Akaun' dan 'Murid mengambil Peperiksaan', asingkan peranan setiap komponen.",
        buckets: [
          { id: "subjek", label: "Entiti Subjek (Pelaku)" },
          { id: "hubungan", label: "Hubungan (Perbuatan)" },
          { id: "objek", label: "Entiti Objek (Penerima Kesan)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pelanggan Bank",
            bucket: "subjek",
          },
          {
            id: "c2",
            text: "Murid",
            bucket: "subjek",
          },
          {
            id: "c3",
            text: "deposit",
            bucket: "hubungan",
          },
          {
            id: "c4",
            text: "mengambil",
            bucket: "hubungan",
          },
          {
            id: "c5",
            text: "Akaun",
            bucket: "objek",
          },
          {
            id: "c6",
            text: "Peperiksaan",
            bucket: "objek",
          },
        ],
        explanation:
          "Dalam set hubungan `<entiti subjek> <hubungan> <entiti objek>`, entiti subjek ialah pelaku tindakan (`Pelanggan Bank`, `Murid`), hubungan ialah kata kerja (`deposit`, `mengambil`) dan entiti objek menerima kesan tindakan (`Akaun`, `Peperiksaan`).",
      },
      {
        id: "f4-2.1.3-q05",
        kind: "sort",
        skill: "understand",
        prompt: "Kategorikan setiap contoh atribut berikut mengikut jenis atribut dalam pangkalan data.",
        buckets: [
          { id: "mudah", label: "Atribut Mudah" },
          { id: "komposit", label: "Atribut Komposit" },
          { id: "terbitan", label: "Atribut Terbitan" },
          { id: "gandaan", label: "Atribut Nilai Gandaan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Nombor kad pengenalan 12 digit yang atomik dan tidak boleh dibahagikan lagi",
            bucket: "mudah",
          },
          {
            id: "c2",
            text: "Nama penuh murid yang terbentuk daripada gabungan nama_awal dan nama_akhir",
            bucket: "komposit",
          },
          {
            id: "c3",
            text: "Umur murid yang dikira secara automatik berdasarkan atribut Tarikh_Lahir",
            bucket: "terbitan",
          },
          {
            id: "c4",
            text: "Nombor telefon seseorang pelanggan yang memiliki lebih daripada satu talian aktif",
            bucket: "gandaan",
          },
          {
            id: "c5",
            text: "Kod Jantina tunggal yang tidak boleh dipecahkan kepada sub-komponen",
            bucket: "mudah",
          },
          {
            id: "c6",
            text: "Tempoh perkhidmatan pekerja yang diterbitkan daripada Tarikh_Lantikan",
            bucket: "terbitan",
          },
        ],
        explanation:
          "Atribut mudah tidak boleh dipecahkan lagi; atribut komposit menggabungkan beberapa atribut mudah; atribut terbitan dijana daripada atribut lain (seperti umur daripada tarikh lahir); atribut nilai gandaan memegang beberapa nilai serentak.",
      },
      {
        id: "f4-2.1.3-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan entiti dalam reka bentuk pangkalan data?",
        options: [
          {
            id: "a",
            text: "Objek unik seperti orang, tempat atau benda yang datanya perlu disimpan",
          },
          {
            id: "b",
            text: "Kata kerja yang menghubungkan dua jadual berasingan melalui operasi pengiraan",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c",
            text: "Nilai tunggal di dalam satu sel jadual seperti angka '92' atau 'Brenda'",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "d",
            text: "Bilangan maksimum baris yang dibenarkan oleh sistem pengoperasian komputer",
          },
        ],
        answer: "a",
        explanation:
          "Entiti merujuk objek unik (orang, tempat, objek, peristiwa atau konsep) dalam sesuatu persekitaran yang mempunyai data deskriptif untuk dikutip dan disimpan sebagai jadual.",
      },
      {
        id: "f4-2.1.3-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Teliti jadual `PENSYARAH` di bawah. Antara berikut, pernyataan manakah yang betul tentang komponen jadual tersebut?",
        code: "PENSYARAH\nID_Pensyarah | Nama            | Fakulti       | Kursus\nAMIN011      | Aminah bt Darus | Bahasa        | Bahasa Melayu\nCHONG012     | Chong Wei Hou   | Fakulti Sains | JAVA",
        options: [
          {
            id: "a",
            text: "PENSYARAH ialah entiti, manakala ID_Pensyarah, Nama, Fakulti dan Kursus ialah atribut",
          },
          {
            id: "b",
            text: "AMIN011 dan CHONG012 ialah atribut, manakala PENSYARAH ialah nilai atribut",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c",
            text: "ID_Pensyarah dan Nama ialah entiti, manakala Aminah bt Darus ialah set hubungan",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "d",
            text: "Setiap lajur mewakili satu kejadian entiti dan setiap baris mewakili satu atribut",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
        ],
        answer: "a",
        explanation:
          "Jadual mewakili entiti (`PENSYARAH`), nama-nama lajur mewakili atribut (`ID_Pensyarah`, `Nama`, `Fakulti`, `Kursus`), dan setiap baris data mewakili satu rekod atau kejadian entiti.",
      },
      {
        id: "f4-2.1.3-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Diberikan fakta persekitaran berikut:\n• Tze-Ming mengambil peperiksaan Matematik Tambahan.\n• Rahmat mengambil peperiksaan Kimia.\n• Ganesh mengambil peperiksaan Perakaunan.\nApakah pasangan `<entiti subjek> <hubungan> <entiti objek>` yang paling tepat?",
        options: [
          {
            id: "a",
            text: "Murid mengambil Peperiksaan",
          },
          {
            id: "b",
            text: "Tze-Ming mengambil Matematik Tambahan",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c",
            text: "Peperiksaan mengambil Rahmat",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "d",
            text: "Mengambil mempunyai Kimia",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "Tze-Ming, Rahmat dan Ganesh ialah kejadian bagi entiti subjek `Murid`; Matematik Tambahan, Kimia dan Perakaunan ialah kejadian bagi entiti objek `Peperiksaan`; perkaitannya ialah kata kerja `mengambil`.",
      },
      {
        id: "f4-2.1.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Jika kekardinalan antara Jadual A dan Jadual B ialah `1:M` (satu ke banyak), apakah syarat hubungan rekod antara kedua-dua jadual tersebut?",
        options: [
          {
            id: "a",
            text: "Satu rekod Jadual A berhubung dengan banyak rekod Jadual B, tetapi setiap rekod Jadual B hanya merujuk satu rekod Jadual A",
          },
          {
            id: "b",
            text: "Satu baris rekod dalam Jadual A hanya boleh dihubungkan kepada tepat satu baris rekod sahaja dalam Jadual B",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "c",
            text: "Banyak baris rekod dalam Jadual A dihubungkan kepada banyak baris rekod dalam Jadual B dan sebaliknya",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "d",
            text: "Tiada sebarang rekod dalam Jadual A dibenarkan mempunyai perkaitan dengan rekod dalam Jadual B",
          },
        ],
        answer: "a",
        explanation:
          "Dalam kekardinalan `1:M`, satu rekod pada bahagian `1` (Jadual A) berpadanan dengan satu atau banyak rekod pada bahagian `M` (Jadual B), namun setiap rekod dalam Jadual B hanya merujuk satu rekod dalam Jadual A.",
      },
      {
        id: "f4-2.1.3-q10",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah bukan semua objek di dalam sesuatu persekitaran sesuai dijadikan entiti dalam pangkalan data?",
        options: [
          {
            id: "a",
            text: "Jika tiada data deskriptif tentang objek itu yang perlu disimpan oleh sistem",
          },
          {
            id: "b",
            text: "Kerana hanya objek fizikal bernyawa seperti manusia sahaja dibenarkan menjadi entiti",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c",
            text: "Kerana sebuah pangkalan data hubungan dihadkan kepada maksimum dua entiti sahaja",
          },
          {
            id: "d",
            text: "Kerana objek abstrak seperti Akaun dan Kursus dilarang sama sekali menjadi entiti",
          },
        ],
        answer: "a",
        explanation:
          "Sesuatu objek (fizikal atau abstrak) hanya dijadikan entiti sekiranya terdapat keperluan pengguna untuk mengutip dan menyimpan data deskriptif (atribut) mengenainya dalam sistem maklumat.",
      },
      {
        id: "f4-2.1.3-q11",
        kind: "mcq",
        skill: "analyse",
        prompt: "Diberikan hubungan-hubungan berikut:\n• Hafiz menaiki bas B12.\n• Mei Yee menaiki bas B07.\n• Ravi menaiki bas B12.\n\nMengapakah ketiga-tiganya membentuk satu **set hubungan**?",
        options: [
          { id: "a", text: "Semuanya mempunyai entiti objek yang sama nilainya, iaitu bas B12" },
          { id: "b", text: "Semuanya pasangan entiti subjek-objek dengan hubungan yang sama" },
          { id: "c", text: "Semuanya mempunyai seorang entiti subjek yang sama, iaitu pemandu" },
          { id: "d", text: "Semuanya ialah atribut yang menerangkan ciri-ciri sebuah bas", misconception: "mc-f4-2a-entity-vs-attribute" },
        ],
        answer: "b",
        explanation: "Hafiz-B12, Mei Yee-B07 dan Ravi-B12 ialah pasangan entiti subjek-objek. Semuanya berkongsi hubungan `menaiki`, maka koleksi pasangan ini ialah satu set hubungan.",
      },
      {
        id: "f4-2.1.3-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dinyatakan oleh kekardinalan (`1:1`, `1:M` atau `M:N`)?",
        options: [
          { id: "a", text: "Bilangan atribut yang perlu dilukis untuk sesuatu entiti dalam gambar rajah", misconception: "mc-f4-2a-entity-vs-attribute" },
          { id: "b", text: "Bilangan rekod yang telah disimpan di dalam sesebuah jadual pangkalan data" },
          { id: "c", text: "Bilangan pengguna yang boleh mencapai pangkalan data pada masa yang sama" },
          { id: "d", text: "Bilangan entiti yang boleh dihubungkan dengan entiti lain melalui set hubungan" },
        ],
        answer: "d",
        explanation: "Kekardinalan merujuk perhubungan antara entiti. Contohnya, `1:M` bermaksud satu entiti boleh dihubungkan dengan lebih daripada satu entiti yang lain.",
      },
      {
        id: "f4-2.1.3-q13",
        kind: "sort",
        skill: "apply",
        prompt: "Asingkan setiap keperluan pengguna mengikut kekardinalan yang betul.",
        buckets: [
          { id: "satu", label: "1:1" },
          { id: "satubanyak", label: "1:M" },
          { id: "banyak", label: "M:N" },
        ],
        cards: [
          { id: "c1", text: "Seorang pesakit ada satu fail rawatan, dan satu fail rawatan milik seorang pesakit sahaja", bucket: "satu" },
          { id: "c2", text: "Sebuah kereta ada satu nombor plat, dan satu nombor plat milik sebuah kereta sahaja", bucket: "satu" },
          { id: "c3", text: "Sebuah negeri ada banyak daerah, tetapi setiap daerah terletak dalam satu negeri sahaja", bucket: "satubanyak", misconception: "mc-f4-2a-cardinality-direction" },
          { id: "c4", text: "Seorang ibu ada beberapa orang anak, tetapi setiap anak ada seorang ibu kandung sahaja", bucket: "satubanyak" },
          { id: "c5", text: "Satu resipi menggunakan banyak bahan, dan setiap bahan digunakan dalam banyak resipi", bucket: "banyak", misconception: "mc-f4-2a-cardinality-direction" },
          { id: "c6", text: "Seorang pelakon berlakon dalam banyak filem, dan setiap filem ada ramai pelakon", bucket: "banyak" },
        ],
        explanation: "Semak kedua-dua arah hubungan. Jika kedua-dua arah satu, `1:1`. Jika satu arah sahaja yang banyak, `1:M`. Jika kedua-dua arah banyak, `M:N`.",
      },
      {
        id: "f4-2.1.3-q14",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap contoh kepada jenis atribut yang betul.",
        buckets: [
          { id: "tunggal", label: "Atribut nilai tunggal" },
          { id: "gandaan", label: "Atribut nilai gandaan" },
        ],
        cards: [
          { id: "c1", text: "Nombor kad pengenalan seorang pekerja", bucket: "tunggal" },
          { id: "c2", text: "Tarikh lahir seorang pesakit", bucket: "tunggal" },
          { id: "c3", text: "Nombor plat sebuah motosikal", bucket: "tunggal" },
          { id: "c4", text: "Nombor-nombor telefon milik seorang pelanggan", bucket: "gandaan" },
          { id: "c5", text: "Bahasa-bahasa yang dikuasai oleh seorang jurubahasa", bucket: "gandaan" },
          { id: "c6", text: "Hobi-hobi seorang murid", bucket: "gandaan" },
        ],
        explanation: "Atribut nilai tunggal memiliki satu nilai sahaja bagi setiap entiti, manakala atribut nilai gandaan boleh memiliki beberapa nilai bagi entiti yang sama.",
      },
      {
        id: "f4-2.1.3-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Teliti jadual `PRODUK` di bawah. Berapakah bilangan atribut dan bilangan rekod dalam jadual ini?",
        code: "KodProduk | NamaProduk | Harga\n----------+------------+------\nP01       | Pensel     | 1.20\nP02       | Buku nota  | 3.50\nP03       | Pembaris   | 1.80\nP04       | Pemadam    | 0.90",
        options: [
          { id: "a", text: "4 atribut dan 3 rekod" },
          { id: "b", text: "3 atribut dan 5 rekod" },
          { id: "c", text: "12 atribut dan 4 rekod" },
          { id: "d", text: "3 atribut dan 4 rekod" },
        ],
        answer: "d",
        explanation: "Setiap lajur ialah satu atribut, jadi ada 3 atribut. Setiap baris data ialah satu rekod, jadi ada 4 rekod. Baris nama atribut tidak dikira sebagai rekod.",
      },
      {
        id: "f4-2.1.3-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Untuk sistem bengkel kereta, Amirul melukis segi empat tepat dan menulis `Proton Saga` di dalamnya sebagai entiti. Apakah pembetulan yang perlu dibuat?",
        options: [
          { id: "a", text: "Tukar simbol kepada rombus kerana entiti dilukis sebagai rombus", misconception: "mc-f4-2a-erd-chen-symbols" },
          { id: "b", text: "Tukar nama kepada `Kereta` kerana nama entiti ialah kata nama umum" },
          { id: "c", text: "Tukar simbol kepada bulatan bujur kerana entiti dilukis sebagai bulatan bujur", misconception: "mc-f4-2a-erd-chen-symbols" },
          { id: "d", text: "Tukar nama kepada `membaiki` kerana nama entiti ialah kata kerja" },
        ],
        answer: "b",
        explanation: "Simbol segi empat tepat sudah betul. `Proton Saga` ialah kata nama khusus, sedangkan nama entiti seharusnya kata nama umum seperti `Kereta`.",
      },
      {
        id: "f4-2.1.3-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang murid melukis gambar rajah terhubung ringkas di bawah untuk sebuah perpustakaan. Apakah yang perlu ditambah supaya gambar rajah itu lengkap?",
        code: "[Ahli] ──── <meminjam> ──── [Buku]",
        options: [
          { id: "a", text: "Nilai data bagi setiap rekod" },
          { id: "b", text: "Nama perisian pangkalan data" },
          { id: "c", text: "Atribut bagi setiap entiti" },
          { id: "d", text: "Entiti kedua yang sama namanya" },
        ],
        answer: "c",
        explanation: "Gambar rajah ringkas hanya menunjukkan entiti dan hubungan. Gambar rajah yang lengkap turut menunjukkan atribut bagi entiti, contohnya `nama` dan `alamat`.",
      },
      {
        id: "f4-2.1.3-q18",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap hubungan dengan kekardinalannya.",
        pairs: [
          { id: "p1", left: "Seorang warganegara mempunyai satu kad pengenalan, dan setiap kad milik seorang sahaja", right: "1:1" },
          { id: "p2", left: "Seorang pelanggan membuat banyak pesanan, dan setiap pesanan milik seorang pelanggan", right: "1:M" },
          { id: "p3", left: "Seorang murid mengambil banyak subjek, dan setiap subjek diambil oleh ramai murid", right: "M:N" },
        ],
        explanation: "Semak hubungan dari kedua-dua arah untuk menentukan \"satu\" atau \"banyak\".",
      },
    ],
  },

  // =========================================================================
  // 4. f4-2.1 — BOSS: Cabaran Penguasaan 2.1: Pangkalan Data Hubungan
  // =========================================================================
  {
    id: "f4-2.1",
    code: "2.1",
    title: "Cabaran Penguasaan 2.1: Pangkalan Data Hubungan",
    titleMs: "Cabaran Penguasaan 2.1: Pangkalan Data Hubungan",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan pemahaman tentang integriti, ketekalan dan kelewahan data, model-model pangkalan data serta komponen entiti, atribut, set hubungan dan kekardinalan.",
    draw: 9,
    items: [
      {
        id: "f4-2.1-b01",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sebuah pasar raya menyimpan rekod produk di dalam dua fail berasingan iaitu Fail Gudang dan Fail Kaunter. Harga sekotak susu dikemas kini kepada RM6.50 di dalam Fail Gudang tetapi kekal RM5.90 di dalam Fail Kaunter. Apakah punca struktur dan isu kualiti data yang tercetus?",
        options: [
          {
            id: "a",
            text: "Berpunca daripada kelewahan data dalam sistem fail sehingga menjejaskan ketekalan data",
          },
          {
            id: "b",
            text: "Berpunca daripada penggunaan kunci primer unik sehingga menyebabkan integriti entiti rosak",
            misconception: "mc-f4-2a-integrity-consistency-swap",
          },
          {
            id: "c",
            text: "Berpunca daripada penormalan 3NF yang menghasilkan terlalu sedikit jadual hubungan",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "d",
            text: "Berpunca daripada model berorientasikan objek yang tidak menyokong atribut harga",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
        ],
        answer: "a",
        explanation:
          "Salinan data harga yang berulang di dua fail berasingan (kelewahan data) menyebabkan kemas kini tidak seragam, lalu harga produk menjadi bercanggah dan hilang ketekalan data.",
      },
      {
        id: "f4-2.1-b02",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih TIGA ciri yang benar mengenai Sistem Pangkalan Data moden berbanding Sistem Pemprosesan Fail.",
        options: [
          {
            id: "a",
            text: "Mengasingkan data daripada perisian aplikasi supaya mudah diuruskan",
          },
          {
            id: "b",
            text: "Mengurangkan pertindihan data (kelewahan) serta mengekalkan ketekalan data",
          },
          {
            id: "c",
            text: "Menyediakan bahasa pertanyaan dan pelbagai paparan mengikut keperluan pengguna",
          },
          {
            id: "d",
            text: "Mewajibkan data disalin berulang kali ke dalam setiap folder pengguna bagi menjamin keselamatan",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "e",
            text: "Tidak memerlukan sebarang storan sekunder kerana semua data kekal di dalam RAM tanpa elektrik",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Sistem Pangkalan Data moden menampilkan pengasingan data dan aplikasi, kurang pertindihan, ketekalan data yang tinggi, keselamatan, pelbagai paparan dan bahasa pertanyaan.",
      },
      {
        id: "f4-2.1-b03",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih DUA model pangkalan data yang berupaya mewakilkan hubungan banyak ke banyak (`M:N`) secara langsung dalam strukturnya.",
        options: [
          {
            id: "a",
            text: "Model Pangkalan Data Rangkaian",
          },
          {
            id: "b",
            text: "Model Pangkalan Data Berorientasikan Objek",
          },
          {
            id: "c",
            text: "Model Pangkalan Data Hierarki",
            misconception: "mc-f4-2a-hierarchy-vs-network",
          },
          {
            id: "d",
            text: "Sistem Pemprosesan Kertas Kabinet Manual",
          },
        ],
        answer: ["a", "b"],
        explanation:
          "Buku teks KSSM menegaskan bahawa Model Rangkaian mengatasi kelemahan Model Hierarki dengan menyokong hubungan banyak induk ke banyak anak (`M:N`), dan Model Berorientasikan Objek turut mempunyai ciri yang sama bagi hubungan `M:N` antara objek.",
      },
      {
        id: "f4-2.1-b04",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyatakan notasi kekardinalan (sama ada `1:1`, `1:M` atau `M:N`) bagi hubungan berikut:\n\"Seorang warganegara Malaysia hanya mempunyai satu kad pengenalan, dan satu kad pengenalan hanya dimiliki oleh seorang warganegara.\"",
        placeholder: "Contoh: 1:M",
        accept: ["1:1", "satu ke satu", "satu-ke-satu"],
        traps: [
          { answer: "1:M", misconception: "mc-f4-2a-cardinality-direction" },
          { answer: "M:N", misconception: "mc-f4-2a-cardinality-direction" },
          { answer: "M:1", misconception: "mc-f4-2a-cardinality-direction" },
        ],
        explanation:
          "Apabila satu kejadian entiti `Warganegara` hanya berpadanan dengan tepat satu kejadian entiti `Kad Pengenalan` dan sebaliknya, kekardinalannya ialah satu ke satu (`1:1`).",
      },
      {
        id: "f4-2.1-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Rekod di bawah dimasukkan satu demi satu, mengikut urutan dari atas ke bawah, ke dalam jadual pendaftaran peserta Kem Kepimpinan Pengawas. Ketik rekod yang sepatutnya **DITOLAK** oleh DBMS kerana melanggar peraturan **integriti entiti** apabila dimasukkan.",
        lines: [
          "No_Pendaftaran | Nama_Peserta       | Tingkatan",
          "123/16         | Adam bin Ali       | 4 Amanah",
          "124/16         | Yap Ling Tzi       | 4 Bakti",
          "125/16         | Suraj A/L Ramu     | 4 Amanah",
          "123/16         | Fatihah bt Roslan  | 4 Cerdas",
        ],
        answer: 4,
        lineTraps: {
          "0": "mc-f4-2a-entity-vs-attribute",
          "3": "mc-f4-2a-pk-non-unique-or-null",
        },
        explanation:
          "Rekod `Adam bin Ali` sah kerana `123/16` belum wujud ketika ia dimasukkan. Baris ke-5 cuba mendaftarkan `Fatihah bt Roslan` menggunakan `No_Pendaftaran` `123/16` yang telah pun digunakan, jadi DBMS menolaknya. Integriti entiti menuntut kunci primer setiap rekod adalah unik dan tidak kosong.",
      },
      {
        id: "f4-2.1-b19",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap istilah pangkalan data dengan contohnya dalam sistem sekolah.",
        pairs: [
          { id: "p1", left: "Entiti", right: "`MURID`, iaitu orang yang datanya disimpan" },
          { id: "p2", left: "Atribut", right: "`namaMurid`, iaitu satu ciri murid" },
          { id: "p3", left: "Hubungan", right: "Murid **mendaftar** subjek" },
          { id: "p4", left: "Kekardinalan", right: "`1:M`, iaitu satu guru mengajar banyak murid" },
        ],
        explanation: "Entiti ialah perkara yang datanya disimpan, atribut ialah cirinya, hubungan mengaitkan dua entiti, dan kekardinalan menunjukkan bilangan yang terlibat.",
      },
      {
        id: "f4-2.1-b07",
        kind: "sort",
        skill: "apply",
        prompt:
          "Berdasarkan penyataan keperluan pangkalan data perpustakaan sekolah, asingkan setiap elemen berikut kepada kategori komponen yang tepat.",
        buckets: [
          { id: "entiti", label: "Entiti" },
          { id: "atribut", label: "Atribut" },
          { id: "kekardinalan", label: "Kekardinalan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Buku",
            bucket: "entiti",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c2",
            text: "Peminjam",
            bucket: "entiti",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c3",
            text: "Tarikh_Pulang",
            bucket: "atribut",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c4",
            text: "Judul_Buku",
            bucket: "atribut",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "c5",
            text: "1:M (Seorang peminjam meminjam banyak salinan buku berlainan kod)",
            bucket: "kekardinalan",
          },
          {
            id: "c6",
            text: "1:1 (Seorang ahli perpustakaan memiliki satu kad keahlian)",
            bucket: "kekardinalan",
          },
        ],
        explanation:
          "`Buku` dan `Peminjam` ialah entiti objek/orang; `Tarikh_Pulang` dan `Judul_Buku` ialah atribut deskriptif; `1:M` dan `1:1` menyatakan kekardinalan perhubungan.",
      },
      {
        id: "f4-2.1-b08",
        kind: "input",
        skill: "apply",
        prompt:
          "Diberikan hubungan-hubungan berikut:\n• Cikgu Saad mengajar Matematik Moden.\n• Cikgu Dinesh mengajar Matematik Tambahan.\n• Cikgu Chong mengajar Bahasa Melayu.\nBerdasarkan format `<entiti subjek> <hubungan> <entiti objek>`, apakah kata kerja yang mewakili `<hubungan>`?",
        placeholder: "Taip kata kerja hubungan",
        accept: ["mengajar", "ajar"],
        traps: [
          { answer: "guru", misconception: "mc-f4-2a-entity-vs-instance" },
          { answer: "cikgu saad", misconception: "mc-f4-2a-entity-vs-instance" },
          { answer: "mata pelajaran", misconception: "mc-f4-2a-entity-vs-attribute" },
        ],
        explanation:
          "Dalam `<entiti subjek> <hubungan> <entiti objek>`, `Guru` ialah entiti subjek, `Mata Pelajaran` ialah entiti objek, dan kata kerja `mengajar` mewakili set hubungan antara kedua-duanya.",
      },
      {
        id: "f4-2.1-b09",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun tiga peringkat evolusi pengurusan data dalam buku teks mengikut urutan kronologi, diikuti langkah terakhir apabila data yang tersimpan digunakan untuk menghasilkan maklumat.",
        steps: [
          {
            id: "s1",
            text: "Sistem Pemprosesan Manual menyimpan rekod kertas di dalam fail dan kabinet menggunakan tenaga manusia",
          },
          {
            id: "s2",
            text: "Sistem Pemprosesan Fail menyimpan dokumen dalam fail digital berasingan melalui sistem pengoperasian",
          },
          {
            id: "s3",
            text: "Sistem Pangkalan Data mengurus koleksi data berstruktur secara berpusat melalui perisian DBMS",
          },
          {
            id: "s4",
            text: "Data yang tersimpan dalam pangkalan data diproses dan dianalisis menjadi maklumat bagi membuat keputusan",
          },
        ],
        misconception: "mc-f4-2a-data-vs-info",
        explanation:
          "Buku teks menghuraikan tiga peringkat evolusi: pemprosesan manual, pemprosesan fail digital, dan sistem pangkalan data melalui DBMS. Langkah terakhir bukan peringkat evolusi keempat; ia menunjukkan data yang tersimpan diproses menjadi maklumat bermakna untuk membuat keputusan.",
      },
      {
        id: "f4-2.1-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Model Pangkalan Data Hubungan sekolah, jadual `MURID` (kunci primer `ID_Murid`) dan jadual `SUBJEK` (kunci primer `Kod_Subjek`) mempunyai hubungan banyak ke banyak (`M:N`). Bagaimanakah kedua-dua jadual ini digabungkan dalam Rajah 2.15 buku teks?",
        options: [
          {
            id: "a",
            text: "Melalui jadual ketiga `PENDAFTARAN` yang mengandungi kunci asing `ID_Murid` dan `Kod_Subjek`",
          },
          {
            id: "b",
            text: "Dengan melukis anak panah terus antara sel nama murid tanpa sebarang atribut kunci",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "c",
            text: "Dengan menukar semua baris jadual `MURID` menjadi kaedah `PaparSubjek()`",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
          {
            id: "d",
            text: "Dengan memadam kunci primer pada kedua-dua jadual supaya semua data bercantum dalam satu lajur",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "Dalam model hubungan, jadual `MURID` dan `SUBJEK` dihubungkan melalui jadual `PENDAFTARAN` yang memegang `ID_Murid` dan `Kod_Subjek` sebagai kunci asing yang merujuk kunci primer jadual masing-masing.",
      },
      {
        id: "f4-2.1-b11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Diberikan fakta berikut:\n• Pengeluar kereta Proton mengeluarkan model Iriz dan Perdana.\n• Pengeluar kereta Perodua mengeluarkan model Axia dan Bezza.\nApakah entiti subjek, entiti objek dan kekardinalan yang paling sesuai?",
        options: [
          {
            id: "a",
            text: "Entiti subjek: Pengeluar Kereta, Entiti objek: Model Kereta, Kekardinalan: 1:M",
          },
          {
            id: "b",
            text: "Entiti subjek: Proton, Entiti objek: Iriz, Kekardinalan: 1:1",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c",
            text: "Entiti subjek: Model Kereta, Entiti objek: Pengeluar Kereta, Kekardinalan: M:N",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "d",
            text: "Entiti subjek: Mengeluarkan, Entiti objek: Kereta, Kekardinalan: 1:1",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "`Pengeluar Kereta` ialah entiti subjek (kata nama umum bagi Proton, Perodua) dan `Model Kereta` ialah entiti objek (Iriz, Perdana, Axia, Bezza) dengan kekardinalan `1:M` kerana satu pengeluar mengeluarkan banyak model kereta.",
      },
      {
        id: "f4-2.1-b12",
        kind: "input",
        skill: "apply",
        prompt: "Sebuah hospital menyimpan nama dan alamat pesakit yang sama di wad, di farmasi dan di kaunter bayaran. Namakan istilah bagi pertindihan data yang berpunca daripada salinan berulang di lokasi yang berlainan ini.",
        accept: ["kelewahan data", "kelewahan", "data redundancy", "redundancy", "kelewahan data (data redundancy)", "data lewah"],
        inputMode: "text",
        placeholder: "Taip istilah",
        explanation: "Kelewahan data (data redundancy) ialah pertindihan data yang berpunca daripada salinan data yang berulang tetapi di lokasi yang berlainan.",
      },
      {
        id: "f4-2.1-b13",
        kind: "input",
        skill: "trace",
        prompt: "Rekod `PENDAFTARAN` di bawah menghubungkan `Murid` dengan `Subjek`. Berapakah bilangan murid yang mendaftar subjek `FZ1`?",
        code: "ID murid | Kod Subjek\n---------+-----------\n123/16   | FZ1\n123/16   | MT1\n124/16   | FZ1\n125/16   | KM1\n125/16   | FZ1\n126/16   | MT1",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip nombor sahaja",
        explanation: "Rekod dengan `FZ1` ialah milik murid `123/16`, `124/16` dan `125/16`, iaitu tiga orang murid. Satu subjek boleh ada banyak murid dan seorang murid boleh ada banyak subjek.",
      },
      {
        id: "f4-2.1-b14",
        kind: "order",
        skill: "apply",
        prompt: "Guru ingin mengetahui prestasi Sejarah kelas 4 Bestari. Susun langkah bagaimana data menjadi maklumat yang berguna.",
        steps: [
          { id: "s1", text: "Kutip markah ujian Sejarah setiap murid" },
          { id: "s2", text: "Simpan semua markah itu dalam pangkalan data" },
          { id: "s3", text: "Proses markah yang disimpan untuk mendapatkan purata kelas" },
          { id: "s4", text: "Gunakan purata kelas untuk memutuskan sama ada kelas tambahan diperlukan" },
        ],
        misconception: "mc-f4-2a-data-vs-info",
        explanation: "Data dikutip, disimpan, kemudian diproses. Hasilnya ialah maklumat, iaitu purata kelas, yang boleh digunakan untuk membuat keputusan.",
      },
      {
        id: "f4-2.1-b15",
        kind: "match",
        skill: "analyse",
        prompt: "Keperluan pengguna: \"Ramai penonton menonton pelbagai filem di pawagam.\" Setiap filem mempunyai tajuk. Padankan setiap elemen dengan komponen reka bentuk yang betul.",
        pairs: [
          { id: "p1", left: "Penonton", right: "Entiti subjek" },
          { id: "p2", left: "menonton", right: "Hubungan" },
          { id: "p3", left: "Filem", right: "Entiti objek" },
          { id: "p4", left: "Tajuk filem", right: "Atribut", misconception: "mc-f4-2a-entity-vs-attribute" },
          { id: "p5", left: "Encik Farid, seorang penonton", right: "Kejadian entiti", misconception: "mc-f4-2a-entity-vs-instance" },
          { id: "p6", left: "`M:N`", right: "Kekardinalan" },
        ],
        explanation: "Penonton ialah pelaku (entiti subjek) dan filem menerima kesan (entiti objek). Kata kerja `menonton` ialah hubungan, tajuk menerangkan ciri filem, dan Encik Farid ialah satu kejadian bagi entiti Penonton.",
      },
      {
        id: "f4-2.1-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Berikut ialah nota ulang kaji seorang murid tentang model pangkalan data. Ketik baris yang **SALAH**.",
        lines: [
          "Model hubungan menyusun data dalam jadual yang ada lajur dan baris.",
          "Model rangkaian menghubungkan rekod melalui penunjuk.",
          "Model hierarki menyokong hubungan banyak induk kepada banyak anak.",
          "Model berorientasikan objek menyimpan takrifan objek dan hubungan.",
          "Model hierarki ialah model yang terawal antara empat model.",
        ],
        answer: 2,
        lineTraps: { "1": "mc-f4-2a-hierarchy-vs-network", "3": "mc-f4-2a-relational-vs-oop" },
        explanation: "Model hierarki menggunakan struktur pokok, jadi satu induk boleh ada banyak anak tetapi model ini tidak menyokong banyak induk kepada banyak anak. Model rangkaian mengatasi kelemahan ini.",
      },
      {
        id: "f4-2.1-b17",
        kind: "multi",
        skill: "analyse",
        prompt: "Nama dan nombor telefon pelanggan sebuah kedai disalin ke dalam lima fail berlainan. Pilih SEMUA akibat yang boleh berlaku jika keadaan ini dibiarkan.",
        options: [
          { id: "a", text: "Kemas kini mengambil masa lama dan mungkin tidak menyeluruh" },
          { id: "b", text: "Data menjadi lebih tekal kerana ada banyak salinan", misconception: "mc-f4-2a-redundancy-is-backup" },
          { id: "c", text: "Data boleh menjadi korup sehingga tidak boleh digunakan lagi" },
          { id: "d", text: "Sumber simpanan digunakan lebih daripada yang diperlukan" },
          { id: "e", text: "Pangkalan data menjadi lebih efisien apabila dicari" },
        ],
        answer: ["a", "c", "d"],
        explanation: "Salinan berulang membazirkan simpanan, melambatkan kemas kini dan boleh menjadikan data korup. Kelewahan menjadikan pangkalan data kurang efisien dan data tidak konsisten.",
      },
      {
        id: "f4-2.1-b18",
        kind: "mcq",
        skill: "apply",
        prompt: "Koperasi sekolah mahu menyimpan data ahli, barang dan jualan dalam bentuk lajur dan baris. Pangkalan data itu mesti mudah dibina dan diuruskan. Model pangkalan data yang manakah paling sesuai?",
        options: [
          { id: "a", text: "Model hubungan" },
          { id: "b", text: "Model hierarki" },
          { id: "c", text: "Model rangkaian" },
          { id: "d", text: "Model berorientasikan objek", misconception: "mc-f4-2a-relational-vs-oop" },
        ],
        answer: "a",
        explanation: "Model hubungan menyusun data dalam jadual yang terdiri daripada lajur dan baris. Model ini juga mudah dibina, digunakan dan diuruskan.",
      },
    ],
  },

  // =========================================================================
  // 5. f4-2.2.1 — Kunci Primer dan Kunci Asing bagi Setiap Entiti
  // =========================================================================
  {
    id: "f4-2.2.1",
    code: "2.2.1",
    title: "Kunci Primer dan Kunci Asing bagi Setiap Entiti",
    titleMs: "Kunci Primer dan Kunci Asing",
    game: "odd-one-out",
    objective:
      "Menentukan kunci primer (termasuk kunci komposit) dan kunci asing yang sesuai bagi setiap entiti serta membezakan ciri dan peranan kedua-dua kunci hubungan.",
    draw: 10,
    items: [
      {
        id: "f4-2.2.1-q01",
        kind: "mcq",
        skill: "recall",
        prompt: "Tiga daripada berikut ialah ciri wajib bagi **kunci primer**. Pilih satu penyataan yang **TERKELUAR** (bukan ciri kunci primer).",
        options: [
          {
            id: "a",
            text: "Boleh dibiarkan kosong (null) jika data belum diperoleh",
          },
          {
            id: "b",
            text: "Mempunyai nilai yang unik bagi mewakili setiap baris rekod",
          },
          {
            id: "c",
            text: "Tidak boleh mengandungi nilai yang sama secara berulang dalam jadual",
          },
          {
            id: "d",
            text: "Mempunyai nilai yang tetap dan tidak mudah berubah",
          },
        ],
        answer: "a",
        explanation:
          "Kunci primer mesti unik, tetap, tidak berulang dan TIDAK BOLEH dibiarkan kosong (null). Menerima nilai null ialah ciri yang boleh berlaku pada kunci asing, bukan kunci primer.",
      },
      {
        id: "f4-2.2.1-q02",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagi entiti `MURID` di sebuah sekolah menengah di Malaysia, tiga atribut berikut sesuai dipertimbangkan sebagai pengecam unik, **KECUALI** satu yang tidak sesuai dijadikan kunci primer. Yang manakah ganjil?",
        options: [
          {
            id: "a",
            text: "Nama_Murid",
          },
          {
            id: "b",
            text: "No_Kad_Pengenalan",
          },
          {
            id: "c",
            text: "ID_Murid",
          },
          {
            id: "d",
            text: "No_Pendaftaran_Sekolah",
          },
        ],
        answer: "a",
        explanation:
          "`Nama_Murid` tidak sesuai dijadikan kunci primer kerana dua orang murid yang berbeza berkemungkinan mempunyai nama yang sama (berulang), berbeza dengan `ID_Murid`, `No_Kad_Pengenalan` atau `No_Pendaftaran_Sekolah`.",
      },
      {
        id: "f4-2.2.1-q03",
        kind: "mcq",
        skill: "understand",
        prompt: "Tiga penyataan berikut menerangkan kepentingan kunci primer dengan betul. Pilih satu penyataan yang **SALAH**.",
        options: [
          {
            id: "a",
            text: "Menggandakan rekod yang sama di dalam banyak jadual supaya ruang storan cepat penuh",
          },
          {
            id: "b",
            text: "Memberikan identiti unik bagi setiap rekod supaya rekod baharu tidak bertindih dengan rekod lama",
          },
          {
            id: "c",
            text: "Mengelakkan pertindihan rekod berulang dan menjimatkan ruang storan komputer",
          },
          {
            id: "d",
            text: "Memudahkan serta mempercepatkan proses carian dan capaian ke atas sesuatu rekod",
          },
        ],
        answer: "a",
        explanation:
          "Kunci primer bertujuan mengelakkan pertindihan rekod, memberikan identiti unik, menjimatkan storan dan memudahkan carian — bukannya menggandakan rekod.",
      },
      {
        id: "f4-2.2.1-q04",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Teliti jadual `VENDOR` dan `PRODUK` di bawah. Antara empat atribut berikut, yang manakah berfungsi sebagai **kunci asing**?",
        code: "VENDOR(KodVendor, NamaVendor, TelefonVendor, PoskodVendor)\nPRODUK(KodProduk, NamaProduk, HargaSeunit, KodVendor)",
        options: [
          {
            id: "a",
            text: "KodVendor di dalam jadual PRODUK",
          },
          {
            id: "b",
            text: "KodVendor di dalam jadual VENDOR",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "c",
            text: "KodProduk di dalam jadual PRODUK",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "d",
            text: "NamaProduk di dalam jadual PRODUK",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "`KodVendor` ialah kunci primer dalam jadual sasaran `VENDOR`. Apabila `KodVendor` dimasukkan ke dalam jadual `PRODUK` untuk mewujudkan hubungan bekalan, ia berperanan sebagai kunci asing dalam `PRODUK`.",
      },
      {
        id: "f4-2.2.1-q05",
        kind: "mcq",
        skill: "understand",
        prompt: "Tiga penyataan berikut adalah benar tentang **kunci asing**, manakala satu penyataan adalah **PALSU**. Pilih yang palsu.",
        options: [
          {
            id: "a",
            text: "Setiap jadual dalam pangkalan data wajib mengandungi sekurang-kurangnya satu kunci asing",
          },
          {
            id: "b",
            text: "Kunci asing mengandungi nilai kunci primer daripada jadual sasaran yang dirujuk",
          },
          {
            id: "c",
            text: "Satu jadual boleh mempunyai lebih daripada satu kunci asing jika berhubung dengan beberapa jadual",
          },
          {
            id: "d",
            text: "Kunci asing boleh menerima nilai kosong (null) sekiranya rekod tersebut tiada hubungan",
          },
        ],
        answer: "a",
        explanation:
          "Tidak semua jadual mempunyai kunci asing! Contohnya jadual induk seperti `PEMINJAM` atau `VENDOR` hanya mempunyai kunci primer dan tiada kunci asing kerana tidak merujuk kunci primer jadual lain.",
      },
      {
        id: "f4-2.2.1-q06",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam jadual `PINJAMAN_BUKU(KodBuku, IDMurid, TarikhPinjam, TarikhPulang)`, sebuah buku boleh dipinjam oleh beberapa murid dan seorang murid boleh meminjam beberapa buku. Setiap murid meminjam buku yang sama **sekali sahaja**. Kunci primer manakah yang paling sesuai?",
        options: [
          {
            id: "a",
            text: "Gabungan komposit `KodBuku` dan `IDMurid`",
          },
          {
            id: "b",
            text: "IDMurid sahaja kerana seorang murid hanya dibenarkan meminjam sebuah buku seumur hidup",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "c",
            text: "TarikhPulang sahaja kerana semua murid memulangkan buku pada hari berbeza",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "d",
            text: "Tiada sebarang kunci primer diperlukan bagi jadual transaksi pinjaman",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Apabila tiada atribut tunggal yang unik bagi setiap baris transaksi (kerana `IDMurid` dan `KodBuku` masing-masing boleh berulang), gabungan beberapa atribut digunakan sebagai kunci primer (kunci komposit).",
      },
      {
        id: "f4-2.2.1-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Anda diberikan jadual murid Tingkatan 4 yang hanya mengandungi tiga lajur: `Nama_Murid`, `Tarikh_Lahir` dan `Alamat_Rumah`. Mengapakah ketiga-tiga atribut ini tidak sesuai dijadikan kunci primer tunggal?",
        options: [
          {
            id: "a",
            text: "Nama dan tarikh lahir boleh sama bagi murid berbeza, dan adik-beradik berkongsi alamat",
          },
          {
            id: "b",
            text: "Ketiga-tiga atribut mengandungi huruf abjad sedangkan kunci primer hanya membenarkan nombor bulat",
          },
          {
            id: "c",
            text: "Ketiga-tiga atribut merupakan atribut terbitan yang tidak wujud secara fizikal dalam jadual",
            misconception: "mc-f4-2a-entity-vs-attribute",
          },
          {
            id: "d",
            text: "Alamat rumah merupakan kata kerja hubungan dan bukannya atribut entiti",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "Kunci primer menuntut nilai yang dijamin unik dan tetap. `Nama_Murid`, `Tarikh_Lahir` dan `Alamat_Rumah` semuanya berisiko berulang bagi murid berbeza (atau berubah apabila berpindah rumah), maka atribut unik seperti `ID_Murid` diperlukan.",
      },
      {
        id: "f4-2.2.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara pasangan perbandingan kunci primer dan kunci asing berikut, yang manakah **TIDAK TEPAT** (ganjil)?",
        options: [
          {
            id: "a",
            text: "Satu jadual boleh mempunyai tiga kunci primer berasingan, tetapi dihadkan kepada satu kunci asing sahaja",
          },
          {
            id: "b",
            text: "Kunci primer tidak menerima nilai kosong (null), manakala kunci asing boleh menerima nilai kosong (null)",
          },
          {
            id: "c",
            text: "Nilai kunci primer tidak boleh berulang, manakala nilai kunci asing boleh berulang pada banyak baris",
          },
          {
            id: "d",
            text: "Kunci primer mengenal pasti rekod jadual semasa, manakala kunci asing menghubungkannya ke jadual sasaran",
          },
        ],
        answer: "a",
        explanation:
          "Setiap jadual hanya boleh mempunyai SATU kunci primer sahaja (sama ada atribut tunggal atau komposit), sebaliknya sebuah jadual boleh mempunyai banyak kunci asing yang merujuk pelbagai jadual sasaran.",
      },
      {
        id: "f4-2.2.1-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Teliti hubungan antara jadual `PEMINJAM(ID_Murid, Nama, No_Telefon)` dan `PINJAMAN(Kod_Buku, ID_Murid, Tarikh_Hantar, Tarikh_Pulang)` dalam Rajah 2.25 buku teks. Mengapakah jadual `PEMINJAM` tidak mempunyai kunci asing?",
        options: [
          {
            id: "a",
            text: "Kerana PEMINJAM ialah jadual induk yang tidak merujuk kunci primer jadual lain",
          },
          {
            id: "b",
            text: "Kerana atribut Nama secara automatik menggantikan fungsi kunci asing dan kunci primer",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "c",
            text: "Kerana pangkalan data hubungan melarang jadual yang mempunyai tiga atribut daripada memiliki kunci",
          },
          {
            id: "d",
            text: "Kerana ID_Murid dalam PEMINJAM dibiarkan kosong (null) untuk semua baris rekod",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "Jadual `PEMINJAM` memegang `ID_Murid` sebagai kunci primer dan tidak merujuk jadual lain, manakala jadual `PINJAMAN` yang memerlukan penghubung mengambil `ID_Murid` sebagai kunci asing.",
      },
      {
        id: "f4-2.2.1-q10",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih TIGA penyataan yang **BENAR** mengenai kunci hubungan dalam pangkalan data hubungan.",
        options: [
          {
            id: "a",
            text: "Kunci hubungan mengekalkan integriti data hubungan apabila jadual besar dipecahkan kepada beberapa jadual",
          },
          {
            id: "b",
            text: "Terdapat dua jenis kunci hubungan utama iaitu kunci primer dan kunci asing",
          },
          {
            id: "c",
            text: "Kunci komposit terbentuk apabila gabungan dua atau lebih atribut diperlukan bersama sebagai satu kunci primer unik",
          },
          {
            id: "d",
            text: "Nilai kunci primer digalakkan berubah setiap minggu supaya sukar diteka oleh pengguna",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "e",
            text: "Kunci asing tidak boleh mempunyai nilai yang sama dengan kunci primer jadual sasaran",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Kunci hubungan (kunci primer termasuk kunci komposit, serta kunci asing) bertindak sebagai penghubung logikal antara jadual supaya carian dan kemas kini mengekalkan integriti data hubungan.",
      },
      {
        id: "f4-2.2.1-q11",
        kind: "multi",
        skill: "apply",
        prompt:
          "Berdasarkan skema `MURID(IDMurid, NamaMurid, KodKelas)`, `KELAS(KodKelas, NamaKelas)` dan `MARKAH(IDMarkah, IDMurid, KodSubjek, Skor)`, pilih TIGA atribut yang bertindak sebagai **kunci asing**.",
        options: [
          {
            id: "a",
            text: "KodKelas di dalam jadual MURID",
          },
          {
            id: "b",
            text: "IDMurid di dalam jadual MARKAH",
          },
          {
            id: "c",
            text: "KodSubjek di dalam jadual MARKAH (merujuk jadual SUBJEK)",
          },
          {
            id: "d",
            text: "IDMurid di dalam jadual MURID",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "e",
            text: "KodKelas di dalam jadual KELAS",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "`IDMurid` dalam `MURID` dan `KodKelas` dalam `KELAS` ialah kunci primer jadual asal masing-masing. Apabila muncul dalam jadual lain (`MURID.KodKelas`, `MARKAH.IDMurid`, `MARKAH.KodSubjek`), atribut tersebut menjadi kunci asing.",
      },
      {
        id: "f4-2.2.1-q12",
        kind: "multi",
        skill: "apply",
        prompt: "Pilih DUA calon atribut yang paling sesuai dijadikan **kunci primer** bagi entiti masing-masing.",
        options: [
          {
            id: "a",
            text: "No_Akaun bagi entiti AKAUN_BANK",
          },
          {
            id: "b",
            text: "Kod_Produk bagi entiti PRODUK_PASAR_RAYA",
          },
          {
            id: "c",
            text: "Harga_Seunit bagi entiti PRODUK_PASAR_RAYA",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "d",
            text: "Baki_Semasa bagi entiti AKAUN_BANK",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
          {
            id: "e",
            text: "Jantina bagi entiti PELANGGAN",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: ["a", "b"],
        explanation:
          "`No_Akaun` dan `Kod_Produk` masing-masing unik, tetap dan tidak kosong bagi setiap rekod, manakala harga, baki akaun dan jantina kerap berulang atau sentiasa berubah.",
      },
      {
        id: "f4-2.2.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Fail pelanggan sebuah kedai penuh dengan nama yang berulang, dan alamat pelanggan yang sama tidak seragam antara satu fail dengan fail yang lain. Mengapakah pangkalan data dengan model hubungan sesuai digunakan?",
        options: [
          { id: "a", text: "Model itu menyimpan semua data pelanggan dan jualan dalam satu jadual yang lebar" },
          { id: "b", text: "Model itu mengatasi masalah kelewahan dan ketidaktekalan data secara berkesan" },
          { id: "c", text: "Model itu tidak memerlukan kunci primer atau kunci asing untuk mencari sesuatu rekod" },
          { id: "d", text: "Model itu membenarkan rekod yang sama disimpan berulang kali sebagai salinan keselamatan", misconception: "mc-f4-2a-redundancy-is-backup" },
        ],
        answer: "b",
        explanation: "Nama berulang ialah kelewahan dan alamat yang tidak seragam ialah ketidaktekalan. Model hubungan mengatasi kedua-dua masalah ini dengan memecahkan data kepada jadual-jadual yang dihubungkan melalui kunci.",
      },
      {
        id: "f4-2.2.1-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Tanpa kunci hubungan, kebolehcapaian data akan terjejas. Apakah maksud **kebolehcapaian** data?",
        options: [
          { id: "a", text: "Pertindihan data di beberapa lokasi yang berlainan" },
          { id: "b", text: "Keseragaman nilai data di semua lokasi simpanan" },
          { id: "c", text: "Pemecahan jadual besar kepada jadual yang lebih kecil" },
          { id: "d", text: "Perkongsian data untuk pengguna yang berbeza" },
        ],
        answer: "d",
        explanation: "Kebolehcapaian merujuk perkongsian data untuk pengguna yang berbeza. Keseragaman data ialah ketekalan, pertindihan data ialah kelewahan, dan pemecahan jadual ialah penormalan.",
      },
      {
        id: "f4-2.2.1-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Teliti jadual `KENDERAAN` di bawah. Atribut yang manakah paling sesuai dijadikan kunci primer?",
        code: "NoPlat   | Jenama  | Warna | Pemilik\n---------+---------+-------+-----------\nVAB 1234 | Proton  | Merah | Lim Wei\nWXY 8888 | Perodua | Biru  | Siti Aminah\nJKL 4321 | Proton  | Biru  | Lim Wei",
        options: [
          { id: "a", text: "`NoPlat`" },
          { id: "b", text: "`Jenama`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "c", text: "`Warna`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "d", text: "`Pemilik`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        answer: "a",
        explanation: "Kunci primer mesti unik dan tidak berulang. `Proton`, `Biru` dan `Lim Wei` semuanya berulang, tetapi setiap kenderaan mempunyai `NoPlat` yang berbeza.",
      },
      {
        id: "f4-2.2.1-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Kunci primer jadual `AHLI` ialah `KodAhli`. Rekod baharu yang manakah boleh dimasukkan ke dalam jadual ini?",
        code: "KodAhli | Nama\n--------+-------\nA01     | Devi\nA02     | Hakim\nA03     | Jia Yi",
        options: [
          { id: "a", text: "`A02 | Devi`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "b", text: "`(kosong) | Hakim`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "c", text: "`A04 | Devi`" },
          { id: "d", text: "`A03 | Hakim`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        answer: "c",
        explanation: "Nilai kunci primer tidak boleh kosong dan tidak boleh berulang. `A02` dan `A03` sudah digunakan. Nama `Devi` boleh berulang kerana `Nama` bukan kunci primer.",
      },
      {
        id: "f4-2.2.1-q17",
        kind: "multi",
        skill: "apply",
        prompt: "Sebuah hotel menggunakan tiga jadual di bawah. Pilih SEMUA atribut yang menjadi **kunci asing** dalam jadual `TEMPAHAN`.",
        code: "BILIK(KodBilik, JenisBilik, Harga)\nPELANGGAN(NoPelanggan, Nama, Telefon)\nTEMPAHAN(NoTempahan, KodBilik, NoPelanggan, TarikhMasuk, TarikhKeluar)",
        options: [
          { id: "a", text: "`NoTempahan`", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "b", text: "`KodBilik`" },
          { id: "c", text: "`NoPelanggan`" },
          { id: "d", text: "`TarikhMasuk`" },
          { id: "e", text: "`TarikhKeluar`" },
        ],
        answer: ["b", "c"],
        explanation: "`KodBilik` ialah kunci primer jadual `BILIK` dan `NoPelanggan` ialah kunci primer jadual `PELANGGAN`. Dalam `TEMPAHAN`, kedua-duanya menjadi kunci asing. `NoTempahan` pula ialah kunci primer `TEMPAHAN` sendiri.",
      },
      {
        id: "f4-2.2.1-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Jadual `KELAB(KodKelab, NamaKelab)` ingin dihubungkan dengan jadual sasaran `GURU(IDGuru, NamaGuru, Telefon)` supaya guru penasihat setiap kelab dapat diketahui. Apakah yang perlu ditambah pada jadual `KELAB`?",
        options: [
          { id: "a", text: "`IDGuru` sebagai kunci primer", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "b", text: "`NamaGuru` sebagai kunci asing" },
          { id: "c", text: "`KodKelab` sebagai kunci asing", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "d", text: "`IDGuru` sebagai kunci asing" },
        ],
        answer: "d",
        explanation: "Jadual yang ingin mewujudkan hubungan menambahkan atribut kunci primer jadual sasaran sebagai kunci asing. Kunci primer `GURU` ialah `IDGuru`.",
      },
      {
        id: "f4-2.2.1-q19",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA penyataan yang betul tentang perbezaan kunci primer dan kunci asing.",
        options: [
          { id: "a", text: "Kunci primer tidak menerima nilai kosong, tetapi kunci asing boleh" },
          { id: "b", text: "Satu jadual ada satu kunci primer, tetapi boleh ada banyak kunci asing" },
          { id: "c", text: "Nilai kunci asing diambil daripada kunci primer jadual sasaran" },
          { id: "d", text: "Nilai kunci primer boleh berulang, tetapi nilai kunci asing mesti unik", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "e", text: "Kunci primer menghubungkan jadual, tetapi kunci asing hanya hiasan" },
        ],
        answer: ["a", "b", "c"],
        explanation: "Kunci primer mesti unik dan tidak kosong, dan hanya ada satu dalam setiap jadual. Kunci asing membawa nilai kunci primer jadual sasaran, boleh kosong dan boleh ada banyak dalam satu jadual.",
      },
      {
        id: "f4-2.2.1-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dua orang ahli gimnasium mempunyai nama yang sama, iaitu Lee Wei. Jadual `AHLI` menggunakan `NoAhli` sebagai kunci primer. Apakah kepentingan kunci primer dalam situasi ini?",
        options: [
          { id: "a", text: "Rekod mereka tidak bertindih dan setiap satu mudah dicari" },
          { id: "b", text: "Nama mereka bertukar secara automatik supaya tidak sama lagi" },
          { id: "c", text: "Rekod mereka digabungkan menjadi satu rekod untuk jimat ruang" },
          { id: "d", text: "Rekod ahli yang kedua ditolak kerana namanya sudah digunakan", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        answer: "a",
        explanation: "`NoAhli` memberikan identiti unik kepada setiap rekod. Rekod lama tidak bertindih dengan rekod baharu dan setiap ahli boleh dicari menggunakan `NoAhli` walaupun nama mereka sama.",
      },
      {
        id: "f4-2.2.1-q21",
        kind: "sort",
        skill: "apply",
        prompt: "Teliti tiga skema ini. Asingkan setiap atribut kepada kunci primer atau kunci asing.",
        code: "KELAS(KodKelas, NamaKelas)\nMURID(IDMurid, NamaMurid, KodKelas)\nPINJAMAN(NoPinjaman, TarikhPinjam, IDMurid)",
        buckets: [
          { id: "b1", label: "Kunci primer" },
          { id: "b2", label: "Kunci asing" },
        ],
        cards: [
          { id: "c1", text: "`KodKelas` dalam `KELAS`", bucket: "b1" },
          { id: "c2", text: "`IDMurid` dalam `MURID`", bucket: "b1" },
          { id: "c3", text: "`NoPinjaman` dalam `PINJAMAN`", bucket: "b1" },
          { id: "c4", text: "`KodKelas` dalam `MURID`", bucket: "b2" },
          { id: "c5", text: "`IDMurid` dalam `PINJAMAN`", bucket: "b2" },
        ],
        explanation: "Kunci primer mengenal pasti setiap rekod dalam jadualnya sendiri. Kunci asing merujuk kunci primer jadual lain.",
      },
    ],
  },

  // =========================================================================
  // 6. f4-2.2.2 — Gambar Rajah Perhubungan Entiti (ERD)
  // =========================================================================
  {
    id: "f4-2.2.2",
    code: "2.2.2",
    title: "Gambar Rajah Perhubungan Entiti (ERD)",
    titleMs: "Gambar Rajah Perhubungan Entiti (ERD)",
    game: "match-up",
    objective:
      "Mengenal pasti simbol komponen asas ERD notasi Chen (entiti, atribut, hubungan dan kekardinalan) serta mengaplikasikan langkah pemodelan ERD berdasarkan situasi.",
    draw: 8,
    items: [
      {
        id: "f4-2.2.2-q01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap komponen Gambar Rajah Perhubungan Entiti (ERD) notasi Chen dengan simbol grafiknya.",
        pairs: [
          {
            id: "p1",
            left: "Entiti",
            right: "Segi empat tepat dengan kata nama entiti ditulis di tengah-tengah",
          },
          {
            id: "p2",
            left: "Hubungan",
            right: "Rombus dengan label kata kerja perhubungan di tengah-tengah",
          },
          {
            id: "p3",
            left: "Atribut",
            right: "Elips (bulatan bujur) yang disambungkan ke entiti menggunakan garis lurus",
          },
          {
            id: "p4",
            left: "Kekardinalan",
            right: "Label kuantiti seperti 1:1, 1:M atau M:N di atas garis penghubung entiti dan hubungan",
          },
        ],
        explanation:
          "Dalam ERD notasi Chen yang digunakan dalam KSSM Sains Komputer: segi empat tepat mewakili entiti, rombus mewakili hubungan, elips mewakili atribut dan 1/M/N pada garis menunjukkan kekardinalan.",
      },
      {
        id: "f4-2.2.2-q02",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap jenis elemen persekitaran entiti lazim (Jadual 2.6 buku teks) dengan contoh entiti yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Orang",
            right: "Guru, Murid, Doktor",
          },
          {
            id: "p2",
            left: "Tempat",
            right: "Negara, Negeri, Daerah, Bandar",
          },
          {
            id: "p3",
            left: "Objek",
            right: "Produk, Kenderaan, Peralatan, Bangunan",
          },
          {
            id: "p4",
            left: "Kejadian (peristiwa)",
            right: "Pendaftaran, Permohonan, Rayuan, Transaksi",
          },
          {
            id: "p5",
            left: "Konsep",
            right: "Akaun, Kursus",
          },
        ],
        explanation:
          "Entiti boleh terdiri daripada elemen fizikal (Orang, Tempat, Objek) mahupun elemen berbentuk abstrak (Kejadian seperti Transaksi/Pendaftaran dan Konsep seperti Akaun/Kursus).",
      },
      {
        id: "f4-2.2.2-q03",
        kind: "match",
        skill: "understand",
        prompt: "Padankan jenis entiti berikut dengan takrifannya dalam pemodelan ERD.",
        pairs: [
          {
            id: "p1",
            left: "Entiti Teguh",
            right: "Entiti yang kewujudannya berdikari dan tidak bergantung pada entiti lain",
          },
          {
            id: "p2",
            left: "Entiti Lemah",
            right: "Entiti yang kewujudannya bergantung pada entiti lain",
          },
          {
            id: "p3",
            left: "Entiti Bersama",
            right: "Entiti penghubung yang wujud bersama hasil hubungan antara satu atau banyak jenis entiti lain",
          },
        ],
        explanation:
          "Tiga jenis entiti dalam pemodelan data ialah entiti teguh (wujud sendiri), entiti lemah (bergantung pada entiti lain) dan entiti bersama (terjadi bersama antara beberapa entiti).",
      },
      {
        id: "f4-2.2.2-q04",
        kind: "match",
        skill: "apply",
        prompt: "Padankan lakaran ERD teks berikut dengan tafsiran keperluan pengguna yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "[Warga] ──1── <mempunyai> ──1── [KadPengenalan]",
            right: "Seorang warganegara hanya mempunyai satu kad pengenalan sahaja",
          },
          {
            id: "p2",
            left: "[Guru] ──1── <ajar> ──M── [Murid]",
            right: "Seorang guru mengajar ramai murid dalam sesuatu kelas",
          },
          {
            id: "p3",
            left: "[Pelanggan] ──M── <membeli> ──N── [Barang]",
            right: "Ramai pelanggan pasar raya membeli pelbagai jenis barangan",
          },
          {
            id: "p4",
            left: "[Pelanggan] ──1── <memiliki> ──M── [Akaun]",
            right: "Seorang pelanggan bank boleh memiliki satu atau lebih akaun bank",
          },
        ],
        explanation:
          "Bacaan ERD bermula daripada entiti subjek, melalui kata kerja dalam rombus `<hubungan>`, ke entiti objek mengikut tanda kekardinalan `1:1`, `1:M` atau `M:N`.",
      },
      {
        id: "f4-2.2.2-q05",
        kind: "match",
        skill: "apply",
        prompt:
          "Berdasarkan situasi 'Seorang pelanggan bank memiliki sekurang-kurangnya satu akaun; pelanggan mempunyai nama dan NoKP; akaun mempunyai NoAkaun dan baki', padankan elemen dengan perwakilan ERD yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Pelanggan dan Akaun",
            right: "Dilukis menggunakan dua simbol segi empat tepat sebagai entiti",
          },
          {
            id: "p2",
            left: "memiliki",
            right: "Dilukis menggunakan simbol rombus di antara entiti Pelanggan dan Akaun",
          },
          {
            id: "p3",
            left: "NoKP dan Nama",
            right: "Dilukis dalam simbol elips yang disambung terus ke segi empat tepat Pelanggan",
          },
          {
            id: "p4",
            left: "NoAkaun dan Baki",
            right: "Dilukis dalam simbol elips yang disambung terus ke segi empat tepat Akaun",
          },
        ],
        explanation:
          "Setiap atribut mesti disambungkan dengan garis lurus kepada entiti pemiliknya sahaja (`NoKP` dan `Nama` pada `Pelanggan`; `NoAkaun` dan `Baki` pada `Akaun`), manakala `memiliki` berada dalam rombus hubungan.",
      },
      {
        id: "f4-2.2.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah fungsi utama Gambar Rajah Perhubungan Entiti (ERD) dalam pembangunan pangkalan data?",
        options: [
          {
            id: "a",
            text: "Teknik grafik memodelkan data secara konseptual tanpa terikat kepada DBMS tertentu",
          },
          {
            id: "b",
            text: "Bahasa pengaturcaraan untuk menulis pertanyaan SQL dan mencetak borang laporan akhir",
          },
          {
            id: "c",
            text: "Perkakasan storan fizikal untuk menyandarkan fail cakera keras secara automatik",
          },
          {
            id: "d",
            text: "Teknik menyulitkan kata laluan pengguna supaya tidak dapat dibaca oleh pentadbir",
          },
        ],
        answer: "a",
        explanation:
          "ERD ialah teknik grafik pemodelan data secara konseptual yang menggambarkan struktur entiti, atribut dan hubungan persekitaran sebelum dilaksanakan dalam mana-mana DBMS.",
      },
      {
        id: "f4-2.2.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Susunan langkah asas manakah yang betul semasa melukis ERD bagi sesuatu persekitaran sistem?",
        options: [
          {
            id: "a",
            text: "Kenal pasti data → Kelompokkan data sebagai entiti → Kenal pasti hubungan dan kekardinalan",
          },
          {
            id: "b",
            text: "Lukis rombus hubungan dahulu → Cipta borang cetakan → Padam semua atribut kunci primer",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
          {
            id: "c",
            text: "Laksanakan penormalan 3NF dahulu → Gabungkan jadual kepada 0NF → Lukis elips sebagai entiti",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "d",
            text: "Pilih perisian DBMS dahulu → Tulis kod Java → Lukis anak panah model hierarki",
          },
        ],
        answer: "a",
        explanation:
          "Langkah melukis ERD bermula dengan mengenal pasti keperluan data dari persekitaran, mengelompokkan data berkaitan secara logikal kepada entiti (berserta atribut), dan mengenal pasti perkaitan (hubungan serta kekardinalan) antara entiti.",
      },
      {
        id: "f4-2.2.2-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang pelajar melukis perkataan `mendaftar` di dalam simbol segi empat tepat, manakala `Murid` dan `Kursus` dilukis di dalam simbol rombus. Apakah kesilapan rajah tersebut?",
        options: [
          {
            id: "a",
            text: "Simbol tertukar: `Murid` dan `Kursus` sepatutnya dalam segi empat tepat, `mendaftar` dalam rombus",
          },
          {
            id: "b",
            text: "`Murid` dan `Kursus` sepatutnya dilukis di dalam simbol elips kerana kedua-duanya ialah atribut",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
          {
            id: "c",
            text: "`mendaftar` sepatutnya dilukis di dalam simbol elips sebagai kunci primer",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
          {
            id: "d",
            text: "Tiada sebarang kesilapan kerana semua bentuk geometri mempunyai maksud yang sama dalam ERD",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "Mengikut piawaian ERD notasi Chen, kata nama entiti (`Murid`, `Kursus`) wajib dilukis menggunakan segi empat tepat dan kata kerja hubungan (`mendaftar`) wajib dilukis menggunakan rombus.",
      },
      {
        id: "f4-2.2.2-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Jasmin Kaur sering mengunjungi pameran buku untuk membeli pelbagai buku daripada pelbagai genre, dan setiap tajuk buku di pameran itu turut dibeli oleh ramai pengunjung lain. Bagaimanakah kekardinalan ERD antara entiti `Pengunjung` dan `Buku` dilabelkan?",
        options: [
          {
            id: "a",
            text: "M di sebelah Pengunjung dan N di sebelah Buku bagi hubungan membeli (M:N)",
          },
          {
            id: "b",
            text: "1 di sebelah Pengunjung dan 1 di sebelah Buku kerana Jasmin seorang sahaja disebut (1:1)",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "c",
            text: "Jasmin Kaur dijadikan nama entiti segi empat tepat dan membeli dijadikan elips atribut",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "d",
            text: "Tiada garis hubungan diperlukan antara Pengunjung dan Buku",
          },
        ],
        answer: "a",
        explanation:
          "Ramai pengunjung membeli banyak buku dan sesuatu buku dibeli oleh ramai pengunjung, maka entiti umum ialah `Pengunjung` dan `Buku` dengan hubungan `membeli` berkekardinalan `M:N`.",
      },
      {
        id: "f4-2.2.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt: "Selain ERD konseptual, apakah dua lagi jenis ERD yang dinyatakan dalam informasi tambahan buku teks?",
        options: [
          {
            id: "a",
            text: "ERD logikal dan ERD fizikal",
          },
          {
            id: "b",
            text: "ERD manual dan ERD kabinet",
          },
          {
            id: "c",
            text: "ERD separa dan ERD transitif",
            misconception: "mc-f4-2a-erd-vs-normalisation",
          },
          {
            id: "d",
            text: "ERD perduaan dan ERD perpuluhan",
          },
        ],
        answer: "a",
        explanation:
          "Terdapat tiga peringkat/jenis ERD dalam kejuruteraan pangkalan data iaitu ERD konseptual, ERD logikal dan ERD fizikal.",
      },
      {
        id: "f4-2.2.2-q11",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah kantin mahu membina pangkalan data jualan. Pilihan yang manakah sesuai dijadikan **entiti** dengan alasan yang betul?",
        options: [
          { id: "a", text: "`membeli`, kerana ia menghubungkan pelanggan dengan makanan" },
          { id: "b", text: "`Makanan`, kerana ada data tentangnya untuk disimpan" },
          { id: "c", text: "`RM2.50`, kerana ia ialah harga yang mesti direkodkan" },
          { id: "d", text: "`murah`, kerana ia menerangkan makanan yang dijual", misconception: "mc-f4-2a-entity-vs-attribute" },
        ],
        answer: "b",
        explanation: "Entiti ialah sesuatu yang mempunyai data untuk disimpan dan dilabelkan dengan kata nama. `membeli` ialah hubungan, manakala `RM2.50` ialah nilai atribut.",
      },
      {
        id: "f4-2.2.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Entiti boleh berbentuk fizikal atau abstrak. Senarai manakah yang mengandungi entiti **abstrak** sahaja?",
        options: [
          { id: "a", text: "Doktor, negeri, kenderaan" },
          { id: "b", text: "Akaun, bangunan, murid" },
          { id: "c", text: "Kursus, pendaftaran, akaun" },
          { id: "d", text: "Transaksi, bandar, guru" },
        ],
        answer: "c",
        explanation: "Konsep (kursus, akaun) dan kejadian (pendaftaran) berbentuk abstrak. Orang, objek dan tempat seperti murid, bangunan dan bandar berbentuk fizikal.",
      },
      {
        id: "f4-2.2.2-q13",
        kind: "match",
        skill: "apply",
        prompt: "Sebuah hospital menyenaraikan lima entiti. Padankan setiap entiti dengan jenis dan bentuknya.",
        pairs: [
          { id: "p1", left: "Jururawat", right: "Orang (fizikal)" },
          { id: "p2", left: "Daerah", right: "Tempat (fizikal)" },
          { id: "p3", left: "Ambulans", right: "Objek (fizikal)" },
          { id: "p4", left: "Permohonan cuti", right: "Peristiwa atau kejadian (abstrak)" },
          { id: "p5", left: "Akaun", right: "Konsep (abstrak)" },
        ],
        explanation: "Orang, tempat dan objek boleh dilihat, jadi berbentuk fizikal. Permohonan ialah peristiwa dan akaun ialah konsep, jadi kedua-duanya berbentuk abstrak.",
      },
      {
        id: "f4-2.2.2-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah agensi menyimpan data tentang entiti `Rumah`. Senarai manakah yang mengandungi **atribut** bagi entiti `Rumah` sahaja?",
        options: [
          { id: "a", text: "Alamat, harga, bilangan bilik" },
          { id: "b", text: "Pembeli, ejen, bank", misconception: "mc-f4-2a-entity-vs-attribute" },
          { id: "c", text: "Membeli, menyewa, menjual" },
          { id: "d", text: "Alamat, pembeli, menyewa", misconception: "mc-f4-2a-entity-vs-attribute" },
        ],
        answer: "a",
        explanation: "Atribut ialah ciri atau sifat entiti. Alamat, harga dan bilangan bilik menerangkan sebuah rumah. Pembeli ialah entiti lain, manakala menyewa ialah hubungan.",
      },
      {
        id: "f4-2.2.2-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam ERD di bawah, label `1` dan `M` ditulis pada garis. Apakah yang ditunjukkan oleh label ini?",
        code: "[Guru] ──1── <menyelia> ──M── [Projek]",
        options: [
          { id: "a", text: "Bilangan atribut: `Guru` ada satu atribut, `Projek` ada banyak", misconception: "mc-f4-2a-entity-vs-attribute" },
          { id: "b", text: "Urutan lukisan: `Guru` dilukis dahulu, `Projek` dilukis kemudian" },
          { id: "c", text: "Kuantiti entiti: seorang guru menyelia banyak projek" },
          { id: "d", text: "Kuantiti entiti: sebuah projek diselia oleh ramai guru", misconception: "mc-f4-2a-cardinality-direction" },
        ],
        answer: "c",
        explanation: "Label ini ialah kekardinalan, iaitu kuantiti entiti dalam perhubungan. `1` di sebelah `Guru` dan `M` di sebelah `Projek` bermaksud seorang guru menyelia banyak projek.",
      },
      {
        id: "f4-2.2.2-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Keperluan: \"Seorang pelanggan boleh membuat banyak tempahan, tetapi setiap tempahan dibuat oleh seorang pelanggan sahaja.\" Seorang murid melukis ERD di bawah. Apakah pembetulan yang perlu dibuat?",
        code: "[Pelanggan] ──1── <membuat> ──1── [Tempahan]",
        options: [
          { id: "a", text: "Tukar label di sebelah `Pelanggan` kepada `M`", misconception: "mc-f4-2a-cardinality-direction" },
          { id: "b", text: "Tukar `membuat` kepada simbol segi empat", misconception: "mc-f4-2a-erd-chen-symbols" },
          { id: "c", text: "Tukar kedua-dua label kepada `M` dan `N`", misconception: "mc-f4-2a-cardinality-direction" },
          { id: "d", text: "Tukar label di sebelah `Tempahan` kepada `M`" },
        ],
        answer: "d",
        explanation: "Seorang pelanggan ada banyak tempahan, jadi label di sebelah `Tempahan` ialah `M`. Setiap tempahan ada seorang pelanggan sahaja, jadi label di sebelah `Pelanggan` kekal `1`.",
      },
      {
        id: "f4-2.2.2-q17",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap istilah ERD dengan maksudnya.",
        pairs: [
          { id: "p1", left: "ERD", right: "Teknik grafik untuk memodelkan data" },
          { id: "p2", left: "Entiti", right: "Sesuatu yang mempunyai data untuk disimpan" },
          { id: "p3", left: "Atribut", right: "Ciri atau sifat sesuatu entiti", misconception: "mc-f4-2a-entity-vs-attribute" },
          { id: "p4", left: "Hubungan", right: "Perkaitan yang wujud antara dua entiti" },
          { id: "p5", left: "Kekardinalan", right: "Kuantiti entiti dalam perhubungan" },
        ],
        explanation: "ERD memodelkan persekitaran melalui entiti, atribut dan hubungan. Kekardinalan pula menunjukkan kuantiti entiti yang terlibat dalam sesuatu hubungan.",
      },
      {
        id: "f4-2.2.2-q18",
        kind: "sort",
        skill: "analyse",
        prompt: "Perpustakaan merekod buku yang dipinjam dan dipulangkan oleh murid. Asingkan setiap perkataan untuk ERD sistem ini.",
        buckets: [
          { id: "b1", label: "Entiti" },
          { id: "b2", label: "Atribut" },
          { id: "b3", label: "Hubungan" },
        ],
        cards: [
          { id: "c1", text: "MURID", bucket: "b1" },
          { id: "c2", text: "BUKU", bucket: "b1" },
          { id: "c3", text: "namaMurid", bucket: "b2" },
          { id: "c4", text: "tajukBuku", bucket: "b2" },
          { id: "c5", text: "meminjam", bucket: "b3" },
          { id: "c6", text: "memulangkan", bucket: "b3" },
        ],
        explanation: "Entiti ialah kata nama yang datanya disimpan, atribut ialah ciri entiti, dan hubungan ialah kata kerja yang mengaitkan entiti.",
      },
    ],
  },

  // =========================================================================
  // 7. f4-2.2.3 — Menukar ERD kepada Skema Hubungan
  // =========================================================================
  {
    id: "f4-2.2.3",
    code: "2.2.3",
    title: "Menukar ERD kepada Skema Hubungan",
    titleMs: "Mereka Bentuk Pangkalan Data Hubungan",
    game: "code-complete",
    objective:
      "Menukar Gambar Rajah Perhubungan Entiti (ERD) kepada skema hubungan dalam format penyataan teks NAMA_ENTITI(Atribut1 <KP>, Atribut2 <KA>, ...) dengan tepat.",
    draw: 9,
    items: [
      {
        id: "f4-2.2.3-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan penanda kunci primer pada penyataan teks skema hubungan di bawah mengikut format piawai buku teks KSSM (termasuk kurungan sudut):",
        code: "MURID(IDMurid ____, Nama, Jantina, Tingkatan)",
        placeholder: "Taip penanda dengan kurungan sudut...",
        accept: ["<KP>"],
        traps: [
          { answer: "KP", misconception: "mc-f4-2a-schema-syntax" },
          { answer: "<KA>", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "KA", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "#", misconception: "mc-f4-2a-schema-syntax" },
          { answer: "<PK>", misconception: "mc-f4-2a-schema-syntax" },
        ],
        explanation:
          "Dalam penyataan teks skema hubungan KSSM, atribut yang berfungsi sebagai kunci primer ditandakan dengan menambah `<KP>` selepas nama atribut.",
      },
      {
        id: "f4-2.2.3-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan penanda kunci asing bagi atribut `KodVendor` dalam skema hubungan `PRODUK` di bawah mengikut format piawai KSSM (termasuk kurungan sudut):",
        code: "VENDOR(KodVendor <KP>, NamaVendor, TelefonVendor)\nPRODUK(KodProduk <KP>, NamaProduk, HargaSeunit, KodVendor ____)",
        placeholder: "Taip penanda dengan kurungan sudut...",
        accept: ["<KA>"],
        traps: [
          { answer: "KA", misconception: "mc-f4-2a-schema-syntax" },
          { answer: "<KP>", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "KP", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "<FK>", misconception: "mc-f4-2a-schema-syntax" },
        ],
        explanation:
          "Atribut yang berfungsi sebagai kunci asing ditandakan dengan menambah `<KA>` selepas nama atribut berkenaan dalam skema hubungan.",
      },
      {
        id: "f4-2.2.3-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Teliti ERD hubungan `1:M` berikut. Lengkapkan atribut kunci asing berserta penandanya (format `NamaAtribut <KA>`) di tempat kosong `____` dalam skema `AKAUN`:",
        code: "[PELANGGAN] (NoKP, Nama, Alamat) ──1── <memiliki> ──M── [AKAUN] (NoAkaun, JenisAkaun, Baki)\n\nPELANGGAN(NoKP <KP>, Nama, Alamat)\nAKAUN(NoAkaun <KP>, JenisAkaun, Baki, ____)",
        placeholder: "Contoh: IDMurid <KA>",
        accept: ["NoKP <KA>", "NoKP<KA>"],
        traps: [
          { answer: "NoKP <KP>", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "NoKP", misconception: "mc-f4-2a-schema-syntax" },
          { answer: "NoAkaun <KA>", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "Nama <KA>", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        explanation:
          "Bagi hubungan `1:M` antara `PELANGGAN` (1) dan `AKAUN` (M), kunci primer `NoKP` daripada `PELANGGAN` dimasukkan ke dalam skema `AKAUN` sebagai `NoKP <KA>`.",
      },
      {
        id: "f4-2.2.3-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Diberikan ERD `[KELAS] ──1── <menempatkan> ──M── [MURID]` dengan `KELAS` mempunyai kunci primer `KodKelas <KP>` dan `MURID` mempunyai kunci primer `IDMurid <KP>`. Antara `KELAS` dan `MURID`, tuliskan nama skema entiti yang mesti menerima atribut `KodKelas <KA>`.",
        placeholder: "Taip KELAS atau MURID",
        accept: ["MURID", "Skema MURID", "Jadual MURID"],
        traps: [
          { answer: "KELAS", misconception: "mc-f4-2a-fk-placement-reversed" },
          { answer: "Jadual KELAS", misconception: "mc-f4-2a-fk-placement-reversed" },
          { answer: "MENEMPATKAN", misconception: "mc-f4-2a-erd-chen-symbols" },
        ],
        explanation:
          "Dalam hubungan `1:M`, kunci asing sentiasa diletakkan pada entiti bahagian `M` (`MURID`), kerana setiap murid mempunyai satu `KodKelas` sahaja manakala satu kelas mempunyai ramai murid.",
      },
      {
        id: "f4-2.2.3-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam skema jadual penghubung `PINJAMAN` di bawah, kedua-dua `KodBuku` dan `IDMurid` bersama-sama membentuk kunci primer komposit sambil masing-masing merujuk jadual `BUKU` dan `MURID`. Lengkapkan kedua-dua penanda kunci pada `IDMurid`:",
        code: "BUKU(KodBuku <KP>, NamaBuku, Pengarang)\nMURID(IDMurid <KP>, NamaMurid)\nPINJAMAN(KodBuku <KP> <KA>, IDMurid ____, TarikhPinjam, TarikhHantar)",
        placeholder: "Taip kedua-dua penanda...",
        accept: ["<KP> <KA>", "<KP><KA>", "<KA> <KP>", "<KA><KP>"],
        traps: [
          { answer: "<KP>", misconception: "mc-f4-2a-schema-syntax" },
          { answer: "<KA>", misconception: "mc-f4-2a-schema-syntax" },
        ],
        explanation:
          "Apabila sesuatu atribut menjadi sebahagian daripada kunci primer komposit dan serentak menjadi kunci asing kepada jadual induk, kedua-dua penanda `<KP> <KA>` ditulis selepas nama atribut tersebut.",
      },
      {
        id: "f4-2.2.3-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Tukar ERD entiti tunggal berikut kepada nama entiti skema hubungan di tempat kosong `____`:\nEntiti: `Peserta` dengan atribut `NoKP` (unik), `Nama`, `Umur`, `Tingkatan`.",
        code: "____(NoKP <KP>, Nama, Umur, Tingkatan)",
        placeholder: "Taip nama entiti",
        accept: ["PESERTA"],
        traps: [
          { answer: "NoKP", misconception: "mc-f4-2a-entity-vs-attribute" },
          { answer: "MURID", misconception: "mc-f4-2a-schema-syntax" },
        ],
        explanation:
          "Dalam penyataan teks skema hubungan, nama entiti ditulis di hadapan tanda kurungan dengan huruf besar iaitu `PESERTA(NoKP <KP>, Nama, Umur, Tingkatan)`.",
      },
      {
        id: "f4-2.2.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara ERD dan skema (set) hubungan, yang manakah lebih mudah disunting berulang kali semasa proses analisis struktur jadual?",
        options: [
          {
            id: "a",
            text: "Skema hubungan mudah disunting berulang kali, manakala ERD sesuai untuk lakaran awal",
          },
          {
            id: "b",
            text: "ERD jauh lebih ringkas ditaip dalam satu baris teks berbanding penyataan teks skema hubungan",
          },
          {
            id: "c",
            text: "Skema hubungan tidak menunjukkan sebarang kunci primer atau kunci asing berbanding ERD",
            misconception: "mc-f4-2a-schema-syntax",
          },
          {
            id: "d",
            text: "Kedua-duanya tidak boleh diubah langsung sebaik sahaja dilakar di atas kertas",
          },
        ],
        answer: "a",
        explanation:
          "Buku teks menyatakan bahawa ERD sesuai digunakan untuk melakar entiti, atribut dan hubungan secara visual, manakala set/skema hubungan lebih mudah disunting berulang kali semasa analisis seperti penormalan.",
      },
      {
        id: "f4-2.2.3-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Pilih penyataan teks skema hubungan yang **BETUL** bagi menukar ERD `[GURU] (IDGuru, NamaGuru) ──1── <ajar> ──M── [SUBJEK] (KodSubjek, NamaSubjek)`.",
        options: [
          {
            id: "a",
            text: "GURU(IDGuru <KP>, NamaGuru) dan SUBJEK(KodSubjek <KP>, NamaSubjek, IDGuru <KA>)",
          },
          {
            id: "b",
            text: "GURU(IDGuru <KP>, NamaGuru, KodSubjek <KA>) dan SUBJEK(KodSubjek <KP>, NamaSubjek)",
            misconception: "mc-f4-2a-fk-placement-reversed",
          },
          {
            id: "c",
            text: "GURU(IDGuru <KA>, NamaGuru) dan SUBJEK(KodSubjek <KA>, NamaSubjek)",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "d",
            text: "AJAR(IDGuru, NamaGuru, KodSubjek, NamaSubjek)",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "`IDGuru <KP>` menjadi kunci primer `GURU`, `KodSubjek <KP>` menjadi kunci primer `SUBJEK`, dan oleh sebab seorang guru mengajar banyak subjek (`1:M`), `IDGuru <KA>` diletakkan di dalam `SUBJEK`.",
      },
      {
        id: "f4-2.2.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah tiga pertimbangan utama dalam mereka bentuk pangkalan data hubungan yang baik mengikut Rajah 2.31 buku teks?",
        options: [
          {
            id: "a",
            text: "Data lengkap yang diperlukan sahaja, model yang sesuai, serta mudah disimpan, dicari dan dikemas kini",
          },
          {
            id: "b",
            text: "Menyimpan sebanyak mungkin lajur lewah, menggabungkan semua entiti dalam satu jadual lebar dan mengelakkan kunci primer",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "c",
            text: "Menggunakan kata nama khusus sebagai nama jadual, membiarkan kunci primer kosong dan menyembunyikan hubungan",
            misconception: "mc-f4-2a-entity-vs-instance",
          },
          {
            id: "d",
            text: "Memastikan setiap jadual mempunyai sekurang-kurangnya sepuluh kunci asing walaupun tiada hubungan",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Tiga pertimbangan utama reka bentuk pangkalan data ialah mengandungi data lengkap yang diperlukan sahaja, memilih model pangkalan data yang sesuai (seperti model hubungan), dan memudahkan penyimpanan, pencarian serta pengemaskinian.",
      },
      {
        id: "f4-2.2.3-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menukar ERD hubungan `1:M` kepada penyataan teks skema hubungan mengikut urutan kerja yang sistematik.",
        steps: [
          {
            id: "s1",
            text: "Kenal pasti setiap entiti dalam ERD dan tulis NAMA_ENTITI dalam huruf besar diikuti tanda kurungan",
          },
          {
            id: "s2",
            text: "Senaraikan semua atribut milik setiap entiti di dalam kurungan jadual masing-masing",
          },
          {
            id: "s3",
            text: "Tentukan atribut unik bagi setiap entiti dan tandakan kunci primer dengan akhiran <KP>",
          },
          {
            id: "s4",
            text: "Salin atribut kunci primer daripada entiti bahagian '1' ke dalam skema entiti bahagian 'M' dengan penanda <KA>",
          },
        ],
        misconception: "mc-f4-2a-fk-placement-reversed",
        explanation:
          "Penukaran ERD `1:M` ke skema hubungan dimulakan dengan menulis nama entiti dan senarai atributnya, menetapkan `<KP>` setiap entiti, kemudian menghubungkan jadual dengan menyalin `<KP>` bahagian `1` sebagai `<KA>` pada bahagian `M`.",
      },
      {
        id: "f4-2.2.3-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Bagi pertandingan 'Mereka Cipta Replika Robot', susun proses menghasilkan skema hubungan daripada pernyataan masalah sehingga perwakilan grafik satu-baris siap.",
        steps: [
          {
            id: "s1",
            text: "Analisis situasi pertandingan untuk mengenal pasti butiran peserta yang perlu disimpan seperti NoKP, Nama, Umur, Jantina dan Kelas",
          },
          {
            id: "s2",
            text: "Lakar ERD dengan entiti PESERTA (segi empat tepat) yang dihubungkan kepada elips atribut-atributnya",
          },
          {
            id: "s3",
            text: "Pilih NoKP sebagai pengecam unik dan tulis penyataan teks PESERTA(NoKP <KP>, Nama, Umur, Jantina, Kelas)",
          },
          {
            id: "s4",
            text: "Lukis jadual perwakilan grafik satu-baris berlabel PESERTA di atas dengan lajur NoKP <KP> diikuti atribut-atribut lain",
          },
        ],
        misconception: "mc-f4-2a-schema-syntax",
        explanation:
          "Daripada situasi masalah, pereka bentuk mengenal pasti keperluan data, melakar ERD, menterjemahkannya kepada penyataan teks skema hubungan dengan `<KP>`, dan boleh mewakilinya sebagai jadual grafik satu-baris.",
      },
      {
        id: "f4-2.2.3-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Set hubungan dihasilkan daripada ERD. Apakah dua format untuk menyatakan set hubungan?",
        options: [
          { id: "a", text: "Kunci primer dan kunci asing" },
          { id: "b", text: "Penyataan teks dan perwakilan grafik" },
          { id: "c", text: "Entiti teguh dan entiti lemah" },
          { id: "d", text: "Hubungan satu-ke-satu dan banyak-ke-banyak" },
        ],
        answer: "b",
        explanation: "Set hubungan boleh dinyatakan sebagai penyataan teks, contohnya `MURID(IDMurid<KP>, Nama)`, atau sebagai perwakilan grafik yang menggunakan jadual satu-baris.",
      },
      {
        id: "f4-2.2.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "`PEKERJA(IDPekerja<KP>, Nama, Jawatan)` ialah satu set hubungan. Apakah yang ditunjukkan oleh set hubungan ini?",
        options: [
          { id: "a", text: "Set atribut dalam jadual hubungan `PEKERJA`" },
          { id: "b", text: "Set rekod yang telah diisi dalam jadual `PEKERJA`" },
          { id: "c", text: "Set jadual yang menjadi sasaran kepada `PEKERJA`" },
          { id: "d", text: "Set simbol yang digunakan untuk melukis `PEKERJA`", misconception: "mc-f4-2a-erd-chen-symbols" },
        ],
        answer: "a",
        explanation: "Set hubungan ialah set atribut dalam jadual hubungan. `IDPekerja`, `Nama` dan `Jawatan` ialah atribut jadual `PEKERJA`, bukan nilai rekodnya.",
      },
      {
        id: "f4-2.2.3-q14",
        kind: "input",
        skill: "apply",
        prompt: "Set hubungan `KERETA(NoPlat<KP>, Jenama, Model, Tahun, Warna)` hendak dilukis dalam bentuk perwakilan grafik. Berapakah bilangan lajur yang diperlukan dalam jadual satu-baris itu?",
        accept: ["5"],
        inputMode: "numeric",
        placeholder: "Taip nombor sahaja",
        explanation: "Bilangan lajur bergantung kepada bilangan atribut. Set hubungan ini ada lima atribut, iaitu `NoPlat`, `Jenama`, `Model`, `Tahun` dan `Warna`. Nama entiti `KERETA` ditulis di atas baris, bukan dalam lajur.",
      },
      {
        id: "f4-2.2.3-q15",
        kind: "input",
        skill: "apply",
        prompt: "ERD bagi entiti `Majalah` mempunyai tiga atribut, iaitu `ISSN` (unik bagi setiap majalah), `Judul` dan `Penerbit`. Lengkapkan tempat kosong dalam penyataan teks berikut dengan nama atribut dan penandanya:\n\n`MAJALAH(____, Judul, Penerbit)`",
        accept: ["ISSN<KP>", "ISSN <KP>"],
        inputMode: "text",
        placeholder: "NamaAtribut dan penanda",
        traps: [
          { answer: "ISSN<KA>", misconception: "mc-f4-2a-pk-vs-fk" },
          { answer: "ISSN", misconception: "mc-f4-2a-schema-syntax" },
        ],
        explanation: "`ISSN` unik bagi setiap majalah, jadi atribut ini ialah kunci primer. Kunci primer ditandakan dengan menambah `<KP>` selepas nama atribut.",
      },
      {
        id: "f4-2.2.3-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun bahagian di bawah supaya menjadi satu penyataan teks yang betul mengikut format `NAMA ENTITI(Atribut 1<KP>, Atribut 2, ... Atribut N)`.",
        steps: [
          { id: "s1", text: "`PEKERJA`" },
          { id: "s2", text: "`(`" },
          { id: "s3", text: "`IDPekerja<KP>,`" },
          { id: "s4", text: "`Nama,`" },
          { id: "s5", text: "`KodJabatan<KA>`" },
          { id: "s6", text: "`)`" },
        ],
        misconception: "mc-f4-2a-schema-syntax",
        explanation: "Nama entiti ditulis dahulu dan diikuti kurungan. Kunci primer ialah atribut pertama, atribut lain dipisahkan dengan koma, dan tiada koma selepas atribut terakhir. Hasilnya `PEKERJA(IDPekerja<KP>, Nama, KodJabatan<KA>)`.",
      },
      {
        id: "f4-2.2.3-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Seorang murid menulis `(IDPelajar, NAMA PELAJAR<KP>, Nama, Kelas)` untuk entiti `Pelajar` yang mempunyai atribut `IDPelajar` (unik), `Nama` dan `Kelas`. Penyataan teks yang manakah betul?",
        options: [
          { id: "a", text: "`PELAJAR<KP>(IDPelajar, Nama, Kelas)`", misconception: "mc-f4-2a-schema-syntax" },
          { id: "b", text: "`PELAJAR(IDPelajar<KP>, Nama, Kelas)`" },
          { id: "c", text: "`PELAJAR(IDPelajar<KA>, Nama, Kelas)`", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "d", text: "`IDPelajar(PELAJAR<KP>, Nama, Kelas)`", misconception: "mc-f4-2a-schema-syntax" },
        ],
        answer: "b",
        explanation: "Nama entiti ditulis di luar kurungan. Atribut ditulis di dalam kurungan dan `<KP>` diletakkan selepas atribut kunci primer, iaitu `IDPelajar`.",
      },
      {
        id: "f4-2.2.3-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Reka bentuk pangkalan data sebuah klinik menyimpan `WarnaKegemaran` pesakit yang tidak pernah digunakan, tetapi tidak menyimpan `Telefon` pesakit yang diperlukan untuk temu janji. Pertimbangan reka bentuk yang manakah tidak dipenuhi?",
        options: [
          { id: "a", text: "Model yang digunakan mestilah popular" },
          { id: "b", text: "Penyimpanan data mestilah mudah dilakukan" },
          { id: "c", text: "Pengemaskinian data mestilah mudah dilakukan" },
          { id: "d", text: "Data mestilah lengkap dan diperlukan sahaja" },
        ],
        answer: "d",
        explanation: "`Telefon` diperlukan tetapi tiada, jadi data tidak lengkap. `WarnaKegemaran` pula tidak diperlukan. Reka bentuk mestilah mengandungi data yang lengkap dan diperlukan sahaja.",
      },
    ],
  },

  // =========================================================================
  // 8. f4-2.2.4 — Kebergantungan Fungsi Sepenuh, Separa dan Transitif
  // =========================================================================
  {
    id: "f4-2.2.4",
    code: "2.2.4",
    title: "Kebergantungan Fungsi Sepenuh, Separa dan Transitif",
    titleMs: "Kebergantungan Fungsi Sepenuh, Separa dan Transitif",
    game: "group-sort",
    objective:
      "Menjelaskan dan mengenal pasti kebergantungan fungsi sepenuh, kebergantungan fungsi separa dan kebergantungan fungsi transitif dalam sesuatu skema hubungan.",
    draw: 8,
    items: [
      {
        id: "f4-2.2.4-q01",
        kind: "sort",
        skill: "apply",
        prompt:
          "Berdasarkan skema `BUKU_PINJAMAN(KodBuku <KP>, IDMurid <KP>, NamaBuku, Pengarang, NamaMurid, NoTelefonBimbit, TarikhPinjam, TarikhHantar)` dalam buku teks, asingkan kebergantungan atribut berikut.",
        buckets: [
          { id: "sepenuh", label: "Kebergantungan Fungsi Sepenuh" },
          { id: "separa", label: "Kebergantungan Fungsi Separa" },
          { id: "transitif", label: "Kebergantungan Fungsi Transitif" },
        ],
        cards: [
          {
            id: "c1",
            text: "TarikhHantar bergantung kepada kedua-dua KodBuku <KP> dan IDMurid <KP>",
            bucket: "sepenuh",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c2",
            text: "TarikhPinjam bergantung kepada kedua-dua KodBuku <KP> dan IDMurid <KP>",
            bucket: "sepenuh",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c3",
            text: "NamaBuku bergantung kepada KodBuku <KP> sahaja tanpa memerlukan IDMurid <KP>",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c4",
            text: "Pengarang bergantung kepada KodBuku <KP> sahaja daripada kunci komposit",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c5",
            text: "NamaMurid ditentukan oleh NoTelefonBimbit, iaitu atribut bukan kunci bergantung kepada atribut bukan kunci yang lain",
            bucket: "transitif",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
        ],
        explanation:
          "`TarikhPinjam` dan `TarikhHantar` memerlukan kedua-dua kunci primer (sepenuh); `NamaBuku` dan `Pengarang` hanya bergantung pada `KodBuku` (separa); kebergantungan `NamaMurid` pada `NoTelefonBimbit` ialah kebergantungan atribut bukan kunci kepada atribut bukan kunci yang lain, maka ia dikelaskan sebagai transitif mengikut contoh buku teks.",
      },
      {
        id: "f4-2.2.4-q02",
        kind: "sort",
        skill: "apply",
        prompt:
          "Teliti skema `PEPERIKSAAN(KodUjian <KP>, IDMurid <KP>, Subjek, NamaMurid, Tingkatan, KodGred, KeteranganGred, Markah)`. Kategorikan kebergantungan fungsi setiap atribut berikut.",
        buckets: [
          { id: "sepenuh", label: "Kebergantungan Fungsi Sepenuh" },
          { id: "separa", label: "Kebergantungan Fungsi Separa" },
          { id: "transitif", label: "Kebergantungan Fungsi Transitif" },
        ],
        cards: [
          {
            id: "c1",
            text: "Markah bergantung kepada gabungan KodUjian <KP> dan IDMurid <KP>",
            bucket: "sepenuh",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c2",
            text: "Subjek hanya bergantung kepada KodUjian <KP> sahaja",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c3",
            text: "NamaMurid dan Tingkatan hanya bergantung kepada IDMurid <KP> sahaja",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c4",
            text: "KeteranganGred ('Cemerlang Tinggi') bergantung kepada atribut bukan kunci KodGred ('A+')",
            bucket: "transitif",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c5",
            text: "KodGred ditentukan oleh julat Markah ujian (contohnya Markah 90 ke atas → 'A+')",
            bucket: "transitif",
          },
        ],
        explanation:
          "Markah ujian adalah khusus bagi seorang murid dalam sesuatu kertas ujian (`KodUjian` + `IDMurid` → sepenuh), `Subjek` hanya bergantung pada `KodUjian` (separa), butiran murid hanya pada `IDMurid` (separa). `KodGred` ditentukan oleh `Markah` dan `KeteranganGred` ditentukan oleh `KodGred`; kedua-duanya atribut bukan kunci yang bergantung pada atribut bukan kunci lain, jadi kedua-duanya kebergantungan transitif.",
      },
      {
        id: "f4-2.2.4-q03",
        kind: "sort",
        skill: "understand",
        prompt: "Padankan ciri konsep berikut kepada jenis kebergantungan fungsi yang betul.",
        buckets: [
          { id: "sepenuh", label: "Kebergantungan Fungsi Sepenuh" },
          { id: "separa", label: "Kebergantungan Fungsi Separa" },
          { id: "transitif", label: "Kebergantungan Fungsi Transitif" },
        ],
        cards: [
          {
            id: "c1",
            text: "Atribut bukan kunci bergantung sepenuhnya kepada kesemua atribut kunci primer dalam jadual",
            bucket: "sepenuh",
          },
          {
            id: "c2",
            text: "Atribut bukan kunci bergantung kepada salah satu daripada atribut kunci komposit sahaja",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c3",
            text: "Atribut biasa bergantung kepada atribut biasa yang lain tanpa melibatkan atribut kunci primer",
            bucket: "transitif",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c4",
            text: "Dikekalkan dalam semua jadual selepas penormalan mencapai tahap 3NF",
            bucket: "sepenuh",
          },
          {
            id: "c5",
            text: "Dihapuskan semasa menukar skema hubungan daripada bentuk 1NF kepada 2NF",
            bucket: "separa",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c6",
            text: "Dihapuskan semasa menukar skema hubungan daripada bentuk 2NF kepada 3NF",
            bucket: "transitif",
            misconception: "mc-f4-2a-nf-stage-order",
          },
        ],
        explanation:
          "Kebergantungan separa (pada sebahagian kunci komposit) dihapuskan untuk mencapai 2NF; kebergantungan transitif (antara atribut biasa) dihapuskan untuk mencapai 3NF; akhirnya hanya kebergantungan fungsi sepenuh kekal.",
      },
      {
        id: "f4-2.2.4-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Dalam jadual `REKOD_PELANGGAN(IDPelanggan <KP>, KodServis <KP>, TarikhHantar <KP>, NamaPelanggan, Alamat, TarikhAmbil, JenisServis, KodHarga, HargaServis)`, klasifikasikan kebergantungan berikut.",
        buckets: [
          { id: "sepenuh", label: "Kebergantungan Fungsi Sepenuh" },
          { id: "separa", label: "Kebergantungan Fungsi Separa" },
          { id: "transitif", label: "Kebergantungan Fungsi Transitif" },
        ],
        cards: [
          {
            id: "c1",
            text: "TarikhAmbil bergantung kepada gabungan IDPelanggan <KP>, KodServis <KP> dan TarikhHantar <KP>",
            bucket: "sepenuh",
          },
          {
            id: "c2",
            text: "NamaPelanggan dan Alamat hanya bergantung kepada IDPelanggan <KP> sahaja",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c3",
            text: "JenisServis hanya bergantung kepada KodServis <KP> sahaja",
            bucket: "separa",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c4",
            text: "HargaServis bergantung kepada atribut bukan kunci KodHarga (contoh: BB001 → RM12.00)",
            bucket: "transitif",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
        ],
        explanation:
          "Dalam Latihan Formatif 2.2 Soalan 10, `TarikhAmbil` bergantung penuh pada transaksi servis pelanggan, `NamaPelanggan`/`Alamat` separa pada `IDPelanggan`, `JenisServis` separa pada `KodServis`, dan `HargaServis` transitif melalui `KodHarga`.",
      },
      {
        id: "f4-2.2.4-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Tentukan sama ada setiap jadual berikut **BOLEH** atau **MUSTAHIL** mengandungi kebergantungan fungsi separa berdasarkan struktur kunci primernya.",
        buckets: [
          { id: "boleh", label: "Boleh Mempunyai Kebergantungan Separa" },
          { id: "mustahil", label: "Tiada Kebergantungan Separa (Kunci Tunggal)" },
        ],
        cards: [
          {
            id: "c1",
            text: "PENDAFTARAN(IDMurid <KP>, KodKursus <KP>, NamaKursus, TarikhDaftar)",
            bucket: "boleh",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c2",
            text: "MURID(IDMurid <KP>, NamaMurid, KodKelas, GuruKelas)",
            bucket: "mustahil",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c3",
            text: "PESANAN_ITEM(NoPesanan <KP>, KodBarang <KP>, HargaBarang, Kuantiti)",
            bucket: "boleh",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c4",
            text: "PRODUK(KodProduk <KP>, NamaProduk, KodVendor, NamaVendor)",
            bucket: "mustahil",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
        ],
        explanation:
          "Kebergantungan fungsi separa hanya boleh wujud apabila kunci primer terdiri daripada gabungan beberapa atribut (kunci komposit). Jika kunci primer hanyalah satu atribut tunggal (`IDMurid <KP>` atau `KodProduk <KP>`), sebarang kebergantungan tambahan pada atribut lain ialah transitif, bukan separa!",
      },
      {
        id: "f4-2.2.4-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Bilakah kebergantungan fungsi sepenuh berlaku dalam sesebuah jadual hubungan?",
        options: [
          {
            id: "a",
            text: "Apabila atribut bukan kunci bergantung kepada kesemua atribut kunci primer",
          },
          {
            id: "b",
            text: "Apabila atribut bukan kunci hanya bergantung kepada salah satu daripada atribut kunci komposit",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c",
            text: "Apabila atribut biasa bergantung kepada atribut biasa yang lain tanpa melibatkan kunci primer",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "d",
            text: "Apabila jadual tidak mempunyai sebarang kunci primer mahupun kunci asing",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Kebergantungan fungsi sepenuh bermaksud nilai sesuatu atribut hanya dapat ditentukan apabila kesemua atribut yang membentuk kunci primer jadual tersebut diketahui.",
      },
      {
        id: "f4-2.2.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah analisis kebergantungan fungsi amat penting dalam reka bentuk pangkalan data hubungan?",
        options: [
          {
            id: "a",
            text: "Jadual dapat dipecahkan melalui penormalan bagi mengurangkan kelewahan tanpa menjejaskan integriti rujukan",
          },
          {
            id: "b",
            text: "Membolehkan semua jadual digabungkan semula menjadi satu fail teks 0NF supaya banyak salinan berulang terhasil",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c",
            text: "Menghapuskan keperluan menggunakan sebarang kunci primer dalam pangkalan data",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "d",
            text: "Menukar model pangkalan data hubungan kepada sistem pemprosesan manual berasaskan kertas",
          },
        ],
        answer: "a",
        explanation:
          "Memahami kebergantungan fungsi sepenuh, separa dan transitif memandu proses penormalan supaya jadual lebar dapat dipecahkan secara tepat bagi mengurangkan kelewahan data sambil memelihara integriti rujukan.",
      },
      {
        id: "f4-2.2.4-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Teliti skema `PESERTA_KEMPEN(NoKP <KP>, NamaPeserta, KodKelas, NamaGuruKelas)`. Atribut `NamaGuruKelas` ditentukan oleh `KodKelas`, manakala `KodKelas` ditentukan oleh `NoKP <KP>`. Apakah jenis kebergantungan `NamaGuruKelas`?",
        options: [
          {
            id: "a",
            text: "Kebergantungan fungsi transitif kerana `NamaGuruKelas` bergantung kepada atribut biasa `KodKelas`",
          },
          {
            id: "b",
            text: "Kebergantungan fungsi separa kerana `NoKP` merupakan kunci komposit dua atribut",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c",
            text: "Kebergantungan fungsi sepenuh yang sudah memenuhi syarat 3NF tanpa sebarang isu",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "d",
            text: "Tiada sebarang kebergantungan fungsi wujud dalam skema tersebut",
          },
        ],
        answer: "a",
        explanation:
          "Oleh sebab `NoKP <KP>` ialah kunci primer tunggal dan `KodKelas` ialah atribut bukan kunci dalam jadual itu, rantaian `NoKP → KodKelas → NamaGuruKelas` mewujudkan kebergantungan fungsi transitif.",
      },
      {
        id: "f4-2.2.4-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam jadual `BUKU_PINJAMAN(KodBuku <KP>, IDMurid <KP>, TarikhHantar)`, mengapakah `TarikhHantar` dikatakan mempunyai kebergantungan fungsi sepenuh?",
        options: [
          {
            id: "a",
            text: "Kerana jika `KodBuku` atau `IDMurid` tiada, `TarikhHantar` pinjaman itu tidak dapat ditentukan",
          },
          {
            id: "b",
            text: "Kerana `TarikhHantar` hanya bergantung kepada `KodBuku` sahaja tanpa mengambil kira peminjam",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c",
            text: "Kerana `TarikhHantar` ditentukan oleh atribut `NoTelefonBimbit` murid",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "d",
            text: "Kerana `TarikhHantar` sendiri merupakan kunci primer tunggal bagi jadual `BUKU`",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "Buku teks menjelaskan bahawa jika tiada salah satu kunci primer (`KodBuku` atau `IDMurid`), `TarikhHantar` buku tidak dapat ditentukan secara tepat — maka ia mempunyai kebergantungan fungsi sepenuh terhadap kedua-dua kunci primer.",
      },
      {
        id: "f4-2.2.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam jadual `PELANGGAN(NoPelanggan<KP>, Nama, Telefon, Bandar)`, nilai `Nama`, `Telefon` dan `Bandar` dapat ditentukan apabila `NoPelanggan` diketahui. Apakah sebabnya?",
        options: [
          { id: "a", text: "Setiap atribut dalam jadual disimpan dalam jenis data yang sama" },
          { id: "b", text: "Atribut kunci primer bergantung kepada semua atribut biasa dalam jadual" },
          { id: "c", text: "Setiap atribut dalam jadual bergantung kepada atribut kunci primer" },
          { id: "d", text: "Setiap atribut dalam jadual menjadi kunci asing kepada jadual yang lain", misconception: "mc-f4-2a-pk-vs-fk" },
        ],
        answer: "c",
        explanation: "Kunci primer mewakili setiap baris rekod secara unik. Oleh itu, atribut lain seperti `Nama` dan `Telefon` bergantung kepada kunci primer, bukan sebaliknya.",
      },
      {
        id: "f4-2.2.4-q12",
        kind: "sort",
        skill: "apply",
        prompt: "Teliti skema kehadiran aktiviti kelab di bawah. Setiap aktiviti diketuai oleh seorang guru. Asingkan setiap kebergantungan kepada jenis yang betul.",
        code: "KEHADIRAN(IDAhli<KP>, KodAktiviti<KP>, NamaAhli, NamaAktiviti,\n          KodGuru, NamaGuru, EmelGuru, StatusHadir, MasaTiba)",
        buckets: [
          { id: "sepenuh", label: "Fungsi sepenuh" },
          { id: "separa", label: "Fungsi separa" },
          { id: "transitif", label: "Fungsi transitif" },
        ],
        cards: [
          { id: "c1", text: "`StatusHadir` kepada `IDAhli` dan `KodAktiviti`", bucket: "sepenuh" },
          { id: "c2", text: "`MasaTiba` kepada `IDAhli` dan `KodAktiviti`", bucket: "sepenuh", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "c3", text: "`NamaAhli` kepada `IDAhli` sahaja", bucket: "separa" },
          { id: "c4", text: "`NamaAktiviti` kepada `KodAktiviti` sahaja", bucket: "separa", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "c5", text: "`NamaGuru` kepada `KodGuru`", bucket: "transitif", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { id: "c6", text: "`EmelGuru` kepada `KodGuru`", bucket: "transitif", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
        ],
        explanation: "Kunci primer ialah gabungan `IDAhli` dan `KodAktiviti`. Bergantung kepada kedua-duanya ialah sepenuh, kepada salah satu sahaja ialah separa, dan kepada atribut biasa `KodGuru` ialah transitif.",
      },
      {
        id: "f4-2.2.4-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Kunci primer jadual di bawah ialah gabungan `KodUjian` dan `IDMurid`. Lihat nilai `Subjek` bagi setiap `KodUjian`. Apakah jenis kebergantungan fungsi atribut `Subjek`?",
        code: "KodUjian | IDMurid | Subjek  | Markah\n---------+---------+---------+-------\nU01      | M1      | Sejarah | 80\nU01      | M2      | Sejarah | 65\nU02      | M1      | Sains   | 72\nU02      | M2      | Sains   | 90",
        options: [
          { id: "a", text: "Sepenuh, kerana bergantung kepada `KodUjian` dan `IDMurid`", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "b", text: "Transitif, kerana bergantung kepada `Markah` murid" },
          { id: "c", text: "Transitif, kerana bergantung kepada `KodUjian` sahaja", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { id: "d", text: "Separa, kerana bergantung kepada `KodUjian` sahaja" },
        ],
        answer: "d",
        explanation: "`U01` sentiasa Sejarah dan `U02` sentiasa Sains, tidak kira murid yang mana. Jadi `Subjek` bergantung kepada satu daripada dua atribut kunci sahaja, iaitu kebergantungan fungsi separa.",
      },
      {
        id: "f4-2.2.4-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam skema `PEKERJA(IDPekerja<KP>, Nama, KodJabatan, LokasiJabatan)`, setiap jabatan terletak di satu lokasi sahaja. Kebergantungan yang manakah **transitif**?",
        options: [
          { id: "a", text: "`KodJabatan` bergantung kepada `IDPekerja`" },
          { id: "b", text: "`LokasiJabatan` bergantung kepada `KodJabatan`" },
          { id: "c", text: "`Nama` pekerja bergantung kepada `IDPekerja`" },
          { id: "d", text: "`IDPekerja` bergantung kepada `LokasiJabatan`" },
        ],
        answer: "b",
        explanation: "Kebergantungan fungsi transitif tidak melibatkan atribut kunci primer. `LokasiJabatan` dan `KodJabatan` kedua-duanya atribut biasa, manakala `IDPekerja` ialah kunci primer.",
      },
      {
        id: "f4-2.2.4-q15",
        kind: "sort",
        skill: "analyse",
        prompt: "Empat orang murid menganalisis skema jualan di bawah. Asingkan setiap kenyataan mereka sebagai betul atau salah.",
        code: "JUALAN(NoResit<KP>, KodBarang<KP>, NamaBarang, Kuantiti, NoAhli, NamaAhli)",
        buckets: [
          { id: "betul", label: "Betul" },
          { id: "salah", label: "Salah" },
        ],
        cards: [
          { id: "c1", text: "`Kuantiti` sepenuh kerana memerlukan `NoResit` dan `KodBarang`", bucket: "betul" },
          { id: "c2", text: "`NamaBarang` separa kerana bergantung kepada `KodBarang` sahaja", bucket: "betul" },
          { id: "c3", text: "`NamaAhli` transitif kerana bergantung kepada atribut biasa `NoAhli`", bucket: "betul" },
          { id: "c4", text: "`NamaBarang` transitif kerana `KodBarang` ialah atribut biasa", bucket: "salah", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { id: "c5", text: "`Kuantiti` separa kerana bergantung kepada dua atribut kunci", bucket: "salah", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "c6", text: "`NamaAhli` sepenuh kerana `NoAhli` ialah kunci primer", bucket: "salah" },
        ],
        explanation: "Kunci primer ialah `NoResit` dan `KodBarang`. `KodBarang` ialah atribut kunci, bukan atribut biasa, dan `NoAhli` tidak ditandakan `<KP>`, jadi ia ialah atribut biasa.",
      },
      {
        id: "f4-2.2.4-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Skema tempahan hotel ialah `TEMPAHAN(KodBilik<KP>, Tarikh<KP>, JenisBilik, NamaPenempah)`. Pada satu tarikh, setiap bilik ditempah oleh seorang penempah sahaja. Atribut yang manakah mempunyai kebergantungan fungsi **sepenuh**?",
        options: [
          { id: "a", text: "`JenisBilik` sahaja", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "b", text: "`JenisBilik` dan `NamaPenempah`", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { id: "c", text: "`NamaPenempah` sahaja" },
          { id: "d", text: "`KodBilik` dan `Tarikh`" },
        ],
        answer: "c",
        explanation: "`NamaPenempah` hanya dapat ditentukan jika `KodBilik` dan `Tarikh` kedua-duanya diketahui. `JenisBilik` pula bergantung kepada `KodBilik` sahaja, jadi ia separa.",
      },
      {
        id: "f4-2.2.4-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Skema `LATIHAN(IDAtlet<KP>, KodSukan<KP>, NamaAtlet, NamaSukan, JumlahJam)` menyimpan jumlah jam latihan setiap atlet bagi setiap sukan. Atribut yang manakah mempunyai kebergantungan fungsi **separa**?",
        options: [
          { id: "a", text: "`NamaAtlet` dan `NamaSukan`" },
          { id: "b", text: "`JumlahJam` sahaja" },
          { id: "c", text: "`NamaAtlet` dan `JumlahJam`" },
          { id: "d", text: "`NamaAtlet`, `NamaSukan` dan `JumlahJam`" },
        ],
        answer: "a",
        explanation: "`NamaAtlet` bergantung kepada `IDAtlet` sahaja dan `NamaSukan` bergantung kepada `KodSukan` sahaja. `JumlahJam` memerlukan kedua-dua bahagian kunci, jadi kebergantungannya sepenuh.",
      },
      {
        id: "f4-2.2.4-q18",
        kind: "match",
        skill: "analyse",
        prompt: "Kunci primer jadual ini ialah gabungan `IDMurid` dan `KodSubjek`. Setiap `KodGuru` milik seorang guru. Padankan setiap atribut dengan jenis kebergantungannya.",
        code: "MARKAH(IDMurid <KP>, KodSubjek <KP>, Markah,\n       NamaMurid, KodGuru, NamaGuru)",
        pairs: [
          { id: "p1", left: "`Markah` bergantung pada `IDMurid` dan `KodSubjek`", right: "Sepenuh" },
          { id: "p2", left: "`NamaMurid` bergantung pada `IDMurid` sahaja", right: "Separa" },
          { id: "p3", left: "`NamaGuru` bergantung pada `KodGuru`", right: "Transitif" },
        ],
        explanation: "Sepenuh memerlukan seluruh kunci primer, separa memerlukan sebahagian kunci sahaja, dan transitif bergantung pada atribut bukan kunci.",
      },
    ],
  },

  // =========================================================================
  // 9. f4-2.2.5 — Proses Penormalan Data sehingga 3NF
  // =========================================================================
  {
    id: "f4-2.2.5",
    code: "2.2.5",
    title: "Proses Penormalan Data sehingga 3NF",
    titleMs: "Proses Penormalan Data Sehingga 3NF Terhadap Skema Hubungan",
    game: "parsons",
    objective:
      "Melaksanakan proses penormalan data secara berperingkat daripada bentuk tidak ternormal (0NF) kepada 1NF, 2NF dan 3NF terhadap skema hubungan.",
    draw: 8,
    items: [
      {
        id: "f4-2.2.5-q01",
        kind: "order",
        skill: "understand",
        prompt: "Susun peringkat proses penormalan jadual daripada keadaan asal tidak ternormal sehingga mencapai bentuk normal ketiga (`3NF`).",
        steps: [
          {
            id: "s1",
            text: "Kenal pasti jadual yang mempunyai lajur tidak atomik (gabungan atribut) serta banyak duplikasi nilai atribut",
          },
          {
            id: "s2",
            text: "Pastikan semua lajur jadual adalah atomik dan kenal pasti atribut kunci primer (<KP>) dalam skema hubungan",
          },
          {
            id: "s3",
            text: "Hapuskan kebergantungan fungsi separa dengan mengasingkan atribut berkenaan ke jadual baharu yang dihubungkan melalui <KA>",
          },
          {
            id: "s4",
            text: "Hapuskan kebergantungan fungsi transitif antara atribut biasa supaya semua jadual bebas kebergantungan separa dan transitif",
          },
        ],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation:
          "Penormalan dilakukan secara berperingkat: `0NF → 1NF` (atomik + kunci primer), `1NF → 2NF` (hapus kebergantungan separa), dan `2NF → 3NF` (hapus kebergantungan transitif).",
      },
      {
        id: "f4-2.2.5-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun evolusi skema hubungan bagi contoh `BUKU PINJAMAN` dalam buku teks daripada `1NF` sehingga mencapai bentuk `3NF`.",
        steps: [
          {
            id: "s1",
            text: "Skema BUKU_PINJAMAN yang semua nilainya atomik: BUKU_PINJAMAN(KodBuku <KP>, NamaBuku, Pengarang, IDMurid <KP>, NamaMurid, NoTelefonBimbit, TarikhPinjam, TarikhHantar)",
          },
          {
            id: "s2",
            text: "Asingkan kebergantungan separa pada IDMurid kepada MURID(IDMurid <KP>, NamaMurid, NoTelefonBimbit)",
          },
          {
            id: "s3",
            text: "Asingkan kebergantungan separa pada KodBuku kepada BUKU(KodBuku <KP>, NamaBuku, Pengarang)",
          },
          {
            id: "s4",
            text: "Mengikut contoh buku teks, NamaMurid dianggap bergantung pada atribut bukan kunci NoTelefonBimbit, lalu MURID dipecahkan kepada MURID(IDMurid <KP>, NoTelefonBimbit <KA>) dan TELEFON(NoTelefonBimbit <KP>, NamaMurid)",
          },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation:
          "Daripada skema `1NF` `BUKU_PINJAMAN`, dua kebergantungan separa diasingkan untuk mencapai `2NF`: atribut murid kepada `MURID` dan atribut buku kepada `BUKU`. Kedua-dua pemisahan ini boleh dibuat dalam mana-mana urutan, dan bakinya menjadi `PINJAMAN(KodBuku <KP> <KA>, IDMurid <KP> <KA>, TarikhPinjam, TarikhHantar)`. Akhir sekali, mengikut contoh buku teks, kebergantungan `NamaMurid` pada `NoTelefonBimbit` diasingkan kepada jadual `TELEFON` (`3NF`).",
      },
      {
        id: "f4-2.2.5-q03",
        kind: "order",
        skill: "apply",
        prompt: "Diberikan jadual tidak ternormal `PEPERIKSAAN` dengan lajur gabungan `Kertas(KodUjian, Subjek)` dan `Murid(IDMurid, NamaMurid, Tingkatan)` serta `TarikhUjian`, `Markah` dan `Gred`. Setiap ujian diadakan pada satu tarikh sahaja untuk semua murid, dan gred ditentukan oleh markah. Susun langkah penormalannya sehingga `3NF`.",
        steps: [
          {
            id: "s1",
            text: "Pisahkan semua lajur gabungan menjadi atomik untuk membentuk skema 1NF PEPERIKSAAN(KodUjian <KP>, Subjek, IDMurid <KP>, NamaMurid, Tingkatan, TarikhUjian, Markah, Gred)",
          },
          {
            id: "s2",
            text: "Kenal pasti kebergantungan separa: Subjek dan TarikhUjian bergantung pada KodUjian sahaja, manakala NamaMurid dan Tingkatan bergantung pada IDMurid sahaja",
          },
          {
            id: "s3",
            text: "Bentuk skema 2NF: UJIAN(KodUjian <KP>, Subjek, TarikhUjian), MURID(IDMurid <KP>, NamaMurid, Tingkatan) dan MARKAH_UJIAN(KodUjian <KP> <KA>, IDMurid <KP> <KA>, Markah, Gred)",
          },
          {
            id: "s4",
            text: "Hapuskan kebergantungan transitif Markah → Gred untuk membentuk 3NF dengan jadual GRED_MARKAH(Markah <KP>, Gred) dan Markah <KA> dalam MARKAH_UJIAN",
          },
        ],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation:
          "Lajur gabungan `Kertas` dan `Murid` dijadikan atomik (`1NF`), kebergantungan separa pada `KodUjian` dan `IDMurid` dipecahkan (`2NF`), dan kebergantungan transitif `Gred` pada `Markah` diasingkan (`3NF`).",
      },
      {
        id: "f4-2.2.5-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun prosedur yang tepat untuk menukar sebuah skema `2NF` `VENDOR_PRODUK` iaitu `PRODUK(KodProduk <KP>, NamaProduk, HargaSeunit, KodVendor, NamaVendor, TelefonVendor)` kepada `3NF`.",
        steps: [
          {
            id: "s1",
            text: "Semak skema 2NF PRODUK dan kesan bahawa NamaVendor serta TelefonVendor bergantung kepada atribut bukan kunci KodVendor",
          },
          {
            id: "s2",
            text: "Wujudkan skema hubungan baharu VENDOR(KodVendor <KP>, NamaVendor, TelefonVendor) untuk menyimpan atribut vendor",
          },
          {
            id: "s4",
            text: "Kemas kini skema asal kepada PRODUK(KodProduk <KP>, NamaProduk, HargaSeunit, KodVendor <KA>) sebagai penghubung ke VENDOR",
          },
          {
            id: "s5",
            text: "Sahkan bahawa PRODUK dan VENDOR tidak lagi mempunyai kebergantungan transitif",
          },
        ],
        misconception: "mc-f4-2a-fd-partial-vs-transitive",
        explanation:
          "Untuk menghapuskan kebergantungan transitif (`KodProduk → KodVendor → NamaVendor, TelefonVendor`), atribut transitif diasingkan ke jadual `VENDOR` dengan `KodVendor <KP>` dahulu, supaya `KodVendor <KA>` dalam `PRODUK` dapat merujuk kunci primer tersebut. Akhir sekali, kedua-dua skema disemak untuk memastikan tiada lagi kebergantungan transitif.",
      },
      {
        id: "f4-2.2.5-q05",
        kind: "order",
        skill: "trace",
        prompt:
          "Bagi jadual `REKOD_PELANGGAN` kedai komputer (Latihan Formatif 2.2 Soalan 10), susun langkah penormalan sehingga menghasilkan empat jadual `3NF`.",
        steps: [
          {
            id: "s1",
            text: "Bentuk skema 1NF: REKOD_PELANGGAN(IDPelanggan <KP>, TarikhHantar <KP>, KodServis <KP>, NamaPelanggan, Alamat, TarikhAmbil, JenisServis, KodHarga, HargaServis)",
          },
          {
            id: "s2",
            text: "Asingkan kebergantungan separa pelanggan kepada PELANGGAN(IDPelanggan <KP>, NamaPelanggan, Alamat)",
          },
          {
            id: "s3",
            text: "Asingkan kebergantungan separa servis kepada SERVIS(KodServis <KP>, JenisServis, KodHarga, HargaServis) dan kekalkan TRANSAKSI_SERVIS(IDPelanggan <KP> <KA>, TarikhHantar <KP>, KodServis <KP> <KA>, TarikhAmbil) untuk mencapai 2NF",
          },
          {
            id: "s4",
            text: "Pecahkan kebergantungan transitif KodHarga → HargaServis dalam SERVIS kepada HARGA(KodHarga <KP>, HargaServis) dan SERVIS(KodServis <KP>, JenisServis, KodHarga <KA>) untuk mencapai 3NF",
          },
        ],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation:
          "Penormalan `REKOD_PELANGGAN` menghasilkan empat jadual `3NF`: `PELANGGAN`, `TRANSAKSI_SERVIS`, `SERVIS` dan `HARGA` yang bebas daripada kebergantungan separa dan transitif.",
      },
      {
        id: "f4-2.2.5-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah takrifan tepat bagi **penormalan** dalam reka bentuk pangkalan data hubungan?",
        options: [
          {
            id: "a",
            text: "Kaedah menganalisis kunci dan kebergantungan fungsi jadual untuk mengurangkan duplikasi data",
          },
          {
            id: "b",
            text: "Kaedah menggabungkan beberapa jadual kecil menjadi satu jadual tunggal yang sangat lebar",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c",
            text: "Proses menghasilkan duplikasi data secara sengaja di dalam jadual 2NF untuk mempercepatkan carian",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
          {
            id: "d",
            text: "Proses memadam semua kunci primer dan kunci asing daripada skema hubungan",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Penormalan menganalisis jadual berasaskan atribut kunci dan kebergantungan fungsi untuk memecahkan jadual tidak ternormal kepada jadual-jadual hubungan yang mengurangkan kelewahan/duplikasi data.",
      },
      {
        id: "f4-2.2.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah jadual `BUKU_PINJAMAN` di bawah dikategorikan berada dalam bentuk tidak ternormal (`0NF`)?",
        code: "Buku                          | IDMurid | TarikhPinjam | TarikhHantar\n------------------------------+---------+--------------+-------------\nB01, Asas Java, Lim Wei       | M101    | 03-Mac-2025  | 10-Mac-2025\nB02, Dunia Robot, Siti Aminah | M102    | 04-Mac-2025  | 11-Mac-2025\nB01, Asas Java, Lim Wei       | M103    | 12-Mac-2025  | 19-Mac-2025",
        options: [
          {
            id: "a",
            text: "Lajur `Buku` tidak atomik kerana menggabungkan kod buku, nama buku dan pengarang",
          },
          {
            id: "b",
            text: "Semua lajurnya sudah atomik dan tiada lagi kebergantungan separa serta transitif",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c",
            text: "Jadual itu menyimpan `IDMurid` bersama tarikh pinjam dan tarikh hantar",
          },
          {
            id: "d",
            text: "Jadual tersebut menggunakan model berorientasikan objek dan bukannya jadual baris-lajur",
            misconception: "mc-f4-2a-relational-vs-oop",
          },
        ],
        answer: "a",
        explanation: "Setiap sel dalam lajur `Buku` menyimpan tiga nilai serentak, iaitu kod buku, nama buku dan pengarang. Lajur seperti ini tidak atomik, maka jadual itu masih `0NF`. Untuk mencapai `1NF`, lajur `Buku` perlu dipecahkan kepada `KodBuku`, `NamaBuku` dan `Pengarang`.",
      },
      {
        id: "f4-2.2.5-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Selepas menukar skema kepada `2NF`, kita memperoleh jadual `BUKU(KodBuku <KP>, NamaBuku, Pengarang)`. Mengapakah jadual `BUKU` ini juga sudah memenuhi kriteria `3NF` tanpa perlu dipecahkan lagi?",
        options: [
          {
            id: "a",
            text: "Kerana `NamaBuku` dan `Pengarang` bergantung terus pada `KodBuku <KP>` sahaja",
          },
          {
            id: "b",
            text: "Kerana mana-mana jadual yang mempunyai tepat tiga atribut dilarang menjalani penormalan 3NF",
          },
          {
            id: "c",
            text: "Kerana `Pengarang` merupakan kunci asing yang merujuk jadual `PINJAMAN`",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "d",
            text: "Kerana jadual `BUKU` masih mempunyai kebergantungan fungsi separa yang tersembunyi",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
        ],
        answer: "a",
        explanation:
          "Penormalan ke `3NF` bertujuan menghapuskan kebergantungan fungsi transitif. Oleh sebab `BUKU(KodBuku <KP>, NamaBuku, Pengarang)` tiada kebergantungan separa mahupun transitif, skema itu telah pun memenuhi syarat `3NF`.",
      },
      {
        id: "f4-2.2.5-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah kriteria lengkap bagi sesebuah skema pangkalan data yang telah mencapai bentuk normal ketiga (`3NF`)?",
        options: [
          {
            id: "a",
            text: "Lajur atomik, setiap jadual ada kunci primer, dan tiada kebergantungan separa mahupun transitif",
          },
          {
            id: "b",
            text: "Semua lajur adalah atomik tetapi masih mengekalkan kebergantungan fungsi separa dan transitif",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c",
            text: "Tiada kebergantungan fungsi separa, tetapi kebergantungan fungsi transitif masih wujud antara atribut biasa",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "d",
            text: "Semua jadual tidak lagi mempunyai sebarang kunci asing untuk menghubungkan rekod",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
        ],
        answer: "a",
        explanation:
          "Pada peringkat `3NF`, kesemua kriteria `1NF` (atomik + `<KP>`) dan `2NF` (tiada kebergantungan separa) dipenuhi, dan semua kebergantungan fungsi transitif telah dihapuskan sepenuhnya.",
      },
      {
        id: "f4-2.2.5-q11",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teliti jadual jualan yang lebar di bawah. Apakah masalah yang jelas pada jadual ini?",
        code: "NoResit | Pelanggan | Telefon     | Bandar  | Barang | Harga\n--------+-----------+-------------+---------+--------+------\nR01     | Kavitha   | 012-3334444 | Ipoh    | Susu   | 6.50\nR02     | Kavitha   | 012-3334444 | Ipoh    | Roti   | 4.20\nR03     | Kavitha   | 012-3334444 | Ipoh    | Telur  | 9.90\nR04     | Johari    | 019-7778888 | Taiping | Roti   | 4.20",
        options: [
          { id: "a", text: "Nama dan telefon pelanggan yang sama berulang dalam banyak baris rekod" },
          { id: "b", text: "Setiap baris rekod mempunyai bilangan lajur atribut yang tidak sama" },
          { id: "c", text: "Jadual mempunyai terlalu sedikit lajur untuk menyimpan data jualan harian" },
          { id: "d", text: "Nama barang tidak boleh disimpan bersama nama pelanggan di dalam pangkalan data" },
        ],
        answer: "a",
        explanation: "Jadual yang lebar cenderung mengulang nilai atribut yang sama dalam banyak baris rekod. Masalah ini diatasi dengan memecahkan jadual itu kepada jadual-jadual yang lebih kecil melalui penormalan.",
      },
      {
        id: "f4-2.2.5-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah jadual `0NF` masih boleh berfungsi. Mengapakah jadual itu tidak sesuai dilaksanakan dalam sistem pangkalan data?",
        options: [
          { id: "a", text: "Jadual itu hanya boleh menyimpan satu baris rekod bagi setiap pangkalan data" },
          { id: "b", text: "Jadual itu telah dipecahkan kepada terlalu banyak jadual kecil yang sukar dihubungkan", misconception: "mc-f4-2a-nf-stage-order" },
          { id: "c", text: "Banyak data lewah disimpan dan integriti data boleh terjejas semasa kemas kini" },
          { id: "d", text: "Jadual itu tidak mengandungi sebarang atribut yang boleh diisi oleh pengguna" },
        ],
        answer: "c",
        explanation: "Jadual `0NF` menyimpan banyak data lewah. Jika berlaku kecuaian semasa mengemas kini salinan yang banyak itu, integriti data akan terjejas.",
      },
      {
        id: "f4-2.2.5-q13",
        kind: "mcq",
        skill: "analyse",
        prompt: "Skema `2NF` berikut tidak mempunyai sebarang kebergantungan antara atribut biasa:\n\n`BARANG(KodBarang<KP>, NamaBarang, Harga)`\n`JUALAN(NoResit<KP>, KodBarang<KP><KA>, Kuantiti)`\n\nPerlukah penormalan diteruskan ke tahap `3NF`?",
        options: [
          { id: "a", text: "Ya, kerana setiap pangkalan data wajib ada sekurang-kurangnya empat jadual" },
          { id: "b", text: "Tidak, kerana 2NF memadai apabila tiada kebergantungan transitif" },
          { id: "c", text: "Ya, kerana jadual 2NF masih mempunyai kebergantungan separa", misconception: "mc-f4-2a-nf-stage-order" },
          { id: "d", text: "Tidak, kerana 3NF hanya digunakan untuk menjadikan lajur atomik", misconception: "mc-f4-2a-nf-stage-order" },
        ],
        answer: "b",
        explanation: "Penormalan sehingga `2NF` biasanya sudah memadai. Tahap `3NF` cuma perlu apabila terdapat kebergantungan fungsi transitif, iaitu antara atribut biasa.",
      },
      {
        id: "f4-2.2.5-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan bentuk-bentuk normal (normal forms) seperti `1NF`, `2NF` dan `3NF`?",
        options: [
          { id: "a", text: "Peringkat penukaran skema tidak ternormal kepada skema yang memenuhi kriteria tertentu" },
          { id: "b", text: "Jenis kekardinalan yang ditulis pada garis penghubung antara entiti dan hubungan dalam ERD", misconception: "mc-f4-2a-erd-vs-normalisation" },
          { id: "c", text: "Jenis kunci yang digunakan untuk menghubungkan satu jadual dengan jadual lain" },
          { id: "d", text: "Bilangan salinan data yang dibenarkan dalam setiap jadual pangkalan data" },
        ],
        answer: "a",
        explanation: "Bentuk-bentuk normal ialah peringkat penukaran sesuatu skema hubungan tak-ternormal kepada skema-skema hubungan yang memenuhi kriteria bentuk normal, contohnya lajur atomik bagi `1NF`.",
      },
      {
        id: "f4-2.2.5-q15",
        kind: "order",
        skill: "apply",
        prompt: "Jadual `KELAS_TUISYEN` menyimpan `IDMurid`, `NamaMurid`, `TarikhDaftar`, `KodGuru`, `NamaGuru` dan satu lajur `Subjek` yang menggabungkan kod dengan nama subjek. Setiap subjek diajar oleh seorang guru. Susun langkah menormalkannya sehingga tiada kebergantungan transitif.",
        steps: [
          { id: "s1", text: "Pecahkan lajur `Subjek` kepada lajur `KodSubjek` dan `NamaSubjek` supaya atomik" },
          { id: "s2", text: "Tetapkan gabungan `IDMurid` dan `KodSubjek` sebagai kunci primer jadual atomik itu" },
          { id: "s3", text: "Asingkan atribut yang bergantung kepada satu kunci sahaja ke dalam jadual `MURID` dan `SUBJEK`" },
          { id: "s4", text: "Dalam jadual `SUBJEK`, kesan bahawa `NamaGuru` bergantung kepada atribut biasa `KodGuru`" },
          { id: "s5", text: "Asingkan `NamaGuru` ke dalam jadual `GURU` dan jadikan `KodGuru` kunci asing dalam `SUBJEK`" },
        ],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation: "Lajur dijadikan atomik dan diberi kunci primer (1NF), kemudian kebergantungan separa diasingkan (2NF), dan akhirnya kebergantungan transitif diasingkan (3NF).",
      },
      {
        id: "f4-2.2.5-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Semasa menukar `1NF` kepada `2NF`, seorang murid menulis skema di bawah. Apakah tujuan kurungan pada bahagian `(IDPekerja<KP>, NamaPekerja, Jawatan)`?",
        code: "TUGASAN(KodProjek<KP>, NamaProjek, (IDPekerja<KP>, NamaPekerja, Jawatan), JumlahJam)",
        options: [
          { id: "a", text: "Menandakan semua kunci asing jadual itu", misconception: "mc-f4-2a-pk-vs-fk" },
          { id: "b", text: "Menandakan atribut yang mesti dipadamkan terus" },
          { id: "c", text: "Menandakan atribut yang belum mempunyai nilai" },
          { id: "d", text: "Menandakan kumpulan data yang berulang" },
        ],
        answer: "d",
        explanation: "Kurungan menandakan kumpulan data yang berulang. Kumpulan ini kemudian diasingkan sebagai skema baharu, contohnya `PEKERJA(IDPekerja<KP>, NamaPekerja, Jawatan)`.",
      },
      {
        id: "f4-2.2.5-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam skema `BAS(NoBas<KP>, TempatDuduk, KodLaluan, NamaLaluan)`, `NamaLaluan` bergantung kepada `KodLaluan`. Skema `3NF` yang manakah betul?",
        options: [
          { id: "a", text: "`BAS(NoBas<KP>, TempatDuduk, NamaLaluan)`, `LALUAN(KodLaluan<KP>, NamaLaluan<KA>)`" },
          { id: "b", text: "`BAS(NoBas<KP>, TempatDuduk, KodLaluan<KA>)`, `LALUAN(KodLaluan<KP>, NamaLaluan)`" },
          { id: "c", text: "`BAS(NoBas<KP>, TempatDuduk)`, `LALUAN(KodLaluan<KP>, NamaLaluan)`" },
          { id: "d", text: "`BAS(NoBas<KP>, TempatDuduk, KodLaluan<KP>)`, `LALUAN(NamaLaluan<KP>, KodLaluan)`", misconception: "mc-f4-2a-pk-vs-fk" },
        ],
        answer: "b",
        explanation: "Atribut `KodLaluan` dan `NamaLaluan` diasingkan ke dalam skema `LALUAN`. `KodLaluan` kekal dalam `BAS` sebagai kunci asing supaya kedua-dua jadual masih berhubung.",
      },
      {
        id: "f4-2.2.5-q18",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap peringkat penormalan dengan cirinya.",
        pairs: [
          { id: "p1", left: "0NF", right: "Ada sel yang mengandungi lebih daripada satu nilai" },
          { id: "p2", left: "1NF", right: "Setiap sel mengandungi satu nilai sahaja" },
          { id: "p3", left: "2NF", right: "Kebergantungan separa telah dihapuskan" },
          { id: "p4", left: "3NF", right: "Kebergantungan transitif telah dihapuskan" },
        ],
        explanation: "Setiap peringkat membuang satu masalah: nilai berganda dalam sel, kebergantungan separa, kemudian kebergantungan transitif.",
      },
    ],
  },

  // =========================================================================
  // 10. f4-2.2 — BOSS: Cabaran Penguasaan 2.2: Reka Bentuk & Penormalan
  // =========================================================================
  {
    id: "f4-2.2",
    code: "2.2",
    title: "Cabaran Penguasaan 2.2: Reka Bentuk & Penormalan Pangkalan Data",
    titleMs: "Cabaran Penguasaan 2.2: Reka Bentuk Pangkalan Data Hubungan",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai penentuan kunci primer dan kunci asing, pemodelan ERD Chen, penukaran ERD ke skema hubungan, analisis kebergantungan fungsi serta penormalan 0NF hingga 3NF.",
    draw: 9,
    items: [
      {
        id: "f4-2.2-b01",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Diberikan ERD `[JABATAN] (KodJabatan, NamaJabatan) ──1── <mengurus> ──M── [PEKERJA] (IDPekerja, NamaPekerja)`. Skema hubungan manakah yang mengekalkan integriti rujukan dengan betul?",
        options: [
          {
            id: "a",
            text: "JABATAN(KodJabatan <KP>, NamaJabatan) dan PEKERJA(IDPekerja <KP>, NamaPekerja, KodJabatan <KA>)",
          },
          {
            id: "b",
            text: "JABATAN(KodJabatan <KP>, NamaJabatan, IDPekerja <KA>) dan PEKERJA(IDPekerja <KP>, NamaPekerja)",
            misconception: "mc-f4-2a-fk-placement-reversed",
          },
          {
            id: "c",
            text: "JABATAN(KodJabatan <KA>, NamaJabatan) dan PEKERJA(IDPekerja <KA>, NamaPekerja)",
            misconception: "mc-f4-2a-pk-vs-fk",
          },
          {
            id: "d",
            text: "MENGURUS(KodJabatan, NamaJabatan, IDPekerja, NamaPekerja)",
            misconception: "mc-f4-2a-erd-chen-symbols",
          },
        ],
        answer: "a",
        explanation:
          "Satu jabatan mengurus ramai pekerja (`1:M`), maka `KodJabatan <KP>` daripada `JABATAN` disalin ke dalam skema bahagian `M` iaitu `PEKERJA` sebagai kunci asing `KodJabatan <KA>`.",
      },
      {
        id: "f4-2.2-b02",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih TIGA penyataan yang **BENAR** tentang reka bentuk dan penormalan pangkalan data.",
        options: [
          {
            id: "a",
            text: "Penormalan mengurangkan kelewahan data dan meninggikan integriti pangkalan data",
          },
          {
            id: "b",
            text: "Atribut kunci primer membolehkan setiap baris rekod dikenal pasti secara unik",
          },
          {
            id: "c",
            text: "Kunci asing merupakan atribut yang merujuk kunci primer dalam jadual sasaran",
          },
          {
            id: "d",
            text: "Penormalan menggabungkan beberapa jadual kecil supaya menjadi satu jadual tunggal yang besar",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "e",
            text: "Data lewah dan integriti data ialah dua perkara yang langsung tidak berkaitan semasa kemas kini",
            misconception: "mc-f4-2a-redundancy-is-backup",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Penormalan memecahkan jadual untuk mengurangkan kelewahan dan meningkatkan integriti; kunci primer mengenal pasti rekod secara unik; kunci asing pula merujuk kunci primer jadual sasaran.",
      },
      {
        id: "f4-2.2-b03",
        kind: "input",
        skill: "analyse",
        prompt:
          "Sebuah jadual `MARKAH_MURID(KodSubjek <KP>, IDMurid <KP>, NamaSubjek, NamaMurid, Markah)` mempunyai nilai atomik pada semua lajur dan kunci primer komposit telah dikenal pasti, namun `NamaSubjek` hanya bergantung kepada `KodSubjek <KP>`. Nyatakan tahap bentuk normal semasa jadual ini (`0NF`, `1NF`, `2NF` atau `3NF`).",
        placeholder: "0NF, 1NF, 2NF atau 3NF",
        accept: ["1NF"],
        traps: [
          { answer: "0NF", misconception: "mc-f4-2a-nf-stage-order" },
          { answer: "2NF", misconception: "mc-f4-2a-fd-full-vs-partial" },
          { answer: "3NF", misconception: "mc-f4-2a-nf-stage-order" },
        ],
        explanation:
          "Lajur yang sudah atomik berserta kunci primer bermaksud jadual telah melepasi `0NF` ke `1NF`, tetapi kewujudan kebergantungan fungsi separa (`KodSubjek → NamaSubjek`) menghalangnya daripada mencapai `2NF`.",
      },
      {
        id: "f4-2.2-b04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Seorang pelajar menukar jadual tempahan dewan kepada empat skema hubungan `3NF` di bawah, tetapi salah satu baris skema mengandungi kesilapan penanda kunci. Ketik baris yang **BERMASALAH**.",
        lines: [
          "PELANGGAN(IDPelanggan <KP>, NamaPelanggan, NoTelefon)",
          "DEWAN(KodDewan <KP>, NamaDewan, KodKadar <KA>)",
          "KADAR_SEWA(KodKadar <KA>, KadarSejam)",
          "TEMPAHAN(IDPelanggan <KP> <KA>, KodDewan <KP> <KA>, TarikhTempah <KP>, TempohJam)",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f4-2a-pk-vs-fk",
          "1": "mc-f4-2a-fk-placement-reversed",
          "3": "mc-f4-2a-schema-syntax",
        },
        explanation:
          "Pada baris ke-3, jadual sasaran `KADAR_SEWA` tidak mempunyai kunci primer kerana `KodKadar` tersilap ditandakan sebagai `<KA>`. Ia sepatutnya ditulis `KADAR_SEWA(KodKadar <KP>, KadarSejam)` supaya `DEWAN.KodKadar <KA>` dapat merujuknya.",
      },
      {
        id: "f4-2.2-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Semak draf peraturan lukisan ERD notasi Chen yang ditulis oleh seorang pelajar di bawah. Ketik baris peraturan yang mengandungi **RALAT KONSEP**.",
        lines: [
          "1. Lukis segi empat tepat bagi mewakili setiap entiti menggunakan kata nama umum.",
          "2. Lukis elips bagi setiap atribut dan sambungkan kepada entiti berkaitan dengan garis lurus.",
          "3. Lukis elips bagi kata kerja hubungan untuk menyambungkan dua segi empat tepat entiti.",
          "4. Tulis kekardinalan seperti 1:1, 1:M atau M:N pada garis perhubungan antara entiti.",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f4-2a-entity-vs-instance",
          "1": "mc-f4-2a-erd-chen-symbols",
          "3": "mc-f4-2a-cardinality-direction",
        },
        explanation:
          "Baris ke-3 salah kerana kata kerja hubungan dalam ERD notasi Chen wajib dilukis menggunakan simbol **rombus**, bukannya simbol elips (elips hanya untuk atribut).",
      },
      {
        id: "f4-2.2-b06",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam proses menormalkan skema `2NF` `SERVIS(KodServis <KP>, JenisServis, KodHarga, HargaServis)` kepada `3NF` kerana `HargaServis` bergantung secara transitif kepada `KodHarga`, skema baharu `HARGA(____ <KP>, HargaServis)` diwujudkan. Lengkapkan nama atribut kunci primer bagi `HARGA`.",
        placeholder: "Taip nama atribut",
        accept: ["KodHarga", "Kod Harga"],
        traps: [
          { answer: "KodServis", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { answer: "HargaServis", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { answer: "JenisServis", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        explanation:
          "Apabila menghapuskan kebergantungan fungsi transitif `KodServis → KodHarga → HargaServis`, atribut penentu `KodHarga` menjadi `<KP>` dalam jadual baharu `HARGA(KodHarga <KP>, HargaServis)` dan tinggal sebagai `KodHarga <KA>` dalam `SERVIS`.",
      },
      {
        id: "f4-2.2-b07",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap peringkat atau konsep reka bentuk pangkalan data dengan fungsi atau masalah yang ditanganinya.",
        pairs: [
          {
            id: "p1",
            left: "Penukaran 0NF kepada 1NF",
            right: "Memastikan semua lajur jadual bersifat atomik dan mengenal pasti kunci primer",
          },
          {
            id: "p2",
            left: "Penukaran 1NF kepada 2NF",
            right: "Menghapuskan kebergantungan fungsi separa terhadap sebahagian kunci komposit",
          },
          {
            id: "p3",
            left: "Penukaran 2NF kepada 3NF",
            right: "Menghapuskan kebergantungan fungsi transitif antara atribut bukan kunci",
          },
          {
            id: "p4",
            left: "Pasangan <KP> dan <KA>",
            right: "Mengekalkan integriti rujukan supaya jadual berpecah masih boleh dihubungkan semula",
          },
        ],
        explanation:
          "Setiap langkah penormalan menyelesaikan isu spesifik (1NF: keatomikan + `<KP>`, 2NF: separa, 3NF: transitif), manakala pasangan `<KP>` dan `<KA>` memastikan jadual-jadual hubungan kekal berhubung secara logikal.",
      },
      {
        id: "f4-2.2-b08",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Klasifikasikan setiap skema hubungan di bawah mengikut tahap bentuk normal tertinggi yang telah dicapainya (`1NF`, `2NF` atau `3NF`).",
        buckets: [
          { id: "1nf", label: "Hanya 1NF (Ada Kebergantungan Separa)" },
          { id: "2nf", label: "Hanya 2NF (Ada Kebergantungan Transitif)" },
          { id: "3nf", label: "Mencapai 3NF (Tiada Separa & Transitif)" },
        ],
        cards: [
          {
            id: "c1",
            text: "PINJAMAN(KodBuku <KP>, IDMurid <KP>, NamaBuku, TarikhPinjam) — NamaBuku bergantung pada KodBuku sahaja",
            bucket: "1nf",
            misconception: "mc-f4-2a-fd-full-vs-partial",
          },
          {
            id: "c2",
            text: "MURID(IDMurid <KP>, KodKelas, NamaGuruKelas) — NamaGuruKelas bergantung pada KodKelas",
            bucket: "2nf",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c3",
            text: "BUKU(KodBuku <KP>, NamaBuku, Pengarang) — semua atribut bergantung terus pada KodBuku sahaja",
            bucket: "3nf",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c4",
            text: "PRODUK(KodProduk <KP>, NamaProduk, KodVendor, PoskodVendor) — PoskodVendor bergantung pada KodVendor",
            bucket: "2nf",
            misconception: "mc-f4-2a-fd-partial-vs-transitive",
          },
          {
            id: "c5",
            text: "KELAS(KodKelas <KP>, NamaKelas, IDGuruKelas <KA>) — tiada kebergantungan separa atau transitif",
            bucket: "3nf",
            misconception: "mc-f4-2a-nf-stage-order",
          },
        ],
        explanation:
          "Jadual berkunci komposit yang masih ada kebergantungan separa berada pada `1NF`; jadual tanpa kebergantungan separa tetapi mempunyai kebergantungan antara atribut biasa berada pada `2NF`; jadual bebas kedua-duanya mencapai `3NF`.",
      },
      {
        id: "f4-2.2-b09",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran kerja lengkap mereka bentuk pangkalan data hubungan daripada keperluan pengguna sehingga menghasilkan skema `3NF`.",
        steps: [
          {
            id: "s1",
            text: "Kumpul keperluan pengguna daripada persekitaran untuk mengenal pasti entiti, atribut, hubungan dan kekardinalan",
          },
          {
            id: "s2",
            text: "Lakar Gambar Rajah Perhubungan Entiti (ERD) menggunakan simbol segi empat tepat, elips dan rombus",
          },
          {
            id: "s3",
            text: "Terjemahkan ERD kepada skema hubungan awal dengan menandakan kunci primer <KP> dan kunci asing <KA>",
          },
          {
            id: "s4",
            text: "Analisis kebergantungan fungsi dan laksanakan penormalan 1NF → 2NF → 3NF bagi menghapuskan kelewahan data",
          },
        ],
        misconception: "mc-f4-2a-nf-stage-order",
        explanation:
          "Reka bentuk pangkalan data yang sistematik bergerak daripada analisis keperluan persekitaran kepada pemodelan konsep (ERD), penukaran ke skema hubungan, dan penormalan sehingga `3NF`.",
      },
      {
        id: "f4-2.2-b19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam jadual `PELANGGAN(IDPelanggan <KP>, Nama, KodPoskod, Bandar)`, `Bandar` ditentukan oleh `KodPoskod`. Apakah masalah jika jadual ini dibiarkan begitu?",
        options: [
          { id: "a", text: "Setiap pelanggan hanya boleh mempunyai satu poskod" },
          { id: "b", text: "Jadual itu kembali kepada bentuk 0NF", misconception: "mc-f4-2a-nf-stage-order" },
          { id: "c", text: "`IDPelanggan` tidak lagi unik bagi setiap pelanggan", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "d", text: "Nama bandar berulang bagi poskod yang sama dan mungkin tidak dikemas kini di semua baris" },
        ],
        answer: "d",
        explanation: "`Bandar` bergantung pada `KodPoskod`, iaitu atribut bukan kunci. Ini kebergantungan transitif. Asingkannya ke dalam jadual `POSKOD(KodPoskod <KP>, Bandar)`.",
      },
      {
        id: "f4-2.2-b11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang murid boleh menyertai maksimum tiga kelab di sekolah, dan setiap kelab disertai oleh ramai murid (`M:N`). Apabila ditukar kepada skema hubungan yang ternormal, struktur manakah yang betul?",
        options: [
          {
            id: "a",
            text: "MURID(IDMurid <KP>, NamaMurid), KELAB(KodKelab <KP>, NamaKelab) dan KEAHLIAN(IDMurid <KP> <KA>, KodKelab <KP> <KA>, Jawatan)",
          },
          {
            id: "b",
            text: "MURID(IDMurid <KP>, NamaMurid, KodKelab1, KodKelab2, KodKelab3) dan KELAB(KodKelab <KP>, NamaKelab)",
            misconception: "mc-f4-2a-nf-stage-order",
          },
          {
            id: "c",
            text: "MURID(IDMurid <KP>, NamaMurid) dan KELAB(KodKelab <KP>, NamaKelab, IDMurid <KA>)",
            misconception: "mc-f4-2a-cardinality-direction",
          },
          {
            id: "d",
            text: "KEAHLIAN(NamaMurid <KA>, NamaKelab <KA>) tanpa sebarang kunci primer",
            misconception: "mc-f4-2a-pk-non-unique-or-null",
          },
        ],
        answer: "a",
        explanation:
          "Hubungan banyak ke banyak (`M:N`) antara `MURID` dan `KELAB` diselesaikan dengan jadual penghubung `KEAHLIAN` yang menggunakan gabungan `IDMurid <KP> <KA>` dan `KodKelab <KP> <KA>` sebagai kunci primer komposit merangkap kunci asing. Lajur `KodKelab1`, `KodKelab2`, `KodKelab3` ialah kumpulan berulang yang mengehadkan bilangan kelab, manakala `IDMurid <KA>` dalam `KELAB` hanya membenarkan satu murid bagi setiap kelab.",
      },
      {
        id: "f4-2.2-b12",
        kind: "input",
        skill: "trace",
        prompt: "Dalam jadual `1NF` di bawah, `NamaBarang` dan `Harga` bergantung kepada `KodBarang` sahaja. Atribut itu diasingkan ke dalam jadual `BARANG(KodBarang<KP>, NamaBarang, Harga)` tanpa rekod berulang. Berapakah bilangan rekod dalam jadual `BARANG`?",
        code: "NoResit | KodBarang | NamaBarang | Harga | Kuantiti\n--------+-----------+------------+-------+---------\nR01     | B1        | Pensel     | 1.20  | 2\nR01     | B2        | Buku nota  | 3.50  | 1\nR02     | B1        | Pensel     | 1.20  | 5\nR03     | B3        | Pembaris   | 1.80  | 1\nR03     | B1        | Pensel     | 1.20  | 3\nR04     | B2        | Buku nota  | 3.50  | 4",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip nombor sahaja",
        explanation: "Kunci primer `KodBarang` tidak boleh berulang. Kod yang berbeza ialah `B1`, `B2` dan `B3`, jadi jadual `BARANG` ada 3 rekod sahaja walaupun jadual asal ada 6 baris.",
      },
      {
        id: "f4-2.2-b13",
        kind: "input",
        skill: "analyse",
        prompt: "Kebergantungan fungsi yang manakah biasanya tersembunyi kerana wujud antara atribut biasa sahaja, contohnya `NamaKilang` yang bergantung kepada `KodKilang` dalam `KASUT(KodKasut<KP>, Saiz, KodKilang, NamaKilang)`? Taip jenis kebergantungan itu.",
        accept: ["transitif", "kebergantungan fungsi transitif", "kebergantungan transitif", "fungsi transitif", "transitive", "transitive functional dependency"],
        inputMode: "text",
        placeholder: "Taip jenis kebergantungan",
        traps: [
          { answer: "separa", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { answer: "kebergantungan fungsi separa", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { answer: "sepenuh", misconception: "mc-f4-2a-fd-full-vs-partial" },
        ],
        explanation: "`KodKilang` dan `NamaKilang` kedua-duanya atribut biasa. Kebergantungan antara atribut biasa ialah kebergantungan fungsi transitif, dan ia dihapuskan semasa menukar `2NF` kepada `3NF`.",
      },
      {
        id: "f4-2.2-b14",
        kind: "bug",
        skill: "debug",
        prompt: "Skema berikut sepatutnya sudah mencapai `2NF`. Ketik skema yang masih mempunyai kebergantungan fungsi separa.",
        lines: [
          "AHLI(IDAhli<KP>, NamaAhli, Telefon)",
          "KELAB(KodKelab<KP>, NamaKelab, Yuran)",
          "PERJUMPAAN(NoPerjumpaan<KP>, Tarikh, KodKelab<KA>)",
          "KEAHLIAN(IDAhli<KP><KA>, KodKelab<KP><KA>, NamaKelab, TarikhSertai)",
        ],
        answer: 3,
        lineTraps: { "2": "mc-f4-2a-fd-full-vs-partial" },
        explanation: "Dalam `KEAHLIAN`, `NamaKelab` bergantung kepada `KodKelab` sahaja, bukan kepada kedua-dua kunci primer. Jadual itu masih `1NF` sehingga `NamaKelab` dikeluarkan daripadanya.",
      },
      {
        id: "f4-2.2-b15",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap ciri kepada `ERD` atau `Set hubungan`.",
        buckets: [
          { id: "erd", label: "ERD" },
          { id: "set", label: "Set hubungan" },
        ],
        cards: [
          { id: "c1", text: "Hubungan dilukis dalam simbol rombus", bucket: "erd" },
          { id: "c2", text: "Atribut dilukis dalam simbol elips", bucket: "erd" },
          { id: "c3", text: "Sesuai untuk melakar entiti, atribut dan hubungan", bucket: "erd" },
          { id: "c4", text: "Kunci primer ditandakan dengan `<KP>` selepas nama atribut", bucket: "set", misconception: "mc-f4-2a-schema-syntax" },
          { id: "c5", text: "Boleh ditunjukkan sebagai jadual satu-baris", bucket: "set" },
          { id: "c6", text: "Sesuai untuk analisis struktur entiti yang disunting berulang kali", bucket: "set" },
        ],
        explanation: "ERD ialah rajah dengan simbol segi empat, rombus dan elips. Set hubungan ditulis sebagai teks atau jadual satu-baris dan menggunakan penanda `<KP>` serta `<KA>`.",
      },
      {
        id: "f4-2.2-b16",
        kind: "match",
        skill: "analyse",
        prompt: "Padankan setiap keadaan jadual dengan tindakan penormalan yang diperlukan.",
        pairs: [
          { id: "p1", left: "Lajur `Pelanggan` berisi `Ali, 012-3456789`", right: "Jadikan lajur atomik (`0NF` kepada `1NF`)", misconception: "mc-f4-2a-nf-stage-order" },
          { id: "p2", left: "`SEWAAN(NoSewa<KP>, KodAlat<KP>, NamaAlat, Tempoh)`", right: "Hapuskan kebergantungan separa (`1NF` kepada `2NF`)", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { id: "p3", left: "`KUCING(IDKucing<KP>, Nama, KodBaka, NamaBaka)`", right: "Hapuskan kebergantungan transitif (`2NF` kepada `3NF`)", misconception: "mc-f4-2a-fd-partial-vs-transitive" },
          { id: "p4", left: "`HADIAH(KodHadiah<KP>, NamaHadiah, Mata)`", right: "Tiada penukaran diperlukan" },
        ],
        explanation: "`NamaAlat` bergantung kepada `KodAlat` sahaja (separa). `NamaBaka` bergantung kepada atribut biasa `KodBaka` (transitif). Dalam `HADIAH`, semua atribut bergantung kepada kunci primer sahaja.",
      },
      {
        id: "f4-2.2-b17",
        kind: "multi",
        skill: "analyse",
        prompt: "Teliti ERD di bawah. Pilih SEMUA penyataan yang betul.",
        code: "[Syarikat] ──1── <memiliki> ──M── [Lori]",
        options: [
          { id: "a", text: "`Syarikat` dan `Lori` dilukis dalam simbol segi empat" },
          { id: "b", text: "`memiliki` ialah atribut yang dilukis dalam simbol elips", misconception: "mc-f4-2a-erd-chen-symbols" },
          { id: "c", text: "Sebuah syarikat boleh memiliki lebih daripada satu lori" },
          { id: "d", text: "Sebuah lori dimiliki oleh banyak syarikat", misconception: "mc-f4-2a-cardinality-direction" },
          { id: "e", text: "Hubungan antara dua entiti ini ialah `1:M`" },
        ],
        answer: ["a", "c", "e"],
        explanation: "`[ ]` ialah entiti (segi empat) dan `< >` ialah hubungan (rombus). `1` di sebelah `Syarikat` dan `M` di sebelah `Lori` bermaksud satu syarikat dengan banyak lori, tetapi setiap lori milik satu syarikat.",
      },
      {
        id: "f4-2.2-b18",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual keputusan sukan di bawah menyimpan satu markah bagi setiap peserta dalam setiap acara. Apakah kunci primer yang paling sesuai?",
        code: "NoPeserta | KodAcara | Markah\n----------+----------+-------\nP1        | L1       | 45\nP1        | L2       | 38\nP2        | L1       | 45\nP2        | L2       | 50",
        options: [
          { id: "a", text: "Atribut `NoPeserta` sahaja", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "b", text: "Atribut `KodAcara` sahaja", misconception: "mc-f4-2a-pk-non-unique-or-null" },
          { id: "c", text: "Gabungan `NoPeserta` dan `KodAcara`" },
          { id: "d", text: "Gabungan `KodAcara` dan `Markah`", misconception: "mc-f4-2a-pk-non-unique-or-null" },
        ],
        answer: "c",
        explanation: "`P1`, `P2`, `L1` dan `L2` semuanya berulang. Gabungan `L1` dan 45 juga berulang. Hanya pasangan `NoPeserta` dan `KodAcara` yang unik bagi setiap baris rekod.",
      },
    ],
  },
];

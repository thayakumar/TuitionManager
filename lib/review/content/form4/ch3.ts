import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f4-3-rekabentuk-vs-interaksi":
    "Mengelirukan takrif 'reka bentuk' (susun atur teks, gambar, butang dan menu dalam produk) dengan 'interaksi' (tindakan atau dialog manusia semasa menggunakan produk).",
  "mc-f4-3-kos-selepas-jualan-vs-pembangunan":
    "Keliru antara mengurangkan kos pembangunan (mengelakkan pelaksanaan ciri tidak disukai dan tidak cekap semasa membina produk) dengan mengurangkan kos selepas jualan (mengelakkan pemulangan produk rosak untuk dibaiki).",
  "mc-f4-3-komputer-otak-manusia":
    "Menganggap keperluan interaksi manusia dengan komputer bertujuan menjadikan komputer berfikir sehebat otak manusia, sedangkan tujuannya adalah mengembangkan aktiviti dan menambahkan pengalaman manusia.",
  "mc-f4-3-sosial-interaksi-mesin":
    "Menyangka pengkomputeran sosial hanya melibatkan interaksi manusia dengan mesin semata-mata, bukannya komunikasi dan perhubungan sosial antara manusia dengan manusia lain melalui komputer.",
  "mc-f4-3-konsistensi-vs-pemerhatian":
    "Keliru antara prinsip konsistensi (mengekalkan kedudukan, persembahan dan fungsi elemen merentasi antara muka) dengan kebolehan membuat pemerhatian (kemudahan mengesan penunjuk atau butang interaksi buat kali pertama).",
  "mc-f4-3-dipelajari-vs-menjangka":
    "Keliru antara prinsip boleh dipelajari (mudah difahami dan diingati selepas sekali penggunaan) dengan kebolehan untuk menjangka (meneka perkara yang akan berlaku dalam aliran proses sebelum menekan butang).",
  "mc-f4-3-maklum-balas-tiada":
    "Mengabaikan kepentingan prinsip maklum balas apabila sistem gagal memaparkan status atau tindak balas bermakna sehingga menyebabkan pengguna mengulang tindakan atau melakukan ralat.",
  "mc-f4-3-likert-vs-guttman":
    "Keliru antara Bentuk Skala Likert (mengukur tahap persetujuan berperingkat seperti 1 hingga 5) dengan Bentuk Skala Guttman (mendapatkan data jelas, tegas dan konsisten seperti Ya atau Tidak).",
  "mc-f4-3-soal-selidik-berat-sebelah":
    "Membina item soal selidik yang berat sebelah, terlalu panjang lebar, hanya menumpukan nilai positif semata-mata, atau terkeluar daripada skop fungsi paparan skrin.",
  "mc-f4-3-urutan-proses-interaksi":
    "Menyusun empat aktiviti proses reka bentuk interaksi secara tidak tertib, seperti terus membina prototaip atau menilai produk sebelum mengenal pasti keperluan interaksi dan membangunkan reka bentuk alternatif.",
  "mc-f4-3-konsep-vs-fizikal":
    "Keliru antara reka bentuk konsep (model konsep, ciri umum dan apa yang boleh dilakukan oleh produk) dengan reka bentuk fizikal (butiran terperinci antara muka seperti warna, fon, audio, imej, menu dan ikon).",
  "mc-f4-3-prototaip-wajib-perisian":
    "Menyangka prototaip interaksi wajib dibangunkan menggunakan perisian pengaturcaraan, sedangkan lakaran di atas kertas atau kadbod adalah sah, lebih cepat serta menjimatkan kos dan masa awal.",
  "mc-f4-3-komponen-swing-salah":
    "Keliru fungsi dan sifat komponen Java Swing dalam NetBeans, seperti menggunakan jLabel untuk menerima input pengguna atau membiarkan sifat editable pada jTextField jawapan diaktifkan.",
  "mc-f4-3-statik-vs-dinamik":
    "Keliru antara maklumat statik (maklumat yang kekal tidak berubah semasa sesi interaksi) dengan maklumat dinamik (maklumat yang berubah semasa sesi interaksi dan dipaparkan semula kepada pengguna).",
  "mc-f4-3-kira-peratus-responden":
    "Membahagikan kekerapan dengan nilai pembawah yang salah (atau terlupa mendarab 100 dan membahagi jumlah keseluruhan responden) semasa mengira peratus atau min penilaian kuantitatif.",
  "mc-f4-3-kuantitatif-vs-heuristik":
    "Keliru antara penilaian kuantitatif (mengukur keberkesanan produk secara statistik dalam nombor atau peratusan) dengan penilaian heuristik (berdasarkan peraturan kebolehgunaan hasil trial and error seperti sepuluh heuristik Jakob Nielsen).",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 3.1.1 Keperluan Interaksi antara Manusia dengan Komputer
  // =========================================================================
  {
    id: "f4-3.1.1",
    code: "3.1.1",
    title: "Keperluan Interaksi antara Manusia dengan Komputer",
    titleMs: "Keperluan Interaksi antara Manusia dengan Komputer",
    game: "group-sort",
    objective:
      "Mengkaji dan mengklasifikasikan enam sebab keperluan interaksi antara manusia dengan komputer dalam pembangunan produk serta kehidupan seharian.",
    draw: 8,
    items: [
      {
        id: "f4-3.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kategorikan setiap situasi penjimatan kos berikut kepada sebab keperluan interaksi antara manusia dengan komputer yang tepat.",
        buckets: [
          { id: "pembangunan", label: "Mengurangkan Kos Pembangunan" },
          { id: "selepas-jualan", label: "Mengurangkan Kos Selepas Jualan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mengelakkan pelaksanaan ciri-ciri tambahan yang tidak disukai pengguna semasa membina perisian",
            bucket: "pembangunan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c2",
            text: "Mengelakkan penghasilan reka bentuk produk yang tidak cekap sebelum produk dilancarkan",
            bucket: "pembangunan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c3",
            text: "Memastikan produk berfungsi sempurna supaya pengguna tidak menghantar semula produk untuk dibaiki",
            bucket: "selepas-jualan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c4",
            text: "Mengurangkan tuntutan penyelenggaraan dan pembaikan kerosakan selepas peranti dibeli pelanggan",
            bucket: "selepas-jualan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c5",
            text: "Menyaring keperluan sebenar pengguna lebih awal supaya tiada pembaziran kod bagi fungsi sia-sia",
            bucket: "pembangunan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c6",
            text: "Menurunkan beban pusat khidmat pelanggan akibat aduan kegagalan fungsi produk di pasaran",
            bucket: "selepas-jualan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
        ],
        explanation:
          "Kos pembangunan dijimatkan dengan mengelakkan pembinaan ciri yang tidak disukai atau tidak cekap sejak awal, manakala kos selepas jualan dikurangkan apabila produk berfungsi sempurna tanpa perlu dihantar semula untuk dibaiki.",
      },
      {
        id: "f4-3.1.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Masukkan setiap contoh situasi berikut ke dalam kategori keperluan interaksi antara manusia dengan komputer yang sepadan.",
        buckets: [
          { id: "pasaran", label: "Mendapat Permintaan dalam Pasaran" },
          { id: "produktiviti", label: "Meningkatkan Produktiviti" },
          { id: "sosial", label: "Pengkomputeran Sosial" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pengguna gemar membeli aplikasi yang selamat, berguna, tahan lama dan menyeronokkan",
            bucket: "pasaran",
          },
          {
            id: "c2",
            text: "Pekerja menghasilkan output daripada satu set input dengan lebih cepat menggunakan sistem secara optimum",
            bucket: "produktiviti",
          },
          {
            id: "c3",
            text: "Laman sesawang mewujudkan ruang komunikasi antara manusia dengan manusia lain melalui komputer",
            bucket: "sosial",
            misconception: "mc-f4-3-sosial-interaksi-mesin",
          },
          {
            id: "c4",
            text: "Produk yang mempunyai kebolehgunaan tinggi terus menjadi pilihan utama pembeli harian",
            bucket: "pasaran",
          },
          {
            id: "c5",
            text: "Sistem kaunter automatik menukar input pesanan kepada resit output berguna dalam beberapa saat",
            bucket: "produktiviti",
          },
          {
            id: "c6",
            text: "Rakan dari seluruh dunia berkongsi maklumat dan berhubung menerusi aplikasi perbualan atas talian",
            bucket: "sosial",
            misconception: "mc-f4-3-sosial-interaksi-mesin",
          },
        ],
        explanation:
          "Kebolehgunaan tinggi menarik permintaan pasaran, penukaran input kepada output secara pantas dan optimum meningkatkan produktiviti, manakala hubungan sesama manusia melalui komputer ialah pengkomputeran sosial.",
      },
      {
        id: "f4-3.1.1-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bandingkan ciri penggunaan komputer dan interaksi pengguna mengikut era perkembangan teknologi komputer.",
        buckets: [
          { id: "awal", label: "Zaman Awal Pembangunan Komputer" },
          { id: "kini", label: "Zaman Kini" },
        ],
        cards: [
          {
            id: "c1",
            text: "Hanya pakar terlatih yang mengikuti latihan intensif berupaya mengendalikan komputer",
            bucket: "awal",
          },
          {
            id: "c2",
            text: "Komputer bersaiz besar, mahal serta terhad dalam bidang industri dan penyelidikan",
            bucket: "awal",
          },
          {
            id: "c3",
            text: "Majoriti pengguna daripada pelbagai lapisan masyarakat menggunakan komputer tanpa latihan intensif",
            bucket: "kini",
          },
          {
            id: "c4",
            text: "Peranti bersaiz kecil, mudah didapati dan digunakan secara meluas dalam pelbagai bidang",
            bucket: "kini",
          },
          {
            id: "c5",
            text: "Antara muka menggunakan metafora kehidupan seharian yang jelas, intuitif dan semula jadi",
            bucket: "kini",
          },
          {
            id: "c6",
            text: "Pengendalian arahan sukar difahami oleh orang awam kerana tiada paparan grafik mesra pengguna",
            bucket: "awal",
          },
        ],
        explanation:
          "Pada zaman awal, komputer bersaiz besar, mahal dan hanya dikendalikan pakar terlatih; kini komputer kecil serta memiliki antara muka intuitif yang mudah digunakan tanpa latihan intensif.",
      },
      {
        id: "f4-3.1.1-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan pernyataan berikut kepada sebab keperluan interaksi manusia dengan komputer yang sah berbanding pernyataan yang bercanggah dengan konsep HCI.",
        buckets: [
          { id: "sah", label: "Keperluan Interaksi Manusia dengan Komputer" },
          { id: "percanggahan", label: "Bukan Keperluan Interaksi Manusia dengan Komputer" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mengembangkan aktiviti dan menambahkan pengalaman manusia melalui pembangunan infrastruktur teknologi",
            bucket: "sah",
          },
          {
            id: "c2",
            text: "Menjadikan komputer berfikir dan berperasaan sehebat otak manusia sepenuhnya",
            bucket: "percanggahan",
            misconception: "mc-f4-3-komputer-otak-manusia",
          },
          {
            id: "c3",
            text: "Mewujudkan persekitaran interaktif sosial untuk perhubungan antara manusia menerusi laman sesawang",
            bucket: "sah",
          },
          {
            id: "c4",
            text: "Mewajibkan semua pengguna awam menghadiri kursus pengaturcaraan sebelum menggunakan aplikasi harian",
            bucket: "percanggahan",
          },
          {
            id: "c5",
            text: "Mengoptimumkan sumber pekerja, teknologi dan sistem supaya output dihasilkan dengan lebih pantas",
            bucket: "sah",
          },
          {
            id: "c6",
            text: "Menghapuskan penglibatan manusia dalam komunikasi komuniti dengan berinteraksi bersama mesin sahaja",
            bucket: "percanggahan",
            misconception: "mc-f4-3-sosial-interaksi-mesin",
          },
        ],
        explanation:
          "HCI diperlukan untuk meningkatkan produktiviti, pasaran, penjimatan kos, pengalaman manusia dan pengkomputeran sosial — bukannya menjadikan komputer sehebat otak manusia atau menyukarkan pengguna awam.",
      },
      {
        id: "f4-3.1.1-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kategorikan setiap huraian konsep asas Bab 3 berikut kepada istilah 'Reka Bentuk' atau 'Interaksi'.",
        buckets: [
          { id: "rekabentuk", label: "Reka Bentuk" },
          { id: "interaksi", label: "Interaksi" },
        ],
        cards: [
          {
            id: "c1",
            text: "Susun atur teks dan gambar pada halaman utama aplikasi",
            bucket: "rekabentuk",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c2",
            text: "Kedudukan butang kawalan dan menu navigasi dalam sesuatu produk",
            bucket: "rekabentuk",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c3",
            text: "Tindakan manusia menekan butang dan memilih menu semasa menggunakan produk",
            bucket: "interaksi",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c4",
            text: "Proses dialog atau kegiatan yang dilakukan oleh pengguna untuk berkomunikasi dengan komputer",
            bucket: "interaksi",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c5",
            text: "Pemilihan ikon folder dan gabungan warna latar belakang pada antara muka skrin",
            bucket: "rekabentuk",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c6",
            text: "Gerak balas pengguna menaip mesej dan memuat naik foto dalam aplikasi sosial",
            bucket: "interaksi",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
        ],
        explanation:
          "Menurut buku teks, reka bentuk ialah susun atur teks, gambar, butang dan menu dalam sesuatu produk, manakala interaksi ialah tindakan atau dialog manusia semasa menggunakan produk tersebut.",
      },
      {
        id: "f4-3.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan interaksi antara manusia dengan komputer?",
        options: [
          {
            id: "a",
            text: "Proses, dialog atau kegiatan yang dilakukan oleh manusia untuk berinteraksi dengan komputer",
          },
          {
            id: "b",
            text: "Susun atur teks, gambar, butang dan menu secara statik di dalam perisian",
            misconception: "mc-f4-3-rekabentuk-vs-interaksi",
          },
          {
            id: "c",
            text: "Rangkaian perkakasan yang menghubungkan dua buah pelayan komputer tanpa pengguna",
          },
          {
            id: "d",
            text: "Proses menukar kod pengaturcaraan aras tinggi kepada bahasa mesin",
          },
        ],
        answer: "a",
        explanation:
          "Interaksi antara manusia dengan komputer merujuk proses, dialog atau kegiatan yang dilakukan oleh manusia untuk berkomunikasi dan berinteraksi dengan komputer.",
      },
      {
        id: "f4-3.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah penggunaan ikon 'folder' pada antara muka komputer membolehkan pengguna baharu terus memahami fungsinya tanpa latihan intensif?",
        options: [
          {
            id: "a",
            text: "Reka bentuknya mengambil aspek kehidupan seharian yang bersifat jelas, intuitif dan semula jadi",
          },
          {
            id: "b",
            text: "Komputer telah diprogramkan untuk berfikir sama seperti otak manusia",
            misconception: "mc-f4-3-komputer-otak-manusia",
          },
          {
            id: "c",
            text: "Ikon tersebut hanya boleh diakses oleh pakar dalam bidang industri dan penyelidikan",
          },
          {
            id: "d",
            text: "Ia menghapuskan semua bentuk interaksi antara pengguna dengan sistem pengoperasian",
          },
        ],
        answer: "a",
        explanation:
          "HCI mengambil aspek kehidupan seharian (seperti menyimpan dokumen kertas di dalam folder pejabat) supaya interaksi bersifat jelas, intuitif dan semula jadi untuk semua lapisan masyarakat.",
      },
      {
        id: "f4-3.1.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sebuah pasukan pembangun perisian mengenal pasti ciri-ciri yang tidak disukai pengguna lebih awal lalu menggugurkan ciri yang tidak cekap tersebut sebelum menulis kod penuh. Keperluan HCI manakah yang dipenuhi?",
        options: [
          { id: "a", text: "Mengurangkan kos pembangunan" },
          {
            id: "b",
            text: "Mengurangkan kos selepas jualan",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "c",
            text: "Pengkomputeran sosial",
            misconception: "mc-f4-3-sosial-interaksi-mesin",
          },
          { id: "d", text: "Mengembangkan infrastruktur kawasan baharu" },
        ],
        answer: "a",
        explanation:
          "Mengelakkan pelaksanaan ciri-ciri yang tidak disukai pengguna dan produk yang tidak cekap semasa pembinaan sistem akan menjimatkan serta mengurangkan kos pembangunan.",
      },
      {
        id: "f4-3.1.1-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara yang berikut, yang manakah BUKAN keperluan interaksi antara manusia dengan komputer?",
        options: [
          {
            id: "a",
            text: "Menjadikan komputer sehebat otak manusia",
            // Correct option! Must NOT have misconception.
          },
          { id: "b", text: "Mendapat permintaan dalam pasaran" },
          { id: "c", text: "Mengurangkan kos selepas jualan" },
          { id: "d", text: "Mengembangkan aktiviti dan menambahkan pengalaman manusia" },
        ],
        answer: "a",
        explanation:
          "Enam keperluan HCI ialah mendapat permintaan pasaran, meningkatkan produktiviti, mengurangkan kos selepas jualan, mengurangkan kos pembangunan, mengembangkan aktiviti serta pengalaman manusia, dan pengkomputeran sosial — bukan menjadikan komputer sehebat otak manusia.",
      },
      {
        id: "f4-3.1.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah keperluan 'pengkomputeran sosial' memberikan manfaat kepada pengguna menerusi arus perkembangan laman sesawang?",
        options: [
          {
            id: "a",
            text: "Mewujudkan ruang untuk manusia berkomunikasi dengan manusia lain melalui komputer",
          },
          {
            id: "b",
            text: "Mengehadkan manusia supaya hanya berinteraksi dengan mesin atau komputer secara berseorangan",
            misconception: "mc-f4-3-sosial-interaksi-mesin",
          },
          {
            id: "c",
            text: "Menggantikan semua pusat pembaikan perkakasan selepas jualan dengan robot",
            misconception: "mc-f4-3-kos-selepas-jualan-vs-pembangunan",
          },
          {
            id: "d",
            text: "Menghalang pengguna daripada berkongsi isu atau maklumat di atas talian",
          },
        ],
        answer: "a",
        explanation:
          "Dalam pengkomputeran sosial, manusia bukan sahaja berinteraksi dengan komputer, malahan berinteraksi dan menjalin perhubungan sosial dengan manusia lain melalui penggunaan komputer.",
      },
    ],
  },

  // =========================================================================
  // 3.1.2 Menilai Produk Interaktif Berdasarkan Tujuan dan Prinsip Asas Reka Bentuk Interaktif
  // =========================================================================
  {
    id: "f4-3.1.2",
    code: "3.1.2",
    title: "Menilai Produk Interaktif Berdasarkan Tujuan dan Prinsip Asas Reka Bentuk Interaktif",
    titleMs: "Menilai Produk Interaktif Berdasarkan Tujuan dan Prinsip Asas Reka Bentuk Interaktif",
    game: "match-up",
    objective:
      "Menilai kebolehgunaan produk interaktif berdasarkan lima prinsip asas reka bentuk interaktif serta membina instrumen soal selidik Skala Likert dan Skala Guttman.",
    draw: 8,
    items: [
      {
        id: "f4-3.1.2-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap prinsip asas reka bentuk interaktif dengan huraian konsepnya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Konsistensi (Consistency)",
            right: "Semua elemen kekal pada kedudukan, persembahan dan fungsi yang sama pada setiap antara muka",
          },
          {
            id: "p2",
            left: "Kebolehan membuat pemerhatian (Perceivability)",
            right: "Penunjuk atau butang interaksi mudah dikenal pasti supaya aplikasi digunakan tanpa ragu-ragu",
          },
          {
            id: "p3",
            left: "Boleh dipelajari (Learnability)",
            right: "Antara muka mudah untuk dipelajari dan mudah diingati walaupun baru sekali digunakan",
          },
          {
            id: "p4",
            left: "Kebolehan untuk menjangka (Predictability)",
            right: "Pengguna dapat meneka perkara yang akan berlaku dalam aliran proses sebelum menggunakannya",
          },
          {
            id: "p5",
            left: "Maklum balas (Feedback)",
            right: "Sistem memberikan gambaran bermakna tentang hasil tindakan dan mengelakkan pengulangan ralat",
          },
        ],
        explanation:
          "Lima prinsip asas reka bentuk interaktif — konsistensi, kebolehan membuat pemerhatian, boleh dipelajari, kebolehan untuk menjangka dan maklum balas — bertindak bersama-sama bagi mencapai kebolehgunaan tinggi.",
      },
      {
        id: "f4-3.1.2-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap situasi penggunaan produk interaktif berikut dengan prinsip reka bentuk interaktif yang paling berkaitan.",
        pairs: [
          {
            id: "p1",
            left: "Pengguna Windows berasa kekok apabila butang Close pada MacBook berada di penjuru kiri atas",
            right: "Konsistensi",
          },
          {
            id: "p2",
            left: "Pengguna mengambil masa mencari butang interaksi baharu selepas antara muka Facebook dikemas kini",
            right: "Kebolehan membuat pemerhatian",
          },
          {
            id: "p3",
            left: "Pengguna terus mengingati cara mengendalikan aplikasi WhatsApp selepas hanya sekali mencubanya",
            right: "Boleh dipelajari",
          },
          {
            id: "p4",
            left: "Pengguna dapat mengagak senarai emoji akan terpapar apabila menekan ikon emosi pada ruang sembang",
            right: "Kebolehan untuk menjangka",
          },
          {
            id: "p5",
            left: "Paparan mesej 'loading' muncul untuk menunjukkan program sedang melaksanakan arahan pengguna",
            right: "Maklum balas",
          },
        ],
        explanation:
          "Contoh buku teks mengaitkan kedudukan butang Close dengan konsistensi, pengecaman butang baharu dengan pemerhatian, kemudahan ingat WhatsApp dengan boleh dipelajari, ikon emosi dengan jangkaan, dan status 'loading' dengan maklum balas.",
      },
      {
        id: "f4-3.1.2-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap elemen soal selidik Bentuk Skala Likert (1932) dengan maksud atau peranannya.",
        pairs: [
          { id: "p1", left: "Skala 5", right: "Amat Setuju, iaitu tahap persetujuan paling tinggi" },
          { id: "p2", left: "Skala 4", right: "Setuju" },
          { id: "p3", left: "Tujuan Bentuk Skala Likert", right: "Mengukur tahap persetujuan pengguna secara berperingkat" },
          { id: "p4", left: "Skor min bagi satu item", right: "Jumlah skor semua responden dibahagi dengan bilangan responden" },
          { id: "p5", left: "Item bernilai positif dan negatif", right: "Memberi gambaran penerimaan produk yang seimbang" },
        ],
        explanation:
          "Skala Likert mengukur tahap persetujuan secara berperingkat: skala 5 ialah Amat Setuju dan skala 4 ialah Setuju. Skor min sesuatu item ialah jumlah skor dibahagi bilangan responden, dan gabungan item positif serta negatif memberi gambaran yang seimbang. Buku teks (hlm. 322) menggunakan 3 = Tidak Setuju, 2 = Sangat Tidak Setuju dan 1 = Tidak Pasti. Borang lain boleh menggunakan susunan yang berbeza, jadi maksud setiap angka mesti dinyatakan dengan jelas.",
      },
      {
        id: "f4-3.1.2-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan item borang soal selidik kebolehgunaan aplikasi rangkaian sosial (Jadual 3.1) dengan prinsip asas yang dinilai.",
        pairs: [
          {
            id: "p1",
            left: "Adakah semua butang navigasi bertukar mengikut bahasa yang dipilih dan kekal di sebelah kiri?",
            right: "Konsistensi",
          },
          {
            id: "p2",
            left: "Nama dan ikon yang digunakan pada butang navigasi amat mudah untuk difahami.",
            right: "Kebolehan membuat pemerhatian",
          },
          {
            id: "p3",
            left: "Saya mudah memahami aplikasi ini dan tidak perlu diajar banyak kali untuk menggunakannya.",
            right: "Boleh dipelajari",
          },
          {
            id: "p4",
            left: "Apabila menekan apa-apa butang, saya tahu halaman yang akan dipaparkan selepas itu.",
            right: "Kebolehan untuk menjangka",
          },
          {
            id: "p5",
            left: "Aplikasi menyenaraikan lokasi berhampiran sewaktu saya menekan butang 'nearby places'.",
            right: "Maklum balas",
          },
        ],
        explanation:
          "Setiap item dalam borang soal selidik dibina khusus untuk mengukur sama ada satu-satu prinsip asas reka bentuk interaktif dipatuhi dari perspektif pengguna.",
      },
      {
        id: "f4-3.1.2-q05",
        kind: "match",
        skill: "analyse",
        prompt:
          "Padankan elemen pembinaan dan analisis soal selidik penilaian produk interaktif dengan peranannya.",
        pairs: [
          {
            id: "p1",
            left: "Bentuk Skala Likert (1932)",
            right: "Melihat sejauh mana tahap persetujuan pengguna terhadap produk yang dibangunkan",
          },
          {
            id: "p2",
            left: "Bentuk Skala Guttman (1944)",
            right: "Mendapatkan data penilaian yang jelas, tegas dan konsisten seperti pilihan Ya atau Tidak",
          },
          {
            id: "p3",
            left: "Prinsip paling kerap ditandakan 'YA'",
            right: "Menunjukkan aspek reka bentuk interaktif yang paling dipersetujui dan berkesan",
          },
          {
            id: "p4",
            left: "Prinsip paling kerap ditandakan 'TIDAK'",
            right: "Menunjukkan aspek yang kurang berkesan dan memerlukan cadangan penambahbaikan",
          },
        ],
        explanation:
          "Pemilihan skala menentukan bentuk data yang diperoleh, manakala analisis kekerapan jawapan 'YA' dan 'TIDAK' menjadi asas rumusan serta penambahbaikan produk.",
      },
      {
        id: "f4-3.1.2-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Danial memasukkan kad ATM, nombor PIN dan jumlah wang yang ingin dikeluarkan. Selepas beberapa minit, tiada wang dikeluarkan dan skrin mesin ATM tidak memaparkan sebarang mesej. Prinsip reka bentuk manakah yang paling ketara gagal dipatuhi?",
        options: [
          { id: "a", text: "Maklum balas (feedback)" },
          {
            id: "b",
            text: "Konsistensi (consistency)",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
          {
            id: "c",
            text: "Boleh dipelajari (learnability)",
            misconception: "mc-f4-3-dipelajari-vs-menjangka",
          },
          {
            id: "d",
            text: "Kebolehan membuat pemerhatian (perceivability)",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
        ],
        answer: "a",
        explanation:
          "Mesin ATM gagal memberikan maklum balas yang bermakna tentang status transaksi atau punca kegagalan (contohnya baki tidak mencukupi atau kehabisan wang), menyebabkan pengguna keliru.",
      },
      {
        id: "f4-3.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah tujuan utama seorang penilai memilih Bentuk Skala Guttman (1944) semasa menyediakan borang soal selidik kebolehgunaan produk?",
        options: [
          {
            id: "a",
            text: "Untuk mendapatkan data yang jelas, tegas dan konsisten melalui pilihan seperti Ya atau Tidak",
          },
          {
            id: "b",
            text: "Untuk mengukur lima tahap darjah emosi pengguna daripada Tidak Pasti hingga Amat Setuju",
            misconception: "mc-f4-3-likert-vs-guttman",
          },
          {
            id: "c",
            text: "Untuk menggantikan keperluan menulis pernyataan rumusan selepas soal selidik selesai",
          },
          {
            id: "d",
            text: "Untuk membenarkan responden melukis lakaran papan cerita bebas tanpa sebarang soalan",
          },
        ],
        answer: "a",
        explanation:
          "Bentuk Skala Guttman (1944) menggunakan pilihan jawapan dikotomi seperti Ya (✓) dan Tidak (✗) bagi mendapatkan data yang jelas, tegas dan konsisten.",
      },
      {
        id: "f4-3.1.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Selepas menentukan skala jawapan yang ingin digunakan, berapakah bilangan soalan yang disarankan dalam buku teks bagi setiap satu kriteria yang diukur dalam soal selidik?",
        options: [
          { id: "a", text: "Sekurang-kurangnya lima soalan" },
          { id: "b", text: "Tepat satu soalan sahaja" },
          { id: "c", text: "Maksimum dua soalan pendek" },
          { id: "d", text: "Sekurang-kurangnya dua puluh lima soalan" },
        ],
        answer: "a",
        explanation:
          "Buku teks menyarankan penilai membina sekurang-kurangnya lima soalan untuk satu kriteria yang diukur, meliputi nilai positif dan negatif bagi mendapatkan gambaran penerimaan yang menyeluruh.",
      },
      {
        id: "f4-3.1.2-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara yang berikut, amalan manakah yang menepati ciri pembinaan soal selidik kebolehgunaan yang baik?",
        options: [
          {
            id: "a",
            text: "Menyediakan item yang jelas, tidak berat sebelah dan meliputi nilai positif serta negatif",
          },
          {
            id: "b",
            text: "Menulis ayat soalan yang sangat panjang lebar supaya menampakkan keburukan produk secara ketara",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
          {
            id: "c",
            text: "Memasukkan soalan bernilai positif sahaja supaya keputusan penilaian mencapai 100% setuju",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
          {
            id: "d",
            text: "Menggunakan istilah teknikal yang asing bagi mengelirukan kumpulan sasaran responden",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
        ],
        answer: "a",
        explanation:
          "Soal selidik yang baik mempunyai ruang jawapan yang jelas, sesuai dengan responden, tidak berat sebelah, meliputi nilai positif dan negatif, mengelakkan ayat panjang lebar serta menyatakan tamat soalan berserta penghargaan.",
      },
      {
        id: "f4-3.1.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sesebuah sistem yang gagal mematuhi prinsip ini akan memaparkan antara muka yang berubah-ubah kedudukan elemen dan fungsinya sehingga mengganggu fokus pengguna. Apakah prinsip tersebut?",
        options: [
          { id: "a", text: "Konsistensi (consistency)" },
          {
            id: "b",
            text: "Kebolehan untuk menjangka (predictability)",
            misconception: "mc-f4-3-dipelajari-vs-menjangka",
          },
          {
            id: "c",
            text: "Boleh dipelajari (learnability)",
            misconception: "mc-f4-3-dipelajari-vs-menjangka",
          },
          {
            id: "d",
            text: "Maklum balas (feedback)",
            misconception: "mc-f4-3-maklum-balas-tiada",
          },
        ],
        answer: "a",
        explanation:
          "Prinsip konsistensi memastikan semua elemen kekal pada kedudukan, persembahan dan fungsi yang seragam supaya fokus pengguna tidak terganggu.",
      },
    ],
  },

  // =========================================================================
  // 3.1 Boss: Cabaran Penguasaan 3.1: Reka Bentuk Interaksi
  // =========================================================================
  {
    id: "f4-3.1",
    code: "3.1",
    boss: true,
    title: "Cabaran Penguasaan 3.1: Reka Bentuk Interaksi",
    titleMs: "Cabaran Penguasaan 3.1: Reka Bentuk Interaksi",
    game: "escape-room",
    objective:
      "Mengintegrasikan keperluan interaksi manusia dengan komputer, lima prinsip asas reka bentuk interaktif dan penilaian instrumen soal selidik kebolehgunaan.",
    draw: 9,
    items: [
      {
        id: "f4-3.1-b01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kenal pasti prinsip asas reka bentuk interaktif yang DILANGGAR dalam setiap isu kebolehgunaan aplikasi di bawah.",
        buckets: [
          { id: "konsistensi", label: "Konsistensi" },
          { id: "pemerhatian", label: "Kebolehan Membuat Pemerhatian" },
          { id: "maklum-balas", label: "Maklum Balas" },
        ],
        cards: [
          {
            id: "c1",
            text: "Butang 'Hantar' berada di penjuru kanan bawah pada halaman pertama tetapi berpindah ke penjuru kiri atas pada halaman kedua",
            bucket: "konsistensi",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
          {
            id: "c2",
            text: "Penunjuk menu utama disembunyikan dengan warna pudar sehingga pengguna baharu gagal mengesannya",
            bucket: "pemerhatian",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
          {
            id: "c3",
            text: "Pengguna menekan butang 'Bayar Sekarang' tetapi skrin kaku tanpa sebarang mesej pemprosesan",
            bucket: "maklum-balas",
            misconception: "mc-f4-3-maklum-balas-tiada",
          },
          {
            id: "c4",
            text: "Penukaran tetapan bahasa kepada Bahasa Melayu hanya menukar separuh label menu manakala bakinya kekal Bahasa Inggeris",
            bucket: "konsistensi",
          },
          {
            id: "c5",
            text: "Ikon butang navigasi terlalu abstrak sehingga pengguna kali pertama ragu-ragu untuk menekannya",
            bucket: "pemerhatian",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
          {
            id: "c6",
            text: "Borang gagal dihantar kerana kata laluan pendek tetapi tiada pemberitahuan ralat dipaparkan",
            bucket: "maklum-balas",
            misconception: "mc-f4-3-maklum-balas-tiada",
          },
        ],
        explanation:
          "Kedudukan/bahasa tidak seragam melanggar konsistensi, butang/ikon sukar dikesan melanggar kebolehan membuat pemerhatian, manakala ketiadaan mesej status atau ralat melanggar prinsip maklum balas.",
      },
      {
        id: "f4-3.1-b02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri-ciri item soal selidik berikut kepada amalan yang patut diamalkan atau perkara yang perlu dielakkan oleh penilai produk interaktif.",
        buckets: [
          { id: "patut", label: "Ciri Soal Selidik yang Baik" },
          { id: "elak", label: "Perkara Perlu Dielakkan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menyediakan ruang pilihan jawapan yang jelas dan mudah ditandakan oleh responden",
            bucket: "patut",
          },
          {
            id: "c2",
            text: "Merangkumi pernyataan bernilai positif dan negatif bagi mendapatkan data penerimaan yang seimbang",
            bucket: "patut",
          },
          {
            id: "c3",
            text: "Menyatakan makluman soalan tamat dan ucapan terima kasih di penghujung borang",
            bucket: "patut",
          },
          {
            id: "c4",
            text: "Menulis ayat soalan yang berjela-jela dan panjang lebar sehingga mengelirukan responden",
            bucket: "elak",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
          {
            id: "c5",
            text: "Menggubal soalan berat sebelah yang sengaja menampakkan keburukan produk itu sendiri",
            bucket: "elak",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
          {
            id: "c6",
            text: "Menggunakan aras bahasa yang tidak sesuai dengan latar belakang responden sasaran",
            bucket: "elak",
            misconception: "mc-f4-3-soal-selidik-berat-sebelah",
          },
        ],
        explanation:
          "Penilai yang bijaksana memastikan item soal selidik ringkas, jelas, sesuai dengan responden, tidak berat sebelah, seimbang nilai positif-negatif serta diakhiri ucapan penghargaan.",
      },
      {
        id: "f4-3.1-b03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap sebab keperluan interaksi antara manusia dengan komputer dengan kesan langsungnya.",
        pairs: [
          {
            id: "p1",
            left: "Mendapat permintaan dalam pasaran",
            right: "Produk berkebolehgunaan tinggi, selamat dan menyeronokkan terus dibeli oleh pengguna",
          },
          {
            id: "p2",
            left: "Meningkatkan produktiviti",
            right: "Menghasilkan output berguna daripada input dengan lebih cepat secara optimum",
          },
          {
            id: "p3",
            left: "Mengurangkan kos selepas jualan",
            right: "Produk berfungsi sempurna tanpa perlu kerap dihantar oleh pembeli untuk dibaiki",
          },
          {
            id: "p4",
            left: "Mengembangkan aktiviti dan pengalaman manusia",
            right: "Infrastruktur teknologi baharu membuka peluang penerokaan aktiviti dalam kehidupan",
          },
        ],
        explanation:
          "Setiap keperluan HCI menyumbang secara langsung sama ada kepada daya saing pasaran, kecekapan kerja, penjimatan kos penyelenggaraan mahupun peluasan pengalaman hidup manusia.",
      },
      {
        id: "f4-3.1-b04",
        kind: "match",
        skill: "analyse",
        prompt:
          "Padankan senario permainan pendidikan prasekolah 'Mari Mengeja' dengan prinsip asas reka bentuk interaktif yang diaplikasikan.",
        pairs: [
          {
            id: "p1",
            left: "Butang 'Seterusnya' dan 'Ulang Suara' diletakkan pada lokasi yang sama bagi setiap huruf A hingga Z",
            right: "Konsistensi",
          },
          {
            id: "p2",
            left: "Ikon pembesar suara bersaiz besar dan berwarna terang mudah dikenal pasti oleh kanak-kanak",
            right: "Kebolehan membuat pemerhatian",
          },
          {
            id: "p3",
            left: "Murid prasekolah faham cara mengheret huruf ke dalam kotak selepas mencuba soalan pertama sahaja",
            right: "Boleh dipelajari",
          },
          {
            id: "p4",
            left: "Bunyi tepukan dan bintang emas terpapar serta-merta apabila ejaan murid betul",
            right: "Maklum balas",
          },
        ],
        explanation:
          "Bagi pengguna prasekolah, konsistensi letak butang, ikon jelas (pemerhatian), mekanik mudah diingati (boleh dipelajari) serta ganjaran bunyi/visual segera (maklum balas) amat kritikal.",
      },
      {
        id: "f4-3.1-b05",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih TIGA pernyataan yang menggambarkan matlamat kebolehgunaan (usability) apabila prinsip reka bentuk interaksi dipatuhi.",
        options: [
          { id: "a", text: "Pengguna berasa mudah untuk mempelajari cara menggunakan produk" },
          { id: "b", text: "Produk memberikan kesan yang baik dan efisien apabila digunakan" },
          { id: "c", text: "Pengguna memperoleh kepuasan dan pengalaman yang menyeronokkan" },
          {
            id: "d",
            text: "Pengguna wajib menghafal manual teknikal yang kompleks setiap kali membuka aplikasi",
          },
          {
            id: "e",
            text: "Kedudukan menu diubah secara rawak setiap hari supaya pengguna sentiasa meneka",
            misconception: "mc-f4-3-konsistensi-vs-pemerhatian",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Matlamat kebolehgunaan tercapai apabila pengguna mudah belajar menggunakan produk, mendapat kesan penggunaan yang baik dan berasa puas serta seronok.",
      },
      {
        id: "f4-3.1-b06",
        kind: "multi",
        skill: "recall",
        prompt:
          "Pilih EMPAT kaedah yang dinyatakan dalam buku teks untuk menilai sesuatu produk interaktif.",
        options: [
          { id: "a", text: "Soal selidik" },
          { id: "b", text: "Temu bual" },
          { id: "c", text: "Pemerhatian" },
          { id: "d", text: "Perbincangan ahli kumpulan dan refleksi" },
          { id: "e", text: "Pengkompilan kod sumber ke bahasa mesin" },
          { id: "f", text: "Penormalan pangkalan data ke bentuk 3NF" },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Pelbagai kaedah penilaian boleh digunakan untuk menilai produk interaktif seperti temu bual, pemerhatian, soal selidik, perbincangan ahli kumpulan dan refleksi.",
      },
      {
        id: "f4-3.1-b07",
        kind: "input",
        skill: "recall",
        prompt:
          "Apakah nama skala soal selidik yang diperkenalkan pada tahun 1944 untuk mendapatkan data yang jelas, tegas dan konsisten seperti pilihan 'Ya' atau 'Tidak'? (Tulis nama skala seperti 'Skala ...')",
        inputMode: "text",
        placeholder: "Contoh: Skala ...",
        accept: ["Skala Guttman", "Guttman", "Bentuk Skala Guttman"],
        traps: [
          { answer: "Skala Likert", misconception: "mc-f4-3-likert-vs-guttman" },
          { answer: "Likert", misconception: "mc-f4-3-likert-vs-guttman" },
          { answer: "Bentuk Skala Likert", misconception: "mc-f4-3-likert-vs-guttman" },
        ],
        explanation:
          "Bentuk Skala Guttman (1944) menggunakan jawapan dikotomi seperti Ya (✓) dan Tidak (✗) untuk mendapatkan data yang jelas, tegas dan konsisten.",
      },
      {
        id: "f4-3.1-b08",
        kind: "input",
        skill: "understand",
        prompt:
          "Pengguna dapat meneka perkara yang akan berlaku dalam aliran proses aplikasi terlebih dahulu sebelum menggunakannya secara praktikal. Nyatakan prinsip reka bentuk interaktif tersebut dalam Bahasa Melayu.",
        inputMode: "text",
        placeholder: "Tulis nama prinsip...",
        accept: [
          "Kebolehan untuk menjangka",
          "Kebolehan menjangka",
          "Predictability",
        ],
        traps: [
          { answer: "Boleh dipelajari", misconception: "mc-f4-3-dipelajari-vs-menjangka" },
          { answer: "Maklum balas", misconception: "mc-f4-3-maklum-balas-tiada" },
          { answer: "Konsistensi", misconception: "mc-f4-3-konsistensi-vs-pemerhatian" },
        ],
        explanation:
          "Kebolehan untuk menjangka (predictability) membolehkan pengguna membuat jangkaan terhadap perkara yang akan terpapar atau berlaku sebelum menekan sesuatu elemen antara muka.",
      },
      {
        id: "f4-3.1-b09",
        kind: "bug",
        skill: "debug",
        prompt:
          "Teliti draf borang soal selidik kebolehgunaan laman tempahan tiket penerbangan di bawah. Tekan SATU baris yang melanggar panduan pembinaan soal selidik yang baik.",
        lines: [
          "Tajuk Produk: Laman Tempahan Tiket Penerbangan",
          "Arahan: Tandakan (✓) pada Ya atau (✗) pada Tidak.",
          "1. Adakah butang carian penerbangan mudah dikenal pasti pada halaman utama?",
          "2. Adakah kedudukan menu navigasi kekal konsisten pada setiap halaman?",
          "3. Bukankah laman sesawang yang teruk, perlahan dan mengelirukan ini sangat membuang masa anda semua?",
          "4. Adakah mesej pengesahan dipaparkan sebaik sahaja pembayaran selesai?",
          "Soalan tamat. Sekian, terima kasih.",
        ],
        answer: 4,
        lineTraps: {
          "1": "mc-f4-3-likert-vs-guttman",
          "2": "mc-f4-3-konsistensi-vs-pemerhatian",
          "5": "mc-f4-3-maklum-balas-tiada",
        },
        explanation:
          "Baris ke-5 (soalan 3) bersifat berat sebelah, beremosi dan menampakkan keburukan produk secara langsung, sedangkan item soal selidik mestilah jelas dan tidak berat sebelah.",
      },
      {
        id: "f4-3.1-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah kegagalan menyediakan maklum balas pada butang pembayaran dalam aplikasi beli-belah atas talian boleh mendatangkan masalah serius kepada pengguna?",
        options: [
          {
            id: "a",
            text: "Pengguna mungkin menekan butang bayar berulang kali kerana menyangka arahan belum diterima sistem",
          },
          {
            id: "b",
            text: "Warna latar belakang aplikasi akan bertukar secara automatik kepada mod gelap",
          },
          {
            id: "c",
            text: "Tiada masalah kerana pengguna tetap tahu bayaran berjaya walaupun skrin tidak memaparkan sebarang mesej",
            misconception: "mc-f4-3-maklum-balas-tiada",
          },
          {
            id: "d",
            text: "Kos pembangunan perkakasan komputer peribadi pengguna akan meningkat serta-merta",
          },
        ],
        answer: "a",
        explanation:
          "Kegagalan memberikan maklum balas yang bermakna (seperti status 'Memproses bayaran...') menyebabkan berlakunya proses pengulangan tindakan atau ralat yang tidak sepatutnya.",
      },
      {
        id: "f4-3.1-b11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sebelum seorang pengguna menilai produk interaktif seperti Facebook menggunakan instrumen soal selidik, apakah perkara pertama yang perlu diketahui oleh penilai tersebut?",
        options: [
          {
            id: "a",
            text: "Tujuan dan keperluan penggunaan produk interaktif berkenaan",
          },
          {
            id: "b",
            text: "Kod sumber penuh bahasa pengaturcaraan di pelayan syarikat tersebut",
          },
          {
            id: "c",
            text: "Jumlah keuntungan tahunan pengasas aplikasi tersebut",
          },
          {
            id: "d",
            text: "Spesifikasi litar elektronik papan induk komputer pengguna",
          },
        ],
        answer: "a",
        explanation:
          "Sebelum menilai sebarang produk interaktif, penilai perlu memahami tujuan utama dan keperluan pengguna menggunakan produk tersebut supaya kriteria penilaian relevan.",
      },
    ],
  },

  // =========================================================================
  // 3.2.1 Mengaplikasi Proses Reka Bentuk Interaksi dalam Atur Cara yang Dibangunkan
  // =========================================================================
  {
    id: "f4-3.2.1",
    code: "3.2.1",
    title: "Mengaplikasi Proses Reka Bentuk Interaksi dalam Atur Cara yang Dibangunkan",
    titleMs: "Mengaplikasi Proses Reka Bentuk Interaksi dalam Atur Cara yang Dibangunkan",
    game: "rank-order",
    objective:
      "Menyusun dan mengaplikasikan empat aktiviti asas proses reka bentuk interaksi secara berlelaran dalam pembangunan atur cara.",
    draw: 8,
    items: [
      {
        id: "f4-3.2.1-q01",
        kind: "order",
        skill: "recall",
        prompt:
          "Susun empat aktiviti asas dalam proses reka bentuk interaksi mengikut urutan pelaksanaan yang betul.",
        steps: [
          { id: "s1", text: "Mengenal pasti keperluan interaksi" },
          { id: "s2", text: "Membangunkan reka bentuk alternatif" },
          { id: "s3", text: "Membina prototaip interaksi" },
          { id: "s4", text: "Membuat penilaian reka bentuk interaksi produk" },
        ],
        misconception: "mc-f4-3-urutan-proses-interaksi",
        explanation:
          "Proses reka bentuk interaksi bermula dengan mengenal pasti keperluan interaksi, diikuti membangunkan reka bentuk alternatif, membina prototaip interaksi, dan membuat penilaian terhadap reka bentuk produk.",
      },
      {
        id: "f4-3.2.1-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah pelaksanaan kajian kes 'Program Mengira Dua Nombor' mengikut urutan proses reka bentuk interaksi yang dijalankan dalam buku teks.",
        steps: [
          {
            id: "s1",
            text: "Analisis keperluan murid Darjah 3 serta senaraikan fungsi utama operasi matematik dan fungsi tambahan Reset/Keluar",
          },
          {
            id: "s2",
            text: "Sediakan sekurang-kurangnya dua lakaran papan cerita iaitu Reka Bentuk Alternatif 1 dan Reka Bentuk Alternatif 2",
          },
          {
            id: "s3",
            text: "Edarkan lakaran alternatif kepada 20 pengguna (guru dan murid) untuk memilih reka bentuk terbaik serta mengumpul komen",
          },
          {
            id: "s4",
            text: "Tambah baik Reka Bentuk Alternatif 2 berdasarkan komen pengguna untuk menghasilkan prototaip skrin sebenar",
          },
          {
            id: "s5",
            text: "Bina instrumen penilaian paparan skrin dan jalankan penilaian akhir bersama 5 orang guru serta 20 orang murid",
          },
        ],
        misconception: "mc-f4-3-urutan-proses-interaksi",
        explanation:
          "Pembangunan 'Program Mengira Dua Nombor' melalui analisis keperluan murid Darjah 3, penyediaan dua lakaran alternatif, pemilihan & komen 20 responden, penambahbaikan prototaip, dan penilaian akhir.",
      },
      {
        id: "f4-3.2.1-q03",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun langkah membina dan menggunakan instrumen penilaian paparan dan reka bentuk skrin pada fasa keempat proses reka bentuk interaksi.",
        steps: [
          {
            id: "s1",
            text: "Tentukan sasaran pengguna yang akan diberikan percubaan untuk menilai paparan skrin",
          },
          {
            id: "s2",
            text: "Bina soalan soal selidik yang berfokus dalam skop dan fungsi yang ada pada paparan skrin sahaja",
          },
          {
            id: "s3",
            text: "Tentukan jenis maklum balas yang boleh diberikan oleh pengguna seperti Ya/Tidak atau Skala Likert",
          },
          {
            id: "s4",
            text: "Edarkan borang soal selidik kepada sasaran pengguna selepas mereka mencuba paparan skrin, kemudian kumpulkan jawapan",
          },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f4-3-urutan-proses-interaksi",
        explanation:
          "Sasaran pengguna ditentukan dahulu kerana soalan dan skala bergantung pada siapa responden. Soalan (dalam skop fungsi skrin sahaja) dan jenis maklum balas boleh ditentukan dalam mana-mana urutan, kerana subtopik 3.1.2 juga memilih skala sebelum membina soalan. Borang hanya diedarkan selepas soalan dan skala siap.",
      },
      {
        id: "f4-3.2.1-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun urutan interaksi pengguna pada 'Program Mengira Dua Nombor' untuk menyelesaikan satu pengiraan dan mengosongkan semula medan input.",
        steps: [
          {
            id: "s1",
            text: "Masukkan nilai angka pertama ke dalam Kotak Teks 1 (Nombor 1) dan angka kedua ke dalam Kotak Teks 2 (Nombor 2)",
          },
          {
            id: "s2",
            text: "Klik salah satu butang kawalan operasi matematik yang diingini (+, –, × atau ÷)",
          },
          {
            id: "s3",
            text: "Lihat hasil pengiraan yang dipaparkan secara automatik pada Kotak Teks 3 (Jawapan)",
          },
          {
            id: "s4",
            text: "Klik butang fungsi tambahan 'Reset' untuk menetapkan semula nilai input sedia ada kepada null",
          },
        ],
        explanation:
          "Aliran kerja papan cerita memerlukan input dua nombor terlebih dahulu, diikuti klik operator untuk memaparkan jawapan serta-merta, dan klik Reset untuk mengosongkan semula medan.",
      },
      {
        id: "f4-3.2.1-q05",
        kind: "order",
        skill: "analyse",
        prompt:
          "Susun urutan aktiviti semasa mengenal pasti keperluan interaksi (fasa pertama) bagi sesebuah projek aplikasi baharu.",
        steps: [
          {
            id: "s1",
            text: "Kenal pasti kumpulan sasaran pengguna serta isu atau matlamat produk yang ingin dibina",
          },
          {
            id: "s2",
            text: "Kumpulkan maklum balas keperluan pengguna sasaran melalui borang tinjauan, soal selidik atau temu ramah",
          },
          {
            id: "s3",
            text: "Analisis dapatan tinjauan untuk mengenal pasti aktiviti yang paling diperlukan oleh pengguna",
          },
          {
            id: "s4",
            text: "Rekodkan fungsi utama dan fungsi tambahan produk dalam Jadual Analisis Keperluan",
          },
        ],
        misconception: "mc-f4-3-urutan-proses-interaksi",
        explanation:
          "Dalam fasa mengenal pasti keperluan interaksi, pereka menentukan sasaran dan matlamat dahulu supaya tahu siapa yang perlu ditinjau, kemudian mengumpul tinjauan, menganalisis dapatan, dan akhirnya merekodkan fungsi utama serta tambahan dalam Jadual Analisis Keperluan. Mengkaji produk sedia ada juga membantu dan boleh dibuat pada bila-bila masa dalam fasa ini.",
      },
      {
        id: "f4-3.2.1-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Fasa membangunkan reka bentuk alternatif dibahagikan kepada reka bentuk konsep dan reka bentuk fizikal. Apakah fokus utama bagi 'reka bentuk fizikal'?",
        options: [
          {
            id: "a",
            text: "Butir-butir terperinci antara muka seperti warna, audio, imej, jenis tulisan, reka bentuk menu dan ikon",
          },
          {
            id: "b",
            text: "Model konsep umum yang menerangkan tujuan abstrak produk tanpa menyentuh elemen visual skrin",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c",
            text: "Pengiraan peratusan akhir selepas produk siap diimplementasikan sepenuhnya kepada orang awam",
          },
          {
            id: "d",
            text: "Penentuan harga jualan dan strategi pemasaran perkakasan di kedai komputer",
          },
        ],
        answer: "a",
        explanation:
          "Reka bentuk konsep menerangkan model konsep dan apa yang boleh dilakukan oleh produk, manakala reka bentuk fizikal menitikberatkan butiran terperinci antara muka seperti warna, audio, imej, menu dan ikon.",
      },
      {
        id: "f4-3.2.1-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Salah satu daripada tiga kata kunci penting dalam reka bentuk interaksi menyatakan bahawa 'lelaran (iteration) tidak dapat dielakkan'. Mengapakah demikian?",
        options: [
          {
            id: "a",
            text: "Reka bentuk pertama jarang sempurna, jadi ia ditambah baik berulang kali mengikut maklum balas pengguna",
          },
          {
            id: "b",
            text: "Pereka bentuk wajib menukar kumpulan sasaran pengguna setiap kali ujian dijalankan supaya data sentiasa berbeza",
          },
          {
            id: "c",
            text: "Perisian komputer tidak membenarkan fail disimpan jika hanya satu versi reka bentuk dihasilkan",
            misconception: "mc-f4-3-prototaip-wajib-perisian",
          },
          {
            id: "d",
            text: "Supaya kos pembangunan dapat digandakan kepada tahap maksimum",
          },
        ],
        answer: "a",
        explanation:
          "Pereka bentuk jarang mendapat penyelesaian sempurna pada cubaan pertama; oleh itu proses reka bentuk diulang (lelaran) berdasarkan maklum balas penilaian pengguna.",
      },
      {
        id: "f4-3.2.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Jadual Analisis Keperluan 'Program Mengira Dua Nombor' (Jadual 3.3), manakah antara pasangan berikut merupakan 'aktiviti fungsi tambahan / khas' yang dimasukkan pada produk?",
        options: [
          {
            id: "a",
            text: "Butang Reset untuk mengosongkan input dan butang Keluar daripada sistem",
          },
          {
            id: "b",
            text: "Memasukkan input dua nombor, memilih operator dan memaparkan hasil operasi tambah",
          },
          {
            id: "c",
            text: "Menghubungkan program terus ke enjin carian Google.com",
          },
          {
            id: "d",
            text: "Mencetak sijil penghargaan murid Darjah 3 secara automatik",
          },
        ],
        answer: "a",
        explanation:
          "Fungsi utama ialah input dua nombor, pilih operator matematik dan papar jawapan; manakala fungsi tambahan/khas ialah butang Reset dan butang Keluar.",
      },
      {
        id: "f4-3.2.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pembangun sering melakarkan prototaip interaksi di atas kertas pada peringkat awal berbanding terus membangunkannya menggunakan perisian?",
        options: [
          {
            id: "a",
            text: "Lebih cepat serta dapat mengurangkan kos dan masa untuk mengenal pasti masalah awal",
          },
          {
            id: "b",
            text: "Kerana prototaip perisian tidak membenarkan sebarang penggunaan warna atau butang",
          },
          {
            id: "c",
            text: "Supaya pengguna sasaran tidak dapat memberikan sebarang komen terhadap reka bentuk",
          },
          {
            id: "d",
            text: "Kerana bahasa pengaturcaraan Java tidak menyokong pembinaan antara muka grafik",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
        ],
        answer: "a",
        explanation:
          "Prototaip tidak semestinya dibina menggunakan perisian; lakaran kertas lebih pantas serta menjimatkan kos dan masa bagi mengesan kelemahan reka bentuk di peringkat awal.",
      },
      {
        id: "f4-3.2.1-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah tiga masalah utama yang akan timbul sekiranya reka bentuk paparan skrin TIDAK diberikan perhatian semasa pembangunan sistem?",
        options: [
          {
            id: "a",
            text: "Produktiviti pengguna menurun, masa untuk mempelajari sistem bertambah dan kadar ralat meningkat",
          },
          {
            id: "b",
            text: "Meningkatkan kelajuan pemprosesan CPU, menjimatkan ruang storan dan menghapuskan ralat sintaks",
          },
          {
            id: "c",
            text: "Menjadikan navigasi terlalu mudah, mempercepat pembelajaran dan mengurangkan kesilapan input",
          },
          {
            id: "d",
            text: "Menghalang penggunaan Skala Likert, memadamkan pangkalan data dan memutuskan sambungan Internet",
          },
        ],
        answer: "a",
        explanation:
          "Apabila reka bentuk skrin diabaikan, produktiviti pengguna menurun, masa untuk mempelajari sistem bertambah panjang, dan kadar ralat semasa menggunakan sistem meningkat.",
      },
    ],
  },

  // =========================================================================
  // 3.2.2 Menghasilkan Prototaip Paparan dan Reka Bentuk Skrin
  // =========================================================================
  {
    id: "f4-3.2.2",
    code: "3.2.2",
    title: "Menghasilkan Prototaip Paparan dan Reka Bentuk Skrin",
    titleMs: "Menghasilkan Prototaip Paparan dan Reka Bentuk Skrin",
    game: "parsons",
    objective:
      "Menghasilkan prototaip paparan dan reka bentuk skrin menggunakan komponen Swing dalam Java NetBeans selaras dengan lakaran papan cerita serta komen pengguna.",
    draw: 8,
    items: [
      {
        id: "f4-3.2.2-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun lima langkah utama menghasilkan prototaip paparan 'Program Mengira Dua Nombor' menggunakan perisian Java NetBeans mengikut urutan buku teks.",
        steps: [
          {
            id: "s1",
            text: "Pilih jForm, lakarkan Swing Containers Panel, tetapkan Title 'Program Mengira Dua Nombor' di tengah dan warnakan latar belakang kelabu",
          },
          {
            id: "s2",
            text: "Tarik dan lepas komponen jLabel serta tukar teks kepada Nombor 1, Operasi, Nombor 2, Jawapan dan simbol '='",
          },
          {
            id: "s3",
            text: "Tarik dan lepas komponen jTextField, kosongkan teks asal dan nyahaktifkan sifat editable pada jTextField3 (kotak jawapan)",
          },
          {
            id: "s4",
            text: "Sesuaikan saiz kesemua medan teks seperti yang telah ditetapkan dalam lakaran papan cerita",
          },
          {
            id: "s5",
            text: "Tarik dan lepas komponen jButton, tukar label kepada simbol operasi serta Reset/Keluar dan warnakan latar butang biru",
          },
        ],
        misconception: "mc-f4-3-komponen-swing-salah",
        explanation:
          "Urutan pembinaan dalam NetBeans bermula daripada bekas jForm/jPanel, diikuti label statik (jLabel), medan teks (jTextField), pelarasan saiz medan, dan akhirnya butang kawalan (jButton).",
      },
      {
        id: "f4-3.2.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah konfigurasi komponen medan teks 'jTextField3' (kotak jawapan) pada tetingkap Properties dalam Java NetBeans.",
        steps: [
          {
            id: "s1",
            text: "Tarik dan lepas Swing Control 'jTextField' ketiga ke kedudukan kotak jawapan di atas jForm",
          },
          {
            id: "s2",
            text: "Buka tetingkap Properties bagi objek jTextField3 yang telah dipilih",
          },
          {
            id: "s3",
            text: "Padamkan nilai teks lalai 'jTextField3' pada ruangan sifat 'text' supaya kotak kelihatan kosong",
          },
          {
            id: "s4",
            text: "Nyahaktifkan tanda semak pada sifat 'editable' supaya pengguna tidak boleh mengubah nilai jawapan",
          },
        ],
        misconception: "mc-f4-3-komponen-swing-salah",
        explanation:
          "Bagi kotak output jawapan (jTextField3), teks asal dikosongkan dan sifat editable dinyahaktifkan agar pengguna tidak boleh menaip atau meminda keputusan pengiraan. Kedua-dua sifat itu berada dalam tetingkap Properties yang sama, jadi ia boleh ditetapkan dalam mana-mana urutan.",
        altOrders: [["s1", "s2", "s4", "s3"]],
      },
      {
        id: "f4-3.2.2-q03",
        kind: "order",
        skill: "trace",
        prompt:
          "Susun logik pengendali acara (event handler) apabila pengguna menekan butang tambah '+' (jButton1) pada prototaip 'Program Mengira Dua Nombor'.",
        steps: [
          {
            id: "s1",
            text: "Baca rentetan input daripada jTextField1 dan tukarkan kepada nilai nombor pertama",
          },
          {
            id: "s2",
            text: "Baca rentetan input daripada jTextField2 dan tukarkan kepada nilai nombor kedua",
          },
          {
            id: "s3",
            text: "Laksanakan operasi penambahan bagi kedua-dua nombor tersebut",
          },
          {
            id: "s4",
            text: "Paparkan nilai hasil tambah sebagai maklumat dinamik pada ruangan teks jTextField3",
          },
        ],
        explanation:
          "Apabila butang operasi diklik, program membaca kedua-dua nilai jTextField input, memproses hasil tambah, dan memaparkan output dinamik pada jTextField3. Nombor pertama dan kedua boleh dibaca dalam mana-mana urutan, asalkan kedua-duanya dibaca sebelum penambahan.",
        altOrders: [["s2", "s1", "s3", "s4"]],
      },
      {
        id: "f4-3.2.2-q04",
        kind: "order",
        skill: "trace",
        prompt:
          "Susun urutan tindakan yang berlaku apabila pengguna mengklik butang kawalan 'Reset' pada prototaip skrin.",
        steps: [
          {
            id: "s1",
            text: "Sistem mengesan klik pengguna pada komponen butang kawalan 'Reset'",
          },
          {
            id: "s2",
            text: "Tetapkan semula kandungan jTextField1 (Nombor 1) dan jTextField2 (Nombor 2) kepada kosong",
          },
          {
            id: "s3",
            text: "Kosongkan nilai jawapan terdahulu yang sedang terpapar pada jTextField3",
          },
          {
            id: "s4",
            text: "Sediakan semula antara muka dalam keadaan sedia untuk menerima pasangan nombor baharu",
          },
        ],
        explanation:
          "Fungsi butang Reset adalah mengosongkan semua nilai input dan output sedia ada supaya pengguna boleh memulakan pengiraan baharu dengan mudah. Kotak input dan kotak jawapan boleh dikosongkan dalam mana-mana urutan.",
        altOrders: [["s1", "s3", "s2", "s4"]],
      },
      {
        id: "f4-3.2.2-q05",
        kind: "order",
        skill: "analyse",
        prompt:
          "Susun langkah daripada pemilihan lakaran Reka Bentuk Alternatif 2 sehingga penilaian prototaip akhir 'Program Mengira Dua Nombor', berdasarkan komen responden terhadap lakaran papan cerita.",
        steps: [
          {
            id: "s1",
            text: "Pilih Reka Bentuk Alternatif 2 kerana memperoleh peratusan pilihan tertinggi iaitu 70%",
          },
          {
            id: "s2",
            text: "Ubah suai lakaran Alternatif 2 mengikut komen responden: latar kelabu gelap, tajuk di tengah, bingkai kotak teks berwarna ceria serta butang 'Reset' dan 'Keluar' diasingkan berwarna biru cair",
          },
          {
            id: "s3",
            text: "Bina prototaip skrin sebenar dalam Java NetBeans berdasarkan lakaran yang telah ditambah baik",
          },
          {
            id: "s4",
            text: "Jalankan penilaian akhir prototaip bersama guru dan murid menggunakan instrumen penilaian paparan skrin",
          },
        ],
        explanation:
          "Alternatif 2 dipilih kerana mendapat 70%, kemudian lakarannya diubah suai mengikut komen responden (latar kelabu gelap dan tajuk di tengah, bingkai kotak teks berwarna ceria, butang Reset/Keluar diasingkan berwarna biru cair). Barulah prototaip dibina dalam NetBeans dan dinilai bersama pengguna.",
      },
      {
        id: "f4-3.2.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kotak 'editable' bagi komponen jTextField3 pada tetingkap Properties perlu dinyahaktifkan semasa membina prototaip 'Program Mengira Dua Nombor'?",
        options: [
          {
            id: "a",
            text: "Supaya data jawapan di dalam kotak output tidak boleh diubah secara manual oleh pengguna",
          },
          {
            id: "b",
            text: "Supaya warna latar belakang borang jForm bertukar kepada kelabu secara automatik",
          },
          {
            id: "c",
            text: "Supaya komponen jTextField3 bertukar menjadi butang kawalan jButton",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          {
            id: "d",
            text: "Supaya pengguna boleh menaip kedua-dua nombor input serentak di dalam kotak jawapan",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
        ],
        answer: "a",
        explanation:
          "Menyahaktifkan sifat editable pada jTextField3 memastikan kotak jawapan hanya memaparkan hasil pengiraan sistem dan tidak boleh dipinda oleh pengguna.",
      },
      {
        id: "f4-3.2.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Terdapat dua jenis paparan maklumat iaitu maklumat statik dan maklumat dinamik. Manakah contoh pasangan yang betul pada skrin 'Program Mengira Dua Nombor'?",
        options: [
          {
            id: "a",
            text: "Maklumat statik: teks label 'Nombor 1'; Maklumat dinamik: nilai hasil kiraan dalam kotak 'Jawapan'",
          },
          {
            id: "b",
            text: "Maklumat statik: nilai hasil kiraan yang berubah-ubah; Maklumat dinamik: tajuk tetap program",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
          {
            id: "c",
            text: "Kedua-dua label tajuk dan nilai hasil kiraan ialah maklumat statik kerana berada pada skrin yang sama",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
          {
            id: "d",
            text: "Maklumat dinamik merujuk teks pada kertas soal selidik yang dicetak sebelum ujian bermula",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
        ],
        answer: "a",
        explanation:
          "Maklumat statik tidak berubah semasa sesi interaksi (seperti teks label 'Nombor 1'), manakala maklumat dinamik berubah mengikut interaksi pengguna dan perlu dipaparkan semula (seperti hasil jawapan).",
      },
      {
        id: "f4-3.2.2-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah responden mencadangkan supaya butang kawalan 'Reset' dan 'Keluar' diasingkan daripada butang kawalan operasi '+', '–', '×' dan '÷'?",
        options: [
          {
            id: "a",
            text: "Untuk mengelakkan butang Reset/Keluar tertekan secara tidak sengaja semasa memilih operator",
          },
          {
            id: "b",
            text: "Kerana perisian Java NetBeans menghalang enam komponen jButton disusun dalam satu baris",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          {
            id: "c",
            text: "Supaya butang 'Reset' dan 'Keluar' disembunyikan daripada murid Darjah 3 yang belum mahir menggunakannya",
          },
          {
            id: "d",
            text: "Untuk memaksa pengguna menutup program setiap kali selesai satu operasi tambah",
          },
        ],
        answer: "a",
        explanation:
          "Mengasingkan butang tindakan sistem (Reset/Keluar) daripada kumpulan butang operasi matematik meningkatkan kejelasan visual dan mengurangkan kesilapan pengguna.",
      },
      {
        id: "f4-3.2.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pereka bentuk skrin dinasihatkan supaya tidak menggunakan warna secara berlebihan dan tidak menghubungkan maksud penting dengan warna semata-mata (seperti merah bermaksud panas)?",
        options: [
          {
            id: "a",
            text: "Pengguna yang buta warna sukar memahami maksud yang hanya disampaikan melalui warna",
          },
          {
            id: "b",
            text: "Paparan berwarna akan menyebabkan kod Java gagal dikompilkan dalam NetBeans",
          },
          {
            id: "c",
            text: "Kerana warna selain hitam dan putih dilarang sama sekali dalam semua perisian pendidikan",
          },
          {
            id: "d",
            text: "Penggunaan warna akan menukarkan semua maklumat statik kepada maklumat dinamik",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
        ],
        answer: "a",
        explanation:
          "Bergantung pada warna semata-mata untuk menyampaikan maksud atau menggunakan warna secara berlebihan menjejaskan kebolehgunaan, khususnya bagi pengguna yang mempunyai masalah penglihatan.",
      },
      {
        id: "f4-3.2.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Komponen Swing Control manakah dalam Java NetBeans yang digunakan untuk menampilkan teks pendek atau ikon kecil bersama teks tanpa membenarkan input papan kekunci?",
        options: [
          { id: "a", text: "jLabel" },
          {
            id: "b",
            text: "jTextField",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          {
            id: "c",
            text: "jButton",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          { id: "d", text: "jScrollBar" },
        ],
        answer: "a",
        explanation:
          "Komponen JLabel digunakan khusus untuk menampilkan teks pendek, ikon gambar berukuran kecil, atau gabungan ikon bersama teks pada borang antara muka.",
      },
    ],
  },

  // =========================================================================
  // 3.2.3 Membincangkan Laporan Penilaian Kuantitatif terhadap Paparan dan Reka Bentuk Skrin
  // =========================================================================
  {
    id: "f4-3.2.3",
    code: "3.2.3",
    title: "Membincangkan Laporan Penilaian Kuantitatif terhadap Paparan dan Reka Bentuk Skrin",
    titleMs: "Membincangkan Laporan Penilaian Kuantitatif terhadap Paparan dan Reka Bentuk Skrin",
    game: "conversion-sprint",
    objective:
      "Mengira kekerapan, peratusan dan purata daripada data soal selidik serta membincangkan laporan penilaian kuantitatif dan cadangan penambahbaikan skrin.",
    draw: 10,
    items: [
      {
        id: "f4-3.2.3-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam pemilihan lakaran papan cerita (Jadual 3.4), seramai 3 orang guru dan 11 orang murid daripada keseluruhan 20 responden memilih Reka Bentuk Alternatif 2. Berapakah peratusan responden yang memilih Reka Bentuk Alternatif 2? (Tulis nombor sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 75",
        accept: ["70", "70%"],
        traps: [
          { answer: "14", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "30", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "55", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Jumlah memilih Alternatif 2 = 3 + 11 = 14 orang daripada 20 responden. Peratusan = (14 / 20) × 100% = 70%.",
      },
      {
        id: "f4-3.2.3-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam penilaian kuantitatif melibatkan 25 orang pengguna (Jadual 3.5), seramai 15 orang menandakan 'Ya' bagi item 'Pemilihan warna dan ikon adalah bersesuaian dan menarik', manakala selebihnya menandakan 'Tidak'. Berapakah peratusan pengguna yang menandakan 'Tidak'? (Tulis nombor sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 20",
        accept: ["40", "40%"],
        traps: [
          { answer: "60", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "10", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "15", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Bilangan menandakan 'Tidak' = 25 − 15 = 10 orang. Peratusan 'Tidak' = (10 / 25) × 100% = 40%.",
      },
      {
        id: "f4-3.2.3-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Daripada 25 orang responden yang menilai 'Program Mengira Dua Nombor', seramai 23 orang menandakan 'Ya' bagi item 'Reka bentuk skrin mudah dan ringkas'. Hitung peratusan 'Ya' bagi item tersebut. (Tulis nombor sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 88",
        accept: ["92", "92%"],
        traps: [
          { answer: "23", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "8", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "95.1", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Peratusan responden yang bersetuju ('Ya') = (23 / 25) × 100% = 92%.",
      },
      {
        id: "f4-3.2.3-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Sebuah prototaip aplikasi koperasi sekolah dinilai oleh 40 orang murid. Laporan penilaian kuantitatif menunjukkan 85% responden menandakan 'Ya' bahawa sistem navigasi mesra pengguna. Berapakah bilangan orang murid yang menandakan 'Ya'?",
        inputMode: "numeric",
        placeholder: "Contoh: 30",
        accept: ["34"],
        traps: [
          { answer: "6", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "85", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "15", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Bilangan responden yang menandakan 'Ya' = (85 / 100) × 40 = 34 orang murid.",
      },
      {
        id: "f4-3.2.3-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan carta pai laporan penilaian kuantitatif 'Program Mengira Dua Nombor' (Rajah 3.16), purata keseluruhan maklum balas positif ('Ya') ialah 95.1%. Berapakah purata peratusan bagi maklum balas 'Tidak'? (Tulis nombor perpuluhan sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 5.5",
        accept: ["4.9", "4.9%"],
        traps: [
          { answer: "5.9", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "4.1", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "5.1", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Jumlah keseluruhan peratusan ialah 100%. Maka peratusan 'Tidak' = 100% − 95.1% = 4.9%.",
      },
      {
        id: "f4-3.2.3-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Satu item soal selidik Skala Likert dinilai oleh 10 orang pengguna dengan taburan berikut: 5 orang memilih skor 5, 3 orang memilih skor 4, dan 2 orang memilih skor 3. Hitung skor min (purata) bagi item tersebut.",
        inputMode: "numeric",
        placeholder: "Contoh: 4.1",
        accept: ["4.3", "4.30"],
        traps: [
          { answer: "43", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "4", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "3.3", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Jumlah skor = (5 × 5) + (3 × 4) + (2 × 3) = 25 + 12 + 6 = 43. Skor min = 43 / 10 = 4.3.",
      },
      {
        id: "f4-3.2.3-q07",
        kind: "input",
        skill: "recall",
        prompt:
          "Selain penilaian kuantitatif, buku teks menyatakan satu lagi jenis penilaian antara muka bergrafik berdasarkan peraturan hasil 'trial and error' seperti sepuluh peraturan Jakob Nielsen, iaitu penilaian ________.",
        inputMode: "text",
        placeholder: "Tulis satu perkataan...",
        accept: ["heuristik", "penilaian heuristik", "heuristic"],
        traps: [
          { answer: "kuantitatif", misconception: "mc-f4-3-kuantitatif-vs-heuristik" },
          { answer: "statistik", misconception: "mc-f4-3-kuantitatif-vs-heuristik" },
        ],
        explanation:
          "Penilaian heuristik menilai antara muka bergrafik berdasarkan peraturan kebolehgunaan yang dibangunkan melalui pengalaman dan 'trial and error', seperti 'Jacob Nielsen's Ten Heuristics'.",
      },
      {
        id: "f4-3.2.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah takrif yang paling tepat bagi penilaian kuantitatif terhadap paparan dan reka bentuk skrin?",
        options: [
          {
            id: "a",
            text: "Penilaian untuk mengukur keberkesanan sesuatu produk secara statistik yang dinyatakan dalam bentuk nombor atau peratusan",
          },
          {
            id: "b",
            text: "Penilaian tidak berstruktur oleh seorang pakar menggunakan senarai sepuluh heuristik tanpa sebarang data angka",
            misconception: "mc-f4-3-kuantitatif-vs-heuristik",
          },
          {
            id: "c",
            text: "Proses menyemak ralat sintaks pada baris kod sumber Java sebelum fail dikompilkan",
          },
          {
            id: "d",
            text: "Lakaran awal papan cerita di atas kertas sebelum bertemu dengan kumpulan sasaran",
          },
        ],
        answer: "a",
        explanation:
          "Penilaian kuantitatif mengukur keberkesanan sesuatu produk secara statistik dan dipersembahkan dalam bentuk kekerapan nombor, purata atau peratusan.",
      },
      {
        id: "f4-3.2.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Jadual 3.5 buku teks, kriteria 'Pemilihan warna dan ikon adalah bersesuaian dan menarik' memperoleh peratus 'Ya' paling rendah iaitu 60% (40% 'Tidak'). Cadangan penambahbaikan manakah yang paling bertepatan dengan dapatan ini?",
        options: [
          {
            id: "a",
            text: "Menggunakan kombinasi warna yang lebih harmoni seperti warna pastel pada paparan skrin",
          },
          {
            id: "b",
            text: "Membuang kesemua butang kawalan operasi matematik kerana gagal berfungsi",
          },
          {
            id: "c",
            text: "Membetulkan ejaan pada semua label kerana terdapat banyak kesalahan bahasa",
          },
          {
            id: "d",
            text: "Menukar kumpulan sasaran daripada murid Darjah 3 kepada pelajar universiti yang lebih memahami warna",
          },
        ],
        answer: "a",
        explanation:
          "Memandangkan kesemua item ejaan dan fungsi butang mencapai 100% manakala kesesuaian warna hanya 60%, penambahbaikan yang tepat ialah menerapkan kombinasi warna harmoni seperti warna pastel.",
      },
      {
        id: "f4-3.2.3-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Walaupun purata maklum balas positif ('Ya') bagi 'Program Mengira Dua Nombor' mencapai 95.1%, mengapakah pereka bentuk masih menyenaraikan cadangan penambahbaikan dalam laporan penilaian?",
        options: [
          {
            id: "a",
            text: "Supaya program terus dikemas kini mengikut peredaran masa dan keperluan pengguna",
          },
          {
            id: "b",
            text: "Kerana produk hanya dianggap lulus penilaian jika mencapai tepat 100% pada semua item",
          },
          {
            id: "c",
            text: "Kerana data penilaian kuantitatif tidak sah selagi carta pai belum dilukis dengan tangan",
          },
          {
            id: "d",
            text: "Untuk menggantikan antara muka grafik dengan baris perintah teks",
          },
        ],
        answer: "a",
        explanation:
          "Walaupun peratus penerimaan positif tinggi, cadangan penambahbaikan seperti menambah operasi kuasa dua/punca kuasa dua atau pilihan drop-down menu memastikan perisian kekal relevan mengikut peredaran masa.",
      },
      {
        id: "f4-3.2.3-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara komponen berikut, kumpulan elemen manakah yang dicadangkan dalam buku teks sebagai alternatif untuk membina pilihan operasi matematik selain butang biasa?",
        options: [
          {
            id: "a",
            text: "Drop-down menu, radio button dan check box",
          },
          {
            id: "b",
            text: "JLabel statik, bingkai jPanel dan tetingkap Output konsol",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          {
            id: "c",
            text: "Jadual pangkalan data, kunci primer dan kunci asing",
          },
          {
            id: "d",
            text: "Pengkompil Java, pemboleh ubah sejagat dan ralat masa larian",
          },
        ],
        answer: "a",
        explanation:
          "Buku teks mencadangkan butang operasi juga boleh dibina menggunakan komponen pilihan seperti 'drop down menu', 'radio button' dan 'check box'.",
      },
      {
        id: "f4-3.2.3-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah fungsi utama memaparkan carta pai dalam laporan penilaian kuantitatif paparan dan reka bentuk skrin?",
        options: [
          {
            id: "a",
            text: "Membandingkan peratusan keseluruhan 'Ya' dengan 'Tidak' secara bergrafik yang jelas",
          },
          {
            id: "b",
            text: "Menggantikan keperluan mengedarkan borang soal selidik kepada responden sasaran",
          },
          {
            id: "c",
            text: "Menyenaraikan komen bertulis setiap responden secara terperinci mengikut susunan nama",
          },
          {
            id: "d",
            text: "Menentukan susunan baris kod pengaturcaraan di dalam fail Java NetBeans",
          },
        ],
        answer: "a",
        explanation:
          "Carta pai memudahkan pembaca laporan melihat perbandingan visual secara pantas antara purata peratusan maklum balas positif ('Ya', 95.1%) dengan negatif ('Tidak', 4.9%).",
      },
    ],
  },

  // =========================================================================
  // 3.2 Boss: Cabaran Penguasaan 3.2: Paparan dan Reka Bentuk Skrin
  // =========================================================================
  {
    id: "f4-3.2",
    code: "3.2",
    boss: true,
    title: "Cabaran Penguasaan 3.2: Paparan dan Reka Bentuk Skrin",
    titleMs: "Cabaran Penguasaan 3.2: Paparan dan Reka Bentuk Skrin",
    game: "escape-room",
    objective:
      "Menguasai keseluruhan proses reka bentuk interaksi, penghasilan prototaip skrin Java NetBeans serta analisis laporan penilaian kuantitatif.",
    draw: 9,
    items: [
      {
        id: "f4-3.2-b01",
        kind: "order",
        skill: "apply",
        prompt:
          "Syarikat Y ingin membangunkan antara muka grafik bagi mesin jual air automatik yang memaparkan wang dimasukkan, harga air dan baki wang. Susun langkah pembangunannya mengikut proses reka bentuk interaksi.",
        steps: [
          {
            id: "s1",
            text: "Tetapkan objektif sistem dan kenal pasti keperluan pengguna sasaran bagi input wang, pilihan air serta paparan resit baki",
          },
          {
            id: "s2",
            text: "Lukis carta alir serta hasilkan sekurang-kurangnya dua lakaran papan cerita reka bentuk alternatif",
          },
          {
            id: "s3",
            text: "Bangunkan prototaip paparan antara muka bergrafik yang mesra pengguna dalam persekitaran Java",
          },
          {
            id: "s4",
            text: "Uji prototaip bersama pengguna sasaran menggunakan instrumen penilaian, analisis peratusan dan cadangkan penambahbaikan",
          },
        ],
        misconception: "mc-f4-3-urutan-proses-interaksi",
        explanation:
          "Mengikut proses reka bentuk interaksi, pembangunan bermula dengan penetapan objektif/keperluan, diikuti reka bentuk alternatif (carta alir & papan cerita), pembinaan prototaip Java, dan ujian penilaian bersama pengguna.",
      },
      {
        id: "f4-3.2-b02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menghasilkan prototaip paparan bagi 'Program Mengira Isi Padu Silinder' menggunakan Java NetBeans.",
        steps: [
          {
            id: "s1",
            text: "Bina jForm baharu dan masukkan Swing Containers Panel bertajuk 'Program Mengira Isi Padu Silinder' di bahagian tengah",
          },
          {
            id: "s2",
            text: "Tarik dan lepas komponen jLabel, jTextField dan jButton bagi Jejari, Tinggi, Isi Padu serta butang 'Kira', 'Reset' dan 'Keluar' ke atas panel",
          },
          {
            id: "s3",
            text: "Pilih jTextField Isi Padu dan nyahaktifkan sifat editable dalam tetingkap Properties",
          },
          {
            id: "s4",
            text: "Jalankan (Run) jForm dan uji bahawa medan output Isi Padu tidak boleh ditaip oleh pengguna",
          },
        ],
        misconception: "mc-f4-3-komponen-swing-salah",
        explanation:
          "Komponen hanya boleh diletakkan selepas bekas jForm/jPanel wujud, sifat editable hanya boleh dinyahaktifkan selepas jTextField Isi Padu diletakkan, dan pengujian dibuat selepas semua tetapan siap. Susunan jLabel, jTextField dan jButton sesama sendiri adalah bebas, sebab itu ketiga-tiganya digabungkan dalam satu langkah.",
      },
      {
        id: "f4-3.2-b03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap komponen Java Swing NetBeans dengan peranan tepatnya pada prototaip 'Program Mengira Dua Nombor'.",
        pairs: [
          {
            id: "p1",
            left: "Swing Containers Panel (jPanel)",
            right: "Bekas bingkai utama yang menempatkan tajuk program di tengah serta latar belakang skrin",
          },
          {
            id: "p2",
            left: "jLabel",
            right: "Memaparkan teks statik seperti 'Nombor 1', 'Operasi', 'Nombor 2', 'Jawapan' dan '='",
          },
          {
            id: "p3",
            left: "jTextField (editable diaktifkan)",
            right: "Ruangan medan teks untuk pengguna menaip masuk data nombor pertama dan nombor kedua",
          },
          {
            id: "p4",
            left: "jTextField (editable dinyahaktifkan)",
            right: "Ruangan output yang memaparkan jawapan dinamik tanpa boleh diubah oleh pengguna",
          },
          {
            id: "p5",
            left: "jButton",
            right: "Butang kawalan interaktif untuk memilih operasi matematik, Reset atau Keluar",
          },
        ],
        explanation:
          "Setiap komponen Swing mempunyai peranan khusus bagi memisahkan bekas susun atur, teks statik, medan input, medan output terlindung dan butang tindakan.",
      },
      {
        id: "f4-3.2-b04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Semasa membangunkan reka bentuk alternatif, asingkan perkara berikut kepada subkomponen 'Reka Bentuk Konsep' atau 'Reka Bentuk Fizikal'.",
        buckets: [
          { id: "konsep", label: "Reka Bentuk Konsep" },
          { id: "fizikal", label: "Reka Bentuk Fizikal" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menghasilkan model konsep yang menerangkan apa yang boleh dilakukan oleh produk",
            bucket: "konsep",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c2",
            text: "Menentukan gambaran keseluruhan ciri dan aliran perkhidmatan utama produk",
            bucket: "konsep",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c3",
            text: "Menetapkan tulisan tajuk menggunakan fon Calibri 16pt tebal berwarna biru",
            bucket: "fizikal",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c4",
            text: "Memilih warna latar belakang kelabu gelap dan butang kawalan berwarna biru cair",
            bucket: "fizikal",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c5",
            text: "Menentukan reka bentuk ikon, kesan audio, imej dan susun atur menu pada antara muka",
            bucket: "fizikal",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
          {
            id: "c6",
            text: "Merangka idea peranan aplikasi sebagai alat bantu kiraan asas untuk murid sekolah rendah",
            bucket: "konsep",
            misconception: "mc-f4-3-konsep-vs-fizikal",
          },
        ],
        explanation:
          "Reka bentuk konsep menumpukan model fungsi, ciri dan gambaran apa yang produk lakukan, manakala reka bentuk fizikal memperincikan warna, fon, audio, imej, menu serta ikon pada antara muka.",
      },
      {
        id: "f4-3.2-b05",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih TIGA tujuan penghasilan prototaip paparan dan reka bentuk skrin seperti yang dinyatakan dalam buku teks.",
        options: [
          {
            id: "a",
            text: "Sebagai satu permulaan untuk membina sesuatu paparan dan reka bentuk skrin yang sebenar",
          },
          {
            id: "b",
            text: "Sebagai artifak yang dianalisis untuk membolehkan pereka bentuk mengkaji dan menyelesaikan masalah",
          },
          {
            id: "c",
            text: "Sebagai contoh yang membolehkan pereka bentuk menghasilkan paparan yang lebih baik",
          },
          {
            id: "d",
            text: "Sebagai pengganti mutlak supaya pengguna sasaran tidak perlu dilibatkan langsung dalam penilaian",
          },
          {
            id: "e",
            text: "Untuk memastikan proses lelaran dihapuskan sepenuhnya sejak lakaran pertama",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Prototaip berfungsi sebagai permulaan membina skrin sebenar, artifak untuk mengkaji serta menyelesaikan masalah pada prototaip, dan contoh rujukan ke arah paparan yang lebih baik.",
      },
      {
        id: "f4-3.2-b06",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih TIGA cadangan penambahbaikan yang dikemukakan hasil daripada analisis penilaian kuantitatif 'Program Mengira Dua Nombor'.",
        options: [
          {
            id: "a",
            text: "Menambah butang operasi matematik lain seperti kuasa dua dan punca kuasa dua mengikut tahap pengguna",
          },
          {
            id: "b",
            text: "Menggunakan warna yang lebih harmoni iaitu kombinasi warna pastel dalam paparan skrin",
          },
          {
            id: "c",
            text: "Membina pilihan operasi menggunakan komponen seperti drop-down menu, radio button atau check box",
          },
          {
            id: "d",
            text: "Mengaktifkan semula sifat editable pada kotak jawapan supaya murid boleh menaip jawapan sendiri",
            misconception: "mc-f4-3-komponen-swing-salah",
          },
          {
            id: "e",
            text: "Menggabungkan semula butang Keluar di celah-celah butang tambah dan tolak tanpa label",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Tiga cadangan penambahbaikan buku teks ialah menambah operasi (kuasa dua/punca kuasa dua), menggunakan kombinasi warna pastel yang harmoni, dan menggunakan pilihan drop-down menu, radio button atau check box.",
      },
      {
        id: "f4-3.2-b07",
        kind: "input",
        skill: "apply",
        prompt:
          "Penilaian akhir prototaip dijalankan ke atas 5 orang guru dan 20 orang murid. Jika 24 orang responden menandakan 'Ya' bagi item 'Tiada gangguan teknikal semasa menggunakan program ini', berapakah peratusan 'Ya' bagi item tersebut? (Tulis nombor sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 90",
        accept: ["96", "96%"],
        traps: [
          { answer: "24", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "4", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "80", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Jumlah keseluruhan responden = 5 + 20 = 25 orang. Peratusan 'Ya' = (24 / 25) × 100% = 96%.",
      },
      {
        id: "f4-3.2-b08",
        kind: "input",
        skill: "apply",
        prompt:
          "Satu laporan penilaian kuantitatif merangkumi 4 kriteria reka bentuk skrin dengan peratusan 'Ya' masing-masing ialah 80%, 90%, 95% dan 95%. Hitung purata keseluruhan peratusan 'Ya' bagi keempat-empat kriteria tersebut. (Tulis nombor sahaja tanpa simbol %)",
        inputMode: "numeric",
        placeholder: "Contoh: 85",
        accept: ["90", "90%"],
        traps: [
          { answer: "360", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "10", misconception: "mc-f4-3-kira-peratus-responden" },
          { answer: "92.5", misconception: "mc-f4-3-kira-peratus-responden" },
        ],
        explanation:
          "Purata peratusan 'Ya' = (80 + 90 + 95 + 95) / 4 = 360 / 4 = 90%.",
      },
      {
        id: "f4-3.2-b09",
        kind: "bug",
        skill: "debug",
        prompt:
          "Seorang murid menyediakan senarai tetapan Properties komponen Java NetBeans bagi prototaip 'Program Mengira Dua Nombor'. Tekan SATU baris yang mengandungi kesilapan tetapan antara muka.",
        lines: [
          "jPanel1: border.title = \"Program Mengira Dua Nombor\", justification = Center",
          "jLabel1: text = \"Nombor 1\"",
          "jTextField1 (Input 1): text = \"\", editable = true",
          "jTextField2 (Input 2): text = \"\", editable = true",
          "jTextField3 (Jawapan): text = \"\", editable = true",
          "jButton5: text = \"Reset\", background = Biru Cair",
        ],
        answer: 4,
        lineTraps: {
          "0": "mc-f4-3-komponen-swing-salah",
          "1": "mc-f4-3-statik-vs-dinamik",
          "2": "mc-f4-3-komponen-swing-salah",
        },
        explanation:
          "Pada baris ke-5, sifat editable bagi jTextField3 (kotak Jawapan) sepatutnya ditetapkan kepada false (dinyahaktifkan) supaya nilai jawapan tidak boleh diubah oleh pengguna.",
      },
      {
        id: "f4-3.2-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa membina instrumen penilaian paparan skrin untuk 'Program Mengira Isi Padu Silinder', seorang murid memasukkan soalan tentang jenama pencetak kegemaran responden di rumah. Langkah pembinaan instrumen manakah yang telah dilanggar?",
        options: [
          {
            id: "a",
            text: "Setiap soalan mesti berfokus pada skop dan fungsi yang ada pada paparan skrin",
          },
          {
            id: "b",
            text: "Instrumen penilaian dilarang menggunakan pilihan jawapan Ya dan Tidak",
            misconception: "mc-f4-3-likert-vs-guttman",
          },
          {
            id: "c",
            text: "Profil pengguna seperti umur dan jantina tidak dibenarkan sama sekali dalam borang",
          },
          {
            id: "d",
            text: "Sasaran pengguna hanya boleh terdiri daripada seorang responden sahaja",
          },
        ],
        answer: "a",
        explanation:
          "Langkah kedua membina instrumen penilaian menetapkan bahawa setiap soalan yang dibina mestilah memfokuskan perkara di dalam skop dan fungsi yang terdapat pada paparan skrin sahaja.",
      },
      {
        id: "f4-3.2-b11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pada paparan skrin sebuah mesin pengeluaran wang automatik (ATM), elemen manakah yang merupakan contoh 'maklumat dinamik'?",
        options: [
          {
            id: "a",
            text: "Jumlah baki akaun semasa yang dikemas kini dan dipaparkan selepas wang dikeluarkan",
          },
          {
            id: "b",
            text: "Logo rasmi bank yang tertera tetap di penjuru atas skrin sepanjang masa",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
          {
            id: "c",
            text: "Pelekat nombor talian bantuan kecemasan pada badan mesin ATM",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
          {
            id: "d",
            text: "Tajuk label tetap 'Sila Pilih Bahasa' pada skrin alu-aluan",
            misconception: "mc-f4-3-statik-vs-dinamik",
          },
        ],
        answer: "a",
        explanation:
          "Baki akaun semasa berubah semasa sesi interaksi mengikut transaksi pengguna dan perubahan tersebut perlu dipaparkan semula kepada pengguna, menjadikannya maklumat dinamik.",
      },
    ],
  },
];

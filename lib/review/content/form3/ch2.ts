import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f3-21-perkhidmatan":
    "Mengelirukan empat kepentingan perkhidmatan keselamatan data kriptografi iaitu Kerahsiaan, Pengesahan, Integriti dan Tiada Sangkalan.",
  "mc-f3-21-proses-kunci":
    "Terbalik antara proses penyulitan (teks biasa → teks sifer) dengan nyahsulit (teks sifer → teks biasa), atau keliru antara sifer kunci simetri dengan sifer kunci tidak simetri.",
  "mc-f3-21-reverse":
    "Mengelirukan tiga jenis Reverse cipher (songsangan abjad A–Z, songsangan perkataan demi perkataan, dan songsangan seluruh mesej) atau menyangka Reverse cipher memerlukan kunci.",
  "mc-f3-21-substitution":
    "Tersilap arah anjakan jadual Caesar Cipher mengikut buku teks KSSM (baris teks sifer dianjak K tempat ke kanan) atau keliru titik simbol pada grid Pigpen Cipher.",
  "mc-f3-21-transposition":
    "Tersalah menomborkan urutan abjad kata kunci atau arah pengisian/pembacaan jadual dalam Columnar Transposition serta corak zig-zag Rail Fence Cipher.",
  "mc-f3-21-pemilihan":
    "Memilih kaedah sifer tanpa kunci (seperti Reverse cipher) untuk maklumat sulit berkerahsiaan tinggi atau gagal membandingkan kekuatan dan kelemahan kaedah sifer.",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 2.1.1 — Kriptografi dalam Pengkomputeran
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.1",
    code: "2.1.1",
    title: "Kriptografi dalam Pengkomputeran",
    titleMs: "Kriptografi dalam Pengkomputeran",
    game: "match-up",
    objective:
      "Menerangkan maksud asal usul kriptografi serta empat kepentingan perkhidmatan keselamatan data dalam pengkomputeran.",
    draw: 8,
    items: [
      {
        id: "f3-2.1.1-q01",
        kind: "match",
        skill: "understand",
        prompt:
          "Merujuk Rajah 2.1 buku teks, padankan empat kepentingan perkhidmatan keselamatan data kriptografi dengan penerangannya.",
        pairs: [
          {
            id: "p1",
            left: "Kerahsiaan (Confidentiality)",
            right: "Melindungi kesulitan maklumat supaya tidak diketahui oleh pihak lain selain penerima yang sah",
          },
          {
            id: "p2",
            left: "Pengesahan (Authentication)",
            right: "Mengenal pasti identiti pihak penghantar dan penerima yang terlibat dalam suatu komunikasi",
          },
          {
            id: "p3",
            left: "Integriti (Integrity)",
            right: "Mengenal pasti dan mengelakkan sebarang pengubahan data oleh pihak ketiga",
          },
          {
            id: "p4",
            left: "Tiada sangkalan (Non-repudiation)",
            right: "Membuktikan penghantar dan penerima tidak boleh menafikan penghantaran atau penerimaan maklumat",
          },
        ],
        explanation:
          "Empat perkhidmatan keselamatan kriptografi ialah Kerahsiaan, Pengesahan, Integriti dan Tiada sangkalan.",
      },
      {
        id: "f3-2.1.1-q02",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan istilah dan contoh sejarah kriptografi (halaman 30 & 34 buku teks) dengan huraiannya.",
        pairs: [
          {
            id: "p1",
            left: "Kriptos (bahasa Yunani)",
            right: "Bermaksud sembunyi",
          },
          {
            id: "p2",
            left: "Graphein (bahasa Yunani)",
            right: "Bermaksud untuk tulis",
          },
          {
            id: "p3",
            left: "Tulisan Hieroglif",
            right: "Contoh kriptografi awal golongan elit Tamadun Mesir Purba",
          },
          {
            id: "p4",
            left: "Mesin Enigma",
            right: "Mesin sifer kompleks yang digunakan semasa Perang Dunia Kedua",
          },
        ],
        explanation:
          "Kriptografi berasal daripada perkataan Yunani 'kriptos' (sembunyi) dan 'graphein' (untuk tulis).",
      },
      {
        id: "f3-2.1.1-q03",
        kind: "match",
        skill: "analyse",
        prompt:
          "Padankan setiap situasi perbankan dalam talian berikut dengan perkhidmatan keselamatan kriptografi yang berkaitan.",
        pairs: [
          {
            id: "p1",
            left: " Pengguna log masuk menggunakan nama pengguna dan kata laluan yang sah".trim(),
            right: "Pengesahan (Authentication)",
          },
          {
            id: "p2",
            left: "Jumlah pemindahan RM500 tidak boleh ditukar menjadi RM5,000 oleh penceroboh",
            right: "Integriti (Integrity)",
          },
          {
            id: "p3",
            left: "Butiran baki akaun tidak dapat dibaca oleh pengintip rangkaian Wi-Fi",
            right: "Kerahsiaan (Confidentiality)",
          },
          {
            id: "p4",
            left: "Rekod digital membuktikan pelanggan benar-benar telah meluluskan transaksi",
            right: "Tiada sangkalan (Non-repudiation)",
          },
        ],
        explanation:
          "Perbankan Internet menggabungkan keempat-empat perkhidmatan keselamatan kriptografi bagi melindungi pengguna dan transaksi.",
      },
      {
        id: "f3-2.1.1-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan ancaman keselamatan komunikasi digital berikut dengan kesan perlindungannya melalui kriptografi.",
        pairs: [
          {
            id: "p1",
            left: "Mesej e-mel dipintas ketika dihantar melalui Internet",
            right: "Dilindungi oleh Kerahsiaan supaya kandungan tidak difahami penceroboh",
          },
          {
            id: "p2",
            left: "Penyamaran identiti sebagai pentadbir sistem",
            right: "Dikesan melalui Pengesahan pengguna yang sah",
          },
          {
            id: "p3",
            left: "Nombor akaun penerima diubah suai secara senyap di pertengahan jalan",
            right: "Dikesan melalui semakan Integriti data",
          },
        ],
        explanation:
          "Kriptografi bukan sekadar penyulitan malah melindungi pengesahan identiti dan keutuhan kandungan data.",
      },
      {
        id: "f3-2.1.1-q05",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan kaedah komunikasi bersejarah berikut dengan peranan kriptografinya.",
        pairs: [
          {
            id: "p1",
            left: "Sifer Julius Caesar (100 SM)",
            right: "Menghantar pesanan tentera menggunakan anjakan huruf Roman",
          },
          {
            id: "p2",
            left: "Kod Morse melalui telegraf",
            right: "Mewakili huruf dengan isyarat titik dan sengkang semasa peperangan",
          },
          {
            id: "p3",
            left: "Kriptografi moden dalam talian",
            right: "Melindungi data digital di laman sesawang, e-mel dan media sosial",
          },
        ],
        explanation:
          "Kriptografi berkembang daripada sifer abjad klasik dan telegraf kepada algoritma keselamatan data digital moden.",
      },
      {
        id: "f3-2.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Perkataan **kriptografi** berasal daripada gabungan dua perkataan bahasa Yunani iaitu *kriptos* dan *graphein* yang bermaksud:",
        options: [
          { id: "a", text: "Sembunyi dan untuk tulis" },
          { id: "b", text: "Kira dan untuk susun", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Kunci dan untuk membuka", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Pantas dan untuk dihantar", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "'Kriptos' bermaksud sembunyi manakala 'graphein' bermaksud untuk tulis — kajian tentang teknik kerahsiaan komunikasi data.",
      },
      {
        id: "f3-2.1.1-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah kriptografi semakin diperlukan pada zaman ini?",
        options: [
          { id: "a", text: "Data yang disulitkan menggunakan ruang storan yang lebih kecil", misconception: "mc-f3-21-perkhidmatan" },
          { id: "b", text: "Komputer hanya boleh memproses data yang telah disulitkan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Data yang disulitkan sampai lebih cepat kepada penerima", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Data sulit disimpan dan dihantar melalui Internet, jadi ia boleh dicuri" },
        ],
        answer: "d",
        explanation: "Kriptografi melindungi maklumat sulit daripada dibaca oleh pihak yang tidak berhak. Tujuannya ialah keselamatan, bukan untuk mengecilkan fail atau mempercepat penghantaran.",
      },
      {
        id: "f3-2.1.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Perkhidmatan keselamatan kriptografi manakah yang memastikan data transaksi **tidak diubah atau ditokok tambah** oleh pihak ketiga semasa penghantaran?",
        options: [
          { id: "a", text: "Integriti (Integrity)" },
          { id: "b", text: "Kerahsiaan (Confidentiality)", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Tiada sangkalan (Non-repudiation)", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Leraian (Decomposition)", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Integriti mengenal pasti dan menghalang sebarang pengubahan tidak sah ke atas kandungan data.",
      },
      {
        id: "f3-2.1.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah peranan perkhidmatan **Tiada sangkalan (Non-repudiation)** dalam komunikasi data?",
        options: [
          { id: "a", text: "Penghantar dan penerima tidak boleh menafikan mesej itu" },
          { id: "b", text: "Mengesahkan identiti pengguna sebelum log masuk ke sistem", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Memastikan mesej tidak diubah semasa dihantar", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Memastikan hanya penerima sah dapat membaca mesej", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Tiada sangkalan memberikan bukti sahih supaya penghantar mahupun penerima tidak boleh menafikan bahawa mereka telah menghantar atau menerima maklumat itu. Mengesahkan identiti ialah pengesahan, memastikan mesej tidak diubah ialah integriti, dan memastikan hanya penerima sah membaca mesej ialah kerahsiaan.",
      },
      {
        id: "f3-2.1.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pernyataan manakah yang BETUL menurut nota fakta halaman 30 buku teks?",
        options: [
          { id: "a", text: "Kriptografi merangkumi lebih daripada penyulitan sahaja" },
          { id: "b", text: "Kriptografi hanyalah proses memadamkan fail lama sahaja", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Kriptografi hanya wujud selepas penciptaan telefon pintar", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Kriptografi tidak digunakan langsung dalam perbankan Internet", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Walaupun sering dianggap sama seperti penyulitan, kriptografi sebenarnya merangkumi keseluruhan aspek keselamatan maklumat termasuk pengesahan, integriti dan tiada sangkalan.",
      },
      {
        id: "f3-2.1.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **kriptografi**?",
        options: [
          { id: "a", text: "Kajian tentang teknik kerahsiaan komunikasi data" },
          { id: "b", text: "Kajian tentang cara mempercepat capaian Internet" },
          { id: "c", text: "Kajian tentang pembinaan perkakasan komputer" },
          { id: "d", text: "Kajian tentang reka bentuk laman sesawang" },
        ],
        answer: "a",
        explanation: "Kriptografi ialah kajian tentang teknik kerahsiaan, atau dikenali sebagai keselamatan komunikasi data.",
      },
      {
        id: "f3-2.1.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah tujuan utama kriptografi dicipta?",
        options: [
          { id: "a", text: "Mengecilkan saiz fail supaya cepat dihantar" },
          { id: "b", text: "Membetulkan ralat sintaks dalam atur cara" },
          { id: "c", text: "Memadamkan data lama daripada storan komputer" },
          { id: "d", text: "Melindungi informasi daripada terdedah dan dipintas" },
        ],
        answer: "d",
        explanation: "Kriptografi melindungi informasi supaya tidak terdedah kepada pihak lain dan tidak dipintas oleh mereka.",
      },
      {
        id: "f3-2.1.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Pernyataan manakah betul tentang sejarah penggunaan kriptografi?",
        options: [
          { id: "a", text: "Kriptografi hanya wujud selepas komputer dan Internet dicipta" },
          { id: "b", text: "Manusia zaman dahulu menggunakannya untuk mengira hasil jualan" },
          { id: "c", text: "Manusia sudah lama menggunakannya untuk menjaga privasi mesej" },
          { id: "d", text: "Kriptografi mula digunakan selepas media sosial menjadi popular" },
        ],
        answer: "c",
        explanation: "Sejak zaman dahulu lagi manusia menggunakan kriptografi untuk menjaga privasi mesej, lama sebelum adanya komputer.",
      },
      {
        id: "f3-2.1.1-q14",
        kind: "match",
        skill: "analyse",
        prompt: "Padankan setiap persoalan tentang keselamatan mesej dengan perkhidmatan kriptografi yang menjawabnya.",
        pairs: [
          { id: "p1", left: "\"Bolehkah orang lain membaca mesej ini?\"", right: "Kerahsiaan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p2", left: "\"Siapakah sebenarnya yang berkomunikasi dengan saya?\"", right: "Pengesahan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p3", left: "\"Adakah isi mesej ini telah ditukar?\"", right: "Integriti", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p4", left: "\"Bolehkah dia berkata bahawa dia tidak pernah menghantarnya?\"", right: "Tiada sangkalan", misconception: "mc-f3-21-perkhidmatan" },
        ],
        explanation: "Kerahsiaan menyekat orang lain daripada membaca, pengesahan mengenal pasti pihak yang terlibat, integriti mengesan perubahan, dan tiada sangkalan menghalang penafian.",
      },
      {
        id: "f3-2.1.1-q15",
        kind: "match",
        skill: "apply",
        prompt: "Sebuah sekolah menggunakan sistem dalam talian. Padankan setiap kejadian dengan perkhidmatan kriptografi yang terlibat.",
        pairs: [
          { id: "p1", left: "Hanya kaunselor dapat membaca laporan sesi kaunseling", right: "Kerahsiaan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p2", left: "Sistem memastikan orang yang log masuk memang Cikgu Lim", right: "Pengesahan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p3", left: "Sistem mengesan bahawa baki akaun kantin telah diubah", right: "Integriti", misconception: "mc-f3-21-perkhidmatan" },
          { id: "p4", left: "Pembekal buku tidak dapat menafikan bahawa dia menerima pesanan", right: "Tiada sangkalan", misconception: "mc-f3-21-perkhidmatan" },
        ],
        explanation: "Kerahsiaan mengehadkan pembaca, pengesahan mengenal pasti orang, integriti mengesan perubahan data, dan tiada sangkalan menghalang penafian.",
      },
      {
        id: "f3-2.1.1-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Seorang penipu menghantar e-mel dan menyamar sebagai guru besar. Perkhidmatan kriptografi manakah membantu penerima mengenal pasti penghantar yang sebenar?",
        options: [
          { id: "a", text: "Kerahsiaan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "b", text: "Pengesahan" },
          { id: "c", text: "Integriti", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Tiada sangkalan", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "b",
        explanation: "Pengesahan mengenal pasti pihak yang terlibat dalam komunikasi. Dengan itu, penyamaran dapat dielakkan.",
      },
      {
        id: "f3-2.1.1-q18",
        kind: "multi",
        skill: "apply",
        prompt: "Pilih SEMUA situasi yang memerlukan kriptografi.",
        options: [
          { id: "a", text: "Menampal poster hari sukan di papan kenyataan" },
          { id: "b", text: "Menghantar laporan kesihatan pesakit kepada doktor" },
          { id: "c", text: "Menghantar nombor akaun bank melalui Internet" },
          { id: "d", text: "Mengumumkan tarikh cuti sekolah kepada semua orang" },
          { id: "e", text: "Menyimpan kata laluan pengguna dalam pelayan" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Kriptografi melindungi maklumat sulit daripada dibaca atau diubah. Maklumat untuk orang awam tidak perlu dirahsiakan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.2 — Proses Sifer (Penyulitan & Nyahsulit)
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.2",
    code: "2.1.2",
    title: "Proses Sifer: Penyulitan & Nyahsulit",
    titleMs: "Proses Sifer (Cipher): Penyulitan & Nyahsulit",
    game: "group-sort",
    objective:
      "Menunjuk cara langkah demi langkah proses penyulitan (encryption) dan nyahsulit (decryption) serta membezakan sifer kunci simetri dengan sifer kunci tidak simetri.",
    draw: 8,
    items: [
      {
        id: "f3-2.1.2-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 2.2 buku teks, asingkan ciri-ciri berikut kepada **Sifer Kunci Simetri** atau **Sifer Kunci Tidak Simetri**.",
        buckets: [
          { id: "simetri", label: "Sifer Kunci Simetri" },
          { id: "tidak", label: "Sifer Kunci Tidak Simetri" },
        ],
        cards: [
          { id: "c1", text: "Menggunakan satu kunci yang sama untuk penyulitan dan nyahsulit", bucket: "simetri", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "Merangkumi semua kaedah sifer klasik", bucket: "simetri", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Maklumat kunci tunggal mesti disimpan secara rahsia oleh penghantar dan penerima", bucket: "simetri", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Melibatkan dua kunci berbeza iaitu kunci awam dan kunci persendirian", bucket: "tidak", misconception: "mc-f3-21-proses-kunci" },
          { id: "c5", text: "Kunci awam digunakan untuk penyulitan manakala kunci persendirian untuk nyahsulit", bucket: "tidak", misconception: "mc-f3-21-proses-kunci" },
          { id: "c6", text: "Digunakan dalam sifer moden yang kompleks berasaskan pengiraan matematik", bucket: "tidak", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation:
          "Sifer kunci simetri berkongsi satu kunci rahsia yang sama, manakala sifer kunci tidak simetri menggunakan pasangan kunci awam (penyulitan) dan kunci persendirian (nyahsulit).",
      },
      {
        id: "f3-2.1.2-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan pernyataan dan contoh daripada Rajah 2.3 dan Rajah 2.4 buku teks mengikut proses **Penyulitan** atau **Nyahsulit**.",
        buckets: [
          { id: "sulit", label: "Penyulitan (Encryption)" },
          { id: "nyah", label: "Nyahsulit (Decryption)" },
        ],
        cards: [
          { id: "c1", text: "Menukarkan teks biasa (plaintext) kepada teks sifer (ciphertext)", bucket: "sulit", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: 'Menukar "SELAMAT DATANG" kepada "TAMALES GNATAD"', bucket: "sulit", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Dilakukan sebelum mesej dihantar kepada penerima", bucket: "sulit", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Mengembalikan teks sifer menjadi teks biasa yang bermakna", bucket: "nyah", misconception: "mc-f3-21-proses-kunci" },
          { id: "c5", text: 'Menukar "TAMALES GNATAD" kembali kepada "SELAMAT DATANG"', bucket: "nyah", misconception: "mc-f3-21-proses-kunci" },
          { id: "c6", text: "Dilakukan oleh penerima yang berhak menggunakan kunci nyahsulit", bucket: "nyah", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation:
          "Penyulitan mengubah teks biasa menjadi teks sifer yang tidak bermakna; nyahsulit mengembalikan teks sifer kepada teks biasa asal.",
      },
      {
        id: "f3-2.1.2-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan contoh teks berikut kepada kategori **Teks Biasa (Plaintext)** atau **Teks Sifer (Ciphertext)**.",
        buckets: [
          { id: "biasa", label: "Teks Biasa (Plaintext)" },
          { id: "sifer", label: "Teks Sifer (Ciphertext)" },
        ],
        cards: [
          { id: "c1", text: "JUMPA DI KANTIN", bucket: "biasa", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "KAMI MURID CEMERLANG", bucket: "biasa", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "GRJMX AF HXKQFK", bucket: "sifer", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "KMDENAIUICMRAGMREL", bucket: "sifer", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation:
          "Teks biasa mempunyai maksud yang boleh terus dibaca, manakala teks sifer ialah hasil penyulitan yang kelihatan tidak bermakna.",
      },
      {
        id: "f3-2.1.2-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Dalam sistem sifer kunci tidak simetri, asingkan ciri bagi **Kunci Awam** dan **Kunci Persendirian**.",
        buckets: [
          { id: "awam", label: "Kunci Awam (Public Key)" },
          { id: "sendiri", label: "Kunci Persendirian (Private Key)" },
        ],
        cards: [
          { id: "c1", text: "Boleh dikongsi dan digunakan oleh sesiapa sahaja", bucket: "awam", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "Digunakan oleh pengirim untuk melakukan proses penyulitan mesej", bucket: "awam", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Disimpan secara rahsia oleh penerima sahaja", bucket: "sendiri", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Digunakan oleh penerima untuk melakukan proses nyahsulit teks sifer", bucket: "sendiri", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation:
          "Dalam kriptografi tidak simetri, sesiapa boleh menyulitkan mesej dengan kunci awam penerima, tetapi hanya kunci persendirian rahsia penerima boleh menyahsulitnya.",
      },
      {
        id: "f3-2.1.2-q18",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Teks biasa (plaintext)", right: "Mesej asal yang boleh dibaca" },
          { id: "p2", left: "Teks sifer (ciphertext)", right: "Mesej yang telah disulitkan" },
          { id: "p3", left: "Penyulitan", right: "Proses menukar mesej asal kepada bentuk rahsia" },
          { id: "p4", left: "Nyahsulit", right: "Proses mendapatkan semula mesej asal" },
          { id: "p5", left: "Kunci", right: "Nombor, huruf, perkataan atau simbol yang mengawal sifer" },
        ],
        explanation: "Penyulitan menukar teks biasa kepada teks sifer. Nyahsulit melakukan yang sebaliknya. Kedua-duanya dikawal oleh kunci.",
      },
      {
        id: "f3-2.1.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah istilah bagi pasangan algoritma yang digunakan untuk melakukan proses penyulitan dan nyahsulit dalam kriptografi?",
        options: [
          { id: "a", text: "Algoritma kriptografi atau sifer (cipher)" },
          { id: "b", text: "Teks biasa (plaintext)", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Pengkompil bahasa mesin", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Kekunci asing pangkalan data", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 32 buku teks, pasangan algoritma untuk penyulitan dan nyahsulit dikenali sebagai algoritma kriptografi atau sifer.",
      },
      {
        id: "f3-2.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Urutan aliran manakah yang tepat menggambarkan **proses penyulitan** (Rajah 2.3 buku teks)?",
        options: [
          { id: "a", text: "Teks biasa → Kunci dan algoritma penyulitan → Teks sifer" },
          { id: "b", text: "Teks sifer → Kunci dan algoritma penyulitan → Teks biasa", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Kunci → Teks biasa → Tanpa algoritma", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Teks sifer → Teks biasa → Kunci awam", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Semasa penyulitan, teks biasa diproses menggunakan kunci dan algoritma penyulitan sehingga menghasilkan teks sifer.",
      },
      {
        id: "f3-2.1.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semua kaedah sifer klasik yang dipelajari dalam Bab 2 (seperti Caesar Cipher dan Columnar Transposition) tergolong dalam kategori:",
        options: [
          { id: "a", text: "Sifer kunci simetri" },
          { id: "b", text: "Sifer kunci tidak simetri", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Sifer tanpa teks biasa", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Sifer perkakasan optik", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Rajah 2.2 menyatakan semua sifer klasik termasuk dalam kumpulan sifer kunci simetri yang menggunakan kunci yang sama untuk menyulit dan menyahsulit.",
      },
      {
        id: "f3-2.1.2-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam sifer kunci tidak simetri, Ali ingin menghantar dokumen sulit kepada Siti. Kunci manakah yang digunakan oleh Siti untuk **menyahsulit** dokumen tersebut?",
        options: [
          { id: "a", text: "Kunci persendirian milik Siti yang disimpan secara rahsia" },
          { id: "b", text: "Kunci awam milik semua pengguna Internet", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Tiada sebarang kunci diperlukan", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Nama pengguna media sosial Ali", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Mesej yang disulitkan menggunakan kunci awam penerima hanya boleh dinyahsulit menggunakan kunci persendirian rahsia milik penerima itu sendiri.",
      },
      {
        id: "f3-2.1.2-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang penggodam memintas teks sifer tetapi tidak memiliki kunci nyahsulit. Apakah yang dilihatnya?",
        options: [
          { id: "a", text: "Kunci nyahsulit, kerana ia sama dengan teks sifer", misconception: "mc-f3-21-proses-kunci" },
          { id: "b", text: "Mesej asal, kerana kunci dihantar di dalam teks sifer", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Mesej asal, kerana penyulitan hanya menyembunyikan nama pengirim", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Aksara yang tidak bermakna" },
        ],
        answer: "d",
        explanation: "Teks sifer hanya boleh ditukar kepada teks biasa dengan kunci nyahsulit yang betul. Tanpa kunci, ia kelihatan tidak bermakna.",
      },
      {
        id: "f3-2.1.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan **sifer klasik**?",
        options: [
          { id: "a", text: "Sifer yang melibatkan kunci awam dan kunci persendirian", misconception: "mc-f3-21-proses-kunci" },
          { id: "b", text: "Sifer ciptaan komputer untuk gambar dan video" },
          { id: "c", text: "Sifer yang tidak boleh dinyahsulit oleh penerima" },
          { id: "d", text: "Sifer ciptaan zaman dahulu untuk teks tulisan" },
        ],
        answer: "d",
        explanation: "Sifer klasik dicipta pada zaman dahulu dan digunakan untuk menyulitkan dan menyahsulit teks tulisan.",
      },
      {
        id: "f3-2.1.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Perkembangan teknologi komputer telah membolehkan ciptaan sifer yang sangat kompleks. Apakah kelebihan sifer ini berbanding dengan sifer klasik?",
        options: [
          { id: "a", text: "Boleh menyulitkan sebarang bentuk data" },
          { id: "b", text: "Boleh menyulitkan teks tulisan sahaja" },
          { id: "c", text: "Tidak memerlukan sebarang algoritma" },
          { id: "d", text: "Tidak perlu dinyahsulit oleh penerima" },
        ],
        answer: "a",
        explanation: "Sifer klasik digunakan untuk teks tulisan. Sifer kompleks ciptaan komputer pula boleh menyulitkan sebarang bentuk data.",
      },
      {
        id: "f3-2.1.2-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Lina dan Kumar menggunakan sifer kunci simetri. Kunci rahsia mereka telah diketahui oleh rakan sekelas. Apakah yang boleh mereka lakukan?",
        options: [
          { id: "a", text: "Memberitahu kunci itu kepada seluruh kelas" },
          { id: "b", text: "Menjana kunci rahsia yang baharu" },
          { id: "c", text: "Menghantar mesej dalam bentuk teks biasa" },
          { id: "d", text: "Menggunakan kunci lama untuk penyulitan sahaja", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "b",
        explanation: "Maklumat kunci mesti dirahsiakan. Dalam sifer kunci simetri, penghantar dan penerima boleh menjana kunci rahsia yang baharu.",
      },
      {
        id: "f3-2.1.2-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Aliran manakah menunjukkan langkah **nyahsulit** dengan betul?",
        options: [
          { id: "a", text: "Teks biasa → kunci dan algoritma penyulitan → teks sifer", misconception: "mc-f3-21-proses-kunci" },
          { id: "b", text: "Teks sifer → kunci dan algoritma penyulitan → teks sifer", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Teks sifer → kunci dan algoritma nyahsulit → teks biasa" },
          { id: "d", text: "Teks biasa → kunci dan algoritma nyahsulit → teks sifer", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "c",
        explanation: "Nyahsulit bermula dengan teks sifer. Kunci dan algoritma nyahsulit menukarkannya menjadi teks biasa yang dapat dibaca oleh penerima.",
      },
      {
        id: "f3-2.1.2-q15",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap keterangan kepada Sifer klasik atau Sifer moden.",
        buckets: [
          { id: "klasik", label: "Sifer klasik" },
          { id: "moden", label: "Sifer moden" },
        ],
        cards: [
          { id: "c1", text: "Digunakan untuk teks tulisan", bucket: "klasik", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "Kompleks dan melibatkan pengiraan matematik", bucket: "moden", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Contohnya ialah Caesar Cipher", bucket: "klasik", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Memakai kunci awam dan kunci persendirian", bucket: "moden", misconception: "mc-f3-21-proses-kunci" },
          { id: "c5", text: "Dicipta pada zaman dahulu", bucket: "klasik", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation: "Semua sifer klasik ialah sifer kunci simetri bagi teks tulisan. Sifer moden pula kompleks, melibatkan matematik dan memakai kunci awam serta kunci persendirian.",
      },
      {
        id: "f3-2.1.2-q16",
        kind: "sort",
        skill: "apply",
        prompt: "Asingkan setiap tindakan kepada Penyulitan atau Nyahsulit.",
        buckets: [
          { id: "sulit", label: "Penyulitan" },
          { id: "nyah", label: "Nyahsulit" },
        ],
        cards: [
          { id: "c1", text: "Penerima mendapatkan semula mesej yang boleh dibaca", bucket: "nyah", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "Pengirim menghasilkan teks yang tidak bermakna", bucket: "sulit", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Ravi menukar `GNATAD` kembali kepada `DATANG`", bucket: "nyah", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Aina menukar `SELAMAT` kepada `TAMALES`", bucket: "sulit", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation: "Penyulitan menukar teks biasa kepada teks sifer yang tidak bermakna. Nyahsulit mengembalikan teks sifer kepada teks biasa.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.3(i) — Kaedah Sifer: Reverse Cipher
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.3-i",
    code: "2.1.3(i)",
    title: "Kaedah Sifer: Reverse Cipher",
    titleMs: "Kaedah Sifer: Reverse Cipher",
    game: "conversion-sprint",
    objective:
      "Menghasil dan menterjemah mesej menggunakan tiga jenis Reverse cipher (songsangan abjad A–Z, songsangan perkataan dan songsangan seluruh mesej).",
    draw: 10,
    items: [
      {
        id: "f3-2.1.3-i-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan perkataan `BUKU` menggunakan **Reverse cipher berdasarkan perkataan** (terbalikkan urutan huruf).",
        accept: ["UKUB"],
        placeholder: "Taip teks sifer...",
        traps: [
          { answer: "YFPF", misconception: "mc-f3-21-reverse" },
          { answer: "BUKU", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Songsangan berdasarkan perkataan menterbalikkan `B-U-K-U` dari belakang ke hadapan menjadi `UKUB`.",
      },
      {
        id: "f3-2.1.3-i-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Jadual 2.1 buku teks, sulitkan mesej `SAYA BIJAK` menggunakan **Reverse cipher berdasarkan perkataan** (kedudukan setiap perkataan kekal, huruf dalam setiap perkataan disongsangkan).",
        accept: ["AYAS KAJIB"],
        placeholder: "Taip teks sifer...",
        traps: [
          { answer: "KAJIB AYAS", misconception: "mc-f3-21-reverse" },
          { answer: "HZBZ YRQZP", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Bagi songsangan berdasarkan perkataan: `SAYA` → `AYAS` dan `BIJAK` → `KAJIB`, menghasilkan `AYAS KAJIB`.",
      },
      {
        id: "f3-2.1.3-i-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan mesej `SAYA BIJAK` menggunakan **Reverse cipher berdasarkan seluruh mesej** (baca dari abjad paling akhir ke paling awal).",
        accept: ["KAJIB AYAS"],
        placeholder: "Taip teks sifer...",
        traps: [
          { answer: "AYAS KAJIB", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Songsangan seluruh mesej bermula daripada aksara terakhir `K` dalam `SAYA BIJAK` sehingga aksara pertama `S`, menghasilkan `KAJIB AYAS`.",
      },
      {
        id: "f3-2.1.3-i-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Menggunakan **Reverse cipher berdasarkan abjad (A–Z ↔ Z–A)** (`A=Z, B=Y, C=X, ..., Y=B, Z=A`), apakah teks sifer bagi perkataan `SAYA`?",
        accept: ["HZBZ"],
        placeholder: "Taip 4 huruf...",
        traps: [
          { answer: "AYAS", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Dalam jadual abjad songsang: `S` ↔ `H`, `A` ↔ `Z`, `Y` ↔ `B`, `A` ↔ `Z`. Maka `SAYA` menjadi `HZBZ`.",
      },
      {
        id: "f3-2.1.3-i-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Menggunakan **Reverse cipher berdasarkan abjad (A–Z ↔ Z–A)** (`B=Y, U=F, K=P`), nyahsulitkan teks sifer `YFPF`.",
        accept: ["BUKU"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "FPFY", misconception: "mc-f3-21-reverse" },
          { answer: "UKUB", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "`Y` ↔ `B`, `F` ↔ `U`, `P` ↔ `K`, `F` ↔ `U`. Maka `YFPF` dinyahsulit kepada `BUKU`.",
      },
      {
        id: "f3-2.1.3-i-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyahsulitkan teks sifer `ADNA TILUS JESEM` yang telah disulitkan menggunakan **Reverse cipher berdasarkan seluruh mesej** (Jadual 2.1 buku teks).",
        accept: ["MESEJ SULIT ANDA"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "ANDA SULIT MESEJ", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Menyongsangkan semula keseluruhan rentetan `ADNA TILUS JESEM` dari hujung ke pangkal menghasilkan `MESEJ SULIT ANDA`.",
      },
      {
        id: "f3-2.1.3-i-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyahsulitkan teks sifer `JESEM TILUS ADNA` yang menggunakan **Reverse cipher berdasarkan perkataan**.",
        accept: ["MESEJ SULIT ANDA"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "ANDA SULIT MESEJ", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Setiap perkataan disongsangkan semula pada tempatnya: `JESEM` → `MESEJ`, `TILUS` → `SULIT`, `ADNA` → `ANDA`.",
      },
      {
        id: "f3-2.1.3-i-q08",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam susunan **Reverse cipher berdasarkan abjad (A–Z ↔ Z–A)**, abjad `M` ialah huruf ke-13 dari `A`. Apakah abjad sifernya?",
        accept: ["N"],
        placeholder: "Taip satu abjad...",
        traps: [
          { answer: "M", misconception: "mc-f3-21-reverse" },
          { answer: "L", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Pasangan tengah abjad 26 huruf apabila disongsangkan ialah `M` (ke-13) berpasangan dengan `N` (ke-14).",
      },
      {
        id: "f3-2.1.3-i-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berapakah jenis cara songsangan yang terdapat dalam **Reverse cipher** mengikut Jadual 2.1 buku teks?",
        options: [
          { id: "a", text: "3 jenis: abjad (A–Z), perkataan dan seluruh mesej" },
          { id: "b", text: "2 jenis sahaja: songsangan perkataan dan seluruh mesej", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "2 jenis iaitu kunci awam dan kunci persendirian", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "4 jenis mengikut bilangan baris pagar", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Jadual 2.1 menerangkan tiga jenis Reverse cipher: songsangan abjad (A–Z), songsangan perkataan, dan songsangan seluruh mesej.",
      },
      {
        id: "f3-2.1.3-i-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Adakah kaedah **Reverse cipher** memerlukan kunci rahsia untuk melakukan penyulitan dan nyahsulit?",
        options: [
          { id: "a", text: "Tidak memerlukan penggunaan kunci" },
          { id: "b", text: "Wajib menggunakan kunci nombor bulat K", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "Wajib menggunakan kunci perkataan lima huruf", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Memerlukan sepasang kunci tidak simetri", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Merujuk Contoh 2.6 halaman 46 buku teks, Reverse cipher tidak memerlukan penggunaan sebarang kunci.",
      },
      {
        id: "f3-2.1.3-i-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Teks biasa `MESEJ SULIT ANDA` disulitkan menjadi `NVHVQ HFORG ZMWZ` (Jadual 2.1). Jenis Reverse cipher manakah yang digunakan?",
        options: [
          { id: "a", text: "Songsangan berdasarkan abjad (A–Z)" },
          { id: "b", text: "Songsangan berdasarkan perkataan", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "Songsangan berdasarkan seluruh mesej", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "Rail Fence Cipher", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "`M`→`N`, `E`→`V`, `S`→`H`, `E`→`V`, `J`→`Q` menggunakan jadual songsangan abjad A–Z kepada Z–A.",
      },
      {
        id: "f3-2.1.3-i-q12",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah hasil penyulitan `JAGA KEBERSIHAN KELAS` menggunakan Reverse cipher berdasarkan **seluruh mesej** (Contoh 2.6 buku teks)?",
        options: [
          { id: "a", text: "SALEK NAHISREBEK AGAJ" },
          { id: "b", text: "AGAJ NAHISREBEK SALEK", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "QZTZ PVYVIHRSZM PVOZH", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "KELAS KEBERSIHAN JAGA", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation:
          "Menyongsangkan seluruh mesej dari aksara terakhir `'S'` pada `KELAS` hingga `'J'` pada `JAGA` menghasilkan `SALEK NAHISREBEK AGAJ`.",
      },
      {
        id: "f3-2.1.3-i-q13",
        kind: "input",
        skill: "apply",
        prompt: "Gunakan **Reverse cipher berdasarkan abjad**:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `Z Y X W V U T S R Q P O N M L K J I H G F E D C B A`\nApakah teks sifer bagi `PADI`?",
        accept: ["KZWR"],
        placeholder: "Taip 4 huruf...",
        traps: [
          { answer: "IDAP", misconception: "mc-f3-21-reverse" },
        ],
        explanation: "Cari setiap huruf pada baris biasa, kemudian ambil huruf di bawahnya: `P`→`K`, `A`→`Z`, `D`→`W`, `I`→`R`.",
      },
      {
        id: "f3-2.1.3-i-q14",
        kind: "input",
        skill: "apply",
        prompt: "Rakan anda menggunakan **Reverse cipher berdasarkan abjad** untuk menulis nama sebuah negeri: `NVOZPZ`.\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `Z Y X W V U T S R Q P O N M L K J I H G F E D C B A`\nNyahsulitkan nama negeri itu.",
        accept: ["MELAKA"],
        placeholder: "Taip nama negeri...",
        explanation: "Cari setiap huruf pada baris sifer dan baca huruf di atasnya: `N`→`M`, `V`→`E`, `O`→`L`, `Z`→`A`, `P`→`K`, `Z`→`A`.",
      },
      {
        id: "f3-2.1.3-i-q15",
        kind: "input",
        skill: "apply",
        prompt: "Kapten kelab mahu menyulitkan `KELAB CATUR` dengan **Reverse cipher berdasarkan perkataan**. Apakah teks sifernya?",
        accept: ["BALEK RUTAC"],
        placeholder: "Taip dua perkataan...",
        traps: [
          { answer: "RUTAC BALEK", misconception: "mc-f3-21-reverse" },
        ],
        explanation: "Huruf dalam setiap perkataan disongsangkan, tetapi kedudukan perkataan kekal: `KELAB`→`BALEK`, `CATUR`→`RUTAC`.",
      },
      {
        id: "f3-2.1.3-i-q16",
        kind: "input",
        skill: "apply",
        prompt: "Anda menerima nota `KOSE APMUJ`. Nota ini disulitkan dengan **Reverse cipher berdasarkan seluruh mesej**. Apakah mesej asalnya?",
        accept: ["JUMPA ESOK"],
        placeholder: "Taip mesej asal...",
        traps: [
          { answer: "ESOK JUMPA", misconception: "mc-f3-21-reverse" },
        ],
        explanation: "Baca teks sifer dari huruf terakhir hingga huruf pertama untuk mendapatkan `JUMPA ESOK`.",
      },
      {
        id: "f3-2.1.3-i-q17",
        kind: "input",
        skill: "understand",
        prompt: "Dalam **Reverse cipher berdasarkan abjad**, huruf pertama dari depan ditukar dengan huruf pertama dari belakang, huruf kedua dengan huruf kedua dari belakang, dan seterusnya. Apakah huruf sifer bagi `H`?",
        accept: ["S"],
        placeholder: "Taip satu huruf...",
        explanation: "`H` ialah huruf ke-8 dari depan. Huruf ke-8 dari belakang ialah `S` (`Z Y X W V U T S`).",
      },
      {
        id: "f3-2.1.3-i-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Mesej `RUMAH BIRU` disulitkan menjadi `URIB HAMUR`. Jenis Reverse cipher manakah yang digunakan?",
        options: [
          { id: "a", text: "Berdasarkan seluruh mesej" },
          { id: "b", text: "Berdasarkan setiap perkataan", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "Berdasarkan susunan abjad A hingga Z", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "Berdasarkan nilai kunci K", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation: "Teks sifer bermula dengan huruf terakhir mesej, dan susunan perkataan juga terbalik. Itulah songsangan berdasarkan seluruh mesej.",
      },
      {
        id: "f3-2.1.3-i-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Teks biasa `SUKAN HARI INI` disulitkan dengan **Reverse cipher berdasarkan perkataan**. Teks sifer manakah betul?",
        options: [
          { id: "a", text: "`INI IRAH NAKUS`", misconception: "mc-f3-21-reverse" },
          { id: "b", text: "`HFPZM SZIR RMR`", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "`INI HARI SUKAN`", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "`NAKUS IRAH INI`" },
        ],
        answer: "d",
        explanation: "Setiap perkataan disongsangkan di tempatnya sendiri: `SUKAN`→`NAKUS`, `HARI`→`IRAH`, `INI`→`INI`.",
      },
      {
        id: "f3-2.1.3-i-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Perkataan `KATAK` disulitkan dengan **Reverse cipher berdasarkan perkataan**. Mengapakah hasilnya tidak melindungi mesej?",
        options: [
          { id: "a", text: "Hurufnya bertukar menjadi simbol geometri" },
          { id: "b", text: "Kuncinya terlalu pendek untuk lima huruf" },
          { id: "c", text: "Ejaannya tetap sama selepas disongsangkan" },
          { id: "d", text: "Perkataan lima huruf tidak boleh disongsangkan" },
        ],
        answer: "c",
        explanation: "`KATAK` dibaca sama dari depan dan dari belakang. Oleh itu, teks sifernya sama dengan teks biasa.",
      },
      {
        id: "f3-2.1.3-i-q21",
        kind: "bug",
        skill: "debug",
        prompt: "`CUTI` disulitkan dengan Reverse cipher berdasarkan abjad, iaitu A menjadi Z, B menjadi Y dan seterusnya. Tekan langkah yang salah.",
        lines: [
          "C menjadi X",
          "U menjadi F",
          "T menjadi H",
          "I menjadi R",
        ],
        answer: 2,
        explanation: "T ialah huruf ke-7 dari belakang, jadi ia menjadi huruf ke-7 dari depan, iaitu G. Teks sifer yang betul ialah `XFGR`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.3(ii) — Kaedah Sifer: Substitution Cipher (Caesar & Pigpen)
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.3-ii",
    code: "2.1.3(ii)",
    title: "Substitution Cipher: Caesar & Pigpen",
    titleMs: "Substitution Cipher: Caesar Cipher & Pigpen Cipher",
    game: "conversion-sprint",
    objective:
      "Menghasil dan menterjemah mesej menggunakan kaedah Substitution cipher iaitu Caesar Cipher dan Pigpen Cipher mengikut jadual buku teks KSSM.",
    draw: 10,
    items: [
      {
        id: "f3-2.1.3-ii-q01",
        kind: "input",
        skill: "apply",
        prompt: "Gunakan jadual Caesar Cipher `K = 5` di bawah. Baris atas ialah teks biasa dan baris bawah ialah teks sifer. Apakah teks sifer bagi perkataan `BIJAK`?",
        code: "A B C D E F G H I J K L M\nV W X Y Z A B C D E F G H\n\nN O P Q R S T U V W X Y Z\nI J K L M N O P Q R S T U",
        accept: ["WDEVF"],
        placeholder: "Taip 5 huruf...",
        traps: [
          { answer: "GNOFP", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Dengan baris sifer dianjak 5 ke kanan: `B`→`W`, `I`→`D`, `J`→`E`, `A`→`V`, `K`→`F`, menghasilkan `WDEVF`.",
      },
      {
        id: "f3-2.1.3-ii-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Contoh 2.1 buku teks (Caesar Cipher `K = 3`:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`),\nnyahsulitkan teks sifer `GRJMX`.",
        accept: ["JUMPA"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "DOGJU", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Padankan setiap huruf dalam baris sifer kembali ke baris teks biasa di atasnya: `G`→`J`, `R`→`U`, `J`→`M`, `M`→`P`, `X`→`A` = `JUMPA`.",
      },
      {
        id: "f3-2.1.3-ii-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Menggunakan jadual Caesar Cipher `K = 3` yang sama:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`\nSulitkan teks biasa `SAYA`.",
        accept: ["PXVX"],
        placeholder: "Taip 4 huruf...",
        traps: [
          { answer: "VDBD", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Daripada baris teks biasa ke baris teks sifer (`K = 3`): `S`→`P`, `A`→`X`, `Y`→`V`, `A`→`X` = `PXVX`.",
      },
      {
        id: "f3-2.1.3-ii-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Menggunakan jadual Caesar Cipher `K = 2`:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `Y Z A B C D E F G H I J K L M N O P Q R S T U V W X`\nNyahsulitkan teks sifer `ZSIS`.",
        accept: ["BUKU"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "XQGQ", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Daripada baris teks sifer ke baris teks biasa: `Z`→`B`, `S`→`U`, `I`→`K`, `S`→`U` = `BUKU`.",
      },
      {
        id: "f3-2.1.3-ii-q06",
        kind: "input",
        skill: "recall",
        prompt: "Dalam **Pigpen Cipher**, grid pertama tanpa titik diisi dengan `A` hingga `I`. Grid kedua, yang mempunyai satu titik dalam setiap petak, diisi dengan `J` hingga `R` mengikut susunan yang sama (kiri ke kanan, atas ke bawah). Huruf apakah yang diwakili oleh petak **tengah dengan satu titik**?",
        code: "Grid 1 (tanpa titik)    Grid 2 (bertitik)\n A | B | C                J | . | .\n---+---+---              ---+---+---\n D | E | F                . | ? | .\n---+---+---              ---+---+---\n G | H | I                . | . | R",
        accept: ["N"],
        placeholder: "Taip satu abjad...",
        traps: [
          { answer: "E", misconception: "mc-f3-21-substitution" },
          { answer: "M", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Grid `#` pertama menempatkan `A–I` (tengah = `E`), manakala grid `#` kedua dengan titik menempatkan `J–R` (tengah = `N`).",
      },
      {
        id: "f3-2.1.3-ii-q07",
        kind: "input",
        skill: "recall",
        prompt: "Silang **Pigpen Cipher** di bawah diisi dengan `S`, `T`, `U` dan `V`. Setiap huruf diwakili oleh bentuk garis yang mengapitnya. Huruf apakah yang diwakili oleh simbol `<`?",
        code: "  \\  S  /\n   \\   /\n T   X   U\n   /   \\\n  /  V  \\",
        accept: ["U"],
        placeholder: "Taip satu abjad...",
        traps: [
          { answer: "T", misconception: "mc-f3-21-substitution" },
          { answer: "V", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Ruang di sebelah kanan silang diapit oleh dua garis yang bertemu di kiri, iaitu bentuk `<`. Huruf dalam ruang itu ialah `U`. Ruang `T` di kiri pula berbentuk `>`.",
      },
      {
        id: "f3-2.1.3-ii-q08",
        kind: "input",
        skill: "recall",
        prompt:
          "Caesar Cipher juga dikenali dalam bahasa Inggeris sebagai `____ cipher` (sifer anjakan).",
        accept: ["shift", "shift cipher"],
        placeholder: "Taip satu perkataan...",
        traps: [
          { answer: "reverse", misconception: "mc-f3-21-reverse" },
          { answer: "zig-zag", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Caesar Cipher disebut sebagai shift cipher kerana ia menganjakkan kedudukan susunan abjad berdasarkan nilai kunci K.",
      },
      {
        id: "f3-2.1.3-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah Caesar Cipher dan Pigpen Cipher dikelaskan sebagai **monoalphabetic substitution cipher**?",
        options: [
          { id: "a", text: "Kerana proses penyulitan menggantikan setiap satu abjad teks biasa dengan satu abjad atau simbol grafik lain secara tetap" },
          { id: "b", text: "Kerana kedua-duanya hanya mengubah susunan kedudukan huruf tanpa menukar hurufnya", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Kerana kedua-duanya menggunakan dua kunci awam dan persendirian", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Kerana kedua-duanya hanya boleh menyulitkan nombor perduaan", misconception: "mc-f3-21-substitution" },
        ],
        answer: "a",
        explanation:
          "Halaman 36 menyatakan kedua-duanya ialah monoalphabetic substitution kerana setiap abjad teks biasa digantikan satu lawan satu dengan abjad atau simbol lain.",
      },
      {
        id: "f3-2.1.3-ii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berfungsi sebagai **kunci** dalam kaedah Pigpen Cipher mengikut halaman 37 buku teks?",
        options: [
          { id: "a", text: "Garis sempadan grid `#` dan `X` (berserta titik)" },
          { id: "b", text: "Satu perkataan rahsia yang menentukan susunan lajur", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Bilangan baris zig-zag dalam jadual pagar", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Tiada sebarang kunci atau jadual simbol wujud", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation:
          "Garis sempadan grid `#` dan `X` (berserta titik) membentuk simbol grafik unik bagi setiap abjad, dan grid inilah kunci bagi Pigpen Cipher.",
      },
      {
        id: "f3-2.1.3-ii-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan utama antara hasil teks sifer **Caesar Cipher** dengan **Pigpen Cipher**?",
        options: [
          { id: "a", text: "Caesar Cipher menggantikan abjad dengan abjad lain, manakala Pigpen Cipher menggantikan abjad dengan simbol grafik geometri" },
          { id: "b", text: "Caesar Cipher menggunakan simbol segi tiga, manakala Pigpen Cipher menggunakan nombor perlapanan", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Caesar Cipher tidak menggunakan kunci, manakala Pigpen Cipher menggunakan kunci nombor", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Kedua-duanya mengekalkan huruf asal dan hanya menukar kedudukannya", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Caesar Cipher menganjak abjad kepada abjad lain, sedangkan Pigpen Cipher menukar setiap abjad kepada simbol grafik berdasarkan garis sempadan.",
      },
      {
        id: "f3-2.1.3-ii-q22",
        kind: "match",
        skill: "understand",
        prompt: "Dalam Pigpen Cipher, 26 huruf diisi mengikut urutan A hingga Z. Setiap grid `#` ada 9 ruang dan setiap silang `X` ada 4 ruang. Urutannya ialah: `#` tanpa titik, `#` bertitik, `X` tanpa titik, `X` bertitik. Padankan setiap bentuk dengan hurufnya.",
        pairs: [
          { id: "p1", left: "`#` tanpa titik", right: "A hingga I" },
          { id: "p2", left: "`#` bertitik", right: "J hingga R" },
          { id: "p3", left: "`X` tanpa titik", right: "S hingga V" },
          { id: "p4", left: "`X` bertitik", right: "W hingga Z" },
        ],
        explanation: "9 + 9 + 4 + 4 = 26, cukup untuk semua huruf. Titik membezakan grid kedua daripada grid pertama.",
      },
      {
        id: "f3-2.1.3-ii-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Substitution cipher menggantikan satu **unit** teks biasa dengan satu unit teks yang lain. Apakah yang boleh menjadi satu unit?",
        options: [
          { id: "a", text: "Satu baris jadual, satu lajur atau satu petak" },
          { id: "b", text: "Satu abjad, pasangan abjad atau kumpulan abjad" },
          { id: "c", text: "Satu fail, satu folder atau satu pemacu" },
          { id: "d", text: "Satu jenis kunci, sama ada awam atau persendirian" },
        ],
        answer: "b",
        explanation: "Satu unit tidak semestinya satu huruf. Unit boleh terdiri daripada satu abjad, pasangan abjad atau kumpulan abjad.",
      },
      {
        id: "f3-2.1.3-ii-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah alat yang digunakan oleh Julius Caesar untuk memadankan huruf dalam Caesar Cipher?",
        options: [
          { id: "a", text: "Mesin Enigma dengan papan kekunci" },
          { id: "b", text: "Telegraf dengan kod titik dan sengkang" },
          { id: "c", text: "Grid geometri dengan titik" },
          { id: "d", text: "Peranti roda dengan 26 abjad" },
        ],
        answer: "d",
        explanation: "Julius Caesar menggunakan peranti roda yang mempunyai abjad di bahagian dalam dan luar. Bahagian dalam diputar supaya huruf dalam sepadan dengan huruf luar.",
      },
      {
        id: "f3-2.1.3-ii-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Thomas Hunter II mencipta satu variasi Pigpen Cipher. Apakah yang ditambah dalam variasi itu?",
        options: [
          { id: "a", text: "Nombor 0 hingga 9" },
          { id: "b", text: "Kunci awam" },
          { id: "c", text: "Simbol emoji" },
          { id: "d", text: "Huruf Yunani" },
        ],
        answer: "a",
        explanation: "Pigpen Cipher yang biasa mewakili huruf A hingga Z. Variasi Thomas Hunter II turut melibatkan nombor 0 hingga 9.",
      },
      {
        id: "f3-2.1.3-ii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Gunakan jadual Caesar Cipher `K = 4` ini:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `W X Y Z A B C D E F G H I J K L M N O P Q R S T U V`\nSulitkan `PASAR`.",
        accept: ["LWOWN"],
        placeholder: "Taip 5 huruf...",
        traps: [
          { answer: "TEWEV", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Cari huruf pada baris biasa, kemudian ambil huruf di bawahnya: `P`→`L`, `A`→`W`, `S`→`O`, `A`→`W`, `R`→`N`.",
      },
      {
        id: "f3-2.1.3-ii-q17",
        kind: "input",
        skill: "apply",
        prompt: "Gunakan jadual Caesar Cipher `K = 6` ini:\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `U V W X Y Z A B C D E F G H I J K L M N O P Q R S T`\nNyahsulitkan `EYXUC` untuk mengetahui tempat perjumpaan.",
        accept: ["KEDAI"],
        placeholder: "Taip nama tempat...",
        traps: [
          { answer: "YSROW", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Cari huruf pada baris sifer, kemudian baca huruf di atasnya: `E`→`K`, `Y`→`E`, `X`→`D`, `U`→`A`, `C`→`I`.",
      },
      {
        id: "f3-2.1.3-ii-q18",
        kind: "input",
        skill: "analyse",
        prompt: "Dalam Caesar Cipher, senarai abjad dianjak K tempat ke **kanan**. Di bawah ialah permulaan satu jadual:\nBiasa: `A B C D E F G H I`\nSifer: `S T U V W X Y Z A`\nBerapakah nilai K?",
        accept: ["8"],
        inputMode: "numeric",
        placeholder: "Taip satu nombor...",
        traps: [
          { answer: "18", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Huruf `A` pada baris sifer berada di bawah `I`, iaitu 8 tempat ke kanan dari kedudukan asalnya. Maka, `K = 8`.",
      },
      {
        id: "f3-2.1.3-ii-q19",
        kind: "input",
        skill: "apply",
        prompt: "Grid pertama **Pigpen Cipher** diisi seperti di bawah, tanpa titik.\n`A | B | C`\n`D | E | F`\n`G | H | I`\nSatu simbol mempunyai garis di **kiri** dan di **bawah** sahaja. Huruf apakah yang diwakilinya?",
        accept: ["C"],
        placeholder: "Taip satu huruf...",
        traps: [
          { answer: "L", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Petak `C` berada di penjuru atas kanan grid. Petak itu hanya bersempadan dengan garis di sebelah kiri dan di bawahnya.",
      },
      {
        id: "f3-2.1.3-ii-q20",
        kind: "mcq",
        skill: "apply",
        prompt: "Dalam Caesar Cipher dengan `K = 1`, senarai abjad dianjak satu tempat ke kanan, jadi `B` digantikan dengan `A` dan `A` digantikan dengan `Z`. Apakah teks sifer bagi `BOLA`?",
        options: [
          { id: "a", text: "`CPMB`", misconception: "mc-f3-21-substitution" },
          { id: "b", text: "`ANKZ`" },
          { id: "c", text: "`ALOB`", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "`YLOZ`", misconception: "mc-f3-21-reverse" },
        ],
        answer: "b",
        explanation: "Setiap huruf digantikan dengan huruf sebelumnya: `B`→`A`, `O`→`N`, `L`→`K`, `A`→`Z`.",
      },
      {
        id: "f3-2.1.3-ii-q21",
        kind: "input",
        skill: "apply",
        prompt: "Gunakan jadual Caesar Cipher `K = 2` di bawah. Baris atas ialah teks biasa dan baris bawah ialah teks sifer. Sulitkan `RUMAH`.",
        code: "A B C D E F G H I J K L M\nY Z A B C D E F G H I J K\n\nN O P Q R S T U V W X Y Z\nL M N O P Q R S T U V W X",
        accept: ["PSKYF"],
        inputMode: "text",
        placeholder: "5 huruf besar",
        explanation: "Cari setiap huruf pada baris Biasa dan ambil huruf di bawahnya: R→P, U→S, M→K, A→Y, H→F. Teks sifernya `PSKYF`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.3(iii) — Kaedah Sifer: Transposition Cipher (Columnar & Rail Fence)
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.3-iii",
    code: "2.1.3(iii)",
    title: "Transposition Cipher: Columnar & Rail Fence",
    titleMs: "Transposition Cipher: Columnar Transposition & Rail Fence Cipher",
    game: "conversion-sprint",
    objective:
      "Menghasil dan menterjemah mesej menggunakan Columnar Transposition dan Rail Fence Cipher.",
    draw: 10,
    items: [
      {
        id: "f3-2.1.3-iii-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam **Columnar Transposition**, jika perkataan `TIKAR` dipilih sebagai kunci (Contoh 2.6 buku teks), apakah urutan nombor lajur berdasarkan susunan abjad A–Z? (Pisahkan dengan koma, contoh: `2,4,3,1`)",
        accept: ["5,2,3,1,4", "5, 2, 3, 1, 4"],
        placeholder: "Nombor lajur dipisahkan koma...",
        traps: [
          { answer: "1,2,3,4,5", misconception: "mc-f3-21-transposition" },
          { answer: "4,1,2,5,3", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Susun huruf `T-I-K-A-R` mengikut abjad: `A`(1), `I`(2), `K`(3), `R`(4), `T`(5). Maka urutan nombor di bawah `T, I, K, A, R` ialah `5, 2, 3, 1, 4`.",
      },
      {
        id: "f3-2.1.3-iii-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Contoh 2.3 buku teks, suatu teks biasa mempunyai **25 abjad** dan disulitkan menggunakan Columnar Transposition dengan kunci `BOLA` (**4 abjad**). Berapakah bilangan baris jadual yang diperlukan untuk memuatkan mesej tersebut?",
        accept: ["7"],
        inputMode: "numeric",
        placeholder: "Taip bilangan baris...",
        traps: [
          { answer: "6", misconception: "mc-f3-21-transposition" },
          { answer: "6.25", misconception: "mc-f3-21-transposition" },
          { answer: "4", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "`25 ÷ 4 = 6.25`, maka dibundarkan ke atas menjadi `7` baris supaya baki huruf terakhir dapat diisi (dan petak kosong dipenuhi abjad pemenuh).",
      },
      {
        id: "f3-2.1.3-iii-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan perkataan `CERGAS` (6 abjad) menggunakan **Columnar Transposition** dengan kunci `DUA` (`D=2, U=3, A=1` — 3 lajur, 2 baris tepat):\nBaris 1: `C  E  R`\nBaris 2: `G  A  S`\nBaca menegak mengikut urutan lajur 1, 2 dan 3.",
        accept: ["RSCGEA"],
        placeholder: "Taip 6 huruf...",
        traps: [
          { answer: "CGEARS", misconception: "mc-f3-21-transposition" },
          { answer: "CERGAS", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Lajur `1` (`A`): `RS`, Lajur `2` (`D`): `CG`, Lajur `3` (`U`): `EA`. Dicantumkan menjadi `RSCGEA`.",
      },
      {
        id: "f3-2.1.3-iii-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan perkataan `SEKOLAH` menggunakan **Rail Fence Cipher** dengan `kunci = 2` (2 baris zig-zag).",
        accept: ["SKLHEOA"],
        placeholder: "Taip 7 huruf...",
        traps: [
          { answer: "EOASKLH", misconception: "mc-f3-21-transposition" },
          { answer: "HALOKES", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Corak zig-zag 2 baris bagi `S-E-K-O-L-A-H`: Baris 1 mengandungi `S K L H`, Baris 2 mengandungi `E O A`. Dibaca melintang baris demi baris: `SKLHEOA`.",
      },
      {
        id: "f3-2.1.3-iii-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan mesej `KAMI BIJAK` menggunakan **Rail Fence Cipher** dengan `kunci = 2` (ingat: ruang kosong diabaikan!).",
        accept: ["KMBJKAIIA"],
        placeholder: "Taip 9 huruf...",
        traps: [
          { answer: "AIIAKMBJK", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Abaikan ruang kosong → `KAMIBIJAK`. Baris 1: `K M B J K`, Baris 2: `A I I A`. Teks sifer: `KMBJKAIIA`.",
      },
      {
        id: "f3-2.1.3-iii-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyahsulitkan teks sifer `MREAEDK` yang menggunakan **Rail Fence Cipher** dengan `kunci = 2` (7 abjad: 4 di baris atas `M R E A`, 3 di baris bawah `E D K`).",
        accept: ["MERDEKA"],
        placeholder: "Taip 7 huruf...",
        traps: [
          { answer: "MREAEDK", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Baris 1: `M . R . E . A`, Baris 2: `. E . D . K .`. Dibaca secara zig-zag menghasilkan `MERDEKA`.",
      },
      {
        id: "f3-2.1.3-iii-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam **Columnar Transposition**, apakah urutan nombor lajur bagi kata kunci `PINTU` (Contoh 2.4 buku teks)? (Pisahkan dengan koma)",
        accept: ["3,1,2,4,5", "3, 1, 2, 4, 5"],
        placeholder: "Nombor lajur dipisahkan koma...",
        traps: [
          { answer: "1,2,3,4,5", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Susunan abjad bagi `P-I-N-T-U`: `I`=1, `N`=2, `P`=3, `T`=4, `U`=5 → `3, 1, 2, 4, 5`.",
      },
      {
        id: "f3-2.1.3-iii-q08",
        kind: "input",
        skill: "recall",
        prompt:
          "Rail Fence Cipher juga dikenali sebagai `____ cipher` kerana corak pengisiannya turun naik seperti pagar.",
        accept: ["zig-zag", "zigzag", "zig-zag cipher", "zigzag cipher"],
        placeholder: "Taip nama lain...",
        traps: [
          { answer: "shift", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Halaman 43 buku teks menyatakan Rail Fence Cipher juga disebut sebagai zig-zag cipher.",
      },
      {
        id: "f3-2.1.3-iii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan asas antara **Transposition cipher** dengan **Substitution cipher**?",
        options: [
          { id: "a", text: "Transposition cipher mengubah kedudukan abjad tanpa menggantikannya" },
          { id: "b", text: "Transposition cipher menukar semua huruf kepada simbol grafik geometri", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Transposition cipher tidak pernah menggunakan kunci", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Transposition cipher memadamkan separuh daripada huruf teks biasa", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Dalam Transposition cipher, abjad-abjad yang terkandung dalam teks biasa kekal sama, cuma susunan kedudukannya dicampur atau diputar (scrambling).",
      },
      {
        id: "f3-2.1.3-iii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa melakukan **nyahsulit** menggunakan Columnar Transposition (Contoh 2.4), bagaimanakah teks sifer dimasukkan semula ke dalam jadual dan dibaca?",
        options: [
          { id: "a", text: "Diisi menegak mengikut nombor lajur, kemudian dibaca mendatar" },
          { id: "b", text: "Diisi secara mendatar, kemudian dibaca secara menegak lajur demi lajur", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Diisi secara pepenjuru tanpa merujuk kata kunci", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Disongsangkan terus dari belakang ke hadapan", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation:
          "Penyulitan mengisi mendatar dan membaca menegak; nyahsulit menyongsangkan langkah itu dengan mengisi menegak mengikut nombor lajur dan membaca mendatar.",
      },
      {
        id: "f3-2.1.3-iii-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam **Rail Fence Cipher**, apakah yang diwakili oleh nilai kunci (contohnya `kunci = 3`)?",
        options: [
          { id: "a", text: "Bilangan baris pada jadual corak zig-zag" },
          { id: "b", text: "Bilangan lajur jadual", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Bilangan anjakan huruf dalam abjad A–Z", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Bilangan huruf pemenuh `X` di hujung mesej", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Dalam Rail Fence Cipher, nilai kunci merujuk kepada bilangan baris yang digunakan manakala bilangan lajur ialah jumlah abjad mesej.",
      },
      {
        id: "f3-2.1.3-iii-q12",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah yang dilakukan sekiranya terdapat petak kosong pada baris terakhir jadual semasa penyulitan **Columnar Transposition**?",
        options: [
          { id: "a", text: "Diisi dengan abjad pemenuh seperti X, T atau Z" },
          { id: "b", text: "Keseluruhan baris terakhir dipadamkan terus", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Petak kosong dibiarkan dan dilangkau semasa membaca lajur", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Penyulitan dibatalkan kerana tidak sah", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Merujuk Contoh 2.3 halaman 40 buku teks, petak kosong pada baris akhir diisi dengan sebarang abjad pemenuh supaya jadual penuh sebelum dibaca secara menegak.",
      },
      {
        id: "f3-2.1.3-iii-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam Transposition cipher, kedudukan huruf teks biasa diubah tanpa menukar huruf itu. Apakah nama bagi perubahan kedudukan ini?",
        options: [
          { id: "a", text: "Penggantian (substitution)" },
          { id: "b", text: "Penyahpepijatan (debugging)" },
          { id: "c", text: "Pencampuran (scrambling)" },
          { id: "d", text: "Pengesahan (authentication)" },
        ],
        answer: "c",
        explanation: "Perubahan kedudukan huruf dikenali sebagai pemutaran atau pencampuran (scrambling). Penggantian huruf pula berlaku dalam Substitution cipher.",
      },
      {
        id: "f3-2.1.3-iii-q14",
        kind: "input",
        skill: "apply",
        prompt: "Hafiz menyulitkan satu mesej dengan **Columnar Transposition** menggunakan kunci `KOMPUTER`. Berapakah bilangan **lajur** dalam jadualnya?",
        accept: ["8"],
        inputMode: "numeric",
        placeholder: "Taip bilangan lajur...",
        explanation: "Bilangan huruf dalam kunci menentukan bilangan lajur. `KOMPUTER` mempunyai 8 huruf, jadi jadualnya mempunyai 8 lajur.",
      },
      {
        id: "f3-2.1.3-iii-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Nurul menerima teks sifer **Columnar Transposition** yang mempunyai 20 huruf berserta kunci `RAJIN`. Bagaimanakah dia menentukan bilangan lajur jadual untuk nyahsulit?",
        options: [
          { id: "a", text: "Mengira huruf dalam kunci, iaitu 5" },
          { id: "b", text: "Mengira huruf dalam teks sifer, iaitu 20", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Membahagi 20 dengan 5, iaitu 4", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Meneka nombor hingga mesej dapat dibaca" },
        ],
        answer: "a",
        explanation: "Penerima mengira huruf dalam perkataan kunci. `RAJIN` mempunyai 5 huruf, jadi jadual mempunyai 5 lajur, manakala `20 ÷ 5 = 4` ialah bilangan baris.",
      },
      {
        id: "f3-2.1.3-iii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Anda menerima teks sifer **Rail Fence Cipher** `MNANAADKNIKIT` dengan kunci = 3. Berapakah bilangan **lajur** jadual yang perlu dibina untuk nyahsulit?",
        accept: ["13"],
        inputMode: "numeric",
        placeholder: "Taip bilangan lajur...",
        traps: [
          { answer: "3", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Bilangan lajur sama dengan jumlah huruf dalam teks sifer, iaitu 13. Kunci 3 pula ialah bilangan baris.",
      },
      {
        id: "f3-2.1.3-iii-q17",
        kind: "input",
        skill: "apply",
        prompt: "Sulitkan `PASAR MALAM` dengan **Columnar Transposition**. Dua petak kosong telah diisi dengan `X`.\nKunci: `L I M A` (nombor lajur `3 2 4 1`)\nBaris pertama: `P A S A`\nBaris kedua: `R M A L`\nBaris ketiga: `A M X X`\nTaip teks sifer yang dibaca dari atas ke bawah, bermula dengan lajur 1.",
        accept: ["ALXAMMPRASAX", "ALX AMM PRA SAX"],
        placeholder: "Taip 12 huruf...",
        traps: [
          { answer: "PRAAMMSAXALX", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Lajur 1 ialah `ALX`, lajur 2 `AMM`, lajur 3 `PRA` dan lajur 4 `SAX`. Gabungkan mengikut nombor lajur.",
      },
      {
        id: "f3-2.1.3-iii-q18",
        kind: "input",
        skill: "apply",
        prompt: "Nyahsulitkan `NRABGAUAY` yang disulitkan dengan **Columnar Transposition**. Kunci `S U P` memberikan nombor lajur `2 3 1`, dan jadualnya mempunyai 3 baris.",
        accept: ["BUNGARAYA", "BUNGA RAYA"],
        placeholder: "Taip teks biasa...",
        traps: [
          { answer: "NBURGAAAY", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Lajur 1 (di bawah `P`) diisi `NRA`, lajur 2 (di bawah `S`) `BGA` dan lajur 3 (di bawah `U`) `UAY`. Baca mendatar: `BUN`, `GAR`, `AYA`.",
      },
      {
        id: "f3-2.1.3-iii-q19",
        kind: "input",
        skill: "apply",
        prompt: "Sulitkan `DATANG PETANG` dengan **Rail Fence Cipher**, kunci = 3. Ruang kosong diabaikan.\nBaris pertama corak zig-zag: `D . . . N . . . T . . .`",
        accept: ["DNTAAGEAGTPN", "DNT AAGEAG TPN"],
        placeholder: "Taip 12 huruf...",
        traps: [
          { answer: "DTNPTNAAGEAG", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Baris pertama ialah `DNT`, baris kedua `AAGEAG` dan baris ketiga `TPN`. Gabungkan baris demi baris.",
      },
      {
        id: "f3-2.1.3-iii-q20",
        kind: "input",
        skill: "apply",
        prompt: "Perkataan `JOHAN` dipilih sebagai kunci **Columnar Transposition**. Nomborkan lajurnya mengikut urutan abjad A hingga Z. (Pisahkan dengan koma, dari kiri ke kanan)",
        accept: ["3,5,2,1,4", "3, 5, 2, 1, 4", "3 5 2 1 4", "35214"],
        placeholder: "Taip lima nombor...",
        traps: [
          { answer: "1,2,3,4,5", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Mengikut abjad: `A`=1, `H`=2, `J`=3, `N`=4, `O`=5. Maka `J O H A N` menjadi `3,5,2,1,4`.",
      },
      {
        id: "f3-2.1.3-iii-q21",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teks biasa `RIMAU` disulitkan dengan satu **Transposition cipher**. Teks sifer manakah yang mungkin terhasil?",
        options: [
          { id: "a", text: "`OFJXR`", misconception: "mc-f3-21-substitution" },
          { id: "b", text: "`IRNZF`", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "`RIMBA`" },
          { id: "d", text: "`RMUIA`" },
        ],
        answer: "d",
        explanation: "Transposition cipher hanya mengubah kedudukan huruf. Hanya `RMUIA` mengandungi huruf yang sama dengan `RIMAU`, iaitu R, I, M, A dan U.",
      },
      {
        id: "f3-2.1.3-iii-q22",
        kind: "match",
        skill: "apply",
        prompt: "Setiap perkataan disulitkan dengan **Rail Fence Cipher**, kunci = 2. Padankan perkataan dengan teks sifernya.",
        pairs: [
          { id: "p1", left: "BUKU", right: "BKUU" },
          { id: "p2", left: "PENA", right: "PNEA" },
          { id: "p3", left: "MEJA", right: "MJEA" },
          { id: "p4", left: "KOTA", right: "KTOA" },
        ],
        explanation: "Huruf ke-1 dan ke-3 berada pada baris atas, huruf ke-2 dan ke-4 pada baris bawah. Baca baris atas dahulu, kemudian baris bawah.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.4 — Membanding Kaedah Sifer
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.4",
    code: "2.1.4",
    title: "Membanding Beza Kaedah Sifer",
    titleMs: "Membanding Beza Kaedah Sifer",
    game: "odd-one-out",
    objective:
      "Membanding beza kekuatan, kelemahan dan penggunaan kunci bagi Reverse cipher, Caesar Cipher, Pigpen Cipher, Rail Fence Cipher dan Columnar Transposition.",
    draw: 10,
    items: [
      {
        id: "f3-2.1.4-q01",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA kaedah sifer yang **menggunakan kunci** semasa proses penyulitan dan nyahsulit mengikut jadual perbandingan halaman 46–47 buku teks.",
        options: [
          { id: "a", text: "Caesar Cipher" },
          { id: "b", text: "Reverse cipher", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "Rail Fence Cipher" },
          { id: "d", text: "Columnar Transposition" },
        ],
        answer: ["a", "c", "d"],
        explanation:
          "Caesar Cipher, Pigpen Cipher, Rail Fence Cipher dan Columnar Transposition menggunakan kunci, manakala Reverse cipher TIDAK menggunakan kunci.",
      },
      {
        id: "f3-2.1.4-q02",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA kaedah sifer yang menyaksikan **abjad-abjad dalam teks sifer masih terdiri daripada abjad-abjad asal dalam teks biasa**.",
        options: [
          { id: "a", text: "Rail Fence Cipher" },
          { id: "b", text: "Columnar Transposition" },
          { id: "c", text: "Pigpen Cipher", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Caesar Cipher", misconception: "mc-f3-21-substitution" },
        ],
        answer: ["a", "b"],
        explanation:
          "Merujuk halaman 47 buku teks, kelemahan Rail Fence Cipher dan Columnar Transposition ialah abjad dalam teks sifer terdiri daripada abjad teks biasa (hanya kedudukan berubah).",
      },
      {
        id: "f3-2.1.4-q03",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA pernyataan yang merupakan **kelemahan** bagi Caesar Cipher atau Pigpen Cipher.",
        options: [
          { id: "a", text: "Dalam Caesar Cipher, kaedah cuba-jaya (25 kemungkinan anjakan) boleh digunakan untuk meramal nilai kunci" },
          { id: "b", text: "Dalam Pigpen Cipher, mesej mudah dinyahsulit jika pihak lain mengetahui jadual perwakilan simbol" },
          { id: "c", text: "Kedua-duanya mustahil dinyahsulit oleh manusia tanpa superkomputer", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Kedua-duanya tidak boleh menyulitkan perkataan bahasa Melayu", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: ["a", "b"],
        explanation:
          "Kunci anjakan Caesar terhad (boleh diteka secara cuba-jaya), manakala simbol Pigpen mudah dibaca sebaik sahaja corak gridnya dikenali.",
      },
      {
        id: "f3-2.1.4-q04",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA pernyataan yang menerangkan **kekuatan** Columnar Transposition mengikut halaman 47 buku teks.",
        options: [
          { id: "a", text: "Menggunakan kata kunci rahsia" },
          { id: "b", text: "Nombor susunan pada lajur berdasarkan kata kunci sukar diramal oleh penceroboh" },
          { id: "c", text: "Tidak memerlukan sebarang jadual atau pengiraan baris", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Boleh terus dibaca dari belakang ke hadapan tanpa kunci", misconception: "mc-f3-21-reverse" },
        ],
        answer: ["a", "b"],
        explanation:
          "Kekuatan Columnar Transposition terletak pada kerahsiaan kata kunci yang menentukan bilangan lajur serta urutan nombor bacaan menegak yang sukar diramal.",
      },
      {
        id: "f3-2.1.4-q05",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA kaedah sifer yang dikelaskan di bawah keluarga **Substitution cipher**.",
        options: [
          { id: "a", text: "Caesar Cipher" },
          { id: "b", text: "Pigpen Cipher" },
          { id: "c", text: "Rail Fence Cipher", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Columnar Transposition", misconception: "mc-f3-21-transposition" },
        ],
        answer: ["a", "b"],
        explanation:
          "Caesar Cipher dan Pigpen Cipher ialah Substitution cipher, manakala Rail Fence dan Columnar ialah Transposition cipher.",
      },
      {
        id: "f3-2.1.4-q06",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA sebab mengapa seorang pengirim perlu membandingkan kekuatan dan kelemahan kaedah sifer sebelum menghantar mesej sulit (buku teks hlm. 45 hingga 50).",
        options: [
          { id: "a", text: "Memastikan mesej sulit yang dihantar selamat dan tidak mudah diceroboh" },
          { id: "b", text: "Memastikan mesej sulit tersebut boleh dinyahsulit semula dengan betul oleh penerima" },
          { id: "c", text: "Menyesuaikan kerumitan sifer dengan tahap kerahsiaan dan masa yang ada" },
          { id: "d", text: "Menukar saiz fon teks biasa supaya kelihatan berwarna-warni", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Perbandingan kaedah sifer menyeimbangkan tahap keselamatan daripada pencerobohan, keupayaan nyahsulit penerima serta kekangan masa.",
      },
      {
        id: "f3-2.1.4-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara lima kaedah sifer yang dibandingkan dalam Contoh 2.6 buku teks, yang manakah **paling lemah** tahap keselamatannya?",
        options: [
          { id: "a", text: "Reverse cipher, kerana tidak menggunakan kunci" },
          { id: "b", text: "Columnar Transposition, kerana menggunakan kata kunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Rail Fence Cipher, kerana bilangan baris sukar diramal", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Caesar Cipher, kerana menggunakan anjakan kunci", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Reverse cipher paling lemah kerana ketiadaan kunci membolehkan sesiapa sahaja menyongsangkan teks sifer dengan mudah.",
      },
      {
        id: "f3-2.1.4-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara lima kaedah sifer klasik yang dipelajari, yang manakah **paling kuat** dan paling sukar dinyahsulit tanpa mengetahui kuncinya?",
        options: [
          { id: "a", text: "Columnar Transposition, kerana kata kuncinya sukar diramal" },
          { id: "b", text: "Reverse cipher perkataan, kerana setiap perkataan diterbalikkan", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Pigpen Cipher, kerana abjad ditukar kepada simbol grafik", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Caesar Cipher, kerana setiap abjad dianjak mengikut kunci K", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 46–50 buku teks, Columnar Transposition paling rumit untuk diceroboh kerana kedua-dua bilangan lajur dan susunan nombor lajur bergantung pada kata kunci rahsia.",
      },
      {
        id: "f3-2.1.4-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kunci bagi **Caesar Cipher** lebih mudah dipecahkan melalui kaedah cuba-jaya berbanding kata kunci **Columnar Transposition**?",
        options: [
          { id: "a", text: "Kerana anjakan Caesar hanya mempunyai 25 kemungkinan kunci" },
          { id: "b", text: "Kerana Caesar Cipher tidak mempunyai kunci langsung", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Kerana Caesar Cipher mengekalkan kedudukan huruf yang sama", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Kerana Columnar Transposition hanya mempunyai 2 kunci sahaja", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Abjad Rumi mempunyai 26 huruf, maka penceroboh hanya perlu menguji maksimum 25 anjakan untuk membaca teks biasa Caesar Cipher.",
      },
      {
        id: "f3-2.1.4-q21",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap ciri kepada kaedah sifer yang betul.",
        buckets: [
          { id: "b1", label: "Reverse Cipher" },
          { id: "b2", label: "Rail Fence Cipher" },
        ],
        cards: [
          { id: "c1", text: "Huruf A hingga Z disongsangkan, jadi A menjadi Z", bucket: "b1" },
          { id: "c2", text: "Mesej ditulis dari belakang ke hadapan", bucket: "b1" },
          { id: "c3", text: "Huruf mesej ditulis dalam corak zig-zag", bucket: "b2" },
          { id: "c4", text: "Kuncinya ialah bilangan baris", bucket: "b2" },
        ],
        explanation: "Reverse Cipher hanya menyongsangkan susunan. Rail Fence Cipher memerlukan kunci, iaitu bilangan baris, jadi ia lebih sukar diteka.",
      },
      {
        id: "f3-2.1.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan utama kaedah **Reverse cipher** walaupun tahap keselamatannya rendah?",
        options: [
          { id: "a", text: "Mudah dan cepat digunakan" },
          { id: "b", text: "Sesuai melindungi transaksi kewangan bank pusat", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Tidak boleh dinyahsulit oleh sesiapa pun", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "Menggunakan dua kunci awam dan persendirian", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Kekuatan Reverse cipher ialah ia mudah dan cepat digunakan, jadi ia sesuai apabila masa terhad dan tahap kerahsiaan rendah. Kelemahannya, ia tidak menggunakan kunci, maka mesejnya mudah dinyahsulit.",
      },
      {
        id: "f3-2.1.4-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Tiga kaedah sifer menggunakan kunci nombor atau perkataan, manakala SATU kaedah menggunakan garis sempadan grid geometri sebagai kunci. Manakah yang berbeza itu?",
        options: [
          { id: "a", text: "Pigpen Cipher" },
          { id: "b", text: "Caesar Cipher", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Rail Fence Cipher", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Columnar Transposition", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Pigpen Cipher menggunakan kunci berbentuk garis sempadan grid simbol geometri, berbeza daripada kunci nombor (Caesar, Rail Fence) atau perkataan (Columnar).",
      },
      {
        id: "f3-2.1.4-q13",
        kind: "multi",
        skill: "analyse",
        prompt: "Pilih SEMUA pernyataan yang betul tentang **Rail Fence Cipher**.",
        options: [
          { id: "a", text: "Menggunakan kunci, iaitu bilangan baris" },
          { id: "b", text: "Huruf teks sifernya sama dengan huruf teks biasa" },
          { id: "c", text: "Setiap huruf digantikan dengan simbol geometri", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Mesej ditulis terbalik tanpa menggunakan kunci", misconception: "mc-f3-21-reverse" },
          { id: "e", text: "Bilangan barisnya sukar diramal" },
        ],
        answer: ["a", "b", "e"],
        explanation: "Rail Fence Cipher menyusun semula huruf dalam corak zig-zag. Kuncinya ialah bilangan baris, dan huruf teks biasa masih kelihatan dalam teks sifer.",
      },
      {
        id: "f3-2.1.4-q14",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA pernyataan yang merupakan **kekuatan** Caesar Cipher.",
        options: [
          { id: "a", text: "Penyulitannya menggunakan kunci" },
          { id: "b", text: "Huruf teks biasa digantikan dengan huruf lain" },
          { id: "c", text: "Bilangan barisnya sukar diramal", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Huruf teks biasa digantikan dengan simbol", misconception: "mc-f3-21-substitution" },
          { id: "e", text: "Nombor pada lajurnya sukar diramal", misconception: "mc-f3-21-transposition" },
        ],
        answer: ["a", "b"],
        explanation: "Caesar Cipher memakai kunci dan menggantikan huruf dengan huruf lain. Lajur dan baris berkaitan dengan Transposition cipher, manakala simbol berkaitan dengan Pigpen Cipher.",
      },
      {
        id: "f3-2.1.4-q15",
        kind: "multi",
        skill: "analyse",
        prompt: "Pilih SEMUA ciri yang **dikongsi** oleh Caesar Cipher dan Columnar Transposition.",
        options: [
          { id: "a", text: "Kedua-duanya menggunakan kunci" },
          { id: "b", text: "Kedua-duanya mengisi huruf ke dalam jadual berlajur", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Kedua-duanya ialah sifer klasik" },
          { id: "d", text: "Kedua-duanya menggantikan huruf dengan huruf lain", misconception: "mc-f3-21-transposition" },
          { id: "e", text: "Penghantar dan penerima memakai kunci yang sama" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Kedua-duanya ialah sifer klasik berkunci simetri. Hanya Caesar Cipher menggantikan huruf, dan hanya Columnar Transposition mengisi huruf ke dalam jadual berlajur.",
      },
      {
        id: "f3-2.1.4-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Abu menulis diari dengan **Pigpen Cipher**. Adiknya terjumpa jadual simbol yang dilukis oleh Abu. Mengapakah diari itu tidak lagi selamat?",
        options: [
          { id: "a", text: "Simbol geometri bertukar menjadi huruf apabila disimpan terlalu lama" },
          { id: "b", text: "Adiknya boleh mencuba setiap nilai anjakan K satu demi satu", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Mesej mudah dinyahsulit apabila perwakilan simbol diketahui" },
          { id: "d", text: "Adiknya boleh menyongsangkan simbol dari belakang ke depan", misconception: "mc-f3-21-reverse" },
        ],
        answer: "c",
        explanation: "Kelemahan Pigpen Cipher ialah mesejnya mudah dinyahsulit jika seseorang mengetahui huruf yang diwakili oleh setiap simbol.",
      },
      {
        id: "f3-2.1.4-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Mei tidak tahu kuncinya, tetapi dia mencuba `K = 1`, `K = 2`, `K = 3` dan seterusnya sehingga mesej dapat dibaca. Kelemahan kaedah sifer manakah yang digunakannya?",
        options: [
          { id: "a", text: "Columnar Transposition", misconception: "mc-f3-21-transposition" },
          { id: "b", text: "Caesar Cipher" },
          { id: "c", text: "Pigpen Cipher", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Reverse cipher", misconception: "mc-f3-21-reverse" },
        ],
        answer: "b",
        explanation: "Nilai kunci Caesar Cipher boleh diramal dengan kaedah cuba-jaya kerana K ialah bilangan anjakan abjad.",
      },
      {
        id: "f3-2.1.4-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang murid terjumpa nota `ASAIB TAPMET` dan terus dapat membacanya. Kelemahan Reverse cipher manakah ditunjukkan?",
        options: [
          { id: "a", text: "Bilangan baris jadualnya mudah diramal oleh orang lain" },
          { id: "b", text: "Jadual simbolnya mudah dijumpai di dalam buku" },
          { id: "c", text: "Nilai anjakan abjadnya terlalu kecil untuk mesej itu" },
          { id: "d", text: "Mesej dapat dibaca dengan hanya menyongsangkannya" },
        ],
        answer: "d",
        explanation: "Nota itu ialah `TEMPAT BIASA` yang ditulis dari belakang. Reverse cipher mudah dinyahsulit kerana mesejnya hanya perlu disongsangkan.",
      },
      {
        id: "f3-2.1.4-q19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Kaedah sifer X menggunakan perkataan sebagai kunci. Nombor lajurnya sukar diramal, tetapi huruf teks sifernya sama dengan huruf teks biasa. Apakah kaedah X?",
        options: [
          { id: "a", text: "Columnar Transposition" },
          { id: "b", text: "Rail Fence Cipher", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Caesar Cipher", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Pigpen Cipher", misconception: "mc-f3-21-substitution" },
        ],
        answer: "a",
        explanation: "Lajur yang dinombor berdasarkan perkataan kunci ialah ciri Columnar Transposition. Rail Fence Cipher pula memakai bilangan baris sebagai kunci.",
      },
      {
        id: "f3-2.1.4-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teks sifer `HTNUA` mengandungi semua huruf `HUTAN`. Pasangan kaedah manakah mempunyai kelemahan ini?",
        options: [
          { id: "a", text: "Caesar Cipher dan Pigpen Cipher", misconception: "mc-f3-21-transposition" },
          { id: "b", text: "Rail Fence Cipher dan Columnar Transposition" },
          { id: "c", text: "Caesar Cipher dan Rail Fence Cipher", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Pigpen Cipher dan Columnar Transposition", misconception: "mc-f3-21-transposition" },
        ],
        answer: "b",
        explanation: "Kedua-dua Transposition cipher hanya mengubah kedudukan huruf. Oleh itu, huruf teks biasa masih terdapat dalam teks sifer.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.5 — Pemilihan Kaedah Sifer Terbaik
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.5",
    code: "2.1.5",
    title: "Pemilihan Kaedah Sifer Terbaik",
    titleMs: "Pemilihan Kaedah Sifer Terbaik",
    game: "group-sort",
    objective:
      "Memilih kaedah sifer terbaik berdasarkan situasi, masa dan tahap kerahsiaan mesej (rendah, sederhana atau tinggi).",
    draw: 8,
    items: [
      {
        id: "f3-2.1.5-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk halaman 48–50 buku teks, asingkan kaedah sifer berikut mengikut kesesuaian **Tahap Kerahsiaan Mesej**.",
        buckets: [
          { id: "rendah", label: "Tahap Kerahsiaan Rendah" },
          { id: "tinggi", label: "Tahap Kerahsiaan Sederhana & Tinggi" },
        ],
        cards: [
          { id: "c1", text: "Reverse cipher (tanpa kunci, pantas)", bucket: "rendah", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Pigpen Cipher (simbol mudah)", bucket: "rendah", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Caesar Cipher (berkunci anjakan)", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Rail Fence Cipher (berkunci baris)", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
          { id: "c5", text: "Columnar Transposition (berkunci perkataan, paling rumit)", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Mesej berkerahsiaan rendah sesuai menggunakan Reverse atau Pigpen Cipher, manakala kerahsiaan sederhana dan tinggi memerlukan sifer berkunci (Caesar, Rail Fence atau Columnar Transposition).",
      },
      {
        id: "f3-2.1.5-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan setiap situasi komunikasi berikut kepada **Tahap Kerahsiaan Rendah**, **Sederhana** atau **Tinggi** (Contoh 2.7, 2.8 dan 2.9 buku teks).",
        buckets: [
          { id: "rendah", label: "Kerahsiaan Rendah" },
          { id: "sederhana", label: "Kerahsiaan Sederhana" },
          { id: "tinggi", label: "Kerahsiaan Tinggi" },
        ],
        cards: [
          { id: "c1", text: "Salim menghantar nota masa ulang kaji petang ini kepada rakan sekelas", bucket: "rendah", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Pesanan ringkas menu makanan tengah hari antara adik-beradik", bucket: "rendah", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Cikgu Faizal menyulitkan nama fail senarai pengawas terpilih sebelum hari perhimpunan", bucket: "sederhana", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Pegawai bank menghantar status pendapatan suku tahunan kepada ibu pejabat bank", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
          { id: "c5", text: "Seorang pegawai menghantar maklumat yang diklasifikasikan sebagai terlalu sulit", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Nota ulang kaji harian berkerahsiaan rendah, nama fail pengawas berkerahsiaan sederhana, manakala status pendapatan bank dan maklumat yang terlalu sulit berkerahsiaan tinggi.",
      },
      {
        id: "f3-2.1.5-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan pertimbangan pemilihan kaedah sifer berikut sama ada menyokong pemilihan **Reverse Cipher** atau **Columnar Transposition**.",
        buckets: [
          { id: "rev", label: "Pilih Reverse Cipher" },
          { id: "col", label: "Pilih Columnar Transposition" },
        ],
        cards: [
          { id: "c1", text: "Masa menyulit dan menyahsulit sangat singkat di dalam kelas", bucket: "rev", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Maklumat kurang penting jika diketahui orang lain", bucket: "rev", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Maklumat amat sulit dan tidak boleh bocor kepada pihak ketiga", bucket: "col", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Mempunyai masa yang mencukupi untuk membina jadual kunci dan menyahsulit", bucket: "col", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Pemilihan sifer terbaik bergantung pada dua faktor utama dalam Contoh 2.7–2.9: tahap kerahsiaan mesej dan tempoh masa yang diperuntukkan.",
      },
      {
        id: "f3-2.1.5-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri keselamatan berikut kepada **Kaedah Sifer Berkunci** atau **Kaedah Sifer Tanpa Kunci**.",
        buckets: [
          { id: "berkunci", label: "Sifer Berkunci" },
          { id: "tanpa", label: "Sifer Tanpa Kunci" },
        ],
        cards: [
          { id: "c1", text: "Sukar dinyahsulit oleh penceroboh walaupun kaedah sifernya diketahui", bucket: "berkunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Sesuai untuk melindungi maklumat sulit organisasi", bucket: "berkunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Sesiapa yang mengecam corak songsangannya boleh terus membaca mesej", bucket: "tanpa", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Hanya sesuai untuk mesej santai berkerahsiaan rendah", bucket: "tanpa", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Halaman 50 menegaskan kaedah sifer berkunci lebih selamat dan sukar diceroboh berbanding sifer tanpa kunci.",
      },
      {
        id: "f3-2.1.5-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Padankan cadangan kaedah sifer terbaik bagi setiap senario berikut.",
        buckets: [
          { id: "mudah", label: "Reverse / Pigpen Cipher" },
          { id: "kuat", label: "Columnar Transposition" },
        ],
        cards: [
          { id: "c1", text: "Permainan teka-teki harta karun semasa perkhemahan pengakap", bucket: "mudah", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Ucapan tahniah hari lahir kepada sahabat", bucket: "mudah", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Penghantaran kertas soalan peperiksaan akhir tahun kepada ketua panitia", bucket: "kuat", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Penyimpanan kod akses pelayan pangkalan data sekolah", bucket: "kuat", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Kertas peperiksaan dan kod akses pelayan mempunyai tahap kerahsiaan tinggi yang memerlukan Columnar Transposition, manakala aktiviti santai memadai dengan Reverse/Pigpen.",
      },
      {
        id: "f3-2.1.5-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 2.7 buku teks, mengapakah Salim dan Hock Chuan memilih **Reverse cipher** untuk menetapkan tempat dan masa mengulang kaji di dalam kelas?",
        options: [
          { id: "a", text: "Kerana tahap kerahsiaan mesej rendah dan penyulitan/nyahsulit perlu dilakukan dengan cepat tanpa kunci" },
          { id: "b", text: "Kerana Reverse cipher ialah kaedah paling mustahil dipecahkan di dunia", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Kerana Reverse cipher menggunakan kunci persendirian 256-bit", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Kerana mereka perlu membina jadual lima lajur", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Masa di dalam kelas adalah singkat dan maklumat masa ulang kaji berkerahsiaan rendah, menjadikan Reverse cipher pilihan paling praktikal.",
      },
      {
        id: "f3-2.1.5-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 2.9 buku teks, pegawai cawangan bank ingin menghantar laporan pendapatan suku tahunan yang amat sulit kepada bank induk. Kaedah sifer klasik manakah paling disarankan?",
        options: [
          { id: "a", text: "Columnar Transposition dengan kata kunci rahsia" },
          { id: "b", text: "Reverse cipher seluruh mesej tanpa kunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Menghantar teks biasa tanpa sebarang penyulitan", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Menulis huruf besar sahaja", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Bagi maklumat berkerahsiaan tinggi, Columnar Transposition dipilih kerana struktur kunci lajurnya paling rumit diceroboh.",
      },
      {
        id: "f3-2.1.5-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang perlu dinilai dahulu oleh pengirim sebelum memilih kaedah sifer?",
        options: [
          { id: "a", text: "Tahap kerahsiaan mesej dan situasi penggunaannya" },
          { id: "b", text: "Jenis komputer yang digunakan oleh penerima", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Bahasa yang digunakan dalam mesej", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Bilangan perkataan dalam mesej sahaja", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation: "Mesej yang sangat rahsia memerlukan sifer yang lebih kuat. Situasi, seperti masa yang singkat, juga mempengaruhi pilihan.",
      },
      {
        id: "f3-2.1.5-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Aktiviti 2.5, Puan Aminah menyimpan senarai semua kata laluan Wi-Fi sekolah di dalam satu fail. Mengapakah **Pigpen Cipher** KURANG sesuai untuk tujuan ini?",
        options: [
          { id: "a", text: "Kerana corak simbol Pigpen mudah dikenali dan dinyahsulit" },
          { id: "b", text: "Kerana Pigpen Cipher memerlukan sambungan satelit", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Kerana kata laluan Wi-Fi berkerahsiaan rendah dan tidak perlu dilindungi", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Kerana Pigpen Cipher memadamkan fail asal", misconception: "mc-f3-21-substitution" },
        ],
        answer: "a",
        explanation:
          "Kata laluan rangkaian mempunyai tahap kerahsiaan tinggi; Pigpen Cipher mudah dipecahkan sebaik sahaja perwakilan simbolnya diketahui.",
      },
      {
        id: "f3-2.1.5-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Cikgu Faizal menggunakan Caesar Cipher untuk menyulitkan nama fail senarai pengawas terpilih (Contoh 2.8). Apakah langkah tambahan yang wajib dijaga oleh Cikgu Faizal?",
        options: [
          { id: "a", text: "Merahsiakan nilai kunci K daripada orang lain" },
          { id: "b", text: "Menampal nilai kunci K pada papan kenyataan murid", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Menggunakan kunci K = 0 supaya huruf tidak berubah", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Memadamkan nama pengawas daripada komputer", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Sebagai sifer kunci simetri, keselamatan Caesar Cipher bergantung pada kerahsiaan kunci K antara pihak yang berhak sahaja.",
      },
      {
        id: "f3-2.1.5-q11",
        kind: "mcq",
        skill: "apply",
        prompt: "Dua orang sahabat mahu menyulitkan masa bermain catur. Mesej itu kurang penting dan mesti ditulis dengan cepat sebelum kelas bermula. Kaedah manakah paling sesuai?",
        options: [
          { id: "a", text: "Columnar Transposition", misconception: "mc-f3-21-pemilihan" },
          { id: "b", text: "Rail Fence Cipher", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Reverse cipher" },
          { id: "d", text: "Caesar Cipher", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "c",
        explanation: "Tahap kerahsiaan mesej ini rendah dan masanya singkat. Reverse cipher mudah dilakukan tanpa kunci.",
      },
      {
        id: "f3-2.1.5-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Setiausaha kelab mahu menyulitkan nama fail yang mengandungi senarai pemenang sebelum majlis penutup. Tahap kerahsiaannya **sederhana**. Pilihan manakah paling sesuai?",
        options: [
          { id: "a", text: "Caesar Cipher, kerana kaedah ini memerlukan kunci" },
          { id: "b", text: "Reverse cipher, kerana kaedah ini tidak memakai kunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Teks biasa, kerana hanya nama fail yang dihantar" },
          { id: "d", text: "Pseudokod, kerana ahli kelab boleh membacanya" },
        ],
        answer: "a",
        explanation: "Bagi kerahsiaan sederhana, kaedah berkunci seperti Caesar Cipher atau Rail Fence Cipher sesuai digunakan.",
      },
      {
        id: "f3-2.1.5-q13",
        kind: "sort",
        skill: "analyse",
        prompt: "Empat orang murid memilih kaedah sifer. Asingkan setiap pilihan kepada Sesuai atau Kurang sesuai.",
        buckets: [
          { id: "ya", label: "Sesuai" },
          { id: "tidak", label: "Kurang sesuai" },
        ],
        cards: [
          { id: "c1", text: "Kerahsiaan rendah: Pigpen Cipher", bucket: "ya", misconception: "mc-f3-21-pemilihan" },
          { id: "c2", text: "Kerahsiaan tinggi: Reverse cipher", bucket: "tidak", misconception: "mc-f3-21-pemilihan" },
          { id: "c3", text: "Kerahsiaan rendah: Reverse cipher", bucket: "ya", misconception: "mc-f3-21-pemilihan" },
          { id: "c4", text: "Kerahsiaan tinggi: Columnar Transposition", bucket: "ya", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation: "Reverse cipher dan Pigpen Cipher sesuai untuk kerahsiaan rendah. Mesej berkerahsiaan tinggi memerlukan kaedah yang lebih sukar diceroboh seperti Columnar Transposition.",
      },
      {
        id: "f3-2.1.5-q18",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap perkara: adakah ia perlu dipertimbangkan semasa memilih kaedah sifer?",
        buckets: [
          { id: "b1", label: "Perlu dipertimbangkan" },
          { id: "b2", label: "Tidak perlu dipertimbangkan" },
        ],
        cards: [
          { id: "c1", text: "Masa yang ada untuk menyulitkan mesej", bucket: "b1" },
          { id: "c2", text: "Tahap kerahsiaan mesej", bucket: "b1" },
          { id: "c3", text: "Kekuatan dan kelemahan kaedah sifer", bucket: "b1" },
          { id: "c4", text: "Jenis fon yang digunakan untuk menaip mesej", bucket: "b2" },
          { id: "c5", text: "Umur penerima mesej", bucket: "b2" },
        ],
        explanation: "Pemilihan sifer bergantung pada kerahsiaan mesej, masa yang ada, serta kekuatan dan kelemahan kaedah itu. Fon dan umur penerima tidak mengubah keselamatan mesej.",
      },
      {
        id: "f3-2.1.5-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sebuah syarikat mahu menghantar formula rahsia produknya kepada kilang. Mengapakah Columnar Transposition lebih sesuai daripada Reverse cipher?",
        options: [
          { id: "a", text: "Kaedah ini lebih cepat ditulis tanpa jadual" },
          { id: "b", text: "Kaedah ini membolehkan sesiapa sahaja membacanya" },
          { id: "c", text: "Kaedah ini menukarkan formula kepada gambar" },
          { id: "d", text: "Kaedah ini berkunci dan rumit untuk dinyahsulit" },
        ],
        answer: "d",
        explanation: "Mesej berkerahsiaan tinggi memerlukan kaedah yang berkunci dan rumit untuk dinyahsulit supaya sukar diceroboh oleh pihak lain.",
      },
      {
        id: "f3-2.1.5-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Cikgu Aida perlu menghantar tiga mesej: jadual gotong-royong, nama fail senarai pengawas dan laporan kewangan sulit. Apakah cara terbaik memilih kaedah sifer?",
        options: [
          { id: "a", text: "Memakai Reverse cipher untuk ketiga-tiga mesej itu", misconception: "mc-f3-21-pemilihan" },
          { id: "b", text: "Memilih kaedah mengikut panjang nama penerima mesej" },
          { id: "c", text: "Memilih kaedah mengikut tahap kerahsiaan setiap mesej" },
          { id: "d", text: "Menghantar ketiga-tiga mesej sebagai teks biasa sahaja" },
        ],
        answer: "c",
        explanation: "Setiap mesej mempunyai tahap kerahsiaan yang berlainan. Pengirim memilih kaedah sifer mengikut tahap kerahsiaan mesej itu.",
      },
      {
        id: "f3-2.1.5-q19",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap kaedah sifer dengan keterangannya.",
        pairs: [
          { id: "p1", left: "Reverse cipher", right: "Pantas dan tidak memerlukan kunci" },
          { id: "p2", left: "Caesar Cipher", right: "Kuncinya ialah nombor anjakan huruf" },
          { id: "p3", left: "Columnar Transposition", right: "Kuncinya boleh berupa satu perkataan" },
          { id: "p4", left: "Pigpen Cipher", right: "Huruf diganti dengan simbol" },
        ],
        explanation: "Reverse cipher sesuai untuk mesej yang kurang penting. Kaedah yang memerlukan kunci lebih sesuai untuk mesej yang lebih rahsia.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1.6 — Kaedah Sifer dalam Penyelesaian Masalah
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1.6",
    code: "2.1.6",
    title: "Mencipta Kaedah Sifer Penyelesaian Masalah",
    titleMs: "Kaedah Sifer dalam Penyelesaian Masalah",
    game: "code-complete",
    objective:
      "Menghasilkan dan menilai kaedah sifer baharu bagi menyelesaikan masalah keselamatan data dalam kehidupan seharian.",
    draw: 9,
    items: [
      {
        id: "f3-2.1.6-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam kaedah sifer baharu Safri (Contoh 2.10), setiap baris kunci menghasilkan **4 simbol putaran** (`0°, 90°, 180°, 270°`) bagi 6 kunci (`6 × 4 = 24` abjad: `A` hingga `X`). Berapakah baki abjad terakhir yang diwakili secara khas?",
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Taip bilangan abjad...",
        traps: [
          { answer: "4", misconception: "mc-f3-21-substitution" },
          { answer: "0", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Daripada 26 abjad Rumi, 24 abjad (`A–X`) menggunakan gabungan putaran 6 kunci, meninggalkan `2` abjad terakhir iaitu `Y` dan `Z`.",
      },
      {
        id: "f3-2.1.6-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Anda mencipta satu kaedah sifer nombor mudah: setiap huruf ditukar kepada kedudukannya dalam abjad (`A=1, B=2, ..., Z=26`) kemudian ditambah kunci `K = 10`. Apakah kod sifer bagi perkataan `AKU`? (Pisahkan setiap nombor dengan tanda sengkang `-`)",
        accept: ["11-21-31"],
        placeholder: "Nombor dipisahkan tanda -...",
        traps: [
          { answer: "1-11-21", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "`A` = 1 + 10 = `11`, `K` = 11 + 10 = `21`, `U` = 21 + 10 = `31` → `11-21-31`.",
      },
      {
        id: "f3-2.1.6-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan kaedah sifer yang sama (`Kedudukan abjad + 10`), nyahsulitkan kod `12-19-20-11-21` kembali kepada perkataan asal.",
        accept: ["BIJAK"],
        placeholder: "Taip perkataan...",
        traps: [
          { answer: "LSTUD", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Tolak 10 daripada setiap nombor: `12-10=2 (B)`, `19-10=9 (I)`, `20-10=10 (J)`, `11-10=1 (A)`, `21-10=11 (K)` → `BIJAK`.",
      },
      {
        id: "f3-2.1.6-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Seorang murid mencipta **sifer gabungan dua langkah**: (1) Songsangkan perkataan, kemudian (2) Tambah huruf kunci `'X'` di awal dan `'Z'` di hujung. Apakah teks sifer bagi `BUKU`?",
        accept: ["XUKUBZ"],
        placeholder: "Taip teks sifer...",
        traps: [
          { answer: "XBUKUZ", misconception: "mc-f3-21-reverse" },
          { answer: "UKUB", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Langkah 1 menyongsangkan `BUKU` menjadi `UKUB`. Langkah 2 mengapitnya menjadi `XUKUBZ`.",
      },
      {
        id: "f3-2.1.6-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Merujuk Praktis Komputer 2.1 (halaman 54 buku teks), apakah nama aplikasi web permainan sifer yang menyulitkan mesej menggunakan simbol **emoji**?",
        accept: ["Codemoji", "codemoji"],
        placeholder: "Taip nama aplikasi...",
        traps: [
          { answer: "Pigpen", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Praktis Komputer 2.1 memperkenalkan Codemoji (`codemoji.org`) yang menggantikan aksara teks biasa dengan simbol emoji berdasarkan kunci.",
      },
      {
        id: "f3-2.1.6-q20",
        kind: "mcq",
        skill: "understand",
        prompt: "Anda mahu mencipta kaedah sifer yang baharu. Apakah dua perkara utama yang perlu difikirkan?",
        options: [
          { id: "a", text: "Kelebihan dan kelemahan kaedah itu" },
          { id: "b", text: "Tarikh dan masa mesej dihantar", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Nama kaedah dan nama penciptanya", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Bilangan vokal dan konsonan dalam mesej", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation: "Kelebihan menunjukkan sejauh mana sifer melindungi rahsia. Kelemahan menunjukkan cara sifer itu boleh dipecahkan.",
      },
      {
        id: "f3-2.1.6-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Kaedah sifer baharu yang dicipta oleh Safri dalam Contoh 2.10 (menggantikan abjad A–Z dengan gabungan simbol 1 yang diputarkan di dalam simbol 2) berasaskan kategori:",
        options: [
          { id: "a", text: "Substitution cipher" },
          { id: "b", text: "Transposition cipher", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Reverse cipher tanpa kunci", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "Isihan baldi (bucket sort)", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Safri menggantikan setiap abjad dengan simbol grafik baharu berdasarkan kunci `k` (1–6), maka ia berjenis Substitution cipher.",
      },
      {
        id: "f3-2.1.6-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah menggabungkan **dua teknik sifer berbeza** (contohnya Caesar Cipher diikuti Rail Fence Cipher) menghasilkan sifer baharu yang lebih kukuh?",
        options: [
          { id: "a", text: "Kerana kedua-dua identiti abjad dan kedudukan susunan abjad telah diubah menggunakan dua kunci berasingan" },
          { id: "b", text: "Kerana penerima tidak lagi memerlukan sebarang kunci untuk membaca mesej", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Kerana teks sifer bertukar semula menjadi teks biasa secara automatik", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Kerana panjang mesej menjadi sifar aksara", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Menggabungkan penggantian (substitution) dan pemutaran kedudukan (transposition) menggandakan kesukaran analisis penceroboh.",
      },
      {
        id: "f3-2.1.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah Safri menghasilkan dan menggunakan kaedah sifer baharu untuk mencadangkan nama pengerusi Kelab Komputer (Contoh 2.10).",
        steps: [
          { id: "s1", text: "Pilih nilai kunci rahsia k (antara 1 hingga 6) dan bina jadual asas susunan kunci" },
          { id: "s2", text: "Bentuk jadual perwakilan 26 abjad A–Z dengan memutarkan Simbol 1 (0°, 90°, 180°, 270°) di dalam Simbol 2" },
          { id: "s3", text: "Tukarkan nama calon (teks biasa) kepada simbol teks sifer merujuk jadual perwakilan" },
          { id: "s4", text: "Serahkan teks sifer berserta nilai kunci k secara sulit kepada guru penasihat untuk dinyahsulit" },
        ],
        misconception: "mc-f3-21-substitution",
        explanation:
          "Safri menetapkan kunci `k`, membina jadual pemetaan A–Z dengan putaran simbol, menyulitkan nama calon, dan berkongsi kunci dengan guru penasihat.",
      },
      {
        id: "f3-2.1.6-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Sifer baharu: setiap huruf diganti dengan huruf **selepasnya** dalam abjad. Seorang murid menyulitkan `BUKU`. Tekan langkah yang salah.",
        lines: [
          "Huruf 1: B menjadi C",
          "Huruf 2: U menjadi V",
          "Huruf 3: K menjadi J",
          "Huruf 4: U menjadi V",
        ],
        answer: 2,
        explanation: "Huruf selepas K ialah L. J ialah huruf sebelum K. Teks sifer yang betul ialah `CVLV`.",
      },
      {
        id: "f3-2.1.6-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Internet, telefon pintar dan kad debit memudahkan hidup kita, tetapi boleh memberikan peluang kepada penceroboh. Senarai manakah menunjukkan maklumat yang berisiko diceroboh?",
        options: [
          { id: "a", text: "Tarikh cuti umum, nama negeri dan jadual waktu solat" },
          { id: "b", text: "Kata laluan e-mel, nombor pin kad debit dan rahsia syarikat" },
          { id: "c", text: "Warna telefon, saiz skrin komputer dan jenama papan kekunci" },
          { id: "d", text: "Tajuk buku teks, nama ibu negara dan ramalan cuaca harian" },
        ],
        answer: "b",
        explanation: "Kata laluan, nombor pin kad debit, maklumat peribadi dan rahsia syarikat ialah maklumat penting yang boleh diceroboh melalui kemudahan digital.",
      },
      {
        id: "f3-2.1.6-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Puan Rohana menyimpan data pelanggan dalam komputer kedainya. Cara manakah melindungi kandungan data itu jika failnya dicuri oleh penggodam?",
        options: [
          { id: "a", text: "Menamakan semula fail itu dengan nama kedainya" },
          { id: "b", text: "Menyimpan dua salinan fail dalam komputer yang sama" },
          { id: "c", text: "Menukar warna latar fail supaya sukar dibaca" },
          { id: "d", text: "Menyulitkan data dengan kaedah sifer yang kompleks" },
        ],
        answer: "d",
        explanation: "Kaedah sifer melindungi maklumat penting daripada digodam. Sifer yang kompleks menyukarkan pihak lain menceroboh maklumat itu.",
      },
      {
        id: "f3-2.1.6-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Hana berkata, \"Semua fail saya sudah disulitkan, jadi saya tidak memerlukan langkah keselamatan siber yang lain.\" Mengapakah kenyataannya kurang tepat?",
        options: [
          { id: "a", text: "Sifer hanya salah satu kaedah keselamatan siber" },
          { id: "b", text: "Sifer tidak boleh digunakan pada data digital" },
          { id: "c", text: "Sifer hanya melindungi mesej yang ditulis tangan" },
          { id: "d", text: "Sifer hanya boleh dihasilkan oleh pakar komputer" },
        ],
        answer: "a",
        explanation: "Sifer membantu melindungi data, tetapi sifer hanya salah satu daripada kaedah keselamatan siber yang menjaga data dan sistem komputer.",
      },
      {
        id: "f3-2.1.6-q15",
        kind: "input",
        skill: "apply",
        prompt: "Zul mencipta sifernya sendiri: setiap huruf ditukar kepada kedudukannya dalam abjad (`A = 1`, `B = 2`, ..., `Z = 26`), kemudian nombor itu **didarab dengan 2**. Apakah kod bagi `BAS`? (Pisahkan setiap nombor dengan tanda sengkang `-`)",
        accept: ["4-2-38", "4 - 2 - 38", "4 2 38", "4,2,38"],
        placeholder: "Taip tiga nombor...",
        explanation: "`B` = 2, `A` = 1 dan `S` = 19. Selepas didarab dengan 2, hasilnya ialah `4-2-38`.",
      },
      {
        id: "f3-2.1.6-q16",
        kind: "input",
        skill: "apply",
        prompt: "Satu sifer baharu memakai nombor kunci 1 hingga 6. Jadual asasnya bermula dengan kunci pilihan, diikuti nombor seterusnya hingga 6, kemudian berulang dari 1. Jika kunci pilihan ialah `4`, apakah urutan enam nombor itu? (Pisahkan dengan koma)",
        accept: ["4,5,6,1,2,3", "4, 5, 6, 1, 2, 3", "4 5 6 1 2 3", "456123"],
        placeholder: "Taip enam nombor...",
        explanation: "Mulakan dengan 4, teruskan hingga 6, kemudian ulang dari 1: `4,5,6,1,2,3`.",
      },
      {
        id: "f3-2.1.6-q17",
        kind: "order",
        skill: "apply",
        prompt: "Aina mencipta sifer dua langkah. Untuk menyulitkan, dia menyongsangkan perkataan, kemudian menukar setiap huruf kepada nombor kedudukannya (`A = 1` hingga `Z = 26`). Susun kerja penerima untuk mendapatkan mesej asal daripada kod `14-1-11-9`.",
        steps: [
          { id: "s1", text: "Pisahkan kod itu kepada nombor 14, 1, 11 dan 9" },
          { id: "s2", text: "Tukar nombor kepada huruf: N, A, K, I" },
          { id: "s3", text: "Songsangkan susunan huruf itu" },
          { id: "s4", text: "Baca mesej asal: IKAN" },
        ],
        explanation: "Nyahsulit dilakukan mengikut tertib yang bertentangan dengan penyulitan. Nombor ditukar kepada huruf dahulu, kemudian susunan huruf disongsangkan.",
      },
      {
        id: "f3-2.1.6-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu kumpulan memakai Rail Fence Cipher untuk projek mereka. Nombor kuncinya tertulis pada papan putih dan dilihat oleh kumpulan lain. Apakah akibatnya?",
        options: [
          { id: "a", text: "Mesej mereka bertukar menjadi teks biasa sendiri" },
          { id: "b", text: "Kumpulan lain mudah menyahsulit mesej mereka" },
          { id: "c", text: "Kumpulan lain tidak dapat membina jadual zig-zag" },
          { id: "d", text: "Mesej mereka tidak dapat dibaca oleh sesiapa lagi" },
        ],
        answer: "b",
        explanation: "Rahsia Rail Fence Cipher ialah nombor kunci untuk membina jadualnya. Jika rahsia itu terbocor, maklumat dapat dinyahsulitkan dengan mudah.",
      },
      {
        id: "f3-2.1.6-q19",
        kind: "input",
        skill: "apply",
        prompt: "Farah mencipta sifer dua langkah: (1) songsangkan perkataan, kemudian (2) gantikan setiap huruf dengan huruf **selepasnya** dalam abjad (`A` menjadi `B`). Apakah teks sifer bagi `NASI`?",
        accept: ["JTBO"],
        inputMode: "text",
        placeholder: "4 huruf besar",
        explanation: "Songsangkan `NASI` menjadi `ISAN`. Kemudian I→J, S→T, A→B, N→O. Teks sifernya `JTBO`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2.1 BOSS — Cabaran Penguasaan Bab 2: Kriptografi dalam Keselamatan Data
  // -------------------------------------------------------------------------
  {
    id: "f3-2.1",
    code: "2.1",
    title: "Cabaran Penguasaan Bab 2: Kriptografi",
    titleMs: "Cabaran Penguasaan Bab 2: Kriptografi dalam Keselamatan Data",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai konsep perkhidmatan keselamatan kriptografi, sifer simetri/tidak simetri, serta penyulitan, nyahsulit, perbandingan dan pemilihan kaedah sifer.",
    draw: 9,
    items: [
      {
        id: "f3-2.1-b01",
        kind: "match",
        skill: "understand",
        prompt:
          "Pintu 1: Padankan setiap kaedah sifer dengan mekanisme penyulitannya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Reverse cipher",
            right: "Menyongsangkan abjad, perkataan atau keseluruhan mesej tanpa menggunakan kunci",
          },
          {
            id: "p2",
            left: "Caesar Cipher",
            right: "Menggantikan abjad berdasarkan bilangan anjakan kunci K pada susunan abjad",
          },
          {
            id: "p3",
            left: "Pigpen Cipher",
            right: "Menggantikan setiap abjad dengan simbol grafik garis sempadan grid",
          },
          {
            id: "p4",
            left: "Columnar Transposition",
            right: "Menulis mesej mendatar dalam jadual berkunci perkataan dan membaca menegak mengikut urutan abjad kunci",
          },
          {
            id: "p5",
            left: "Rail Fence Cipher",
            right: "Menulis mesej mengikut corak zig-zag berdasarkan kunci bilangan baris",
          },
        ],
        explanation:
          "Setiap lima kaedah sifer klasik mempunyai mekanisme tersendiri sama ada songsangan, penggantian (substitution) atau pemutaran kedudukan (transposition).",
      },
      {
        id: "f3-2.1-b02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Pintu 2: Asingkan setiap situasi berikut kepada perkhidmatan keselamatan kriptografi yang diwakilinya.",
        buckets: [
          { id: "kerahsiaan", label: "Kerahsiaan" },
          { id: "pengesahan", label: "Pengesahan" },
          { id: "integriti", label: "Integriti" },
          { id: "tiada", label: "Tiada Sangkalan" },
        ],
        cards: [
          { id: "c1", text: "Data disulitkan supaya pihak ketiga tidak dapat membaca kandungannya", bucket: "kerahsiaan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c2", text: "Sistem mengesahkan kata laluan dan token pengguna sebelum membenarkan akses", bucket: "pengesahan", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c3", text: "Sistem mengesan sekiranya angka markah peperiksaan diubah suai semasa penghantaran", bucket: "integriti", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c4", text: "Tandatangan digital membuktikan pengirim benar-benar telah menghantar pesanan", bucket: "tiada", misconception: "mc-f3-21-perkhidmatan" },
        ],
        explanation:
          "Empat tonggak keselamatan kriptografi ialah Kerahsiaan, Pengesahan, Integriti dan Tiada Sangkalan.",
      },
      {
        id: "f3-2.1-b03",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 3: Sulitkan mesej `CUBA JAYA` menggunakan **Reverse cipher berdasarkan seluruh mesej**.",
        accept: ["AYAJ ABUC"],
        placeholder: "Taip teks sifer...",
        traps: [
          { answer: "ABUC AYAJ", misconception: "mc-f3-21-reverse" },
        ],
        explanation:
          "Songsangan seluruh mesej menterbalikkan `CUBA JAYA` bermula dari huruf terakhir menjadi `AYAJ ABUC`.",
      },
      {
        id: "f3-2.1-b04",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 4: Menggunakan jadual Caesar Cipher buku teks dengan `K = 3` (Contoh 2.1):\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`\nNyahsulitkan perkataan `HXKQFK`.",
        accept: ["KANTIN"],
        placeholder: "Taip 6 huruf...",
        traps: [
          { answer: "EUHNCH", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Padankan setiap huruf daripada baris teks sifer ke baris teks biasa di atasnya: `H`→`K`, `X`→`A`, `K`→`N`, `Q`→`T`, `F`→`I`, `K`→`N` = `KANTIN`.",
      },
      {
        id: "f3-2.1-b05",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 5: Sulitkan perkataan `MALAM` menggunakan **Rail Fence Cipher** dengan `kunci = 2`.",
        accept: ["MLMAA"],
        placeholder: "Taip 5 huruf...",
        traps: [
          { answer: "AAMLM", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Corak zig-zag 2 baris bagi `M-A-L-A-M`: Baris 1 = `M L M`, Baris 2 = `A A`. Teks sifer = `MLMAA`.",
      },
      {
        id: "f3-2.1-b06",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 6: Dalam **Columnar Transposition**, satu teks sifer sepanjang **28 abjad** menggunakan kata kunci `MEJA` (**4 abjad**). Berapakah bilangan baris jadual yang diperlukan?",
        accept: ["7"],
        inputMode: "numeric",
        placeholder: "Taip bilangan baris...",
        traps: [
          { answer: "4", misconception: "mc-f3-21-transposition" },
          { answer: "24", misconception: "mc-f3-21-transposition" },
        ],
        explanation:
          "Bilangan baris = `28 ÷ 4 = 7` baris.",
      },
      {
        id: "f3-2.1-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Pintu 7: Susun langkah menyulitkan mesej menggunakan **Columnar Transposition** (Contoh 2.3 buku teks).",
        steps: [
          { id: "s1", text: "Pilih perkataan kunci dan nomborkan lajur mengikut urutan abjad A–Z" },
          { id: "s2", text: "Kira bilangan baris jadual: jumlah abjad mesej dibahagi bilangan abjad kunci" },
          { id: "s3", text: "Isi semua abjad teks biasa secara mendatar kiri ke kanan dan penuhi petak kosong dengan abjad pemenuh" },
          { id: "s4", text: "Tulis teks sifer secara menegak dari atas ke bawah mengikut urutan nombor lajur 1, 2, 3 dan seterusnya" },
        ],
        misconception: "mc-f3-21-transposition",
        explanation:
          "Columnar Transposition menetapkan nombor lajur kunci, membina jadual mengikut bilangan baris, mengisi mendatar, dan membaca menegak mengikut urutan nombor lajur.",
      },
      {
        id: "f3-2.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pintu 8: Pilih SEMUA pernyataan yang BENAR tentang **Sifer Kunci Tidak Simetri**.",
        options: [
          { id: "a", text: "Melibatkan penggunaan dua kunci berbeza iaitu kunci awam dan kunci persendirian" },
          { id: "b", text: "Kunci awam boleh digunakan oleh sesiapa sahaja untuk melakukan penyulitan" },
          { id: "c", text: "Kunci persendirian mesti disimpan secara rahsia oleh penerima untuk nyahsulit" },
          { id: "d", text: "Menggunakan satu kunci yang sama untuk penyulitan dan nyahsulit", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Sifer kunci tidak simetri menggunakan kunci awam untuk penyulitan dan kunci persendirian rahsia milik penerima untuk nyahsulit.",
      },
      {
        id: "f3-2.1-b09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Pintu 9: Mengapakah **Columnar Transposition** lebih selamat untuk melindungi fail sulit berbanding **Caesar Cipher**?",
        options: [
          { id: "a", text: "Kerana Caesar hanya ada 25 anjakan yang mudah dicuba-jaya" },
          { id: "b", text: "Kerana Columnar Transposition tidak memerlukan kunci langsung", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Kerana Caesar Cipher tidak menukar abjad teks biasa", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Kerana Columnar Transposition menukar huruf kepada emoji", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Kunci Caesar hanya mempunyai 25 kemungkinan anjakan yang mudah dicuba-jaya, manakala kata kunci Columnar mempunyai gabungan panjang dan susunan lajur yang jauh lebih sukar diramal.",
      },
      {
        id: "f3-2.1-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pintu 10: Apakah yang berlaku kepada **ruang kosong (space)** antara perkataan semasa menyulitkan mesej menggunakan **Rail Fence Cipher** (Rajah 2.9 buku teks)?",
        options: [
          { id: "a", text: "Diabaikan, kemudian diletakkan semula oleh penerima" },
          { id: "b", text: "Ruang kosong dikira sebagai satu aksara dalam corak zig-zag", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Setiap ruang kosong membentuk satu baris baharu", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Penyulitan terhenti sebaik bertemu ruang kosong", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Nota halaman 43–44 menjelaskan bahawa ruang kosong diabaikan semasa penyulitan Rail Fence Cipher dan diletakkan semula semasa membaca hasil nyahsulit.",
      },
      {
        id: "f3-2.1-b11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Pintu 11: Teks sifer `NVHVQ` menggunakan Reverse cipher berdasarkan abjad (`A↔Z, B↔Y, ..., M↔N`). Apakah teks biasanya?",
        options: [
          { id: "a", text: "MESEJ" },
          { id: "b", text: "SULIT", misconception: "mc-f3-21-reverse" },
          { id: "c", text: "QVHVN", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "KUNCI", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation:
          "Merujuk Jadual 2.1 buku teks: `N`↔`M`, `V`↔`E`, `H`↔`S`, `V`↔`E`, `Q`↔`J` menghasilkan `MESEJ`.",
      },
      {
        id: "f3-2.1-b12",
        kind: "input",
        skill: "apply",
        prompt: "Pintu 12: Mesej ini disulitkan dengan Caesar Cipher, `K = 4`.\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `W X Y Z A B C D E F G H I J K L M N O P Q R S T U V`\nNyahsulitkan `NWLWP LWCE`.",
        accept: ["RAPAT PAGI", "RAPATPAGI"],
        placeholder: "Taip dua perkataan...",
        explanation: "Baca huruf pada baris sifer dan ambil huruf di atasnya: `NWLWP`→`RAPAT`, `LWCE`→`PAGI`.",
      },
      {
        id: "f3-2.1-b13",
        kind: "sort",
        skill: "analyse",
        prompt: "Pintu 13: Setiap kad menunjukkan teks biasa dan teks sifernya. Asingkan mengikut jenis sifer.",
        buckets: [
          { id: "sub", label: "Substitution cipher" },
          { id: "tra", label: "Transposition cipher" },
        ],
        cards: [
          { id: "c1", text: "`KUCING` → `KCNUIG`", bucket: "tra", misconception: "mc-f3-21-transposition" },
          { id: "c2", text: "`LEMBU` → `LMUEB`", bucket: "tra", misconception: "mc-f3-21-transposition" },
          { id: "c3", text: "`KUCING` → `HRZFKD`", bucket: "sub", misconception: "mc-f3-21-substitution" },
          { id: "c4", text: "`LEMBU` → `IBJYR`", bucket: "sub", misconception: "mc-f3-21-substitution" },
        ],
        explanation: "Dalam Transposition cipher, huruf yang sama hanya bertukar kedudukan. Dalam Substitution cipher, huruf teks biasa digantikan dengan huruf lain.",
      },
      {
        id: "f3-2.1-b14",
        kind: "multi",
        skill: "analyse",
        prompt: "Pintu 14: Pilih SEMUA pernyataan yang betul tentang **sifer kunci simetri**.",
        options: [
          { id: "a", text: "Penyulitan dan nyahsulit memakai kunci yang sama" },
          { id: "b", text: "Caesar Cipher dan Rail Fence Cipher termasuk dalam jenis ini" },
          { id: "c", text: "Kunci awam digunakan untuk penyulitan", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Penerima sahaja yang mempunyai kunci", misconception: "mc-f3-21-proses-kunci" },
          { id: "e", text: "Kuncinya mesti disimpan secara rahsia" },
        ],
        answer: ["a", "b", "e"],
        explanation: "Sifer kunci simetri memakai satu kunci rahsia yang dikongsi oleh penghantar dan penerima. Semua sifer klasik termasuk dalam jenis ini.",
      },
      {
        id: "f3-2.1-b15",
        kind: "order",
        skill: "apply",
        prompt: "Pintu 15: Susun langkah nyahsulit bagi **Rail Fence Cipher**.",
        steps: [
          { id: "s1", text: "Bina jadual: baris mengikut kunci, lajur mengikut jumlah huruf" },
          { id: "s2", text: "Tandakan petak supaya membentuk corak zig-zag" },
          { id: "s3", text: "Isi huruf teks sifer pada petak bertanda, baris demi baris" },
          { id: "s4", text: "Baca huruf mengikut corak zig-zag" },
          { id: "s5", text: "Letakkan ruang kosong antara perkataan" },
        ],
        misconception: "mc-f3-21-transposition",
        explanation: "Jadual dan tanda zig-zag mesti siap dahulu supaya huruf diisi pada petak yang betul. Mesej kemudian dibaca secara zig-zag dan ruang kosong diletakkan sendiri.",
      },
      {
        id: "f3-2.1-b16",
        kind: "match",
        skill: "analyse",
        prompt: "Pintu 16: Perkataan `SUNGAI` disulitkan dengan empat cara. Padankan setiap teks sifer dengan caranya.",
        pairs: [
          { id: "p1", left: "`IAGNUS`", right: "Reverse cipher berdasarkan perkataan", misconception: "mc-f3-21-reverse" },
          { id: "p2", left: "`HFMTZR`", right: "Reverse cipher berdasarkan abjad (A ditukar dengan Z)", misconception: "mc-f3-21-reverse" },
          { id: "p3", left: "`PRKDXF`", right: "Caesar Cipher (huruf A menjadi X)", misconception: "mc-f3-21-substitution" },
          { id: "p4", left: "`SNAUGI`", right: "Rail Fence Cipher dengan dua baris", misconception: "mc-f3-21-transposition" },
        ],
        explanation: "Semak huruf `A` dahulu: `Z` menunjukkan songsangan abjad dan `X` menunjukkan Caesar Cipher. Dua lagi masih memakai huruf asal, sama ada dari belakang ke depan atau secara zig-zag.",
      },
      {
        id: "f3-2.1-b17",
        kind: "mcq",
        skill: "trace",
        prompt: "Pintu 17: Dengan Caesar Cipher `K = 3`, `AKU` menjadi `XHR`. Faiz tersilap menggunakan jadual `K = 2`, iaitu `Y` pada baris sifer dibaca sebagai `A`. Apakah yang diperolehnya?",
        options: [
          { id: "a", text: "`AKU`" },
          { id: "b", text: "`VFP`", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "`ZJT`" },
          { id: "d", text: "`ZPF`" },
        ],
        answer: "c",
        explanation: "Jadual `K = 2` memindahkan setiap huruf sifer dua tempat ke hadapan: `X`→`Z`, `H`→`J`, `R`→`T`. Tanpa kunci yang betul, mesejnya tidak bermakna.",
      },
      {
        id: "f3-2.1-b18",
        kind: "input",
        skill: "apply",
        prompt: "Pintu 18: Satu mesej 23 huruf disulitkan dengan **Columnar Transposition**. Kuncinya `RAJIN`. Selepas semua huruf diisi, berapakah petak kosong yang perlu dipenuhi dengan huruf lain?",
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Taip satu nombor...",
        explanation: "Kunci mempunyai 5 huruf, jadi `23 ÷ 5 = 4.6` dibundarkan kepada 5 baris. Jadual mempunyai `5 × 5 = 25` petak, maka `25 - 23 = 2` petak kosong.",
      },
    ],
  },
];

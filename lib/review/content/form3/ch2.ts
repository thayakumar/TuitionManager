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
          "Perkataan **kriptografi** berasal daripada gabungan dua suku kata bahasa Yunani iaitu *kriptos* dan *graphein* yang bermaksud:",
        options: [
          { id: "a", text: "Sembunyi dan untuk tulis" },
          { id: "b", text: "Kira dan susun", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Kunci dan mangga", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Pantas dan tepat", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "'Kriptos' bermaksud sembunyi manakala 'graphein' bermaksud untuk tulis — kajian tentang teknik kerahsiaan komunikasi data.",
      },
      {
        id: "f3-2.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah keperluan terhadap kriptografi menjadi semakin mendesak pada zaman pengkomputeran moden?",
        options: [
          { id: "a", text: "Kerana maklumat sulit individu, masyarakat dan negara disimpan secara digital serta dihantar melalui rangkaian Internet yang terdedah kepada pencerobohan" },
          { id: "b", text: "Kerana semua surat masih dihantar menggunakan burung merpati", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Untuk melambatkan kelajuan capaian laman sesawang", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Untuk menambah saiz fail imej dan audio di dalam komputer", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Penyimpanan dan penghantaran data digital melalui rangkaian komputer membuka ruang pencerobohan, maka kriptografi diperlukan untuk melindungi maklumat.",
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
          { id: "a", text: "Membuktikan penghantar dan penerima tidak dapat menafikan bahawa mereka telah menghantar dan menerima maklumat tersebut" },
          { id: "b", text: "Menukar huruf besar kepada huruf kecil secara automatik", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Memadamkan mesej sebaik sahaja dihantar", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Menyembunyikan alamat IP pelayan", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Tiada sangkalan memberikan bukti sahih supaya penghantar mahupun penerima tidak boleh menafikan penglibatan mereka.",
      },
      {
        id: "f3-2.1.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pernyataan manakah yang BETUL menurut nota fakta halaman 30 buku teks?",
        options: [
          { id: "a", text: "Kriptografi bukan hanya sekadar penyulitan, malah merangkumi pelbagai aspek keselamatan maklumat" },
          { id: "b", text: "Kriptografi hanyalah proses memadamkan fail lama sahaja", misconception: "mc-f3-21-perkhidmatan" },
          { id: "c", text: "Kriptografi hanya wujud selepas penciptaan telefon pintar", misconception: "mc-f3-21-perkhidmatan" },
          { id: "d", text: "Kriptografi tidak digunakan langsung dalam perbankan Internet", misconception: "mc-f3-21-perkhidmatan" },
        ],
        answer: "a",
        explanation:
          "Walaupun sering dianggap sama seperti penyulitan, kriptografi sebenarnya merangkumi keseluruhan aspek keselamatan maklumat termasuk pengesahan, integriti dan tiada sangkalan.",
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
        id: "f3-2.1.2-q05",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan istilah proses sifer berikut mengikut peranannya sebagai **Data** atau **Mekanisme Kawalan**.",
        buckets: [
          { id: "data", label: "Bentuk Data Mesej" },
          { id: "kawalan", label: "Algoritma & Kunci Kawalan" },
        ],
        cards: [
          { id: "c1", text: "Teks biasa (plaintext)", bucket: "data", misconception: "mc-f3-21-proses-kunci" },
          { id: "c2", text: "Teks sifer (ciphertext)", bucket: "data", misconception: "mc-f3-21-proses-kunci" },
          { id: "c3", text: "Pasangan algoritma sifer", bucket: "kawalan", misconception: "mc-f3-21-proses-kunci" },
          { id: "c4", text: "Kunci (nombor, huruf, perkataan atau simbol)", bucket: "kawalan", misconception: "mc-f3-21-proses-kunci" },
        ],
        explanation:
          "Teks biasa dan teks sifer ialah keadaan mesej sebelum dan selepas diproses menggunakan algoritma sifer berserta kunci.",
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
        id: "f3-2.1.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku sekiranya pihak tidak berhak memintas suatu teks sifer tetapi TIDAK memiliki kunci nyahsulit?",
        options: [
          { id: "a", text: "Teks sifer kekal dalam bentuk tidak bermakna dan tidak dapat dinyahsulit kepada mesej asal" },
          { id: "b", text: "Teks sifer bertukar sendiri menjadi teks biasa selepas 5 minit", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Komputer pengirim akan terpadam", misconception: "mc-f3-21-proses-kunci" },
          { id: "d", text: "Mesej tersebut boleh terus dibaca seperti biasa", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Tanpa kunci nyahsulit yang betul, pihak ketiga hanya melihat rentetan aksara sifer yang tidak bermakna.",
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
          { answer: "FUFY", misconception: "mc-f3-21-reverse" },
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
          { id: "a", text: "3 jenis: berdasarkan abjad (A–Z), berdasarkan perkataan, dan berdasarkan seluruh mesej" },
          { id: "b", text: "1 jenis sahaja iaitu terbalikkan perkataan", misconception: "mc-f3-21-reverse" },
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
        prompt:
          "Mengikut jadual Caesar Cipher buku teks (Rajah 2.7, baris abjad sifer dianjak `K = 5` tempat ke kanan:\nBiasa: `A B C D E F G H I ...`\nSifer: `V W X Y Z A B C D ...`),\napakah teks sifer bagi perkataan `BIJAK`?",
        accept: ["WDEVF"],
        placeholder: "Taip 5 huruf...",
        traps: [
          { answer: "GNODP", misconception: "mc-f3-21-substitution" },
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
          { answer: "DOGJW", misconception: "mc-f3-21-substitution" },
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
        id: "f3-2.1.3-ii-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Uji Kendiri 2.1 Soalan 6 (halaman 55 buku teks), diberi tip kunci `K = (30 - (90 ÷ 30)) ÷ 3`. Berapakah nilai kunci `K`?",
        accept: ["9"],
        inputMode: "numeric",
        placeholder: "Taip nilai K...",
        traps: [
          { answer: "0", misconception: "mc-f3-21-substitution" },
          { answer: "27", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Kira pembahagian dalam kurungan dahulu: `90 ÷ 30 = 3`, kemudian `30 - 3 = 27`, dan `27 ÷ 3 = 9`.",
      },
      {
        id: "f3-2.1.3-ii-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Dalam grid **Pigpen Cipher** piawai (Rajah 2.8 buku teks), petak tengah yang dikelilingi empat garis sempadan penuh TANPA titik mewakili huruf `E`. Huruf apakah yang diwakili oleh petak tengah empat sempadan penuh DENGAN SATU TITIK di dalamnya?",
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
        prompt:
          "Dalam bahagian silang `X` tanpa titik bagi **Pigpen Cipher** (`S, T, U, V`), simbol bentuk `V` terbuka di atas (bahagian atas silang `X` tanpa titik) mewakili abjad apa?",
        accept: ["S"],
        placeholder: "Taip satu abjad...",
        traps: [
          { answer: "W", misconception: "mc-f3-21-substitution" },
          { answer: "V", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Dalam Rajah 2.8, silang `X` pertama (tanpa titik) meletakkan `S` di bahagian atas (`∨`), `T` di kiri, `U` di kanan dan `V` di bawah; silang kedua bertitik mewakili `W, X, Y, Z`.",
      },
      {
        id: "f3-2.1.3-ii-q08",
        kind: "input",
        skill: "recall",
        prompt:
          "Caesar Cipher juga dikenali dalam bahasa Inggeris sebagai `____ cipher` (sifer anjakan).",
        accept: ["shift", "Shift"],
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
          { id: "a", text: "Garis sempadan grid (`#` dan `X` berserta titik) yang menghasilkan simbol grafik unik bagi setiap abjad" },
          { id: "b", text: "Satu perkataan rahsia lima huruf", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Bilangan baris zig-zag", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Tiada sebarang kunci atau jadual simbol wujud", misconception: "mc-f3-21-reverse" },
        ],
        answer: "a",
        explanation:
          "Garis sempadan grid yang membentuk simbol grafik unik ialah kunci bagi Pigpen Cipher.",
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
        id: "f3-2.1.3-ii-q12",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berapakah jumlah abjad yang ditempatkan pada dua grid `#` (9 + 9) dan dua silang `X` (4 + 4) dalam Pigpen Cipher piawai (Rajah 2.8)?",
        options: [
          { id: "a", text: "26 abjad (A hingga Z)" },
          { id: "b", text: "16 abjad sahaja", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "20 abjad sahaja", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "36 aksara termasuk nombor secara lalai", misconception: "mc-f3-21-substitution" },
        ],
        answer: "a",
        explanation:
          "Grid `#` tanpa titik (A–I = 9), grid `#` bertitik (J–R = 9), silang `X` tanpa titik (S–V = 4), dan silang `X` bertitik (W–Z = 4) berjumlah 26 abjad; variasi 0–9 pula ialah tambahan Thomas Hunter II.",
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
        accept: ["zig-zag", "zigzag"],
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
          { id: "a", text: "Transposition cipher hanya mengubah kedudukan (scrambling) abjad asal tanpa menggantikannya dengan abjad atau simbol baharu" },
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
          { id: "a", text: "Diisi secara menegak mengikut urutan nombor lajur kunci, kemudian dibaca secara mendatar dari kiri ke kanan" },
          { id: "b", text: "Diisi secara mendatar dan dibaca secara menegak", misconception: "mc-f3-21-transposition" },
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
          { id: "a", text: "Petak kosong diisi dengan sebarang abjad pemenuh (seperti X, T atau Z) bagi memenuhi jadual" },
          { id: "b", text: "Keseluruhan baris terakhir dipadamkan terus", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Kunci penyulitan wajib ditukar kepada nombor", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Penyulitan dibatalkan kerana tidak sah", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Merujuk Contoh 2.3 halaman 40 buku teks, petak kosong pada baris akhir diisi dengan sebarang abjad pemenuh supaya jadual penuh sebelum dibaca secara menegak.",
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
          "Pilih SEMUA sebab mengapa seorang pengirim perlu membandingkan kekuatan dan kelemahan kaedah sifer sebelum menghantar mesej sulit (halaman 45 buku teks).",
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
          { id: "a", text: "Reverse cipher, kerana tidak menggunakan kunci dan mudah dibaca dengan hanya menyongsangkannya" },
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
          { id: "a", text: "Columnar Transposition, kerana panjang kata kunci dan urutan abjad lajurnya mempunyai sangat banyak kemungkinan" },
          { id: "b", text: "Reverse cipher perkataan", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Pigpen Cipher piawai", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Songsangan seluruh mesej", misconception: "mc-f3-21-pemilihan" },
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
          { id: "a", text: "Kerana anjakan abjad A–Z hanya mempunyai 25 kemungkinan nilai kunci yang boleh diuji satu demi satu" },
          { id: "b", text: "Kerana Caesar Cipher tidak mempunyai kunci langsung", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Kerana Caesar Cipher mengekalkan kedudukan huruf yang sama", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Kerana Columnar Transposition hanya mempunyai 2 kunci sahaja", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Abjad Rumi mempunyai 26 huruf, maka penceroboh hanya perlu menguji maksimum 25 anjakan untuk membaca teks biasa Caesar Cipher.",
      },
      {
        id: "f3-2.1.4-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kekuatan utama **Rail Fence Cipher** berbanding Reverse cipher mengikut halaman 47 buku teks?",
        options: [
          { id: "a", text: "Menggunakan kunci iaitu bilangan baris jadual yang sukar diramal terus daripada teks sifer" },
          { id: "b", text: "Menggantikan huruf dengan gambar haiwan", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Tidak memerlukan sebarang langkah nyahsulit", misconception: "mc-f3-21-transposition" },
          { id: "d", text: "Menukarkan mesej kepada fail audio", misconception: "mc-f3-21-transposition" },
        ],
        answer: "a",
        explanation:
          "Rail Fence Cipher menggunakan kunci bilangan baris yang mencampurkan kedudukan aksara mengikut corak zig-zag.",
      },
      {
        id: "f3-2.1.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan utama kaedah **Reverse cipher** walaupun tahap keselamatannya rendah?",
        options: [
          { id: "a", text: "Sangat mudah dan pantas digunakan untuk menyulit dan menyahsulit tanpa perlu menghafal kunci" },
          { id: "b", text: "Sesuai melindungi transaksi kewangan bank pusat", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Tidak boleh dinyahsulit oleh sesiapa pun", misconception: "mc-f3-21-reverse" },
          { id: "d", text: "Menggunakan dua kunci awam dan persendirian", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Kekuatan Reverse cipher ialah ia amat mudah serta cepat dilaksanakan apabila masa terhad dan tahap kerahsiaan rendah.",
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
          { id: "c5", text: "Puan Aminah menyimpan fail induk semua kata laluan Wi-Fi sekolah (Aktiviti 2.5)", bucket: "tinggi", misconception: "mc-f3-21-pemilihan" },
        ],
        explanation:
          "Nota ulang kaji harian berkerahsiaan rendah, nama fail pengawas berkerahsiaan sederhana, manakala laporan kewangan bank dan senarai kata laluan rangkaian berkerahsiaan tinggi.",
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
          { id: "a", text: "Columnar Transposition yang menggunakan kata kunci dan rumit untuk dinyahsulit tanpa kunci" },
          { id: "b", text: "Reverse cipher seluruh mesej tanpa kunci", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Menghantar teks biasa tanpa sebarang penyulitan", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Menulis huruf besar sahaja", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Bagi maklumat berkerahsiaan tinggi, Columnar Transposition dipilih kerana struktur kunci lajurnya paling rumit diceroboh.",
      },
      {
        id: "f3-2.1.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah faktor utama yang menjadi asas pemilihan sesuatu kaedah sifer oleh pengirim mesej (halaman 48 buku teks)?",
        options: [
          { id: "a", text: "Tahap kerahsiaan mesej (rendah, sederhana atau tinggi) dan situasi/masa penggunaan" },
          { id: "b", text: "Jenama papan kekunci komputer pengirim", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Bilangan huruf vokal semata-mata", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Warna dakwat pencetak", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Pengirim menilai tahap kerahsiaan maklumat serta kekangan masa sebelum memilih kaedah sifer yang sepadan.",
      },
      {
        id: "f3-2.1.5-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Aktiviti 2.5, Puan Aminah menyimpan senarai semua kata laluan Wi-Fi sekolah di dalam satu fail. Mengapakah **Pigpen Cipher** KURANG sesuai untuk tujuan ini?",
        options: [
          { id: "a", text: "Kerana sesiapa yang mengenali corak simbol Pigpen boleh menyahsulit semua kata laluan dengan mudah" },
          { id: "b", text: "Kerana Pigpen Cipher memerlukan sambungan satelit", misconception: "mc-f3-21-substitution" },
          { id: "c", text: "Kerana kata laluan Wi-Fi berkerahsiaan rendah", misconception: "mc-f3-21-pemilihan" },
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
          { id: "a", text: "Merahsiakan nilai kunci anjakan K supaya tidak diketahui oleh orang yang tidak berkenaan" },
          { id: "b", text: "Menampal nilai kunci K pada papan kenyataan murid", misconception: "mc-f3-21-proses-kunci" },
          { id: "c", text: "Menggunakan kunci K = 0 supaya huruf tidak berubah", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Memadamkan nama pengawas daripada komputer", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Sebagai sifer kunci simetri, keselamatan Caesar Cipher bergantung pada kerahsiaan kunci K antara pihak yang berhak sahaja.",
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
        id: "f3-2.1.6-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Contoh 2.10 buku teks (kaedah sifer baharu Safri menggunakan kunci `1` hingga `6`), jika `kunci (k) = 5` dipilih (Uji Minda 2.7 halaman 52), apakah urutan 6 nombor kunci dalam jadual asas? (Pisahkan dengan koma, contoh: `2,3,4,5,6,1`)",
        accept: ["5,6,1,2,3,4", "5, 6, 1, 2, 3, 4"],
        placeholder: "6 nombor dipisahkan koma...",
        traps: [
          { answer: "5,4,3,2,1,6", misconception: "mc-f3-21-substitution" },
          { answer: "1,2,3,4,5,6", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Jadual asas bermula dengan nilai `k` pilihan iaitu `5`, diikuti `6`, dan berpusing semula `1, 2, 3, 4`.",
      },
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
        id: "f3-2.1.6-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk halaman 51 buku teks, apakah **dua perkara utama** yang wajib dititikberatkan semasa mencipta satu kaedah sifer yang baharu?",
        options: [
          { id: "a", text: "Kelebihan dan kelemahan kaedah sifer yang akan dibangunkan" },
          { id: "b", text: "Harga kertas dan ketebalan pen yang digunakan", misconception: "mc-f3-21-pemilihan" },
          { id: "c", text: "Saiz skrin telefon pintar penerima sahaja", misconception: "mc-f3-21-pemilihan" },
          { id: "d", text: "Menghapuskan keupayaan penerima untuk menyahsulit mesej", misconception: "mc-f3-21-proses-kunci" },
        ],
        answer: "a",
        explanation:
          "Setiap pencipta sifer baharu perlu menilai kelebihan (kekuatan melindungi rahsia) dan kelemahan (risiko jika kaedah/kunci terbocor) sifernya.",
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
        id: "f3-2.1.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Jika satu mesej disulitkan dengan **(1) Caesar Cipher** diikuti **(2) Rail Fence Cipher**, susun langkah yang betul bagi penerima untuk **menyahsulit** mesej tersebut.",
        steps: [
          { id: "s1", text: "Terima teks sifer serta kedua-dua kunci (kunci baris Rail Fence dan kunci anjakan Caesar)" },
          { id: "s2", text: "Lakukan nyahsulit Rail Fence Cipher dahulu bagi memulihkan susunan kedudukan huruf" },
          { id: "s3", text: "Lakukan nyahsulit Caesar Cipher pada hasil tersebut bagi memulihkan abjad asal" },
          { id: "s4", text: "Baca teks biasa yang telah dipulihkan sepenuhnya" },
        ],
        misconception: "mc-f3-21-proses-kunci",
        explanation:
          "Nyahsulit sifer berlapis wajib dilakukan dalam tertib songsang daripada proses penyulitannya (nyahsulit lapisan luar Rail Fence dahulu, kemudian lapisan dalam Caesar).",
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
          "Pintu 1 — Padankan setiap kaedah sifer dengan mekanisme penyulitannya yang tepat.",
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
          "Pintu 2 — Asingkan setiap situasi berikut kepada perkhidmatan keselamatan kriptografi yang diwakilinya.",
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
          "Pintu 3 — Sulitkan mesej `CUBA JAYA` menggunakan **Reverse cipher berdasarkan seluruh mesej**.",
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
          "Pintu 4 — Menggunakan jadual Caesar Cipher buku teks dengan `K = 3` (Contoh 2.1):\nBiasa: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nSifer: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`\nNyahsulitkan perkataan `HXKQFK`.",
        accept: ["KANTIN"],
        placeholder: "Taip 6 huruf...",
        traps: [
          { answer: "EUNMCH", misconception: "mc-f3-21-substitution" },
        ],
        explanation:
          "Padankan setiap huruf daripada baris teks sifer ke baris teks biasa di atasnya: `H`→`K`, `X`→`A`, `K`→`N`, `Q`→`T`, `F`→`I`, `K`→`N` = `KANTIN`.",
      },
      {
        id: "f3-2.1-b05",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 5 — Sulitkan perkataan `MALAM` menggunakan **Rail Fence Cipher** dengan `kunci = 2`.",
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
          "Pintu 6 — Dalam **Columnar Transposition**, satu teks sifer sepanjang **28 abjad** menggunakan kata kunci `MEJA` (**4 abjad**). Berapakah bilangan baris jadual yang diperlukan?",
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
          "Pintu 7 — Susun langkah menyulitkan mesej menggunakan **Columnar Transposition** (Contoh 2.3 buku teks).",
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
          "Pintu 8 — Pilih SEMUA pernyataan yang BENAR tentang **Sifer Kunci Tidak Simetri**.",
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
          "Pintu 9 — Mengapakah **Columnar Transposition** lebih selamat untuk melindungi fail sulit berbanding **Caesar Cipher**?",
        options: [
          { id: "a", text: "Kerana kunci Caesar hanya mempunyai 25 kemungkinan anjakan yang mudah dicuba-jaya, manakala kata kunci Columnar mempunyai gabungan panjang dan susunan lajur yang jauh lebih sukar diramal" },
          { id: "b", text: "Kerana Columnar Transposition tidak memerlukan kunci langsung", misconception: "mc-f3-21-transposition" },
          { id: "c", text: "Kerana Caesar Cipher tidak menukar abjad teks biasa", misconception: "mc-f3-21-substitution" },
          { id: "d", text: "Kerana Columnar Transposition menukar huruf kepada emoji", misconception: "mc-f3-21-pemilihan" },
        ],
        answer: "a",
        explanation:
          "Kemungkinan kata kunci Columnar jauh lebih luas berbanding 25 anjakan tetap dalam Caesar Cipher.",
      },
      {
        id: "f3-2.1-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pintu 10 — Apakah yang berlaku kepada **ruang kosong (space)** antara perkataan semasa menyulitkan mesej menggunakan **Rail Fence Cipher** (Rajah 2.9 buku teks)?",
        options: [
          { id: "a", text: "Ruang kosong diabaikan semasa penyulitan dan diisi semula oleh penerima semasa membaca mesej nyahsulit" },
          { id: "b", text: "Ruang kosong ditukar menjadi angka sifar", misconception: "mc-f3-21-transposition" },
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
          "Pintu 11 — Teks sifer `NVHVQ` menggunakan Reverse cipher berdasarkan abjad (`A↔Z, B↔Y, ..., M↔N`). Apakah teks biasanya?",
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
    ],
  },
];

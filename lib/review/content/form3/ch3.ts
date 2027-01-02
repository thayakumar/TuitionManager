import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f3-31-ciri-umum":
    "Mengelirukan ciri-ciri linear search, binary search, bubble sort dan bucket sort seperti syarat senarai terisih atau kesesuaian bilangan item (sedikit lwn banyak).",
  "mc-f3-31-indeks-sifar":
    "Terlupa bahawa indeks senarai dalam pengkomputeran bermula daripada 0 (indeks terakhir ialah n - 1) atau salah membundarkan indeks tengah m = (i + j) // 2.",
  "mc-f3-31-binary-arah":
    "Tersilap mengabaikan separuh senarai dalam binary search (mengemas kini j = m - 1 apabila nilai carian lebih besar atau i = m + 1 apabila nilai carian lebih kecil).",
  "mc-f3-31-bubble-tukar":
    "Keliru syarat pertukaran urutan menaik (L[j] > L[j+1]) dengan urutan menurun (L[j] < L[j+1]) atau menimpa nilai tanpa menggunakan pemboleh ubah sementara temp.",
  "mc-f3-31-bucket":
    "Mengabaikan isihan kedua di dalam setiap baldi sebelum mencantumkan item semula ke dalam senaraiBaharu[], atau salah mengira bilangan baldi had atas punca kuasa dua n.",
  "mc-f3-31-ralat-alg":
    "Gagal mengesan ralat algoritma seperti gelung tanpa i = i + 1 atau j = j + 1, ketiadaan input nilai carian T, tersalah guna '=' berbanding '==', atau tidak memaparkan senarai yang telah diisih.",
  "mc-f3-31-pemboleh-ubah":
    "Keliru peranan pemboleh ubah dalam algoritma search dan sort seperti L (senarai), T (nilai carian), i dan j (indeks), n (bilangan item) dan temp (simpanan sementara).",
  "mc-f3-31-gabungan":
    "Tersilap memilih gabungan search dan/atau sort mengikut saiz dan keadaan susunan data (contohnya melakukan binary search sebelum mengisih senarai rawak).",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 3.1.1 — Ciri-ciri Search (Linear, Binary) dan Sort (Bubble, Bucket)
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.1",
    code: "3.1.1",
    title: "Ciri-ciri Search dan Sort",
    titleMs: "Ciri-ciri Search dan Sort",
    game: "group-sort",
    objective:
      "Mengenal pasti dan membezakan ciri-ciri linear search, binary search, bubble sort dan bucket sort.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri-ciri berikut kepada kaedah **Linear Search** atau **Binary Search** (halaman 63–68 buku teks).",
        buckets: [
          { id: "linear", label: "Linear Search" },
          { id: "binary", label: "Binary Search" },
        ],
        cards: [
          { id: "c1", text: "Item dalam senarai TIDAK perlu diisih terlebih dahulu", bucket: "linear", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Menyemak satu demi satu bermula daripada item pertama dalam senarai", bucket: "linear", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Sesuai untuk senarai yang mempunyai bilangan item yang sedikit", bucket: "linear", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Item dalam senarai WAJIB diisih dalam urutan menaik terlebih dahulu", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
          { id: "c5", text: "Membandingkan item carian dengan item di tengah senarai (keputusan dwipilihan)", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
          { id: "c6", text: "Lebih efisien dan menjimatkan masa bagi senarai yang mempunyai banyak item", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Linear search menyemak secara berurutan pada senarai rawak bersaiz kecil, manakala binary search membahagi dua senarai yang telah diisih bagi carian pantas berskala besar.",
      },
      {
        id: "f3-3.1.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri-ciri berikut kepada kaedah **Bubble Sort** atau **Bucket Sort** (halaman 69–72 buku teks).",
        buckets: [
          { id: "bubble", label: "Bubble Sort" },
          { id: "bucket", label: "Bucket Sort" },
        ],
        cards: [
          { id: "c1", text: "Membandingkan dua item bersebelahan dan menukar tempat jika salah urutan", bucket: "bubble", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Sesuai digunakan untuk senarai yang mempunyai bilangan item yang sedikit", bucket: "bubble", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Mengasingkan item ke dalam beberapa baldi mengikut julat kategori terlebih dahulu", bucket: "bucket", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Sesuai digunakan untuk mengisih senarai yang mempunyai item yang amat banyak", bucket: "bucket", misconception: "mc-f3-31-ciri-umum" },
          { id: "c5", text: "Item di dalam setiap baldi diisih secara berasingan sebelum dicantumkan semula", bucket: "bucket", misconception: "mc-f3-31-bucket" },
        ],
        explanation:
          "Bubble sort membandingkan pasangan item bersebelahan (sesuai untuk senarai kecil), manakala bucket sort mengagihkan item mengikut julat baldi (sesuai untuk senarai besar).",
      },
      {
        id: "f3-3.1.1-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan situasi kehidupan harian berikut kepada kategori **Search (Carian)** atau **Sort (Isihan)**.",
        buckets: [
          { id: "search", label: "Search (Carian)" },
          { id: "sort", label: "Sort (Isihan)" },
        ],
        cards: [
          { id: "c1", text: "Erina mencari buah mangga di sepanjang ruang jualan pasar raya", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Shalina membuka halaman tengah buku panduan telefon untuk mencari nama James", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Posmen mengasingkan surat di pejabat pos mengikut negeri", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Guru menyusun senarai nama murid kelas mengikut urutan abjad A hingga Z", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Search mendapatkan item tertentu daripada senarai, manakala sort menyusun item mengikut tertib atau kategori.",
      },
      {
        id: "f3-3.1.1-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 3.1 buku teks, asingkan teknik-teknik algoritma berikut mengikut saiz senarai yang paling sesuai.",
        buckets: [
          { id: "sedikit", label: "Senarai Item Sedikit" },
          { id: "banyak", label: "Senarai Item Banyak" },
        ],
        cards: [
          { id: "c1", text: "Linear search", bucket: "sedikit", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Bubble sort", bucket: "sedikit", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Binary search", bucket: "banyak", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Bucket sort", bucket: "banyak", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Rajah 3.1 merumuskan linear search dan bubble sort sesuai untuk senarai item sedikit, manakala binary search dan bucket sort sesuai untuk senarai item banyak.",
      },
      {
        id: "f3-3.1.1-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Dalam Contoh 3.3 (`[12, 30, 35, 39, 42, 48, 50, 53, 62]`, item tengah ialah `42`), asingkan tindakan binary search yang betul mengikut nilai item yang dicari.",
        buckets: [
          { id: "kiri", label: "Abaikan 42 dan semua item di sebelah KANANNYA" },
          { id: "kanan", label: "Abaikan 42 dan semua item di sebelah KIRINYA" },
        ],
        cards: [
          { id: "c1", text: "Mencari nombor 35 (35 < 42)", bucket: "kiri", misconception: "mc-f3-31-binary-arah" },
          { id: "c2", text: "Mencari nombor 12 (12 < 42)", bucket: "kiri", misconception: "mc-f3-31-binary-arah" },
          { id: "c3", text: "Mencari nombor 50 (50 > 42)", bucket: "kanan", misconception: "mc-f3-31-binary-arah" },
          { id: "c4", text: "Mencari nombor 62 (62 > 42)", bucket: "kanan", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation:
          "Jika nilai carian lebih kecil daripada item tengah (42), abaikan 42 dan sebelah kanannya; jika lebih besar, abaikan 42 dan sebelah kirinya.",
      },
      {
        id: "f3-3.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam bidang pengkomputeran (nota fakta halaman 66 buku teks), berapakah nilai indeks bagi **item pertama** dalam sesuatu senarai?",
        options: [
          { id: "a", text: "0" },
          { id: "b", text: "1", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "-1", misconception: "mc-f3-31-indeks-sifar" },
          { id: "d", text: "2", misconception: "mc-f3-31-indeks-sifar" },
        ],
        answer: "a",
        explanation:
          "Indeks bagi sesuatu senarai sentiasa bermula dengan `0`, maka senarai 9 item mempunyai indeks `0` hingga `8`.",
      },
      {
        id: "f3-3.1.1-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam binary search, jika pengiraan titik pertengahan menghasilkan nombor perpuluhan seperti `2.5` (contohnya `(0 + 5) / 2`), indeks manakah yang dibaca oleh komputer?",
        options: [
          { id: "a", text: "Indeks 2" },
          { id: "b", text: "Indeks 3", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "Indeks 5", misconception: "mc-f3-31-indeks-sifar" },
          { id: "d", text: "Komputer berhenti dengan ralat", misconception: "mc-f3-31-indeks-sifar" },
        ],
        answer: "a",
        explanation:
          "Nota fakta halaman 66 menyatakan titik pertengahan berperpuluhan dibaca oleh komputer sebagai nombor bulat terkecil bagi indeks tersebut. Jadi `2.5` dibaca sebagai indeks `2`, bukan dibundarkan ke atas kepada `3`, dan tiada ralat berlaku.",
      },
      {
        id: "f3-3.1.1-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Merujuk Contoh 3.5 buku teks, diberi senarai `[4, 1, 9, 5, 3]`. Apakah susunan senarai selepas perbandingan pertama dan kedua menggunakan **bubble sort urutan menurun**?",
        options: [
          { id: "a", text: "4, 9, 1, 5, 3" },
          { id: "b", text: "1, 4, 9, 5, 3", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "4, 1, 9, 5, 3", misconception: "mc-f3-31-bubble-tukar" },
          { id: "d", text: "9, 4, 1, 5, 3", misconception: "mc-f3-31-bubble-tukar" },
        ],
        answer: "a",
        explanation:
          "Bagi urutan menurun, pasangan ditukar jika item kiri lebih kecil. Perbandingan pertama: `4 > 1`, tiada pertukaran. Perbandingan kedua: `1 < 9`, maka 1 dan 9 bertukar tempat menghasilkan `4, 9, 1, 5, 3`. Menukar 4 dan 1 ialah syarat urutan menaik, dan 9 tidak boleh melompat ke hadapan dalam dua perbandingan sahaja.",
      },
      {
        id: "f3-3.1.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah dua ciri **persamaan** utama antara algoritma *search* dan algoritma *sort* mengikut Rajah 3.1 buku teks?",
        options: [
          { id: "a", text: "Kedua-duanya memerlukan senarai dan algoritma" },
          { id: "b", text: "Kedua-duanya wajib mengisih item mengikut urutan menurun", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Kedua-duanya memerlukan senarai yang telah diisih", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Kedua-duanya memerlukan satu nilai sasaran carian T", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Rajah 3.1 menyatakan persamaan antara search dan sort ialah kedua-duanya memerlukan suatu senarai data dan memerlukan langkah algoritma. Nilai sasaran T hanya diperlukan oleh search, senarai terisih hanya wajib bagi binary search, dan sort boleh menyusun secara menaik atau menurun.",
      },
      {
        id: "f3-3.1.1-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Cikgu Indra perlu menyusun senarai nama 150 orang murid Tingkatan 3 mengikut peratus markah peperiksaan (Uji Kendiri 3.1 Soalan 3). Teknik isihan manakah paling sesuai?",
        options: [
          { id: "a", text: "Bucket sort" },
          { id: "b", text: "Bubble sort", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Linear search", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Binary search", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Tugas ini ialah isihan (sort), jadi linear search dan binary search tidak sesuai. Antara teknik sort, bubble sort sesuai untuk senarai kecil, manakala bucket sort lebih efisien untuk senarai yang banyak item seperti 150 rekod markah (diagihkan mengikut julat gred/puluhan).",
      },
      {
        id: "f3-3.1.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan **algoritma**?",
        options: [
          { id: "a", text: "Hasil akhir yang dipaparkan selepas sesuatu atur cara selesai dijalankan" },
          { id: "b", text: "Siri langkah yang jelas untuk menghasilkan output yang dikehendaki" },
          { id: "c", text: "Senarai item yang telah disusun mengikut urutan menaik atau menurun" },
          { id: "d", text: "Bahasa yang digunakan oleh pengatur cara untuk menulis kod arahan" },
        ],
        answer: "b",
        explanation: "Algoritma ialah siri langkah atau tindakan yang jelas. Langkah itu perlu dilaksanakan untuk menghasilkan output yang dikehendaki; ia bukan output itu sendiri dan bukan bahasa pengaturcaraan.",
      },
      {
        id: "f3-3.1.1-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Pembangunan algoritma melibatkan pembinaan langkah-langkah penyelesaian masalah. Menurut buku teks, pembangunan algoritma merupakan satu teknik apa?",
        options: [
          { id: "a", text: "Pengisihan" },
          { id: "b", text: "Pengecaman corak" },
          { id: "c", text: "Pengesanan ralat" },
          { id: "d", text: "Pengitlakan" },
        ],
        answer: "d",
        explanation: "Buku teks menyatakan bahawa pembangunan algoritma merupakan satu teknik pengitlakan. Teknik ini melibatkan pembinaan langkah-langkah penyelesaian masalah.",
      },
      {
        id: "f3-3.1.1-q13",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan pernyataan berikut: yang manakah **faedah** mengkaji dan membangunkan algoritma, dan yang manakah **bukan**?",
        buckets: [
          { id: "ya", label: "Faedah mengkaji algoritma" },
          { id: "bukan", label: "Bukan faedahnya" },
        ],
        cards: [
          { id: "c1", text: "Memahami cara komputer memproses urutan tindakan", bucket: "ya" },
          { id: "c2", text: "Belajar menulis algoritma yang teratur dan mudah difahami", bucket: "ya" },
          { id: "c3", text: "Belajar menulis algoritma dengan cekap", bucket: "ya" },
          { id: "c4", text: "Belajar menambah baik sesuatu algoritma", bucket: "ya" },
          { id: "c5", text: "Atur cara boleh dibina tanpa sebarang langkah", bucket: "bukan" },
          { id: "c6", text: "Algoritma tidak perlu disemak selepas ditulis", bucket: "bukan" },
        ],
        explanation: "Buku teks menyenaraikan empat faedah: memahami cara komputer memproses urutan tindakan, menulis algoritma yang teratur dan mudah difahami, menulisnya dengan cekap, dan menambah baik algoritma. Atur cara masih memerlukan algoritma dan masih perlu disemak.",
      },
      {
        id: "f3-3.1.1-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sebuah senarai mengandungi 5,000 nama yang tidak diisih. Mengapakah linear search mengambil masa yang panjang untuk senarai sebegini?",
        options: [
          { id: "a", text: "Nama perlu disemak satu demi satu" },
          { id: "b", text: "Senarai itu perlu diisih sebelum carian bermula", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Carian mesti bermula dengan nama di tengah senarai", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Nama perlu diasingkan ke dalam beberapa baldi dahulu", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation: "Linear search menyemak setiap item dalam senarai bermula dengan item pertama. Semakin banyak item, semakin banyak semakan yang mungkin perlu dibuat, jadi teknik ini tidak begitu efisien untuk senarai yang panjang.",
      },
      {
        id: "f3-3.1.1-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Farah mahu menggunakan bucket sort. Menurut buku teks, bilangan baldi yang diperlukan bergantung kepada apa?",
        options: [
          { id: "a", text: "Nilai item pertama dan nilai item terakhir dalam senarai" },
          { id: "b", text: "Arah isihan, sama ada menaik atau menurun" },
          { id: "c", text: "Pengatur cara dan bilangan item dalam senarai" },
          { id: "d", text: "Bilangan carian yang akan dibuat selepas isihan" },
        ],
        answer: "c",
        explanation: "Bilangan baldi tidak tetap. Ia bergantung kepada pengatur cara dan bilangan item dalam senarai yang perlu diisih.",
      },
      {
        id: "f3-3.1.1-q16",
        kind: "sort",
        skill: "analyse",
        prompt: "Setiap situasi di bawah menggunakan cara kerja satu teknik. Padankan situasi dengan tekniknya.",
        buckets: [
          { id: "ls", label: "Linear search" },
          { id: "bs", label: "Binary search" },
          { id: "bb", label: "Bubble sort" },
          { id: "bk", label: "Bucket sort" },
        ],
        cards: [
          { id: "c1", text: "Membuka laci pertama, kedua dan seterusnya sehingga kunci dijumpai", bucket: "ls" },
          { id: "c2", text: "Menyemak setiap beg di atas rak dari kiri ke kanan sehingga beg sendiri dijumpai", bucket: "ls" },
          { id: "c3", text: "Melihat fail di tengah rak yang tersusun, lalu mengabaikan separuh rak", bucket: "bs" },
          { id: "c4", text: "Membandingkan tinggi dua murid yang bersebelahan dan menukar tempat mereka", bucket: "bb" },
          { id: "c5", text: "Mengasingkan telur ke dalam bekas mengikut julat berat, lalu menyusun telur dalam setiap bekas", bucket: "bk" },
        ],
        explanation: "Lihat cara kerjanya: menyemak satu demi satu ialah linear search, bermula di tengah lalu mengabaikan separuh ialah binary search, membandingkan dua yang bersebelahan ialah bubble sort, dan mengasingkan ke dalam kumpulan dahulu ialah bucket sort.",
      },
      {
        id: "f3-3.1.1-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "Search dan sort hanya akan berlaku apabila terdapat apa?",
        options: [
          { id: "a", text: "Senarai atau pangkalan data" },
          { id: "b", text: "Nombor bulat atau nombor perpuluhan" },
          { id: "c", text: "Baldi atau julat nilai" },
          { id: "d", text: "Item yang telah diisih menaik", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation: "Search mendapatkan item daripada senarai dan sort menyusun item dalam senarai. Oleh itu, kedua-duanya hanya berlaku apabila ada senarai atau pangkalan data.",
      },
      {
        id: "f3-3.1.1-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Diberi senarai `[8, 15, 23, 42, 57]`. Item manakah yang berada pada **indeks 3**?",
        options: [
          { id: "a", text: "23", misconception: "mc-f3-31-indeks-sifar" },
          { id: "b", text: "57" },
          { id: "c", text: "15" },
          { id: "d", text: "42" },
        ],
        answer: "d",
        explanation: "Indeks menentukan kedudukan setiap item dan bermula dengan 0. Maka indeks 0 ialah 8, indeks 1 ialah 15, indeks 2 ialah 23 dan indeks 3 ialah 42.",
      },
      {
        id: "f3-3.1.1-q19",
        kind: "input",
        skill: "trace",
        prompt: "Linear search mencari nombor 9 dalam senarai `[4, 7, 9, 2]`, bermula dari kiri. Berapakah bilangan item yang disemak sehingga 9 dijumpai?",
        inputMode: "numeric",
        accept: ["3"],
        explanation: "4 disemak, kemudian 7, kemudian 9. Item telah dijumpai, jadi 2 tidak perlu disemak.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.2(i) — Pseudokod & Carta Alir bagi Linear Search
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.2-i",
    code: "3.1.2(i)",
    title: "Pseudokod & Carta Alir: Linear Search",
    titleMs: "Menulis Pseudokod dan Melukis Carta Alir bagi Linear Search",
    game: "parsons",
    objective:
      "Menulis, menyusun dan menjejak pseudokod serta carta alir bagi algoritma linear search.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.2-i-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.3 buku teks, susun baris pseudokod **linear search** untuk mencari nilai carian `T` dalam senarai `L` yang mempunyai `n = 10` item.",
        steps: [
          { id: "s1", text: "Mula & Setkan senarai L, n = 10, i = 0" },
          { id: "s2", text: "Masukkan nilai carian T" },
          { id: "s3", text: "for i < n: Jika Li == T, papar 'Item ada dalam senarai' dan langkau ke Tamat" },
          { id: "s4", text: "    Jika tidak, kira i = i + 1 dan Tamat jika" },
          { id: "s5", text: "Jika i >= n, papar 'Item tiada dalam senarai'" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "mc-f3-31-indeks-sifar",
        explanation:
          "Linear search memulakan `i = 0`, membaca `T`, menyemak `Li == T` sambil menambah `i = i + 1` selagi `i < n`, dan memaparkan tiada jika `i >= n`.",
      },
      {
        id: "f3-3.1.2-i-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.2 buku teks, susun langkah algoritma proses **linear search** dalam bahasa tabii.",
        steps: [
          { id: "s1", text: "Mula dengan item pertama dalam senarai" },
          { id: "s2", text: "Bandingkan item carian dengan item semasa dalam senarai" },
          { id: "s3", text: "Jika nilai item carian sama dengan item semasa, hentikan carian" },
          { id: "s4", text: "Jika tidak sama, ulang perbandingan dengan item berikutnya dalam senarai" },
          { id: "s5", text: "Tamatkan carian apabila item diperoleh atau semua item telah selesai disemak" },
        ],
        altOrders: [["s1", "s2", "s4", "s3", "s5"]],
        misconception: "mc-f3-31-ciri-umum",
        explanation:
          "Algoritma linear search menyemak item demi item secara berjujukan sehingga padanan ditemui atau senarai tamat. Langkah 'jika sama' dan 'jika tidak sama' ialah dua cabang bagi perbandingan yang sama, jadi kedua-dua cabang boleh ditulis dalam mana-mana urutan.",
      },
      {
        id: "f3-3.1.2-i-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran carta alir linear search (Rajah 3.4) **mengikut urutan pelaksanaan bagi carian yang gagal** (nilai `T` tiada dalam senarai), bermula daripada kemasukan nilai carian `T`.",
        steps: [
          { id: "s1", text: "Input: Masukkan nilai carian T" },
          { id: "s2", text: "Syarat gelung: Adakah i < n?" },
          { id: "s3", text: "Jika Ya (i < n): Semak syarat adakah Li == T?" },
          { id: "s4", text: "Jika Tidak (Li != T): Laksanakan proses i = i + 1 dan kembali ke syarat i < n?" },
          { id: "s5", text: "Jika Tidak (i < n palsu, iaitu i >= n): Papar 'Item tiada dalam senarai' dan TAMAT" },
        ],
        misconception: "mc-f3-31-ralat-alg",
        explanation:
          "Selagi `i < n` dan `Li != T`, indeks `i` ditambah 1 dan aliran berpatah balik ke syarat `i < n?`. Dalam carian yang gagal, keluar melalui cabang Tidak bagi `i < n?` berlaku paling akhir, iaitu selepas semua item disemak dan `i` mencapai `n`.",
      },
      {
        id: "f3-3.1.2-i-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 3.3 buku teks (`L = [1.3, 3.7, 4.8, 1.5, 2.5]`, item carian `T = 1.5`), susun jejak semakan meja linear search sehingga item ditemui.",
        steps: [
          { id: "s1", text: "Banding 1.3 dengan T → tidak sama, kira i = i + 1" },
          { id: "s2", text: "Banding 3.7 dengan T → tidak sama, kira i = i + 1" },
          { id: "s3", text: "Banding 4.8 dengan T → tidak sama, kira i = i + 1" },
          { id: "s4", text: "Banding 1.5 dengan T → sama, papar 'Item ada dalam senarai' dan berhenti" },
        ],
        misconception: "mc-f3-31-indeks-sifar",
        explanation:
          "Nilai `1.5` berada pada kedudukan ke-4 iaitu indeks `i = 3`, maka 4 perbandingan berlaku dari `i = 0` hingga `i = 3`.",
      },
      {
        id: "f3-3.1.2-i-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun pseudokod linear search untuk mencari satu nama murid `namaCari` di dalam senarai 5 orang pengawas `P`.",
        steps: [
          { id: "s1", text: "Mula & Setkan senarai P = ['Ali', 'Bala', 'Chong', 'Devi', 'Ema']" },
          { id: "s2", text: "Setkan n = 5 dan i = 0" },
          { id: "s3", text: "Masukkan namaCari" },
          { id: "s4", text: "for i < n: Jika Pi == namaCari, papar 'Jumpa' dan keluar gelung; Jika tidak, kira i = i + 1" },
          { id: "s5", text: "Jika i >= n, papar 'Nama tiada' dan Tamat" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"]],
        misconception: "mc-f3-31-indeks-sifar",
        explanation:
          "Struktur linear search yang sama digunakan sama ada item dalam senarai berupa nombor mahupun teks nama. Menetapkan `n` dan `i` serta memasukkan `namaCari` tidak bergantung antara satu sama lain, jadi kedua-dua langkah itu boleh bertukar urutan asalkan berlaku sebelum gelung.",
      },
      {
        id: "f3-3.1.2-i-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam pseudokod linear search Contoh 3.7 (halaman 74 buku teks), apakah yang diwakili oleh empat pemboleh ubah `L`, `T`, `i` dan `n`?",
        options: [
          { id: "a", text: "L = senarai, T = nilai carian, i = indeks, n = bilangan item" },
          { id: "b", text: "L = senarai, T = bilangan item, i = item semasa, n = nilai carian", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "c", text: "L = lajur, T = nilai carian, i = isihan, n = nombor indeks", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "d", text: "L = senarai, T = indeks terakhir, i = input, n = nilai tengah", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "a",
        explanation:
          "Nota fakta halaman 74 menjelaskan `L` (List), `T` (Target), `i` (index) dan `n` (number of items).",
      },
      {
        id: "f3-3.1.2-i-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Merujuk Uji Minda 3.6 (halaman 75 buku teks) bagi senarai `L = [10, 82, 5, 18, 27, 15, 44, 100, 42, 99]`, apakah output yang dipaparkan jika `T = 90`?",
        options: [
          { id: "a", text: "Item tiada dalam senarai" },
          { id: "b", text: "Item ada dalam senarai", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "99", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Tiada sebarang output dipaparkan", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Nombor `90` tidak wujud dalam senarai `L`. Selepas 10 semakan, `i` mencapai `10` (`i >= n`) lalu memaparkan `'Item tiada dalam senarai'`.",
      },
      {
        id: "f3-3.1.2-i-q08",
        kind: "mcq",
        skill: "trace",
        prompt: "**Linear search** digunakan untuk mencari `T = 44` dalam senarai `L = [10, 82, 5, 18, 27, 15, 44, 100, 42, 99]`. Berapakah bilangan semakan perbandingan `Li == T` yang berlaku sehingga `44` dijumpai?",
        options: [
          { id: "a", text: "7 kali" },
          { id: "b", text: "6 kali", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "10 kali", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "1 kali", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "`44` ialah item ke-7 (indeks `6`). Semakan berlaku pada `10 (0), 82 (1), 5 (2), 18 (3), 27 (4), 15 (5), 44 (6)` iaitu sebanyak 7 kali.",
      },
      {
        id: "f3-3.1.2-i-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi pernyataan `i = i + 1` di dalam carta alir linear search?",
        options: [
          { id: "a", text: "Menggerakkan indeks ke item berikutnya dalam senarai" },
          { id: "b", text: "Menambah 1 kepada nilai carian T sebelum dibandingkan semula", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Menukarkan kedudukan dua item bersebelahan dalam senarai", misconception: "mc-f3-31-bubble-tukar" },
          { id: "d", text: "Mengira indeks tengah bagi separuh senarai yang berikutnya", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Pernyataan `i = i + 1` dilaksanakan apabila item semasa belum sepadan, lalu carian bergerak selangkah ke indeks seterusnya. Nilai `T` tidak berubah, menukar item bersebelahan ialah bubble sort, dan indeks tengah ialah binary search.",
      },
      {
        id: "f3-3.1.2-i-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bilakah kes terburuk (bilangan semakan paling maksimum) berlaku dalam algoritma **linear search**?",
        options: [
          { id: "a", text: "Item berada di hujung senarai atau tiada dalam senarai" },
          { id: "b", text: "Item berada pada indeks 0, iaitu item pertama senarai", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "Item berada tepat di tengah-tengah senarai yang telah diisih menaik", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Senarai telah diisih menaik sebelum carian dimulakan", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Jika item berada di hujung senarai atau tidak wujud, linear search terpaksa menyemak kesemua `n` item satu demi satu.",
      },
      {
        id: "f3-3.1.2-i-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Pasangan manakah yang menerangkan **pseudokod** dan **carta alir** dengan betul?",
        options: [
          { id: "a", text: "Pseudokod: bentuk grafik; carta alir: bahasa yang boleh difahami" },
          { id: "b", text: "Pseudokod: senarai data yang diisih; carta alir: bentuk grafik" },
          { id: "c", text: "Pseudokod: bahasa yang boleh difahami; carta alir: bentuk grafik" },
          { id: "d", text: "Pseudokod: bahasa yang boleh difahami; carta alir: output atur cara" },
        ],
        answer: "c",
        explanation: "Kedua-duanya mewakili algoritma. Pseudokod menggunakan bahasa yang boleh difahami, manakala carta alir menggunakan bentuk grafik.",
      },
      {
        id: "f3-3.1.2-i-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Algoritma juga wujud dalam aktiviti harian seperti memasak. Antara berikut, yang manakah satu **algoritma** untuk memasak mi?",
        options: [
          { id: "a", text: "Mi, air, sayur, periuk dan sudu yang diperlukan" },
          { id: "b", text: "Rebus air, masukkan mi, kemudian toskan" },
          { id: "c", text: "Semangkuk mi yang sudah siap untuk dimakan" },
          { id: "d", text: "Mahu memasak mi yang sedap dengan cepat" },
        ],
        answer: "b",
        explanation: "Algoritma ialah satu set langkah yang teratur untuk mencapai hasil yang diinginkan. Senarai bahan, matlamat dan hasil bukan set langkah.",
      },
      {
        id: "f3-3.1.2-i-q13",
        kind: "mcq",
        skill: "analyse",
        prompt: "Rina menulis algoritma yang betul, tetapi rakannya melakukan langkah-langkah itu mengikut tertib yang salah. Apakah yang berkemungkinan berlaku?",
        options: [
          { id: "a", text: "Output tetap sama kerana semua langkah telah dilakukan" },
          { id: "b", text: "Langkah yang salah akan disusun semula secara automatik" },
          { id: "c", text: "Algoritma itu bertukar menjadi algoritma sort" },
          { id: "d", text: "Output yang diperoleh tidak seperti yang dikehendaki" },
        ],
        answer: "d",
        explanation: "Algoritma ialah set langkah yang teratur. Jika langkahnya tidak diikuti dengan betul, hasil atau output yang diperoleh berkemungkinan tidak seperti yang dikehendaki.",
      },
      {
        id: "f3-3.1.2-i-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah pseudokod dan carta alir perlu dibina sebelum menyelesaikan sesuatu masalah dalam bidang pengkomputeran?",
        options: [
          { id: "a", text: "Atur cara yang dibina tidak perlu diuji lagi" },
          { id: "b", text: "Langkahnya jelas dan ralat lebih mudah dikesan" },
          { id: "c", text: "Senarai data akan diisih sebelum carian bermula" },
          { id: "d", text: "Komputer tidak perlu lagi memproses sebarang data" },
        ],
        answer: "b",
        explanation: "Pseudokod dan carta alir menjadikan set langkah jelas dan mudah difahami. Pembinaannya juga memudahkan kita mengesan ralat jika output yang diperoleh salah.",
      },
      {
        id: "f3-3.1.2-i-q15",
        kind: "order",
        skill: "apply",
        prompt: "Cikgu Aiman mahu memaparkan **semua** markah 90 dan ke atas daripada senarai `L`. Susun pseudokodnya.",
        steps: [
          { id: "s1", text: "Setkan senarai L = [98, 76, 90, 78, 64]" },
          { id: "s2", text: "Setkan n = 5 dan i = 0" },
          { id: "s3", text: "for i < n" },
          { id: "s4", text: "    Jika Li >= 90, papar Li" },
          { id: "s5", text: "    Kira i = i + 1" },
          { id: "s6", text: "Tamat" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4", "s5", "s6"],
        ],
        misconception: "mc-f3-31-ralat-alg",
        explanation: "Indeks bermula dengan 0 dan setiap markah disemak dahulu sebelum `i` ditambah 1. Gelung tidak dihentikan apabila satu markah dijumpai kerana semua markah 90 dan ke atas perlu dipaparkan.",
      },
      {
        id: "f3-3.1.2-i-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Pseudokod linear search bermula dengan `i = 0` dan mencari `T = 16` dalam `L = [23, 7, 41, 16, 9, 38]`. Berapakah nilai `i` apabila mesej \"Item ada dalam senarai\" dipaparkan?",
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "4", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "5" },
          { id: "d", text: "2" },
        ],
        answer: "a",
        explanation: "`i` bertambah 1 setiap kali item tidak sama dengan `T`: 23 (i = 0), 7 (i = 1), 41 (i = 2), kemudian 16 dijumpai pada i = 3. Carian dihentikan di situ.",
      },
      {
        id: "f3-3.1.2-i-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Pseudokod linear search menggunakan gelung `for i < n` dengan `i = 0` pada permulaan. Senarai mempunyai 8 item dan nilai `T` **tiada** dalam senarai. Berapakah nilai `i` apabila gelung tamat?",
        options: [
          { id: "a", text: "7", misconception: "mc-f3-31-indeks-sifar" },
          { id: "b", text: "9" },
          { id: "c", text: "8" },
          { id: "d", text: "0" },
        ],
        answer: "c",
        explanation: "Semua item dari indeks 0 hingga 7 disemak. Selepas item terakhir, `i` menjadi 8, maka syarat `i < n` tidak lagi benar dan mesej \"Item tiada dalam senarai\" dipaparkan.",
      },
      {
        id: "f3-3.1.2-i-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Hampir semua bahasa pengaturcaraan sudah membekalkan search dan sort dalam pustakanya. Mengapakah murid masih perlu mempelajari pembinaan algoritmanya?",
        options: [
          { id: "a", text: "Supaya pustaka bahasa pengaturcaraan dapat dipadamkan" },
          { id: "b", text: "Supaya faham cara masalah dapat diselesaikan" },
          { id: "c", text: "Kerana search dan sort dalam pustaka tidak boleh digunakan" },
          { id: "d", text: "Kerana komputer tidak dapat memproses data dalam senarai" },
        ],
        answer: "b",
        explanation: "Dengan mempelajari pembinaan algoritma, murid memahami bagaimana masalah dapat diselesaikan dan bagaimana komputer memproses data. Pengetahuan ini boleh digunakan untuk masalah lain yang serupa.",
      },
      {
        id: "f3-3.1.2-i-q19",
        kind: "bug",
        skill: "debug",
        prompt: "Pseudokod linear search ini hanya dapat menemui item yang pertama. Jika item pertama bukan nilai `T`, carian menjadi salah. Tekan baris yang salah.",
        lines: [
          "Setkan L = [8, 3, 6], n = 3, i = 0",
          "Input T",
          "while i < n",
          "    Jika L[i] = T, papar i dan tamat",
          "    Kira i = i - 1",
          "Papar \"Item tiada dalam senarai\"",
        ],
        answer: 4,
        explanation: "Indeks perlu bergerak ke item seterusnya, jadi barisnya ialah `Kira i = i + 1`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.2(ii) — Pseudokod & Carta Alir bagi Binary Search
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.2-ii",
    code: "3.1.2(ii)",
    title: "Pseudokod & Carta Alir: Binary Search",
    titleMs: "Menulis Pseudokod dan Melukis Carta Alir bagi Binary Search",
    game: "trace-predict",
    objective:
      "Menulis dan menjejak pseudokod serta carta alir bagi algoritma binary search menggunakan indeks i, j dan titik pertengahan m.",
    draw: 10,
    items: [
      {
        id: "f3-3.1.2-ii-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.6 buku teks, jika sebuah senarai `L` mengandungi `n = 26` item (`A` hingga `Z`) dan indeks pertama `i = 0`, berapakah nilai permulaan indeks terakhir `j` (`j = n - 1`)?",
        accept: ["25"],
        inputMode: "numeric",
        placeholder: "Taip nilai j...",
        traps: [
          { answer: "26", misconception: "mc-f3-31-indeks-sifar" },
          { answer: "13", misconception: "mc-f3-31-indeks-sifar" },
        ],
        explanation:
          "Oleh sebab indeks bermula pada `0`, indeks terakhir `j` bagi 26 item ialah `26 - 1 = 25`.",
      },
      {
        id: "f3-3.1.2-ii-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi senarai terisih `L = [10, 20, 30, 40, 50, 60, 70]` (Aktiviti 3.4 buku teks, 7 item: `i = 0`, `j = 6`). Apakah **nilai item pertengahan `Lm`** pada semakan pertama?",
        accept: ["40"],
        inputMode: "numeric",
        placeholder: "Taip nilai item tengah...",
        traps: [
          { answer: "3", misconception: "mc-f3-31-indeks-sifar" },
          { answer: "30", misconception: "mc-f3-31-indeks-sifar" },
        ],
        explanation:
          "Indeks pertengahan `m = (0 + 6) / 2 = 3`. Item pada indeks `3` ialah `40`.",
      },
      {
        id: "f3-3.1.2-ii-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan senarai `L = [10, 20, 30, 40, 50, 60, 70]` (`i = 0, j = 6, m = 3, L3 = 40`), jika kita mencari `b = 30`, berapakah nilai baharu `j` selepas semakan pertama (`j = m - 1`)?",
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Taip indeks j baharu...",
        traps: [
          { answer: "4", misconception: "mc-f3-31-binary-arah" },
          { answer: "3", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation:
          "Oleh sebab `30 < 40` (`b < Lm`), separuh kanan diabaikan dengan mengemas kini `j = m - 1 = 3 - 1 = 2`.",
      },
      {
        id: "f3-3.1.2-ii-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Uji Kendiri 3.1 Soalan 2: diberi senarai `[6, 8, 10, 12, 14, 16, 18, 20]` (`i = 0`, `j = 7`). Berapakah indeks pertengahan `m = (0 + 7) // 2` pada lelaran pertama?",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip indeks m...",
        traps: [
          { answer: "3.5", misconception: "mc-f3-31-indeks-sifar" },
          { answer: "4", misconception: "mc-f3-31-indeks-sifar" },
        ],
        explanation:
          "`(0 + 7) / 2 = 3.5`; komputer mengambil nombor bulat terkecil iaitu indeks `3` (`L3 = 12`).",
      },
      {
        id: "f3-3.1.2-ii-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Binary search mencari nombor `14` dalam `L = [6, 8, 10, 12, 14, 16, 18, 20]`. Indeks pertengahan pertama ialah `m = 3`, iaitu `L3 = 12`. Oleh sebab `14 > 12`, nilai `i` dikemas kini menggunakan `i = m + 1`. Berapakah nilai baharu `i`?",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Taip indeks i baharu...",
        traps: [
          { answer: "2", misconception: "mc-f3-31-binary-arah" },
          { answer: "3", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation:
          "Apabila `b > Lm` (`14 > 12`), item tengah dan sebelah kirinya diabaikan melalui `i = m + 1 = 3 + 1 = 4`.",
      },
      {
        id: "f3-3.1.2-ii-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam Contoh 3.3 buku teks (`L = [12, 30, 35, 39, 42, 48, 50, 53, 62]`, mencari `35`), berapa kalikah perbandingan item pertengahan dilakukan sehingga `35 == 35` ditemui?",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip bilangan perbandingan...",
        traps: [
          { answer: "9", misconception: "mc-f3-31-ciri-umum" },
          { answer: "2", misconception: "mc-f3-31-indeks-sifar" },
        ],
        explanation:
          "Semakan 1: banding `35` dengan `42` (`m=4`). Semakan 2: banding `35` dengan `30` (`m=1`). Semakan 3: banding `35` dengan `35` (`m=2`) — selesai dalam `3` semakan!",
      },
      {
        id: "f3-3.1.2-ii-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan operator kemas kini indeks dalam pseudokod binary search apabila nilai carian lebih kecil daripada item tengah (`Jika b < Lm`):\n\n`j = m ____ 1`",
        accept: ["-"],
        placeholder: "Taip + atau -",
        traps: [
          { answer: "+", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation:
          "Jika `b < Lm`, batas kanan `j` dikecilkan ke sebelah kiri indeks tengah melalui `j = m - 1`.",
      },
      {
        id: "f3-3.1.2-ii-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah syarat WAJIB ke atas sesuatu senarai sebelum algoritma **binary search** boleh dilaksanakan?",
        options: [
          { id: "a", text: "Item dalam senarai mesti telah diisih" },
          { id: "b", text: "Item-item mesti disusun secara rawak sepenuhnya", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Bilangan item dalam senarai mesti nombor genap", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Senarai mesti mengandungi kurang daripada 100 item", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Langkah 1 algoritma binary search (Rajah 3.5) menetapkan item-item dalam senarai wajib diisih terlebih dahulu (contohnya urutan menaik). Bilangan item boleh ganjil atau genap kerana indeks tengah dibundarkan ke bawah, dan binary search paling berguna bagi senarai yang besar.",
      },
      {
        id: "f3-3.1.2-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt: "Teliti pseudokod binary search di bawah. Struktur kawalan apakah yang terdapat di dalam gelung `while`?",
        code: "while i <= j\n    Kira m = (i + j) / 2\n    Jika b == Lm\n        Papar 'Item ada dalam senarai' dan Keluar gelung\n    Jika tidak\n        Jika b < Lm\n            Kira j = m - 1\n        Jika tidak\n            Kira i = m + 1",
        options: [
          { id: "a", text: "Struktur kawalan pilihan bersarang" },
          { id: "b", text: "Struktur kawalan jujukan sahaja", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Struktur kawalan ulangan bersarang (gelung di dalam gelung)", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Struktur kawalan pilihan tunggal (satu `Jika` sahaja)", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Di dalam gelung `while`, binary search menggunakan pilihan bersarang: `Jika b == Lm`, dan di dalam `Jika tidak` terdapat `Jika b < Lm` (`j = m - 1`) atau `b > Lm` (`i = m + 1`). Gelung bersarang ialah ciri bubble sort, bukan binary search.",
      },
      {
        id: "f3-3.1.2-ii-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara situasi harian berikut, yang manakah mengaplikasikan prinsip **binary search** (halaman 77 buku teks)?",
        options: [
          { id: "a", text: "Membuka bahagian tengah kamus untuk mencari satu perkataan" },
          { id: "b", text: "Memeriksa setiap baju yang bersepah di dalam bakul satu demi satu", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Membaca setiap baris resit dari atas ke bawah untuk mencari harga", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Menyusun pinggan mengikut saiz dari kecil ke besar", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Kamus dan buku panduan telefon telah tersusun mengikut abjad, membolehkan carian bermula di tengah dan mengabaikan separuh halaman pada setiap langkah.",
      },
      {
        id: "f3-3.1.2-ii-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah binary search jauh lebih pantas berbanding linear search apabila mencari satu rekod dalam senarai **1,000 item yang telah diisih**?",
        options: [
          { id: "a", text: "Setiap perbandingan membuang separuh daripada baki senarai" },
          { id: "b", text: "Binary search melangkau terus ke indeks terakhir senarai", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Binary search menyemak dua item bersebelahan serentak dari kiri", misconception: "mc-f3-31-bubble-tukar" },
          { id: "d", text: "Binary search tidak memerlukan gelung atau pemboleh ubah indeks", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Pembahagian dua berulang kali mengurangkan 1,000 item kepada ~500 → 250 → 125 ... sehingga selesai dalam sekitar 10 perbandingan sahaja!",
      },
      {
        id: "f3-3.1.2-ii-q12",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah yang berlaku jika syarat `b == Lm` bernilai **Ya** di dalam carta alir binary search (Rajah 3.7)?",
        options: [
          { id: "a", text: "Mesej 'Item ada dalam senarai' dipaparkan dan carian tamat" },
          { id: "b", text: "Nilai `j` dikemas kini kepada `m - 1` dan gelung diteruskan", misconception: "mc-f3-31-binary-arah" },
          { id: "c", text: "Nilai `i` dikemas kini kepada `m + 1` dan gelung diteruskan", misconception: "mc-f3-31-binary-arah" },
          { id: "d", text: "Kesemua item diisih semula menggunakan bubble sort", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Apabila item carian `b` sama dengan item pertengahan `Lm`, carian telah berjaya lalu mesej dipaparkan dan algoritma tamat.",
      },
      {
        id: "f3-3.1.2-ii-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pseudokod binary search (Rajah 3.6), apakah yang diwakili oleh pemboleh ubah `m`, `b` dan `i`?",
        options: [
          { id: "a", text: "`m`: nilai item carian; `b`: kedudukan item pertengahan; `i`: bilangan item", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "b", text: "`m`: bilangan item dalam senarai; `b`: bilangan baldi; `i`: nilai item carian", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "c", text: "`m`: kedudukan item pertengahan; `b`: nilai item carian; `i`: kedudukan item" },
          { id: "d", text: "`m`: kedudukan item terakhir; `b`: nilai item pertama; `i`: nilai item carian", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "c",
        explanation: "`m` mewakili kedudukan item pertengahan, `b` mewakili nilai item carian dan `i` mewakili kedudukan item dalam senarai. Bilangan item pula diwakili oleh `n`.",
      },
      {
        id: "f3-3.1.2-ii-q21",
        kind: "order",
        skill: "understand",
        prompt: "Susun langkah binary search untuk mencari satu nombor dalam senarai.",
        steps: [
          { id: "s1", text: "Pastikan senarai telah diisih" },
          { id: "s2", text: "Cari item di tengah senarai" },
          { id: "s3", text: "Bandingkan item tengah dengan nombor yang dicari" },
          { id: "s4", text: "Tinggalkan separuh senarai yang tidak mengandungi nombor itu" },
          { id: "s5", text: "Ulang pada separuh yang tinggal sehingga carian tamat" },
        ],
        explanation: "Setiap pusingan membuang separuh senarai. Ini hanya boleh dibuat jika senarai telah diisih.",
      },
      {
        id: "f3-3.1.2-ii-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam penulisan pseudokod, bilakah **inden** menjadi amat penting?",
        options: [
          { id: "a", text: "Apabila banyak struktur kawalan digunakan" },
          { id: "b", text: "Apabila senarai mengandungi item yang sedikit sahaja" },
          { id: "c", text: "Apabila semua item dalam senarai ialah nombor" },
          { id: "d", text: "Apabila pseudokod hanya mempunyai satu output" },
        ],
        answer: "a",
        explanation: "Inden menunjukkan langkah yang berada di bawah sesuatu struktur kawalan. Apabila banyak struktur kawalan digunakan, tanpa inden sukar untuk melihat langkah yang mana milik struktur yang mana.",
      },
      {
        id: "f3-3.1.2-ii-q16",
        kind: "input",
        skill: "trace",
        prompt: "Binary search mencari `b = 63` dalam `L = [4, 9, 15, 22, 30, 41, 56, 63, 78]`. Item pertengahan pertama yang disemak ialah 30. Apakah item pertengahan **kedua** yang disemak?",
        accept: ["56"],
        inputMode: "numeric",
        placeholder: "Taip satu item daripada senarai",
        traps: [
          { answer: "63", misconception: "mc-f3-31-indeks-sifar" },
          { answer: "9", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation: "Oleh sebab 63 > 30, maka i = 5 dan j kekal 8. Indeks pertengahan baharu ialah (5 + 8)/2 = 6.5, dibaca sebagai 6, dan item pada indeks 6 ialah 56.",
      },
      {
        id: "f3-3.1.2-ii-q17",
        kind: "input",
        skill: "apply",
        prompt: "Satu senarai yang telah diisih mempunyai 16 item. Binary search bermula dengan `i = 0` dan `j` pada indeks terakhir. Berapakah nilai `m` yang pertama?",
        accept: ["7"],
        inputMode: "numeric",
        placeholder: "Taip satu nombor bulat",
        traps: [
          { answer: "8", misconception: "mc-f3-31-indeks-sifar" },
        ],
        explanation: "Indeks terakhir ialah 16 - 1 = 15. Maka m = (0 + 15)/2 = 7.5, dan komputer membacanya sebagai nombor bulat terkecil, iaitu 7.",
      },
      {
        id: "f3-3.1.2-ii-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Senarai `[Aina, Chong, Devi, Farid, Hana, Kumar, Siti]` telah diisih mengikut abjad. Binary search mencari **Chong** dan item pertengahan pertama ialah Farid. Nama manakah yang tinggal untuk carian seterusnya?",
        options: [
          { id: "a", text: "Hana, Kumar, Siti", misconception: "mc-f3-31-binary-arah" },
          { id: "b", text: "Aina, Chong, Devi, Farid" },
          { id: "c", text: "Chong, Devi, Farid" },
          { id: "d", text: "Aina, Chong, Devi" },
        ],
        answer: "d",
        explanation: "Chong berada sebelum Farid dalam urutan abjad, maka Farid dan semua nama selepasnya diabaikan. Nama yang tinggal ialah Aina, Chong dan Devi.",
      },
      {
        id: "f3-3.1.2-ii-q19",
        kind: "input",
        skill: "trace",
        prompt: "Binary search mencari `b = 36` dalam `L = [11, 24, 36, 47, 58]`. Berapakah bilangan item yang perlu dibandingkan dengan `b` sehingga carian dihentikan?",
        accept: ["1", "satu"],
        inputMode: "text",
        placeholder: "Taip bilangan item",
        traps: [
          { answer: "3", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation: "Indeks pertengahan pertama ialah (0 + 4)/2 = 2 dan L2 = 36. Item carian sama dengan item pertengahan, maka carian dihentikan selepas satu perbandingan sahaja.",
      },
      {
        id: "f3-3.1.2-ii-q20",
        kind: "mcq",
        skill: "apply",
        prompt: "Senarai manakah yang boleh **terus** dicari menggunakan binary search tanpa sebarang isihan dahulu?",
        options: [
          { id: "a", text: "[35, 21, 14, 8, 3]", misconception: "mc-f3-31-ciri-umum" },
          { id: "b", text: "[3, 14, 8, 21, 35]", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "[3, 8, 14, 21, 35]" },
          { id: "d", text: "[8, 3, 21, 14, 35]", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "c",
        explanation: "Binary search memerlukan item dalam senarai telah diisih mengikut urutan menaik. Hanya satu senarai yang setiap itemnya lebih besar daripada item sebelumnya.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.3(i) — Pseudokod & Carta Alir bagi Bubble Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.3-i",
    code: "3.1.3(i)",
    title: "Pseudokod & Carta Alir: Bubble Sort",
    titleMs: "Menulis Pseudokod dan Melukis Carta Alir bagi Bubble Sort",
    game: "parsons",
    objective:
      "Menulis, menyusun dan menjejak pseudokod serta carta alir bagi algoritma bubble sort termasuk pertukaran menggunakan pemboleh ubah temp.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.3-i-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.10 buku teks, susun tiga langkah pertukaran kedudukan (`swap`) antara `L[j]` dan `L[j+1]` menggunakan pemboleh ubah sementara `temp`. (`L[j+1]` ialah item pada indeks `j + 1`, iaitu item di sebelah kanan `L[j]`.)",
        steps: [
          { id: "s1", text: "temp = L[j]" },
          { id: "s2", text: "L[j] = L[j+1]" },
          { id: "s3", text: "L[j+1] = temp" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation:
          "Nilai asal `L[j]` disimpan dahulu di dalam `temp`, kemudian `L[j]` diisi dengan nilai `L[j+1]`, dan akhirnya `L[j+1]` mengambil nilai asal daripada `temp`.",
      },
      {
        id: "f3-3.1.3-i-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris pseudokod lengkap bagi **bubble sort urutan menaik** (Rajah 3.10 & Rajah 3.25 buku teks).",
        steps: [
          { id: "s1", text: "Mula & Setkan senarai L, n = bilangan item, i = 0, temp = 0" },
          { id: "s2", text: "for i < n - 1: Setkan j = 0" },
          { id: "s3", text: "    for j < n - i - 1: Jika L[j] > L[j+1], tukar kedudukan guna temp" },
          { id: "s4", text: "        Kira j = j + 1" },
          { id: "s5", text: "    Kira i = i + 1" },
          { id: "s6", text: "Papar senarai dan Tamat" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation:
          "Gelung luar `for i < n - 1` mengawal bilangan pusingan lelaran, manakala gelung dalam `for j < n - i - 1` membandingkan pasangan bersebelahan `L[j]` dan `L[j+1]`.",
      },
      {
        id: "f3-3.1.3-i-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.9 buku teks, susun langkah algoritma proses **bubble sort** dalam bahasa tabii.",
        steps: [
          { id: "s1", text: "Semak dan bandingkan item pertama dengan item kedua dalam senarai" },
          { id: "s2", text: "Jika kedua-dua item tidak mengikut urutan, tukarkan kedudukan kedua-duanya" },
          { id: "s3", text: "Teruskan perbandingan pasangan item bersebelahan seterusnya sehingga pasangan item terakhir" },
          { id: "s4", text: "Ulang keseluruhan pusingan semakan sehingga semua item dalam senarai berada dalam urutan yang betul" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation:
          "Seperti buih ringan yang naik ke permukaan air, setiap lelaran menggerakkan nilai ekstrem ke hujung senarai.",
      },
      {
        id: "f3-3.1.3-i-q04",
        kind: "order",
        skill: "trace",
        prompt:
          "Jejak perubahan senarai `[7, 2, 5, 4]` semasa **pusingan pertama (`i = 0`) bubble sort urutan menaik**.",
        steps: [
          { id: "s1", text: "Banding 7 dan 2 (7 > 2, tukar) → [2, 7, 5, 4]" },
          { id: "s2", text: "Banding 7 dan 5 (7 > 5, tukar) → [2, 5, 7, 4]" },
          { id: "s3", text: "Banding 7 dan 4 (7 > 4, tukar) → [2, 5, 4, 7]" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation:
          "Pusingan pertama membandingkan pasangan pada `j = 0`, `j = 1` dan `j = 2` mengikut urutan. Setiap kali `7` lebih besar daripada jirannya, ia ditukar ke kanan, jadi pada penghujung pusingan pertama (`i = 0`) nombor terbesar `7` telah terapung ke kedudukan paling kanan `[2, 5, 4, 7]`.",
      },
      {
        id: "f3-3.1.3-i-q05",
        kind: "order",
        skill: "apply",
        prompt: "**Bubble sort** menukar kedudukan dua item dengan bantuan pemboleh ubah `temp`. Bayangkan proses ini dengan **segelas susu**, **secawan kopi** dan satu **bekas kosong (`temp`)**. Susun langkah menukar kandungan gelas dan cawan itu, bermula dengan susu.",
        steps: [
          { id: "s1", text: "Tuangkan susu dari gelas ke dalam bekas kosong sementara (temp)" },
          { id: "s2", text: "Tuangkan kopi dari cawan ke dalam gelas yang kini kosong" },
          { id: "s3", text: "Tuangkan susu dari bekas sementara (temp) ke dalam cawan" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation:
          "Analogi gelas susu dan cawan kopi menerangkan mengapa pemboleh ubah `temp` wajib digunakan supaya nilai pertama tidak tertimpa dan hilang.",
      },
      {
        id: "f3-3.1.3-i-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam pseudokod bubble sort, apakah peranan pemboleh ubah `temp`?",
        options: [
          { id: "a", text: "Menyimpan satu nilai buat sementara semasa dua item ditukar" },
          { id: "b", text: "Mengira jumlah keseluruhan semua nombor dalam senarai", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "c", text: "Menyimpan bilangan baldi yang diperlukan dalam bucket sort", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "Menyimpan indeks titik pertengahan senarai dalam binary search", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "a",
        explanation:
          "`temp` (singkatan *temporary*) memegang nilai `L[j]` buat sementara waktu semasa dua item bersebelahan ditukar, supaya nilai itu tidak hilang dan kedua-dua item tidak menjadi nilai yang sama.",
      },
      {
        id: "f3-3.1.3-i-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Syarat perbandingan manakah digunakan dalam bubble sort untuk mengisih nombor dalam **urutan menaik** berbanding **urutan menurun**?",
        options: [
          { id: "a", text: "Urutan menaik menukar jika `L[j] > L[j+1]`; urutan menurun menukar jika `L[j] < L[j+1]`" },
          { id: "b", text: "Urutan menaik menukar jika `L[j] < L[j+1]`; urutan menurun menukar jika `L[j] > L[j+1]`", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "Kedua-duanya menggunakan `L[j] == L[j+1]`", misconception: "mc-f3-31-bubble-tukar" },
          { id: "d", text: "Urutan menaik tidak menggunakan sebarang syarat perbandingan", misconception: "mc-f3-31-bubble-tukar" },
        ],
        answer: "a",
        explanation:
          "Untuk urutan menaik (kecil ke besar), nilai lebih besar di kiri (`L[j] > L[j+1]`) ditolak ke kanan; untuk urutan menurun, nilai lebih kecil di kiri (`L[j] < L[j+1]`) ditukar.",
      },
      {
        id: "f3-3.1.3-i-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Merujuk Uji Minda 3.9 (halaman 82 buku teks): apakah yang berlaku dalam bubble sort jika terdapat **dua item bersebelahan yang mempunyai nilai yang sama** (contohnya `27.2` dan `27.2`)?",
        options: [
          { id: "a", text: "Kedua-dua item kekal di kedudukan asal" },
          { id: "b", text: "Salah satu nilai dipadamkan daripada senarai", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "Algoritma terhenti dengan ralat masa larian", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Kedua-dua nilai dijumlahkan menjadi satu item", misconception: "mc-f3-31-bubble-tukar" },
        ],
        answer: "a",
        explanation:
          "Syarat pertukaran `>` (atau `<`) bernilai Palsu kerana `27.2 > 27.2` adalah Palsu, maka tiada pertukaran berlaku. Kedua-dua item kekal pada kedudukan masing-masing dan perbandingan beralih ke pasangan seterusnya tanpa sebarang ralat.",
      },
      {
        id: "f3-3.1.3-i-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berapakah bilangan gelung `for` yang digunakan dalam carta alir bubble sort (Rajah 3.11 buku teks)?",
        options: [
          { id: "a", text: "Dua gelung `for` bersarang" },
          { id: "b", text: "Satu gelung `for` sahaja", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Dua gelung `for` berasingan, satu selepas yang lain", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "Tiga gelung `for` bersarang", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Bubble sort menggunakan dua gelung bersarang: gelung luar `i < n - 1` untuk pusingan lelaran dan gelung dalam `j < n - i - 1` untuk perbandingan pasangan bersebelahan. Dua gelung berasingan (agih, kemudian isih setiap baldi) ialah corak bucket sort.",
      },
      {
        id: "f3-3.1.3-i-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Bagi senarai `L` yang mempunyai `n = 6` item, berapakah bilangan maksimum pusingan gelung luar `for i < n - 1`?",
        options: [
          { id: "a", text: "5 pusingan" },
          { id: "b", text: "6 pusingan", misconception: "mc-f3-31-indeks-sifar" },
          { id: "c", text: "3 pusingan", misconception: "mc-f3-31-indeks-sifar" },
          { id: "d", text: "12 pusingan", misconception: "mc-f3-31-bubble-tukar" },
        ],
        answer: "a",
        explanation:
          "`n - 1 = 6 - 1 = 5`. Indeks `i` bermula pada `0` hingga `4`, iaitu sebanyak 5 pusingan.",
      },
      {
        id: "f3-3.1.3-i-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara berikut, yang manakah contoh **sort** dalam bidang pengkomputeran?",
        options: [
          { id: "a", text: "Menyalin semua fail ke dalam folder yang lain" },
          { id: "b", text: "Mendapatkan satu fail bernama Laporan", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Memadamkan rekod murid yang telah berpindah" },
          { id: "d", text: "Menyusun fail dalam folder mengikut tarikh" },
        ],
        answer: "d",
        explanation: "Sort merujuk kepada penyusunan data seperti nama, nombor, rekod dan fail dalam tertib tertentu. Menyalin, membuka atau memadam fail tidak menyusun apa-apa mengikut tertib.",
      },
      {
        id: "f3-3.1.3-i-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Senarai 800 nama ahli kelab mengandungi beberapa nama yang dimasukkan dua kali. Mengapakah senarai itu elok diisih dahulu sebelum data duplikasi dihapuskan?",
        options: [
          { id: "a", text: "Nama yang berulang lebih mudah dikesan" },
          { id: "b", text: "Isihan akan memadamkan nama yang berulang" },
          { id: "c", text: "Isihan mengurangkan bilangan ahli kelab itu" },
          { id: "d", text: "Nama yang berulang akan ditukar kepada nombor" },
        ],
        answer: "a",
        explanation: "Apabila data telah diisih, data yang berulang berada bersebelahan. Data itu lebih mudah dikesan untuk dihapuskan atau dicantumkan; isihan sendiri tidak memadamkannya.",
      },
      {
        id: "f3-3.1.3-i-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pseudokod bubble sort (Rajah 3.10), apakah yang diwakili oleh `i` dan `j`?",
        options: [
          { id: "a", text: "`i`: kedudukan item; `j`: bilangan lelaran", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "b", text: "`i`: bilangan lelaran; `j`: kedudukan item" },
          { id: "c", text: "`i`: bilangan item; `j`: nilai sementara", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "d", text: "`i`: nilai item carian; `j`: bilangan item", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "b",
        explanation: "`i` mewakili bilangan lelaran yang berlaku dalam gelung, manakala `j` mewakili kedudukan item dalam senarai `L`. Sebab itulah `Lj` dan item selepasnya yang dibandingkan.",
      },
      {
        id: "f3-3.1.3-i-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Bubble sort urutan menaik telah membandingkan semua pasangan item bersebelahan dalam senarai, dan **tiada penukaran kedudukan** berlaku. Apakah yang dapat dirumuskan?",
        options: [
          { id: "a", text: "Senarai telah diisih dan boleh dipaparkan" },
          { id: "b", text: "Senarai itu berada dalam urutan yang menurun", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "Item terbesar masih berada di awal senarai" },
          { id: "d", text: "Pemboleh ubah temp tidak diisytiharkan dahulu", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "a",
        explanation: "Jika tiada lagi penukaran kedudukan berlaku, setiap item sudah berada dalam urutan yang betul. Senarai yang telah diisih itu boleh dipaparkan.",
      },
      {
        id: "f3-3.1.3-i-q15",
        kind: "order",
        skill: "trace",
        prompt: "Senarai `[9, 4, 7, 1]` diisih mengikut urutan **menaik** menggunakan bubble sort. Susun keadaan senarai dari mula hingga selesai, iaitu selepas setiap pusingan penuh.",
        steps: [
          { id: "s1", text: "[9, 4, 7, 1]" },
          { id: "s2", text: "[4, 7, 1, 9]" },
          { id: "s3", text: "[4, 1, 7, 9]" },
          { id: "s4", text: "[1, 4, 7, 9]" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation: "Setiap pusingan membawa item terbesar yang tinggal ke kanan: 9 dahulu, kemudian 7, kemudian 4. Selepas tiga pusingan, semua item berada dalam urutan menaik.",
      },
      {
        id: "f3-3.1.3-i-q16",
        kind: "order",
        skill: "trace",
        prompt: "Senarai `[2, 6, 4, 9, 5]` diisih mengikut urutan **menurun** menggunakan bubble sort. Susun perbandingan yang berlaku dalam **pusingan pertama**.",
        steps: [
          { id: "s1", text: "2 < 6, tukar: [6, 2, 4, 9, 5]" },
          { id: "s2", text: "2 < 4, tukar: [6, 4, 2, 9, 5]" },
          { id: "s3", text: "2 < 9, tukar: [6, 4, 9, 2, 5]" },
          { id: "s4", text: "2 < 5, tukar: [6, 4, 9, 5, 2]" },
        ],
        misconception: "mc-f3-31-bubble-tukar",
        explanation: "Bagi urutan menurun, dua item bertukar tempat jika item pertama lebih kecil daripada item kedua. Item 2 lebih kecil daripada setiap jirannya, maka ia bergerak hingga ke hujung kanan.",
      },
      {
        id: "f3-3.1.3-i-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "Struktur kawalan ulangan manakah yang melakukan ulangan bagi sesuatu pernyataan untuk bilangan kali yang **telah ditetapkan**?",
        options: [
          { id: "a", text: "`Jika`" },
          { id: "b", text: "`Papar`" },
          { id: "c", text: "`for`" },
          { id: "d", text: "`Setkan`" },
        ],
        answer: "c",
        explanation: "Struktur `for` mengulang pernyataan untuk bilangan kali yang telah ditetapkan. Bubble sort menggunakannya kerana bilangan lelaran diketahui daripada bilangan item.",
      },
      {
        id: "f3-3.1.3-i-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah teknik isihan ini dinamakan **bubble** sort?",
        options: [
          { id: "a", text: "Senarai dipecahkan kepada dua seperti buih" },
          { id: "b", text: "Setiap item disimpan di dalam buih yang berasingan" },
          { id: "c", text: "Item yang sama akan hilang seperti buih yang pecah" },
          { id: "d", text: "Item bergerak seperti buih yang terapung" },
        ],
        answer: "d",
        explanation: "Item saling bertukar kedudukan sehingga berada pada urutan yang betul, seperti buih ringan yang terapung di permukaan air. Nama bubble sort datang daripada konsep ini.",
      },
      {
        id: "f3-3.1.3-i-q19",
        kind: "input",
        skill: "trace",
        prompt: "Bubble sort mengisih `[5, 2, 4]` secara **menaik**. Apakah senarai itu selepas pusingan pertama tamat? Taip tiga nombor, dipisahkan dengan koma.",
        inputMode: "text",
        accept: ["2,4,5", "[2,4,5]", "245"],
        explanation: "5 dan 2 dibandingkan lalu ditukar: 2, 5, 4. Kemudian 5 dan 4 ditukar: 2, 4, 5.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.3(ii) — Pseudokod & Carta Alir bagi Bucket Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.3-ii",
    code: "3.1.3(ii)",
    title: "Pseudokod & Carta Alir: Bucket Sort",
    titleMs: "Menulis Pseudokod dan Melukis Carta Alir bagi Bucket Sort",
    game: "parsons",
    objective:
      "Menulis dan menyusun pseudokod serta carta alir bagi algoritma bucket sort termasuk pengiraan bilangan baldi.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.3-ii-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.12 buku teks, susun kelima-lima langkah algoritma proses **bucket sort** mengikut tertib yang betul.",
        steps: [
          { id: "s1", text: "Wujudkan beberapa buah baldi kosong untuk menyimpan item secara sementara" },
          { id: "s2", text: "Tentukan julat kategori bagi setiap baldi" },
          { id: "s3", text: "Masukkan setiap item daripada senarai ke dalam baldi berdasarkan julat yang ditetapkan" },
          { id: "s4", text: "Isih item-item yang berada di dalam setiap baldi secara berasingan" },
          { id: "s5", text: "Cantumkan semua item yang telah diisih daripada baldi dan masukkan semula ke dalam senarai" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation:
          "Bucket sort melakukan dua peringkat isihan: agihan mengikut julat baldi diikuti isihan dalaman setiap baldi sebelum dicantumkan semula.",
      },
      {
        id: "f3-3.1.3-ii-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 3.13 buku teks, susun rangka pseudokod **bucket sort**.",
        steps: [
          { id: "s1", text: "Mula & Setkan senarai L, senaraiBaharu[], n = bilangan item, nB = bilangan baldi" },
          { id: "s2", text: "Wujudkan baldi kosong dan setkan i = 0" },
          { id: "s3", text: "for i < n: Masukkan senarai[i] ke dalam Baldi mengikut julat, kira i = i + 1" },
          { id: "s4", text: "Setkan j = 0; for j < nB: Jika Baldi[j] tidak kosong, isih item di dalamnya; kira j = j + 1" },
          { id: "s5", text: "Cantum dan masukkan item-item ke dalam senaraiBaharu[], papar senaraiBaharu[] dan Tamat" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation:
          "Gelung pertama (`i < n`) mengagihkan item ke dalam baldi; gelung kedua (`j < nB`) mengisih setiap baldi tidak kosong sebelum dicantum dan dipapar.",
      },
      {
        id: "f3-3.1.3-ii-q03",
        kind: "order",
        skill: "trace",
        prompt:
          "Berdasarkan Aktiviti 3.7 (diubah suai): isihkan senarai `[2, 9, 4, 6, 7, 1, 5, 3, 8]` dalam **urutan menurun** menggunakan bucket sort. Bagi 9 item, bilangan baldi ialah nB = ⌈√9⌉ = 3 (Baldi 1: julat `7–9`, Baldi 2: julat `4–6`, Baldi 3: julat `1–3`). Susun langkah pelaksanaannya.",
        steps: [
          { id: "s1", text: "Sediakan Baldi 1 (julat 7–9), Baldi 2 (julat 4–6) dan Baldi 3 (julat 1–3)" },
          { id: "s2", text: "Agihkan item: Baldi 1 menerima [9, 7, 8]; Baldi 2 menerima [4, 6, 5]; Baldi 3 menerima [2, 1, 3]" },
          { id: "s3", text: "Isih menurun dalam setiap baldi: [9, 8, 7], [6, 5, 4] dan [3, 2, 1]" },
          { id: "s4", text: "Cantumkan Baldi 1, Baldi 2 dan Baldi 3 menjadi [9, 8, 7, 6, 5, 4, 3, 2, 1]" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation:
          "Tiga baldi digunakan kerana ⌈√9⌉ = 3. Untuk urutan menurun keseluruhan, baldi berjulat nilai paling tinggi dicantumkan dahulu, dan setiap baldi diisih menurun sebelum dicantumkan.",
      },
      {
        id: "f3-3.1.3-ii-q04",
        kind: "order",
        skill: "trace",
        prompt:
          "Berdasarkan Contoh 3.6 buku teks (diubah suai kepada 9 huruf): isihkan `[H, C, D, A, F, G, B, E, I]` dalam urutan menaik menggunakan bucket sort. Bagi 9 item, bilangan baldi ialah nB = ⌈√9⌉ = 3. Susun proses yang berlaku.",
        steps: [
          { id: "s1", text: "Tetapkan 3 baldi: Baldi 1 (A–C), Baldi 2 (D–F) dan Baldi 3 (G–I)" },
          { id: "s2", text: "Masukkan item mengikut julat: [C, A, B], [D, F, E] dan [H, G, I]" },
          { id: "s3", text: "Isih setiap baldi dengan bubble sort: [A, B, C], [D, E, F] dan [G, H, I]" },
          { id: "s4", text: "Cantumkan semula semua baldi menjadi [A, B, C, D, E, F, G, H, I]" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation:
          "Pembahagian 9 huruf kepada ⌈√9⌉ = 3 julat huruf menjadikan isihan dalaman setiap baldi jauh lebih pendek sebelum semua baldi dicantumkan semula.",
      },
      {
        id: "f3-3.1.3-ii-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun tindakan pada gelung kedua carta alir bucket sort (`j < nB?`, Rajah 3.14) untuk menyemak setiap baldi.",
        steps: [
          { id: "s1", text: "Setkan indeks baldi pertama j = 0" },
          { id: "s2", text: "Semak syarat gelung: Adakah j < nB?" },
          { id: "s3", text: "Jika Ya: Semak adakah Baldi[j] kosong? Jika tidak kosong, isih item di dalam Baldi[j]" },
          { id: "s4", text: "Tambah pembilang baldi j = j + 1 dan ulang ke syarat j < nB?" },
          { id: "s5", text: "Apabila j < nB bernilai Tidak, cantumkan item ke senaraiBaharu[] dan papar" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation:
          "Setiap baldi disemak sama ada kosong; baldi yang mempunyai item akan diisih sebelum beralih ke baldi seterusnya.",
      },
      {
        id: "f3-3.1.3-ii-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk formula halaman 87 buku teks, nB = ⌈√n⌉ (iaitu had atas bagi punca kuasa dua n), berapakah bilangan baldi nB yang diperlukan bagi senarai yang mengandungi **15 item** (Contoh 3.10)?",
        options: [
          { id: "a", text: "4 buah baldi" },
          { id: "b", text: "3 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "15 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "8 buah baldi", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "√15 ≈ 3.873. Had atasnya (dibundarkan ke atas kepada integer) ialah 4, maka nB = 4 buah baldi. Membundarkan ke bawah memberi 3, manakala 15 dan 8 tidak menggunakan punca kuasa dua langsung.",
      },
      {
        id: "f3-3.1.3-ii-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Menggunakan formula nB = ⌈√n⌉ (had atas bagi punca kuasa dua n, halaman 87 buku teks), berapakah bilangan baldi bagi senarai yang mengandungi **20 item**?",
        options: [
          { id: "a", text: "5 buah baldi" },
          { id: "b", text: "4 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "10 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "20 buah baldi", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "√20 ≈ 4.472, dan had atasnya (dibundarkan ke atas) ialah `5` buah baldi, seperti contoh halaman 87. Membundarkan ke bawah memberi 4, manakala 10 dan 20 tidak menggunakan punca kuasa dua.",
      },
      {
        id: "f3-3.1.3-ii-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berapa kalikah proses pengisihan berlaku dalam algoritma **bucket sort** mengikut halaman 86 buku teks?",
        options: [
          { id: "a", text: "Dua kali (julat baldi, kemudian di dalam setiap baldi)" },
          { id: "b", text: "Sekali sahaja, semasa item diagihkan ke dalam baldi", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "Tiada, kerana bucket sort ialah algoritma carian", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Tiga kali (julat baldi, di dalam baldi, dan semasa dicantum)", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Isihan pertama mengagihkan item ke dalam julat baldi; isihan kedua menyusun item di dalam setiap baldi (contohnya menggunakan bubble sort). Langkah cantum hanya menggabungkan baldi yang sudah tersusun, jadi ia bukan isihan ketiga.",
      },
      {
        id: "f3-3.1.3-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah nota halaman 86 menyatakan **bucket sort perlu digunakan bersama-sama dengan isihan lain** (seperti bubble sort)?",
        options: [
          { id: "a", text: "Item dalam satu baldi yang sama masih belum tersusun" },
          { id: "b", text: "Bucket sort tidak boleh menerima nombor bulat", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "Setiap baldi hanya boleh menampung satu item sahaja", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "Baldi kosong perlu diisi dengan item daripada baldi lain", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Agihan ke dalam baldi hanya mengelompokkan julat (contohnya A–C menghasilkan `[C, A, B]`), maka kaedah isihan seperti bubble sort diperlukan untuk menyusun `[A, B, C]`.",
      },
      {
        id: "f3-3.1.3-ii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam pseudokod bucket sort (Rajah 3.13), apakah yang dilakukan apabila `Baldi[j]` didapati **kosong**?",
        options: [
          { id: "a", text: "Baldi itu tidak diisih; `j = j + 1` terus dilaksanakan" },
          { id: "b", text: "Algoritma terhenti kerana baldi kosong ialah ralat masa larian", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Semua baldi lain turut dikosongkan sebelum dicantum", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "Nilai 0 dimasukkan secara paksa ke dalam baldi itu", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Langkah 12.1 menyatakan `Jika Baldi[j] kosong: Kira j = j + 1` untuk terus menyemak baldi yang berikutnya.",
      },
      {
        id: "f3-3.1.3-ii-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pseudokod bucket sort (Rajah 3.13), apakah yang diwakili oleh `nB`, `j` dan `i`?",
        options: [
          { id: "a", text: "`nB`: kedudukan baldi; `j`: bilangan baldi; `i`: bilangan item", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "b", text: "`nB`: bilangan baldi; `j`: kedudukan baldi; `i`: kedudukan item" },
          { id: "c", text: "`nB`: bilangan item; `j`: kedudukan item; `i`: kedudukan baldi", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "d", text: "`nB`: bilangan baldi; `j`: kedudukan item; `i`: kedudukan baldi", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "b",
        explanation: "`nB` mewakili bilangan baldi yang diperlukan, `j` mewakili kedudukan baldi dan `i` mewakili kedudukan item dalam senarai. Oleh itu gelung `j < nB` melawat baldi, bukan item.",
      },
      {
        id: "f3-3.1.3-ii-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Item `[35, 12, 58, 27, 44, 9]` dimasukkan ke dalam tiga baldi: Baldi 1 (1 hingga 20), Baldi 2 (21 hingga 40) dan Baldi 3 (41 hingga 60). Item manakah berada di dalam **Baldi 2** sejurus selepas semua item dimasukkan?",
        options: [
          { id: "a", text: "12 dan 9" },
          { id: "b", text: "35 dan 27" },
          { id: "c", text: "35, 27 dan 44" },
          { id: "d", text: "58 dan 44" },
        ],
        answer: "b",
        explanation: "Setiap item masuk ke dalam baldi yang julatnya meliputi nilai item itu. Hanya 35 dan 27 berada antara 21 hingga 40.",
      },
      {
        id: "f3-3.1.3-ii-q13",
        kind: "order",
        skill: "trace",
        prompt: "Senarai jisim `[72, 15, 48, 33, 90, 26, 61]` diisih mengikut urutan **menaik** dengan bucket sort menggunakan tiga baldi. Susun langkahnya.",
        steps: [
          { id: "s1", text: "Wujudkan tiga baldi dan tentukan julat 1 hingga 30, 31 hingga 60 dan 61 hingga 90" },
          { id: "s2", text: "Masukkan item: [15, 26], [48, 33] dan [72, 90, 61]" },
          { id: "s3", text: "Isih setiap baldi: [15, 26], [33, 48] dan [61, 72, 90]" },
          { id: "s4", text: "Cantumkan item daripada semua baldi ke dalam senaraiBaharu[ ]" },
          { id: "s5", text: "Papar [15, 26, 33, 48, 61, 72, 90]" },
        ],
        misconception: "mc-f3-31-bucket",
        explanation: "Bucket sort menyediakan baldi dan julat dahulu, kemudian memasukkan item, mengisih setiap baldi dan akhir sekali mencantumkan semua baldi sebelum senarai dipaparkan.",
      },
      {
        id: "f3-3.1.3-ii-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Menggunakan formula nB = had atas √n, berapakah bilangan baldi bagi senarai yang mengandungi **40 item**?",
        options: [
          { id: "a", text: "6 buah", misconception: "mc-f3-31-bucket" },
          { id: "b", text: "20 buah", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "40 buah", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "7 buah" },
        ],
        answer: "d",
        explanation: "√40 ialah kira-kira 6.32. Had atasnya ialah 7, maka 7 buah baldi diperlukan.",
      },
      {
        id: "f3-3.1.3-ii-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam pseudokod bucket sort, di manakah item dicantumkan selepas semua baldi diisih, sebelum hasilnya dipaparkan?",
        options: [
          { id: "a", text: "`senaraiBaharu[ ]`" },
          { id: "b", text: "`Baldi[j]`" },
          { id: "c", text: "`temp`", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "d", text: "`nB`", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: "a",
        explanation: "Item daripada setiap baldi dicantumkan dan dimasukkan ke dalam `senaraiBaharu[ ]`. Senarai inilah yang dipaparkan kerana ia mengandungi item yang telah diisih.",
      },
      {
        id: "f3-3.1.3-ii-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Sejurus sebelum gelung `for j < nB` bermula, kandungan baldi ialah `Baldi[0] = [8, 3, 6]`, `Baldi[1] = [ ]` dan `Baldi[2] = [25, 21]`. Baldi manakah yang akan **diisih** dalam gelung itu?",
        options: [
          { id: "a", text: "`Baldi[1]` sahaja" },
          { id: "b", text: "`Baldi[0]` sahaja" },
          { id: "c", text: "`Baldi[0]` dan `Baldi[2]`" },
          { id: "d", text: "`Baldi[0]`, `Baldi[1]` dan `Baldi[2]`" },
        ],
        answer: "c",
        explanation: "Setiap baldi disemak sama ada kosong atau tidak. Baldi[1] kosong, maka ia dilangkau; baldi yang tidak kosong, iaitu Baldi[0] dan Baldi[2], diisih.",
      },
      {
        id: "f3-3.1.3-ii-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Senarai `[14, 7, 11, 2]` diisih menaik dengan dua baldi: Baldi 1 (1 hingga 8) dan Baldi 2 (9 hingga 16). Jika **isihan kedua** di dalam setiap baldi tidak dilakukan, apakah senarai yang terhasil selepas dicantumkan?",
        options: [
          { id: "a", text: "[7, 2, 14, 11]" },
          { id: "b", text: "[2, 7, 11, 14]", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "[14, 7, 11, 2]" },
          { id: "d", text: "[14, 11, 7, 2]" },
        ],
        answer: "a",
        explanation: "Isihan pertama hanya mengasingkan item mengikut julat: [7, 2] dan [14, 11]. Tanpa isihan kedua di dalam baldi, hasil cantuman ialah [7, 2, 14, 11] yang belum tersusun sepenuhnya.",
      },
      {
        id: "f3-3.1.3-ii-q18",
        kind: "sort",
        skill: "apply",
        prompt: "Langkah pertama bucket sort: masukkan setiap nombor ke dalam baldi yang betul.",
        buckets: [
          { id: "b1", label: "Baldi 1 (1 hingga 10)" },
          { id: "b2", label: "Baldi 2 (11 hingga 20)" },
          { id: "b3", label: "Baldi 3 (21 hingga 30)" },
        ],
        cards: [
          { id: "c1", text: "9", bucket: "b1" },
          { id: "c2", text: "4", bucket: "b1" },
          { id: "c3", text: "18", bucket: "b2" },
          { id: "c4", text: "12", bucket: "b2" },
          { id: "c5", text: "30", bucket: "b3" },
          { id: "c6", text: "27", bucket: "b3" },
        ],
        explanation: "Setiap nombor masuk ke baldi yang julatnya mengandungi nombor itu. Selepas itu, setiap baldi diisih dan semua baldi dicantumkan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.4(i) — Mengesan & Membaiki Ralat Algoritma Search
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.4-i",
    code: "3.1.4(i)",
    title: "Mengesan & Membaiki Ralat: Search",
    titleMs: "Mengesan dan Membaiki Ralat bagi Algoritma Search",
    game: "bug-hunt",
    objective:
      "Mengesan dan membaiki ralat logik serta sintaks dalam pseudokod dan carta alir melibatkan linear search dan binary search.",
    draw: 9,
    items: [
      {
        id: "f3-3.1.4-i-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Contoh 3.11 buku teks (pseudokod Melanie hanya menyemak nilai pertama berulang kali tanpa henti), klik baris yang menyebabkan `i` tidak pernah bertambah ke item seterusnya.",
        lines: [
          "Setkan i = 0, n = 12, T = 8",
          "for i < n",
          "    Jika Li == T: Papar T dan Keluar gelung",
          "    Jika tidak: Kira n = n + 1",
          "Tamat",
        ],
        answer: 3,
        lineTraps: {
          "1": "mc-f3-31-ralat-alg",
        },
        explanation:
          "Cabang `Jika tidak` menambah `n`, bukannya `i`. Oleh itu `i` kekal `0`, item pertama `L0` disemak berulang kali, dan syarat `i < n` sentiasa benar kerana `n` terus bertambah (gelung tanpa henti). Baris itu sepatutnya `Jika tidak: Kira i = i + 1`.",
      },
      {
        id: "f3-3.1.4-i-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Contoh 3.11 buku teks (Melanie ingin memaparkan nilai carian `T` iaitu `8` apabila dijumpai, tetapi tersilap memaparkan bilangan item `12`), klik baris yang mempunyai ralat.",
        lines: [
          "Masukkan satu nilai carian T",
          "for i < n",
          "    Jika Li == T",
          "        Papar n",
          "        Keluar gelung",
          "    Jika tidak: Kira i = i + 1",
        ],
        answer: 3,
        lineTraps: {
          "0": "mc-f3-31-ralat-alg",
        },
        explanation:
          "`n` mewakili bilangan item dalam senarai (`12`). Baris ke-4 sepatutnya `Papar T` kerana `T` ialah nilai carian yang dijumpai.",
      },
      {
        id: "f3-3.1.4-i-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Contoh 3.11 buku teks: Melanie mahu pengguna memberi nilai carian `T` sebelum carian bermula, tetapi semakan `Li == T` dalam gelung dibuat dengan `T` yang belum mempunyai nilai. Klik baris yang menyebabkan ralat ini.",
        lines: [
          "Isytihar pemboleh ubah i, n, T",
          "Setkan i = 0, n = 12",
          "Papar T",
          "for i < n",
          "    Jika Li == T: Papar T dan Keluar gelung",
          "    Jika tidak: Kira i = i + 1",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f3-31-indeks-sifar",
        },
        explanation:
          "Baris `Papar T` ialah arahan output, jadi `T` hanya dipaparkan dan tidak pernah menerima nilai. Baris itu sepatutnya `Masukkan satu nilai carian T` (input) supaya `Li == T` mempunyai nilai sasaran sebelum gelung bermula.",
      },
      {
        id: "f3-3.1.4-i-q04",
        kind: "bug",
        skill: "debug",
        prompt: "Pseudokod binary search ini mempunyai satu baris yang tersilap menggunakan operator umpukan `=` dan bukannya operator perbandingan `==`. Klik baris itu.",
        lines: [
          "Masukkan nilaiCari",
          "Setkan indeksAwal = 0, indeksAkhir = n - 1",
          "while indeksAwal <= indeksAkhir",
          "    indeksTengah = (indeksAwal + indeksAkhir) // 2",
          "    nilaiTengah = L[indeksTengah]",
          "    Jika nilaiTengah = nilaiCari",
          "        Papar nilaiCari & Keluar gelung",
          "    Jika nilaiCari < nilaiTengah: indeksAkhir = indeksTengah - 1",
          "    Jika nilaiCari > nilaiTengah: indeksAwal = indeksTengah + 1",
        ],
        answer: 5,
        lineTraps: {
          "3": "mc-f3-31-indeks-sifar",
        },
        explanation:
          "Dalam syarat pilihan `Jika`, perbandingan kesamaan wajib ditulis `Jika nilaiTengah == nilaiCari` dan bukannya `=`. Tanda `=` pada baris lain ialah umpukan nilai yang betul.",
      },
      {
        id: "f3-3.1.4-i-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mempunyai **ralat logik arah binary search** apabila nilai carian `b` lebih kecil daripada `Lm`.",
        lines: [
          "while i <= j",
          "    Setkan m = (i + j) // 2",
          "    Jika b == Lm: Papar 'Ada' & Keluar gelung",
          "    Jika b < Lm: Kira i = m + 1",
          "    Jika b > Lm: Kira i = m + 1",
        ],
        answer: 3,
        lineTraps: {
          "1": "mc-f3-31-indeks-sifar",
          "4": "mc-f3-31-binary-arah",
        },
        explanation:
          "Apabila `b < Lm`, carian sepatutnya bergerak ke separuh KIRI dengan `Kira j = m - 1`, bukannya menggerakkan `i = m + 1` ke kanan. Baris terakhir (`b > Lm`: `i = m + 1`) sudah betul kerana separuh kiri diabaikan apabila nilai carian lebih besar. Syarat `i <= j` juga betul; syarat `i < j` dalam Rajah 3.6 buku teks berhenti sebelum item terakhir yang tinggal disemak.",
      },
      {
        id: "f3-3.1.4-i-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Uji Minda 3.14 (halaman 94 buku teks): senarai `L` mempunyai `n = 12` item (indeks `0` hingga `11`). Klik baris yang menyebabkan capaian melepasi batas indeks senarai (`L12` tidak wujud).",
        lines: [
          "Setkan senarai L (12 item, indeks 0 hingga 11)",
          "Setkan i = 0, n = 12",
          "Masukkan satu nilai carian T",
          "for i <= n",
          "    Jika Li == T: Papar T dan Keluar gelung",
          "    Jika tidak: Kira i = i + 1",
        ],
        answer: 3,
        lineTraps: {
          "1": "mc-f3-31-indeks-sifar",
        },
        explanation:
          "Menukar `for i < n` kepada `for i <= n` menyebabkan gelung cuba menyemak `L12` apabila `i = 12`, sedangkan indeks terakhir hanyalah `11`!",
      },
      {
        id: "f3-3.1.4-i-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mengandungi ralat pada pengisytiharan indeks pertama senarai sehingga item pertama (`L0`) terlepas daripada carian.",
        lines: [
          "Setkan senarai L = [15, 22, 38, 41, 59]",
          "Setkan n = 5",
          "Setkan i = 1",
          "Masukkan nilai carian T",
          "for i < n",
          "    Jika Li == T: Papar 'Jumpa' dan Keluar gelung",
          "    Jika tidak: Kira i = i + 1",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f3-31-indeks-sifar",
        },
        explanation:
          "Indeks senarai bermula dengan `0`. Memulakan `Setkan i = 1` menyebabkan item pertama `15` pada `L0` tidak pernah disemak.",
      },
      {
        id: "f3-3.1.4-i-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah dua teknik semakan utama yang dinyatakan pada halaman 90 buku teks untuk mengesan ralat pada pseudokod dan carta alir?",
        options: [
          { id: "a", text: "Semakan meja dan semakan langkah demi langkah" },
          { id: "b", text: "Semakan sintaks dan semakan ejaan automatik", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Pengujian alfa oleh pengatur cara dan pengujian beta oleh pengguna", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Teknik leraian dan teknik pengecaman corak", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Halaman 90 menyenaraikan semakan meja (*desk checking*) dan semakan langkah demi langkah (*stepping through*). Kedua-duanya digunakan pada pseudokod dan carta alir sebelum atur cara dikodkan; leraian dan pengecaman corak ialah teknik pemikiran komputasional, bukan teknik mengesan ralat.",
      },
      {
        id: "f3-3.1.4-i-q09",
        kind: "mcq",
        skill: "analyse",
        prompt: "Apakah jenis ralat yang dilakukan apabila algoritma berulang tanpa henti dan memaparkan pemboleh ubah yang salah?",
        options: [
          { id: "a", text: "Ralat logik" },
          { id: "b", text: "Ralat perkakasan", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Ralat pangkalan data", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Ralat rangkaian", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Kesilapan aliran gelung (tiada `i = i + 1`) dan tersalah papar pemboleh ubah (`Papar n` bukannya `Papar T`) berpunca daripada kesilapan logik pengatur cara.",
      },
      {
        id: "f3-3.1.4-i-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah ralat logik dianggap paling sukar dikesan dan dibaiki berbanding ralat sintaks (Uji Minda 3.11)?",
        options: [
          { id: "a", text: "Tiada mesej ralat dipaparkan, jadi aliran nilai perlu dijejak sendiri" },
          { id: "b", text: "Penterjemah menandakan baris ralat logik dengan warna merah", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Atur cara terus terhenti sebelum sempat memaparkan sebarang output", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Ralat logik hanya muncul selepas atur cara dipasang pada komputer lain", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Atur cara yang mempunyai ralat logik masih berjalan tanpa mesej ralat, tetapi outputnya salah. Tanpa petunjuk automatik, pengatur cara perlu menjejak aliran nilai menggunakan sampel data melalui semakan meja langkah demi langkah.",
      },
      {
        id: "f3-3.1.4-i-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Pseudokod dan carta alir yang ditulis oleh Faiz mengandungi ralat. Apakah kesannya terhadap atur cara yang dibangunkan daripadanya?",
        options: [
          { id: "a", text: "Ralat itu dibaiki sendiri semasa atur cara dijalankan" },
          { id: "b", text: "Atur cara tetap betul kerana pseudokod hanya lakaran" },
          { id: "c", text: "Senarai data dalam atur cara bertukar menjadi carta alir" },
          { id: "d", text: "Output yang dikehendaki tidak dapat dihasilkan" },
        ],
        answer: "d",
        explanation: "Atur cara dibangunkan berpandukan pseudokod dan carta alir. Jika terdapat ralat di situ, atur cara tidak dapat menghasilkan output yang dikehendaki.",
      },
      {
        id: "f3-3.1.4-i-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Bilakah pseudokod dan carta alir yang telah dibina perlu disemak, dan mengapa?",
        options: [
          { id: "a", text: "Selepas atur cara diuji, supaya output yang salah dapat dipaparkan" },
          { id: "b", text: "Sebelum algoritma dibina, supaya senarai dapat diisih mengikut urutan" },
          { id: "c", text: "Sebelum atur cara diuji, supaya ralat dapat dikesan dan dibaiki" },
          { id: "d", text: "Selepas atur cara digunakan, supaya pseudokod tidak perlu dibaiki lagi" },
        ],
        answer: "c",
        explanation: "Pseudokod dan carta alir perlu disemak sebelum atur cara diuji. Dengan cara ini, semua ralat dapat dikesan dan dibaiki lebih awal.",
      },
      {
        id: "f3-3.1.4-i-q14",
        kind: "bug",
        skill: "debug",
        prompt: "Linear search ini sepatutnya berhenti apabila item sama dengan nilai carian `T`, tetapi ia tidak menemui `T = 17` walaupun 17 ada dalam senarai. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan L = [21, 34, 17, 50], n = 4, i = 0",
          "Masukkan satu nilai carian T",
          "for i < n",
          "    Jika Li == n: Papar T dan Keluar gelung",
          "    Jika tidak: Kira i = i + 1",
          "Tamat",
        ],
        answer: 3,
        lineTraps: { "4": "mc-f3-31-ralat-alg" },
        explanation: "Setiap item perlu dibandingkan dengan nilai carian `T`. Baris itu membandingkan item dengan `n`, iaitu bilangan item, maka syaratnya sepatutnya `Li == T`.",
      },
      {
        id: "f3-3.1.4-i-q15",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara Melanie menyemak item pertama sahaja berulang kali apabila item itu bukan nilai carian. Klik baris yang menyebabkan masalah ini.",
        lines: [
          "Setkan senarai L = [14, 9, 26, 31, 5]",
          "Setkan i = 0 dan n = 5",
          "Masukkan satu nilai carian T",
          "for i < n",
          "    Jika Li == T: Papar T dan Keluar gelung",
          "    Jika tidak: Ulang semakan",
          "Tamat",
        ],
        answer: 5,
        explanation: "Baris `Jika tidak` hanya mengulang semakan tanpa mengubah `i`, maka item pertama disemak semula setiap kali. Baris itu sepatutnya mengira `i = i + 1` supaya item seterusnya disemak.",
      },
      {
        id: "f3-3.1.4-i-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Apabila nilai `T` tiada dalam senarai, mesej \"Item tiada dalam senarai\" tidak pernah dipaparkan. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan i = 0",
          "Masukkan nilai carian T",
          "for i < n",
          "    Jika Li == T: Papar 'Item ada dalam senarai' dan Langkau ke Tamat",
          "    Jika tidak: Kira i = i + 1",
          "Jika i < n: Papar 'Item tiada dalam senarai'",
          "Tamat",
        ],
        answer: 5,
        lineTraps: { "2": "mc-f3-31-ralat-alg" },
        explanation: "Selepas semua item disemak, `i` sama dengan `n`. Oleh itu syarat bagi mesej tersebut sepatutnya `i >= n`, bukan `i < n`.",
      },
      {
        id: "f3-3.1.4-i-q17",
        kind: "bug",
        skill: "debug",
        prompt: "Segmen ini berada di dalam gelung binary search. Kedudukan item pertengahan `m` yang dikira selalu salah. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan m = (i - j)/2",
          "Jika b == Lm",
          "    Papar 'Item ada dalam senarai' dan Keluar gelung",
          "Jika tidak",
          "    Jika b < Lm: Kira j = m - 1",
          "    Jika tidak: Kira i = m + 1",
        ],
        answer: 0,
        lineTraps: { "4": "mc-f3-31-binary-arah", "5": "mc-f3-31-binary-arah" },
        explanation: "Indeks pertengahan ditentukan dengan formula `m = (i + j)/2`. Menolak `j` daripada `i` tidak memberikan kedudukan di tengah senarai.",
      },
      {
        id: "f3-3.1.4-i-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pseudokod linear search ini ditulis untuk mencari dan memaparkan nilai 8. Antara berikut, yang manakah **BUKAN** ralat dalam pseudokod ini?",
        code: "1 Mula\n2 Setkan senarai L = [3, 7, 2, 9, 6, 4, 1, 5, 8, 10, 11, 13]\n3 Isytihar pemboleh ubah i, n, T\n4 Setkan i = 0\n5 Setkan n = 12\n6 for i < n\n  6.1 Jika Li == T\n      6.1.1 Papar n\n      6.1.2 Keluar gelung\n  6.2 Jika tidak\n      6.2.1 Ulang Langkah 6\n  6.3 Tamat jika\n7 Tamat",
        options: [
          { id: "a", text: "Nilai carian `T` tidak dimasukkan" },
          { id: "b", text: "Senarai `L` belum diisih" },
          { id: "c", text: "Pemboleh ubah `n` yang dipaparkan" },
          { id: "d", text: "Nilai `i` tidak ditambah 1" },
        ],
        answer: "b",
        explanation: "Tiga ralatnya ialah nilai carian `T` tidak dimasukkan, `n` dipaparkan dan bukannya `T`, dan `i` tidak ditambah 1. Linear search tidak memerlukan senarai yang telah diisih, maka susunan senarai bukan ralat.",
      },
      {
        id: "f3-3.1.4-i-q19",
        kind: "bug",
        skill: "debug",
        prompt: "Senarai `L` mempunyai 10 item yang telah diisih, tetapi binary search ini terus tamat tanpa menyemak sebarang item. Klik baris yang mempunyai ralat.",
        lines: [
          "Masukkan b",
          "Setkan i = 0, j = n - 1",
          "while i > j",
          "    Kira m = (i + j) // 2",
          "    Jika b == Lm: Papar m dan Keluar gelung",
          "    Jika b < Lm: Kira j = m - 1",
          "    Jika b > Lm: Kira i = m + 1",
        ],
        answer: 2,
        explanation: "Pada mulanya `i = 0` dan `j = 9`, jadi syarat `i > j` Palsu dan gelung tidak pernah dimasuki. Syarat yang betul ialah `while i <= j`.",
      },
      {
        id: "f3-3.1.4-i-q20",
        kind: "input",
        skill: "debug",
        prompt: "Pseudokod linear search ini mempunyai ralat: satu nombor dalam senarai tidak pernah disemak. Taip nombor itu.",
        code: "Setkan L = [4, 9, 7, 2], i = 0\nwhile i < 3\n    Semak L[i]\n    Kira i = i + 1",
        inputMode: "numeric",
        accept: ["2"],
        explanation: "Indeks yang disemak ialah 0, 1 dan 2, jadi `L[3]`, iaitu 2, tertinggal. Syarat yang betul ialah `i < 4`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.4(ii) — Mengesan & Membaiki Ralat Algoritma Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.4-ii",
    code: "3.1.4(ii)",
    title: "Mengesan & Membaiki Ralat: Sort",
    titleMs: "Mengesan dan Membaiki Ralat bagi Algoritma Sort",
    game: "bug-hunt",
    objective:
      "Mengesan dan membaiki ralat dalam pseudokod dan carta alir melibatkan bubble sort dan bucket sort.",
    draw: 9,
    items: [
      {
        id: "f3-3.1.4-ii-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Contoh 3.12 buku teks: Soon Huat ingin mengisih `[11, 5, 77, 8, 44, 7]` dalam **urutan menaik**, tetapi output yang diperoleh ialah `77, 44, 11, 8, 7, 5` (menurun). Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan i = 0, temp = 0",
          "for i < n - 1",
          "    Setkan j = 0",
          "    for j < n - i - 1",
          "        Jika L[j] < L[j+1]",
          "            temp = L[j]; L[j] = L[j+1]; L[j+1] = temp",
          "        Kira j = j + 1",
          "    Kira i = i + 1",
        ],
        answer: 4,
        lineTraps: {
          "3": "mc-f3-31-bubble-tukar",
        },
        explanation:
          "Syarat `Jika L[j] < L[j+1]` menukar pasangan apabila item kiri lebih kecil, jadi senarai tersusun menurun (`77, 44, 11, 8, 7, 5`). Untuk urutan menaik, syarat yang betul ialah `Jika L[j] > L[j+1]` (Rajah 3.23 buku teks).",
      },
      {
        id: "f3-3.1.4-ii-q02",
        kind: "bug",
        skill: "debug",
        prompt: "Nurul mengisih 30 keping wang syiling menggunakan **bucket sort** mengikut carta alir di bawah. Carta alir berjalan hingga tamat, tetapi syiling yang dipaparkan masih dalam susunan asal. Pilih langkah yang menyebabkan masalah ini.",
        code: "               MULA\n                 │\n  Masukkan syiling ke dalam baldi\n                 │\n            Setkan j = 0\n                 │\n   ┌────────────►│\n   │         j < nB ? ───Tidak───┐\n   │             │ Ya            │\n   │     Baldi[j] kosong ? ─Ya─┐ │\n   │             │ Tidak       │ │\n   │         Isih item         │ │\n   │             │◄────────────┘ │\n   │         j = j + 1           │\n   └─────────────┘               │\n                 ┌───────────────┘\n   Cantumkan item ke dalam\n       senaraiBaharu[]\n                 │\n          Papar senarai[]\n                 │\n               TAMAT",
        lines: [
          "Setkan j = 0",
          "j < nB ?",
          "Baldi[j] kosong ?",
          "Isih item",
          "j = j + 1",
          "Cantumkan item ke dalam senaraiBaharu[]",
          "Papar senarai[]",
        ],
        answer: 6,
        lineTraps: {
          "5": "mc-f3-31-bucket",
        },
        explanation: "Item yang telah diisih dicantumkan ke dalam `senaraiBaharu[]`, tetapi langkah output memaparkan `senarai[]` asal yang belum diisih. Langkah itu sepatutnya `Papar senaraiBaharu[]`.",
      },
      {
        id: "f3-3.1.4-ii-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris pertukaran (`swap`) dalam bubble sort yang mempunyai **ralat logik** sehingga kedua-dua `L[j]` dan `L[j+1]` memegang nilai yang sama.",
        lines: [
          "Jika L[j] > L[j+1]",
          "    temp = L[j]",
          "    L[j] = L[j+1]",
          "    L[j+1] = L[j]",
          "Tamat jika",
        ],
        answer: 3,
        lineTraps: {
          "0": "mc-f3-31-bubble-tukar",
        },
        explanation:
          "Selepas `L[j] = L[j+1]`, `L[j]` sudah memegang nilai asal `L[j+1]`. Baris `L[j+1] = L[j]` menyalin nilai itu semula, jadi kedua-dua item bernilai sama dan nilai asal `L[j]` yang disimpan dalam `temp` tidak digunakan. Baris itu sepatutnya `L[j+1] = temp`.",
      },
      {
        id: "f3-3.1.4-ii-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris dalam pseudokod bubble sort yang menyebabkan gelung dalaman `j` menjadi **gelung tak terhingga**.",
        lines: [
          "for i < n - 1",
          "    Setkan j = 0",
          "    for j < n - i - 1",
          "        Jika L[j] > L[j+1]: tukar L[j] dan L[j+1]",
          "        Setkan j = 0",
          "    Kira i = i + 1",
        ],
        answer: 4,
        lineTraps: {
          "1": "mc-f3-31-ralat-alg",
        },
        explanation:
          "`Setkan j = 0` di dalam gelung dalaman mengembalikan `j` kepada `0` pada setiap ulangan, jadi syarat `j < n - i - 1` sentiasa benar dan gelung tidak pernah tamat. Baris itu sepatutnya `Kira j = j + 1`. `Setkan j = 0` sebelum gelung dalaman pula betul kerana ia hanya dilaksanakan sekali pada awal setiap pusingan `i`.",
      },
      {
        id: "f3-3.1.4-ii-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris dalam pseudokod **bucket sort** yang tersilap mengisih baldi yang KOSONG dan melangkau baldi yang BERISI item!",
        lines: [
          "Setkan j = 0",
          "for j < nB",
          "    Jika Baldi[j] kosong",
          "        Isih item dalam Baldi[j]",
          "    Kira j = j + 1",
          "Cantum item ke dalam senaraiBaharu[]",
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f3-31-bucket",
          "5": "mc-f3-31-bucket",
        },
        explanation:
          "Syarat `Jika Baldi[j] kosong` terbalik: isihan hanya patut dilaksanakan apabila `Baldi[j]` TIDAK kosong, jadi baris itu sepatutnya `Jika Baldi[j] tidak kosong`. Arahan `Isih item dalam Baldi[j]` sendiri betul, dan `Kira j = j + 1` di luar `Jika` memastikan setiap baldi dilawati.",
      },
      {
        id: "f3-3.1.4-ii-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Dalam pseudokod bubble sort berikut, pusingan pertama (`i = 0`) berjalan dengan betul, tetapi pusingan seterusnya tidak membuat sebarang perbandingan. Klik baris yang menyebabkan masalah ini.",
        lines: [
          "Setkan i = 0, j = 0, temp = 0",
          "for i < n - 1",
          "    Setkan temp = 0",
          "    for j < n - i - 1: Jika L[j] > L[j+1], tukar; Kira j = j + 1",
          "    Kira i = i + 1",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f3-31-bubble-tukar",
        },
        explanation:
          "Baris `Setkan temp = 0` di awal setiap pusingan sepatutnya `Setkan j = 0`. Selepas pusingan pertama, `j` kekal `n - 1`, jadi syarat `j < n - i - 1` terus palsu pada pusingan `i = 1` dan seterusnya, dan perbandingan tidak bermula semula dari awal senarai.",
      },
      {
        id: "f3-3.1.4-ii-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Output pseudokod bucket sort berikut tersusun mengikut julat baldi, tetapi item di dalam julat yang sama masih tidak tersusun. Klik baris yang menyebabkan masalah ini.",
        lines: [
          "Wujudkan baldi kosong mengikut julat; setkan i = 0, j = 0",
          "for i < n: Masukkan senarai[i] ke dalam Baldi; i = i + 1",
          "for j < nB: Kira j = j + 1",
          "Cantumkan semua Baldi ke dalam senaraiBaharu[]",
          "Papar senaraiBaharu[]",
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f3-31-bucket",
        },
        explanation:
          "Gelung `for j < nB` melawat setiap baldi tetapi hanya menambah `j`; arahan `Jika Baldi[j] tidak kosong, isih item dalam Baldi[j]` tertinggal di dalamnya. Tanpa isihan kedua ini, item dalam julat yang sama kekal rawak dan senarai akhir tidak tersusun sepenuhnya.",
      },
      {
        id: "f3-3.1.4-ii-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Contoh 3.12 (Soon Huat mendapat `77, 44, 11, 8, 7, 5` sedangkan beliau mahukan `5, 7, 8, 11, 44, 77`), apakah satu-satunya perubahan yang membaiki ralat tersebut?",
        options: [
          { id: "a", text: "Tukar `Jika L[j] < L[j+1]` kepada `Jika L[j] > L[j+1]`" },
          { id: "b", text: "Tukar susunan baris `temp = L[j]` dan `L[j] = L[j+1]`", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "Tukar `Setkan j = 0` kepada `Setkan j = 1`", misconception: "mc-f3-31-indeks-sifar" },
          { id: "d", text: "Tukar `Kira i = i + 1` kepada `Kira i = i - 1`", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Menukar `<` kepada `>` memastikan nilai lebih besar ditolak ke kanan supaya senarai tersusun secara menaik. Mengubah langkah swap, indeks permulaan `j` atau arah `i` tidak membetulkan arah isihan dan boleh merosakkan algoritma.",
      },
      {
        id: "f3-3.1.4-ii-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Aktiviti 3.9, Nurul mengisih 30 keping wang syiling yang terdiri daripada nilai **5 sen, 10 sen, 20 sen dan 50 sen** menggunakan bucket sort. Berapakah bilangan baldi paling semula jadi berdasarkan jenis nilai syiling tersebut?",
        options: [
          { id: "a", text: "4 buah baldi" },
          { id: "b", text: "1 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "30 buah baldi", misconception: "mc-f3-31-bucket" },
          { id: "d", text: "100 buah baldi", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Terdapat 4 kategori nilai syiling berbeza (5, 10, 20 dan 50 sen), jadi satu baldi bagi setiap nilai memberikan 4 buah baldi. Formula nB = ⌈√n⌉ (30 item → 6 baldi) ialah panduan apabila julat baldi perlu ditentukan sendiri; di sini jenis syiling sudah menetapkan kategori baldi.",
      },
      {
        id: "f3-3.1.4-ii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku jika syarat gelung dalaman bubble sort ditulis `for j < n` dan bukannya `for j < n - i - 1`?",
        options: [
          { id: "a", text: "Apabila `j = n - 1`, `L[j+1]` ialah `L[n]` yang di luar batas senarai" },
          { id: "b", text: "Gelung membuat perbandingan tambahan tetapi hasil isihan tetap betul", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Item pertama `L[0]` tidak lagi dibandingkan dengan `L[1]`", misconception: "mc-f3-31-indeks-sifar" },
          { id: "d", text: "Senarai akan diisih secara menurun dan bukannya menaik", misconception: "mc-f3-31-bubble-tukar" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab kita membandingkan `L[j]` dengan `L[j+1]`, nilai maksimum `j` mestilah tidak mencapai `n - 1`. Dengan `for j < n`, `j` mencapai `n - 1` dan semakan `L[j] > L[j+1]` cuba mengakses `L[n]`, sedangkan indeks terakhir ialah `n - 1`. Syarat gelung tidak mengubah arah isihan dan tidak melangkau `L[0]`.",
      },
      {
        id: "f3-3.1.4-ii-q11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam carta alir bucket sort, rombus `Baldi[j] kosong?` mempunyai cabang `Ya` dan `Tidak`. Jika `Baldi[j]` kosong (`Ya`), aliran sepatutnya:",
        options: [
          { id: "a", text: "Terus pergi ke `j = j + 1` tanpa melalui proses `Isih item`" },
          { id: "b", text: "Melaksanakan `Isih item` pada baldi kosong itu berulang kali", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "Berpatah balik ke `MULA`", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Memadamkan `senaraiBaharu[]`", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Merujuk Rajah 3.14 buku teks, cabang `Ya` bagi `Baldi[j] kosong?` melangkau `Isih item` dan terus menambah `j = j + 1`.",
      },
      {
        id: "f3-3.1.4-ii-q12",
        kind: "bug",
        skill: "debug",
        prompt: "Puan Rita mahu mengisih harga `[12, 30, 8, 25]` dalam urutan **menurun**, tetapi output yang diperoleh ialah `8, 12, 25, 30`. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan n = 4, i = 0, temp = 0",
          "for i < n - 1",
          "    Setkan j = 0",
          "    for j < n - i - 1",
          "        Jika L[j] > L[j+1]",
          "            temp = L[j]; L[j] = L[j+1]; L[j+1] = temp",
          "        Kira j = j + 1",
          "    Kira i = i + 1",
          "Papar senarai",
        ],
        answer: 4,
        lineTraps: { "5": "mc-f3-31-bubble-tukar" },
        explanation: "Output yang diperoleh menaik, berbeza daripada output yang dikehendaki. Bagi urutan menurun, item bertukar tempat jika item pertama lebih kecil, maka syaratnya sepatutnya `L[j] < L[j+1]`.",
      },
      {
        id: "f3-3.1.4-ii-q13",
        kind: "bug",
        skill: "debug",
        prompt: "Pusingan pertama bubble sort ini berjalan dengan betul, tetapi gelung luar tidak pernah tamat dan senarai tidak dipaparkan. Klik baris yang mempunyai ralat.",
        lines: [
          "for i < n - 1",
          "    Setkan j = 0",
          "    for j < n - i - 1",
          "        Jika L[j] > L[j+1]: tukar kedudukan guna temp",
          "        Kira j = j + 1",
          "    Kira j = j + 1",
          "Papar senarai",
        ],
        answer: 5,
        lineTraps: { "4": "mc-f3-31-ralat-alg" },
        explanation: "Gelung luar bergantung kepada `i`. Baris selepas gelung dalam menambah `j` dan bukannya `i`, maka `i` kekal 0 dan syarat `i < n - 1` sentiasa benar.",
      },
      {
        id: "f3-3.1.4-ii-q14",
        kind: "bug",
        skill: "debug",
        prompt: "Selepas pertukaran dibuat, kedua-dua item mempunyai nilai yang sama, iaitu nilai asal `L[j+1]`. Klik baris yang mempunyai ralat.",
        lines: [
          "Jika L[j] > L[j+1]",
          "    temp = L[j+1]",
          "    L[j] = L[j+1]",
          "    L[j+1] = temp",
          "Tamat jika",
          "Kira j = j + 1",
        ],
        answer: 1,
        lineTraps: { "2": "mc-f3-31-bubble-tukar", "3": "mc-f3-31-bubble-tukar" },
        explanation: "`temp` sepatutnya menyimpan nilai `L[j]` sebelum `L[j]` ditulis dengan nilai baharu. Di sini `temp` menyimpan `L[j+1]`, maka nilai asal `L[j]` hilang.",
      },
      {
        id: "f3-3.1.4-ii-q15",
        kind: "bug",
        skill: "debug",
        prompt: "Pseudokod bucket sort ini mengisih 15 nama menggunakan 4 baldi (`n = 15`, `nB = 4`). Hanya 4 nama dimasukkan ke dalam baldi. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan i = 0",
          "for i < nB",
          "    Masukkan senarai[i] ke dalam Baldi",
          "    Kira i = i + 1",
          "Setkan j = 0",
          "for j < nB",
          "    Jika Baldi[j] tidak kosong: Isih item",
          "    Kira j = j + 1",
        ],
        answer: 1,
        lineTraps: { "5": "mc-f3-31-pemboleh-ubah" },
        explanation: "Gelung pertama memasukkan setiap item ke dalam baldi, maka ia perlu berulang selagi `i < n`. Menggunakan `nB` menyebabkan gelung berhenti selepas 4 item.",
      },
      {
        id: "f3-3.1.4-ii-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Selepas bucket sort ini dijalankan, hanya item daripada baldi **pertama** yang masih belum tersusun. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan i = 0",
          "for i < n: Masukkan senarai[i] ke dalam Baldi; Kira i = i + 1",
          "Setkan j = 1",
          "for j < nB",
          "    Jika Baldi[j] tidak kosong: Isih item",
          "    Kira j = j + 1",
          "Cantumkan item ke dalam senaraiBaharu[ ]",
          "Papar senaraiBaharu[ ]",
        ],
        answer: 2,
        lineTraps: { "4": "mc-f3-31-bucket" },
        explanation: "Kedudukan baldi pertama ialah 0. Apabila `j` bermula dengan 1, `Baldi[0]` tidak pernah disemak atau diisih, maka baris itu sepatutnya `Setkan j = 0`.",
      },
      {
        id: "f3-3.1.4-ii-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Carta alir bucket sort Nurul mencantumkan item ke dalam `senaraiBaharu[ ]`, kemudian terus ke TAMAT. Apabila diuji, tiada senarai yang dipaparkan. Apakah pembetulan yang betul?",
        options: [
          { id: "a", text: "Tambah langkah Setkan `j = 0` sejurus sebelum simbol TAMAT" },
          { id: "b", text: "Buang langkah Isih item supaya carta alir lebih pendek", misconception: "mc-f3-31-bucket" },
          { id: "c", text: "Tukar syarat `j < nB` kepada `j < n` dalam gelung kedua", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "d", text: "Tambah langkah Papar `senaraiBaharu[ ]` sebelum TAMAT" },
        ],
        answer: "d",
        explanation: "Selepas item dicantumkan, senarai yang telah diisih itu perlu dipaparkan sebelum atur cara tamat. Langkah output ini tertinggal dalam carta alir Nurul.",
      },
      {
        id: "f3-3.1.4-ii-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Satu pseudokod bubble sort menukar dua item bersebelahan apabila `L[j] < L[j+1]`. Apakah output bagi senarai `[14, 3, 20, 8]`?",
        options: [
          { id: "a", text: "[3, 8, 14, 20]", misconception: "mc-f3-31-bubble-tukar" },
          { id: "b", text: "[20, 14, 8, 3]" },
          { id: "c", text: "[20, 3, 14, 8]" },
          { id: "d", text: "[14, 3, 20, 8]" },
        ],
        answer: "b",
        explanation: "Syarat `L[j] < L[j+1]` menggerakkan item yang lebih kecil ke kanan, maka senarai tersusun menurun. Untuk urutan menaik, syaratnya perlu `L[j] > L[j+1]`.",
      },
      {
        id: "f3-3.1.4-ii-q19",
        kind: "match",
        skill: "debug",
        prompt: "Padankan setiap masalah dalam bubble sort dengan puncanya.",
        pairs: [
          { id: "p1", left: "Senarai tersusun menurun, tetapi sepatutnya menaik", right: "Tanda perbandingan terbalik" },
          { id: "p2", left: "Satu nilai hilang selepas pertukaran", right: "Nilai tidak disimpan dalam `temp` dahulu" },
          { id: "p3", left: "Gelung tidak pernah berhenti", right: "Pembilang gelung tidak ditambah" },
        ],
        explanation: "Perhatikan output yang salah dahulu, kemudian cari langkah yang menyebabkannya.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.5 — Pengecaman Corak dalam Algoritma Search dan Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.5",
    code: "3.1.5",
    title: "Pengecaman Corak: Algoritma Search & Sort",
    titleMs: "Pengecaman Corak dalam Algoritma Search dan Sort",
    game: "group-sort",
    objective:
      "Membandingkan persamaan dan perbezaan struktur antara algoritma search dan algoritma sort melalui teknik pengecaman corak.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.5-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Peta Buih Berganda Rajah 3.27 (halaman 101 buku teks), asingkan ciri-ciri berikut kepada **Algoritma Search sahaja**, **Persamaan Kedua-duanya**, atau **Algoritma Sort sahaja**.",
        buckets: [
          { id: "search", label: "Algoritma Search Sahaja" },
          { id: "sama", label: "Persamaan Kedua-duanya" },
          { id: "sort", label: "Algoritma Sort Sahaja" },
        ],
        cards: [
          { id: "c1", text: "Membandingkan item carian dengan item tertentu dalam senarai", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Boleh digunakan untuk senarai yang telah diisih atau belum diisih", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Menggunakan senarai", bucket: "sama", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Menggunakan struktur kawalan gelung (ulangan)", bucket: "sama", misconception: "mc-f3-31-ciri-umum" },
          { id: "c5", text: "Digunakan khusus untuk senarai yang belum diisih", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
          { id: "c6", text: "Tamat apabila semua item berada dalam urutan menaik atau menurun yang betul", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Rajah 3.27 menunjukkan kedua-dua search dan sort berkongsi penggunaan senarai serta gelung, manakala tujuan dan syarat penamatannya berbeza.",
      },
      {
        id: "f3-3.1.5-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bandingkan corak struktur antara **Linear Search** dan **Binary Search** (Uji Kendiri 3.1 Soalan 5).",
        buckets: [
          { id: "linear", label: "Corak Linear Search" },
          { id: "sama", label: "Persamaan Kedua-dua Search" },
          { id: "binary", label: "Corak Binary Search" },
        ],
        cards: [
          { id: "c1", text: "Menggerakkan indeks satu langkah demi satu langkah (`i = i + 1`)", bucket: "linear", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Menerima satu nilai sasaran carian dan berhenti sebaik padanan ditemui", bucket: "sama", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Mengira indeks pertengahan `m = (i + j) // 2` pada setiap ulangan", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Mengemas kini batas kiri `i` atau batas kanan `j` untuk membuang separuh senarai", bucket: "binary", misconception: "mc-f3-31-binary-arah" },
        ],
        explanation:
          "Kedua-duanya mencari nilai sasaran di dalam senarai, tetapi linear search melangkah +1 manakala binary search membahagi dua julat indeks.",
      },
      {
        id: "f3-3.1.5-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bandingkan corak struktur antara **Bubble Sort** dan **Bucket Sort**.",
        buckets: [
          { id: "bubble", label: "Corak Bubble Sort" },
          { id: "sama", label: "Persamaan Kedua-dua Sort" },
          { id: "bucket", label: "Corak Bucket Sort" },
        ],
        cards: [
          { id: "c1", text: "Menggunakan pemboleh ubah `temp` untuk menukar dua elemen bersebelahan", bucket: "bubble", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c2", text: "Menghasilkan output senarai yang tersusun mengikut tertib menaik atau menurun", bucket: "sama", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Mewujudkan baldi sementara mengikut julat sebelum mencantumkan semula ke `senaraiBaharu[]`", bucket: "bucket", misconception: "mc-f3-31-bucket" },
          { id: "c4", text: "Melakukan dua peringkat pengisihan (julat baldi dan dalaman baldi)", bucket: "bucket", misconception: "mc-f3-31-bucket" },
        ],
        explanation:
          "Kedua-duanya menyusun senarai tidak terisih, namun bubble sort menukar pasangan bersebelahan secara langsung manakala bucket sort memecahkan senarai mengikut julat baldi.",
      },
      {
        id: "f3-3.1.5-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Aktiviti 3.10 (halaman 102 buku teks), kenali corak petikan langkah berikut sama ada daripada **Algoritma Bucket Sort** atau **Algoritma Binary Search**.",
        buckets: [
          { id: "bucket", label: "Algoritma 1: Bucket Sort" },
          { id: "binary", label: "Algoritma 2: Binary Search" },
        ],
        cards: [
          { id: "c1", text: "Tentukan julat bagi setiap baldi supaya item dapat dimasukkan ke dalamnya", bucket: "bucket", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Cantumkan item-item yang telah diisih dan masukkan semula ke dalam senarai", bucket: "bucket", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Lihat item yang berada di tengah senarai dan bandingkan dengan item carian", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Abaikan item di tengah serta separuh senarai yang tidak berkaitan", bucket: "binary", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Aktiviti 3.10 melatih murid mengecam corak langkah: baldi + julat + cantum merujuk kepada bucket sort, manakala item tengah + abaikan separuh merujuk kepada binary search.",
      },
      {
        id: "f3-3.1.5-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan bentuk **Input** dan **Output** bagi algoritma Search berbanding algoritma Sort.",
        buckets: [
          { id: "search", label: "Input / Output Search" },
          { id: "sort", label: "Input / Output Sort" },
        ],
        cards: [
          { id: "c1", text: "Input memerlukan satu senarai DAN satu nilai sasaran carian (T atau b)", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Output memaparkan status kewujudan atau nilai item yang dicari", bucket: "search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Input memerlukan satu senarai item yang belum terisih (tanpa nilai sasaran T)", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
          { id: "c4", text: "Output memaparkan keseluruhan senarai item dalam urutan menaik atau menurun", bucket: "sort", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Mengecam bentuk input dan output membantu pengatur cara membezakan masalah carian daripada masalah pengisihan dengan serta-merta.",
      },
      {
        id: "f3-3.1.5-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah **pengecaman corak** amat penting kepada seorang pengatur cara semasa membangunkan algoritma search dan sort (halaman 101 buku teks)?",
        options: [
          { id: "a", text: "Mengguna semula algoritma bagi masalah yang serupa" },
          { id: "b", text: "Membolehkan pengatur cara memadamkan semua gelung daripada algoritma", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Memastikan setiap masalah baharu ditulis semula dari awal tanpa rujukan", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Menukar pseudokod kepada kod atur cara secara automatik", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Pengecaman corak membolehkan pengatur cara mengenal pasti masalah serupa yang pernah diselesaikan. Penyelesaian sedia ada boleh diguna semula atau ditambah baik, jadi masalah baharu tidak perlu ditulis dari awal. Gelung dan senarai tetap diperlukan.",
      },
      {
        id: "f3-3.1.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk Rajah 3.27 buku teks, selain 'Menggunakan senarai', apakah satu lagi ciri persamaan struktur antara kesemua algoritma search dan sort?",
        options: [
          { id: "a", text: "Menggunakan gelung (struktur kawalan ulangan)" },
          { id: "b", text: "Menggunakan pemboleh ubah `temp`", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c", text: "Mewajibkan senarai diisih sebelum bermula", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Berhenti sebaik sahaja item pertama dalam senarai disemak", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Baik linear/binary search mahupun bubble/bucket sort menggunakan gelung (`for` atau `while`) untuk memproses elemen-elemen dalam senarai.",
      },
      {
        id: "f3-3.1.5-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sekiranya satu pseudokod mempunyai corak `m = (i + j) / 2` diikuti perbandingan `<` dan `>`, algoritma apakah yang sedang dilaksanakan?",
        options: [
          { id: "a", text: "Binary search" },
          { id: "b", text: "Linear search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Bubble sort", misconception: "mc-f3-31-bubble-tukar" },
          { id: "d", text: "Bucket sort", misconception: "mc-f3-31-bucket" },
        ],
        answer: "a",
        explanation:
          "Pengiraan titik pertengahan `(i + j) / 2` ialah corak unik bagi binary search.",
      },
      {
        id: "f3-3.1.5-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sekiranya satu pseudokod mempunyai corak `temp = L[j]`, `L[j] = L[j+1]`, `L[j+1] = temp` di dalam dua gelung bersarang, algoritma apakah itu?",
        options: [
          { id: "a", text: "Bubble sort" },
          { id: "b", text: "Binary search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Linear search", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Reverse cipher", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Pertukaran pasangan item bersebelahan menggunakan `temp` di dalam dua gelung bersarang ialah corak klasik bubble sort.",
      },
      {
        id: "f3-3.1.5-q17",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap algoritma dengan senarai yang sesuai untuknya.",
        pairs: [
          { id: "p1", left: "Linear search", right: "Mencari item dalam senarai yang telah diisih atau belum diisih" },
          { id: "p2", left: "Binary search", right: "Mencari item, tetapi hanya dalam senarai yang telah diisih" },
          { id: "p3", left: "Bubble sort", right: "Menyusun senarai yang belum diisih" },
        ],
        explanation: "Linear search menyemak item satu demi satu, jadi susunan tidak penting. Binary search meninggalkan separuh senarai, jadi senarai mesti telah diisih. Bubble sort pula menghasilkan senarai yang tersusun.",
      },
      {
        id: "f3-3.1.5-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang dilakukan dalam teknik **pengecaman corak**?",
        options: [
          { id: "a", text: "Mengenal pasti ciri, struktur, input dan output masalah" },
          { id: "b", text: "Menukar pseudokod yang lengkap kepada atur cara yang diuji" },
          { id: "c", text: "Memadam data berulang yang terdapat dalam sesuatu senarai" },
          { id: "d", text: "Mengesan ralat dalam pseudokod dengan teknik semakan meja" },
        ],
        answer: "a",
        explanation: "Pengecaman corak ialah teknik untuk mengenal pasti ciri, struktur, bentuk input serta output dalam sesuatu masalah. Corak itu kemudian dibandingkan dengan masalah yang serupa.",
      },
      {
        id: "f3-3.1.5-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang pengatur cara mengenal pasti dan memahami corak masalah yang perlu diselesaikan. Bagaimanakah kefahaman ini membantunya?",
        options: [
          { id: "a", text: "Atur cara dapat dibangunkan tanpa algoritma" },
          { id: "b", text: "Semua masalah akan mempunyai output yang sama" },
          { id: "c", text: "Mudah membina algoritma yang cekap" },
          { id: "d", text: "Pseudokod yang dibina pasti bebas daripada ralat" },
        ],
        answer: "c",
        explanation: "Apabila corak masalah difahami, pengatur cara lebih mudah membina algoritma yang cekap dan berkesan. Algoritma masih perlu dibina dan disemak.",
      },
      {
        id: "f3-3.1.5-q13",
        kind: "sort",
        skill: "analyse",
        prompt: "Setiap baris pseudokod di bawah ialah corak khas bagi satu teknik. Padankan baris dengan tekniknya.",
        buckets: [
          { id: "ls", label: "Linear search" },
          { id: "bs", label: "Binary search" },
          { id: "bb", label: "Bubble sort" },
          { id: "bk", label: "Bucket sort" },
        ],
        cards: [
          { id: "c1", text: "Jika Li == T", bucket: "ls" },
          { id: "c2", text: "Kira j = m - 1", bucket: "bs" },
          { id: "c3", text: "Kira i = m + 1", bucket: "bs" },
          { id: "c4", text: "for j < n - i - 1", bucket: "bb" },
          { id: "c5", text: "Jika Lj > Lj + 1", bucket: "bb" },
          { id: "c6", text: "Jika Baldi[j] kosong", bucket: "bk" },
          { id: "c7", text: "Papar senaraiBaharu[ ]", bucket: "bk" },
        ],
        explanation: "Linear search membandingkan `Li` dengan `T` satu demi satu, binary search mengubah `j` atau `i` berdasarkan `m`, bubble sort menukar `Lj` dengan item sebelahnya, dan bucket sort bekerja dengan baldi.",
      },
      {
        id: "f3-3.1.5-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu algoritma menerima input `[9, 4, 6]` dan memaparkan output `[4, 6, 9]`. Berdasarkan corak input dan outputnya, algoritma apakah ini?",
        options: [
          { id: "a", text: "Search, kerana kedua-duanya menggunakan satu senarai", misconception: "mc-f3-31-ciri-umum" },
          { id: "b", text: "Sort, kerana semua item disusun mengikut urutan" },
          { id: "c", text: "Search, kerana item 4 dijumpai pada awal senarai", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Sort, kerana satu nilai carian telah dimasukkan", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "b",
        explanation: "Outputnya ialah semua item asal dalam urutan menaik, dan tiada nilai carian dimasukkan. Corak ini ialah corak algoritma sort.",
      },
      {
        id: "f3-3.1.5-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Hana telah membina algoritma untuk mencari nombor ahli dalam satu senarai. Kini dia perlu mencari kod buku dalam senarai lain, iaitu masalah yang coraknya sama. Apakah tindakan yang paling sesuai?",
        options: [
          { id: "a", text: "Bina algoritma sort kerana data ialah kod buku", misconception: "mc-f3-31-ciri-umum" },
          { id: "b", text: "Tulis algoritma baharu tanpa melihat yang lama" },
          { id: "c", text: "Gunakan semula algoritma carian itu" },
          { id: "d", text: "Tukar senarai kod buku kepada carta alir" },
        ],
        answer: "c",
        explanation: "Apabila corak dua masalah sama, penyelesaian yang sedia ada boleh digunakan semula atau dijadikan asas untuk algoritma yang lebih baik.",
      },
      {
        id: "f3-3.1.5-q16",
        kind: "sort",
        skill: "apply",
        prompt: "Kenali corak setiap masalah. Adakah penyelesaiannya serupa dengan **search** atau dengan **sort**?",
        buckets: [
          { id: "search", label: "Corak search" },
          { id: "sort", label: "Corak sort" },
        ],
        cards: [
          { id: "c1", text: "Menentukan sama ada Aina hadir berdasarkan senarai kehadiran", bucket: "search" },
          { id: "c2", text: "Menyediakan senarai harga daripada murah kepada mahal", bucket: "sort" },
          { id: "c3", text: "Mendapatkan nombor telefon Siva daripada senarai ahli", bucket: "search" },
          { id: "c4", text: "Menyenaraikan peserta daripada paling muda kepada paling tua", bucket: "sort" },
          { id: "c5", text: "Menyemak sama ada kod barang 305 ada dalam stok", bucket: "search" },
          { id: "c6", text: "Memaparkan markah kelas daripada tertinggi kepada terendah", bucket: "sort" },
        ],
        explanation: "Masalah yang memerlukan satu item tertentu daripada senarai mempunyai corak search. Masalah yang memerlukan semua item disenaraikan mengikut tertib mempunyai corak sort.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.6 — Algoritma bagi Gabungan Search dan Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.6",
    code: "3.1.6",
    title: "Algoritma Gabungan Search dan Sort",
    titleMs: "Algoritma bagi Gabungan Search dan Sort",
    game: "parsons",
    objective:
      "Menghasilkan algoritma yang menggabungkan teknik search dan teknik sort bagi menyelesaikan masalah.",
    draw: 8,
    items: [
      {
        id: "f3-3.1.6-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Contoh 3.13 buku teks (nelayan menangkap ikan di laut, Rajah 3.28), susun langkah algoritma gabungan **search diikuti sort** tersebut.",
        steps: [
          { id: "s1", text: "Naikkan pukat tangkapan ikan ke atas kapal" },
          { id: "s2", text: "Cari (search) ikan-ikan berkualiti yang mempunyai nilai pasaran dan masukkan ke dalam bakul" },
          { id: "s3", text: "Jika ikan tidak berkualiti, lepaskan semula ke laut" },
          { id: "s4", text: "Isih (sort) ikan-ikan berkualiti di dalam bakul mengikut jenisnya" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Nelayan melakukan carian (linear search) untuk menapis ikan berkualiti terlebih dahulu supaya tidak membazir masa mengisih ikan yang akan dilepaskan semula. Menyimpan ikan berkualiti dan melepaskan ikan tidak berkualiti ialah dua hasil semakan yang sama, jadi kedua-dua langkah itu boleh ditulis dalam mana-mana urutan sebelum isihan.",
      },
      {
        id: "f3-3.1.6-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 3.11 buku teks: diberi senarai rawak `[16, 5, 27, 13, 9, 1, 6]`. Susun algoritma gabungan **sort diikuti binary search** untuk mencari nombor `13`.",
        steps: [
          { id: "s1", text: "Terima senarai rawak L = [16, 5, 27, 13, 9, 1, 6]" },
          { id: "s2", text: "Isih senarai secara menaik menggunakan bubble sort menjadi [1, 5, 6, 9, 13, 16, 27]" },
          { id: "s3", text: "Tetapkan i = 0, j = 6 dan sasaran b = 13 bagi binary search" },
          { id: "s4", text: "Semak titik tengah m = 3 (L3 = 9); oleh sebab 13 > 9, kemas kini i = 4" },
          { id: "s5", text: "Semak titik tengah baharu m = (4 + 6) // 2 = 5 (L5 = 16); oleh sebab 13 < 16, kemas kini j = 4 lalu jumpa L4 = 13!" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Binary search tidak boleh dijalankan terus pada senarai rawak; senarai mesti diisih terlebih dahulu (sort → search).",
      },
      {
        id: "f3-3.1.6-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Uji Kendiri 3.1 Soalan 6 (Jessica mempunyai 100 keping kad bernombor 1 hingga 100 secara rawak, perlu mencari kad yang mengandungi digit `5` dan mengisihnya menurun). Susun algoritmanya.",
        steps: [
          { id: "s1", text: "Semak kesemua 100 kad rawak satu demi satu menggunakan linear search" },
          { id: "s2", text: "Kumpulkan setiap kad yang mengandungi digit 5 ke dalam satu senarai baharu" },
          { id: "s3", text: "Isih senarai kad digit 5 tersebut mengikut urutan menurun menggunakan bubble sort" },
          { id: "s4", text: "Paparkan senarai kad digit 5 yang telah tersusun menurun" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Oleh sebab kad asal berselerak secara rawak, linear search digunakan untuk menapis kad digit 5 (19 keping sahaja), kemudian bubble sort menyusunnya menurun.",
      },
      {
        id: "f3-3.1.6-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Guru sukan ingin memilih murid Tingkatan 3 yang berlari 100m di bawah `13.0 saat` daripada jadual catatan masa tidak tersusun, dan menyusun pemenang dari terpantas ke paling perlahan. Susun langkah algoritmanya.",
        steps: [
          { id: "s1", text: "Gunakan linear search pada jadual catatan masa untuk mencari semua murid dengan masa < 13.0 saat" },
          { id: "s2", text: "Simpan rekod murid yang layak ke dalam senarai layak[]" },
          { id: "s3", text: "Gunakan bubble sort urutan menaik pada layak[] supaya catatan masa paling kecil berada di tempat pertama" },
          { id: "s4", text: "Paparkan kedudukan pemenang peringkat akhir" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Menapis peserta yang layak terlebih dahulu melalui linear search mengecilkan senarai sebelum diisih menggunakan bubble sort.",
      },
      {
        id: "f3-3.1.6-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Sebuah perpustakaan baharu menerima 5,000 buah buku tanpa susunan dan akan menerima ratusan pertanyaan carian kod buku setiap hari. Susun strategi gabungan terbaik.",
        steps: [
          { id: "s1", text: "Isih kesemua 5,000 rekod buku mengikut kod buku menaik menggunakan bucket sort" },
          { id: "s2", text: "Simpan senarai buku yang telah tersusun rapi" },
          { id: "s3", text: "Setiap kali pengunjung mencari kod buku, laksanakan binary search ke atas senarai terisih tersebut" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Bagi data besar (5,000 buku) yang akan dicari berulang kali, mengisih sekali dengan bucket sort membolehkan binary search yang amat pantas dijalankan berkali-kali.",
      },
      {
        id: "f3-3.1.6-q06",
        kind: "mcq",
        skill: "analyse",
        prompt: "Adakah lebih efisien jika nelayan mengisih semua ikan yang ditangkap mengikut jenis dahulu, SEBELUM mencari ikan berkualiti dan melepaskan ikan yang lain semula ke laut?",
        options: [
          { id: "a", text: "Tidak, kurang efisien kerana ikan yang akan dilepaskan turut diisih" },
          { id: "b", text: "Ya, lebih efisien kerana ikan yang telah diisih lebih mudah dicari", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Mustahil dilakukan kerana ikan tidak boleh dicari sebelum diisih", misconception: "mc-f3-31-gabungan" },
          { id: "d", text: "Wajib dilakukan kerana linear search memerlukan senarai terisih", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Walaupun boleh dilakukan, mengisih dahulu adalah tidak cekap kerana melibatkan kerja menyusun item tidak bernilai yang bakal dibuang; menapis (search) dahulu mengecilkan bilangan item yang perlu diisih.",
      },
      {
        id: "f3-3.1.6-q07",
        kind: "mcq",
        skill: "analyse",
        prompt: "Senarai `[16, 5, 27, 9, 13, 1, 6]` perlu diisih dahulu sebelum nombor `13` dicari. Gabungan teknik manakah yang betul dan memerlukan bilangan semakan paling sedikit semasa carian?",
        options: [
          { id: "a", text: "Bubble sort diikuti binary search" },
          { id: "b", text: "Binary search dahulu diikuti bucket sort", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Bucket sort diikuti linear search", misconception: "mc-f3-31-gabungan" },
          { id: "d", text: "Binary search terus pada `[16, 5, 27, 9, 13, 1, 6]` tanpa mengisih", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation: "Selepas diisih, senarai menjadi `[1, 5, 6, 9, 13, 16, 27]`. Binary search menyemak 9, 16 dan 13, iaitu 3 semakan. Linear search menyemak 1, 5, 6, 9 dan 13, iaitu 5 semakan. Binary search tidak boleh dijalankan pada senarai yang belum diisih.",
      },
      {
        id: "f3-3.1.6-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam perisian pemprosesan perkataan (nota fakta halaman 103 buku teks), kekunci pintasan apakah yang digunakan untuk membuat carian perkataan dengan pantas?",
        options: [
          { id: "a", text: "Ctrl + F" },
          { id: "b", text: "Ctrl + C", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Ctrl + Z", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Alt + F4", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Menekan `Ctrl + F` membuka kotak carian (Find) dalam aplikasi pemprosesan perkataan atau pelayar web.",
      },
      {
        id: "f3-3.1.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah manfaat utama menggabungkan algoritma *search* dan *sort* dalam penyelesaian masalah dunia sebenar?",
        options: [
          { id: "a", text: "Data diproses dengan lebih cepat, teratur dan efisien" },
          { id: "b", text: "Menghapuskan keperluan menyimpan data di dalam senarai", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Menjadikan kod atur cara bebas daripada keperluan pengujian", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Setiap item hanya perlu disemak sekali tanpa sebarang gelung", misconception: "mc-f3-31-gabungan" },
        ],
        answer: "a",
        explanation:
          "Gabungan search dan sort yang tepat mengurangkan bilangan semakan atau jumlah item yang perlu diproses.",
      },
      {
        id: "f3-3.1.6-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam masalah Jessica (100 kad rawak 1–100, cari kad mengandungi digit `5` dan susun menurun), mengapakah **binary search** TIDAK sesuai digunakan pada langkah pertama?",
        options: [
          { id: "a", text: "Kad belum diisih dan banyak kad berbeza perlu dicari, bukan satu nilai" },
          { id: "b", text: "Binary search tidak boleh membandingkan nombor dua digit", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "100 kad terlalu sedikit, kerana binary search hanya sesuai untuk lebih 1,000 item", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Binary search mesti bermula dari kad terakhir, bukan kad tengah", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Senarai kad belum terisih dan syarat cariannya merentasi pelbagai julat puluhan (`5, 15, ..., 50–59, ..., 95`), menjadikan linear search pilihan yang tepat.",
      },
      {
        id: "f3-3.1.6-q11",
        kind: "order",
        skill: "apply",
        prompt: "Pustakawan mahu menyediakan senarai buku yang **belum dipulangkan**, disusun mengikut tarikh pinjaman paling awal. Rekod pinjaman tidak tersusun. Susun algoritma gabungan search dan sort yang sesuai.",
        steps: [
          { id: "s1", text: "Dapatkan rekod semua pinjaman buku" },
          { id: "s2", text: "Semak rekod satu demi satu dengan linear search untuk mencari buku yang belum dipulangkan" },
          { id: "s3", text: "Simpan rekod yang dijumpai ke dalam senarai baharu" },
          { id: "s4", text: "Isih senarai baharu itu mengikut tarikh pinjaman dengan bubble sort" },
          { id: "s5", text: "Papar senarai yang telah diisih" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation: "Rekod belum tersusun, maka linear search digunakan untuk memilih pinjaman yang berkenaan. Hanya rekod yang dipilih diisih, kemudian barulah senarai dipaparkan.",
      },
      {
        id: "f3-3.1.6-q12",
        kind: "order",
        skill: "trace",
        prompt: "Senarai rawak `[34, 7, 19, 50, 28, 41, 12]` perlu diisih dahulu, kemudian nombor **12** dicari dengan binary search. Susun langkah yang berlaku.",
        steps: [
          { id: "s1", text: "Isih senarai menjadi [7, 12, 19, 28, 34, 41, 50]" },
          { id: "s2", text: "Bandingkan 12 dengan item pertengahan 28" },
          { id: "s3", text: "Abaikan 28 dan semua item di sebelah kanannya" },
          { id: "s4", text: "Bandingkan 12 dengan item pertengahan baharu, iaitu 12" },
          { id: "s5", text: "Papar mesej item ada dalam senarai" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation: "Binary search memerlukan senarai menaik, maka sort dilakukan dahulu. Item pertengahan pertama ialah 28; 12 lebih kecil, lalu carian diteruskan pada [7, 12, 19] yang item pertengahannya ialah 12.",
      },
      {
        id: "f3-3.1.6-q13",
        kind: "mcq",
        skill: "debug",
        prompt: "Kamal terus menggunakan binary search untuk mencari 5 dalam senarai `[40, 5, 22, 13, 31]`. Nombor 5 tidak ditemui walaupun ada dalam senarai. Apakah pembetulan yang betul?",
        options: [
          { id: "a", text: "Isih senarai menaik sebelum binary search" },
          { id: "b", text: "Isih senarai menaik selepas binary search selesai", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Isih senarai menurun sebelum binary search dibuat", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Ulang binary search yang sama sebanyak dua kali", misconception: "mc-f3-31-gabungan" },
        ],
        answer: "a",
        explanation: "Senarai Kamal masih rawak. Binary search hanya sesuai selepas senarai diisih menaik, maka sort mesti dilakukan sebelum search.",
      },
      {
        id: "f3-3.1.6-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah klinik mengisih 2,000 rekod pesakit mengikut nombor kad pengenalan, kemudian menggunakan search setiap kali pesakit datang. Apakah faedah menggabungkan kedua-dua teknik ini?",
        options: [
          { id: "a", text: "Rekod yang tersalah taip akan dibetulkan sendiri" },
          { id: "b", text: "Rekod pesakit tidak perlu disimpan dalam senarai" },
          { id: "c", text: "Klinik tidak memerlukan algoritma untuk mencari rekod" },
          { id: "d", text: "Proses mendapatkan rekod lebih cepat dan mudah" },
        ],
        answer: "d",
        explanation: "Gabungan teknik search dan sort mempercepat dan memudahkan proses penyelesaian masalah. Rekod itu sendiri masih perlu disimpan dan algoritmanya masih diperlukan.",
      },
      {
        id: "f3-3.1.6-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "3,000 nombor siri yang rawak perlu diisih sekali, kemudian dicari berkali-kali. Gabungan teknik manakah paling sesuai untuk senarai yang mempunyai item yang banyak?",
        options: [
          { id: "a", text: "Binary search, kemudian bucket sort", misconception: "mc-f3-31-gabungan" },
          { id: "b", text: "Bubble sort, kemudian linear search", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Bucket sort, kemudian binary search" },
          { id: "d", text: "Linear search, kemudian bubble sort", misconception: "mc-f3-31-gabungan" },
        ],
        answer: "c",
        explanation: "Bucket sort dan binary search sesuai untuk senarai yang mempunyai item yang banyak. Isihan perlu dilakukan dahulu kerana binary search memerlukan senarai menaik.",
      },
      {
        id: "f3-3.1.6-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Pukat nelayan mengandungi 50 ekor ikan dan 18 ekor daripadanya berkualiti. Algoritmanya: cari ikan berkualiti, lepaskan ikan lain ke laut, kemudian isih ikan mengikut jenis. Berapa ekor ikan yang perlu **diisih**?",
        options: [
          { id: "a", text: "50 ekor", misconception: "mc-f3-31-gabungan" },
          { id: "b", text: "32 ekor" },
          { id: "c", text: "68 ekor" },
          { id: "d", text: "18 ekor" },
        ],
        answer: "d",
        explanation: "Proses carian dilakukan dahulu, diikuti dengan proses isihan. Ikan yang tidak berkualiti sudah dilepaskan, maka hanya 18 ekor ikan berkualiti yang diisih.",
      },
      {
        id: "f3-3.1.6-q17",
        kind: "sort",
        skill: "analyse",
        prompt: "Asingkan setiap masalah mengikut urutan kerja yang sesuai.",
        buckets: [
          { id: "b1", label: "Sort dahulu, kemudian search" },
          { id: "b2", label: "Search dahulu, kemudian sort" },
        ],
        cards: [
          { id: "c1", text: "Susun 3000 rekod mengikut nombor supaya rekod mudah dicari berkali-kali", bucket: "b1" },
          { id: "c2", text: "Gunakan binary search pada senarai yang belum tersusun", bucket: "b1" },
          { id: "c3", text: "Cari semua murid yang lulus, kemudian susun nama mereka sahaja", bucket: "b2" },
          { id: "c4", text: "Pilih ikan yang besar, kemudian susun ikan itu mengikut berat", bucket: "b2" },
        ],
        explanation: "Binary search memerlukan senarai yang tersusun, jadi sort dibuat dahulu. Jika hanya sebahagian item diperlukan, cari item itu dahulu supaya kurang item perlu disusun.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1.7 — Algoritma bagi Gabungan Search atau Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1.7",
    code: "3.1.7",
    title: "Algoritma Gabungan Search atau Sort",
    titleMs: "Algoritma bagi Gabungan Search atau Sort",
    game: "parsons",
    objective:
      "Menghasilkan algoritma yang menggabungkan dua teknik search (linear + binary) atau dua teknik sort (bucket + bubble).",
    draw: 8,
    items: [
      {
        id: "f3-3.1.7-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Contoh 3.14 buku teks (Naresh mencari buku kategori `513.2 Operasi` menggunakan Sistem Perpuluhan Dewey DDC, Rajah 3.30), susun langkah gabungan **binary search dan linear search** beliau.",
        steps: [
          { id: "s1", text: "Gunakan binary search pada carta DDC (lebih 900 label tersusun) untuk mencari rak utama 500 Sains Tulen" },
          { id: "s2", text: "Gunakan linear search pada rak pertama 500 untuk mendapatkan bahagian 510 Matematik" },
          { id: "s3", text: "Gunakan binary search pada julat 510–519 untuk mencari bahagian tengah 513 Aritmetik" },
          { id: "s4", text: "Gunakan linear search pada subbahagian 513 untuk mendapatkan rak 513.2 Operasi dan buku rujukan" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Naresh menggabungkan binary search (apabila julat label banyak dan berada di tengah) dengan linear search (apabila bahagian berada di awal atau senarai kecil).",
      },
      {
        id: "f3-3.1.7-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Contoh 3.15 buku teks (pembantu klinik Adila menyusun fail pesakit, Rajah 3.31), susun langkah gabungan **bucket sort dan bubble sort** beliau.",
        steps: [
          { id: "s1", text: "Semak tahun kelahiran yang tercatat pada setiap fail pesakit" },
          { id: "s2", text: "Gunakan bucket sort untuk mengasingkan fail pesakit ke dalam beberapa buah kotak mengikut tahun kelahiran" },
          { id: "s3", text: "Gunakan bubble sort untuk mengisih fail di dalam setiap kotak mengikut urutan abjad nama pesakit" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Bucket sort mengelompokkan ribuan fail pesakit mengikut kotak tahun kelahiran dahulu, kemudian bubble sort menyusun nama di dalam setiap kotak.",
      },
      {
        id: "f3-3.1.7-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 3.12 buku teks (Amira perlu mencari **Dewan D** daripada 6 buah dewan peperiksaan, kemudian mencari **meja bernombor 38** daripada 60 meja yang dilabel 1–60 secara menaik). Susun gabungan teknik search yang sesuai.",
        steps: [
          { id: "s1", text: "Cari lokasi Dewan D antara 6 buah dewan menggunakan linear search (bilangan dewan sedikit)" },
          { id: "s2", text: "Masuk ke dalam Dewan D yang mempunyai 60 buah meja tersusun 1 hingga 60" },
          { id: "s3", text: "Gunakan binary search bermula dari barisan meja tengah (~meja 30) untuk menuju pantas ke meja 38" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "6 buah dewan ialah senarai kecil (linear search), manakala 60 buah meja bernombor menaik 1–60 ialah senarai lebih besar dan terisih (binary search).",
      },
      {
        id: "f3-3.1.7-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 3.13 buku teks (posmen Matthew Lucas menghantar surat ke taman perumahan mengikut rumah bernombor ganjil dan genap secara menaik). Susun algoritma gabungan teknik sort beliau.",
        steps: [
          { id: "s1", text: "Sediakan dua beg/baldi kategori: satu untuk nombor rumah ganjil dan satu untuk nombor rumah genap (bucket sort)" },
          { id: "s2", text: "Agihkan semua surat ke dalam beg ganjil atau beg genap berdasarkan nombor rumah" },
          { id: "s3", text: "Isih surat di dalam beg ganjil mengikut urutan nombor menaik menggunakan bubble sort" },
          { id: "s4", text: "Isih surat di dalam beg genap mengikut urutan nombor menaik menggunakan bubble sort" },
        ],
        altOrders: [["s1", "s2", "s4", "s3"]],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Matthew menggabungkan bucket sort (pengasingan ganjil/genap) dengan bubble sort (menyusun nombor rumah menaik dalam setiap beg). Beg ganjil dan beg genap boleh diisih dalam mana-mana urutan selepas surat diagihkan. Bilangan beg (2) ditetapkan oleh kategori ganjil dan genap, bukan oleh formula nB = ⌈√n⌉.",
      },
      {
        id: "f3-3.1.7-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Penyelaras buku teks ingin menyusun 400 naskhah buku pulangan mengikut Tingkatan (1 hingga 5), dan di dalam setiap Tingkatan disusun mengikut judul A–Z. Susun langkah algoritmanya.",
        steps: [
          { id: "s1", text: "Sediakan 5 buah rak baldi mewakili Tingkatan 1 hingga Tingkatan 5 (bucket sort)" },
          { id: "s2", text: "Masukkan setiap buku pulangan ke rak Tingkatan yang sepadan" },
          { id: "s3", text: "Bagi setiap rak Tingkatan, susun buku mengikut abjad judul A–Z menggunakan bubble sort" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation:
          "Gabungan bucket sort + bubble sort memecahkan longgokan besar kepada kumpulan kecil sebelum disusun mengikut abjad. Bilangan rak (5) ditetapkan oleh lima Tingkatan, bukan oleh formula nB = ⌈√n⌉ yang digunakan apabila julat baldi perlu ditentukan sendiri.",
      },
      {
        id: "f3-3.1.7-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah maksud **gabungan teknik search atau sort** dalam Subtopik 3.1.7 berbanding Subtopik 3.1.6?",
        options: [
          { id: "a", text: "Dua teknik search (linear + binary) atau dua teknik sort (bucket + bubble)" },
          { id: "b", text: "Satu teknik search diikuti satu teknik sort (contohnya bubble sort + binary search)", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Satu teknik search atau satu teknik sort sahaja, dipilih mengikut saiz data", misconception: "mc-f3-31-gabungan" },
          { id: "d", text: "Teknik yang sama dijalankan dua kali (contohnya bubble sort berulang)", misconception: "mc-f3-31-gabungan" },
        ],
        answer: "a",
        explanation:
          "Subtopik 3.1.6 menggabungkan search + sort, manakala Subtopik 3.1.7 menggabungkan search + search ATAU sort + sort.",
      },
      {
        id: "f3-3.1.7-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Contoh 3.14, mengapakah Naresh menggunakan **binary search** terlebih dahulu apabila melihat carta Sistem Perpuluhan Dewey (DDC)?",
        options: [
          { id: "a", text: "Label DDC yang banyak telah tersusun menaik mengikut nombor" },
          { id: "b", text: "Carta DDC disusun secara rawak, jadi label perlu dibahagi dua dahulu", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Label 500 berada pada kedudukan pertama dalam carta DDC", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Binary search boleh mengisih buku yang bersepah di rak", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Carta DDC mempunyai lebih 900 label bernombor dalam urutan menaik (000–900), dan label 500 berada di bahagian pertengahan. Senarai yang besar dan terisih menjadikannya ideal untuk binary search; binary search tidak mengisih apa-apa.",
      },
      {
        id: "f3-3.1.7-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Contoh 3.15 (menyusun fail pesakit di klinik), mengapakah Adila menggunakan **bucket sort** diikuti **bubble sort**?",
        options: [
          { id: "a", text: "Bucket sort mengasingkan fail ikut tahun lahir; bubble sort menyusun nama dalam setiap kotak" },
          { id: "b", text: "Bubble sort mencipta kotak tahun lahir, manakala bucket sort menukar dua fail bersebelahan", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Bubble sort tidak boleh menyusun abjad, jadi bucket sort perlu menyusun nama dahulu", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Kedua-duanya mengisih fail mengikut abjad nama; tahun kelahiran tidak digunakan", misconception: "mc-f3-31-gabungan" },
        ],
        answer: "a",
        explanation:
          "Pengasingan mengikut kotak tahun kelahiran mengecilkan saiz kumpulan fail supaya bubble sort dapat menyusun abjad nama dalam setiap kotak dengan pantas.",
      },
      {
        id: "f3-3.1.7-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah maksud singkatan **DDC** yang digunakan secara meluas oleh perpustakaan di lebih 138 buah negara (nota fakta halaman 104 buku teks)?",
        options: [
          { id: "a", text: "Dewey Decimal Classification" },
          { id: "b", text: "Digital Data Catalogue" },
          { id: "c", text: "Dewey Data Collection" },
          { id: "d", text: "Decimal Directory Classification" },
        ],
        answer: "a",
        explanation:
          "DDC ialah Dewey Decimal Classification (Sistem Perpuluhan Dewey) untuk mengklasifikasikan buku perpustakaan mengikut nombor bidang.",
      },
      {
        id: "f3-3.1.7-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam sistem DDC, 513.2 Operasi berada di bawah 513 Aritmetik, 513 di bawah 510 Matematik, dan 510 di bawah 500 Sains Tulen. Apakah bentuk sistem klasifikasi seperti ini?",
        options: [
          { id: "a", text: "Hierarki" },
          { id: "b", text: "Rawak" },
          { id: "c", text: "Dwipilihan" },
          { id: "d", text: "Bersebelahan" },
        ],
        answer: "a",
        explanation: "DDC ialah sistem klasifikasi yang berbentuk hierarki. Setiap kelas utama dipecahkan kepada bahagian yang lebih khusus di bawahnya.",
      },
      {
        id: "f3-3.1.7-q12",
        kind: "mcq",
        skill: "analyse",
        prompt: "Adila mengisih fail pesakit klinik mengikut tahun kelahiran dengan bucket sort. Mengapakah teknik ini dipilih untuk langkah pertama?",
        options: [
          { id: "a", text: "Semua fail pesakit telah tersusun mengikut abjad nama" },
          { id: "b", text: "Pesakit terdiri daripada pelbagai peringkat umur" },
          { id: "c", text: "Hanya satu fail pesakit yang perlu dicari oleh Adila", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Nama pesakit tidak perlu disusun dalam setiap kotak", misconception: "mc-f3-31-bucket" },
        ],
        answer: "b",
        explanation: "Bucket sort dipilih kerana pesakit terdiri daripada pelbagai peringkat umur. Fail boleh dimasukkan ke dalam beberapa kotak mengikut tahun, dan nama dalam setiap kotak diisih kemudian.",
      },
      {
        id: "f3-3.1.7-q13",
        kind: "order",
        skill: "apply",
        prompt: "Hotel mempunyai 4 aras. Bilik di Aras 2 bernombor 201 hingga 250 dalam urutan menaik. Susun gabungan **dua teknik search** untuk mencari bilik 245.",
        steps: [
          { id: "s1", text: "Semak papan tanda aras satu demi satu sehingga Aras 2 dijumpai" },
          { id: "s2", text: "Lihat nombor bilik yang berada di tengah deretan bilik di Aras 2" },
          { id: "s3", text: "Abaikan bilik tengah dan bilik sebelumnya kerana 245 lebih besar" },
          { id: "s4", text: "Ulang pada bilik yang tinggal sehingga bilik 245 dijumpai" },
        ],
        misconception: "mc-f3-31-gabungan",
        explanation: "Bilangan aras sedikit, maka linear search sesuai. Nombor bilik pula banyak dan tersusun menaik, maka binary search digunakan dengan bermula di tengah.",
      },
      {
        id: "f3-3.1.7-q14",
        kind: "order",
        skill: "apply",
        prompt: "Sebuah syarikat kurier mahu menyusun 300 bungkusan mengikut negeri, dan mengikut berat menaik bagi setiap negeri. Susun gabungan **dua teknik sort** yang sesuai.",
        steps: [
          { id: "s1", text: "Sediakan satu ruang bagi setiap negeri" },
          { id: "s2", text: "Semak negeri yang tertulis pada setiap bungkusan" },
          { id: "s3", text: "Masukkan bungkusan ke ruang negeri yang sepadan (bucket sort)" },
          { id: "s4", text: "Isih bungkusan di setiap ruang mengikut berat menaik (bubble sort)" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4"],
        ],
        misconception: "mc-f3-31-bucket",
        explanation: "Bucket sort mengasingkan bungkusan mengikut negeri dahulu. Kemudian bubble sort menyusun bungkusan mengikut berat di dalam setiap ruang.",
      },
      {
        id: "f3-3.1.7-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah stadium mempunyai 5 pintu masuk berlabel huruf yang tidak tersusun. Di dalamnya terdapat 4,000 kerusi bernombor menaik. Gabungan teknik search manakah paling sesuai untuk mencari Pintu C dan kerusi 2750?",
        options: [
          { id: "a", text: "Linear search untuk pintu, binary search untuk kerusi" },
          { id: "b", text: "Binary search untuk pintu, linear search untuk kerusi", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Bucket sort untuk pintu, bubble sort untuk kerusi", misconception: "mc-f3-31-gabungan" },
          { id: "d", text: "Binary search untuk pintu, binary search untuk kerusi", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation: "Linear search sesuai untuk senarai yang mempunyai item yang sedikit dan tidak tersusun. Binary search sesuai untuk senarai yang mempunyai item yang banyak dan telah tersusun menaik.",
      },
      {
        id: "f3-3.1.7-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Rak berlabel 500 Sains Tulen mempunyai sepuluh bahagian yang disusun mengikut nombor: 500, 510, 520, 530 dan seterusnya hingga 590. Mengapakah Naresh menggunakan **linear search** untuk mencari bahagian 510 Matematik?",
        options: [
          { id: "a", text: "Bahagian itu berada di tengah-tengah susunan", misconception: "mc-f3-31-ciri-umum" },
          { id: "b", text: "Label pada rak itu perlu diisih dahulu", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "Bahagian itu berada hampir di permulaan susunan" },
          { id: "d", text: "Bahagian itu mempunyai lebih 900 label", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "c",
        explanation: "Bahagian 510 berada hampir di permulaan susunan. Jika carian bermula dari awal, bahagian itu cepat dijumpai, maka linear search sudah memadai.",
      },
      {
        id: "f3-3.1.7-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Puan Lina mahu menyusun 200 kad ahli mengikut **bulan lahir**, dan mengikut **nama A–Z** bagi setiap bulan. Dia menggunakan bucket sort diikuti bubble sort. Apakah peranan setiap teknik?",
        options: [
          { id: "a", text: "Bucket sort menyusun nama, bubble sort mengasingkan bulan" },
          { id: "b", text: "Bucket sort mengasingkan bulan, bubble sort menyusun nama" },
          { id: "c", text: "Kedua-duanya menyusun nama tanpa mengira bulan" },
          { id: "d", text: "Bucket sort mencari kad, bubble sort mengira bilangan kad" },
        ],
        answer: "b",
        explanation: "Bucket sort mengasingkan kad ke dalam 12 baldi, satu bagi setiap bulan. Bubble sort kemudian menyusun nama di dalam setiap baldi.",
      },
      {
        id: "f3-3.1.7-q18",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap masalah dengan gabungan teknik yang sesuai.",
        pairs: [
          { id: "p1", left: "Rak bernombor tersusun, tetapi buku pada rak itu tidak tersusun", right: "Binary search, kemudian linear search" },
          { id: "p2", left: "Dewan tidak tersusun, tetapi kerusi di dalamnya bernombor tersusun", right: "Linear search, kemudian binary search" },
          { id: "p3", left: "Kad dikumpulkan mengikut bulan, kemudian nama dalam setiap bulan disusun", right: "Bucket sort, kemudian bubble sort" },
        ],
        explanation: "Gunakan binary search apabila item tersusun dan linear search apabila tidak. Bucket sort mengumpulkan item, bubble sort menyusun item dalam setiap kumpulan.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3.1 BOSS — Cabaran Penguasaan Bab 3: Algoritma Search dan Sort
  // -------------------------------------------------------------------------
  {
    id: "f3-3.1",
    code: "3.1",
    title: "Cabaran Penguasaan Bab 3: Algoritma Search & Sort",
    titleMs: "Cabaran Penguasaan Bab 3: Algoritma Search dan Sort",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai ciri, pembinaan pseudokod/carta alir, penjejakan, pembaikan ralat, pengecaman corak dan penggabungan algoritma linear search, binary search, bubble sort serta bucket sort.",
    draw: 9,
    items: [
      {
        id: "f3-3.1-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Pintu 1: Asingkan ciri atau formula berikut kepada algoritma yang tepat.",
        buckets: [
          { id: "ls", label: "Linear Search" },
          { id: "bs", label: "Binary Search" },
          { id: "bbs", label: "Bubble Sort" },
          { id: "bks", label: "Bucket Sort" },
        ],
        cards: [
          { id: "c1", text: "Menyemak dari indeks 0 satu demi satu pada senarai rawak", bucket: "ls", misconception: "mc-f3-31-ciri-umum" },
          { id: "c2", text: "Mengira indeks tengah m = (i + j) // 2 pada senarai terisih", bucket: "bs", misconception: "mc-f3-31-ciri-umum" },
          { id: "c3", text: "Menukar L[j] dan L[j+1] menggunakan pemboleh ubah temp", bucket: "bbs", misconception: "mc-f3-31-bubble-tukar" },
          { id: "c4", text: "Mengagihkan item mengikut julat ke dalam nB = ⌈√n⌉ baldi", bucket: "bks", misconception: "mc-f3-31-bucket" },
        ],
        explanation:
          "Setiap satu daripada empat algoritma Bab 3 mempunyai mekanisme teras yang tersendiri.",
      },
      {
        id: "f3-3.1-b03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pintu 3: Klik baris yang menyebabkan algoritma bubble sort urutan menaik ini gagal menukar nilai dengan betul.",
        lines: [
          "for i < n - 1",
          "    Setkan j = 0",
          "    for j < n - i - 1",
          "        Jika L[j] > L[j+1]",
          "            temp = L[j]; L[j+1] = L[j]; L[j] = temp",
          "        Kira j = j + 1",
          "    Kira i = i + 1",
        ],
        answer: 4,
        lineTraps: {
          "3": "mc-f3-31-bubble-tukar",
        },
        explanation:
          "`temp = L[j]; L[j+1] = L[j]; L[j] = temp` menjadikan kedua-dua `L[j]` dan `L[j+1]` bernilai asal `L[j]`, dan nilai asal `L[j+1]` hilang. Urutan betul ialah `temp = L[j]; L[j] = L[j+1]; L[j+1] = temp`.",
      },
      {
        id: "f3-3.1-b04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pintu 4: Klik baris pada pseudokod binary search yang menyebabkan separuh senarai yang SALAH diabaikan apabila `b > Lm`.",
        lines: [
          "while i <= j",
          "    m = (i + j) // 2",
          "    Jika b == Lm: Papar 'Ada' & Keluar gelung",
          "    Jika b < Lm: j = m - 1",
          "    Jika b > Lm: j = m + 1",
        ],
        answer: 4,
        lineTraps: {
          "3": "mc-f3-31-binary-arah",
        },
        explanation:
          "Apabila `b > Lm`, indeks AWAL `i` yang mesti digerakkan ke kanan (`i = m + 1`), bukannya menambah `j`! Syarat `i <= j` betul; syarat `i < j` dalam Rajah 3.6 buku teks berhenti terlalu awal.",
      },
      {
        id: "f3-3.1-b05",
        kind: "input",
        skill: "trace",
        prompt:
          "Pintu 5: Diberi senarai `[8, 3, 6, 2]`. Selepas **pusingan pertama penuh (`i = 0`) bubble sort urutan menaik**, apakah nombor yang berada pada indeks terakhir (`L3`)?",
        accept: ["8"],
        inputMode: "numeric",
        placeholder: "Taip nombor...",
        traps: [
          { answer: "2", misconception: "mc-f3-31-bubble-tukar" },
          { answer: "6", misconception: "mc-f3-31-bubble-tukar" },
        ],
        explanation:
          "Dalam bubble sort urutan menaik, pusingan pertama pasti mengapungkan nilai paling besar iaitu `8` ke indeks paling akhir (`[3, 6, 2, 8]`).",
      },
      {
        id: "f3-3.1-b06",
        kind: "input",
        skill: "apply",
        prompt:
          "Pintu 6: Menggunakan formula nB = ⌈√n⌉ (had atas bagi punca kuasa dua n), berapakah bilangan baldi nB yang diperlukan bagi mengisih **30 item** menggunakan bucket sort?",
        accept: ["6"],
        inputMode: "numeric",
        placeholder: "Taip bilangan baldi...",
        traps: [
          { answer: "5", misconception: "mc-f3-31-bucket" },
          { answer: "15", misconception: "mc-f3-31-bucket" },
        ],
        explanation:
          "√30 ≈ 5.477. Had atasnya (dibundarkan ke atas) ialah `6` buah baldi.",
      },
      {
        id: "f3-3.1-b07",
        kind: "input",
        skill: "trace",
        prompt:
          "Pintu 7: Diberi senarai `L = [14, 29, 7, 45, 19, 33]`. Berapakah bilangan perbandingan `Li == T` yang berlaku dalam **linear search** untuk mencari `T = 45`?",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Taip bilangan perbandingan...",
        traps: [
          { answer: "3", misconception: "mc-f3-31-indeks-sifar" },
          { answer: "6", misconception: "mc-f3-31-ciri-umum" },
        ],
        explanation:
          "Semakan dilakukan pada `14` (ke-1), `29` (ke-2), `7` (ke-3), dan `45` (ke-4, indeks `3`) — sebanyak `4` perbandingan.",
      },
      {
        id: "f3-3.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pintu 8: Pilih SEMUA pernyataan yang BENAR mengenai perbandingan search dan sort.",
        options: [
          { id: "a", text: "Binary search wajib dilakukan ke atas senarai yang telah diisih" },
          { id: "b", text: "Linear search boleh digunakan pada senarai yang belum diisih" },
          { id: "c", text: "Bucket sort sesuai untuk senarai bersaiz besar dan menggabungkan isihan dalaman pada setiap baldi" },
          { id: "d", text: "Bubble sort tidak menggunakan sebarang gelung ulangan", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Bubble sort menggunakan dua gelung bersarang, jadi pernyataan bahawa ia tidak menggunakan gelung adalah palsu. Tiga pernyataan yang lain adalah benar.",
      },
      {
        id: "f3-3.1-b09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Pintu 9: Seorang pustakawan mengasingkan 800 buku baharu ke dalam 10 troli mengikut nombor ratus DDC (`000–900`), kemudian menyusun buku di atas setiap troli mengikut nombor menaik. Apakah gabungan teknik yang digunakan?",
        options: [
          { id: "a", text: "Gabungan dua teknik sort: Bucket sort diikuti Bubble sort" },
          { id: "b", text: "Gabungan dua teknik search: Linear search diikuti Binary search", misconception: "mc-f3-31-gabungan" },
          { id: "c", text: "Linear search sahaja", misconception: "mc-f3-31-ciri-umum" },
          { id: "d", text: "Binary search sahaja", misconception: "mc-f3-31-ciri-umum" },
        ],
        answer: "a",
        explanation:
          "Mengagihkan 800 buku kepada 10 troli julat ialah bucket sort, dan menyusun urutan buku di dalam setiap troli ialah bubble sort. Bilangan troli (10) ditetapkan oleh kelas ratus DDC, bukan oleh formula nB = ⌈√n⌉.",
      },
      {
        id: "f3-3.1-b10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Pintu 10: Diberi `L = [5, 10, 15, 20, 25, 30, 35, 40, 45]` (`i = 0, j = 8`). Semasa mencari `b = 40` dengan binary search, apakah turutan item tengah `Lm` yang disemak?",
        options: [
          { id: "a", text: "25 (indeks 4) → 35 (indeks 6) → 40 (indeks 7)" },
          { id: "b", text: "5 → 10 → 15 → 20 → 25 → 30 → 35 → 40", misconception: "mc-f3-31-ciri-umum" },
          { id: "c", text: "25 (indeks 4) → 10 (indeks 1) → 40 (indeks 7)", misconception: "mc-f3-31-binary-arah" },
          { id: "d", text: "45 (indeks 8) → 40 (indeks 7)", misconception: "mc-f3-31-indeks-sifar" },
        ],
        answer: "a",
        explanation:
          "1) `m=(0+8)//2=4` (`25`); `40>25` → `i=5`. 2) `m=(5+8)//2=6` (`35`); `40>35` → `i=7`. 3) `m=(7+8)//2=7` (`40`) — dijumpai!",
      },
      {
        id: "f3-3.1-b11",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pintu 11: Dalam carta alir linear search (Rajah 3.4), bilakah mesej `'Item tiada dalam senarai'` dipaparkan?",
        options: [
          { id: "a", text: "Apabila `i >= n`, iaitu semua item telah disemak tanpa padanan" },
          { id: "b", text: "Sebaik sahaja item pertama `L0` tidak sama dengan `T`", misconception: "mc-f3-31-ralat-alg" },
          { id: "c", text: "Setiap kali `Li == T` bernilai Tidak, sebelum `i` ditambah 1 dan gelung diulang", misconception: "mc-f3-31-ralat-alg" },
          { id: "d", text: "Apabila `Li == T` bernilai Ya", misconception: "mc-f3-31-ralat-alg" },
        ],
        answer: "a",
        explanation:
          "Mesej tiada hanya boleh dipaparkan selepas keseluruhan senarai (`i = 0` hingga `n - 1`) selesai disemak dan `i` mencapai `n`.",
      },
      {
        id: "f3-3.1-b12",
        kind: "match",
        skill: "understand",
        prompt: "Pintu 12: Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Algoritma", right: "Set langkah yang teratur untuk mencapai sesuatu hasil" },
          { id: "p2", left: "Pseudokod", right: "Perwakilan langkah dalam bahasa yang boleh difahami" },
          { id: "p3", left: "Carta alir", right: "Perwakilan langkah dalam bentuk grafik" },
          { id: "p4", left: "Pengecaman corak", right: "Teknik mengenal pasti ciri, struktur, input dan output masalah" },
        ],
        explanation: "Algoritma ialah set langkahnya, manakala pseudokod dan carta alir ialah dua cara untuk mewakilinya. Pengecaman corak pula mengenal pasti ciri masalah supaya masalah yang serupa dapat dibandingkan.",
      },
      {
        id: "f3-3.1-b13",
        kind: "multi",
        skill: "understand",
        prompt: "Pintu 13: Pilih SEMUA peranan pemboleh ubah yang betul.",
        options: [
          { id: "a", text: "`temp`: menyimpan data sementara semasa dua item ditukar (bubble sort)" },
          { id: "b", text: "`m`: bilangan item dalam senarai (binary search)", misconception: "mc-f3-31-pemboleh-ubah" },
          { id: "c", text: "`nB`: bilangan baldi yang diperlukan (bucket sort)" },
          { id: "d", text: "`T`: nilai item carian (linear search)" },
          { id: "e", text: "`j`: nilai item yang terbesar (bubble sort)", misconception: "mc-f3-31-pemboleh-ubah" },
        ],
        answer: ["a", "c", "d"],
        explanation: "`temp` menyimpan data secara sementara, `nB` mewakili bilangan baldi dan `T` mewakili nilai item carian. `m` pula ialah kedudukan item pertengahan dan `j` dalam bubble sort ialah kedudukan item.",
      },
      {
        id: "f3-3.1-b14",
        kind: "input",
        skill: "trace",
        prompt: "Pintu 14: Senarai `[3, 1, 6, 2]` diisih mengikut urutan **menaik** menggunakan bubble sort. Berapakah bilangan **penukaran kedudukan** yang berlaku dalam pusingan pertama sahaja?",
        accept: ["2", "dua"],
        inputMode: "text",
        placeholder: "Taip bilangan penukaran",
        traps: [
          { answer: "1", misconception: "mc-f3-31-bubble-tukar" },
        ],
        explanation: "3 > 1 ditukar, 3 dengan 6 tidak ditukar, dan 6 > 2 ditukar. Senarai menjadi [1, 3, 2, 6] selepas dua penukaran.",
      },
      {
        id: "f3-3.1-b15",
        kind: "bug",
        skill: "debug",
        prompt: "Pintu 15: Linear search ini sentiasa memaparkan \"Item tiada dalam senarai\", walaupun nilai `T` memang ada dalam senarai. Klik baris yang mempunyai ralat.",
        lines: [
          "Setkan n = 8",
          "Setkan i = n",
          "Masukkan nilai carian T",
          "for i < n",
          "    Jika Li == T: Papar 'Item ada dalam senarai' dan Langkau ke Tamat",
          "    Jika tidak: Kira i = i + 1",
          "Jika i >= n: Papar 'Item tiada dalam senarai'",
          "Tamat",
        ],
        answer: 1,
        lineTraps: { "6": "mc-f3-31-ralat-alg" },
        explanation: "`i` sepatutnya bermula dengan 0, iaitu kedudukan item pertama. Apabila `i` bermula dengan `n`, syarat `i < n` terus palsu dan tiada item yang disemak.",
      },
      {
        id: "f3-3.1-b16",
        kind: "sort",
        skill: "analyse",
        prompt: "Pintu 16: Adakah teknik dalam setiap situasi ini sesuai digunakan? Asingkan situasi berikut.",
        buckets: [
          { id: "ya", label: "Sesuai" },
          { id: "tidak", label: "Tidak sesuai" },
        ],
        cards: [
          { id: "c1", text: "Linear search untuk mencari satu nama dalam 8 nama yang rawak", bucket: "ya" },
          { id: "c2", text: "Binary search terus pada 2,000 nombor yang rawak", bucket: "tidak", misconception: "mc-f3-31-gabungan" },
          { id: "c3", text: "Bubble sort untuk mengisih 6 markah kuiz", bucket: "ya" },
          { id: "c4", text: "Bucket sort untuk mengisih 5,000 rekod jualan", bucket: "ya" },
          { id: "c5", text: "Bucket sort tanpa mengisih item di dalam setiap baldi", bucket: "tidak", misconception: "mc-f3-31-bucket" },
          { id: "c6", text: "Binary search pada 2,000 nombor yang telah diisih menaik", bucket: "ya" },
        ],
        explanation: "Binary search memerlukan senarai menaik dan bucket sort memerlukan isihan lain di dalam setiap baldi. Linear search dan bubble sort sesuai untuk item yang sedikit, manakala bucket sort sesuai untuk item yang banyak.",
      },
      {
        id: "f3-3.1-b17",
        kind: "order",
        skill: "trace",
        prompt: "Pintu 17: Binary search mencari `b = 41` dalam `L = [3, 8, 14, 20, 27, 35, 41, 50, 58, 66, 79]`. Susun langkah yang berlaku.",
        steps: [
          { id: "s1", text: "Setkan i = 0 dan j = 10" },
          { id: "s2", text: "m = 5, L5 = 35; 41 lebih besar, maka i = 6" },
          { id: "s3", text: "m = 8, L8 = 58; 41 lebih kecil, maka j = 7" },
          { id: "s4", text: "m = 6, L6 = 41; sama dengan b" },
          { id: "s5", text: "Papar 'Item ada dalam senarai' dan keluar gelung" },
        ],
        misconception: "mc-f3-31-binary-arah",
        explanation: "Carian bermula dengan i = 0 dan j = 10. Item 35 terlalu kecil, maka i = 6; item 58 terlalu besar, maka j = 7; akhirnya m = 6.5 dibaca sebagai 6 dan 41 dijumpai.",
      },
      {
        id: "f3-3.1-b18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pintu 18: Sebuah kedai mempunyai 400 resit yang tidak tersusun. Pemiliknya mahu mendapatkan semua resit melebihi RM500, kemudian menyusunnya daripada nilai tertinggi. Gabungan manakah yang sesuai?",
        options: [
          { id: "a", text: "Binary search, kemudian isih menurun", misconception: "mc-f3-31-gabungan" },
          { id: "b", text: "Linear search, kemudian isih menaik" },
          { id: "c", text: "Binary search, tanpa sebarang isihan", misconception: "mc-f3-31-gabungan" },
          { id: "d", text: "Linear search, kemudian isih menurun" },
        ],
        answer: "d",
        explanation: "Resit tidak tersusun dan banyak resit perlu dipilih, maka setiap resit disemak dengan linear search. Resit yang dipilih kemudian diisih menurun supaya nilai tertinggi berada di hadapan.",
      },
      {
        id: "f3-3.1-b19",
        kind: "order",
        skill: "trace",
        prompt: "Pintu 2: Senarai `[4, 1, 3, 2]` diisih menaik dengan **bubble sort**. Susun keadaan senarai dalam **pusingan pertama**, bermula dengan senarai asal.",
        steps: [
          { id: "s1", text: "[4, 1, 3, 2]" },
          { id: "s2", text: "[1, 4, 3, 2]" },
          { id: "s3", text: "[1, 3, 4, 2]" },
          { id: "s4", text: "[1, 3, 2, 4]" },
        ],
        explanation: "4 lebih besar daripada 1, 3 dan 2, jadi 4 bertukar tempat dengan setiap satunya: `[1, 4, 3, 2]`, `[1, 3, 4, 2]`, kemudian `[1, 3, 2, 4]`.",
      },
    ],
  },
];

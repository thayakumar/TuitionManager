import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f3-11-tertib-fasa":
    "Keliru susunan lima fasa pembangunan atur cara (Analisis Masalah → Reka Bentuk Atur Cara → Pengekodan → Pengujian & Penyahpepijatan → Dokumentasi) atau mencampuradukkan tugas antara fasa.",
  "mc-f3-11-teknik-pk":
    "Tersilap memadankan teknik pemikiran komputasional (leraian, pengecaman corak, peniskalaan, pengitlakan) dengan penggunaannya dalam setiap fasa pembangunan atur cara.",
  "mc-f3-11-ipo-formula":
    "Mengelirukan komponen Input, Proses dan Output atau menulis formula perimeter segi empat tepat tanpa tanda kurung sehingga mencetuskan ralat logik BODMAS.",
  "mc-f3-11-ralat-python":
    "Keliru antara ralat sintaks (invalid syntax, tertinggal kurungan/tanda petik), ralat masa larian (TypeError cantum str + float, NameError, pembahagian sifar) dan ralat logik (output terpapar tetapi salah).",
  "mc-f3-11-dokumentasi":
    "Mengelirukan dokumentasi dalaman (komen kod untuk pengatur cara baharu/penyenggaraan) dengan dokumentasi luaran (dokumen pustaka dan panduan pengguna untuk pengguna akhir).",
  "mc-f3-11-komen-python":
    "Tersalah guna simbol komen tunggal (#) dan komen berbilang baris (\"\"\"...\"\"\") dalam bahasa pengaturcaraan Python.",
  "mc-f3-11-tokoh":
    "Mengelirukan tokoh pengkomputeran dengan sumbangan masing-masing, seperti Ada Lovelace (pengatur cara pertama), Seymour Papert (pemikiran komputasional) dan Guido van Rossum (pencipta Python).",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 1.1.1(i) — Fasa Analisis Masalah
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.1-i",
    code: "1.1.1(i)",
    title: "Fasa Analisis Masalah",
    titleMs: "Fasa Analisis Masalah",
    game: "group-sort",
    objective:
      "Menggunakan teknik leraian dalam fasa analisis masalah untuk mengenal pasti masalah kecil, sasaran pengguna serta komponen Input, Proses dan Output.",
    draw: 8,
    items: [
      {
        id: "f3-1.1.1-i-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk masalah membina atur cara mengira luas dan perimeter padang bola segi empat tepat (halaman 3 buku teks), asingkan item berikut kepada Input, Proses dan Output.",
        buckets: [
          { id: "in", label: "Input" },
          { id: "pr", label: "Proses" },
          { id: "out", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Ukuran panjang padang bola", bucket: "in", misconception: "mc-f3-11-ipo-formula" },
          { id: "c2", text: "Ukuran lebar padang bola", bucket: "in", misconception: "mc-f3-11-ipo-formula" },
          { id: "c3", text: "Kira luas = panjang × lebar", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
          { id: "c4", text: "Kira perimeter = (panjang + lebar) × 2", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
          { id: "c5", text: "Nilai luas padang bola yang terhasil", bucket: "out", misconception: "mc-f3-11-ipo-formula" },
          { id: "c6", text: "Nilai perimeter padang bola yang terhasil", bucket: "out", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "Dalam fasa analisis masalah, panjang dan lebar ialah data input pengguna, pengiraan formula ialah proses, manakala luas dan perimeter ialah output.",
      },
      {
        id: "f3-1.1.1-i-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan aktiviti berikut sama ada dilakukan dalam Fasa Analisis Masalah atau BUKAN dalam Fasa Analisis Masalah.",
        buckets: [
          { id: "ya", label: "Fasa Analisis Masalah" },
          { id: "bukan", label: "Fasa Lain" },
        ],
        cards: [
          { id: "c1", text: "Mengenal pasti masalah, keperluan sistem dan sasaran pengguna", bucket: "ya", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c2", text: "Mengenal pasti input, proses dan output atur cara", bucket: "ya", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c3", text: "Menemu bual, membuat soal selidik dan pemerhatian keperluan pelanggan", bucket: "ya", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c4", text: "Melukis carta alir dan menulis pseudokod", bucket: "bukan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c5", text: "Menaip kod arahan Python di dalam perisian IDLE", bucket: "bukan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c6", text: "Menyediakan panduan pengguna akhir untuk pemasangan", bucket: "bukan", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Fasa analisis masalah menumpukan pengenalpastian masalah, keperluan sistem, sasaran pengguna, IPO serta temu bual/soal selidik sebelum reka bentuk dan pengekodan.",
      },
      {
        id: "f3-1.1.1-i-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Gunakan teknik leraian untuk mengasingkan masalah membina atur cara kiraan tangki air berbentuk silinder (Aktiviti 1.3) kepada Masalah Besar dan Bahagian Kecil.",
        buckets: [
          { id: "besar", label: "Masalah Besar" },
          { id: "kecil", label: "Bahagian Kecil (Masalah Kecil)" },
        ],
        cards: [
          { id: "c1", text: "Membina atur cara mengira jumlah luas permukaan dan isi padu tangki silinder", bucket: "besar", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Kira jumlah luas permukaan tangki air silinder", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c3", text: "Kira isi padu tangki air silinder", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Kenal pasti ukuran jejari dan tinggi silinder yang diperlukan", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
        ],
        explanation:
          "Teknik leraian memecahkan masalah besar tangki air silinder kepada masalah-masalah kecil yang lebih mudah diurus.",
      },
      {
        id: "f3-1.1.1-i-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bagi atur cara mengira harga selepas diskaun dan cukai perkhidmatan di sebuah restoran, asingkan elemen berikut mengikut kategori IPO.",
        buckets: [
          { id: "in", label: "Input" },
          { id: "pr", label: "Proses" },
          { id: "out", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Harga asal makanan dan peratus diskaun", bucket: "in", misconception: "mc-f3-11-ipo-formula" },
          { id: "c2", text: "Tolak nilai diskaun daripada harga asal", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
          { id: "c3", text: "Tambah nilai cukai perkhidmatan 6%", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
          { id: "c4", text: "Jumlah bayaran bersih pada resit pelanggan", bucket: "out", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "Harga asal serta peratus diskaun diterima sebagai input, operasi tolak diskaun dan tambah cukai ialah proses, dan jumlah bersih ialah output.",
      },
      {
        id: "f3-1.1.1-i-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan kaedah pengumpulan maklumat keperluan pelanggan dalam fasa analisis masalah berbanding artifak fasa reka bentuk.",
        buckets: [
          { id: "analisis", label: "Kaedah Fasa Analisis Masalah" },
          { id: "rekabentuk", label: "Artifak Fasa Reka Bentuk" },
        ],
        cards: [
          { id: "c1", text: "Menemu bual bakal pengguna sistem", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c2", text: "Mengedarkan borang soal selidik pelanggan", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c3", text: "Membuat pemerhatian di lokasi kerja pengguna", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c4", text: "Melakar reka bentuk antara muka pengguna (GUI)", bucket: "rekabentuk", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c5", text: "Menghasilkan carta alir penyelesaian", bucket: "rekabentuk", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Temu bual, soal selidik dan pemerhatian dijalankan pada fasa analisis masalah, manakala lakaran GUI dan carta alir dihasilkan pada fasa reka bentuk atur cara.",
      },
      {
        id: "f3-1.1.1-i-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berapakah bilangan fasa utama yang terdapat dalam kitar hayat pembangunan atur cara mengikut Rajah 1.1 buku teks?",
        options: [
          { id: "a", text: "3 fasa", misconception: "mc-f3-11-tertib-fasa" },
          { id: "b", text: "4 fasa", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "5 fasa" },
          { id: "d", text: "6 fasa", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "c",
        explanation:
          "Pembangunan atur cara terdiri daripada lima fasa: Analisis Masalah, Reka Bentuk Atur Cara, Pengekodan, Pengujian dan Penyahpepijatan, serta Dokumentasi.",
      },
      {
        id: "f3-1.1.1-i-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk Rajah 1.3 buku teks, teknik pemikiran komputasional manakah yang paling utama digunakan semasa **Fasa Analisis Masalah** untuk memecahkan masalah besar kepada bahagian kecil?",
        options: [
          { id: "a", text: "Teknik leraian" },
          { id: "b", text: "Teknik pengitlakan", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik peniskalaan", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik pengecaman corak", misconception: "mc-f3-11-teknik-pk" },
        ],
        answer: "a",
        explanation:
          "Dalam fasa analisis masalah, teknik leraian digunakan untuk memecahkan masalah besar (kira luas dan perimeter) kepada bahagian-bahagian kecil.",
      },
      {
        id: "f3-1.1.1-i-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Siapakah tokoh pada tahun 1843 yang menerangkan cara menulis atur cara bagi mesin *Analytical Engine* sehingga digelar pengatur cara komputer yang pertama?",
        options: [
          { id: "a", text: "Ada Lovelace" },
          { id: "b", text: "Guido van Rossum", misconception: "mc-f3-11-tokoh" },
          { id: "c", text: "Seymour Papert", misconception: "mc-f3-11-tokoh" },
          { id: "d", text: "Julius Caesar", misconception: "mc-f3-11-tokoh" },
        ],
        answer: "a",
        explanation:
          "Augusta Ada Lovelace menterjemah dan menerbitkan artikel tentang mesin Analytical Engine pada tahun 1843 dan digelar pengatur cara komputer pertama.",
      },
      {
        id: "f3-1.1.1-i-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pengatur cara menjalankan temu bual, soal selidik dan pemerhatian dalam Fasa Analisis Masalah?",
        options: [
          { id: "a", text: "Untuk mengetahui keperluan sebenar pelanggan dan sasaran pengguna" },
          { id: "b", text: "Untuk menyemak ralat sintaks dalam perisian Python", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Untuk mencetak dokumen pustaka kepada pengatur cara baharu", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Untuk menukar kod sumber kepada bahasa mesin", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Temu bual, soal selidik dan pemerhatian membantu pembangun memahami kehendak pelanggan supaya atur cara yang dibina menepati sasaran pengguna.",
      },
      {
        id: "f3-1.1.1-i-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Cikgu meminta murid membina atur cara mengira Indeks Jisim Badan (BMI) murid kelas 3 Bestari. Apakah dua bahagian input penting yang perlu dikenal pasti semasa fasa analisis masalah?",
        options: [
          { id: "a", text: "Berat badan (kg) dan tinggi murid (m)" },
          { id: "b", text: "Warna kasut dan jenama beg sekolah", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "Nama guru kelas dan bilangan tingkap bilik darjah", misconception: "mc-f3-11-ipo-formula" },
          { id: "d", text: "Versi perisian pemprosesan perkataan", misconception: "mc-f3-11-ipo-formula" },
        ],
        answer: "a",
        explanation:
          "Bagi pengiraan BMI, input yang diperlukan ialah berat badan (kg) dan ukuran tinggi (m) murid.",
      },
      {
        id: "f3-1.1.1-i-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah maksud **pemikiran komputasional**?",
        options: [
          { id: "a", text: "Proses berfikir untuk menyelesaikan masalah dengan konsep asas sains komputer" },
          { id: "b", text: "Kemahiran menaip kod arahan dengan pantas tanpa merancang penyelesaian masalah dahulu" },
          { id: "c", text: "Kebolehan komputer menyelesaikan semua masalah tanpa bantuan manusia" },
          { id: "d", text: "Kaedah menghafal sintaks supaya atur cara tidak mempunyai ralat" },
        ],
        answer: "a",
        explanation: "Pemikiran komputasional ialah proses pemikiran untuk menyelesaikan masalah oleh manusia, berbantukan mesin atau kedua-duanya sekali, dengan menggunakan konsep asas sains komputer.",
      },
      {
        id: "f3-1.1.1-i-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Aiman mahu membina atur cara yang mengira kos perkhemahan sekolah. Tindakan manakah menunjukkan penyelesaian masalah secara pemikiran komputasional?",
        options: [
          { id: "a", text: "Meneka jumlah kos dahulu, kemudian menukar angka itu sehingga nampak munasabah" },
          { id: "b", text: "Mengasingkan kos makanan, khemah dan bas, lalu menyelesaikannya mengikut langkah" },
          { id: "c", text: "Menaip semua kod sekali gus, kemudian baru memikirkan masalah yang mahu diselesaikan" },
          { id: "d", text: "Menyalin atur cara rakan tanpa menyemak keperluan perkhemahan sekolahnya" },
        ],
        answer: "b",
        explanation: "Pemikiran komputasional memecahkan masalah kepada komponen yang lebih kecil dan mencari penyelesaian secara sistematik, bukan dengan meneka.",
      },
      {
        id: "f3-1.1.1-i-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Siapakah yang bertanggungjawab dan terlibat dalam fasa-fasa pembangunan atur cara?",
        options: [
          { id: "a", text: "Pengguna akhir" },
          { id: "b", text: "Juruteknik perkakasan" },
          { id: "c", text: "Pembangun perisian" },
          { id: "d", text: "Pentadbir rangkaian" },
        ],
        answer: "c",
        explanation: "Pembangun perisian (software developer) terlibat dari fasa analisis masalah hingga fasa dokumentasi. Pengguna akhir hanya memakai atur cara yang telah siap.",
      },
      {
        id: "f3-1.1.1-i-q14",
        kind: "sort",
        skill: "analyse",
        prompt: "Sebuah atur cara mengira bayaran letak kereta pada kadar RM2 sejam. Pemegang kad ahli mendapat potongan RM1. Asingkan setiap perkara kepada Input, Proses atau Output.",
        buckets: [
          { id: "in", label: "Input" },
          { id: "pr", label: "Proses" },
          { id: "out", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Jumlah bayaran yang dipaparkan pada skrin", bucket: "out", misconception: "mc-f3-11-ipo-formula" },
          { id: "c2", text: "Bilangan jam yang ditaip oleh pengguna", bucket: "in", misconception: "mc-f3-11-ipo-formula" },
          { id: "c3", text: "Status kad ahli (ya atau tidak) yang ditaip", bucket: "in", misconception: "mc-f3-11-ipo-formula" },
          { id: "c4", text: "Bilangan jam didarab dengan RM2", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
          { id: "c5", text: "RM1 ditolak daripada bayaran ahli", bucket: "pr", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation: "Data yang ditaip oleh pengguna ialah input, pengiraan ialah proses, dan jumlah yang dipaparkan ialah output.",
      },
      {
        id: "f3-1.1.1-i-q15",
        kind: "sort",
        skill: "analyse",
        prompt: "Dua masalah besar telah dileraikan. Letakkan setiap masalah kecil di bawah masalah besar yang sepadan.",
        buckets: [
          { id: "ujian", label: "Atur cara markah ujian kelas" },
          { id: "kantin", label: "Atur cara jualan kantin" },
        ],
        cards: [
          { id: "c1", text: "Kira purata markah semua murid", bucket: "ujian" },
          { id: "c2", text: "Kira bilangan murid yang lulus", bucket: "ujian" },
          { id: "c3", text: "Cari markah yang paling tinggi", bucket: "ujian" },
          { id: "c4", text: "Kira baki wang pelanggan", bucket: "kantin" },
          { id: "c5", text: "Kira jumlah harga makanan yang dibeli", bucket: "kantin" },
        ],
        explanation: "Teknik leraian memecahkan masalah besar kepada bahagian kecil yang lebih mudah diselesaikan. Setiap bahagian kecil mesti menyumbang kepada masalah besarnya.",
      },
      {
        id: "f3-1.1.1-i-q16",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap kerja mengikut fasa pembangunan atur cara yang betul.",
        buckets: [
          { id: "analisis", label: "Fasa Analisis Masalah" },
          { id: "kod", label: "Fasa Pengekodan" },
          { id: "dok", label: "Fasa Dokumentasi" },
        ],
        cards: [
          { id: "c1", text: "Memerhatikan cara pelanggan bekerja", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c2", text: "Mengenal pasti keperluan sistem dan perisian", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c3", text: "Menentukan siapa sasaran pengguna", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c4", text: "Memilih bahasa pengaturcaraan", bucket: "kod", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c5", text: "Menulis kod arahan berdasarkan carta alir", bucket: "kod", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c6", text: "Menyediakan panduan untuk pengguna akhir", bucket: "dok", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation: "Fasa analisis mengkaji masalah dan pengguna. Bahasa pengaturcaraan dipilih dan kod ditulis dalam fasa pengekodan. Panduan disediakan dalam fasa dokumentasi.",
      },
      {
        id: "f3-1.1.1-i-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Seorang pengatur cara duduk di kaunter kedai selama sehari dan mencatat cara juruwang bekerja. Dia tidak bertanya apa-apa. Cara manakah yang digunakannya untuk mengetahui keperluan pelanggan?",
        options: [
          { id: "a", text: "Pemerhatian" },
          { id: "b", text: "Temu bual" },
          { id: "c", text: "Soal selidik" },
          { id: "d", text: "Penyahpepijatan" },
        ],
        answer: "a",
        explanation: "Melihat dan mencatat tanpa bertanya ialah pemerhatian. Temu bual memerlukan perbualan dan soal selidik memerlukan soalan bertulis.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.1(ii) — Fasa Reka Bentuk Atur Cara
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.1-ii",
    code: "1.1.1(ii)",
    title: "Fasa Reka Bentuk Atur Cara",
    titleMs: "Fasa Reka Bentuk Atur Cara",
    game: "parsons",
    objective:
      "Menggunakan pengecaman corak, peniskalaan dan pengitlakan dalam fasa reka bentuk atur cara untuk menghasilkan pseudokod dan carta alir yang tepat.",
    draw: 8,
    items: [
      {
        id: "f3-1.1.1-ii-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun semula baris pseudokod bagi mengira luas dan perimeter sebuah padang bola segi empat tepat (Rajah 1.5 buku teks).",
        steps: [
          { id: "s1", text: "Mula" },
          { id: "s2", text: "Masukkan panjang, lebar" },
          { id: "s3", text: "Kira luas padang bola = panjang × lebar" },
          { id: "s4", text: "Kira perimeter padang bola = (panjang + lebar) × 2" },
          { id: "s5", text: "Papar luas padang bola, perimeter padang bola" },
          { id: "s6", text: "Tamat" },
        ],
        altOrders: [["s1", "s2", "s4", "s3", "s5", "s6"]],
        misconception: "mc-f3-11-ipo-formula",
        explanation:
          "Pseudokod bermula dengan Mula, diikuti input panjang dan lebar, pengiraan luas dan perimeter (dalam mana-mana urutan kerana kedua-duanya hanya bergantung pada input), paparan kedua-dua hasil, dan diakhiri dengan Tamat.",
      },
      {
        id: "f3-1.1.1-ii-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun urutan penggunaan teknik pemikiran komputasional dalam Fasa Reka Bentuk Atur Cara seperti yang dibentangkan pada halaman 4–5 buku teks.",
        steps: [
          { id: "s1", text: "Pengecaman corak: kenal pasti persamaan pemboleh ubah input (panjang dan lebar) bagi kedua-dua masalah kecil" },
          { id: "s2", text: "Peniskalaan: daripada corak yang dicamkan, kekalkan aspek penting sahaja iaitu pemboleh ubah dan formula luas serta perimeter" },
          { id: "s3", text: "Pengitlakan: gabungkan aspek penting itu menjadi algoritma lengkap dalam bentuk pseudokod dan carta alir" },
        ],
        misconception: "mc-f3-11-teknik-pk",
        explanation:
          "Selepas masalah dileraikan pada fasa analisis, fasa reka bentuk mengecam corak pemboleh ubah dahulu. Peniskalaan kemudian menapis aspek penting daripada corak itu, dan pengitlakan menggabungkan aspek penting tersebut menjadi algoritma (pseudokod dan carta alir).",
      },
      {
        id: "f3-1.1.1-ii-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah pseudokod bagi mengira bayaran bil elektrik bulanan berdasarkan kadar RM0.218 (1–200 kWj) dan RM0.492 (> 200 kWj) seperti Aktiviti 1.1.",
        steps: [
          { id: "s1", text: "Mula dan masukkan jumlah unit penggunaan elektrik (kWj)" },
          { id: "s2", text: "Jika unit <= 200, kira bayaran = unit × 0.218" },
          { id: "s3", text: "Jika tidak, kira bayaran = (200 × 0.218) + ((unit - 200) × 0.492)" },
          { id: "s4", text: "Papar jumlah bayaran bil elektrik dan Tamat" },
        ],
        misconception: "mc-f3-11-ipo-formula",
        explanation:
          "Unit penggunaan diterima dahulu, disemak sama ada tidak melebihi 200 kWj atau melebihi 200 kWj untuk mengira tarif berperingkat, kemudian jumlah bayaran dipaparkan.",
      },
      {
        id: "f3-1.1.1-ii-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun bentuk simbol carta alir dari atas ke bawah bagi algoritma mengira luas dan perimeter padang bola (Rajah 1.6 buku teks).",
        steps: [
          { id: "s1", text: "Simbol kapsul/terminal: Mula" },
          { id: "s2", text: "Simbol segi empat selari: Masukkan panjang, lebar" },
          { id: "s3", text: "Simbol segi empat tepat: Kira luas dan kira perimeter" },
          { id: "s4", text: "Simbol segi empat selari: Papar luas padang bola, perimeter padang bola" },
          { id: "s5", text: "Simbol kapsul/terminal: Tamat" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation:
          "Terminal menggunakan bentuk kapsul, input dan output menggunakan segi empat selari, manakala proses pengiraan menggunakan segi empat tepat.",
      },
      {
        id: "f3-1.1.1-ii-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah pseudokod bagi mengira isi padu sebuah tangki air berbentuk silinder (V = π × j² × t).",
        steps: [
          { id: "s1", text: "Mula dan tetapkan nilai pemalar pi = 3.142" },
          { id: "s2", text: "Masukkan ukuran jejari (j) dan tinggi (t) tangki" },
          { id: "s3", text: "Kira isipadu = pi × j × j × t" },
          { id: "s4", text: "Papar isipadu tangki dan Tamat" },
        ],
        misconception: "mc-f3-11-ipo-formula",
        explanation:
          "Pemalar pi dan input ukuran jejari serta tinggi mesti diperoleh sebelum formula isi padu silinder dikira dan dipaparkan.",
      },
      {
        id: "f3-1.1.1-ii-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah tiga tugasan utama seorang pengatur cara semasa berada dalam **Fasa Reka Bentuk Atur Cara**?",
        options: [
          { id: "a", text: "Menulis pseudokod, melukis carta alir dan mereka bentuk antara muka pengguna" },
          { id: "b", text: "Menemu bual pelanggan, menaip kod Python dan mencetak panduan pengguna", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Memasang perisian IDLE, menguji ralat masa larian dan membaiki sintaks", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Menjual perisian, melatih pengguna akhir dan menyulitkan pangkalan data", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 4 buku teks, dalam fasa reka bentuk atur cara, pengatur cara menulis pseudokod, melukis carta alir dan mereka bentuk antara muka pengguna.",
      },
      {
        id: "f3-1.1.1-ii-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa fasa reka bentuk bagi masalah luas dan perimeter padang bola, apakah **corak persamaan** yang dicamkan melalui teknik pengecaman corak (Rajah 1.4)?",
        options: [
          { id: "a", text: "Kedua-dua pengiraan memerlukan input yang sama iaitu panjang dan lebar" },
          { id: "b", text: "Kedua-dua pengiraan menggunakan formula darab dua yang sama", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "Kedua-dua luas dan perimeter sentiasa menghasilkan nilai output yang sama", misconception: "mc-f3-11-ipo-formula" },
          { id: "d", text: "Kedua-duanya tidak memerlukan sebarang input pengguna", misconception: "mc-f3-11-ipo-formula" },
        ],
        answer: "a",
        explanation:
          "Walaupun formula luas dan perimeter berbeza, kedua-dua masalah kecil menggunakan pasangan pemboleh ubah input yang sama iaitu panjang dan lebar.",
      },
      {
        id: "f3-1.1.1-ii-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah **teknik peniskalaan** diaplikasikan dalam fasa reka bentuk atur cara mengira luas dan perimeter padang bola?",
        options: [
          { id: "a", text: "Mengekalkan panjang, lebar dan formula, serta mengabaikan jenis rumput" },
          { id: "b", text: "Memecahkan masalah besar kepada masalah kecil iaitu luas dan perimeter", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Mengenal pasti bahawa luas dan perimeter berkongsi input panjang dan lebar", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Menulis komen `#` pada setiap baris kod arahan", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Peniskalaan menapis keluar ciri tidak berkaitan (seperti jenis rumput padang) dan memfokuskan aspek penting sahaja iaitu pemboleh ubah panjang, lebar dan formula matematik. Memecahkan masalah ialah leraian, manakala mengenal pasti input yang dikongsi ialah pengecaman corak.",
      },
      {
        id: "f3-1.1.1-ii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Penghasilan pseudokod dan carta alir yang lengkap dalam Fasa Reka Bentuk Atur Cara merupakan hasil daripada teknik pemikiran komputasional yang mana?",
        options: [
          { id: "a", text: "Teknik pengitlakan" },
          { id: "b", text: "Teknik leraian", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik penyulitan", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik penyahpepijatan", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 5 buku teks, teknik pengitlakan menghasilkan model penyelesaian berbentuk algoritma (pseudokod dan carta alir).",
      },
      {
        id: "f3-1.1.1-ii-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah penggunaan simbol piawai yang betul amat ditekankan semasa melukis carta alir?",
        options: [
          { id: "a", text: "Kerana setiap bentuk simbol mewakili jenis tindakan tertentu" },
          { id: "b", text: "Kerana penterjemah Python mengimbas lukisan carta alir secara terus", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Supaya saiz fail dokumen pustaka menjadi lebih kecil", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Untuk mengelakkan keperluan menulis sebarang kod arahan", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Setiap simbol geometri dalam carta alir mempunyai makna khusus yang sejagat (terminal, input/output, proses atau syarat) supaya aliran logik difahami dengan tepat sebelum pengekodan.",
      },
      {
        id: "f3-1.1.1-ii-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah faedah mengecam corak pada masalah-masalah kecil semasa fasa reka bentuk?",
        options: [
          { id: "a", text: "Carta alir dan pseudokod tidak perlu disediakan selepas itu" },
          { id: "b", text: "Masalah kecil tidak perlu diselesaikan lagi" },
          { id: "c", text: "Atur cara dijamin bebas daripada semua jenis ralat" },
          { id: "d", text: "Penyelesaian masalah dapat dicari dengan lebih efisien" },
        ],
        answer: "d",
        explanation: "Apabila corak yang sama dikenal pasti, penyelesaian yang sama boleh dimanfaatkan. Oleh itu, penyelesaian dicari dengan lebih efisien.",
      },
      {
        id: "f3-1.1.1-ii-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah istilah bagi penyelesaian masalah yang disusun **langkah demi langkah** dan boleh ditulis sebagai pseudokod atau carta alir?",
        options: [
          { id: "a", text: "Dokumentasi" },
          { id: "b", text: "Pemboleh ubah" },
          { id: "c", text: "Algoritma" },
          { id: "d", text: "Antara muka pengguna" },
        ],
        answer: "c",
        explanation: "Algoritma menyelesaikan masalah secara langkah demi langkah. Pseudokod dan carta alir ialah dua cara menunjukkannya.",
      },
      {
        id: "f3-1.1.1-ii-q13",
        kind: "order",
        skill: "apply",
        prompt: "Susun pseudokod bagi mengira luas sebuah segi tiga (luas = 0.5 × tapak × tinggi).",
        steps: [
          { id: "s1", text: "Mula" },
          { id: "s2", text: "Masukkan tapak, tinggi" },
          { id: "s3", text: "Kira luas = 0.5 × tapak × tinggi" },
          { id: "s4", text: "Papar luas" },
          { id: "s5", text: "Tamat" },
        ],
        explanation: "Pseudokod bermula dengan Mula, menerima input, membuat pengiraan, memaparkan hasil dan berakhir dengan Tamat.",
      },
      {
        id: "f3-1.1.1-ii-q14",
        kind: "order",
        skill: "apply",
        prompt: "Susun simbol carta alir dari atas ke bawah bagi algoritma mengira purata dua nombor.",
        steps: [
          { id: "s1", text: "Bentuk kapsul: Mula" },
          { id: "s2", text: "Segi empat selari: Masukkan nombor1, nombor2" },
          { id: "s3", text: "Segi empat tepat: Kira jumlah = nombor1 + nombor2" },
          { id: "s4", text: "Segi empat tepat: Kira purata = jumlah ÷ 2" },
          { id: "s5", text: "Segi empat selari: Papar purata" },
          { id: "s6", text: "Bentuk kapsul: Tamat" },
        ],
        explanation: "Jumlah mesti dikira dahulu kerana purata menggunakan nilai jumlah. Input dan output memakai segi empat selari, manakala pengiraan memakai segi empat tepat.",
      },
      {
        id: "f3-1.1.1-ii-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam carta alir, langkah `Kira luas = panjang × lebar` perlu dilukis di dalam simbol yang manakah?",
        options: [
          { id: "a", text: "Segi empat selari" },
          { id: "b", text: "Segi empat tepat" },
          { id: "c", text: "Bentuk kapsul" },
          { id: "d", text: "Bentuk berlian" },
        ],
        answer: "b",
        explanation: "Segi empat tepat digunakan untuk proses seperti pengiraan. Segi empat selari untuk input dan output, dan bentuk kapsul untuk Mula dan Tamat.",
      },
      {
        id: "f3-1.1.1-ii-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Farah mereka bentuk atur cara yang mengira kos mengecat sebuah dinding segi empat tepat. Maklumat manakah patut **ditinggalkan** melalui teknik peniskalaan?",
        options: [
          { id: "a", text: "Panjang dinding itu" },
          { id: "b", text: "Tinggi dinding itu" },
          { id: "c", text: "Harga cat semeter persegi" },
          { id: "d", text: "Umur bangunan itu" },
        ],
        answer: "d",
        explanation: "Peniskalaan meninggalkan aspek yang kurang penting. Kos hanya bergantung pada panjang, tinggi dan harga cat, jadi umur bangunan tidak diperlukan.",
      },
      {
        id: "f3-1.1.1-ii-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Masalah kecil pertama: luas lantai = panjang × lebar. Masalah kecil kedua: isi padu bilik = panjang × lebar × tinggi. Apakah corak yang sama pada kedua-duanya?",
        options: [
          { id: "a", text: "Memerlukan panjang dan lebar" },
          { id: "b", text: "Memerlukan ukuran tinggi" },
          { id: "c", text: "Menggunakan operasi tambah" },
          { id: "d", text: "Menghasilkan jawapan yang sama nilainya" },
        ],
        answer: "a",
        explanation: "Pengecaman corak mencari persamaan antara masalah kecil. Panjang dan lebar digunakan dalam kedua-dua formula, manakala tinggi hanya digunakan untuk isi padu.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.1(iii) — Fasa Pengekodan
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.1-iii",
    code: "1.1.1(iii)",
    title: "Fasa Pengekodan",
    titleMs: "Fasa Pengekodan",
    game: "code-complete",
    objective:
      "Menggunakan leraian, pengecaman corak dan peniskalaan semasa fasa pengekodan untuk menterjemah pseudokod kepada kod arahan Python.",
    draw: 9,
    items: [
      {
        id: "f3-1.1.1-iii-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Rajah 1.8 buku teks, lengkapkan fungsi jenis data supaya ukuran panjang padang bola berperpuluhan dapat diterima daripada pengguna:\n\n`panjang = ____(input(\"Masukkan panjang: \"))`",
        accept: ["float"],
        placeholder: "Taip fungsi jenis data...",
        traps: [
          { answer: "str", misconception: "mc-f3-11-ralat-python" },
          { answer: "double", misconception: "mc-f3-11-ralat-python" },
          { answer: "print", misconception: "mc-f3-11-ralat-python" },
        ],
        explanation:
          "Semua pemboleh ubah ukuran padang bola diisytiharkan menggunakan jenis data `float` supaya boleh menerima nilai perpuluhan.",
      },
      {
        id: "f3-1.1.1-iii-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan operator pendaraban dalam kod proses Python berikut:\n\n`luas = panjang ____ lebar`",
        accept: ["*"],
        placeholder: "Taip simbol operator...",
        traps: [
          { answer: "x", misconception: "mc-f3-11-ralat-python" },
          { answer: "×", misconception: "mc-f3-11-ralat-python" },
          { answer: "+", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "Dalam bahasa pengaturcaraan Python, pendaraban menggunakan simbol asterisk (`*`).",
      },
      {
        id: "f3-1.1.1-iii-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Jika pengguna memasukkan `panjang = 2` dan `lebar = 3` pada kod Rajah 1.8:\n\n```python\npanjang = float(input())\nlebar = float(input())\nperimeter = (panjang + lebar) * 2\nprint(perimeter)\n```\nApakah nilai `perimeter` yang terpapar (termasuk titik perpuluhan)?",
        accept: ["10.0"],
        placeholder: "Taip nilai yang terpapar...",
        traps: [
          { answer: "8.0", misconception: "mc-f3-11-ipo-formula" },
          { answer: "8", misconception: "mc-f3-11-ipo-formula" },
          { answer: "6.0", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "Oleh sebab `panjang` dan `lebar` berjenis `float` (`2.0` dan `3.0`), `(2.0 + 3.0) * 2` menghasilkan `10.0`.",
      },
      {
        id: "f3-1.1.1-iii-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan simbol pemisah antara teks rentetan dan pemboleh ubah `luas` berjenis `float` dalam fungsi `print()` supaya tiada `TypeError`:\n\n`print(\"Luas padang bola ialah\"____ luas)`",
        accept: [","],
        placeholder: "Taip satu simbol...",
        traps: [
          { answer: "+", misconception: "mc-f3-11-ralat-python" },
          { answer: ";", misconception: "mc-f3-11-ralat-python" },
        ],
        explanation:
          "Merujuk Jadual 1.4 buku teks, simbol koma (`,`) memisahkan teks berjenis `string` dengan pemboleh ubah berjenis `float` dalam `print()`.",
      },
      {
        id: "f3-1.1.1-iii-q05",
        kind: "input",
        skill: "recall",
        prompt:
          "Dalam Fasa Pengekodan, selain perisian IDLE Python, buku teks halaman 6 menamakan satu lagi perisian pengaturcaraan bagi Python iaitu `____`.",
        accept: ["Pyscripter", "PyScripter"],
        placeholder: "Taip nama perisian...",
        traps: [
          { answer: "Microsoft Access", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Buku teks halaman 6 menyatakan contoh perisian pengaturcaraan Python seperti Pyscripter dan IDLE.",
      },
      {
        id: "f3-1.1.1-iii-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Siapakah tokoh pertama yang memperkenalkan konsep **pemikiran komputasional** untuk pembelajaran mengikut fakta halaman 6 buku teks?",
        accept: ["Seymour Papert", "Papert"],
        placeholder: "Taip nama tokoh...",
        traps: [
          { answer: "Guido van Rossum", misconception: "mc-f3-11-tokoh" },
        ],
        explanation:
          "Seymour Papert merupakan individu pertama yang memperkenalkan istilah dan konsep pemikiran komputasional untuk pembelajaran.",
      },
      {
        id: "f3-1.1.1-iii-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk Rajah 1.7 buku teks, apabila **teknik leraian** digunakan semasa Fasa Pengekodan, penulisan kod arahan dipecahkan kepada empat bahagian kecil iaitu:",
        options: [
          { id: "a", text: "Pengisytiharan pemboleh ubah, input, proses dan output" },
          { id: "b", text: "Temu bual, soal selidik, pemerhatian, dan pembentangan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Ralat sintaks, ralat masa larian, ralat logik, dan senarai semak", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Dokumen pustaka, panduan pengguna, jadual, dan borang", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Rajah 1.7 memecahkan penulisan kod arahan kepada empat bahagian kecil: pengisytiharan pemboleh ubah/pemalar, kod input, kod proses dan kod output.",
      },
      {
        id: "f3-1.1.1-iii-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah tugasan utama pengatur cara dalam **Fasa Pengekodan**?",
        options: [
          { id: "a", text: "Mengekod atur cara berdasarkan pseudokod dan carta alir" },
          { id: "b", text: "Menentukan sasaran pengguna melalui pemerhatian lapangan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Melukis carta alir sebelum memahami pernyataan masalah", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Menyediakan manual pemasangan untuk pengguna akhir sahaja", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Pada fasa pengekodan, pengatur cara memilih bahasa/perisian pengaturcaraan (seperti Python IDLE) dan menterjemah pseudokod serta carta alir kepada kod arahan.",
      },
      {
        id: "f3-1.1.1-iii-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk laporan Fasa Pengekodan (halaman 20 buku teks), apakah corak persamaan yang dikenal pasti pada semua pemboleh ubah (`panjang`, `lebar`, `luas`, `perimeter`)?",
        options: [
          { id: "a", text: "Kesemua pemboleh ubah menggunakan jenis data `float`" },
          { id: "b", text: "Kesemua pemboleh ubah merupakan jenis data `boolean`", misconception: "mc-f3-11-ralat-python" },
          { id: "c", text: "Kesemua pemboleh ubah menyimpan teks aksara sahaja", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Kesemua pemboleh ubah adalah pemalar yang tidak berubah", misconception: "mc-f3-11-ralat-python" },
        ],
        answer: "a",
        explanation:
          "Corak yang dicamkan pada fasa pengekodan ialah penggunaan jenis data `float` (nilai numerik berperpuluhan) merentasi pemboleh ubah ukuran dan hasil kiraan.",
      },
      {
        id: "f3-1.1.1-iii-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Python bagi mengira luas dan perimeter padang bola mengikut tertib Input → Proses → Output (Rajah 1.8).",
        steps: [
          { id: "s1", text: 'panjang = float(input("Masukkan panjang: "))' },
          { id: "s2", text: 'lebar = float(input("Masukkan lebar: "))' },
          { id: "s3", text: "luas = panjang * lebar" },
          { id: "s4", text: "perimeter = (panjang + lebar) * 2" },
          { id: "s5", text: 'print("Luas:", luas, "Perimeter:", perimeter)' },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5"], ["s1", "s2", "s4", "s3", "s5"], ["s2", "s1", "s4", "s3", "s5"]],
        misconception: "mc-f3-11-ipo-formula",
        explanation:
          "Kod arahan terbahagi kepada bahagian input (`panjang`, `lebar`), bahagian proses (`luas`, `perimeter`) dan bahagian output (`print`). Dalam bahagian input dan bahagian proses, dua baris itu boleh ditukar tempat.",
      },
      {
        id: "f3-1.1.1-iii-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Python untuk mengira jumlah luas permukaan silinder tertutup (L = 2πj² + 2πjt) mengikut fasa pengekodan.",
        steps: [
          { id: "s1", text: "pi = 3.142" },
          { id: "s2", text: 'j = float(input("Masukkan jejari: "))' },
          { id: "s3", text: 't = float(input("Masukkan tinggi: "))' },
          { id: "s4", text: "luas_permukaan = (2 * pi * j * j) + (2 * pi * j * t)" },
          { id: "s5", text: 'print("Jumlah luas permukaan ialah", round(luas_permukaan, 2))' },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"], ["s2", "s1", "s3", "s4", "s5"], ["s2", "s3", "s1", "s4", "s5"], ["s3", "s1", "s2", "s4", "s5"], ["s3", "s2", "s1", "s4", "s5"]],
        misconception: "mc-f3-11-ipo-formula",
        explanation:
          "Pemalar `pi` serta input `j` dan `t` mesti tersedia (dalam mana-mana urutan, walaupun lazimnya pemalar diisytiharkan dahulu) sebelum formula luas permukaan dikira, dan cetakan output dilakukan paling akhir.",
      },
      {
        id: "f3-1.1.1-iii-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam kod luas padang bola, pemboleh ubah `panjang` dan `lebar` ialah corak yang sama. Mengapakah **nilai** pemboleh ubah itu pula dianggap corak yang berbeza?",
        options: [
          { id: "a", text: "Setiap nilai mesti memakai jenis data yang berlainan" },
          { id: "b", text: "Pengguna boleh memasukkan sebarang nilai" },
          { id: "c", text: "Nilai itu dipilih sendiri oleh penterjemah Python" },
          { id: "d", text: "Nilai itu ditulis dalam bahasa yang berlainan" },
        ],
        answer: "b",
        explanation: "Pemboleh ubah yang sama digunakan setiap kali, tetapi nilainya bergantung pada apa yang dimasukkan oleh pengguna.",
      },
      {
        id: "f3-1.1.1-iii-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Teknik peniskalaan digunakan semasa menulis kod arahan. Set manakah menyenaraikan aspek penting yang perlu diambil kira?",
        options: [
          { id: "a", text: "Temu bual, soal selidik, pemerhatian dan sasaran pengguna" },
          { id: "b", text: "Panduan pengguna, dokumen pustaka, tarikh dan nama pengatur cara" },
          { id: "c", text: "Pemboleh ubah, kod input, formula dan kod output" },
          { id: "d", text: "Warna editor, saiz huruf, nama folder dan jenama komputer" },
        ],
        answer: "c",
        explanation: "Semasa pengekodan, peniskalaan menekankan pemboleh ubah yang betul, kod arahan input, formula dan kod arahan output.",
      },
      {
        id: "f3-1.1.1-iii-q14",
        kind: "input",
        skill: "trace",
        prompt: "Pengguna memasukkan `6` untuk panjang dan `2.5` untuk lebar. Apakah nilai yang dipaparkan oleh kod ini (termasuk titik perpuluhan)?",
        code: "panjang = float(input(\"Panjang: \"))\nlebar = float(input(\"Lebar: \"))\nluas = panjang * lebar\nprint(luas)",
        accept: ["15.0"],
        placeholder: "Taip nilai yang terpapar...",
        explanation: "Kedua-dua input ditukar kepada `float`, jadi `6.0 * 2.5` menghasilkan `15.0`.",
      },
      {
        id: "f3-1.1.1-iii-q15",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan fungsi Python yang memaparkan mesej dorongan dan menerima nilai daripada pengguna:\n\n`tinggi = float(____(\"Masukkan tinggi: \"))`",
        accept: ["input"],
        placeholder: "Taip nama fungsi...",
        explanation: "Fungsi `input()` memaparkan mesej dorongan dan menunggu pengguna menaip nilai. `float()` kemudian menukar nilai itu kepada nombor perpuluhan.",
      },
      {
        id: "f3-1.1.1-iii-q16",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan fungsi Python pada bahagian output supaya jumlah bayaran dipaparkan pada skrin:\n\n`____(\"Jumlah bayaran ialah RM\", jumlah)`",
        accept: ["print"],
        placeholder: "Taip nama fungsi...",
        explanation: "Fungsi `print()` memaparkan teks dan nilai pemboleh ubah pada bahagian output.",
      },
      {
        id: "f3-1.1.1-iii-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun kod Python yang mengira bayaran tiket selepas potongan RM5 mengikut tertib input, proses dan output.",
        steps: [
          { id: "s1", text: "harga = float(input(\"Harga seunit: \"))" },
          { id: "s2", text: "bilangan = float(input(\"Bilangan tiket: \"))" },
          { id: "s3", text: "jumlah = harga * bilangan" },
          { id: "s4", text: "bayaran = jumlah - 5" },
          { id: "s5", text: "print(\"Bayaran:\", bayaran)" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4", "s5"],
        ],
        misconception: "mc-f3-11-ipo-formula",
        explanation: "Input diterima dahulu. `jumlah` dikira sebelum `bayaran` kerana potongan dibuat pada jumlah, dan output dipaparkan akhir sekali. Dua baris input boleh bertukar tempat.",
      },
      {
        id: "f3-1.1.1-iii-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Pernyataan manakah betul tentang Python dan IDLE?",
        options: [
          { id: "a", text: "Python ialah bahasa, IDLE ialah perisian pengaturcaraan" },
          { id: "b", text: "IDLE ialah bahasa, Python ialah perisian pengaturcaraan" },
          { id: "c", text: "Kedua-duanya ialah bahasa pengaturcaraan yang berlainan" },
          { id: "d", text: "Kedua-duanya ialah jenis carta alir dalam fasa reka bentuk" },
        ],
        answer: "a",
        explanation: "Dalam fasa pengekodan, pengatur cara memilih bahasa pengaturcaraan seperti Python dan perisian pengaturcaraan seperti Pyscripter atau IDLE.",
      },
      {
        id: "f3-1.1.1-iii-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Formula perimeter segi empat tepat ialah (panjang + lebar) × 2. Baris Python manakah menulis formula ini dengan betul?",
        options: [
          { id: "a", text: "`perimeter = panjang + lebar * 2`", misconception: "mc-f3-11-ipo-formula" },
          { id: "b", text: "`perimeter = (panjang + lebar) x 2`" },
          { id: "c", text: "`perimeter = (panjang * lebar) * 2`" },
          { id: "d", text: "`perimeter = (panjang + lebar) * 2`" },
        ],
        answer: "d",
        explanation: "Python menggunakan `*` untuk darab. Tanda kurung diperlukan supaya panjang dan lebar ditambah dahulu sebelum didarab dengan 2.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.1(iv) — Fasa Pengujian dan Penyahpepijatan
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.1-iv",
    code: "1.1.1(iv)",
    title: "Fasa Pengujian & Penyahpepijatan",
    titleMs: "Fasa Pengujian & Penyahpepijatan",
    game: "bug-hunt",
    objective:
      "Mengesan, mengelaskan dan membaiki ralat sintaks, ralat masa larian dan ralat logik menggunakan teknik pemikiran komputasional.",
    draw: 9,
    items: [
      {
        id: "f3-1.1.1-iv-q01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Rajah 1.10 buku teks, klik baris kod yang mengandungi **ralat sintaks** kerana kekurangan satu tanda kurung penutup `)`.",
        lines: [
          "# Input ukuran padang bola",
          'panjang = float(input("Masukkan panjang: ")',
          'lebar = float(input("Masukkan lebar: "))',
          "luas = panjang * lebar",
        ],
        answer: 1,
        lineTraps: {
          "0": "mc-f3-11-komen-python",
          "3": "mc-f3-11-ipo-formula",
        },
        explanation:
          "Baris ke-2 membuka dua tanda kurung `float(input(` tetapi hanya mempunyai satu tanda kurung penutup `)` di hujung baris.",
      },
      {
        id: "f3-1.1.1-iv-q02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Rajah 1.11 dan Jadual 1.4 buku teks, klik baris yang mencetuskan **ralat masa larian** `TypeError: must be str, not float`.",
        lines: [
          'panjang = float(input("Masukkan panjang: "))',
          'lebar = float(input("Masukkan lebar: "))',
          "luas = panjang * lebar",
          'print("Luas padang bola ialah" + luas)',
        ],
        answer: 3,
        lineTraps: {
          "2": "mc-f3-11-ipo-formula",
        },
        explanation:
          "Operator `+` tidak boleh mencantumkan `string` dengan `float` (`luas`). Simbol `+` perlu digantikan dengan koma `,`.",
      },
      {
        id: "f3-1.1.1-iv-q03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Rajah 1.12 dan Jadual 1.5 buku teks (apabila `panjang = 2` dan `lebar = 3`, perimeter terpapar `8.0` bukannya `10.0`), klik baris yang mengandungi **ralat logik**.",
        lines: [
          "panjang = 2.0",
          "lebar = 3.0",
          "luas = panjang * lebar",
          "perimeter = panjang + lebar * 2",
          'print("Perimeter ialah", perimeter)',
        ],
        answer: 3,
        lineTraps: {
          "2": "mc-f3-11-ipo-formula",
        },
        explanation:
          "Tanpa tanda kurung `(panjang + lebar) * 2`, Python mendarab `lebar * 2` dahulu mengikut tertib BODMAS/PEMDAS (`2 + 6 = 8`).",
      },
      {
        id: "f3-1.1.1-iv-q04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Jadual 1.3 buku teks, klik baris komen yang mencetuskan **ralat sintaks** kerana tiada simbol hash (`#`).",
        lines: [
          "Atur cara mengira luas dan perimeter padang bola",
          'panjang = float(input("Masukkan panjang: "))',
          'lebar = float(input("Masukkan lebar: "))',
          "print(panjang * lebar)",
        ],
        answer: 0,
        lineTraps: {
          "1": "mc-f3-11-ralat-python",
        },
        explanation:
          "Baris pertama ditulis sebagai ayat biasa tanpa tanda `#` di hadapannya, menyebabkan penterjemah Python memaparkan `SyntaxError: invalid syntax`.",
      },
      {
        id: "f3-1.1.1-iv-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Merujuk Jadual 1.3 buku teks, klik baris yang mencetuskan **ralat masa larian** (`NameError`) kerana menggunakan pemboleh ubah yang tidak wujud.",
        lines: [
          'panjang = float(input("Masukkan panjang: "))',
          'lebar = float(input("Masukkan lebar: "))',
          "luas = panjang * tinggi",
          'print("Luas ialah", luas)',
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f3-11-ralat-python",
        },
        explanation:
          "Pemboleh ubah yang diisytiharkan pada input ialah `lebar`, bukannya `tinggi`. Merujuk `tinggi` yang belum wujud menyebabkan ralat masa larian.",
      },
      {
        id: "f3-1.1.1-iv-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mengandungi **ralat sintaks** kerana tertinggal tanda petik penutup (`\"`) sebelum tanda kurung.",
        lines: [
          "# Input ukuran",
          'panjang = float(input("Masukkan panjang: ))',
          'lebar = float(input("Masukkan lebar: "))',
          "print(panjang + lebar)",
        ],
        answer: 1,
        lineTraps: {
          "2": "mc-f3-11-ralat-python",
        },
        explanation:
          "Baris ke-2 tidak menutup rentetan gesaan dengan tanda petik berganda `\"` sebelum kurungan penutup (Jadual 1.3 buku teks).",
      },
      {
        id: "f3-1.1.1-iv-q07",
        kind: "bug",
        skill: "debug",
        prompt:
          "Klik baris yang mengandungi **ralat logik** kerana menggunakan operator darab `*` di dalam kurungan pengiraan perimeter.",
        lines: [
          "panjang = 5.0",
          "lebar = 4.0",
          "luas = panjang * lebar",
          "perimeter = (panjang * lebar) * 2",
          'print("Perimeter:", perimeter)',
        ],
        answer: 3,
        lineTraps: {
          "2": "mc-f3-11-ipo-formula",
        },
        explanation:
          "Merujuk Jadual 1.3 buku teks, `perimeter = (panjang * lebar) * 2` tersalah guna operator `*` sedangkan formula perimeter ialah `(panjang + lebar) * 2`.",
      },
      {
        id: "f3-1.1.1-iv-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Merujuk Jadual 1.2 buku teks, bagaimanakah **teknik pengecaman corak** membantu pengatur cara membezakan jenis ralat semasa pengujian?",
        options: [
          { id: "a", text: "Setiap jenis ralat mempunyai corak mesej atau output yang berbeza" },
          { id: "b", text: "Ketiga-tiga ralat memaparkan mesej `SyntaxError` yang serupa", misconception: "mc-f3-11-ralat-python" },
          { id: "c", text: "Ralat logik sentiasa menghentikan komputer pada baris pertama", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Ralat masa larian tidak pernah memaparkan sebarang mesej `Traceback`", misconception: "mc-f3-11-ralat-python" },
        ],
        answer: "a",
        explanation:
          "Jadual 1.2 menghuraikan corak unik setiap ralat: `invalid syntax` bagi ralat sintaks, rujukan baris `Traceback ... line X` bagi ralat masa larian, dan output salah tanpa mesej ralat bagi ralat logik.",
      },
      {
        id: "f3-1.1.1-iv-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Fasa Pengujian dan Penyahpepijatan (halaman 12 buku teks), penghasilan **senarai semak** pengujian manual dan semasa pelaksanaan adalah hasil daripada teknik:",
        options: [
          { id: "a", text: "Teknik pengitlakan" },
          { id: "b", text: "Teknik leraian", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik penyulitan", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik transposisi", misconception: "mc-f3-11-teknik-pk" },
        ],
        answer: "a",
        explanation:
          "Membina model senarai semak langkah demi langkah yang boleh diguna semula untuk menguji atur cara lain merupakan aplikasi teknik pengitlakan.",
      },
      {
        id: "f3-1.1.1-iv-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Selain empat teknik pemikiran komputasional yang dipelajari semasa Tingkatan 1, apakah **dua lagi teknik** yang dinyatakan pada halaman 7 buku teks?",
        options: [
          { id: "a", text: "Penaakulan logik (logical reasoning) dan penilaian" },
          { id: "b", text: "Penyulitan (encryption) dan nyahsulit (decryption)", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Isihan buih (bubble sort) dan isihan baldi (bucket sort)", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Pangkalan data dan pertanyaan SQL", misconception: "mc-f3-11-teknik-pk" },
        ],
        answer: "a",
        explanation:
          "Fakta halaman 7 menyatakan dua teknik tambahan pemikiran komputasional iaitu penaakulan logik (logical reasoning) dan penilaian (evaluation).",
      },
      {
        id: "f3-1.1.1-iv-q11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Siapakah pencipta bahasa pengaturcaraan Python seperti yang dinyatakan pada halaman 8 buku teks?",
        options: [
          { id: "a", text: "Guido van Rossum" },
          { id: "b", text: "Augusta Ada Lovelace", misconception: "mc-f3-11-tokoh" },
          { id: "c", text: "Seymour Papert", misconception: "mc-f3-11-tokoh" },
          { id: "d", text: "George Boole", misconception: "mc-f3-11-tokoh" },
        ],
        answer: "a",
        explanation:
          "Guido van Rossum ialah pencipta bahasa pengaturcaraan Python.",
      },
      {
        id: "f3-1.1.1-iv-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **penyahpepijatan**?",
        options: [
          { id: "a", text: "Proses menulis komen pada kod arahan" },
          { id: "b", text: "Proses menukar pseudokod kepada kod" },
          { id: "c", text: "Proses mencari dan membaiki ralat" },
          { id: "d", text: "Proses mengenal pasti keperluan pelanggan" },
        ],
        answer: "c",
        explanation: "Penyahpepijatan ialah proses mencari ralat dalam atur cara dan membaikinya.",
      },
      {
        id: "f3-1.1.1-iv-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah tujuan utama kod arahan diuji?",
        options: [
          { id: "a", text: "Mengetahui keperluan pelanggan sebelum atur cara direka bentuk", misconception: "mc-f3-11-tertib-fasa" },
          { id: "b", text: "Memastikan atur cara berfungsi baik dan outputnya betul" },
          { id: "c", text: "Menyediakan panduan pemasangan untuk kegunaan pengguna akhir", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Memendekkan kod supaya saiz fail menjadi kecil" },
        ],
        answer: "b",
        explanation: "Pengujian memastikan atur cara berfungsi dengan baik dan memaparkan output yang betul. Kerja lain itu dilakukan dalam fasa yang berlainan.",
      },
      {
        id: "f3-1.1.1-iv-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Kod di bawah tiada kesalahan ejaan atau tanda. Semasa atur cara berjalan, pengguna menaip perkataan `lima`, bukan nombor. Apakah yang berlaku?",
        code: "bilangan = float(input(\"Bilangan buku: \"))\njumlah = bilangan * 3\nprint(\"Jumlah:\", jumlah)",
        options: [
          { id: "a", text: "Ralat sintaks, kerana perkataan itu ditaip oleh pengguna", misconception: "mc-f3-11-ralat-python" },
          { id: "b", text: "Ralat logik, kerana atur cara memaparkan jawapan yang salah", misconception: "mc-f3-11-ralat-python" },
          { id: "c", text: "Tiada ralat, kerana perkataan itu bertukar menjadi 5" },
          { id: "d", text: "Ralat masa larian, kerana data tidak menepati arahan" },
        ],
        answer: "d",
        explanation: "`float()` memerlukan nombor. Data `lima` tidak menepati kehendak arahan, jadi ralat masa larian berlaku semasa atur cara dilaksanakan.",
      },
      {
        id: "f3-1.1.1-iv-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah tanda bahawa **ralat masa larian** telah berlaku?",
        options: [
          { id: "a", text: "Atur cara terhenti tiba-tiba dan mesej ralat muncul" },
          { id: "b", text: "Atur cara terus berjalan tetapi output yang dipaparkan salah", misconception: "mc-f3-11-ralat-python" },
          { id: "c", text: "Atur cara tidak dapat bermula kerana sintaks kodnya tidak betul", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Atur cara membaiki kod yang salah dan terus berjalan" },
        ],
        answer: "a",
        explanation: "Ralat masa larian menyebabkan pelaksanaan terhenti secara tiba-tiba dengan paparan mesej ralat. Output yang salah tanpa henti pula ialah ralat logik.",
      },
      {
        id: "f3-1.1.1-iv-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara terhenti dan memaparkan mesej di bawah. Di manakah pengatur cara patut menyemak kod dahulu?",
        code: "File \"Padang Bola.py\", line 13, in <module>\nTypeError: must be str, not float",
        options: [
          { id: "a", text: "Baris pertama, kerana kod dibaca dari atas" },
          { id: "b", text: "Baris 13, seperti yang dinyatakan dalam mesej" },
          { id: "c", text: "Semua baris komen, kerana mesej itu ialah komen" },
          { id: "d", text: "Baris terakhir, kerana output sentiasa dicetak di situ" },
        ],
        answer: "b",
        explanation: "Mesej ralat masa larian menyatakan baris kod yang salah, iaitu `line 13`. Pengatur cara boleh terus menyemak baris itu.",
      },
      {
        id: "f3-1.1.1-iv-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam penyahpepijatan, teknik peniskalaan memberikan penekanan kepada aspek yang manakah?",
        options: [
          { id: "a", text: "Temu bual, soal selidik dan pemerhatian terhadap pelanggan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "b", text: "Pseudokod, carta alir dan antara muka pengguna atur cara", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Sintaks bahasa, cara mengesan ralat dan logik atur cara" },
          { id: "d", text: "Tarikh, nama pengatur cara dan harga perisian" },
        ],
        answer: "c",
        explanation: "Untuk menyahpepijat, pengatur cara perlu mengetahui sintaks bahasa pengaturcaraan, cara mengesan ralat atau kedudukannya, dan logik atur cara.",
      },
      {
        id: "f3-1.1.1-iv-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Penterjemah Python melaksanakan kod sebaris demi sebaris. Apakah yang berlaku selepas pengguna memasukkan `5`?",
        code: "a = float(input(\"Nombor: \"))\nprint(\"Mula\")\nprint(\"Hasil ialah \" + a)\nprint(\"Tamat\")",
        options: [
          { id: "a", text: "`Mula` dipaparkan, kemudian mesej ralat muncul" },
          { id: "b", text: "Mesej ralat muncul sebelum `Mula` dipaparkan" },
          { id: "c", text: "`Mula` dan `Tamat` dipaparkan, kemudian mesej ralat muncul" },
          { id: "d", text: "`Mula`, hasil dan `Tamat` dipaparkan tanpa ralat" },
        ],
        answer: "a",
        explanation: "Baris kedua dilaksanakan dahulu, jadi `Mula` dipaparkan. Baris ketiga mencantumkan string dengan `float`, lalu atur cara terhenti sebelum sampai ke `Tamat`.",
      },
      {
        id: "f3-1.1.1-iv-q19",
        kind: "mcq",
        skill: "debug",
        prompt: "Penterjemah Python versi 3.6 berhenti dan menandakan baris ketiga (`lebar`) dengan warna merah. Di manakah ralat sintaks itu sebenarnya?",
        code: "# Input\npanjang = float(input(\"Panjang: \")\nlebar = float(input(\"Lebar: \"))\nluas = panjang * lebar",
        options: [
          { id: "a", text: "Pada baris `lebar`, kerana baris itu merah" },
          { id: "b", text: "Pada baris `luas`, di bawah baris merah" },
          { id: "c", text: "Pada baris komen, kerana `#` tidak dibenarkan" },
          { id: "d", text: "Pada baris `panjang`, di atas baris merah" },
        ],
        answer: "d",
        explanation: "Baris `panjang` tertinggal satu tanda kurung `)`. Penterjemah hanya menyedarinya di baris berikut, jadi ralat sintaks berada di atas baris yang ditandakan merah.",
      },
      {
        id: "f3-1.1.1-iv-q20",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mencetuskan **ralat masa larian** semasa atur cara mengira purata markah ini dilaksanakan.",
        lines: [
          "jumlah = 45.0",
          "bilangan = 0",
          "purata = jumlah / bilangan",
          "print(\"Purata:\", purata)",
        ],
        answer: 2,
        explanation: "`bilangan` bernilai 0, jadi baris ketiga melakukan pembahagian dengan sifar. Pembahagian sifar ialah punca ralat masa larian.",
      },
      {
        id: "f3-1.1.1-iv-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara ini sepatutnya **menolak** diskaun RM10 daripada harga RM50, tetapi `60.0` dipaparkan. Klik baris yang mengandungi **ralat logik**.",
        lines: [
          "harga = 50.0",
          "diskaun = 10.0",
          "bayaran = harga + diskaun",
          "print(\"Bayaran: RM\", bayaran)",
        ],
        answer: 2,
        explanation: "Diskaun perlu ditolak, iaitu `harga - diskaun`. Operator `+` yang salah menghasilkan output yang salah tanpa sebarang mesej ralat.",
      },
      {
        id: "f3-1.1.1-iv-q22",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mengandungi **ralat sintaks** kerana satu tanda petik tertinggal.",
        lines: [
          "# Kira jumlah harga pensel",
          "harga = 1.5",
          "kuantiti = 4",
          "jumlah = harga * kuantiti",
          "print(Jumlah:\", jumlah)",
        ],
        answer: 4,
        lineTraps: { "0": "mc-f3-11-komen-python" },
        explanation: "Teks dalam `print()` mesti dibuka dan ditutup dengan tanda petik: `print(\"Jumlah:\", jumlah)`. Tanda petik pembuka telah tertinggal.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.1(v) — Fasa Dokumentasi
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.1-v",
    code: "1.1.1(v)",
    title: "Fasa Dokumentasi",
    titleMs: "Fasa Dokumentasi",
    game: "match-up",
    objective:
      "Membezakan dokumentasi dalaman dan dokumentasi luaran (dokumen pustaka dan panduan pengguna) serta penulisan komen dalam Python.",
    draw: 8,
    items: [
      {
        id: "f3-1.1.1-v-q01",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap jenis dokumentasi dalam Fasa Dokumentasi (Jadual 1.6 buku teks) dengan tujuan, sasaran atau penerangannya.",
        pairs: [
          {
            id: "p1",
            left: "Dokumentasi Dalaman",
            right: "Rujukan pengatur cara baharu dalam organisasi untuk memahami kod dan memudahkan penyenggaraan",
          },
          {
            id: "p2",
            left: "Dokumen Pustaka (Library Documentation)",
            right: "Memberikan maklumat perisian, perkakasan, algoritma dan kod arahan atur cara",
          },
          {
            id: "p3",
            left: "Panduan Pengguna (User Guide)",
            right: "Memberikan langkah memuat turun, memasang dan melaksanakan atur cara kepada pengguna akhir",
          },
          {
            id: "p4",
            left: "Dokumentasi Luaran",
            right: "Dokumentasi di luar kod sumber yang terbahagi kepada dokumen pustaka dan panduan pengguna",
          },
        ],
        explanation:
          "Dokumentasi dalaman (komen dalam kod) menjadi rujukan pengatur cara baharu dan memudahkan penyenggaraan. Dokumentasi luaran terbahagi kepada Dokumen Pustaka, yang memberikan maklumat perisian, perkakasan, algoritma dan kod arahan, serta Panduan Pengguna, yang memberikan langkah memuat turun, memasang dan melaksanakan atur cara kepada pengguna akhir.",
      },
      {
        id: "f3-1.1.1-v-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap butiran maklumat berikut dengan dokumen yang paling tepat mengikut Rajah 1.18 dan Rajah 1.19 buku teks.",
        pairs: [
          {
            id: "p1",
            left: "Keperluan sistem, pseudokod, carta alir dan kod sumber atur cara",
            right: "Dokumen Pustaka",
          },
          {
            id: "p2",
            left: "Langkah muat turun dan klik Install Now pada python-3.6.5.exe",
            right: "Panduan Pengguna",
          },
          {
            id: "p3",
            left: "Baris `# Proses mengira luas` di dalam fail `.py`",
            right: "Dokumentasi Dalaman",
          },
        ],
        explanation:
          "Rajah 1.18 menunjukkan Dokumen Pustaka mengandungi keperluan sistem, pseudokod, carta alir dan kod arahan. Rajah 1.19 menunjukkan langkah memuat turun dan memasang dalam Panduan Pengguna. Baris komen `#` di dalam fail `.py` ialah dokumentasi dalaman.",
      },
      {
        id: "f3-1.1.1-v-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap teknik pemikiran komputasional dengan penggunaannya semasa Fasa Dokumentasi (halaman 13–14 & 22 buku teks).",
        pairs: [
          {
            id: "p1",
            left: "Teknik Leraian",
            right: "Memecahkan penyediaan dokumentasi kepada dokumentasi dalaman dan dokumentasi luaran",
          },
          {
            id: "p2",
            left: "Teknik Pengecaman Corak",
            right: "Mengenal pasti keperluan maklumat berbeza mengikut sasaran pengatur cara lwn pengguna akhir",
          },
          {
            id: "p3",
            left: "Teknik Peniskalaan",
            right: "Menentukan butiran penting seperti komen kod, tarikh, keperluan perisian dan cara penggunaan",
          },
          {
            id: "p4",
            left: "Teknik Pengitlakan",
            right: "Menghasilkan dokumen pustaka dan panduan pengguna sebenar sebagai templat rujukan masa depan",
          },
        ],
        explanation:
          "Keempat-empat teknik pemikiran komputasional diterapkan secara sistematik untuk menghasilkan dokumentasi dalaman dan luaran yang lengkap.",
      },
      {
        id: "f3-1.1.1-v-q04",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan sintaks dan kekunci pintasan IDLE Python berikut dengan fungsinya (halaman 14 & 17 buku teks).",
        pairs: [
          {
            id: "p1",
            left: "# Komen sebaris",
            right: "Penulisan komen tunggal satu baris dalam Python",
          },
          {
            id: "p2",
            left: '"""Komen beberapa baris"""',
            right: "Penulisan komen berbilang baris dalam Python",
          },
          {
            id: "p3",
            left: "Ctrl + N dalam IDLE Shell",
            right: "Membuka tetingkap fail atur cara baharu (New File)",
          },
          {
            id: "p4",
            left: "Ctrl + S dalam IDLE",
            right: "Menyimpan fail kod arahan (Save)",
          },
        ],
        explanation:
          "Simbol `#` digunakan untuk komen sebaris manakala tiga tanda petik `\"\"\"...\"\"\"` digunakan untuk komen berbilang baris.",
      },
      {
        id: "f3-1.1.1-v-q05",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap persoalan pengguna dengan jenis dokumentasi yang menjawabnya.",
        pairs: [
          {
            id: "p1",
            left: '"Bagaimanakah cara saya memasang aplikasi ini pada Windows?"',
            right: "Panduan Pengguna",
          },
          {
            id: "p2",
            left: '"Apakah algoritma carta alir asal bagi modul kiraan ini?"',
            right: "Dokumen Pustaka",
          },
          {
            id: "p3",
            left: '"Apakah tujuan pemboleh ubah pada baris 18 kod sumber ini?"',
            right: "Dokumentasi Dalaman (Komen Kod)",
          },
        ],
        explanation:
          "Pengguna akhir merujuk Panduan Pengguna untuk pemasangan, manakala penyelenggara kod merujuk Dokumen Pustaka dan komen dokumentasi dalaman.",
      },
      {
        id: "f3-1.1.1-v-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dokumentasi luaran terbahagi kepada dua jenis dokumen iaitu:",
        options: [
          { id: "a", text: "Dokumen pustaka dan panduan pengguna" },
          { id: "b", text: "Pseudokod dan carta alir", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Ralat sintaks dan ralat logik", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Borang soal selidik dan transkrip temu bual", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Merujuk Rajah 1.16 buku teks, dokumentasi luaran dipecahkan kepada dokumen pustaka (library documentation) dan panduan pengguna (user guide).",
      },
      {
        id: "f3-1.1.1-v-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kepentingan utama menyediakan **dokumentasi dalaman** (seperti penulisan komen pada kod arahan)?",
        options: [
          { id: "a", text: "Membantu pengatur cara baharu memahami dan menyenggara kod" },
          { id: "b", text: "Mempercepat masa kiraan matematik oleh pemproses komputer", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Menghalang pengguna akhir daripada memasukkan nombor negatif", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Menggantikan keperluan menguji atur cara", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Komen dan dokumentasi dalaman membolehkan pengatur cara asal atau pengatur cara baharu memahami fungsi setiap bahagian kod apabila perubahan perlu dibuat.",
      },
      {
        id: "f3-1.1.1-v-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Bagaimanakah cara menulis komen yang melibatkan **lebih daripada satu baris** dalam bahasa pengaturcaraan Python (halaman 14 buku teks)?",
        options: [
          { id: "a", text: 'Mengapit teks komen dengan `""" ... """`' },
          { id: "b", text: "Mengapit teks komen dengan simbol `<!-- ... -->`", misconception: "mc-f3-11-komen-python" },
          { id: "c", text: "Mengapit teks komen dengan simbol `// ... //`", misconception: "mc-f3-11-komen-python" },
          { id: "d", text: "Meletakkan tanda titik bertindih `:` pada awal baris", misconception: "mc-f3-11-komen-python" },
        ],
        answer: "a",
        explanation:
          'Dalam Python, komen sebaris menggunakan `#`, manakala komen berbilang baris diapit dengan tiga tanda petik berganda `""" ... """`.',
      },
      {
        id: "f3-1.1.1-v-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Siapakah sasaran pembaca utama bagi **Panduan Pengguna**?",
        options: [
          { id: "a", text: "Pengguna akhir atur cara (end user)" },
          { id: "b", text: "Penterjemah bahasa mesin di dalam cip CPU", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Penggodam sistem rangkaian", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Juruaudit perkakasan elektrik sahaja", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Jadual 1.6 menyatakan dokumentasi luaran (khususnya panduan pengguna) disediakan untuk pengguna akhir yang akan memasang dan menggunakan atur cara tersebut.",
      },
      {
        id: "f3-1.1.1-v-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Antara maklumat berikut, yang manakah terkandung di dalam **Dokumen Pustaka** tetapi lazimnya TIDAK diperlukan oleh pengguna biasa di dalam Panduan Pengguna?",
        options: [
          { id: "a", text: "Pseudokod, carta alir dan kod sumber" },
          { id: "b", text: "Nama dan tujuan atur cara yang dibangunkan", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Keperluan sistem pengendalian", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Langkah memasang dan melancarkan perisian", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 22 buku teks, algoritma (pseudokod dan carta alir) serta kod sumber dimuatkan dalam Dokumen Pustaka untuk rujukan teknikal dan penyelenggaraan.",
      },
      {
        id: "f3-1.1.1-v-q11",
        kind: "match",
        skill: "apply",
        prompt: "Atur cara ini mengira isi padu kotak. Padankan setiap baris kod dengan komen yang paling sesuai untuk menerangkannya.",
        pairs: [
          { id: "p1", left: "`isi_padu = 0.0`", right: "`# Beri nilai permulaan`" },
          { id: "p2", left: "`tinggi = float(input(\"Tinggi: \"))`", right: "`# Terima tinggi daripada pengguna`" },
          { id: "p3", left: "`isi_padu = panjang * lebar * tinggi`", right: "`# Kira isi padu kotak`" },
          { id: "p4", left: "`print(\"Isi padu:\", isi_padu)`", right: "`# Papar hasil pada skrin`" },
        ],
        explanation: "Komen yang baik menerangkan maksud segmen kod. Dengan itu, pengatur cara mudah mengingat semula dan menyenggara atur cara.",
      },
      {
        id: "f3-1.1.1-v-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah maklumat penting dalam dokumentasi dalaman berlainan daripada maklumat dalam panduan pengguna?",
        options: [
          { id: "a", text: "Kerana kedua-duanya ditulis dalam bahasa pengaturcaraan yang berlainan" },
          { id: "b", text: "Kerana panduan pengguna mesti ditulis sebelum fasa analisis bermula" },
          { id: "c", text: "Kerana orang yang akan menggunakan kedua-duanya berlainan" },
          { id: "d", text: "Kerana dokumentasi dalaman hanya boleh disimpan dalam bentuk video" },
        ],
        answer: "c",
        explanation: "Maklumat yang perlu ada bergantung kepada penggunanya. Pengatur cara perlu memahami kod, manakala pengguna akhir perlu tahu cara menggunakan atur cara.",
      },
      {
        id: "f3-1.1.1-v-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Enam bulan lalu Devi menulis sebuah atur cara. Kini dia lupa maksud beberapa segmen kodnya dan rakannya juga tidak faham. Apakah yang patut ditulisnya di dalam kod itu?",
        options: [
          { id: "a", text: "Panduan memasang atur cara", misconception: "mc-f3-11-dokumentasi" },
          { id: "b", text: "Komen pada segmen kod" },
          { id: "c", text: "Soal selidik untuk pelanggan" },
          { id: "d", text: "Pemboleh ubah tambahan" },
        ],
        answer: "b",
        explanation: "Komen membantu pengatur cara mengingat semula dan membantu pengatur cara lain memahami segmen kod. Kerja menyenggara atur cara menjadi lebih mudah.",
      },
      {
        id: "f3-1.1.1-v-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Kumpulan Siti sudah menentukan maklumat penting bagi panduan pengguna mereka. Kini mereka menghasilkan panduan yang sebenar. Teknik manakah yang sedang digunakan?",
        options: [
          { id: "a", text: "Teknik leraian", misconception: "mc-f3-11-teknik-pk" },
          { id: "b", text: "Teknik peniskalaan", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik pengecaman corak", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik pengitlakan" },
        ],
        answer: "d",
        explanation: "Menentukan maklumat penting ialah peniskalaan. Selepas itu, dokumentasi yang sebenar dihasilkan melalui teknik pengitlakan.",
      },
      {
        id: "f3-1.1.1-v-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Teknik leraian digunakan pada masalah besar \"Menyediakan dokumentasi\". Pecahan manakah betul?",
        options: [
          { id: "a", text: "Dalaman, dan luaran (dokumen pustaka serta panduan pengguna)" },
          { id: "b", text: "Luaran, dan dalaman (dokumen pustaka serta panduan pengguna)", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Ralat sintaks, dan ralat logik (serta ralat masa larian)", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Pseudokod, dan carta alir (serta antara muka pengguna)", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation: "Dokumentasi dileraikan kepada dokumentasi dalaman dan dokumentasi luaran. Dokumentasi luaran pula terdiri daripada dokumen pustaka dan panduan pengguna.",
      },
      {
        id: "f3-1.1.1-v-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Baris pertama kod ini sepatutnya menjadi komen satu baris. Baris manakah patut menggantikannya?",
        code: "Kira harga selepas diskaun\nharga = 40.0\nbayaran = harga - 5\nprint(\"Bayaran: RM\", bayaran)",
        options: [
          { id: "a", text: "`// Kira harga selepas diskaun`", misconception: "mc-f3-11-komen-python" },
          { id: "b", text: "`# Kira harga selepas diskaun`" },
          { id: "c", text: "`\"\"\" Kira harga selepas diskaun`", misconception: "mc-f3-11-komen-python" },
          { id: "d", text: "`(Kira harga selepas diskaun)`" },
        ],
        answer: "b",
        explanation: "Dalam Python, komen satu baris bermula dengan simbol `#`. Tiga tanda petik `\"\"\"` digunakan pada awal dan akhir komen yang melebihi satu baris.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.2 — Pelaporan Penggunaan Teknik Pemikiran Komputasional
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.2",
    code: "1.1.2",
    title: "Pelaporan Teknik Pemikiran Komputasional",
    titleMs: "Pelaporan Penggunaan Teknik Pemikiran Komputasional",
    game: "group-sort",
    objective:
      "Membuat pelaporan yang terurus dan sistematik tentang penggunaan teknik pemikiran komputasional bagi setiap fasa pembangunan atur cara.",
    draw: 8,
    items: [
      {
        id: "f3-1.1.2-q01",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Merujuk Contoh Pelaporan (halaman 19–22 buku teks), asingkan petikan kandungan laporan berikut mengikut fasa pembangunan atur cara yang betul.",
        buckets: [
          { id: "f1", label: "Fasa 1: Analisis" },
          { id: "f2", label: "Fasa 2: Reka Bentuk" },
          { id: "f3", label: "Fasa 3: Pengekodan" },
          { id: "f4", label: "Fasa 4: Pengujian" },
        ],
        cards: [
          { id: "c1", text: "Leraikan masalah besar kepada kira luas dan kira perimeter", bucket: "f1", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c2", text: "Tulis algoritma penyelesaian dalam bentuk pseudokod", bucket: "f2", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c3", text: "Isytihar semua pemboleh ubah sebagai float dan tulis kod input/proses/output", bucket: "f3", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c4", text: "Bina senarai semak untuk mengesan ralat sintaks, masa larian dan logik", bucket: "f4", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Pelaporan yang baik menyusun penggunaan teknik pemikiran komputasional mengikut tertib Fasa 1 hingga Fasa 5.",
      },
      {
        id: "f3-1.1.2-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan pernyataan pelaporan Fasa 4 (Pengujian dan Penyahpepijatan, halaman 21) mengikut teknik pemikiran komputasional yang digunakan.",
        buckets: [
          { id: "lerai", label: "Leraian" },
          { id: "corak", label: "Pengecaman Corak" },
          { id: "skala", label: "Peniskalaan" },
          { id: "itlak", label: "Pengitlakan" },
        ],
        cards: [
          { id: "c1", text: "Uji secara berasingan: pengisytiharan, kod input, kod proses dan kod output", bucket: "lerai", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Kenal pasti ralat sintaks, masa larian atau logik berdasarkan corak mesej ralat", bucket: "corak", misconception: "mc-f3-11-teknik-pk" },
          { id: "c3", text: "Semak kesesuaian nama pemboleh ubah, ketepatan formula dan format output", bucket: "skala", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Hasilkan satu senarai semak pengujian yang boleh diguna semula", bucket: "itlak", misconception: "mc-f3-11-teknik-pk" },
        ],
        explanation:
          "Pada Fasa 4, leraian memecahkan skop ujian, pengecaman corak meneliti mesej ralat, peniskalaan memfokuskan semakan kritikal, dan pengitlakan menghasilkan senarai semak.",
      },
      {
        id: "f3-1.1.2-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan butiran pelaporan Fasa 5 (Dokumentasi, halaman 22) kepada Dokumen Pustaka atau Panduan Pengguna.",
        buckets: [
          { id: "pustaka", label: "Dokumen Pustaka" },
          { id: "panduan", label: "Panduan Pengguna" },
        ],
        cards: [
          { id: "c1", text: "Tarikh dan nama pengatur cara yang membangunkan kod", bucket: "pustaka", misconception: "mc-f3-11-dokumentasi" },
          { id: "c2", text: "Algoritma lengkap (pseudokod dan carta alir)", bucket: "pustaka", misconception: "mc-f3-11-dokumentasi" },
          { id: "c3", text: "Kod arahan sumber (source code) untuk penyelenggaraan", bucket: "pustaka", misconception: "mc-f3-11-dokumentasi" },
          { id: "c4", text: "Langkah cara penggunaan aplikasi oleh pengguna akhir", bucket: "panduan", misconception: "mc-f3-11-dokumentasi" },
          { id: "c5", text: "Panduan memuat turun dan memasang perisian langkah demi langkah", bucket: "panduan", misconception: "mc-f3-11-dokumentasi" },
        ],
        explanation:
          "Dokumen Pustaka merekodkan maklumat teknikal pengatur cara serta kod sumber, manakala Panduan Pengguna menerangkan pemasangan dan penggunaan kepada pengguna akhir.",
      },
      {
        id: "f3-1.1.2-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Dalam pelaporan Fasa 3 (Pengekodan, halaman 20), asingkan kod arahan berikut kepada bahagian kecil yang betul.",
        buckets: [
          { id: "input", label: "Bahagian Input" },
          { id: "proses", label: "Bahagian Proses" },
          { id: "output", label: "Bahagian Output" },
        ],
        cards: [
          { id: "c1", text: 'panjang = float(input("Masukkan panjang: "))', bucket: "input", misconception: "mc-f3-11-ipo-formula" },
          { id: "c2", text: 'lebar = float(input("Masukkan lebar: "))', bucket: "input", misconception: "mc-f3-11-ipo-formula" },
          { id: "c3", text: "luas = panjang * lebar", bucket: "proses", misconception: "mc-f3-11-ipo-formula" },
          { id: "c4", text: "perimeter = (panjang + lebar) * 2", bucket: "proses", misconception: "mc-f3-11-ipo-formula" },
          { id: "c5", text: 'print("Luas padang bola ialah", luas)', bucket: "output", misconception: "mc-f3-11-ipo-formula" },
          { id: "c6", text: 'print("Perimeter padang bola ialah", perimeter)', bucket: "output", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "Pelaporan Fasa 3 mendokumenkan kod mesej dorongan input, kod pengiraan proses, dan kod cetakan output secara berstruktur.",
      },
      {
        id: "f3-1.1.2-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rumusan Grafik Bab 1 (halaman 26 buku teks), tentukan sama ada teknik berikut dilaporkan dalam Fasa Analisis Masalah atau Fasa Pengekodan.",
        buckets: [
          { id: "analisis", label: "Dilaporkan dalam Fasa Analisis Masalah" },
          { id: "kod", label: "Dilaporkan dalam Fasa Pengekodan sahaja (tiada Pengitlakan)" },
        ],
        cards: [
          { id: "c1", text: "Memecahkan pernyataan masalah pelanggan kepada submasalah (Leraian)", bucket: "analisis", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Mengenal pasti sasaran pengguna dan keperluan sistem", bucket: "analisis", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c3", text: "Mengecam penggunaan jenis data float bagi setiap pemboleh ubah kod", bucket: "kod", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Menulis sintaks mesej dorongan input() dan print() Python", bucket: "kod", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Dalam contoh pelaporan buku teks, Fasa 1 menggunakan teknik leraian pada masalah utama, manakala Fasa 3 menerapkan leraian, pengecaman corak dan peniskalaan semasa menulis kod.",
      },
      {
        id: "f3-1.1.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah maksud dan tujuan utama **pelaporan** dalam pembangunan atur cara mengikut halaman 18 buku teks?",
        options: [
          { id: "a", text: "Melaporkan penggunaan teknik pemikiran komputasional secara sistematik" },
          { id: "b", text: "Menyembunyikan algoritma supaya tiada ahli kumpulan lain dapat membacanya", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Menggantikan fasa pengujian supaya kod tidak perlu diuji", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Menukarkan fail Python kepada pangkalan data SQL secara automatik", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Pelaporan bermaksud melaporkan penggunaan teknik pemikiran komputasional secara terurus dan terancang mengikut format tertentu, supaya jelas bagaimana setiap teknik diaplikasikan pada setiap fasa.",
      },
      {
        id: "f3-1.1.2-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Merujuk Contoh Pelaporan halaman 19–22 buku teks, teknik pemikiran komputasional manakah yang TIDAK disenaraikan dalam Fasa 3 (Pengekodan)?",
        options: [
          { id: "a", text: "Teknik pengitlakan" },
          { id: "b", text: "Teknik leraian", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik pengecaman corak", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik peniskalaan", misconception: "mc-f3-11-teknik-pk" },
        ],
        answer: "a",
        explanation:
          "Merujuk halaman 20 dan Rumusan Grafik halaman 26, Fasa Pengekodan menggunakan teknik leraian, pengecaman corak dan peniskalaan (tanpa pengitlakan).",
      },
      {
        id: "f3-1.1.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam pelaporan Fasa 2 (Reka Bentuk Atur Cara), apakah yang dinyatakan di bawah bahagian **Perbezaan** semasa melakukan pengecaman corak?",
        options: [
          { id: "a", text: "Formula pengiraan luas dan perimeter yang berbeza" },
          { id: "b", text: "Nama pemboleh ubah input yang digunakan", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "Bahasa pengaturcaraan yang berbeza bagi setiap baris", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Sistem pengendalian komputer yang berlainan", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Persamaannya ialah pemboleh ubah input (`panjang` dan `lebar`), manakala perbezaannya ialah formula matematik: `Luas = panjang × lebar` berbanding `Perimeter = (panjang + lebar) × 2`.",
      },
      {
        id: "f3-1.1.2-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa melengkapkan pelaporan Fasa 4 bagi pengujian pengisytiharan pemboleh ubah (halaman 21), apakah tiga perkara penting yang perlu disemak di bawah teknik peniskalaan?",
        options: [
          { id: "a", text: "Jenis data, ejaan nama dan nilai permulaan pemboleh ubah" },
          { id: "b", text: "Saiz fon skrin, warna latar belakang editor, dan jenama tetikus", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Harga komputer, kelajuan Internet, dan tarikh pemasangan", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Bilangan halaman panduan pengguna dan kulit laporan", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Halaman 21 menyenaraikan tiga semakan utama pengisytiharan pemboleh ubah: jenis data, kesesuaian/ejaan nama, dan nilai permulaan (initialised).",
      },
      {
        id: "f3-1.1.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Perisian aplikasi manakah paling sesuai digunakan untuk menaip dan memformat dokumen pelaporan, Dokumen Pustaka serta Panduan Pengguna (Praktis Komputer 1.1)?",
        options: [
          { id: "a", text: "Perisian pemprosesan perkataan" },
          { id: "b", text: "Perisian penyunting audio digital", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Perisian imbasan antivirus", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Perisian pemampat fail sahaja", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Praktis Komputer 1.1 halaman 24 menetapkan penggunaan perisian pemprosesan perkataan untuk menghasilkan Dokumen Pustaka, Panduan Pengguna dan pelaporan lengkap.",
      },
      {
        id: "f3-1.1.2-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Selain menunjukkan penggunaan teknik pemikiran komputasional, apakah yang dapat dipelajari oleh murid semasa membuat pelaporan?",
        options: [
          { id: "a", text: "Cara memasang perkakasan komputer" },
          { id: "b", text: "Cara menyulitkan mesej rahsia" },
          { id: "c", text: "Cara mengurus maklumat secara sistematik" },
          { id: "d", text: "Cara melukis antara muka pengguna" },
        ],
        answer: "c",
        explanation: "Pelaporan disusun secara terurus mengikut format. Oleh itu, murid belajar cara mengurus maklumat secara sistematik.",
      },
      {
        id: "f3-1.1.2-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Kumpulan Arif menulis laporan Fasa 2 bagi atur cara yang mengira luas padang bola. Apakah yang perlu disenaraikan di bahagian **Teknik Peniskalaan**?",
        options: [
          { id: "a", text: "Nilai panjang dan lebar serta formula luas" },
          { id: "b", text: "Masalah besar dan semua masalah kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Pseudokod dari Mula hingga Tamat", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Nama pasukan dan warna rumput padang" },
        ],
        answer: "a",
        explanation: "Peniskalaan menentukan aspek penting, iaitu nilai panjang dan lebar serta formula `luas = panjang × lebar`. Pseudokod pula ditulis di bahagian pengitlakan.",
      },
      {
        id: "f3-1.1.2-q13",
        kind: "sort",
        skill: "analyse",
        prompt: "Laporan Fasa 2 membandingkan dua masalah kecil: kira **luas** taman dan kira **perimeter** taman yang berbentuk segi empat tepat. Asingkan setiap butiran.",
        buckets: [
          { id: "sama", label: "Persamaan" },
          { id: "beza", label: "Perbezaan" },
        ],
        cards: [
          { id: "c1", text: "Formula (panjang + lebar) × 2", bucket: "beza", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Formula panjang × lebar", bucket: "beza", misconception: "mc-f3-11-teknik-pk" },
          { id: "c3", text: "Nilai panjang taman diperlukan", bucket: "sama", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Nilai lebar taman diperlukan", bucket: "sama", misconception: "mc-f3-11-teknik-pk" },
        ],
        explanation: "Kedua-dua masalah kecil menggunakan pemboleh ubah yang sama, iaitu panjang dan lebar. Formula pengiraannya pula berbeza.",
      },
      {
        id: "f3-1.1.2-q14",
        kind: "sort",
        skill: "analyse",
        prompt: "Asingkan setiap pernyataan daripada dua laporan Fasa 1 kepada Masalah besar atau Masalah kecil.",
        buckets: [
          { id: "besar", label: "Masalah besar" },
          { id: "kecil", label: "Masalah kecil" },
        ],
        cards: [
          { id: "c1", text: "Kira tempoh sewaan basikal", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Membina atur cara yang mengurus jualan kedai buku", bucket: "besar", misconception: "mc-f3-11-teknik-pk" },
          { id: "c3", text: "Kira jumlah harga buku yang dibeli", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Kira bayaran mengikut tempoh sewaan", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c5", text: "Kira baki wang pembeli buku", bucket: "kecil", misconception: "mc-f3-11-teknik-pk" },
          { id: "c6", text: "Membina atur cara yang mengurus sewaan basikal", bucket: "besar", misconception: "mc-f3-11-teknik-pk" },
        ],
        explanation: "Dalam laporan Fasa 1, teknik leraian menyenaraikan masalah besar, iaitu membina seluruh atur cara, dan masalah kecil, iaitu pengiraan yang membentuknya.",
      },
      {
        id: "f3-1.1.2-q15",
        kind: "sort",
        skill: "understand",
        prompt: "Laporan Fasa 4 menyenaraikan perkara penting yang perlu disemak. Asingkan setiap perkara mengikut bahagian yang diuji.",
        buckets: [
          { id: "isytihar", label: "Pengisytiharan pemboleh ubah" },
          { id: "proses", label: "Kod proses" },
          { id: "output", label: "Kod output" },
        ],
        cards: [
          { id: "c1", text: "Formula yang digunakan adalah betul", bucket: "proses" },
          { id: "c2", text: "Format paparan seperti yang dikehendaki", bucket: "output" },
          { id: "c3", text: "Hasil yang dipaparkan adalah tepat", bucket: "output" },
          { id: "c4", text: "Susunan pengiraan adalah logik", bucket: "proses" },
          { id: "c5", text: "Jenis data yang dipilih adalah betul", bucket: "isytihar" },
          { id: "c6", text: "Nilai permulaan telah diberikan", bucket: "isytihar" },
        ],
        explanation: "Pengisytiharan disemak dari segi jenis data, nama dan nilai permulaan. Kod proses disemak dari segi formula dan logik, manakala output mesti tepat dan mengikut format.",
      },
      {
        id: "f3-1.1.2-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Empat kumpulan menerangkan projek mereka kepada guru. Kumpulan manakah membuat **pelaporan** yang betul?",
        options: [
          { id: "a", text: "Kumpulan yang menghantar kod sahaja tanpa sebarang penerangan" },
          { id: "b", text: "Kumpulan yang bercerita secara rawak tentang masalah mereka" },
          { id: "c", text: "Kumpulan yang memaparkan gambar ahli dan nama pasukannya" },
          { id: "d", text: "Kumpulan yang menulis hasil setiap fasa mengikut format" },
        ],
        answer: "d",
        explanation: "Pelaporan ialah perihal melaporkan sesuatu secara terurus dan terancang berdasarkan format tertentu.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1.3 — Projek Mini Berdasarkan Fasa Pembangunan Atur Cara
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1.3",
    code: "1.1.3",
    title: "Projek Mini Pembangunan Atur Cara",
    titleMs: "Projek Mini Berdasarkan Fasa Pembangunan Atur Cara",
    game: "rank-order",
    objective:
      "Menghasilkan penyelesaian projek mini secara sistematik mengikut kelima-lima fasa pembangunan atur cara.",
    draw: 8,
    items: [
      {
        id: "f3-1.1.3-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun kelima-lima fasa pembangunan atur cara mengikut urutan pelaksanaan projek mini dari awal hingga tamat.",
        steps: [
          { id: "s1", text: "Analisis Masalah" },
          { id: "s2", text: "Reka Bentuk Atur Cara" },
          { id: "s3", text: "Pengekodan" },
          { id: "s4", text: "Pengujian dan Penyahpepijatan" },
          { id: "s5", text: "Dokumentasi" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation:
          "Setiap projek pembangunan atur cara perlu melalui urutan Analisis Masalah → Reka Bentuk Atur Cara → Pengekodan → Pengujian & Penyahpepijatan → Dokumentasi.",
      },
      {
        id: "f3-1.1.3-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Pasukan anda membangunkan projek mini mengira luas permukaan dan isi padu tangki air silinder (Aktiviti 1.3). Susun tindakan kumpulan anda mengikut tertib fasa yang betul.",
        steps: [
          { id: "s1", text: "Kenal pasti masalah tangki air serta input jejari (j) dan tinggi (t)" },
          { id: "s2", text: "Lakar pseudokod dan carta alir bagi formula luas permukaan serta isi padu silinder" },
          { id: "s3", text: "Taip kod arahan Python menggunakan perisian aplikasi IDLE" },
          { id: "s4", text: "Uji kod dengan sampel nilai jejari dan tinggi serta baiki sebarang ralat" },
          { id: "s5", text: "Sediakan Dokumen Pustaka, Panduan Pengguna dan laporan projek" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation:
          "Projek mini tangki air bermula dengan analisis IPO, reka bentuk algoritma, pengekodan Python, pengujian sampel data, dan penyediaan tiga laporan dokumentasi.",
      },
      {
        id: "f3-1.1.3-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah senarai semak pengujian dan penyahpepijatan semasa pelaksanaan atur cara projek mini (Rajah 1.15 buku teks).",
        steps: [
          { id: "s1", text: "Laksanakan atur cara yang telah dikodkan" },
          { id: "s2", text: "Baca dan fahami mesej ralat yang dipaparkan" },
          { id: "s3", text: "Kenal pasti lokasi ralat pada baris kod dan baiki ralat tersebut" },
          { id: "s4", text: "Ulang pelaksanaan dan pembaikan sehingga tiada lagi mesej ralat" },
          { id: "s5", text: "Semak ketepatan output menggunakan beberapa set sampel data ujian" },
        ],
        misconception: "mc-f3-11-ralat-python",
        explanation:
          "Rajah 1.15 menetapkan kitaran laksana → baca mesej ralat → baiki lokasi ralat → ulang sehingga bebas mesej ralat → uji ketepatan output dengan sampel data.",
      },
      {
        id: "f3-1.1.3-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah bagi membina projek mini Kalkulator Jisim Buku Sekolah untuk mengira jumlah berat bungkusan buku teks seorang murid.",
        steps: [
          { id: "s1", text: "Analisis: tentukan input bilangan buku serta berat senaskhah, dan output jumlah berat" },
          { id: "s2", text: "Reka bentuk: bina carta alir gelung menjumlahkan berat setiap buku" },
          { id: "s3", text: "Pengekodan: tulis segmen kod Python menggunakan gelung dan fungsi float(input())" },
          { id: "s4", text: "Pengujian: masukkan 5 buku sampel dan sahkan jumlah berat sepadan kiraan manual" },
          { id: "s5", text: "Dokumentasi: tambah komen `#` dan hasilkan panduan pengguna ringkas" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation:
          "Mengikuti kelima-lima fasa memastikan projek mini berfungsi tepat dan mudah difahami oleh pengguna mahupun ahli kumpulan lain.",
      },
      {
        id: "f3-1.1.3-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Merujuk Rajah 1.19 buku teks, susun langkah Panduan Pengguna untuk memuat turun, memasang dan membuka fail baharu Python.",
        steps: [
          { id: "s1", text: "Layari laman muat turun Python dan muat turun fail pemasang python-3.6.5.exe" },
          { id: "s2", text: "Dwiklik fail pemasang, klik Run dan pilih Install Now" },
          { id: "s3", text: "Buka menu Start >> Python 3.6 >> IDLE (Python 3.6)" },
          { id: "s4", text: "Dalam tetingkap Python Shell, klik File >> New File untuk mula menulis kod" },
        ],
        misconception: "mc-f3-11-dokumentasi",
        explanation:
          "Panduan pengguna membimbing pengguna akhir bermula daripada muat turun pemasang, pemasangan perisian, pelancaran IDLE hinggalah membuka fail baharu.",
      },
      {
        id: "f3-1.1.3-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Aktiviti 1.1 (bil elektrik: 1–200 kWj pada kadar RM0.218, 201 kWj ke atas pada kadar RM0.492), berapakah bayaran bagi penggunaan **250 kWj**?",
        options: [
          { id: "a", text: "RM 68.20" },
          { id: "b", text: "RM 123.00", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "RM 54.50", misconception: "mc-f3-11-ipo-formula" },
          { id: "d", text: "RM 88.75", misconception: "mc-f3-11-ipo-formula" },
        ],
        answer: "a",
        explanation:
          "200 kWj pertama: `200 × 0.218 = RM43.60`. Baki 50 kWj: `50 × 0.492 = RM24.60`. Jumlah = `43.60 + 24.60 = RM68.20`.",
      },
      {
        id: "f3-1.1.3-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Merujuk Praktis Komputer 1.1 (halaman 24 buku teks), apakah **tiga laporan bertulis** yang perlu dicetak oleh kumpulan selepas membina atur cara projek mini?",
        options: [
          { id: "a", text: "Dokumen Pustaka, Panduan Pengguna dan Pelaporan" },
          { id: "b", text: "Resit jualan, sijil penyertaan dan jadual waktu kelas", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Hanya cetakan mesej ralat `SyntaxError` sahaja", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Kertas soalan peperiksaan dan skema pemarkahan", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Setiap kumpulan menghasilkan Dokumen Pustaka, Panduan Pengguna serta Pelaporan penggunaan teknik pemikiran komputasional dalam pembangunan atur cara.",
      },
      {
        id: "f3-1.1.3-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah tujuan kempen **Hour of Code** yang dianjurkan oleh KPM dan MDEC seperti dinyatakan pada halaman 23 buku teks?",
        options: [
          { id: "a", text: "Meningkatkan kesedaran murid terhadap pengekodan dan pengaturcaraan" },
          { id: "b", text: "Mengehadkan penggunaan komputer murid kepada satu jam seminggu sahaja" },
          { id: "c", text: "Menghapuskan penggunaan pseudokod dalam reka bentuk atur cara" },
          { id: "d", text: "Menggantikan bahasa Python dengan bahasa mesin perduaan" },
        ],
        answer: "a",
        explanation:
          "Kempen Hour of Code mendedahkan murid kepada pengekodan dan pengaturcaraan serta meningkatkan kemahiran penyelesaian masalah dalam ekonomi digital.",
      },
      {
        id: "f3-1.1.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa membangunkan projek mini secara berkumpulan, apakah kesan sekiranya kumpulan terus menaip kod Python tanpa melalui Fasa Analisis Masalah dan Fasa Reka Bentuk?",
        options: [
          { id: "a", text: "Kod mudah tersasar daripada keperluan dan sukar dinyahpepijat" },
          { id: "b", text: "Atur cara dijamin bebas daripada sebarang ralat sintaks dan logik", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Dokumentasi luaran akan terjana secara automatik oleh IDLE", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Perisian berjalan dua kali lebih pantas", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "a",
        explanation:
          "Tanpa analisis IPO dan reka bentuk algoritma terlebih dahulu, aliran logik mudah tersasar daripada kehendak pengguna, pemboleh ubah tidak terancang dan banyak masa terbuang membaiki ralat logik.",
      },
      {
        id: "f3-1.1.3-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Bagi projek mini mengira jumlah luas permukaan silinder tertutup (2πj² + 2πjt) dan isi padunya (πj²t), apakah persamaan corak input kedua-dua formula tersebut?",
        options: [
          { id: "a", text: "Kedua-duanya menggunakan pemalar π serta input jejari dan tinggi" },
          { id: "b", text: "Kedua-duanya hanya memerlukan input panjang dan lebar, tanpa jejari", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "Kedua-duanya menghasilkan nilai output yang sentiasa sama", misconception: "mc-f3-11-ipo-formula" },
          { id: "d", text: "Kedua-duanya tidak melibatkan operasi darab", misconception: "mc-f3-11-ipo-formula" },
        ],
        answer: "a",
        explanation:
          "Melalui pengecaman corak, kedua-dua pengiraan silinder berkongsi pemalar `pi` dan pemboleh ubah input `jejari` (j) serta `tinggi` (t).",
      },
      {
        id: "f3-1.1.3-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Bagaimanakah projek pembangunan atur cara biasanya dilakukan?",
        options: [
          { id: "a", text: "Secara bersendirian sahaja" },
          { id: "b", text: "Oleh pengguna akhir sahaja" },
          { id: "c", text: "Secara berkumpulan" },
          { id: "d", text: "Oleh komputer tanpa manusia" },
        ],
        answer: "c",
        explanation: "Kebiasaannya, projek pembangunan atur cara dilakukan secara berkumpulan. Sebab itu projek mini juga dibuat dalam kumpulan.",
      },
      {
        id: "f3-1.1.3-q12",
        kind: "order",
        skill: "apply",
        prompt: "Kumpulan Mei Ling membina atur cara yang menukar suhu Celsius kepada Fahrenheit. Susun kerja mereka mengikut fasa pembangunan atur cara.",
        steps: [
          { id: "s1", text: "Tentukan suhu Celsius sebagai input dan Fahrenheit sebagai output" },
          { id: "s2", text: "Lukis carta alir pertukaran suhu" },
          { id: "s3", text: "Taip kod Python berdasarkan carta alir itu" },
          { id: "s4", text: "Uji kod dengan beberapa suhu dan baiki ralat" },
          { id: "s5", text: "Sediakan panduan pengguna bagi atur cara yang siap" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation: "Tertib fasa ialah analisis masalah, reka bentuk atur cara, pengekodan, pengujian dan penyahpepijatan, kemudian dokumentasi.",
      },
      {
        id: "f3-1.1.3-q13",
        kind: "order",
        skill: "analyse",
        prompt: "Kumpulan Ravi mereka bentuk atur cara bagi kos karpet dan kos jalur tepi sebuah bilik. Susun kerja mereka mengikut tertib teknik leraian, pengecaman corak, peniskalaan dan pengitlakan.",
        steps: [
          { id: "s1", text: "Asingkan masalah kepada kira kos karpet dan kira kos jalur tepi" },
          { id: "s2", text: "Dapati bahawa kedua-dua pengiraan memerlukan panjang dan lebar bilik" },
          { id: "s3", text: "Tinggalkan warna karpet dan pilih ukuran, harga serta formula sahaja" },
          { id: "s4", text: "Tulis pseudokod dan lukis carta alir bagi penyelesaian penuh" },
        ],
        misconception: "mc-f3-11-teknik-pk",
        explanation: "Leraian memecahkan masalah, pengecaman corak mencari persamaan, peniskalaan memilih perkara penting, dan pengitlakan menghasilkan penyelesaian.",
      },
      {
        id: "f3-1.1.3-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Kod projek mini sudah siap ditaip dan boleh dijalankan. Namun, jawapannya berbeza daripada kiraan manual kumpulan. Apakah tindakan yang paling sesuai?",
        options: [
          { id: "a", text: "Terus menulis panduan pengguna untuk atur cara itu", misconception: "mc-f3-11-tertib-fasa" },
          { id: "b", text: "Cari ralat, baiki kod, kemudian uji semula" },
          { id: "c", text: "Menemu bual pelanggan sekali lagi tentang keperluannya", misconception: "mc-f3-11-tertib-fasa" },
          { id: "d", text: "Menukar kiraan manual supaya sama dengan atur cara" },
        ],
        answer: "b",
        explanation: "Output yang salah menunjukkan ada ralat logik. Dalam fasa pengujian dan penyahpepijatan, ralat dikenal pasti dan dibaiki sebelum dokumentasi dibuat.",
      },
      {
        id: "f3-1.1.3-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Projek mini Farid mengira kos karpet: `kos = panjang * lebar * harga`. Dia menguji atur cara dengan panjang 4, lebar 3 dan harga 20. Apakah nilai kos jika atur cara itu betul?",
        options: [
          { id: "a", text: "140" },
          { id: "b", text: "27" },
          { id: "c", text: "480" },
          { id: "d", text: "240" },
        ],
        answer: "d",
        explanation: "`4 * 3 * 20 = 240`. Kiraan manual dengan sampel data membantu kumpulan mengesahkan bahawa output atur cara adalah betul.",
      },
      {
        id: "f3-1.1.3-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Projek mini kumpulan anda sudah siap. Guru Pusat Sumber mahu memasang dan menggunakannya sendiri. Dokumen manakah yang patut diberikan kepadanya?",
        options: [
          { id: "a", text: "Panduan pengguna" },
          { id: "b", text: "Komen dalam kod", misconception: "mc-f3-11-dokumentasi" },
          { id: "c", text: "Laporan Fasa 1", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Senarai ralat sintaks" },
        ],
        answer: "a",
        explanation: "Panduan pengguna menerangkan pemasangan dan cara menggunakan atur cara kepada pengguna akhir.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.1 BOSS — Cabaran Penguasaan Bab 1: Pembangunan Atur Cara
  // -------------------------------------------------------------------------
  {
    id: "f3-1.1",
    code: "1.1",
    title: "Cabaran Penguasaan Bab 1: Pembangunan Atur Cara",
    titleMs: "Cabaran Penguasaan Bab 1: Pembangunan Atur Cara",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai kelima-lima fasa pembangunan atur cara, teknik pemikiran komputasional, penyahpepijatan ralat Python, dokumentasi dan pelaporan secara menyeluruh.",
    draw: 9,
    items: [
      {
        id: "f3-1.1-b01",
        kind: "order",
        skill: "apply",
        prompt:
          "Pintu 1: Susun kelima-lima fasa pembangunan atur cara bersama hasil utamanya mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Analisis Masalah: kenal pasti masalah kecil, sasaran pengguna dan IPO" },
          { id: "s2", text: "Reka Bentuk Atur Cara: bina pseudokod, carta alir dan antara muka pengguna" },
          { id: "s3", text: "Pengekodan: terjemah algoritma kepada kod arahan Python" },
          { id: "s4", text: "Pengujian & Penyahpepijatan: uji sampel data dan baiki ralat sintaks, masa larian serta logik" },
          { id: "s5", text: "Dokumentasi: sediakan komen dalaman, dokumen pustaka dan panduan pengguna" },
        ],
        misconception: "mc-f3-11-tertib-fasa",
        explanation:
          "Lima fasa pembangunan atur cara dilaksanakan secara berurutan dari Analisis Masalah sehingga Dokumentasi.",
      },
      {
        id: "f3-1.1-b02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Pintu 2: Asingkan contoh situasi kesalahan berikut kepada jenis ralat yang tepat mengikut Jadual 1.2 dan Jadual 1.3 buku teks.",
        buckets: [
          { id: "sintaks", label: "Ralat Sintaks" },
          { id: "larian", label: "Ralat Masa Larian" },
          { id: "logik", label: "Ralat Logik" },
        ],
        cards: [
          { id: "c1", text: "Tertinggal tanda kurung `)` lalu memaparkan `invalid syntax`", bucket: "sintaks", misconception: "mc-f3-11-ralat-python" },
          { id: "c2", text: "Menulis komen tanpa simbol `#` pada awal baris", bucket: "sintaks", misconception: "mc-f3-11-komen-python" },
          { id: "c3", text: 'Mencantum string dengan float menggunakan `+` (`TypeError`)', bucket: "larian", misconception: "mc-f3-11-ralat-python" },
          { id: "c4", text: "Melakukan pembahagian dengan sifar semasa atur cara berjalan", bucket: "larian", misconception: "mc-f3-11-ralat-python" },
          { id: "c5", text: "Menulis `perimeter = panjang + lebar * 2` tanpa tanda kurung", bucket: "logik", misconception: "mc-f3-11-ipo-formula" },
          { id: "c6", text: "Atur cara berjalan lancar tetapi memaparkan nilai output yang salah", bucket: "logik", misconception: "mc-f3-11-ralat-python" },
        ],
        explanation:
          "Ralat sintaks melanggar tatabahasa bahasa, ralat masa larian menghentikan pelaksanaan secara tiba-tiba, dan ralat logik menghasilkan jawapan tidak tepat tanpa mesej ralat.",
      },
      {
        id: "f3-1.1-b03",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pintu 3: Klik baris yang mencetuskan **ralat masa larian** apabila pengguna memasukkan jejari `7`.",
        lines: [
          "pi = 3.142",
          'jejari = float(input("Masukkan jejari: "))',
          "luas = pi * jejari * jejari",
          'print("Luas bulatan ialah " + luas)',
        ],
        answer: 3,
        lineTraps: {
          "2": "mc-f3-11-ipo-formula",
        },
        explanation:
          '`"Luas bulatan ialah " + luas` mencantumkan `str` dengan `float` lalu menghasilkan `TypeError`. Gunakan koma `,` di dalam `print()`.',
      },
      {
        id: "f3-1.1-b04",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pintu 4: Atur cara ini bertujuan mengira purata dua markah ujian, tetapi apabila `m1 = 80` dan `m2 = 60` dimasukkan, ia memaparkan `110.0` (**ralat logik**). Klik baris yang salah.",
        lines: [
          'm1 = float(input("Markah 1: "))',
          'm2 = float(input("Markah 2: "))',
          "purata = m1 + m2 / 2",
          'print("Purata markah:", purata)',
        ],
        answer: 2,
        lineTraps: {
          "0": "mc-f3-11-ralat-python",
        },
        explanation:
          "Tanpa kurungan `(m1 + m2) / 2`, operasi `m2 / 2` dilakukan dahulu (`80 + 30 = 110.0`).",
      },
      {
        id: "f3-1.1-b05",
        kind: "input",
        skill: "recall",
        prompt:
          "Pintu 5: Dalam fasa apakah pengatur cara menulis pseudokod, melukis carta alir dan mereka bentuk antara muka pengguna? (Taip nama fasa)",
        accept: [
          "Reka Bentuk Atur Cara",
          "Fasa Reka Bentuk Atur Cara",
          "Reka bentuk",
          "Fasa reka bentuk",
        ],
        placeholder: "Taip nama fasa...",
        traps: [
          { answer: "Analisis Masalah", misconception: "mc-f3-11-tertib-fasa" },
          { answer: "Pengekodan", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation:
          "Pseudokod, carta alir dan reka bentuk antara muka pengguna dihasilkan semasa Fasa Reka Bentuk Atur Cara.",
      },
      {
        id: "f3-1.1-b06",
        kind: "input",
        skill: "trace",
        prompt:
          "Pintu 6: Diberi `panjang = 4.0` dan `lebar = 2.5`. Apakah nilai `perimeter` bagi pernyataan `perimeter = (panjang + lebar) * 2`?",
        accept: ["13.0", "13"],
        placeholder: "Taip nilai...",
        traps: [
          { answer: "9.0", misconception: "mc-f3-11-ipo-formula" },
          { answer: "10.0", misconception: "mc-f3-11-ipo-formula" },
        ],
        explanation:
          "`(4.0 + 2.5) * 2 = 6.5 * 2 = 13.0`.",
      },
      {
        id: "f3-1.1-b07",
        kind: "input",
        skill: "recall",
        prompt:
          "Pintu 7: Simbol apakah yang ditaip pada permulaan baris untuk menulis komen sebaris dalam Python?",
        accept: ["#"],
        placeholder: "Taip satu simbol...",
        traps: [
          { answer: "//", misconception: "mc-f3-11-komen-python" },
          { answer: "%", misconception: "mc-f3-11-komen-python" },
        ],
        explanation:
          "Simbol hash (`#`) menandakan komen tunggal sebaris dalam bahasa pengaturcaraan Python.",
      },
      {
        id: "f3-1.1-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pintu 8: Pilih SEMUA pernyataan yang BENAR mengenai Fasa Dokumentasi.",
        options: [
          { id: "a", text: "Dokumentasi dalaman membantu pengatur cara baharu memahami dan menyenggara atur cara" },
          { id: "b", text: "Dokumentasi luaran terbahagi kepada Dokumen Pustaka dan Panduan Pengguna" },
          { id: "c", text: "Komen di dalam kod sumber meningkatkan kelajuan cip CPU memproses kiraan", misconception: "mc-f3-11-dokumentasi" },
          { id: "d", text: "Panduan Pengguna menerangkan cara pemasangan dan pelaksanaan atur cara kepada pengguna akhir" },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Komen diabaikan oleh penterjemah Python, jadi ia tidak melajukan CPU. Pernyataan lain tepat: dokumentasi dalaman membantu pengatur cara baharu memahami dan menyenggara atur cara, dokumentasi luaran terbahagi kepada Dokumen Pustaka dan Panduan Pengguna, dan Panduan Pengguna menerangkan cara pemasangan serta pelaksanaan atur cara kepada pengguna akhir.",
      },
      {
        id: "f3-1.1-b09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Pintu 9: Semasa Fasa Analisis Masalah, pengatur cara memecahkan masalah membina sistem koperasi sekolah kepada modul belian, modul stok dan modul resit. Apakah teknik yang digunakan?",
        options: [
          { id: "a", text: "Teknik leraian" },
          { id: "b", text: "Teknik pengitlakan", misconception: "mc-f3-11-teknik-pk" },
          { id: "c", text: "Teknik peniskalaan", misconception: "mc-f3-11-teknik-pk" },
          { id: "d", text: "Teknik pengecaman corak", misconception: "mc-f3-11-teknik-pk" },
        ],
        answer: "a",
        explanation:
          "Memecahkan masalah yang besar kepada bahagian-bahagian modul yang lebih kecil ialah teknik leraian.",
      },
      {
        id: "f3-1.1-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Pintu 10: Dalam pelaporan penggunaan teknik pemikiran komputasional, mengapakah format yang terurus mengikut fasa amat penting?",
        options: [
          { id: "a", text: "Supaya peranan setiap teknik pada setiap fasa jelas" },
          { id: "b", text: "Supaya pengatur cara tidak perlu menulis sebarang kod Python", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Supaya semua ralat masa larian hilang dengan sendiri", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "Supaya pengguna akhir terpaksa membaca kod sumber", misconception: "mc-f3-11-dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Pelaporan sistematik memperlihatkan dengan jelas bagaimana leraian, pengecaman corak, peniskalaan dan pengitlakan menyumbang kepada penyelesaian masalah.",
      },
      {
        id: "f3-1.1-b11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Pintu 11: Berdasarkan tarif bil elektrik Aktiviti 1.1 (`1–200 kWj` = RM0.218/unit, `> 200 kWj` = RM0.492/unit), berapakah jumlah bil bagi penggunaan **150 kWj**?",
        options: [
          { id: "a", text: "RM 32.70" },
          { id: "b", text: "RM 73.80", misconception: "mc-f3-11-ipo-formula" },
          { id: "c", text: "RM 43.60", misconception: "mc-f3-11-ipo-formula" },
          { id: "d", text: "RM 50.00", misconception: "mc-f3-11-ipo-formula" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab `150 <= 200`, keseluruhan 150 kWj dikira pada kadar RM0.218: `150 × 0.218 = RM32.70`.",
      },
      {
        id: "f3-1.1-b12",
        kind: "bug",
        skill: "debug",
        prompt: "Pintu 12: Luas trapezium = 0.5 × (a + b) × t. Dengan nilai di bawah, luas sepatutnya `50.0`, tetapi atur cara memaparkan `62.0`. Klik baris yang mengandungi **ralat logik**.",
        lines: [
          "a = 4.0",
          "b = 6.0",
          "t = 10.0",
          "luas = 0.5 * a + b * t",
          "print(\"Luas trapezium:\", luas)",
        ],
        answer: 3,
        explanation: "Tanpa tanda kurung, Python mengira `0.5 * 4.0 + 6.0 * 10.0 = 62.0`. Kod yang betul ialah `luas = 0.5 * (a + b) * t`.",
      },
      {
        id: "f3-1.1-b13",
        kind: "sort",
        skill: "analyse",
        prompt: "Pintu 13: Sebuah atur cara mengira bayaran air rumah. Asingkan setiap kerja mengikut teknik pemikiran komputasional.",
        buckets: [
          { id: "lerai", label: "Leraian" },
          { id: "corak", label: "Pengecaman corak" },
          { id: "skala", label: "Peniskalaan" },
          { id: "itlak", label: "Pengitlakan" },
        ],
        cards: [
          { id: "c1", text: "Dapati bahawa kedua-dua pengiraan itu menggunakan bacaan meter", bucket: "corak", misconception: "mc-f3-11-teknik-pk" },
          { id: "c2", text: "Pilih bacaan meter dan kadar sebagai maklumat penting", bucket: "skala", misconception: "mc-f3-11-teknik-pk" },
          { id: "c3", text: "Abaikan alamat rumah kerana ia tidak mempengaruhi bayaran", bucket: "skala", misconception: "mc-f3-11-teknik-pk" },
          { id: "c4", text: "Pecahkan masalah kepada kira penggunaan air dan kira bayaran", bucket: "lerai", misconception: "mc-f3-11-teknik-pk" },
          { id: "c5", text: "Tulis pseudokod yang boleh dipakai untuk mana-mana rumah", bucket: "itlak", misconception: "mc-f3-11-teknik-pk" },
        ],
        explanation: "Leraian memecahkan masalah, pengecaman corak mencari persamaan, peniskalaan memilih perkara penting, dan pengitlakan membina penyelesaian yang boleh digunakan semula.",
      },
      {
        id: "f3-1.1-b14",
        kind: "input",
        skill: "trace",
        prompt: "Pintu 14: Apakah nilai yang dipaparkan oleh atur cara ini (termasuk titik perpuluhan)?",
        code: "harga = 12.5\nkuantiti = 4\njumlah = harga * kuantiti\nbayaran = jumlah - 5\nprint(bayaran)",
        accept: ["45.0"],
        placeholder: "Taip nilai yang terpapar...",
        explanation: "`12.5 * 4 = 50.0`, kemudian `50.0 - 5 = 45.0`. Nilai akhir `bayaran` dipaparkan oleh `print()`.",
      },
      {
        id: "f3-1.1-b15",
        kind: "multi",
        skill: "analyse",
        prompt: "Pintu 15: Pilih SEMUA pernyataan yang betul tentang **ralat masa larian**.",
        options: [
          { id: "a", text: "Atur cara berjalan hingga tamat tetapi jawapannya salah", misconception: "mc-f3-11-ralat-python" },
          { id: "b", text: "Mesej ralat menyatakan baris kod yang salah" },
          { id: "c", text: "Boleh berlaku apabila data tidak menepati kehendak arahan" },
          { id: "d", text: "Punca utamanya ialah fasa dokumentasi yang tertinggal", misconception: "mc-f3-11-tertib-fasa" },
          { id: "e", text: "Atur cara terhenti secara tiba-tiba semasa dilaksanakan" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Ralat masa larian menghentikan atur cara secara tiba-tiba, dan mesej ralatnya menyatakan baris yang salah. Jawapan salah tanpa henti ialah ralat logik.",
      },
      {
        id: "f3-1.1-b16",
        kind: "match",
        skill: "understand",
        prompt: "Pintu 16: Padankan setiap fasa dengan hasil yang diperoleh pada akhir fasa itu.",
        pairs: [
          { id: "p1", left: "Analisis masalah", right: "Senarai input, proses dan output", misconception: "mc-f3-11-tertib-fasa" },
          { id: "p2", left: "Reka bentuk atur cara", right: "Pseudokod dan carta alir", misconception: "mc-f3-11-tertib-fasa" },
          { id: "p3", left: "Pengekodan", right: "Kod arahan Python yang lengkap", misconception: "mc-f3-11-tertib-fasa" },
          { id: "p4", left: "Pengujian dan penyahpepijatan", right: "Atur cara yang bebas ralat", misconception: "mc-f3-11-tertib-fasa" },
          { id: "p5", left: "Dokumentasi", right: "Dokumen pustaka dan panduan pengguna", misconception: "mc-f3-11-tertib-fasa" },
        ],
        explanation: "Setiap fasa menghasilkan sesuatu yang digunakan oleh fasa berikutnya, daripada senarai input, proses dan output hinggalah kepada dokumentasi.",
      },
      {
        id: "f3-1.1-b17",
        kind: "mcq",
        skill: "debug",
        prompt: "Pintu 17: Atur cara ini terhenti di baris terakhir dengan `TypeError`. Pembetulan manakah memaparkan umur dengan betul?",
        code: "lahir = float(input(\"Tahun lahir: \"))\numur = 2026 - lahir\nprint(\"Umur anda ialah \" + umur)",
        options: [
          { id: "a", text: "`print(\"Umur anda ialah + umur\")`" },
          { id: "b", text: "`print(\"Umur anda ialah\", umur)`" },
          { id: "c", text: "`print(\"Umur anda ialah\" + umur)`", misconception: "mc-f3-11-ralat-python" },
          { id: "d", text: "`print(Umur anda ialah, umur)`" },
        ],
        answer: "b",
        explanation: "Simbol `+` hanya mencantumkan string dengan string, sedangkan `umur` ialah `float`. Koma memisahkan teks dan nilai yang berlainan jenis data.",
      },
      {
        id: "f3-1.1-b18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pintu 18: Atur cara kedai Encik Tan berfungsi dengan betul. Namun, pekerjanya tidak tahu cara memasangnya dan pengatur cara baharu tidak faham kodnya. Fasa manakah yang tidak disempurnakan?",
        options: [
          { id: "a", text: "Fasa pengekodan", misconception: "mc-f3-11-tertib-fasa" },
          { id: "b", text: "Fasa reka bentuk atur cara", misconception: "mc-f3-11-tertib-fasa" },
          { id: "c", text: "Fasa dokumentasi" },
          { id: "d", text: "Fasa pengujian dan penyahpepijatan", misconception: "mc-f3-11-tertib-fasa" },
        ],
        answer: "c",
        explanation: "Panduan pengguna membantu pekerja memasang atur cara, dan dokumentasi dalaman membantu pengatur cara baharu memahami kod. Kedua-duanya disediakan dalam fasa dokumentasi.",
      },
    ],
  },
];

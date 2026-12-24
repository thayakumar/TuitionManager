import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f5-3c-web-env-resolution":
    "Menganggap saiz skrin dalam inci semata-mata menentukan ketajaman paparan tanpa mengambil kira resolusi piksel, kepelbagaian pelayar, kelajuan capaian Internet dan perisian sokongan.",
  "mc-f5-3c-emphasis-contrast":
    "Menggunakan warna latar belakang dan teks yang senada atau terlalu berwarna-warni sehingga menghilangkan penekanan maklumat, perbezaan elemen serta keseimbangan visual.",
  "mc-f5-3c-typography-pattern":
    "Mengelirukan corak bacaan skrin (Z-shaped dan F-shaped) atau menggunakan pelbagai jenis fon tidak piawai tanpa sokongan aksesibiliti OKU seperti text-to-speech dan papan kekunci Braille.",
  "mc-f5-3c-framework-order":
    "Melangkau urutan 4 proses reka bentuk kerangka aplikasi laman web (penstrukturan kandungan -> penstrukturan halaman -> reka bentuk antara muka wireframe -> reka bentuk navigasi).",
  "mc-f5-3c-page-structure-type":
    "Mengelirukan struktur halaman hierarki (induk ke cabang), jujukan (kronologi/penceritaan langkah demi langkah) dan kompleks, atau menukar fungsi breadcrumbs dengan sitemap.",
  "mc-f5-3c-html-tags-empty":
    "Menulis tag penutup bagi elemen kosong (empty element) seperti <br> dan <img> atau mengelirukan hierarki saiz heading <h1> (paling besar) hingga <h6> (paling kecil).",
  "mc-f5-3c-html-iframe-link":
    "Mengelirukan atribut href pada pautan <a> dengan atribut src pada <img> dan <iframe> untuk memaparkan dokumen HTML lain dalam bingkai halaman semasa.",
  "mc-f5-3c-css-cascade-priority":
    "Menganggap External atau Internal Style Sheet mengatasi Inline Style apabila ketiga-tiganya wujud serentak, atau menulis tag <link> yang salah bagi fail .css luaran.",
  "mc-f5-3c-css-position-modes":
    "Mengelirukan kelakuan CSS position: static (lalai ikut aliran), fixed (kekal pada viewport walaupun di-scroll), relative (berganjak dari posisi asal) dan absolute (dari titik asal).",
  "mc-f5-3c-form-validation-js":
    "Mengabaikan semakan rentetan kosong (== \"\") dan semakan bukan nombor isNaN(), atau terlupa membaca nilai input borang melalui document.getElementById(...).value.",
  "mc-f5-3c-radio-vs-checkbox":
    "Mengelirukan butang radio (hanya satu pilihan dalam kumpulan atribut name yang sama) dengan kotak semak checkbox (boleh memilih lebih daripada satu pilihan serentak).",
  "mc-f5-3c-popup-boxes":
    "Menukar fungsi tiga kotak popup JavaScript: window.alert() (peringatan sahaja), window.confirm() (memulangkan true/false bagi OK/Cancel) dan window.prompt() (meminta input teks).",
  "mc-f5-3c-php-update-flow":
    "Tersilap urutan parameter sambungan mysqli_connect/mysqli_select_db, menggunakan kata kunci SQL yang salah seperti CHANGE bukannya SET dalam UPDATE, atau tertinggal simbol $ pada pemboleh ubah PHP.",
  "mc-f5-3b-post-vs-get":
    "Keliru antara pemboleh ubah superglobal $_POST (mencapai data borang method='POST' yang tersembunyi daripada URL) dengan $_GET (mencapai parameter pada rentetan pertanyaan URL seperti ?nomurid=CL001).",
  "mc-f5-3b-sql-missing-where":
    "Menulis pernyataan SQL UPDATE tanpa klausa WHERE sehingga semua rekod dalam jadual dikemas kini serentak, atau tersilap sintaks pasangan medan dan nilai dalam INSERT INTO.",
  "mc-f5-3c-auth-role-redirect":
    "Gagal mengasingkan hak capaian antara Pentadbir (Admin.php yang boleh mendaftar dan memadam rekod pengguna) dengan Pengguna biasa (Pengguna.php) dalam JenisPengguna.php.",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f5-3.3.1 — Prinsip Reka Bentuk Laman Web
  // game: "group-sort", draw: 8, 5 sort + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.3.1",
    code: "3.3.1",
    title: "Web Design Principles (Prinsip Reka Bentuk Laman Web)",
    titleMs: "Prinsip Reka Bentuk Laman Web",
    game: "group-sort",
    objective:
      "Mengenal pasti tujuh prinsip asas reka bentuk laman web merangkumi persekitaran web, penekanan maklumat, perbezaan elemen, tipografi, warna dan grafik, navigasi serta keseimbangan visual berasaskan pengguna.",
    draw: 8,
    items: [
      {
        id: "f5-3.3.1-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Merujuk Rajah 3.3.2 (hlm. 275–279), asingkan aspek pertimbangan berikut kepada prinsip **Jenis Persekitaran Web yang Dibina** atau **Penekanan Maklumat**.",
        buckets: [
          { id: "env", label: "Jenis Persekitaran Web" },
          { id: "emp", label: "Penekanan Maklumat" },
        ],
        cards: [
          {
            id: "c1",
            text: "Keserasian pelayar web seperti Chrome, Firefox dan Internet Explorer",
            bucket: "env",
            misconception: "mc-f5-3c-web-env-resolution",
          },
          {
            id: "c2",
            text: "Kepelbagaian saiz dan resolusi piksel skrin peranti (contohnya 1440 x 900 atau 1680 x 1050)",
            bucket: "env",
            misconception: "mc-f5-3c-web-env-resolution",
          },
          {
            id: "c3",
            text: "Keperluan kelajuan capaian Internet serta perisian sokongan tambahan seperti Flash",
            bucket: "env",
            misconception: "mc-f5-3c-web-env-resolution",
          },
          {
            id: "c4",
            text: "Penggunaan kesan bayang (drop shadow), tekstur dan pencahayaan pada elemen utama",
            bucket: "emp",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c5",
            text: "Penggunaan ruang putih (white space) di sekeliling kandungan penting",
            bucket: "emp",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c6",
            text: "Penggunaan tulisan tebal (bold), condong (italic), warna berbeza atau bingkai (border)",
            bucket: "emp",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
        ],
        explanation:
          "Persekitaran web menilai faktor teknikal capaian pengguna (pelayar, resolusi skrin, kelajuan Internet, perisian sokongan), manakala penekanan maklumat menarik fokus mata menggunakan drop shadow, ruang putih, bold/italic dan border.",
      },
      {
        id: "f5-3.3.1-q02",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri reka bentuk berikut kepada prinsip **Typography (Tipografi)** atau **Navigasi** berdasarkan buku teks.",
        buckets: [
          { id: "typo", label: "Typography (Tipografi)" },
          { id: "nav", label: "Navigasi" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menyusun teks mengikut corak imbasan mata Z-shaped atau F-shaped",
            bucket: "typo",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c2",
            text: "Menyeragamkan jenis fon selamat pelayar dan membezakan saiz tajuk dengan huraian",
            bucket: "typo",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c3",
            text: "Menyokong kemudahan OKU seperti pembaca skrin text-to-speech dan Braille Keyboards",
            bucket: "typo",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c4",
            text: "Menyediakan jejak lokasi semasa menggunakan breadcrumbs",
            bucket: "nav",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "c5",
            text: "Menyediakan peta tapak (site map) dan menu drop-down yang konsisten",
            bucket: "nav",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "c6",
            text: "Menggunakan bar navigasi atau pautan grafik untuk memudahkan pergerakan halaman",
            bucket: "nav",
            misconception: "mc-f5-3c-page-structure-type",
          },
        ],
        explanation:
          "Prinsip Typography merangkumi pemilihan fon selamat pelayar, hierarki saiz teks, corak bacaan Z-shaped/F-shaped dan sokongan OKU, manakala Navigasi menggunakan bar navigasi, breadcrumbs, site map dan menu drop-down.",
      },
      {
        id: "f5-3.3.1-q03",
        kind: "sort",
        skill: "apply",
        prompt:
          "Kelaskan amalan pemilihan warna, grafik dan susun atur laman web berikut kepada **Amalan Baik** atau **Amalan Perlu Dielakkan**.",
        buckets: [
          { id: "good", label: "Amalan Baik" },
          { id: "bad", label: "Amalan Perlu Dielakkan" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menggunakan kontras ketara antara butang Log Masuk dengan latar belakang halaman",
            bucket: "good",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c2",
            text: "Melebihkan grafik dan imej menarik berbanding teks panjang bagi laman web kanak-kanak",
            bucket: "good",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c3",
            text: "Mengekalkan antara muka ringkas berfokuskan kotak carian seperti halaman utama Google",
            bucket: "good",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c4",
            text: "Menggunakan warna teks yang senada dengan warna latar belakang sehingga sukar dibaca",
            bucket: "bad",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c5",
            text: "Memuatkan terlalu banyak warna terang dan grafik berserabut dalam satu halaman",
            bucket: "bad",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c6",
            text: "Mencampuradukkan terlalu banyak jenis muka taip berlainan dalam perenggan yang sama",
            bucket: "bad",
            misconception: "mc-f5-3c-typography-pattern",
          },
        ],
        explanation:
          "Reka bentuk berkesan mengutamakan kontras yang jelas, keseragaman fon serta keseimbangan visual mengikut sasaran pengguna, dan mengelakkan teks senada latar belakang atau warna serabut.",
      },
      {
        id: "f5-3.3.1-q04",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan teknik reka bentuk berikut kepada prinsip **Perbezaan Elemen** atau **Keseimbangan Visual & Sasaran Pengguna**.",
        buckets: [
          { id: "diff", label: "Perbezaan Elemen" },
          { id: "bal", label: "Keseimbangan Visual & Sasaran Pengguna" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menggunakan teks terbalik (warna cerah di atas kotak gelap) bagi butang tindakan utama",
            bucket: "diff",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c2",
            text: "Membezakan warna dan bentuk label butang Daftar daripada butang Log Masuk seperti Twitter",
            bucket: "diff",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c3",
            text: "Mengagihkan berat elemen teks, grafik dan ruang kosong secara seimbang di kiri serta kanan skrin",
            bucket: "bal",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "c4",
            text: "Menyesuaikan ketumpatan maklumat mengikut umur, tahap literasi dan tujuan pelawat",
            bucket: "bal",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
        ],
        explanation:
          "Perbezaan elemen menggunakan kontras bentuk, label berbeza dan teks terbalik untuk menonjolkan butang tindakan, manakala keseimbangan visual mengagihkan elemen secara harmoni mengikut profil pengguna.",
      },
      {
        id: "f5-3.3.1-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Kategorikan corak susun atur kandungan tipografi berikut kepada **Corak Z-Shaped** atau **Corak F-Shaped** dalam pembacaan berasaskan skrin.",
        buckets: [
          { id: "z", label: "Corak Z-Shaped" },
          { id: "f", label: "Corak F-Shaped" },
        ],
        cards: [
          {
            id: "c1",
            text: "Sesuai untuk halaman pendaratan ringkas yang mempunyai sedikit teks dan satu butang seruan tindakan di penjuru kanan bawah",
            bucket: "z",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c2",
            text: "Mata bergerak melintang di bar atas, menyerong ke kiri bawah, kemudian melintang semula ke kanan bawah",
            bucket: "z",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c3",
            text: "Sesuai untuk halaman artikel berita atau blog yang padat dengan perenggan teks dan subjudul",
            bucket: "f",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c4",
            text: "Mata mengimbas baris tajuk di bahagian atas diikuti imbasan menegak di sepanjang sisi kiri halaman",
            bucket: "f",
            misconception: "mc-f5-3c-typography-pattern",
          },
        ],
        explanation:
          "Corak Z-shaped sesuai bagi halaman visual ringkas (kiri atas -> kanan atas -> kiri bawah -> kanan bawah), manakala corak F-shaped lazim pada halaman padat teks di mana pengguna mengimbas tajuk dan lajur kiri.",
      },
      {
        id: "f5-3.3.1-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan perbincangan resolusi skrin LCD dalam buku teks (hlm. 276–277), apakah hubungan antara nilai resolusi skrin (seperti `1440 × 900` berbanding `1680 × 1050`) dengan paparan laman web?",
        options: [
          {
            id: "a",
            text: "Semakin tinggi resolusi skrin, semakin banyak piksel dipaparkan, maka imej dan ruang kandungan lebih terperinci.",
          },
          {
            id: "b",
            text: "Semakin tinggi resolusi skrin, semakin sedikit bilangan piksel pada paparan menyebabkan elemen kelihatan kabur.",
            misconception: "mc-f5-3c-web-env-resolution",
          },
          {
            id: "c",
            text: "Resolusi skrin hanya bergantung pada kelajuan capaian Internet dan tidak berkaitan dengan bilangan piksel.",
            misconception: "mc-f5-3c-web-env-resolution",
          },
          {
            id: "d",
            text: "Semua pelayar web menukar resolusi monitor secara automatik kepada `800 × 600` piksel.",
            misconception: "mc-f5-3c-web-env-resolution",
          },
        ],
        answer: "a",
        explanation:
          "Resolusi skrin merujuk bilangan piksel mengufuk × menegak (contohnya monitor 19\" `1440×900` dan 22\" `1680×1050`); semakin tinggi resolusi, semakin banyak piksel dan ruang visual yang dapat dipaparkan.",
      },
      {
        id: "f5-3.3.1-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sebuah portal pendidikan ingin memastikan kandungan teksnya mesra golongan Orang Kurang Upaya (OKU) penglihatan. Berdasarkan prinsip **Typography** (hlm. 279), kemudahan manakah yang perlu disokong oleh reka bentuk teks laman web tersebut?",
        options: [
          {
            id: "a",
            text: "Teks sebenar yang serasi dengan pembaca skrin (*text-to-speech*) dan *Braille Keyboards*.",
          },
          {
            id: "b",
            text: "Menukar kesemua perenggan teks menjadi fail imej grafik tanpa atribut penerangan.",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c",
            text: "Menggunakan warna teks kelabu cair di atas latar belakang putih supaya mata pengguna tidak silau.",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "d",
            text: "Memasang animasi berkelip pantas pada setiap tajuk utama untuk menarik perhatian.",
          },
        ],
        answer: "a",
        explanation:
          "Teks HTML yang distrukturkan dengan baik membolehkan teknologi bantuan OKU seperti *text-to-speech* dan *Braille Keyboards* membaca kandungan laman web dengan tepat.",
      },
      {
        id: "f5-3.3.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pembangun web disarankan memilih senarai fon yang selamat pelayar (*browser-safe fonts*) dan menyeragamkan jenis fon dalam satu laman web?",
        options: [
          {
            id: "a",
            text: "Supaya teks dipaparkan secara konsisten dan mudah dibaca dalam pelbagai pelayar dan sistem pengoperasian.",
          },
          {
            id: "b",
            text: "Supaya pereka bebas memilih fon hiasan yang unik kerana setiap pelayar akan memuat turun fon tersebut secara automatik.",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c",
            text: "Supaya saiz fail HTML menjadi lebih kecil kerana setiap jenis fon yang digunakan disimpan di dalam fail itu.",
          },
          {
            id: "d",
            text: "Kerana fon selamat pelayar menukar resolusi skrin pengguna secara automatik.",
            misconception: "mc-f5-3c-web-env-resolution",
          },
        ],
        answer: "a",
        explanation:
          "Fon selamat pelayar memastikan paparan tipografi kekal kemas, seragam dan boleh dibaca walaupun dibuka pada pelayar atau peranti yang berlainan.",
      },
      {
        id: "f5-3.3.1-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara berikut, reka bentuk manakah paling menepati prinsip **Reka Bentuk Berasaskan Pengguna** bagi sebuah laman web pembelajaran prasekolah (kanak-kanak berumur 5–6 tahun)?",
        options: [
          {
            id: "a",
            text: "Grafik berwarna ceria, ikon pautan bergambar yang besar dan teks yang minimum.",
          },
          {
            id: "b",
            text: "Memaparkan jadual teks akademik padat dalam fon bersaiz `8px` tanpa sebarang ilustrasi.",
            misconception: "mc-f5-3c-typography-pattern",
          },
          {
            id: "c",
            text: "Menggunakan menu teks teknikal tiga lapisan tanpa ikon visual.",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "d",
            text: "Menggunakan warna teks hitam di atas latar belakang biru gelap.",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
        ],
        answer: "a",
        explanation:
          "Reka bentuk berasaskan pengguna menyesuaikan penyampaian dengan kumpulan sasaran; kanak-kanak lebih tertarik dan mudah memahami pautan grafik serta ilustrasi berbanding teks panjang.",
      },
      {
        id: "f5-3.3.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah tujuan utama penggunaan teknik *drop shadow*, ruang putih (*white space*) dan tulisan tebal (*bold*) dalam sesuatu halaman web?",
        options: [
          {
            id: "a",
            text: "Memberi **penekanan** supaya perhatian pengguna tertumpu pada maklumat yang paling penting.",
          },
          {
            id: "b",
            text: "Menjimatkan ruang supaya lebih banyak kandungan dapat dimuatkan ke dalam satu halaman web.",
          },
          {
            id: "c",
            text: "Menghias setiap bahagian halaman secara sama rata supaya tiada elemen yang lebih menonjol daripada elemen lain.",
            misconception: "mc-f5-3c-emphasis-contrast",
          },
          {
            id: "d",
            text: "Mempercepat masa memuatkan halaman kerana teks tebal dan bayang memerlukan lebih sedikit data.",
          },
        ],
        answer: "a",
        explanation:
          "Menurut buku teks (hlm. 277), *drop shadow*, tekstur/cahaya, ruang putih serta pemformatan `bold`/`italic`/warna/`border` merupakan teknik di bawah prinsip **Penekanan Maklumat**.",
      },
      {
        id: "f5-3.3.1-q11",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap pernyataan kepada istilah **Prinsip** atau **Reka bentuk** mengikut maksudnya.",
        buckets: [
          { id: "pr", label: "Prinsip" },
          { id: "rb", label: "Reka bentuk" },
        ],
        cards: [
          { id: "c1", text: "Asas yang menjadi dasar kepada pembinaan sesuatu benda", bucket: "pr" },
          { id: "c2", text: "Struktur dalam proses pembinaan sesuatu perkara", bucket: "rb" },
          { id: "c3", text: "Dasar yang dipegang semasa sesuatu perkara dikembangkan", bucket: "pr" },
          { id: "c4", text: "Susunan ruang tamu, dapur dan bilik tidur semasa merancang sebuah rumah", bucket: "rb" },
        ],
        explanation: "**Prinsip** ialah asas yang menjadi dasar kepada perkembangan atau pembinaan sesuatu benda. **Reka bentuk** ialah susunan atau struktur dalam proses pembinaan sesuatu perkara.",
      },
      {
        id: "f5-3.3.1-q12",
        kind: "sort",
        skill: "recall",
        prompt: "Asingkan perkara berikut kepada **prinsip asas reka bentuk laman web** atau **bukan prinsip asas**.",
        buckets: [
          { id: "ya", label: "Prinsip asas reka bentuk" },
          { id: "bk", label: "Bukan prinsip asas" },
        ],
        cards: [
          { id: "c1", text: "Jenis persekitaran web yang dibina", bucket: "ya" },
          { id: "c2", text: "Perbezaan elemen dalam web", bucket: "ya" },
          { id: "c3", text: "Penekanan maklumat dalam web", bucket: "ya" },
          { id: "c4", text: "Typography", bucket: "ya" },
          { id: "c5", text: "Warna dan grafik", bucket: "ya" },
          { id: "c6", text: "Navigasi", bucket: "ya" },
          { id: "c7", text: "Keseimbangan visual", bucket: "ya" },
          { id: "c8", text: "Pengesahan data borang", bucket: "bk" },
          { id: "c9", text: "Sambungan ke komputer pelayan", bucket: "bk" },
          { id: "c10", text: "Penghapusan rekod pengguna", bucket: "bk" },
        ],
        explanation: "Tujuh prinsip asas ialah jenis persekitaran web, perbezaan elemen, penekanan maklumat, typography, warna dan grafik, navigasi serta keseimbangan visual. Tiga perkara yang lain ialah kerja mengatur cara laman web interaktif.",
      },
      {
        id: "f5-3.3.1-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Laman web sebuah kedai kelihatan kemas pada monitor 19 inci, tetapi separuh kandungannya terpotong pada telefon 5 inci. Apakah yang perlu dilakukan oleh pereka web?",
        options: [
          { id: "a", text: "Meminta semua pelanggan membuka laman web itu pada monitor 19 inci." },
          { id: "b", text: "Menjadikan paparan fleksibel mengikut saiz skrin." },
          { id: "c", text: "Mengurangkan bilangan warna supaya kandungan muat pada telefon." },
          { id: "d", text: "Menetapkan satu pelayar sahaja supaya ukuran skrin semua peranti sama." },
        ],
        answer: "b",
        explanation: "Pengguna memakai skrin yang berbeza saiz, maka paparan laman web perlu fleksibel. Pereka tidak boleh mengharapkan semua orang menggunakan skrin yang sama.",
      },
      {
        id: "f5-3.3.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Halaman utama mempunyai empat butang kelabu yang sama saiz. Pereka mahu butang **Daftar** paling menonjol. Perubahan manakah paling berkesan?",
        options: [
          { id: "a", text: "Menukar keempat-empat butang kepada jingga terang yang sama." },
          { id: "b", text: "Membesarkan keempat-empat butang kepada satu saiz yang sama." },
          { id: "c", text: "Menukar butang Daftar kepada warna yang senada dengan latar belakang.", misconception: "mc-f5-3c-emphasis-contrast" },
          { id: "d", text: "Menukar butang Daftar sahaja kepada jingga terang." },
        ],
        answer: "d",
        explanation: "Semakin besar perbezaan suatu elemen dengan elemen lain di sekitarnya, semakin menonjol elemen itu. Jika semua butang ditukar serentak, tiada butang yang berbeza.",
      },
      {
        id: "f5-3.3.1-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Laman web sebuah kelab menggunakan warna hijau dan logo burung kelab itu pada semua halaman. Apakah yang ditonjolkan melalui pilihan warna dan grafik ini?",
        options: [
          { id: "a", text: "Imej dan identiti laman web" },
          { id: "b", text: "Kedudukan semasa pelawat dalam laman web" },
          { id: "c", text: "Kelajuan capaian Internet pelawat" },
          { id: "d", text: "Versi pelayar yang digunakan oleh pelawat" },
        ],
        answer: "a",
        explanation: "Warna dan grafik yang dipilih dengan bijak menonjolkan imej dan identiti sesebuah laman web. Kedudukan semasa pelawat pula ditunjukkan oleh navigasi.",
      },
      {
        id: "f5-3.3.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Kelajuan capaian Internet pengguna perlu diambil kira semasa mereka bentuk laman web. Laman web manakah yang paling memerlukan capaian yang laju?",
        options: [
          { id: "a", text: "Laman berita yang memaparkan artikel harian" },
          { id: "b", text: "Halaman alamat dan nombor telefon sekolah" },
          { id: "c", text: "Permainan dalam talian" },
          { id: "d", text: "Senarai buku teks bagi setiap tingkatan" },
        ],
        answer: "c",
        explanation: "Laman web hiburan seperti permainan dalam talian memerlukan capaian yang lebih laju daripada laman web sumber maklumat seperti berita.",
      },
    ],
  },

  // =========================================================================
  // 2. f5-3.3.2 — Mereka Bentuk Kerangka Aplikasi Laman Web
  // game: "rank-order", draw: 8, 5 order + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.3.2",
    code: "3.3.2",
    title: "Designing a Web Application Framework (Mereka Bentuk Kerangka Aplikasi Laman Web)",
    titleMs: "Mereka Bentuk Kerangka Aplikasi Laman Web",
    game: "rank-order",
    objective:
      "Menyusun empat proses mereka bentuk kerangka aplikasi laman web merangkumi penstrukturan kandungan, penstrukturan halaman, reka bentuk antara muka (wireframe) dan reka bentuk navigasi.",
    draw: 8,
    items: [
      {
        id: "f5-3.3.2-q01",
        kind: "order",
        skill: "recall",
        prompt:
          "Berdasarkan Rajah 3.3.13 (hlm. 283), susun **empat proses utama** mereka bentuk kerangka aplikasi laman web mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Penstrukturan kandungan / maklumat" },
          { id: "s2", text: "Penstrukturan halaman" },
          { id: "s3", text: "Reka bentuk antara muka (wireframe / rangka wayar)" },
          { id: "s4", text: "Reka bentuk navigasi" },
        ],
        misconception: "mc-f5-3c-framework-order",
        explanation:
          "Reka bentuk kerangka aplikasi bermula dengan penstrukturan kandungan/maklumat, diikuti penstrukturan halaman (site diagram), reka bentuk antara muka (wireframe), dan akhirnya reka bentuk navigasi.",
      },
      {
        id: "f5-3.3.2-q02",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun langkah melaksanakan fasa **Penstrukturan Kandungan / Maklumat** (hlm. 284–285) dari awal hingga akhir.",
        steps: [
          {
            id: "s1",
            text: "Mengumpul input dan keperluan sasaran pengguna melalui temu bual, kaji selidik atau tinjauan",
          },
          {
            id: "s2",
            text: "Membentuk inventori maklumat dan fungsi laman web (contohnya fungsi zoom in dan shopping cart)",
          },
          {
            id: "s3",
            text: "Mengelaskan maklumat mengikut skema yang sesuai (abjad, kronologi, kategori, hierarki, spatial atau magnitud)",
          },
        ],
        misconception: "mc-f5-3c-framework-order",
        explanation:
          "Pembangun mengumpul input pengguna terlebih dahulu, menyenaraikan kesemua kandungan/fungsi dalam inventori maklumat, kemudian mengelaskan maklumat mengikut skema Jadual 3.3.1.",
      },
      {
        id: "f5-3.3.2-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun jejak navigasi **breadcrumbs** dari halaman paling umum (induk) ke halaman paling khusus bagi seorang murid yang sedang membuka nota CSS.",
        steps: [
          { id: "s1", text: "Laman Utama" },
          { id: "s2", text: "Tingkatan 5" },
          { id: "s3", text: "Bab 3: Pengaturcaraan Web" },
          { id: "s4", text: "3.3.4 Cascading Style Sheets (CSS)" },
        ],
        misconception: "mc-f5-3c-page-structure-type",
        explanation:
          "Navigasi *breadcrumbs* memaparkan laluan hierarki lokasi semasa pengguna bermula daripada Laman Utama di sebelah kiri hingga halaman semasa paling khusus di sebelah kanan.",
      },
      {
        id: "f5-3.3.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Dalam lakaran **wireframe** (skema halaman) sebuah portal e-dagang, susun blok susun atur menegak halaman daripada bahagian paling atas ke bahagian paling bawah.",
        steps: [
          { id: "s1", text: "Pengepala (Header): logo laman web dan kotak carian utama" },
          { id: "s2", text: "Bar Navigasi Utama: pautan kategori produk dan ikon troli belian" },
          { id: "s3", text: "Ruang Kandungan Utama: grid gambar produk, harga dan butang beli" },
          { id: "s4", text: "Pengaki (Footer): maklumat hak cipta, hubungi kami dan peta tapak (sitemap)" },
        ],
        misconception: "mc-f5-3c-framework-order",
        explanation:
          "Lakaran *wireframe* merancang kedudukan blok antara muka secara menegak bermula dengan pengepala (header) dan bar navigasi di atas, kandungan utama di tengah, serta pengaki (footer) di bawah.",
      },
      {
        id: "f5-3.3.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran halaman berstruktur **Jujukan** bagi modul tutorial dalam talian yang wajib diikuti langkah demi langkah.",
        steps: [
          { id: "s1", text: "Halaman 1: Pengenalan & Objektif Modul" },
          { id: "s2", text: "Halaman 2: Nota Konsep & Contoh Kod" },
          { id: "s3", text: "Halaman 3: Latihan Praktikal Interaktif" },
          { id: "s4", text: "Halaman 4: Kuiz Penilaian & Sijil Tamat" },
        ],
        misconception: "mc-f5-3c-page-structure-type",
        explanation:
          "Penstrukturan halaman secara **jujukan** menyusun halaman dalam satu barisan kronologi atau penceritaan linear dari langkah pertama hingga langkah terakhir.",
      },
      {
        id: "f5-3.3.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan Jadual 3.3.1 (hlm. 285), skema pengelasan maklumat manakah paling sesuai digunakan untuk menyusun direktori cawangan pejabat pos mengikut negeri dan daerah di atas peta Malaysia?",
        options: [
          {
            id: "a",
            text: "Pengelasan *Spatial* (Geografi)",
          },
          {
            id: "b",
            text: "Pengelasan Kronologi",
            misconception: "mc-f5-3c-framework-order",
          },
          {
            id: "c",
            text: "Pengelasan Urutan Magnitud",
            misconception: "mc-f5-3c-framework-order",
          },
          {
            id: "d",
            text: "Pengelasan Rawak Tanpa Kategori",
            misconception: "mc-f5-3c-framework-order",
          },
        ],
        answer: "a",
        explanation:
          "Dalam Jadual 3.3.1, pengelasan *spatial* atau geografi menyusun maklumat berdasarkan lokasi fizikal, ruang atau wilayah seperti negeri dan daerah.",
      },
      {
        id: "f5-3.3.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah jenis penstrukturan halaman yang bermula daripada satu halaman utama (induk) di puncak lalu bercabang kepada kategori dan subhalaman di bawahnya?",
        options: [
          {
            id: "a",
            text: "Struktur Hierarki",
          },
          {
            id: "b",
            text: "Struktur Jujukan",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "c",
            text: "Struktur Baris Tunggal",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "d",
            text: "Struktur Gelung Tanpa Henti",
            misconception: "mc-f5-3c-page-structure-type",
          },
        ],
        answer: "a",
        explanation:
          "Struktur **hierarki** (pokok) menghubungkan Laman Utama di aras teratas kepada halaman-halaman kategori dan subkategori dalam gambar rajah tapak (*site diagram*).",
      },
      {
        id: "f5-3.3.2-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah fungsi lakaran **wireframe** (rangka wayar / skema halaman) semasa fasa reka bentuk antara muka aplikasi web?",
        options: [
          {
            id: "a",
            text: "Melakar susun atur kedudukan tajuk, navigasi, imej dan kandungan halaman sebelum pengekodan sebenar dimulakan.",
          },
          {
            id: "b",
            text: "Menguji kelajuan paparan halaman web yang telah siap dibangunkan pada pelayan Apache.",
          },
          {
            id: "c",
            text: "Menghasilkan reka bentuk akhir lengkap dengan warna, fon dan imej sebenar yang terus dijadikan kod CSS.",
          },
          {
            id: "d",
            text: "Menyenaraikan semua pautan halaman dalam tapak web supaya pengguna dapat mencarinya dengan cepat.",
          },
        ],
        answer: "a",
        explanation:
          "*Wireframe* ialah lakaran rangka visual (skema halaman) yang menunjukkan peletakan komponen antara muka laman web tanpa gangguan kod atau grafik akhir yang kompleks.",
      },
      {
        id: "f5-3.3.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan fungsi antara komponen navigasi **breadcrumbs** dengan **peta tapak (sitemap)**?",
        options: [
          {
            id: "a",
            text: "*Breadcrumbs* menunjukkan laluan ke halaman semasa, manakala *sitemap* menyenaraikan pautan laman web yang berkaitan.",
          },
          {
            id: "b",
            text: "*Breadcrumbs* hanya berfungsi pada pelayan PHP, manakala *sitemap* hanya berfungsi dalam JavaScript.",
          },
          {
            id: "c",
            text: "*Breadcrumbs* menyenaraikan pautan laman web yang berkaitan, manakala *sitemap* menunjukkan laluan pengguna ke halaman semasa.",
            misconception: "mc-f5-3c-page-structure-type",
          },
          {
            id: "d",
            text: "Kedua-duanya berfungsi sama, iaitu menyenaraikan pautan menu utama di bahagian atas setiap halaman.",
          },
        ],
        answer: "a",
        explanation:
          "*Breadcrumbs* membantu pengguna mengetahui kedudukan semasa mereka dalam hierarki laman (contohnya `Utama > Produk > Buku`), manakala *sitemap* menyenaraikan pautan laman web yang berkaitan untuk dilayari oleh pengguna (hlm. 289).",
      },
      {
        id: "f5-3.3.2-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sebuah laman berita menyusun arkib artikelnya mengikut tarikh penerbitan dari Januari hingga Disember. Berdasarkan Jadual 3.3.1, apakah skema pengelasan maklumat yang digunakan?",
        options: [
          { id: "a", text: "Kronologi" },
          { id: "b", text: "Turutan Abjad", misconception: "mc-f5-3c-framework-order" },
          { id: "c", text: "Spatial / Geografi", misconception: "mc-f5-3c-framework-order" },
          { id: "d", text: "Urutan Magnitud", misconception: "mc-f5-3c-framework-order" },
        ],
        answer: "a",
        explanation:
          "Penyusunan maklumat mengikut urutan masa atau tarikh peristiwa (seperti arkib berita dan garis masa sejarah) dikenali sebagai pengelasan **kronologi**.",
      },
      {
        id: "f5-3.3.2-q11",
        kind: "order",
        skill: "apply",
        prompt: "Sebuah kedai mengelaskan maklumat jualan **mengikut turutan abjad** nama pengguna. Susun rekod jualan berikut dari atas ke bawah.",
        steps: [
          { id: "s1", text: "Aiman: 9 Mac, RM75" },
          { id: "s2", text: "Devi: 2 Januari, RM310" },
          { id: "s3", text: "Mei Ling: 20 Mei, RM18" },
          { id: "s4", text: "Zaki: 14 Februari, RM140" },
        ],
        explanation: "Turutan abjad melihat huruf pertama nama pengguna: A, D, M, Z. Tarikh dan jumlah jualan tidak digunakan kerana itu ialah kaedah kronologi dan urutan magnitud.",
      },
      {
        id: "f5-3.3.2-q12",
        kind: "order",
        skill: "apply",
        prompt: "Susun jumlah jualan produk berikut apabila maklumat dikelaskan **mengikut urutan magnitud**, daripada jumlah kecil kepada jumlah besar.",
        steps: [
          { id: "s1", text: "Topi: RM15" },
          { id: "s2", text: "Beg galas: RM85" },
          { id: "s3", text: "Raket: RM240" },
          { id: "s4", text: "Kasut sukan: RM610" },
        ],
        explanation: "Urutan magnitud bermula daripada jumlah jualan yang kecil kepada jumlah jualan yang besar, iaitu RM15, RM85, RM240 dan RM610. Nama produk tidak mempengaruhi susunan.",
      },
      {
        id: "f5-3.3.2-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Kedai P mengelaskan jualannya kepada pakaian, kasut dan beg. Kedai Q membahagikan baju muslimah kepada subkategori blaus dan kurung moden. Apakah kaedah pengelasan yang digunakan oleh setiap kedai?",
        options: [
          { id: "a", text: "P: kategori, Q: hierarki" },
          { id: "b", text: "P: hierarki, Q: kategori" },
          { id: "c", text: "P: kategori, Q: spatial" },
          { id: "d", text: "P: kronologi, Q: hierarki" },
        ],
        answer: "a",
        explanation: "Kedai P menggunakan kategori atau jenis produk sahaja. Kedai Q menggunakan hierarki kerana satu jenis dipecahkan lagi kepada subkategori di bawahnya.",
      },
      {
        id: "f5-3.3.2-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam sebuah **gambar rajah tapak** (*site diagram*), kotak bertulis Produk disambungkan dengan anak panah kepada kotak bertulis Tempahan. Apakah maksudnya?",
        options: [
          { id: "a", text: "Produk dan Tempahan ialah dua imej pada halaman yang sama." },
          { id: "b", text: "Rekod dalam Produk disalin ke jadual Tempahan di pangkalan data." },
          { id: "c", text: "Produk dan Tempahan ialah laman web yang berhubung." },
          { id: "d", text: "Setiap kotak ialah pautan dan anak panah ialah laman web yang dibuka." },
        ],
        answer: "c",
        explanation: "Dalam gambar rajah tapak, kotak mewakili setiap laman web, manakala garis atau anak panah mewakili hubungan antara laman web.",
      },
      {
        id: "f5-3.3.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Tiga laman web mempunyai ciri berikut:\nX: menceritakan kisah seorang penjelajah dari awal hingga akhir\nY: laman komersial dengan maklumat padat dan banyak fungsi\nZ: laman pertama memaparkan beberapa kategori untuk dipilih\nApakah gaya penstrukturan halaman yang sesuai bagi setiap satu?",
        options: [
          { id: "a", text: "X hierarki, Y kompleks, Z jujukan", misconception: "mc-f5-3c-page-structure-type" },
          { id: "b", text: "X kompleks, Y jujukan, Z hierarki", misconception: "mc-f5-3c-page-structure-type" },
          { id: "c", text: "X jujukan, Y hierarki, Z kompleks", misconception: "mc-f5-3c-page-structure-type" },
          { id: "d", text: "X jujukan, Y kompleks, Z hierarki" },
        ],
        answer: "d",
        explanation: "Jujukan sesuai bagi penceritaan atau maklumat kronologi, kompleks bagi laman komersial yang padat, dan hierarki bermula daripada laman pertama yang memaparkan kategori.",
      },
      {
        id: "f5-3.3.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Selepas halaman distrukturkan, satu pasukan beralih kepada **reka bentuk antara muka**. Apakah yang ditentukan pada peringkat ini?",
        options: [
          { id: "a", text: "Senarai semua maklumat yang bakal dimasukkan ke dalam laman web", misconception: "mc-f5-3c-framework-order" },
          { id: "b", text: "Cara struktur laman web digambarkan kepada pengguna" },
          { id: "c", text: "Bilangan kategori bagi maklumat yang telah disenaraikan dalam inventori", misconception: "mc-f5-3c-framework-order" },
          { id: "d", text: "Soalan temu bual untuk mendapatkan input daripada pengguna" },
        ],
        answer: "b",
        explanation: "Reka bentuk antara muka menentukan bagaimana struktur laman web digambarkan dan bagaimana pengguna mencapai maklumat. Senarai maklumat, kategori dan temu bual ialah kerja penstrukturan kandungan yang dibuat lebih awal.",
      },
      {
        id: "f5-3.3.2-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "**Navigasi web** ialah proses menghubungkan teks, rajah, audio dan video dalam laman web. Apakah yang digunakan untuk menghubungkan objek-objek ini?",
        options: [
          { id: "a", text: "Gambar rajah tapak atau carta alir" },
          { id: "b", text: "Borang kaji selidik atau temu bual" },
          { id: "c", text: "Helaian gaya luar atau helaian gaya dalaman" },
          { id: "d", text: "Pautan hiperteks atau hipermedia" },
        ],
        answer: "d",
        explanation: "Objek dalam laman web dihubungkan antara satu sama lain dengan pautan hiperteks atau hipermedia. Gambar rajah tapak hanya menggambarkan hubungan itu semasa perancangan.",
      },
      {
        id: "f5-3.3.2-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Pelawat laman web sebuah muzium mahu tahu halaman yang sedang dibukanya dan bahagian lain yang boleh diterokai. Mengapakah **navigasi** dapat membantunya?",
        options: [
          { id: "a", text: "Navigasi mempercepat capaian Internet dan mengecilkan fail imej." },
          { id: "b", text: "Navigasi menunjukkan kedudukan semasa dan pilihan yang ada." },
          { id: "c", text: "Navigasi menyemak data borang dan menyimpannya di pangkalan data." },
          { id: "d", text: "Navigasi menukar warna latar belakang dan fon mengikut pelawat." },
        ],
        answer: "b",
        explanation: "Navigasi mempunyai dua fungsi, iaitu membantu pelawat mengetahui kedudukan semasa mereka dan memandu mereka tentang pilihan yang disediakan.",
      },
      {
        id: "f5-3.3.2-q19",
        kind: "mcq",
        skill: "recall",
        prompt: "Teknik navigasi manakah yang menyusun pilihan untuk pengguna secara menegak atau mendatar, dan pernah digunakan oleh Google.com?",
        options: [
          { id: "a", text: "Breadcrumbs" },
          { id: "b", text: "Peta tapak" },
          { id: "c", text: "Toolbar" },
          { id: "d", text: "Menu drop-down" },
        ],
        answer: "c",
        explanation: "Toolbar menyusun pilihan yang ditawarkan kepada pengguna secara menegak atau mendatar. Breadcrumbs pula menunjukkan kedudukan semasa, bukan senarai pilihan.",
      },
      {
        id: "f5-3.3.2-q20",
        kind: "mcq",
        skill: "apply",
        prompt: "Laman web sekolah mempunyai satu baris yang sentiasa mengumpulkan pautan Utama, Guru, Murid dan Galeri secara mendatar. Apakah teknik navigasi ini?",
        options: [
          { id: "a", text: "Bar navigasi" },
          { id: "b", text: "Breadcrumbs" },
          { id: "c", text: "Peta tapak" },
          { id: "d", text: "Pautan menggunakan grafik" },
        ],
        answer: "a",
        explanation: "Bar navigasi mengumpulkan sekumpulan pautan pada satu laman web, sama ada secara mendatar atau menegak. Breadcrumbs hanya menunjukkan laluan ke halaman semasa.",
      },
      {
        id: "f5-3.3.2-q21",
        kind: "mcq",
        skill: "apply",
        prompt: "Semua pautan pada sebuah laman web menggunakan grafik. Laman itu kelihatan menarik tetapi lambat dimuat turun. Perubahan manakah dapat **mempercepat proses muat turun**?",
        options: [
          { id: "a", text: "Menambah ikon berwarna pada setiap pautan grafik." },
          { id: "b", text: "Menyusun semula pautan grafik daripada mendatar kepada menegak." },
          { id: "c", text: "Menukar pautan grafik kepada pautan teks." },
          { id: "d", text: "Membesarkan grafik supaya setiap pautan lebih mudah dilihat." },
        ],
        answer: "c",
        explanation: "Pautan grafik menjadikan laman web lebih menarik, tetapi pautan teks dapat mempercepat proses muat turun.",
      },
      {
        id: "f5-3.3.2-q22",
        kind: "mcq",
        skill: "apply",
        prompt: "Apabila pautan **Kelab** dipilih, senarai pautan Robotik, Catur dan Koir terbuka di bawahnya dalam satu kelompok. Apakah teknik navigasi ini?",
        options: [
          { id: "a", text: "Menu drop-down" },
          { id: "b", text: "Peta tapak" },
          { id: "c", text: "Breadcrumbs" },
          { id: "d", text: "Pautan menggunakan grafik" },
        ],
        answer: "a",
        explanation: "Menu drop-down menyenaraikan sekumpulan pautan dalam kelompok yang sama supaya pilihan dipaparkan dengan lebih tersusun.",
      },
      {
        id: "f5-3.3.2-q23",
        kind: "order",
        skill: "apply",
        prompt: "Sebuah kedai dalam talian menggunakan **penstrukturan hierarki**. Susun halamannya daripada aras paling atas hingga aras paling bawah.",
        steps: [
          { id: "s1", text: "Laman Utama yang memaparkan semua kategori" },
          { id: "s2", text: "Kategori Pakaian" },
          { id: "s3", text: "Subkategori Pakaian Wanita" },
          { id: "s4", text: "Halaman produk Blaus Batik" },
        ],
        misconception: "mc-f5-3c-page-structure-type",
        explanation: "Struktur hierarki bermula daripada laman pertama yang memaparkan pilihan kategori, kemudian bercabang kepada seksyen dan subseksyen yang semakin khusus.",
      },
    ],
  },

  // =========================================================================
  // 3. f5-3.3.3 — Membina Laman Web Mudah Menggunakan HTML
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items
  // =========================================================================
  {
    id: "f5-3.3.3",
    code: "3.3.3",
    title: "Building Simple Web Pages Using HTML (Membina Laman Web Mudah Menggunakan HTML)",
    titleMs: "Membina Laman Web Mudah Menggunakan HTML",
    game: "code-complete",
    objective:
      "Melengkapkan struktur asas dokumen HTML serta menggunakan tag heading, header, perenggan, baris baharu, imej, pautan dan bingkai dalaman (iframe).",
    draw: 9,
    items: [
      {
        id: "f5-3.3.3-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan tag HTML bagi tajuk utama (**heading peringkat paling besar dan paling penting**) pada halaman web (hlm. 292).",
        code: "<__>Selamat Datang ke Portal Sains Komputer</h1>",
        accept: ["h1", "H1"],
        placeholder: "Nama tag heading...",
        traps: [
          { answer: "h6", misconception: "mc-f5-3c-html-tags-empty" },
          { answer: "head", misconception: "mc-f5-3c-html-tags-empty" },
        ],
        explanation:
          "HTML menyediakan enam peringkat tajuk daripada `<h1>` (saiz paling besar/penting) hingga `<h6>` (saiz paling kecil).",
      },
      {
        id: "f5-3.3.3-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan tag elemen kosong (*empty element*) untuk membuat **pemisah baris baharu** (*line break*) di dalam perenggan HTML tanpa memulakan elemen `<p>` baharu.",
        code: "<p>Sekolah Menengah Kebangsaan Seri Indah,<__>43000 Kajang, Selangor.</p>",
        accept: ["br", "BR", "br/"],
        placeholder: "Tag baris baharu...",
        traps: [
          { answer: "/br", misconception: "mc-f5-3c-html-tags-empty" },
          { answer: "lb", misconception: "mc-f5-3c-html-tags-empty" },
        ],
        explanation:
          "Tag `<br>` ialah *empty element* (tiada tag penutup `</br>`) yang menurunkan teks berikutnya ke baris baharu.",
      },
      {
        id: "f5-3.3.3-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan contoh buku teks (hlm. 295), lengkapkan nama atribut pada tag `<img>` untuk menentukan lokasi fail gambar `logo.png`.",
        code: '<img ___="logo.png" style="width:128px;height:128px;">',
        accept: ["src", "SRC"],
        placeholder: "Atribut sumber imej...",
        traps: [
          { answer: "href", misconception: "mc-f5-3c-html-iframe-link" },
          { answer: "link", misconception: "mc-f5-3c-html-iframe-link" },
        ],
        explanation:
          "Tag `<img>` menggunakan atribut `src` (*source*) untuk merujuk alamat atau nama fail imej yang hendak dipaparkan.",
      },
      {
        id: "f5-3.3.3-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama atribut pada tag pautan hiperteks `<a>` untuk menghalakan pengguna ke halaman `kedua.html` apabila teks diklik.",
        code: '<a ____="kedua.html">Pergi ke Halaman Kedua</a>',
        accept: ["href", "HREF"],
        placeholder: "Atribut rujukan pautan...",
        traps: [
          { answer: "src", misconception: "mc-f5-3c-html-iframe-link" },
          { answer: "url", misconception: "mc-f5-3c-html-iframe-link" },
        ],
        explanation:
          "Elemen pautan `<a>` menggunakan atribut `href` (*hypertext reference*) untuk menetapkan destinasi URL atau fail HTML sasaran.",
      },
      {
        id: "f5-3.3.3-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan contoh bingkai dalaman dalam buku teks, lengkapkan nama tag HTML yang memaparkan dokumen `pertama.html` di dalam bingkai halaman semasa.",
        code: '<______ height="40%" width="100%" src="pertama.html"></iframe>',
        accept: ["iframe", "IFRAME"],
        placeholder: "Nama tag bingkai...",
        traps: [
          { answer: "frame", misconception: "mc-f5-3c-html-iframe-link" },
          { answer: "img", misconception: "mc-f5-3c-html-iframe-link" },
        ],
        explanation:
          "Elemen `<iframe src=\"pertama.html\"></iframe>` (*inline frame*) membenamkan dan memaparkan dokumen HTML lain di dalam ruang bingkai halaman web semasa.",
      },
      {
        id: "f5-3.3.3-q06",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan nama elemen semantik HTML5 (hlm. 293) yang berfungsi sebagai bekas pengenalan bagi memuatkan logo, tajuk laman atau pautan navigasi di bahagian atas dokumen.",
        code: "<______>\n  <h1>Kelab Sains Komputer</h1>\n</header>",
        accept: ["header", "HEADER"],
        placeholder: "Nama tag pengenalan...",
        traps: [
          { answer: "head", misconception: "mc-f5-3c-html-tags-empty" },
          { answer: "title", misconception: "mc-f5-3c-html-tags-empty" },
        ],
        explanation:
          "Elemen `<header>...</header>` berada di dalam `<body>` untuk menempatkan kandungan pengenalan halaman seperti logo, nama pengarang dan pautan navigasi (berbeza daripada `<head>` yang menyimpan metadata dokumen).",
      },
      {
        id: "f5-3.3.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara pasangan berikut, yang manakah merupakan **elemen kosong (*empty element*)** dalam HTML yang hanya mempunyai *start tag* tanpa *close tag*?",
        options: [
          { id: "a", text: "`<br>` dan `<img>`" },
          { id: "b", text: "`<h1>` dan `<p>`", misconception: "mc-f5-3c-html-tags-empty" },
          { id: "c", text: "`<html>` dan `<body>`", misconception: "mc-f5-3c-html-tags-empty" },
          { id: "d", text: "`<iframe>` dan `<header>`", misconception: "mc-f5-3c-html-tags-empty" },
        ],
        answer: "a",
        explanation:
          "Elemen kosong (*empty elements*) seperti `<br>`, `<img>` dan `<hr>` tidak membungkus kandungan teks dalaman, maka ia ditulis dengan *start tag* sahaja tanpa tag penutup.",
      },
      {
        id: "f5-3.3.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Di manakah teks yang ditulis di dalam elemen `<title>Portal Murid</title>` akan dipaparkan oleh pelayar web?",
        options: [
          {
            id: "a",
            text: "Pada bar tajuk atau tab tetingkap pelayar web.",
          },
          {
            id: "b",
            text: "Sebagai tajuk besar pada bahagian atas ruang kandungan `<body>` halaman.",
          },
          {
            id: "c",
            text: "Di dalam kotak popup `window.alert()` sebaik sahaja halaman dibuka.",
          },
          {
            id: "d",
            text: "Sebagai kapsyen di bawah setiap gambar `<img>` dalam halaman.",
          },
        ],
        answer: "a",
        explanation:
          "Tag `<title>` diletakkan di dalam `<head>` dan menentukan tajuk dokumen yang tertera pada bar tajuk atau tab pelayar web serta tajuk penanda buku (*bookmark*). Ia tidak dipaparkan di dalam ruang kandungan `<body>`; tajuk besar dalam kandungan ditulis dengan tag seperti `<h1>`.",
      },
      {
        id: "f5-3.3.3-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah hasil paparan kod HTML `<iframe height=\"40%\" width=\"100%\" src=\"jadual.html\"></iframe>`?",
        options: [
          {
            id: "a",
            text: "Memaparkan kandungan `jadual.html` dalam bingkai selebar 100% dan setinggi 40% di dalam halaman semasa.",
          },
          {
            id: "b",
            text: "Menukar keseluruhan tab pelayar kepada halaman `jadual.html` hanya selepas pengguna mengklik pada bingkai itu.",
            misconception: "mc-f5-3c-html-iframe-link",
          },
          {
            id: "c",
            text: "Memuat turun fail imej `jadual.html` tanpa memaparkannya.",
            misconception: "mc-f5-3c-html-iframe-link",
          },
          {
            id: "d",
            text: "Menyembunyikan fail `jadual.html` di dalam ruangan metadata `<head>`.",
          },
        ],
        answer: "a",
        explanation:
          "`<iframe>` mencipta bingkai dalaman pada halaman semasa dengan ukuran `width` dan `height` yang ditetapkan serta memuatkan dokumen sumber daripada atribut `src`.",
      },
      {
        id: "f5-3.3.3-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod HTML berikut untuk membentuk struktur asas dokumen laman web yang lengkap dan sah.",
        steps: [
          { id: "s1", text: "<html>" },
          { id: "s2", text: "  <head><title>Laman Pertama</title></head>" },
          { id: "s3", text: "  <body>" },
          { id: "s4", text: "    <h1>Selamat Pagi</h1>" },
          { id: "s5", text: "  </body>" },
          { id: "s6", text: "</html>" },
        ],
        misconception: "mc-f5-3c-html-tags-empty",
        explanation:
          "Dokumen HTML dibuka dengan `<html>`, diikuti bahagian metadata `<head>...</head>`, kemudian bahagian kandungan paparan `<body>...</body>`, dan ditutup dengan `</html>`.",
      },
      {
        id: "f5-3.3.3-q11",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun empat tag *heading* HTML berikut mengikut saiz paparan teks daripada **paling besar kepada paling kecil**.",
        steps: [
          { id: "s1", text: "<h1>Tajuk Utama</h1>" },
          { id: "s2", text: "<h2>Subtajuk Bahagian</h2>" },
          { id: "s3", text: "<h4>Subtajuk Kecil</h4>" },
          { id: "s4", text: "<h6>Catatan Tajuk Terkecil</h6>" },
        ],
        misconception: "mc-f5-3c-html-tags-empty",
        explanation:
          "Nombor peringkat *heading* HTML berkadar songsang dengan saiznya: `<h1>` paling besar dan utama, diikuti `<h2>`, `<h3>`, `<h4>`, `<h5>` dan `<h6>` paling kecil.",
      },
      {
        id: "f5-3.3.3-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Laman web manakah boleh dikelaskan sebagai **interaktif**?",
        options: [
          { id: "a", text: "Poster digital yang memaparkan tarikh dan tempat hari sukan sekolah." },
          { id: "b", text: "Permainan dam yang bertindak balas kepada setiap gerakan pemain." },
          { id: "c", text: "Senarai tetap nama guru yang dihubungkan dengan pautan teks sahaja." },
          { id: "d", text: "Halaman sejarah sekolah yang mempunyai banyak gambar lama berwarna." },
        ],
        answer: "b",
        explanation: "Laman web dikelaskan sebagai interaktif apabila mampu memberikan respons kepada tindakan pengguna. Halaman yang hanya dibaca bersifat statik walaupun bergambar.",
      },
      {
        id: "f5-3.3.3-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Rakan anda membuka satu dokumen dalam World Wide Web (WWW). Pernyataan manakah menerangkan dokumen itu dengan betul?",
        options: [
          { id: "a", text: "Pelayar web, iaitu program yang ditulis dalam HTML" },
          { id: "b", text: "Laman web, iaitu fail imej yang dilukis dalam CSS" },
          { id: "c", text: "Pangkalan data, iaitu fail teks yang ditulis dalam SQL" },
          { id: "d", text: "Laman web, iaitu fail teks yang ditulis dalam HTML" },
        ],
        answer: "d",
        explanation: "Setiap dokumen dalam WWW dikenali sebagai laman web. Setiap laman web ialah fail teks yang ditulis menggunakan HTML, dan pelayar web hanya memaparkannya.",
      },
      {
        id: "f5-3.3.3-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "HTML ialah sejenis **Markup Language**. Apakah yang dihuraikan oleh bahasa jenis ini?",
        options: [
          { id: "a", text: "Hubungan antara jadual dalam pangkalan data" },
          { id: "b", text: "Kandungan dan struktur dokumen" },
          { id: "c", text: "Langkah pengiraan yang dibuat oleh pelayan web" },
          { id: "d", text: "Kelajuan capaian Internet pengguna" },
        ],
        answer: "b",
        explanation: "Markup Language ialah bahasa yang menghuraikan kandungan dan struktur dokumen. Sebab itu HTML boleh dianggap sebagai rangka setiap laman web.",
      },
      {
        id: "f5-3.3.3-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Hakim mahu menaip tag HTML untuk laman web pertamanya. Program manakah boleh digunakan sebagai *HTML editor*?",
        options: [
          { id: "a", text: "Kalkulator" },
          { id: "b", text: "Media Player" },
          { id: "c", text: "MySQL" },
          { id: "d", text: "Notepad" },
        ],
        answer: "d",
        explanation: "Dokumen HTML ditulis menggunakan HTML editor. Text editor seperti Notepad ialah HTML editor yang biasa digunakan kerana tag HTML hanyalah teks.",
      },
      {
        id: "f5-3.3.3-q16",
        kind: "input",
        skill: "apply",
        prompt: "Baris HTML berikut dibuka dalam pelayar web. Taip teks yang akan dipaparkan sebagai kandungan laman web.",
        code: "<h2>Kelab Robotik</h2>",
        accept: ["Kelab Robotik"],
        placeholder: "Taip teks yang dipaparkan",
        explanation: "Kandungan yang dipaparkan berada di antara start tag `<h2>` dengan close tag `</h2>`. Tag itu sendiri tidak dipaparkan kepada pengguna.",
      },
      {
        id: "f5-3.3.3-q17",
        kind: "input",
        skill: "recall",
        prompt: "Lengkapkan nama elemen HTML yang menyusun teks dalam bentuk **perenggan**. Nama yang sama digunakan pada kedua-dua tempat kosong.",
        code: "<_>Sekolah kami mempunyai 12 buah kelab dan persatuan.</_>",
        accept: ["p", "<p>"],
        placeholder: "Nama elemen",
        explanation: "Elemen `<p>` (paragraph) menyusun teks dalam bentuk perenggan. Elemen `<br>` pula hanya memulakan baris baharu.",
      },
      {
        id: "f5-3.3.3-q18",
        kind: "input",
        skill: "apply",
        prompt: "Gambar `pantai.jpg` perlu dipaparkan dengan lebar 300 piksel dan tinggi 180 piksel. Lengkapkan perkataan yang tertinggal.",
        code: "<img src=\"pantai.jpg\"\nstyle=\"width:300px;______:180px;\">",
        accept: ["height"],
        placeholder: "Satu perkataan bahasa Inggeris",
        explanation: "`width` menetapkan lebar dan `height` menetapkan tinggi paparan grafik pada elemen `<img>`.",
      },
      {
        id: "f5-3.3.3-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Pada awal 1990-an, pengguna tidak dapat menempah tiket kapal terbang melalui laman web. Apakah puncanya?",
        options: [
          { id: "a", text: "Laman web pada masa itu belum mempunyai pautan teks antara dokumen." },
          { id: "b", text: "Laman web pada masa itu terlalu interaktif untuk pengguna biasa." },
          { id: "c", text: "Pengguna tidak dapat menghantar maklumat kepada pelayan." },
          { id: "d", text: "Pelayan pada masa itu memadamkan setiap dokumen selepas dibaca." },
        ],
        answer: "c",
        explanation: "Laman web awal hanyalah koleksi dokumen statik yang dihubungkan oleh pautan teks. Tiada ruang untuk pengguna menghantar maklumat kepada pelayan untuk diproses.",
      },
    ],
  },

  // =========================================================================
  // 4. f5-3.3.4 — Menggunakan Cascading Style Sheets (CSS)
  // game: "match-up", draw: 8, 5 match + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.3.4",
    code: "3.3.4",
    title: "Using Cascading Style Sheets — CSS (Menggunakan Cascading Style Sheets)",
    titleMs: "Menggunakan Cascading Style Sheets (CSS)",
    game: "match-up",
    objective:
      "Memadankan tiga kaedah penulisan CSS (External, Internal, Inline) serta sifat penggayaan teks, fon, latar belakang, jadual, sempadan dan kedudukan (position).",
    draw: 8,
    items: [
      {
        id: "f5-3.3.4-q01",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap kaedah penulisan CSS (hlm. 299–302) dengan sintaks atau ciri pelaksanaannya.",
        pairs: [
          {
            id: "p1",
            left: "External Style Sheet",
            right: 'Disimpan dalam fail `.css` berasingan dan dipautkan dengan `<link rel="stylesheet" type="text/css" href="style1.css">`',
          },
          {
            id: "p2",
            left: "Internal Style Sheet",
            right: "Ditulis di dalam pasangan tag `<style>...</style>` pada dokumen HTML yang sama",
          },
          {
            id: "p3",
            left: "Inline Style",
            right: 'Ditulis terus pada elemen HTML menggunakan atribut `style="..."` dan mempunyai keutamaan tertinggi',
          },
        ],
        explanation:
          "CSS boleh ditulis secara External (`<link ... href=\"style1.css\">`), Internal (`<style>...</style>`) atau Inline (`<h1 style=\"color: blue;\">`, yang mengatasi dua kaedah lain jika bertembung).",
      },
      {
        id: "f5-3.3.4-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan nilai sifat CSS `position` dengan kelakuan kedudukan elemen pada halaman web.",
        pairs: [
          {
            id: "p1",
            left: "position: static;",
            right: "Kedudukan lalai mengikut turutan aliran dokumen dan tidak dipengaruhi oleh sifat top/left",
          },
          {
            id: "p2",
            left: "position: fixed;",
            right: "Kekal pada kedudukan tetap dalam browser viewport walaupun halaman ditatal (scroll)",
          },
          {
            id: "p3",
            left: "position: relative;",
            right: "Berganjak daripada posisi asal/normal elemen tanpa menjejaskan ruang kotak elemen lain",
          },
          {
            id: "p4",
            left: "position: absolute;",
            right: "Kedudukan diukur terus relatif kepada titik asal (0,0) bekas induk atau dokumen",
          },
        ],
        explanation:
          "Empat mod kedudukan CSS dalam buku teks ialah `static` (lalai), `fixed` (kekal pada viewport semasa scroll), `relative` (anjakan dari kedudukan asal) dan `absolute` (diukur dari titik asal `(0,0)`).",
      },
      {
        id: "f5-3.3.4-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan sifat penggayaan teks dan fon CSS (hlm. 303–308) dengan kesan paparannya.",
        pairs: [
          {
            id: "p1",
            left: "text-align: center;",
            right: "Menjajarkan teks ke bahagian tengah secara mengufuk",
          },
          {
            id: "p2",
            left: "text-shadow: 2px 2px #000000;",
            right: "Menambah kesan bayang berwarna hitam pada aksara teks",
          },
          {
            id: "p3",
            left: 'font-family: "Arial Black";',
            right: "Menetapkan jenis muka taip aksara kepada Arial Black",
          },
          {
            id: "p4",
            left: "font-style: italic;",
            right: "Memaparkan tulisan dalam bentuk condong",
          },
        ],
        explanation:
          "Penggayaan *Text* menggunakan `color`, `text-align` dan `text-shadow`, manakala penggayaan *Font* menggunakan `font-family`, `font-size` dan `font-style`.",
      },
      {
        id: "f5-3.3.4-q04",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan sifat CSS latar belakang dan sempadan (*Borders*, hlm. 309–326) dengan fungsinya.",
        pairs: [
          {
            id: "p1",
            left: "background-color: lightgreen;",
            right: "Mewarnakan latar belakang elemen dengan warna hijau muda",
          },
          {
            id: "p2",
            left: 'background-image: url("gambar.jpg");',
            right: "Menetapkan fail imej sebagai latar belakang halaman atau elemen",
          },
          {
            id: "p3",
            left: "border-style: dashed;",
            right: "Melukis garisan sempadan berbentuk putus-putus",
          },
          {
            id: "p4",
            left: "border-width: 5px;",
            right: "Menetapkan ketebalan garisan sempadan sebanyak 5 piksel",
          },
        ],
        explanation:
          "Latar belakang digayakan dengan `background-color` atau `background-image: url(...)`, manakala sempadan digayakan dengan `border-style` (`solid`/`dashed`), `border-width` dan `border-color`.",
      },
      {
        id: "f5-3.3.4-q05",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan elemen HTML dan sifat CSS jadual (*Tables*, hlm. 313–324) dengan peranannya.",
        pairs: [
          {
            id: "p1",
            left: "<tr>, <th> dan <td>",
            right: "Membina baris jadual, sel pengepala jadual dan sel data jadual",
          },
          {
            id: "p2",
            left: "border-collapse: collapse;",
            right: "Menggabungkan garisan sempadan berkembar sel jadual menjadi satu garisan tunggal",
          },
          {
            id: "p3",
            left: "padding: 20px;",
            right: "Memberi ruang jarak dalaman antara kandungan teks sel dengan garisan sempadannya",
          },
        ],
        explanation:
          "Jadual HTML dibina menggunakan `<tr>`, `<th>` dan `<td>`, manakala CSS `border-collapse: collapse;` mencantumkan garisan sempadan sel dan `padding` menambah ruang dalaman sel. Nota: buku teks (hlm. 323) menyebut `padding` sebagai jarak di antara medan, tetapi ruang itu sebenarnya berada di dalam setiap sel.",
      },
      {
        id: "f5-3.3.4-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sebuah dokumen HTML memuatkan `style1.css` yang menetapkan `h1 { color: green; }`, mempunyai `<style> h1 { color: red; } </style>` di dalam `<head>`, dan menulis `<h1 style=\"color: blue;\">Tajuk</h1>` di dalam `<body>`. Apakah warna teks `Tajuk` yang dipaparkan oleh pelayar web?",
        options: [
          {
            id: "a",
            text: "Biru (`blue`), kerana *Inline Style* mempunyai keutamaan paling tinggi berbanding gaya lain.",
          },
          {
            id: "b",
            text: "Hijau (`green`), kerana *External Style Sheet* sentiasa mengatasi semua gaya lain.",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "c",
            text: "Merah (`red`), kerana *Internal Style Sheet* sentiasa mengatasi *Inline Style*.",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "d",
            text: "Hitam lalai, kerana percanggahan CSS membatalkan kesemua peraturan warna.",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
        ],
        answer: "a",
        explanation:
          "Mengikut aturan *cascading* CSS dalam buku teks (hlm. 302), **Inline Style** mempunyai keutamaan tertinggi berbanding Internal Style Sheet dan External Style Sheet. Apabila ketiga-tiga gaya menetapkan warna `<h1>` serentak, gaya *inline* `blue` yang digunakan.",
      },
      {
        id: "f5-3.3.4-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah sintaks HTML yang betul untuk memautkan fail CSS luaran bernama `gaya.css` ke dalam dokumen HTML?",
        options: [
          {
            id: "a",
            text: '`<link rel="stylesheet" type="text/css" href="gaya.css">`',
          },
          {
            id: "b",
            text: '`<style src="gaya.css"></style>`',
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "c",
            text: '`<css href="gaya.css"></css>`',
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "d",
            text: "`<script type=\"text/css\" rel=\"stylesheet\" src=\"gaya.css\"></script>`",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
        ],
        answer: "a",
        explanation:
          "Fail *External Style Sheet* dipanggil di dalam `<head>` menggunakan elemen `<link rel=\"stylesheet\" type=\"text/css\" href=\"gaya.css\">`.",
      },
      {
        id: "f5-3.3.4-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang pembangun mahu bar bantuan pelanggan sentiasa melekat di penjuru kanan bawah tetingkap pelayar walaupun pengguna menatal (*scroll*) halaman yang panjang ke bawah. Nilai `position` CSS manakah yang perlu digunakan?",
        options: [
          { id: "a", text: "`position: fixed;`" },
          { id: "b", text: "`position: static;`", misconception: "mc-f5-3c-css-position-modes" },
          { id: "c", text: "`position: relative;`", misconception: "mc-f5-3c-css-position-modes" },
          { id: "d", text: "`border-collapse: collapse;`" },
        ],
        answer: "a",
        explanation:
          "Nilai `position: fixed;` menambat elemen pada *browser viewport*, menjadikannya kekal di tempat yang sama walaupun halaman ditatal naik atau turun.",
      },
      {
        id: "f5-3.3.4-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan utama menggunakan **External Style Sheet** bagi sebuah tapak web sekolah yang mempunyai 30 halaman HTML?",
        options: [
          {
            id: "a",
            text: "Rupa kesemua 30 halaman dapat diubah dengan menyunting satu fail `.css` sahaja.",
          },
          {
            id: "b",
            text: "Setiap halaman dimuatkan tanpa pelayar perlu membaca sebarang fail lain selain fail HTML itu sendiri.",
          },
          {
            id: "c",
            text: "Ia mempunyai keutamaan yang mengatasi *Inline Style* pada setiap elemen.",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "d",
            text: "Ia menghapuskan keperluan menulis tag HTML seperti `<body>` dan `<p>`.",
          },
        ],
        answer: "a",
        explanation:
          "Dengan *External Style Sheet*, satu fail `.css` dikongsi oleh banyak halaman HTML, maka perubahan reka bentuk dan warna bagi kesemua 30 halaman dibuat sekali sahaja dalam fail itu, dan gaya seluruh laman web kekal seragam serta mudah diselenggara.",
      },
      {
        id: "f5-3.3.4-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Mengapakah garisan sempadan elemen tidak kelihatan jika seseorang hanya menulis `border-width: 5px; border-color: red;` tanpa menetapkan `border-style`?",
        options: [
          {
            id: "a",
            text: "Nilai lalai `border-style` ialah `none`, jadi jenis garisan seperti `solid` mesti dinyatakan.",
          },
          {
            id: "b",
            text: "Kerana `border-color` hanya menerima kod heksadesimal seperti `#FF0000`, bukan nama warna `red`.",
          },
          {
            id: "c",
            text: "Kerana `border-width` mesti ditulis dalam unit `%`, bukan `px`, sebelum dipaparkan.",
          },
          {
            id: "d",
            text: "Kerana sifat sempadan hanya dipaparkan pada elemen `<table>`, bukan pada elemen lain.",
          },
        ],
        answer: "a",
        explanation:
          "Sifat `border-style` (seperti `solid` atau `dashed`) mesti dinyatakan kerana nilai lalainya dalam CSS ialah `none`; tanpanya, `border-width` dan `border-color` tidak dilukis. Contoh buku teks (hlm. 324) menulis ketiga-tiga sifat itu bersama-sama. Tertib penulisan sifat-sifat ini di dalam peraturan CSS tidak penting.",
      },
      {
        id: "f5-3.3.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "HTML sudah menghasilkan struktur sebuah laman web. Mengapakah pembina laman web menambah **CSS** kepada HTML itu?",
        options: [
          { id: "a", text: "Untuk mengubah gaya dan persembahan laman web." },
          { id: "b", text: "Untuk menyimpan rekod pengguna di dalam pangkalan data." },
          { id: "c", text: "Untuk menyemak data borang sebelum dihantar ke pelayan." },
          { id: "d", text: "Untuk menggantikan semua tag HTML dalam dokumen itu." },
        ],
        answer: "a",
        explanation: "CSS ialah tambahan kepada HTML. HTML membina struktur, manakala CSS mengubah gaya dan menerangkan persembahan dokumen HTML itu.",
      },
      {
        id: "f5-3.3.4-q12",
        kind: "match",
        skill: "apply",
        prompt: "Satu petikan CSS ditambah pada `<h1>`. Padankan setiap petikan dengan perubahan yang dapat dilihat pada tajuk itu.",
        pairs: [
          { id: "p1", left: "color: green;", right: "Huruf tajuk menjadi hijau" },
          { id: "p2", left: "background-color: green;", right: "Kawasan di belakang huruf menjadi hijau" },
          { id: "p3", left: "font-size: 70px;", right: "Huruf tajuk menjadi lebih besar" },
          { id: "p4", left: "font-style: italic;", right: "Huruf tajuk menjadi condong" },
        ],
        explanation: "`color` menukar warna teks, manakala `background-color` menukar warna latar. `font-size` menetapkan saiz huruf dan `font-style` menetapkan stailnya.",
      },
      {
        id: "f5-3.3.4-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Gambar `bunga.jpg` yang bersaiz kecil dijadikan latar belakang sebuah halaman yang luas:\n`body { background-image: url(\"bunga.jpg\"); }`\nTiada penetapan lain dibuat. Apakah yang akan kelihatan?",
        options: [
          { id: "a", text: "Satu gambar bunga sahaja di tengah-tengah halaman." },
          { id: "b", text: "Gambar bunga diulang sehingga memenuhi halaman." },
          { id: "c", text: "Satu gambar bunga yang ditegangkan mengikut saiz halaman." },
          { id: "d", text: "Latar putih sahaja kerana gambar itu terlalu kecil." },
        ],
        answer: "b",
        explanation: "Secara lalai, gambar latar belakang akan diulang sehingga memenuhi keseluruhan dokumen HTML.",
      },
      {
        id: "f5-3.3.4-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Dokumen HTML disimpan di `E:/laman`, tetapi gambar `kelas.jpg` disimpan di `D:/foto`. CSS manakah menjadikan gambar itu latar belakang halaman?",
        options: [
          { id: "a", text: "`background-image: url(\"kelas.jpg\");`" },
          { id: "b", text: "`background-image: url(\"E:/laman/kelas.jpg\");`" },
          { id: "c", text: "`background-color: url(\"D:/foto/kelas.jpg\");`" },
          { id: "d", text: "`background-image: url(\"D:/foto/kelas.jpg\");`" },
        ],
        answer: "d",
        explanation: "Gambar yang disimpan di tempat lain perlu dicapai melalui path atau direktorinya, iaitu `D:/foto/kelas.jpg`. Nama fail sahaja hanya sesuai jika gambar berada di tempat yang sama dengan dokumen HTML.",
      },
      {
        id: "f5-3.3.4-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Jadual waktu pada laman web kelas dipaparkan tanpa garisan luar. CSS manakah menambah garisan luar setebal 1 piksel pada jadual itu?",
        options: [
          { id: "a", text: "`table { border: 1px solid; }`" },
          { id: "b", text: "`table { width: 1px solid; }`" },
          { id: "c", text: "`table { padding: 1px; }`" },
          { id: "d", text: "`td { text-align: solid 1px; }`" },
        ],
        answer: "a",
        explanation: "Sifat `border` menambah garisan luar pada table. Nilai `1px` ialah ketebalan garisan dan `solid` ialah jenis garisannya.",
      },
      {
        id: "f5-3.3.4-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah table perlu memenuhi separuh lebar dokumen HTML dan 30% daripada tingginya. Penetapan CSS manakah yang betul?",
        options: [
          { id: "a", text: "`width: 30%; height: 50%;`" },
          { id: "b", text: "`width: 50px; height: 30px;`" },
          { id: "c", text: "`width: 50%; height: 30%;`" },
          { id: "d", text: "`left: 50%; bottom: 30%;`" },
        ],
        answer: "c",
        explanation: "`width` menetapkan lebar dan `height` menetapkan tinggi table. Separuh lebar dokumen ialah 50%, bukan 50 piksel.",
      },
      {
        id: "f5-3.3.4-q17",
        kind: "match",
        skill: "apply",
        prompt: "Pereka mahu mengatur teks di dalam `table`. Padankan setiap kehendak dengan CSS yang sesuai.",
        pairs: [
          { id: "p1", left: "Harga rapat ke tepi kanan sel", right: "text-align: right;" },
          { id: "p2", left: "Nama barang bermula di tepi kiri sel", right: "text-align: left;" },
          { id: "p3", left: "Kod barang berada di tengah-tengah sel", right: "text-align: center;" },
          { id: "p4", left: "Huruf dalam sel menjadi merah", right: "color: red;" },
        ],
        explanation: "Jajaran teks di dalam table ada tiga bentuk, iaitu `left`, `center` dan `right`, dan ditetapkan dengan `text-align`. Warna huruf ditetapkan dengan `color`.",
      },
      {
        id: "f5-3.3.4-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Azlan mahu garisan biru mengelilingi setiap perenggan `<p>`, bukan table. Apakah yang perlu dilakukannya?",
        options: [
          { id: "a", text: "Menetapkan sifat `border` pada `p`." },
          { id: "b", text: "Menukar perenggan kepada table kerana hanya table ada border." },
          { id: "c", text: "Menetapkan `color: blue;` pada `p` sahaja." },
          { id: "d", text: "Menetapkan `background-color: blue;` pada `body`." },
        ],
        answer: "a",
        explanation: "Border boleh diberikan kepada perenggan dan heading, sama seperti table. `color` hanya menukar warna huruf dan tidak menghasilkan garisan.",
      },
      {
        id: "f5-3.3.4-q19",
        kind: "match",
        skill: "understand",
        prompt: "Kod berikut menetapkan kedudukan sebuah tajuk:\n`h1 { position: relative; width: 200px; height: 60px; left: 30px; }`\nPadankan setiap bahagian kod dengan komponen kedudukan yang ditetapkannya.",
        pairs: [
          { id: "p1", left: "h1", right: "Bekas (container)" },
          { id: "p2", left: "position: relative;", right: "Jenis kedudukan" },
          { id: "p3", left: "width: 200px;", right: "Lebar bekas" },
          { id: "p4", left: "height: 60px;", right: "Tinggi bekas" },
          { id: "p5", left: "left: 30px;", right: "Kedudukan dari kiri" },
        ],
        explanation: "Kedudukan ditetapkan melalui bekas, jenis kedudukan, lebar dan tinggi bekas, serta nilai `top`, `left`, `right` atau `bottom`.",
      },
    ],
  },

  // =========================================================================
  // 5. f5-3.3.5 — Membina Laman Web Pengguna Interaktif
  // game: "code-complete", draw: 9, 6 input + 3 mcq + 2 order = 11 items
  // =========================================================================
  {
    id: "f5-3.3.5",
    code: "3.3.5",
    title: "Building Interactive User Web Pages (Membina Laman Web Pengguna Interaktif)",
    titleMs: "Membina Laman Web Pengguna Interaktif",
    game: "code-complete",
    objective:
      "Melengkapkan kod JavaScript bagi pengesahan data borang, kawalan butang pilihan (radio dan checkbox) serta kotak popup (alert, confirm dan prompt).",
    draw: 9,
    items: [
      {
        id: "f5-3.3.5-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan contoh pengesahan data JavaScript dalam buku teks, lengkapkan fungsi terbina dalam yang menyemak sama ada nilai `teksnombor` **bukan sebuah nombor** (*Not-a-Number*).",
        code: 'if (_____(teksnombor)) {\n  window.alert("Sila masukkan nombor sahaja!");\n}',
        accept: ["isNaN"],
        placeholder: "Fungsi semakan bukan nombor...",
        traps: [
          { answer: "NaN", misconception: "mc-f5-3c-form-validation-js" },
          { answer: "isNumber", misconception: "mc-f5-3c-form-validation-js" },
        ],
        explanation:
          "Fungsi `isNaN(nilai)` memulangkan `true` apabila input yang dimasukkan bukan nombor yang sah, membolehkan skrip menolak input aksara pada medan angka.",
      },
      {
        id: "f5-3.3.5-q02",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan sifat DOM JavaScript untuk mengambil teks yang ditaip oleh pengguna di dalam kotak input `<input type=\"text\" id=\"n1\">`.",
        code: 'var teksnama = document.getElementById("n1")._____;',
        accept: ["value"],
        placeholder: "Sifat nilai input...",
        traps: [
          { answer: "innerHTML", misconception: "mc-f5-3c-form-validation-js" },
          { answer: "text", misconception: "mc-f5-3c-form-validation-js" },
        ],
        explanation:
          "Nilai semasa di dalam medan borang `<input>` dicapai melalui sifat `.value`, contohnya `document.getElementById(\"n1\").value`.",
      },
      {
        id: "f5-3.3.5-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nilai atribut `type` pada elemen `<input>` supaya pengguna **hanya boleh memilih satu** mod pengajian dalam kumpulan `name=\"mod\"` yang sama.",
        code: '<input type="_____" name="mod" id="sepenuh"> Sepenuh Masa\n<input type="radio" name="mod" id="separuh"> Separuh Masa',
        accept: ["radio", "RADIO"],
        placeholder: "Jenis butang pilihan tunggal...",
        traps: [
          { answer: "checkbox", misconception: "mc-f5-3c-radio-vs-checkbox" },
          { answer: "button", misconception: "mc-f5-3c-radio-vs-checkbox" },
        ],
        explanation:
          "Butang `<input type=\"radio\">` yang berkongsi atribut `name` yang sama membentuk satu kumpulan pilihan eksklusif di mana hanya satu pilihan boleh ditanda pada satu masa.",
      },
      {
        id: "f5-3.3.5-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan sifat Boolean JavaScript yang digunakan untuk menguji sama ada butang radio atau kotak semak telah **ditandakan** oleh pengguna.",
        code: 'if (document.getElementById("sepenuh")._______ == true) {\n  window.alert("Mod Sepenuh Masa dipilih");\n}',
        accept: ["checked"],
        placeholder: "Sifat status tandaan...",
        traps: [
          { answer: "selected", misconception: "mc-f5-3c-radio-vs-checkbox" },
          { answer: "value", misconception: "mc-f5-3c-form-validation-js" },
        ],
        explanation:
          "Sifat `.checked` bernilai `true` apabila elemen `radio` atau `checkbox` ditanda oleh pengguna, dan `false` jika tidak ditanda.",
      },
      {
        id: "f5-3.3.5-q05",
        kind: "input",
        skill: "recall",
        prompt:
          "Berdasarkan bahagian Kotak Popup dalam buku teks, lengkapkan kaedah `window` yang memaparkan kotak pengesahan dengan dua butang pilihan **OK** (`true`) dan **Cancel** (`false`).",
        code: 'var pasti = window._______("Adakah anda pasti mahu menghantar borang?");',
        accept: ["confirm"],
        placeholder: "Kaedah kotak pengesahan...",
        traps: [
          { answer: "alert", misconception: "mc-f5-3c-popup-boxes" },
          { answer: "prompt", misconception: "mc-f5-3c-popup-boxes" },
        ],
        explanation:
          "`window.confirm(\"...\")` memaparkan mesej bersama butang **OK** (memulangkan `true`) dan **Cancel** (memulangkan `false`).",
      },
      {
        id: "f5-3.3.5-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kaedah kotak popup JavaScript yang menyediakan satu medan teks untuk meminta pengguna menaip nama mereka sebelum dipaparkan melalui `.innerHTML`.",
        code: 'var nama = window.______("Sila masukkan nama anda:", "");',
        accept: ["prompt"],
        placeholder: "Kaedah kotak input popup...",
        traps: [
          { answer: "alert", misconception: "mc-f5-3c-popup-boxes" },
          { answer: "confirm", misconception: "mc-f5-3c-popup-boxes" },
        ],
        explanation:
          "`window.prompt(mesej, nilaiLalai)` meminta satu nilai input teks daripada pengguna dan memulangkan rentetan tersebut (atau `null` jika pengguna menekan Cancel).",
      },
      {
        id: "f5-3.3.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan utama antara elemen `<input type=\"radio\">` dengan `<input type=\"checkbox\">` dalam sebuah borang HTML?",
        options: [
          {
            id: "a",
            text: "`radio` (dengan `name` yang sama) membenarkan satu pilihan sahaja, manakala `checkbox` membenarkan beberapa pilihan serentak.",
          },
          {
            id: "b",
            text: "Butang `radio` membenarkan beberapa pilihan serentak, manakala `checkbox` menghadkan pengguna kepada satu pilihan sahaja.",
            misconception: "mc-f5-3c-radio-vs-checkbox",
          },
          {
            id: "c",
            text: "`checkbox` tidak boleh disemak menggunakan sifat `.checked` dalam JavaScript.",
            misconception: "mc-f5-3c-radio-vs-checkbox",
          },
          {
            id: "d",
            text: "`radio` menghantar data terus ke MySQL tanpa memerlukan elemen `<form>`.",
          },
        ],
        answer: "a",
        explanation:
          "Butang `radio` digunakan bagi pilihan tunggal eksklusif (contohnya Jantina atau Mod Pengajian), manakala `checkbox` digunakan apabila pengguna boleh menanda beberapa subjek atau hobi serentak.",
      },
      {
        id: "f5-3.3.5-q08",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah nilai yang dipulangkan oleh `window.prompt(\"Masukkan umur:\", \"\")` jika pengguna terus menekan butang **Cancel** tanpa memasukkan data?",
        options: [
          { id: "a", text: "`null`" },
          { id: "b", text: "`true`", misconception: "mc-f5-3c-popup-boxes" },
          { id: "c", text: "`0`", misconception: "mc-f5-3c-popup-boxes" },
          { id: "d", text: "`\"OK\"`", misconception: "mc-f5-3c-popup-boxes" },
        ],
        answer: "a",
        explanation:
          "Apabila pengguna membatalkan kotak `window.prompt()` dengan menekan **Cancel**, fungsi tersebut memulangkan nilai `null`, maka kod lazimnya menyemak `if (nama != null && nama != \"\")` sebelum memaparkan output.",
      },
      {
        id: "f5-3.3.5-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dua butang radio ditulis sebagai `<input type=\"radio\" name=\"pilihan1\"> Ya` dan `<input type=\"radio\" name=\"pilihan2\"> Tidak`. Mengapakah kedua-dua butang boleh ditanda serentak apabila diuji dalam pelayar?",
        options: [
          {
            id: "a",
            text: "Atribut `name` kedua-dua butang berbeza, jadi pelayar menganggapnya dua kumpulan berasingan.",
          },
          {
            id: "b",
            text: "Kerana butang `radio` hanya menjadi pilihan tunggal jika setiap butang diberikan atribut `id` yang sama.",
            misconception: "mc-f5-3c-radio-vs-checkbox",
          },
          {
            id: "c",
            text: "Kerana atribut `checked` belum ditetapkan pada salah satu butang tersebut.",
          },
          {
            id: "d",
            text: "Kerana atribut `value` belum diberikan kepada setiap butang radio.",
          },
        ],
        answer: "a",
        explanation:
          "Semua butang `radio` dalam satu kumpulan pilihan tunggal wajib berkongsi nilai atribut `name` yang sama (contohnya `name=\"pilihan\"`). Di sini `pilihan1` dan `pilihan2` berbeza, maka setiap butang menjadi kumpulannya sendiri. Atribut `id`, `checked` dan `value` tidak menentukan kumpulan.",
      },
      {
        id: "f5-3.3.5-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris fungsi JavaScript `semakBorang()` untuk mengesahkan medan nama (`n1`) tidak dibiarkan kosong dan medan umur (`u1`) hanya menerima nombor.",
        steps: [
          { id: "s1", text: "function semakBorang() {" },
          { id: "s2", text: '  var teksnama = document.getElementById("n1").value;' },
          { id: "s3", text: '  var teksnombor = document.getElementById("u1").value;' },
          { id: "s4", text: '  if (teksnama == "") { window.alert("Nama tidak boleh kosong!"); }' },
          { id: "s5", text: '  else if (isNaN(teksnombor)) { window.alert("Umur mestilah nombor!"); }' },
          { id: "s6", text: "}" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5", "s6"]],
        misconception: "mc-f5-3c-form-validation-js",
        explanation:
          "Fungsi pengesahan membaca `.value` daripada elemen DOM terlebih dahulu, menyemak medan kosong (`== \"\"`), kemudian menyemak sama ada input angka sah menggunakan `isNaN(...)`. Dua baris bacaan `.value` boleh ditulis dalam sebarang tertib asalkan kedua-duanya sebelum semakan `if`.",
      },
      {
        id: "f5-3.3.5-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan contoh `window.prompt()` dalam buku teks, susun langkah fungsi JavaScript untuk meminta nama pengguna dan memaparkan ucapan pada elemen `<p id=\"papar\"></p>`.",
        steps: [
          { id: "s1", text: 'var nama = window.prompt("Sila masukkan nama anda:", "");' },
          { id: "s2", text: 'if (nama != null && nama != "") {' },
          { id: "s3", text: '  document.getElementById("papar").innerHTML = "Selamat datang, " + nama;' },
          { id: "s4", text: "}" },
        ],
        misconception: "mc-f5-3c-popup-boxes",
        explanation:
          "Skrip memanggil `window.prompt()`, mengesahkan pengguna tidak menekan Cancel (`nama != null`) atau membiarkannya kosong, lalu menulis ucapan ke dalam `.innerHTML`.",
      },
      {
        id: "f5-3.3.5-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang menjadikan sesebuah halaman sebagai **laman web pengguna interaktif**?",
        options: [
          { id: "a", text: "Pengunjung dapat membaca kandungannya pada semua jenis skrin." },
          { id: "b", text: "Kandungannya mempunyai banyak warna, gambar dan jenis fon." },
          { id: "c", text: "Pengunjung dapat memberi input dan menerima tindak balas daripadanya." },
          { id: "d", text: "Kandungannya ditulis oleh lebih daripada seorang pereka web." },
        ],
        answer: "c",
        explanation: "Laman web pengguna interaktif membenarkan pengunjung berinteraksi dengan kandungan laman web. Rupa yang menarik sahaja tidak menjadikannya interaktif.",
      },
      {
        id: "f5-3.3.5-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Pasangan manakah kedua-duanya ialah **aktiviti interaktif** yang boleh dilakukan oleh pengunjung laman web?",
        options: [
          { id: "a", text: "Membaca artikel dan melihat gambar latar belakang" },
          { id: "b", text: "Memberikan komen dan melihat logo sekolah" },
          { id: "c", text: "Membaca perenggan dan menjawab kotak popup" },
          { id: "d", text: "Memberikan komen dan memilih butang pilihan" },
        ],
        answer: "d",
        explanation: "Memberikan komen, meninggalkan nombor telefon, mengesahkan data borang, membuat pilihan dan menjawab kotak popup ialah aktiviti interaktif. Membaca atau melihat sahaja bukan.",
      },
      {
        id: "f5-3.3.5-q14",
        kind: "input",
        skill: "apply",
        prompt: "Fungsi `kiraJumlah()` perlu dilaksanakan apabila butang diklik. Lengkapkan atribut yang tertinggal.",
        code: "<button type=\"button\" _______=\"kiraJumlah()\">Kira Jumlah</button>",
        accept: ["onclick", "onclick="],
        placeholder: "Nama atribut",
        explanation: "Atribut `onclick` memanggil fungsi JavaScript sebaik sahaja butang itu diklik oleh pengguna.",
      },
      {
        id: "f5-3.3.5-q15",
        kind: "input",
        skill: "apply",
        prompt: "Skrip menyemak butang radio **Besar** dengan `document.getElementById(\"besar\").checked`. Lengkapkan atribut yang memberikan nama unik kepada butang itu.",
        code: "<input type=\"radio\" name=\"saiz\" __=\"besar\">Besar",
        accept: ["id"],
        placeholder: "Nama atribut",
        explanation: "`id` ialah nama unik bagi setiap butang supaya skrip dapat mencapainya. `name` pula boleh sama untuk semua butang dalam satu kumpulan.",
      },
      {
        id: "f5-3.3.5-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah laman kedai memerlukan tiga kotak popup:\n1: meminta pelanggan menaip kod diskaun\n2: memberitahu pelanggan bahawa stok habis\n3: bertanya sama ada pelanggan pasti mahu membatalkan pesanan\nApakah jenis kotak yang sesuai mengikut turutan 1, 2, 3?",
        options: [
          { id: "a", text: "Confirm, Alert, Prompt", misconception: "mc-f5-3c-popup-boxes" },
          { id: "b", text: "Prompt, Alert, Confirm" },
          { id: "c", text: "Prompt, Confirm, Alert", misconception: "mc-f5-3c-popup-boxes" },
          { id: "d", text: "Alert, Prompt, Confirm", misconception: "mc-f5-3c-popup-boxes" },
        ],
        answer: "b",
        explanation: "Kotak Prompt menerima nilai yang ditaip, kotak Alert memberikan maklum balas, dan kotak Confirm meminta pengguna mengesahkan sesuatu.",
      },
      {
        id: "f5-3.3.5-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Pengguna menaip `27` dalam medan `n2`, kemudian klik butang yang memanggil fungsi berikut. Apakah yang berlaku?",
        code: "function semakNombor()\n{\n  var teksnombor;\n  teksnombor = document.getElementById(\"n2\").value;\n  if (isNaN(teksnombor))\n  {\n    window.alert(\"Bukan nombor\");\n  }\n}",
        options: [
          { id: "a", text: "Mesej Bukan nombor dipaparkan." },
          { id: "b", text: "Mesej 27 dipaparkan." },
          { id: "c", text: "Medan teks dikosongkan." },
          { id: "d", text: "Tiada mesej dipaparkan." },
        ],
        answer: "d",
        explanation: "`isNaN(\"27\")` bernilai false kerana 27 ialah nombor. Arahan di dalam `if` tidak dilaksanakan, maka tiada mesej dipaparkan.",
      },
      {
        id: "f5-3.3.5-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Borang mempunyai empat checkbox: Matematik, English, Sains dan Sejarah. Murid menanda Matematik dan Sejarah, kemudian klik butang yang menyenaraikan setiap checkbox dengan `checked` bernilai true ke dalam *text area*. Apakah kandungan *text area*?",
        options: [
          { id: "a", text: "Matematik sahaja", misconception: "mc-f5-3c-radio-vs-checkbox" },
          { id: "b", text: "Matematik, Sejarah" },
          { id: "c", text: "English, Sains" },
          { id: "d", text: "Matematik, English, Sains, Sejarah" },
        ],
        answer: "b",
        explanation: "Skrip memasukkan checkbox yang bertanda sahaja. Checkbox membenarkan lebih daripada satu pilihan, maka kedua-dua subjek yang ditanda disenaraikan.",
      },
      {
        id: "f5-3.3.5-q19",
        kind: "order",
        skill: "understand",
        prompt: "Pengguna menaip perkataan `lima` dalam medan Nombor Giliran. Susun perkara yang berlaku sehingga mesej ralat dipaparkan.",
        steps: [
          { id: "s1", text: "Pengguna mengklik butang Pengesahan Nombor Giliran." },
          { id: "s2", text: "`onclick` memanggil fungsi `semakNombor()`." },
          { id: "s3", text: "Nilai dalam medan teks dibaca dengan `getElementById`." },
          { id: "s4", text: "`isNaN` mendapati nilai itu bukan nombor." },
          { id: "s5", text: "Kotak popup alert memaparkan mesej ralat." },
        ],
        misconception: "mc-f5-3c-form-validation-js",
        explanation: "Klik butang memanggil fungsi melalui `onclick`. Fungsi itu membaca nilai medan, menyemaknya dengan `isNaN`, dan akhirnya memaparkan kotak alert.",
      },
    ],
  },

  // =========================================================================
  // 6. f5-3.3.6 — Membina Laman Web Pelayan untuk Mencapai dan Mengemas Kini Data
  // game: "parsons", draw: 8, 5 order + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.3.6",
    code: "3.3.6",
    title: "Server Web Pages to Access & Update Database Data (Mencapai dan Mengemas Kini Data Pangkalan Data)",
    titleMs: "Membina Laman Web Pelayan untuk Mencapai dan Mengemas Kini Data Pangkalan Data",
    game: "parsons",
    objective:
      "Menyusun aliran kod PHP & MySQL bagi memaparkan senarai rekod, menghantar kunci primer melalui URL GET, memuatkan borang kemas kini dan melaksanakan pertanyaan SQL UPDATE.",
    draw: 8,
    items: [
      {
        id: "f5-3.3.6-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan aliran kemas kini data dalam buku teks, susun perjalanan interaksi antara tiga fail PHP (`Senarai.php`, `Kemaskini.php`, `ProsesKemaskini.php`) dari awal hingga akhir.",
        steps: [
          {
            id: "s1",
            text: "Senarai.php memaparkan jadual semua rekod murid bersama pautan Kemaskini.php?nomurid=...",
          },
          {
            id: "s2",
            text: "Kemaskini.php membaca $_GET['nomurid'] dan melaksanakan SELECT * FROM MURID WHERE NOMURID = '$noP'",
          },
          {
            id: "s3",
            text: "Kemaskini.php memaparkan borang HTML (method=\"POST\") yang diisi nilai asal rekod murid",
          },
          {
            id: "s4",
            text: "ProsesKemaskini.php membaca $_POST, melaksanakan SQL UPDATE ... WHERE NOMURID='$nomurid', dan melencong semula ke Senarai.php",
          },
        ],
        misconception: "mc-f5-3c-php-update-flow",
        explanation:
          "`Senarai.php` menghantar ID rekod melalui parameter URL (`GET`) ke `Kemaskini.php` untuk dipaparkan dalam borang, manakala `ProsesKemaskini.php` menerima data borang (`POST`), menjalankan `UPDATE`, dan memanggil `header('location:Senarai.php');`.",
      },
      {
        id: "f5-3.3.6-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP di dalam `Kemaskini.php` untuk menyambung ke pangkalan data `dbPelajar` dan mencapai rekod murid yang dipilih.",
        steps: [
          { id: "s1", text: "$noP = $_GET['nomurid'];" },
          { id: "s2", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s3", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s4", text: '$hasil = mysqli_query($con, "SELECT * FROM MURID WHERE NOMURID = \'$noP\'");' },
          { id: "s5", text: "$row = mysqli_fetch_array($hasil);" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4", "s5"],
          ["s2", "s3", "s1", "s4", "s5"],
        ],
        misconception: "mc-f5-3c-php-update-flow",
        explanation:
          "`Kemaskini.php` mengambil parameter `$_GET['nomurid']`, membuka sambungan `mysqli_connect(\"localhost\", \"root\", \"\")`, memilih pangkalan data `mysqli_select_db($con, \"dbPelajar\")`, menjalankan pertanyaan `SELECT`, dan mengekstrak baris melalui `mysqli_fetch_array($hasil)`. Bacaan `$_GET['nomurid']` boleh dibuat sebelum, di antara atau selepas dua langkah sambungan, asalkan sebelum pertanyaan `SELECT` yang menggunakan `$noP`.",
      },
      {
        id: "f5-3.3.6-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP di dalam `ProsesKemaskini.php` untuk menyimpan perubahan maklumat murid dan kembali ke halaman senarai.",
        steps: [
          { id: "s1", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s2", text: 'mysqli_select_db($con, "dbPelajar");' },
          { id: "s3", text: "$nomurid = $_POST['nomurid']; $nama = $_POST['nama']; $kelas = $_POST['kelas'];" },
          {
            id: "s4",
            text: '$q = "UPDATE murid SET NAMA=\'$nama\', KELAS=\'$kelas\' WHERE NOMURID=\'$nomurid\'";',
          },
          { id: "s5", text: "mysqli_query($con, $q);" },
          { id: "s6", text: "header('location:Senarai.php');" },
        ],
        altOrders: [
          ["s1", "s3", "s2", "s4", "s5", "s6"],
          ["s1", "s3", "s4", "s2", "s5", "s6"],
          ["s3", "s1", "s2", "s4", "s5", "s6"],
          ["s3", "s1", "s4", "s2", "s5", "s6"],
          ["s3", "s4", "s1", "s2", "s5", "s6"],
        ],
        misconception: "mc-f5-3c-php-update-flow",
        explanation:
          "Selepas menyambung ke pangkalan data dan membaca nilai `$_POST`, skrip membina pernyataan `UPDATE ... SET ... WHERE ...`, melaksanakannya dengan `mysqli_query($con, $q)`, dan melencongkan pelayar melalui `header('location:Senarai.php');`. Bacaan `$_POST` dan pembinaan `$q` boleh dibuat sebelum atau di antara langkah sambungan, asalkan `$q` dibina selepas data dibaca dan sebelum `mysqli_query()`.",
      },
      {
        id: "f5-3.3.6-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun struktur elemen borang HTML di dalam `Kemaskini.php` supaya kunci primer `nomurid` turut dihantar secara tersembunyi ke `ProsesKemaskini.php`.",
        steps: [
          { id: "s1", text: '<form action="ProsesKemaskini.php" method="POST">' },
          { id: "s2", text: '  <input type="hidden" name="nomurid" value="<?php echo $row[\'NOMURID\']; ?>">' },
          {
            id: "s3",
            text: '  Nama: <input type="text" name="nama" value="<?php echo htmlspecialchars($row[\'NAMA\'], ENT_QUOTES); ?>">',
          },
          { id: "s4", text: '  <input type="submit" value="Simpan Kemas Kini">' },
          { id: "s5", text: "</form>" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"]],
        misconception: "mc-f5-3c-php-update-flow",
        explanation:
          "Medan `<input type=\"hidden\" name=\"nomurid\" ...>` memastikan kunci primer rekod dihantar bersama data `POST` ke `ProsesKemaskini.php` tanpa boleh diubah secara tidak sengaja oleh pengguna. Medan tersembunyi dan kotak teks `nama` boleh disusun dalam sebarang tertib di dalam `<form>`.",
      },
      {
        id: "f5-3.3.6-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod gelung `while` di dalam `Senarai.php` untuk memaparkan setiap baris rekod murid bersama pautan kemas kini.",
        steps: [
          { id: "s1", text: '$hasil = mysqli_query($con, "SELECT * FROM MURID");' },
          { id: "s2", text: "while ($row = mysqli_fetch_array($hasil)) {" },
          { id: "s3", text: '  echo "<tr><td>" . $row["NOMURID"] . "</td><td>" . $row["NAMA"] . "</td>";' },
          {
            id: "s4",
            text: '  echo "<td><a href=\'Kemaskini.php?nomurid=" . $row["NOMURID"] . "\'>Kemaskini</a></td></tr>";',
          },
          { id: "s5", text: "}" },
        ],
        misconception: "mc-f5-3c-php-update-flow",
        explanation:
          "Gelung `while ($row = mysqli_fetch_array($hasil))` membaca setiap rekod jadual `MURID` dan menjana pautan dinamik `Kemaskini.php?nomurid=...` bagi baris tersebut.",
      },
      {
        id: "f5-3.3.6-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Mengapakah buku teks menggunakan fungsi `htmlspecialchars($row['NAMA'], ENT_QUOTES)` apabila memaparkan nilai asal di dalam atribut `value=\"...\"` pada borang kemas kini?",
        options: [
          {
            id: "a",
            text: "Supaya tanda petikan dalam nama murid tidak menamatkan nilai atribut `value` lebih awal.",
          },
          {
            id: "b",
            text: "Untuk menukar semua huruf nama murid kepada huruf besar sebelum dipaparkan dalam kotak teks.",
          },
          {
            id: "c",
            text: "Untuk menyulitkan nama murid supaya tidak dapat dibaca oleh pengguna lain.",
          },
          {
            id: "d",
            text: "Kerana PHP tidak membenarkan `echo` digunakan di dalam atribut HTML tanpa fungsi ini.",
          },
        ],
        answer: "a",
        explanation:
          "`htmlspecialchars(..., ENT_QUOTES)` menukar `\"` kepada `&quot;` dan `'` kepada `&#039;`. Oleh itu, nama yang mengandungi tanda petikan tidak menamatkan nilai atribut `value` lebih awal, sama ada atribut itu ditulis dengan petikan berganda atau tunggal, dan nama dipaparkan penuh dalam kotak teks.",
      },
      {
        id: "f5-3.3.6-q07",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Merujuk Latihan Pengayaan 3 Soalan 5 (hlm. 358), apakah kesalahan pada baris sambungan `$con = mysqli_connect(\"root\", \"localhost\", \"\");`?",
        options: [
          {
            id: "a",
            text: "Argumen pertama dan kedua tertukar; `\"localhost\"` mesti ditulis sebelum `\"root\"`.",
          },
          {
            id: "b",
            text: "Pemboleh ubah PHP tidak boleh bermula dengan simbol `$`.",
            misconception: "mc-f5-3c-php-update-flow",
          },
          {
            id: "c",
            text: "Fungsi `mysqli_connect` memerlukan nama pangkalan data sebagai argumen pertama, bukan nama pelayan.",
            misconception: "mc-f5-3c-php-update-flow",
          },
          {
            id: "d",
            text: "Nama pelayan wajib ditulis dalam huruf besar `\"LOCALHOST_DB\"`.",
            misconception: "mc-f5-3c-php-update-flow",
          },
        ],
        answer: "a",
        explanation:
          "Sintaks `mysqli_connect(host, username, password)` memerlukan nama hos `\"localhost\"` sebagai argumen pertama dan nama pengguna `\"root\"` sebagai argumen kedua.",
      },
      {
        id: "f5-3.3.6-q08",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Teliti pernyataan PHP berikut yang gagal mengemas kini data pelajar:\n`$q = \"UPDATE pelajar CHANGE nama='$nama', kelas='kelas' WHERE nopelajar='$no'\";`\nApakah **dua** ralat utama dalam rentetan pertanyaan tersebut?",
        options: [
          {
            id: "a",
            text: "Kata kunci `CHANGE` digunakan bukannya `SET`, dan simbol `$` tertinggal pada `'$kelas'`.",
          },
          {
            id: "b",
            text: "Menggunakan `UPDATE` bukannya `SELECT`, serta menggunakan klausa `WHERE`.",
            misconception: "mc-f5-3c-php-update-flow",
          },
          {
            id: "c",
            text: "Menulis tanda sama dengan `=` di dalam klausa `WHERE nopelajar='$no'`.",
            misconception: "mc-f5-3c-php-update-flow",
          },
          {
            id: "d",
            text: "Tanda petikan tunggal di sekeliling `'$nama'` menghalang nilai pemboleh ubah daripada dimasukkan ke dalam rentetan SQL.",
            misconception: "mc-f5-3c-php-update-flow",
          },
        ],
        answer: "a",
        explanation:
          "Sintaks SQL bagi mengemas kini rekod ialah `UPDATE jadual SET medan=nilai WHERE syarat` (bukannya `CHANGE`), dan pemboleh ubah PHP wajib mempunyai awalan `$` (`'$kelas'`).",
      },
      {
        id: "f5-3.3.6-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kesan sekiranya pernyataan `UPDATE murid SET KELAS='5 Sains'` dilaksanakan **tanpa** klausa `WHERE NOMURID='$nomurid'`?",
        options: [
          {
            id: "a",
            text: "Semua rekod dalam jadual `murid` akan bertukar kelas kepada `'5 Sains'`.",
          },
          {
            id: "b",
            text: "Tiada rekod dikemas kini kerana MySQL menolak pernyataan `UPDATE` yang tidak mempunyai klausa `WHERE`.",
            misconception: "mc-f5-3b-sql-missing-where",
          },
          {
            id: "c",
            text: "Hanya rekod baris terakhir sahaja yang akan dikemas kini.",
            misconception: "mc-f5-3b-sql-missing-where",
          },
          {
            id: "d",
            text: "Jadual `murid` akan dipadamkan terus daripada pangkalan data.",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa klausa penapis `WHERE`, perintah `UPDATE` akan mengubah nilai medan `KELAS` bagi setiap baris rekod yang wujud di dalam jadual tersebut.",
      },
      {
        id: "f5-3.3.6-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah fungsi pernyataan `header('location:Senarai.php');` pada penghujung fail `ProsesKemaskini.php`?",
        options: [
          {
            id: "a",
            text: "Melencongkan pelayar kembali ke `Senarai.php` supaya pengguna dapat melihat data terkini.",
          },
          {
            id: "b",
            text: "Memasukkan elemen HTML `<header>` ke bahagian atas fail `Senarai.php`.",
          },
          {
            id: "c",
            text: "Memaparkan kandungan `Senarai.php` di bawah mesej kejayaan tanpa meninggalkan halaman `ProsesKemaskini.php`.",
          },
          {
            id: "d",
            text: "Memuatkan fail CSS luaran bernama `Senarai.php`.",
          },
        ],
        answer: "a",
        explanation:
          "Fungsi `header('location:Senarai.php');` menghantar pengepala HTTP *Location* supaya pelayar terus membuka semula `Senarai.php` selepas proses kemas kini selesai.",
      },
      {
        id: "f5-3.3.6-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Halaman manakah mempunyai **kandungan dinamik** yang sesuai dengan permintaan pengguna?",
        options: [
          { id: "a", text: "Halaman peraturan sekolah yang sama bagi semua orang yang membukanya." },
          { id: "b", text: "Halaman visi sekolah yang ditulis dengan tag `<h1>` dan `<p>` sahaja." },
          { id: "c", text: "Halaman biodata yang berubah mengikut nombor murid yang dicari." },
          { id: "d", text: "Halaman peta sekolah yang memaparkan satu gambar tetap." },
        ],
        answer: "c",
        explanation: "Kandungan dinamik berubah mengikut carian atau permintaan pengguna. Halaman lain memaparkan kandungan yang sama kepada semua orang, maka kandungannya statik.",
      },
      {
        id: "f5-3.3.6-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Laman web tempahan bilik ditulis dalam PHP, mencapai pangkalan data, dan kandungannya berubah mengikut permintaan pengguna. Apakah satu lagi ciri laman web interaktif yang perlu ada?",
        options: [
          { id: "a", text: "Kandungannya sering dikemas kini." },
          { id: "b", text: "Kandungannya hanya dibaca oleh pentadbir." },
          { id: "c", text: "Kandungannya disimpan dalam fail CSS." },
          { id: "d", text: "Kandungannya hanya terdiri daripada teks." },
        ],
        answer: "a",
        explanation: "Empat ciri laman web interaktif ialah menggunakan bahasa pengaturcaraan web, mempunyai capaian kepada pangkalan data, berubah mengikut permintaan pengguna, dan kandungannya sering dikemas kini.",
      },
      {
        id: "f5-3.3.6-q13",
        kind: "order",
        skill: "apply",
        prompt: "Guru menggunakan laman web interaktif untuk mencari dan membetulkan rekod seorang murid. Susun lima elemen laman web interaktif mengikut turutan ia digunakan.",
        steps: [
          { id: "s1", text: "Guru mengisi nombor murid pada objek borang (form)." },
          { id: "s2", text: "Selepas borang dihantar, laman web membuat sambungan kepada komputer pelayan." },
          { id: "s3", text: "Maklumat murid dicari berdasarkan permintaan guru." },
          { id: "s4", text: "Maklumat yang diperoleh dipaparkan kepada guru." },
          { id: "s5", text: "Guru mengemas kini data itu dan menyimpannya semula ke dalam pangkalan data." },
        ],
        explanation: "Lima elemen itu ialah borang, sambungan kepada pelayan, carian, paparan, dan kemudahan mengemas kini data. Data hanya dapat dibetulkan selepas dicari dan dipaparkan.",
      },
      {
        id: "f5-3.3.6-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Jadual `buku` mempunyai lajur JUDUL, PENULIS dan HARGA. Pernyataan SQL manakah mencapai lajur JUDUL dan HARGA **sahaja**?",
        options: [
          { id: "a", text: "`SELECT buku FROM JUDUL, HARGA`" },
          { id: "b", text: "`SELECT * FROM JUDUL, HARGA`" },
          { id: "c", text: "`SELECT JUDUL, HARGA FROM buku`" },
          { id: "d", text: "`UPDATE JUDUL, HARGA FROM buku`", misconception: "mc-f5-3b-query-action-vs-select" },
        ],
        answer: "c",
        explanation: "Formatnya ialah `SELECT lajur FROM jadual`. Nama lajur ditulis selepas `SELECT` dan nama jadual ditulis selepas `FROM`.",
      },
      {
        id: "f5-3.3.6-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `ahli` mempunyai lajur NAMA, UMUR, KELAB dan TELEFON. Apakah lajur yang dicapai oleh `SELECT * FROM ahli`?",
        options: [
          { id: "a", text: "NAMA, UMUR, KELAB dan TELEFON" },
          { id: "b", text: "NAMA sahaja" },
          { id: "c", text: "NAMA dan TELEFON" },
          { id: "d", text: "Tiada lajur dicapai" },
        ],
        answer: "a",
        explanation: "Simbol `*` merujuk pemilihan semua lajur dalam jadual, maka nama setiap lajur tidak perlu ditulis satu demi satu.",
      },
      {
        id: "f5-3.3.6-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun aliran kerja laman web `Cari.php` dan `Papar.php` semasa mencari maklumat seorang murid.",
        steps: [
          { id: "s1", text: "Pengguna menaip no murid pada borang dalam `Cari.php`." },
          { id: "s2", text: "Pengguna mengklik butang Cari." },
          { id: "s3", text: "`Papar.php` menerima no murid daripada borang itu." },
          { id: "s4", text: "Rekod murid dicapai daripada jadual dalam pangkalan data." },
          { id: "s5", text: "Nama, kelas dan negeri kelahiran murid dipaparkan." },
        ],
        explanation: "`Cari.php` hanya menerima no murid. Selepas butang Cari diklik, `Papar.php` mencapai rekod dalam pangkalan data dan memaparkannya.",
      },
      {
        id: "f5-3.3.6-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Pelayan MySQL sedang ditutup ketika kod berikut dijalankan. Apakah yang berlaku?",
        code: "$con = mysqli_connect(\"localhost\",\"root\",\"\");\nif (!$con)\n{\n  die('Sambungan Gagal '.mysqli_connect_error());\n}\nmysqli_select_db($con,\"dbPelajar\");\n$hasil = mysqli_query($con,\"SELECT * FROM MURID\");",
        options: [
          { id: "a", text: "Mesej gagal dipaparkan, kemudian rekod murid tetap dicapai." },
          { id: "b", text: "Mesej gagal dipaparkan dan `SELECT` tidak dilaksanakan." },
          { id: "c", text: "Tiada mesej dipaparkan dan halaman itu dibuka semula." },
          { id: "d", text: "Pangkalan data `dbPelajar` dipilih dan semua rekodnya dipadam." },
        ],
        answer: "b",
        explanation: "Sambungan gagal, maka `!$con` bernilai benar. `die` memaparkan mesej ralat dan menghentikan skrip, jadi baris selepasnya tidak dilaksanakan. Nota: dalam PHP 8.1 ke atas, skrip berhenti dengan ralat PHP sebelum `die`; `SELECT` tetap tidak dilaksanakan.",
      },
    ],
  },

  // =========================================================================
  // 7. f5-3.3.7 — Menghasilkan Laman Web Interaktif untuk Pengguna dan Pentadbir Sistem
  // game: "parsons", draw: 8, 5 order + 5 mcq = 10 items
  // =========================================================================
  {
    id: "f5-3.3.7",
    code: "3.3.7",
    title: "Interactive Web Pages for Users and System Administrators (Laman Web Pengguna & Pentadbir Sistem)",
    titleMs: "Menghasilkan Laman Web Interaktif untuk Pengguna dan Pentadbir Sistem",
    game: "parsons",
    objective:
      "Menyusun logik pengesahan log masuk dan kawalan peranan pengguna antara Pentadbir (Admin.php) dengan Pengguna biasa (Pengguna.php) melalui JenisPengguna.php.",
    draw: 8,
    items: [
      {
        id: "f5-3.3.7-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan Rajah 3.3.85–3.3.88 (hlm. 349–353), susun aliran pengesahan log masuk sistem bermula daripada borang `LogMasuk.php` sehingga pengguna tiba di halaman mengikut peranan.",
        steps: [
          {
            id: "s1",
            text: "Pengguna memasukkan namapengguna dan katalaluan dalam borang LogMasuk.php (method=\"POST\")",
          },
          {
            id: "s2",
            text: "JenisPengguna.php menyemak padanan rekod dalam jadual PENGGUNA menggunakan mysqli_query dan mysqli_num_rows",
          },
          {
            id: "s3",
            text: "Jika rekod ditemui, JenisPengguna.php menyemak nilai medan $row['JENISPENGGUNA']",
          },
          {
            id: "s4",
            text: "Pentadbir dilencongkan ke Admin.php, manakala pengguna biasa dilencongkan ke Pengguna.php?namapengguna=...",
          },
        ],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "`LogMasuk.php` menghantar maklumat log masuk ke `JenisPengguna.php`, yang mengesahkan kewujudan akaun lalu mengasingkan lencongan antara `Admin.php` (Pentadbir) dan `Pengguna.php` (Pengguna biasa).",
      },
      {
        id: "f5-3.3.7-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP di dalam `JenisPengguna.php` (hlm. 352) untuk mengesahkan log masuk dan melencongkan pengguna mengikut peranan.",
        steps: [
          {
            id: "s1",
            text: '$hasil = mysqli_query($con, "SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA=\'$nama\' AND KATALALUAN=\'$katalaluan\'");',
          },
          { id: "s2", text: "$bil_baris = mysqli_num_rows($hasil);" },
          { id: "s3", text: "if ($bil_baris > 0) { $row = mysqli_fetch_array($hasil);" },
          {
            id: "s4",
            text: "  if ($row['JENISPENGGUNA'] == 'Pentadbir') { header('location:Admin.php'); }",
          },
          {
            id: "s5",
            text: "  else { header('location:Pengguna.php?namapengguna=' . $nama); } }",
          },
          { id: "s6", text: 'else { echo "Nama Pengguna atau Katalaluan Salah"; }' },
        ],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "`JenisPengguna.php` mengira bilangan baris padanan dengan `mysqli_num_rows($hasil)`; jika `> 0`, ia menyemak `$row['JENISPENGGUNA'] == 'Pentadbir'` untuk memilih antara `Admin.php` atau `Pengguna.php`, manakala jika `0` ia memaparkan ralat log masuk.",
      },
      {
        id: "f5-3.3.7-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun elemen borang HTML di dalam `LogMasuk.php` (hlm. 351) supaya kata laluan terlindung semasa ditaip dan dihantar secara selamat ke `JenisPengguna.php`.",
        steps: [
          { id: "s1", text: '<form action="JenisPengguna.php" method="POST">' },
          { id: "s2", text: '  Nama Pengguna: <input type="text" name="namapengguna"><br>' },
          { id: "s3", text: '  Kata Laluan: <input type="password" name="katalaluan"><br>' },
          { id: "s4", text: '  <input type="submit" value="Log Masuk">' },
          { id: "s5", text: "</form>" },
        ],
        altOrders: [["s1", "s3", "s2", "s4", "s5"]],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "Borang log masuk menggunakan `method=\"POST\"` supaya kata laluan tidak terdedah pada URL, serta `<input type=\"password\">` supaya aksara yang ditaip disembunyikan sebagai titik/bintang. Kotak nama pengguna dan kata laluan boleh disusun dalam sebarang tertib.",
      },
      {
        id: "f5-3.3.7-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP di dalam `Padam.php` yang dipanggil oleh pentadbir daripada `Admin.php` untuk menghapuskan rekod pengguna terpilih.",
        steps: [
          { id: "s1", text: "$namaP = $_GET['namapengguna'];" },
          { id: "s2", text: '$con = mysqli_connect("localhost", "root", "");' },
          { id: "s3", text: 'mysqli_select_db($con, "dbPelajar");' },
          {
            id: "s4",
            text: 'mysqli_query($con, "DELETE FROM PENGGUNA WHERE NAMAPENGGUNA = \'$namaP\'");',
          },
          { id: "s5", text: "header('location:Admin.php');" },
        ],
        altOrders: [
          ["s2", "s1", "s3", "s4", "s5"],
          ["s2", "s3", "s1", "s4", "s5"],
        ],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "Apabila pentadbir menekan pautan *Hapus Rekod* (`Padam.php?namapengguna=...`), skrip membaca `$_GET['namapengguna']`, melaksanakan `DELETE FROM PENGGUNA WHERE NAMAPENGGUNA = '$namaP'`, dan kembali ke `Admin.php`. Bacaan `$_GET['namapengguna']` boleh dibuat sebelum, di antara atau selepas dua langkah sambungan, asalkan sebelum pertanyaan `DELETE`.",
      },
      {
        id: "f5-3.3.7-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP bagi `Pengguna.php` supaya laman ini memaparkan nama pengguna biasa yang baru sahaja log masuk, seperti Rajah 3.3.88(b) (hlm. 352).",
        steps: [
          { id: "s1", text: "$nama = $_GET['namapengguna'];" },
          { id: "s2", text: '$con = mysqli_connect("localhost", "root", ""); mysqli_select_db($con, "dbPelajar");' },
          {
            id: "s3",
            text: '$hasil = mysqli_query($con, "SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA = \'$nama\'");',
          },
          { id: "s4", text: "$row = mysqli_fetch_array($hasil);" },
          { id: "s5", text: 'echo "Pengguna Sistem :" . $row["NAMAPENGGUNA"];' },
        ],
        altOrders: [["s2", "s1", "s3", "s4", "s5"]],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "`Pengguna.php` menerima parameter `namapengguna` daripada lencongan `JenisPengguna.php`, membuat pertanyaan `SELECT` khusus untuk pengguna tersebut sahaja, dan memaparkan maklumat yang dibenarkan. Bacaan `$_GET` dan sambungan boleh ditulis dalam sebarang tertib kerana kedua-duanya hanya diperlukan semasa pertanyaan `SELECT`.",
      },
      {
        id: "f5-3.3.7-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Berdasarkan sistem dwi-peranan dalam buku teks (hlm. 349–353), apakah perbezaan utama hak capaian antara antara muka **Pentadbir (`Admin.php`)** dengan **Pengguna Biasa (`Pengguna.php`)**?",
        options: [
          {
            id: "a",
            text: "`Admin.php` boleh mendaftar dan memadam akaun pengguna, manakala `Pengguna.php` hanya memaparkan maklumat pengguna itu.",
          },
          {
            id: "b",
            text: "`Pengguna.php` boleh memadam akaun pentadbir, manakala `Admin.php` hanya boleh membaca data tanpa mengubahnya.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
          {
            id: "c",
            text: "Kedua-dua `Admin.php` dan `Pengguna.php` memberikan akses penuh kepada jadual `PENGGUNA` tanpa sebarang sekatan peranan.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
          {
            id: "d",
            text: "`Admin.php` hanya mengandungi kod CSS, manakala `Pengguna.php` mengandungi pangkalan data MySQL.",
          },
        ],
        answer: "a",
        explanation:
          "Pentadbir sistem mengurus akaun pengguna di `Admin.php`: mendaftar pengguna baharu (`Daftar.php`), melihat senarai semua pengguna dan memadam rekod (`Padam.php`). Pengguna biasa pula dihadkan kepada paparan maklumat yang ditetapkan untuknya sahaja di `Pengguna.php`.",
      },
      {
        id: "f5-3.3.7-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Fungsi PHP MySQLi manakah yang digunakan di dalam `JenisPengguna.php` untuk menyemak sama ada pertanyaan `SELECT` berjaya menemui sekurang-kurangnya satu baris padanan nama pengguna dan kata laluan?",
        options: [
          { id: "a", text: "`mysqli_num_rows($hasil)`" },
          { id: "b", text: "`mysqli_select_db($con, $hasil)`", misconception: "mc-f5-3c-php-update-flow" },
          { id: "c", text: "`mysqli_connect_error()`", misconception: "mc-f5-3c-php-update-flow" },
          { id: "d", text: "`htmlspecialchars($hasil)`", misconception: "mc-f5-3c-php-update-flow" },
        ],
        answer: "a",
        explanation:
          "`mysqli_num_rows($hasil)` memulangkan bilangan baris dalam set keputusan pertanyaan `SELECT`; nilai `> 0` mengesahkan kombinasi `NAMAPENGGUNA` dan `KATALALUAN` wujud.",
      },
      {
        id: "f5-3.3.7-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah elemen `<input type=\"password\" name=\"katalaluan\">` dan `method=\"POST\"` wajib digunakan pada borang `LogMasuk.php`?",
        options: [
          {
            id: "a",
            text: "`password` menyembunyikan aksara yang ditaip, manakala `POST` tidak memaparkan data borang pada URL.",
          },
          {
            id: "b",
            text: "Kerana `method=\"GET\"` tidak disokong oleh mana-mana pelayar web moden.",
          },
          {
            id: "c",
            text: "`type=\"password\"` menyulitkan kata laluan sebelum disimpan dalam MySQL, manakala `method=\"POST\"` memadam kata laluan selepas dihantar.",
          },
          {
            id: "d",
            text: "Supaya pengguna tidak perlu menaip nama pengguna semasa log masuk.",
          },
        ],
        answer: "a",
        explanation:
          "`type=\"password\"` menyembunyikan aksara kata laluan di skrin daripada dilihat orang sekeliling, manakala kaedah `POST` menghantar data borang tanpa memaparkannya dalam rentetan pertanyaan pada bar alamat URL. Kedua-duanya tidak menyulitkan kata laluan.",
      },
      {
        id: "f5-3.3.7-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Dalam jadual `PENGGUNA`, rekod Farah mempunyai `NAMAPENGGUNA = 'farah'`, `KATALALUAN = '1234'` dan `JENISPENGGUNA = 'Pengguna'`. Apakah yang berlaku apabila Farah log masuk dengan `'farah'` dan `'1234'`?",
        options: [
          {
            id: "a",
            text: "Dilencongkan ke `Pengguna.php?namapengguna=farah` kerana jenisnya bukan `'Pentadbir'`.",
          },
          {
            id: "b",
            text: "Pelayar dilencongkan ke `Admin.php` kerana `$bil_baris > 0` dan rekod Farah wujud dalam jadual.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
          {
            id: "c",
            text: "Mesej `\"Nama Pengguna atau Katalaluan Salah\"` dipaparkan kerana Farah bukan pentadbir.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
          {
            id: "d",
            text: "Rekod Farah dipadamkan secara automatik oleh `Padam.php`.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
        ],
        answer: "a",
        explanation:
          "Kerana padanan rekod ditemui (`$bil_baris == 1`) tetapi nilai `JENISPENGGUNA` ialah `'Pengguna'` (bukan `'Pentadbir'`), cabang `else` dilaksanakan dan menghalakan Farah ke `Pengguna.php?namapengguna=farah`.",
      },
      {
        id: "f5-3.3.7-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam `JenisPengguna.php`, mengapakah operator logikal `AND` digunakan dalam klausa `WHERE NAMAPENGGUNA='$nama' AND KATALALUAN='$katalaluan'` dan bukannya operator `OR`?",
        options: [
          {
            id: "a",
            text: "Supaya log masuk hanya berjaya jika nama pengguna **dan** kata laluan sepadan pada rekod yang sama.",
          },
          {
            id: "b",
            text: "Kerana MySQL tidak menyokong kata kunci `OR` dalam klausa `WHERE` bagi pernyataan `SELECT`.",
          },
          {
            id: "c",
            text: "Supaya pengguna boleh log masuk dengan menaip nama pengguna sahaja tanpa kata laluan.",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
          {
            id: "d",
            text: "Untuk mengisih senarai pengguna mengikut urutan abjad.",
          },
        ],
        answer: "a",
        explanation:
          "Operator `AND` memastikan kedua-dua syarat adalah benar serentak; jika `OR` digunakan, seseorang boleh log masuk hanya dengan meneka nama pengguna yang sah walaupun kata laluannya salah.",
      },
      {
        id: "f5-3.3.7-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Puan Rina mengatur, mengawal dan mengurus proses dalam sistem laman web koperasi sekolah. Apakah peranan Puan Rina?",
        options: [
          { id: "a", text: "Pengguna akhir" },
          { id: "b", text: "Pereka grafik" },
          { id: "c", text: "Pelawat laman web" },
          { id: "d", text: "Pentadbir sistem" },
        ],
        answer: "d",
        explanation: "Pentadbir sistem ialah orang yang mengendalikan sesebuah laman web dan menjalankan prosedur tertentu. Pengguna akhir hanya melihat maklumat yang ditetapkan untuknya.",
      },
      {
        id: "f5-3.3.7-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual PENGGUNA menyimpan (nama pengguna, kata laluan, jenis pengguna):\namir, 1122, Pentadbir\nbella, 3344, Ahli Biasa\nchong, 5566, Pentadbir\nMereka log masuk dengan menaip:\namir dan 1122\nbella dan 3344\nchong dan 6655\nSiapakah yang dibawa ke `Admin.php`?",
        options: [
          { id: "a", text: "Amir dan Chong" },
          { id: "b", text: "Amir sahaja" },
          { id: "c", text: "Amir dan Bella", misconception: "mc-f5-3c-auth-role-redirect" },
          { id: "d", text: "Bella sahaja" },
        ],
        answer: "b",
        explanation: "Amir log masuk dengan betul dan jenisnya Pentadbir. Bella dibawa ke `Pengguna.php`, manakala Chong gagal log masuk kerana kata laluannya salah.",
      },
      {
        id: "f5-3.3.7-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Dalam `JenisPengguna.php`, pertanyaan log masuk seorang pengguna tidak menemui sebarang rekod yang sepadan, maka `$bil_baris` bernilai 0. Apakah yang dipaparkan?",
        options: [
          { id: "a", text: "Halaman `Pengguna.php` untuk pengguna itu" },
          { id: "b", text: "Halaman `Admin.php` dengan jadual kosong" },
          { id: "c", text: "Borang untuk mendaftar pengguna yang baharu" },
          { id: "d", text: "Mesej nama pengguna atau kata laluan salah" },
        ],
        answer: "d",
        explanation: "Syarat `$bil_baris>0` bernilai palsu apabila tiada rekod sepadan. Bahagian `else` dilaksanakan dan mesej kesalahan log masuk dipaparkan.",
      },
      {
        id: "f5-3.3.7-q14",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sebuah kelab sudah menyiapkan `LogMasuk.php`, `Admin.php` dan `Pengguna.php`. Selepas log masuk, sistem masih tidak tahu halaman mana yang perlu dibuka. Laman web manakah yang belum dibina?",
        options: [
          { id: "a", text: "Laman web menghapuskan rekod pengguna" },
          { id: "b", text: "Laman web mendaftarkan pengguna baharu" },
          { id: "c", text: "Laman web menentukan jenis pengguna" },
          { id: "d", text: "Laman web mengemas kini rekod murid" },
        ],
        answer: "c",
        explanation: "Laman web dua kategori pengguna memerlukan empat laman: log masuk, penentu jenis pengguna, pentadbir sistem dan pengguna biasa. `JenisPengguna.php` memilih halaman yang perlu dibuka.",
      },
      {
        id: "f5-3.3.7-q15",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual PENGGUNA mempunyai 3 rekod pentadbir dan 5 rekod ahli biasa. Berapakah baris data yang dicetak oleh gelung berikut?",
        code: "$result = mysqli_query($con,\"SELECT * FROM PENGGUNA\");\nwhile ($row = mysqli_fetch_array($result))\n{\n  print \"<tr>\";\n  print \"<td>\".$row['NAMAPENGGUNA'].\"</td>\";\n  print \"</tr>\";\n}",
        options: [
          { id: "a", text: "8 baris" },
          { id: "b", text: "1 baris" },
          { id: "c", text: "3 baris" },
          { id: "d", text: "5 baris" },
        ],
        answer: "a",
        explanation: "`SELECT * FROM PENGGUNA` mengambil semua rekod tanpa mengira jenis pengguna. Gelung `while` mencetak satu baris bagi setiap rekod, iaitu 3 + 5 = 8.",
      },
      {
        id: "f5-3.3.7-q16",
        kind: "order",
        skill: "apply",
        prompt: "Siti ialah ahli baharu yang belum ada dalam sistem. Susun peristiwa sehingga Siti dapat melihat maklumatnya.",
        steps: [
          { id: "s1", text: "Pentadbir sistem mendaftarkan nama pengguna untuk Siti." },
          { id: "s2", text: "Selepas didaftarkan, Siti membuka laman web log masuk." },
          { id: "s3", text: "Siti memasukkan nama pengguna dan kata laluannya lalu mengklik Masuk." },
          { id: "s4", text: "Jenis pengguna Siti ditentukan daripada pangkalan data." },
          { id: "s5", text: "Laman web pengguna biasa dipaparkan kepada Siti." },
        ],
        explanation: "Rekod Siti mesti didaftarkan dahulu supaya log masuknya dapat dipadankan. Jenis pengguna dalam pangkalan data kemudian menentukan halaman yang dipaparkan.",
      },
    ],
  },

  // =========================================================================
  // 8. f5-3.3 — BOSS: Cabaran Penguasaan 3.3: Laman Web Interaktif
  // game: "escape-room", boss: true, draw: 9, 11 mixed items
  // (2 mcq + 1 multi + 2 input + 2 bug + 2 order + 1 match + 1 sort = 11)
  // =========================================================================
  {
    id: "f5-3.3",
    code: "3.3",
    title: "Mastery Challenge 3.3: Interactive Web Site (Cabaran Penguasaan 3.3: Laman Web Interaktif)",
    titleMs: "Cabaran Penguasaan 3.3: Laman Web Interaktif",
    game: "escape-room",
    boss: true,
    objective:
      "Mengintegrasikan prinsip reka bentuk web, kerangka aplikasi, struktur HTML, penggayaan CSS, pengesahan borang & kotak popup JavaScript serta pengurusan pangkalan data dan peranan pengguna menggunakan PHP & MySQL.",
    draw: 9,
    items: [
      {
        id: "f5-3.3-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan komponen pembangunan aplikasi web berikut mengikut teknologi yang melaksanakannya: **HTML & CSS**, **JavaScript (Klien)** atau **PHP & MySQL (Pelayan)**.",
        buckets: [
          { id: "hc", label: "HTML & CSS" },
          { id: "js", label: "JavaScript (Klien)" },
          { id: "php", label: "PHP & MySQL (Pelayan)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memaparkan dokumen luar dalam bingkai <iframe> dan menetapkan position: fixed;",
            bucket: "hc",
            misconception: "mc-f5-3c-css-position-modes",
          },
          {
            id: "c2",
            text: "Menggabungkan garisan sel jadual menggunakan border-collapse: collapse;",
            bucket: "hc",
            misconception: "mc-f5-3c-css-cascade-priority",
          },
          {
            id: "c3",
            text: "Menyemak input bukan nombor menggunakan isNaN() sebelum borang dihantar",
            bucket: "js",
            misconception: "mc-f5-3c-form-validation-js",
          },
          {
            id: "c4",
            text: "Memaparkan kotak pengesahan OK/Cancel melalui window.confirm()",
            bucket: "js",
            misconception: "mc-f5-3c-popup-boxes",
          },
          {
            id: "c5",
            text: "Melaksanakan pertanyaan UPDATE murid SET ... dan header('location:Senarai.php')",
            bucket: "php",
            misconception: "mc-f5-3c-php-update-flow",
          },
          {
            id: "c6",
            text: "Menentukan lencongan Admin.php atau Pengguna.php berdasarkan medan JENISPENGGUNA",
            bucket: "php",
            misconception: "mc-f5-3c-auth-role-redirect",
          },
        ],
        explanation:
          "HTML & CSS mengurus struktur elemen (`<iframe>`, jadual) dan penggayaan (`position: fixed`, `border-collapse`), JavaScript mengendalikan pengesahan input (`isNaN`) serta kotak popup (`window.confirm`) pada pelayar klien, manakala PHP & MySQL mengurus pangkalan data dan kawalan akses peranan di pelayan.",
      },
      {
        id: "f5-3.3-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap artifak atau komponen reka bentuk laman web dengan tujuan utamanya.",
        pairs: [
          {
            id: "p1",
            left: "Inventori Maklumat",
            right: "Senarai lengkap kandungan dan fungsi laman web hasil pengumpulan input pengguna",
          },
          {
            id: "p2",
            left: "Gambar Rajah Tapak (Site Diagram)",
            right: "Gambaran hubungan struktur halaman secara hierarki, jujukan atau kompleks",
          },
          {
            id: "p3",
            left: "Rangka Wayar (Wireframe)",
            right: "Lakaran skema susun atur antara muka halaman sebelum pengekodan",
          },
          {
            id: "p4",
            left: "Breadcrumbs",
            right: "Baris pautan navigasi yang menjejak kedudukan halaman semasa pengguna",
          },
        ],
        explanation:
          "Empat proses kerangka aplikasi menghasilkan inventori maklumat (kandungan), gambar rajah tapak (struktur halaman), *wireframe* (antara muka) dan elemen navigasi seperti *breadcrumbs*.",
      },
      {
        id: "f5-3.3-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun keutamaan pelaksanaan gaya CSS (*cascading order*) daripada **keutamaan paling tinggi kepada keutamaan paling rendah** apabila ketiga-tiganya menetapkan warna pada elemen `<h1>` yang sama.",
        steps: [
          { id: "s1", text: 'Inline Style: <h1 style="color: blue;">Tajuk</h1>' },
          { id: "s2", text: "Internal Style Sheet: <style> h1 { color: red; } </style> di bahagian bawah <head>" },
          { id: "s3", text: 'External Style Sheet: <link rel="stylesheet" type="text/css" href="style1.css"> di bahagian atas <head>' },
        ],
        misconception: "mc-f5-3c-css-cascade-priority",
        explanation:
          "*Inline Style* sentiasa memegang keutamaan paling tinggi pada elemen tersebut, diikuti peraturan `<style>` dalaman yang diisytiharkan selepas `<link>` fail CSS luaran.",
      },
      {
        id: "f5-3.3-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod PHP bagi proses pengesahan log masuk pentadbir dan pengguna biasa di dalam `JenisPengguna.php`.",
        steps: [
          { id: "s1", text: "$nama = $_POST['namapengguna']; $katalaluan = $_POST['katalaluan'];" },
          {
            id: "s2",
            text: '$hasil = mysqli_query($con, "SELECT * FROM PENGGUNA WHERE NAMAPENGGUNA=\'$nama\' AND KATALALUAN=\'$katalaluan\'");',
          },
          { id: "s3", text: "if (mysqli_num_rows($hasil) > 0) { $row = mysqli_fetch_array($hasil);" },
          {
            id: "s4",
            text: "  if ($row['JENISPENGGUNA'] == 'Pentadbir') { header('location:Admin.php'); } else { header('location:Pengguna.php?namapengguna=' . $nama); }",
          },
          { id: "s5", text: '} else { echo "Nama Pengguna atau Katalaluan Salah"; }' },
        ],
        misconception: "mc-f5-3c-auth-role-redirect",
        explanation:
          "Skrip membaca input `$_POST`, menyemak padanan dalam jadual `PENGGUNA`, mengesahkan `mysqli_num_rows($hasil) > 0`, lalu melencongkan pengguna mengikut nilai `JENISPENGGUNA`.",
      },
      {
        id: "f5-3.3-q05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Berdasarkan Latihan Pengayaan 3 Soalan 5 (hlm. 358), kenal pasti baris kod PHP dalam `ProsesKemaskini.php` yang mengandungi **ralat sintaks SQL dan pemboleh ubah PHP**.",
        lines: [
          '$con = mysqli_connect("localhost", "root", "");',
          'mysqli_select_db($con, "sistem");',
          '$no = $_POST["nopelajar"];',
          '$nama = $_POST["nama"];',
          '$kelas = $_POST["kelas"];',
          '$q = "UPDATE pelajar CHANGE nama=\'$nama\', kelas=\'kelas\' WHERE nopelajar=\'$no\'";',
          "mysqli_query($con, $q);",
          "header('location:Senarai.php');",
        ],
        answer: 5,
        lineTraps: {
          0: "mc-f5-3c-php-update-flow",
          1: "mc-f5-3c-php-update-flow",
          6: "mc-f5-3c-php-update-flow",
        },
        explanation:
          "Baris ke-6 salah kerana pernyataan SQL `UPDATE` wajib menggunakan kata kunci `SET` (bukannya `CHANGE`) dan pemboleh ubah kelas wajib mempunyai simbol `$` (`kelas='$kelas'`).",
      },
      {
        id: "f5-3.3-q06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Fungsi JavaScript berikut sepatutnya menolak input markah yang kosong atau bukan nombor, serta meminta pengesahan `OK`/`Cancel` sebelum menghantar borang. Tekan baris yang mempunyai **ralat penggunaan fungsi popup**.",
        lines: [
          "function sahkanMarkah() {",
          '  var m = document.getElementById("markah").value;',
          '  if (m == "" || isNaN(m)) {',
          '    window.alert("Sila masukkan markah berbentuk nombor!");',
          "    return false;",
          "  }",
          '  var setuju = window.alert("Hantar markah ini sekarang?");',
          "  return setuju;",
          "}",
        ],
        answer: 6,
        lineTraps: {
          1: "mc-f5-3c-form-validation-js",
          2: "mc-f5-3c-form-validation-js",
          3: "mc-f5-3c-popup-boxes",
        },
        explanation:
          "Baris ke-7 salah kerana `window.alert()` hanya memaparkan kotak makluman dan memulangkan `undefined`, bukannya nilai Boolean `true`/`false`. Ia sepatutnya menggunakan `window.confirm(\"Hantar markah ini sekarang?\")`.",
      },
      {
        id: "f5-3.3-q07",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nama fungsi PHP yang menukar tanda petikan tunggal (`'`) dan berganda (`\"`) kepada entiti HTML selamat semasa mengisi nilai `value` pada borang `Kemaskini.php`.",
        code: '<input type="text" name="nama" value="<?php echo ________________($row[\'NAMA\'], ENT_QUOTES); ?>">',
        accept: ["htmlspecialchars"],
        placeholder: "Fungsi perlindungan aksara khas HTML...",
        traps: [
          { answer: "mysqli_fetch_array", misconception: "mc-f5-3c-php-update-flow" },
          { answer: "parseInt", misconception: "mc-f5-3c-form-validation-js" },
        ],
        explanation:
          "`htmlspecialchars($row['NAMA'], ENT_QUOTES)` memastikan tanda petikan dalam data pangkalan data tidak merosakkan struktur atribut HTML `value=\"...\"`.",
      },
      {
        id: "f5-3.3-q08",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan nilai sifat CSS `position` supaya kotak notifikasi berganjak `20px` dari posisi asalnya dalam aliran dokumen tanpa mengubah kedudukan kotak elemen lain di sekelilingnya.",
        code: ".kotak-info {\n  position: ________;\n  left: 20px;\n}",
        accept: ["relative", "RELATIVE"],
        placeholder: "Mod kedudukan CSS...",
        traps: [
          { answer: "static", misconception: "mc-f5-3c-css-position-modes" },
          { answer: "fixed", misconception: "mc-f5-3c-css-position-modes" },
        ],
        explanation:
          "`position: relative;` menganjakkan elemen relatif kepada kedudukan normal/asalnya mengikut nilai `top`/`left` tanpa menjejaskan susunan kotak lain.",
      },
      {
        id: "f5-3.3-q09",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih **semua** pernyataan yang benar mengenai prinsip reka bentuk, HTML, JavaScript dan PHP dalam pembangunan laman web interaktif (Bab 3.3).",
        options: [
          {
            id: "a",
            text: "Semakin tinggi resolusi skrin (seperti `1680 × 1050` berbanding `1440 × 900`), semakin banyak piksel dapat dipaparkan pada skrin.",
          },
          {
            id: "b",
            text: "Kotak semak `<input type=\"checkbox\">` membolehkan pengguna memilih lebih daripada satu pilihan pada satu masa.",
          },
          {
            id: "c",
            text: "Dalam sistem dwi-peranan, `Admin.php` dikhaskan kepada pentadbir untuk mendaftar pengguna baharu dan memadam rekod pengguna.",
          },
          {
            id: "d",
            text: "Tag `<br>` dan `<img>` wajib ditutup dengan tag `</br>` dan `</img>` dalam dokumen HTML.",
            misconception: "mc-f5-3c-html-tags-empty",
          },
          {
            id: "e",
            text: "`position: static;` dalam CSS menyebabkan elemen kekal melekat pada skrin walaupun halaman ditatal (*scroll*).",
            misconception: "mc-f5-3c-css-position-modes",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Pernyataan tentang resolusi skrin yang lebih tinggi, kotak semak `checkbox` dan `Admin.php` bagi pentadbir adalah benar mengikut buku teks Bab 3.3. Tag `<br>` dan `<img>` ialah *empty elements* (tiada tag penutup), manakala elemen yang kekal pada *viewport* semasa ditatal ialah `position: fixed;`, bukan `static`.",
      },
      {
        id: "f5-3.3-q10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti keratan JavaScript berikut:\n`var jawapan = window.confirm(\"Padam rekod ini?\");`\nApakah jenis data dan nilai `jawapan` apabila pengguna menekan butang **Cancel**?",
        options: [
          { id: "a", text: "Nilai Boolean `false`" },
          { id: "b", text: "Nilai rentetan `\"Cancel\"`", misconception: "mc-f5-3c-popup-boxes" },
          { id: "c", text: "Nilai `null`", misconception: "mc-f5-3c-popup-boxes" },
          { id: "d", text: "Nilai Boolean `true`", misconception: "mc-f5-3c-popup-boxes" },
        ],
        answer: "a",
        explanation:
          "`window.confirm()` sentiasa memulangkan nilai Boolean: `true` jika pengguna menekan **OK**, dan `false` jika pengguna menekan **Cancel**.",
      },
      {
        id: "f5-3.3-q11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam `Senarai.php`, pautan ditulis sebagai `<a href=\"Kemaskini.php?nomurid=M105\">Kemaskini</a>`. Bagaimanakah fail `Kemaskini.php` mencapai nilai `'M105'` tersebut?",
        options: [
          { id: "a", text: "Melalui pemboleh ubah superglobal `$_GET['nomurid']`" },
          { id: "b", text: "Melalui pemboleh ubah superglobal `$_POST['M105']`", misconception: "mc-f5-3b-post-vs-get" },
          { id: "c", text: "Melalui fungsi JavaScript `window.prompt('nomurid')`" },
          { id: "d", text: "Melalui tag CSS `<link href=\"nomurid\">`" },
        ],
        answer: "a",
        explanation:
          "Parameter yang dihantar melalui rentetan pertanyaan URL (`?nomurid=M105`) menggunakan kaedah HTTP `GET` dan dibaca di dalam PHP menggunakan `$_GET['nomurid']`.",
      },
      {
        id: "f5-3.3-q12",
        kind: "multi",
        skill: "understand",
        prompt: "Sebuah portal sekolah mempunyai ratusan halaman. Pilih SEMUA yang merupakan **teknik navigasi** untuk membantu pelawat bergerak antara halaman.",
        options: [
          { id: "a", text: "Menu drop-down" },
          { id: "b", text: "Kotak Alert" },
          { id: "c", text: "Toolbar" },
          { id: "d", text: "Text area" },
          { id: "e", text: "Bar navigasi" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Toolbar, bar navigasi dan menu drop-down menyusun pautan supaya pelawat mudah mencari halaman. Kotak Alert hanya memaparkan mesej, manakala text area hanya memuatkan teks.",
      },
      {
        id: "f5-3.3-q13",
        kind: "match",
        skill: "apply",
        prompt: "Perpustakaan menyusun data buku yang sama dengan empat cara. Padankan setiap susunan dengan kaedah pengelasannya.",
        pairs: [
          { id: "p1", left: "Judul buku daripada A hingga Z", right: "Turutan abjad" },
          { id: "p2", left: "Buku mengikut bilangan pinjaman, sedikit hingga banyak", right: "Urutan magnitud" },
          { id: "p3", left: "Buku diasingkan kepada novel, majalah dan kamus", right: "Kategori" },
          { id: "p4", left: "Novel dipecahkan lagi kepada subkategori seram dan sejarah", right: "Hierarki" },
        ],
        explanation: "Abjad melihat huruf, magnitud melihat jumlah, dan kategori melihat jenis. Hierarki memecahkan satu jenis kepada subkategori yang lebih kecil.",
      },
      {
        id: "f5-3.3-q14",
        kind: "bug",
        skill: "debug",
        prompt: "Medan umur mesti kekal dengan `id` bernilai `u1`. Mesej **Sila isi umur** tidak pernah dipaparkan walaupun medan umur dibiarkan kosong. Tekan baris yang mempunyai **ralat**.",
        lines: [
          "Umur: <input id=\"u1\">",
          "<button type=\"button\" onclick=\"semakUmur()\">Semak</button>",
          "<script>",
          "function semakUmur() {",
          "  var umur = document.getElementById(\"u2\").value;",
          "  if (umur == \"\") { window.alert(\"Sila isi umur\"); }",
          "}",
          "</script>",
        ],
        answer: 4,
        explanation: "Medan input mempunyai `id` bernilai `u1`, tetapi skrip mencari `u2` yang tidak wujud. `id` dalam `getElementById` mesti sama dengan `id` medan yang hendak dibaca.",
      },
      {
        id: "f5-3.3-q15",
        kind: "sort",
        skill: "apply",
        prompt: "Menurut buku teks (hlm. 292), asingkan elemen HTML berikut mengikut keperluan tag penutupnya.",
        buckets: [
          { id: "ya", label: "Perlu close tag" },
          { id: "tk", label: "Tidak perlu close tag" },
        ],
        cards: [
          { id: "c1", text: "`<p>` untuk perenggan", bucket: "ya" },
          { id: "c2", text: "`<br>` untuk baris baharu", bucket: "tk", misconception: "mc-f5-3c-html-tags-empty" },
          { id: "c3", text: "`<h1>` untuk tajuk besar", bucket: "ya" },
          { id: "c4", text: "`<img>` untuk grafik", bucket: "tk", misconception: "mc-f5-3c-html-tags-empty" },
          { id: "c5", text: "`<title>` untuk tajuk laman web", bucket: "ya" },
        ],
        explanation: "Elemen yang mengapit teks memerlukan start tag dan close tag. `<br>` dan `<img>` ialah empty element, iaitu hanya mempunyai start tag.",
      },
      {
        id: "f5-3.3-q16",
        kind: "input",
        skill: "apply",
        prompt: "Laman web kelab perlu memaparkan nama dan telefon setiap ahli. Lengkapkan kata kunci SQL yang tertinggal.",
        code: "$hasil = mysqli_query($con,\"SELECT NAMA, TELEFON ____ ahli\");",
        accept: ["FROM"],
        placeholder: "Satu kata kunci SQL",
        explanation: "`FROM` menyatakan nama jadual yang menjadi sumber data. Nama lajur ditulis selepas `SELECT`.",
      },
      {
        id: "f5-3.3-q17",
        kind: "order",
        skill: "analyse",
        prompt: "Sebuah laman carian menggunakan JavaScript untuk menyemak borang dan PHP untuk mencapai data. Susun kerja berikut daripada mula hingga hasil dipaparkan.",
        steps: [
          { id: "s1", text: "Pengguna menaip no murid pada borang HTML." },
          { id: "s2", text: "JavaScript pada pelayar menyemak bahawa medan tidak kosong." },
          { id: "s3", text: "Borang dihantar kepada fail PHP di komputer pelayan." },
          { id: "s4", text: "PHP membuat sambungan kepada pangkalan data." },
          { id: "s5", text: "`SELECT` mencapai rekod murid itu." },
          { id: "s6", text: "Maklumat murid dipaparkan pada pelayar pengguna." },
        ],
        misconception: "mc-f5-3b-client-vs-server",
        explanation: "JavaScript bekerja pada peringkat pengguna sebelum borang dihantar. PHP pula bekerja di pelayan dan mesti membuat sambungan sebelum `SELECT` dapat dilaksanakan.",
      },
      {
        id: "f5-3.3-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual `murid` mempunyai tiga rekod (NOMURID, NAMA, KELAS):\nM01, Aida, 5 Cerdas\nM02, Badrul, 5 Bestari\nM03, Chandra, 5 Cerdas\nApakah hasil `SELECT NAMA FROM murid WHERE KELAS = '5 Cerdas'`?",
        options: [
          { id: "a", text: "Aida, Badrul dan Chandra" },
          { id: "b", text: "Aida dan Chandra" },
          { id: "c", text: "M01 dan M03" },
          { id: "d", text: "Badrul sahaja" },
        ],
        answer: "b",
        explanation: "`WHERE` memilih rekod kelas 5 Cerdas, iaitu M01 dan M03. `SELECT NAMA` pula mengambil lajur NAMA sahaja, maka hasilnya Aida dan Chandra.",
      },
    ],
  },
];

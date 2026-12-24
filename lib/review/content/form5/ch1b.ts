import type { Checkpoint } from "@/lib/review/types";

/**
 * Bab 1.3: Get Logik
 * Buku Teks KSSM Sains Komputer Tingkatan 5 (hlm. 39–57).
 */
export const misconceptions: Record<string, string> = {
  "mc-f5-1b-ic-components":
    "Keliru antara komponen elektronik dalaman litar bersepadu (transistor, perintang, diod, kapasitor) dengan binaan fizikal cip IC (kepingan silikon/serpihan, lembaran emas, perumah plastik/logam dan pin).",
  "mc-f5-1b-ic-evolution":
    "Tersilap julat bilangan get logik per cip dalam evolusi litar bersepadu (SSI <12, MSI 12–99, LSI 100–9999, VLSI 10,000–99,999, ULSI 100,000–999,999, GSI >1,000,000).",
  "mc-f5-1b-binary-current":
    "Terbalik maksud logik perduaan dalam sistem elektronik digital — '0' mewakili tiada arus/arus rendah (OFF), manakala '1' mewakili ada arus/arus tinggi (ON).",
  "mc-f5-1b-gate-symbols":
    "Keliru bentuk simbol piawai IEEE/ANSI bagi get asas (DAN, ATAU, TAK) dan get kombinasi (bulatan kecil penyongsang bagi TAK DAN/TAK ATAU serta garisan melengkung tambahan bagi XATAU/XTAKATAU).",
  "mc-f5-1b-not-single-input":
    "Menganggap semua get logik mempunyai sekurang-kurangnya dua input, sedangkan get TAK (penyongsang) hanya mempunyai satu input dan satu output.",
  "mc-f5-1b-truth-table-rows":
    "Mengira jumlah baris kebarangkalian input jadual kebenaran sebagai 2 × n dan bukannya kuasa dua 2ⁿ (contohnya 3 input menghasilkan 2³ = 8 baris, bukannya 6).",
  "mc-f5-1b-and-vs-or-boolean":
    "Menukar operator ungkapan Boolean bagi get DAN (titik darab A·B) dengan get ATAU (tambah A + B).",
  "mc-f5-1b-nand-nor-invert":
    "Terlupa menyongsangkan hasil akhir bagi get TAK DAN ((A·B)') atau get TAK ATAU ((A + B)'), atau mengelirukan (A·B)' dengan A'·B'.",
  "mc-f5-1b-xor-vs-xnor":
    "Keliru jadual kebenaran get XATAU (output 1 apabila dua input berbeza, 0 apabila sama) dengan get XTAKATAU (output 1 apabila dua input sama, 0 apabila berbeza).",
  "mc-f5-1b-circuit-trace-order":
    "Menilai litar logik gabungan tanpa mengikut aliran keluar setiap get perantaraan (seperti P dan Q) terlebih dahulu sebelum memasuki get terakhir.",
  "mc-f5-1b-statement-to-boolean":
    "Tersilap menterjemah syarat nilai '0' (OFF) dalam pernyataan logik — syarat A = 0 wajib diwakili oleh pelengkap/bar A' (melalui get TAK), bukannya A tanpa bar.",
};

export const checkpoints: Checkpoint[] = [
  // -------------------------------------------------------------------------
  // 1.3.1 — Get logik sebagai binaan asas litar bersepadu
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.1",
    code: "1.3.1",
    title: "Get Logik sebagai Binaan Asas Litar Bersepadu",
    titleMs: "Get Logik sebagai Binaan Asas Litar Bersepadu",
    objective:
      "Menerangkan peranan get logik, komponen binaan fizikal serta evolusi skala litar bersepadu (IC) dalam sistem elektronik digital.",
    game: "match-up",
    draw: 8,
    items: [
      {
        id: "f5-1.3.1-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap bahagian binaan fizikal litar bersepadu (Rajah 1.3.1 buku teks, hlm. 39) dengan fungsinya.",
        pairs: [
          {
            id: "p1",
            left: "Cip silikon (serpihan)",
            right: "Menempatkan litar get logik lengkap yang telah dikecilkan beribu-ribu kali ganda",
          },
          {
            id: "p2",
            left: "Lembaran emas",
            right: "Menyambungkan serpihan cip mikro kepada pin-pin litar bersepadu",
          },
          {
            id: "p3",
            left: "Perumah plastik atau logam",
            right: "Melindungi serpihan cip dalaman supaya tidak rosak",
          },
          {
            id: "p4",
            left: "Pin litar bersepadu",
            right: "Terminal sambungan luar; semakin banyak bilangannya semakin banyak fungsi IC",
          },
        ],
        explanation:
          "Binaan litar bersepadu terdiri daripada serpihan silikon di tengah, dihubungkan oleh lembaran emas ke pin-pin luar dan dilindungi oleh perumah plastik atau logam.",
      },
      {
        id: "f5-1.3.1-q02",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan jenis evolusi litar bersepadu dalam Jadual 1.3.1 (hlm. 40) dengan jumlah get logik per cip.",
        pairs: [
          { id: "p1", left: "SSI (Penyepaduan skala kecil)", right: "Kurang daripada 12 get logik per cip" },
          { id: "p2", left: "MSI (Penyepaduan skala pertengahan)", right: "12 hingga 99 get logik per cip" },
          { id: "p3", left: "LSI (Penyepaduan skala besar)", right: "100 hingga 9,999 get logik per cip" },
          { id: "p4", left: "VLSI (Penyepaduan skala sangat besar)", right: "10,000 hingga 99,999 get logik per cip" },
        ],
        explanation:
          "Jadual 1.3.1 mengelaskan skala IC mengikut kepadatan get per cip: SSI (<12), MSI (12–99), LSI (100–9,999), VLSI (10,000–99,999), ULSI (100,000–999,999) dan GSI (>1,000,000).",
      },
      {
        id: "f5-1.3.1-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan generasi skala litar bersepadu dengan contoh kegunaan utamanya mengikut Jadual 1.3.1 buku teks.",
        pairs: [
          { id: "p1", left: "MSI (1967–1971)", right: "Litar Adder/Counter dan Multiplexer" },
          { id: "p2", left: "LSI (1972–1980)", right: "Ingatan komputer dan pemproses mikro 8 bit" },
          { id: "p3", left: "ULSI (1991–1999)", right: "Pemproses mikro untuk pemprosesan grafik" },
          { id: "p4", left: "GSI (2000–kini)", right: "Pemproses moden melebihi 1,000,000 get seperti Pentium IV" },
        ],
        explanation:
          "MSI digunakan untuk litar asas seperti adder, counter dan multiplexer; LSI untuk ingatan dan pemproses mikro 8 bit; ULSI untuk pemproses grafik; GSI untuk pemproses moden seperti Pentium IV. Kepadatan get yang semakin tinggi membolehkan fungsi cip menjadi semakin kompleks.",
      },
      {
        id: "f5-1.3.1-q04",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan istilah asas sistem elektronik digital dalam Bab 1.3 dengan keterangannya yang tepat.",
        pairs: [
          { id: "p1", left: "Nilai perduaan 0", right: "Mewakili keadaan tiada arus atau arus rendah (OFF)" },
          { id: "p2", left: "Nilai perduaan 1", right: "Mewakili keadaan ada arus atau arus tinggi (ON)" },
          { id: "p3", left: "IEEE / ANSI", right: "Badan piawai antarabangsa yang mencipta simbol get logik berdigit" },
          { id: "p4", left: "Get logik", right: "Blok binaan asas litar bersepadu yang memproses input perduaan kepada output perduaan" },
        ],
        explanation:
          "Get logik memproses isyarat perduaan 0 (arus rendah) dan 1 (arus tinggi) mengikut piawaian simbol IEEE/ANSI.",
      },
      {
        id: "f5-1.3.1-q05",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan perbandingan antara litar bersepadu (IC) dan komponennya mengikut halaman 39–40 buku teks.",
        pairs: [
          { id: "p1", left: "Empat komponen elektronik dalam IC", right: "Transistor, perintang, diod dan kapasitor" },
          { id: "p2", left: "Kelebihan voltan IC berbanding litar diskrit", right: "Boleh berfungsi pada voltan yang rendah dan mengawal kuasa terhad" },
          { id: "p3", left: "Kelebihan fizikal & kos IC", right: "Bersaiz sangat kecil dan kos pengeluaran murah" },
          { id: "p4", left: "VLSI (1981–1990)", right: "Digunakan untuk membina pemproses mikro 16 bit dan 32 bit" },
        ],
        explanation:
          "Litar bersepadu menggabungkan transistor, perintang, diod dan kapasitor di atas kepingan silikon yang kecil, murah serta jimat tenaga berbanding litar diskrit.",
      },
      {
        id: "f5-1.3.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara berikut, yang manakah gabungan **empat komponen elektronik** yang membentuk fungsi get logik di dalam sebuah litar bersepadu (IC)?",
        options: [
          { id: "a", text: "Transistor, perintang, diod dan kapasitor" },
          { id: "b", text: "Transformer, geganti, fius dan bateri", misconception: "mc-f5-1b-ic-components" },
          { id: "c", text: "Cakera keras, bas alamat, daftar dan jam", misconception: "mc-f5-1b-ic-components" },
          { id: "d", text: "Motor arus terus, suis mekanikal, mentol dan wayar kuprum", misconception: "mc-f5-1b-ic-components" },
        ],
        answer: "a",
        explanation:
          "Rajah 1.3.2 buku teks (hlm. 40) menyatakan empat komponen elektronik dalam litar bersepadu ialah transistor, perintang, diod dan kapasitor.",
      },
      {
        id: "f5-1.3.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah litar bersepadu (IC) lebih meluas digunakan dalam telefon pintar dan komputer moden berbanding litar diskrit?",
        options: [
          {
            id: "a",
            text: "Kerana IC bersaiz kecil, murah dan berfungsi pada voltan yang rendah.",
          },
          {
            id: "b",
            text: "Kerana IC memerlukan arus elektrik bervoltan sangat tinggi untuk beroperasi.",
            misconception: "mc-f5-1b-ic-components",
          },
          {
            id: "c",
            text: "Kerana IC hanya mengandungi satu get logik tunggal bagi setiap peranti komputer.",
            misconception: "mc-f5-1b-ic-evolution",
          },
          {
            id: "d",
            text: "Kerana IC memproses isyarat perpuluhan 0 hingga 9 tanpa menggunakan nombor perduaan.",
            misconception: "mc-f5-1b-binary-current",
          },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda (hlm. 40) menyenaraikan empat kelebihan utama IC berbanding litar diskrit: voltan rendah, kawalan kuasa terhad, saiz kecil dan murah.",
      },
      {
        id: "f5-1.3.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Sebuah cip pemproses grafik yang dibangunkan pada tahun 1995 mengandungi kira-kira `450,000` get logik. Berdasarkan Jadual 1.3.1, cip ini tergolong dalam kategori mana?",
        options: [
          { id: "a", text: "ULSI (Penyepaduan skala ultra besar: 100,000 – 999,999 get)" },
          { id: "b", text: "MSI (Penyepaduan skala pertengahan: 12 – 99 get)", misconception: "mc-f5-1b-ic-evolution" },
          { id: "c", text: "LSI (Penyepaduan skala besar: 100 – 9,999 get)", misconception: "mc-f5-1b-ic-evolution" },
          { id: "d", text: "VLSI (Penyepaduan skala sangat besar: 10,000 – 99,999 get)", misconception: "mc-f5-1b-ic-evolution" },
        ],
        answer: "a",
        explanation:
          "`450,000` get logik berada dalam julat `100,000 – 999,999` get per cip iaitu ULSI (1991–1999) yang digunakan untuk pemprosesan grafik.",
      },
      {
        id: "f5-1.3.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam sistem elektronik digital berasaskan logik perduaan, apakah maksud nilai input `0` dan nilai input `1` pada suatu get logik?",
        options: [
          { id: "a", text: "`0` mewakili tiada arus (arus rendah) manakala `1` mewakili ada arus (arus tinggi)" },
          { id: "b", text: "`0` mewakili arus tinggi manakala `1` mewakili tiada arus", misconception: "mc-f5-1b-binary-current" },
          { id: "c", text: "`0` mewakili arus ulang-alik manakala `1` mewakili litar pintas", misconception: "mc-f5-1b-binary-current" },
          { id: "d", text: "Kedua-dua `0` dan `1` mewakili ketiadaan voltan dalam cip silikon", misconception: "mc-f5-1b-binary-current" },
        ],
        answer: "a",
        explanation:
          "Logik perduaan menggunakan dua keadaan voltan: `0` bagi tiada arus/arus rendah dan `1` bagi ada arus/arus tinggi.",
      },
      {
        id: "f5-1.3.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah hubungan antara bilangan pin pada sesebuah litar bersepadu (IC) dengan keupayaannya?",
        options: [
          { id: "a", text: "Semakin banyak pin, semakin banyak fungsi yang dapat dilaksanakan oleh cip" },
          { id: "b", text: "Semakin banyak pin pada litar bersepadu, semakin sedikit jumlah get logik yang boleh dimuatkan", misconception: "mc-f5-1b-ic-components" },
          { id: "c", text: "Bilangan pin hanya berfungsi sebagai hiasan perumah plastik tanpa sambungan ke serpihan silikon", misconception: "mc-f5-1b-ic-components" },
          { id: "d", text: "Semua litar bersepadu wajib mempunyai tepat dua pin sahaja", misconception: "mc-f5-1b-ic-components" },
        ],
        answer: "a",
        explanation:
          "Pin disambungkan ke serpihan silikon melalui lembaran emas; menurut buku teks (hlm. 39), semakin banyak pin pada IC, semakin banyak fungsinya.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.2 — Simbol get logik asas dan kombinasi get logik
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.2",
    code: "1.3.2",
    title: "Simbol Get Logik Asas dan Kombinasi Get Logik",
    titleMs: "Simbol Get Logik Asas dan Kombinasi Get Logik",
    objective:
      "Mengenal pasti serta membezakan simbol dan binaan get logik asas (TAK, DAN, ATAU) dengan kombinasi get logik (TAK DAN, TAK ATAU, XATAU, XTAKATAU).",
    game: "match-up",
    draw: 8,
    items: [
      {
        id: "f5-1.3.2-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap nama get logik asas IEEE/ANSI (Jadual 1.3.2, hlm. 41) dengan ciri bentuk simbolnya.",
        pairs: [
          { id: "p1", left: "Get DAN", right: "Sisi input menegak lurus di kiri dan muncung melengkung berbentuk huruf D di kanan" },
          { id: "p2", left: "Get ATAU", right: "Sisi input melengkung ke dalam di kiri dan muncung meruncing tajam di kanan" },
          { id: "p3", left: "Get TAK", right: "Bentuk segi tiga menghala ke kanan dengan bulatan kecil penyongsang pada hujung output" },
          { id: "p4", left: "Bilangan input Get TAK", right: "Mempunyai satu talian input tunggal dan satu talian output sahaja" },
        ],
        explanation:
          "Tiga get logik asas ialah DAN (bentuk D), ATAU (belakang melengkung, hujung tajam) dan TAK (segi tiga berbulatan kecil dengan satu input sahaja).",
      },
      {
        id: "f5-1.3.2-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap kombinasi get logik dalam Jadual 1.3.3 (hlm. 41) dengan binaan get yang menghasilkannya.",
        pairs: [
          { id: "p1", left: "Get TAK DAN", right: "Get DAN diikuti Get TAK" },
          { id: "p2", left: "Get TAK ATAU", right: "Get ATAU diikuti Get TAK" },
          { id: "p3", left: "Get XATAU (Eksklusif ATAU)", right: "Get DAN, TAK dan ATAU yang membentuk A.B' + A'.B" },
          { id: "p4", left: "Get XTAKATAU (Eksklusif TAK-ATAU)", right: "Get DAN, TAK dan TAK ATAU, setara dengan A.B + A'.B'" },
        ],
        explanation:
          "TAK DAN ialah DAN yang outputnya disongsangkan, dan TAK ATAU ialah ATAU yang outputnya disongsangkan. XATAU dibina daripada get DAN, TAK dan ATAU sebagai `A.B' + A'.B` (output 1 apabila input berbeza). XTAKATAU dibina daripada get DAN, TAK dan TAK ATAU. Outputnya ialah songsangan XATAU, iaitu `A.B + A'.B'` (output 1 apabila input sama).",
      },
      {
        id: "f5-1.3.2-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap get kombinasi dengan ciri visual simbol IEEE/ANSI yang membezakannya.",
        pairs: [
          { id: "p1", left: "Simbol Get TAK DAN", right: "Simbol bentuk D (DAN) dengan tambahan bulatan kecil pada muncung output" },
          { id: "p2", left: "Simbol Get TAK ATAU", right: "Simbol meruncing (ATAU) dengan tambahan bulatan kecil pada muncung output" },
          { id: "p3", left: "Simbol Get XATAU", right: "Simbol ATAU dengan satu garisan melengkung selari tambahan pada bahagian input" },
          { id: "p4", left: "Simbol Get XTAKATAU", right: "Simbol XATAU (garisan melengkung tambahan di input) berserta bulatan kecil pada output" },
        ],
        explanation:
          "Bulatan kecil pada hujung output menandakan penyongsangan (TAK), manakala garisan melengkung berganda pada sisi input menandakan get eksklusif (XATAU/XTAKATAU).",
      },
      {
        id: "f5-1.3.2-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan pengelasan dan sebutan rasmi KSSM bagi get-get logik berikut.",
        pairs: [
          { id: "p1", left: "Kumpulan Get Logik Asas", right: "Terdiri daripada tiga get: TAK, DAN, serta ATAU" },
          { id: "p2", left: "Kumpulan Kombinasi Get Logik", right: "Terdiri daripada empat get: TAK DAN, TAK ATAU, XATAU, serta XTAKATAU" },
          { id: "p3", left: "Sebutan penuh XATAU", right: "Eksklusif ATAU" },
          { id: "p4", left: "Sebutan penuh XTAKATAU", right: "Eksklusif TAK-ATAU" },
        ],
        explanation:
          "KSSM mengelaskan 7 get logik kepada 3 get logik asas (TAK, DAN, ATAU) dan 4 kombinasi get logik (TAK DAN, TAK ATAU, XATAU, XTAKATAU).",
      },
      {
        id: "f5-1.3.2-q05",
        kind: "match",
        skill: "analyse",
        prompt:
          "Berdasarkan Jadual 1.3.3 (hlm. 41) dan Latihan Pengukuhan 1.3 Soalan 3 (hlm. 54), padankan rangkaian get asas di sebelah kiri dengan satu simbol get kombinasi yang setara di sebelah kanan.",
        pairs: [
          { id: "p1", left: "Output Get DAN disambung terus ke input Get TAK", right: "Setara dengan satu simbol Get TAK DAN" },
          { id: "p2", left: "Output Get ATAU disambung terus ke input Get TAK", right: "Setara dengan satu simbol Get TAK ATAU" },
          { id: "p3", left: "Output Get XATAU disambung terus ke input Get TAK", right: "Setara dengan satu simbol Get XTAKATAU" },
          { id: "p4", left: "Dua Get TAK disambung secara bersiri pada satu talian input A", right: "Keluaran akhir kembali kepada nilai asal A" },
        ],
        explanation:
          "Menyambung get TAK pada output DAN, ATAU atau XATAU menyongsangkan outputnya menjadi TAK DAN, TAK ATAU dan XTAKATAU; dua penyongsang bersiri pula membatalkan songsangan (`(A')' = A`).",
      },
      {
        id: "f5-1.3.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah antara berikut menyenaraikan **kesemua get logik asas** mengikut DSKP Sains Komputer Tingkatan 5?",
        options: [
          { id: "a", text: "TAK, DAN, dan ATAU" },
          { id: "b", text: "DAN, ATAU, dan XATAU", misconception: "mc-f5-1b-gate-symbols" },
          { id: "c", text: "TAK DAN, TAK ATAU, dan TAK", misconception: "mc-f5-1b-gate-symbols" },
          { id: "d", text: "TAK DAN, XATAU, dan XTAKATAU", misconception: "mc-f5-1b-gate-symbols" },
        ],
        answer: "a",
        explanation:
          "Standard Pembelajaran 1.3.2(i) menetapkan tiga get logik asas ialah `TAK`, `DAN`, dan `ATAU`.",
      },
      {
        id: "f5-1.3.2-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Get logik manakah yang merupakan satu-satunya get yang hanya boleh menerima **satu input tunggal** sahaja?",
        options: [
          { id: "a", text: "Get TAK" },
          { id: "b", text: "Get DAN", misconception: "mc-f5-1b-not-single-input" },
          { id: "c", text: "Get TAK ATAU", misconception: "mc-f5-1b-not-single-input" },
          { id: "d", text: "Get XATAU", misconception: "mc-f5-1b-not-single-input" },
        ],
        answer: "a",
        explanation:
          "Menurut ruangan Tahukah Anda (hlm. 42), jumlah input bagi semua get logik ialah dua atau lebih kecuali get TAK (penyongsang) yang mempunyai satu input sahaja.",
      },
      {
        id: "f5-1.3.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi simbol **bulatan kecil** pada hujung muncung output bagi simbol get `TAK`, `TAK DAN`, `TAK ATAU`, dan `XTAKATAU`?",
        options: [
          { id: "a", text: "Menandakan operasi penyongsangan nilai logik (menukar 0 kepada 1 dan 1 kepada 0)" },
          { id: "b", text: "Menandakan get tersebut mempunyai empat talian input", misconception: "mc-f5-1b-gate-symbols" },
          { id: "c", text: "Menandakan get tersebut melakukan operasi tambah Boolean A + B", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "d", text: "Menandakan sambungan wayar ke bumi (ground)", misconception: "mc-f5-1b-gate-symbols" },
        ],
        answer: "a",
        explanation:
          "Bulatan kecil (inversion bubble) pada muncung simbol IEEE/ANSI menunjukkan output get tersebut disongsangkan oleh tindakan get TAK.",
      },
      {
        id: "f5-1.3.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Seorang murid melukis simbol get `ATAU`, kemudian menambah satu garisan melengkung selari pada bahagian sisi input tanpa sebarang bulatan kecil pada output. Apakah get logik yang telah dilukis?",
        options: [
          { id: "a", text: "Get XATAU (Eksklusif ATAU)" },
          { id: "b", text: "Get TAK ATAU (ATAU diikuti TAK)", misconception: "mc-f5-1b-gate-symbols" },
          { id: "c", text: "Get XTAKATAU (Eksklusif TAK-ATAU)", misconception: "mc-f5-1b-gate-symbols" },
          { id: "d", text: "Get TAK DAN (DAN diikuti TAK)", misconception: "mc-f5-1b-gate-symbols" },
        ],
        answer: "a",
        explanation:
          "Garisan melengkung tambahan pada input simbol ATAU tanpa bulatan kecil di hujung output ialah simbol piawai bagi get `XATAU`. XTAKATAU mempunyai garisan yang sama berserta bulatan kecil, TAK ATAU ialah simbol ATAU dengan bulatan kecil tanpa garisan tambahan, dan TAK DAN berbentuk D dengan bulatan kecil.",
      },
      {
        id: "f5-1.3.2-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Latihan Pengukuhan 1.3 Soalan 3 (hlm. 54), satu isyarat input `A = 1` melalui Get TAK pertama menghasilkan keluaran `(a)`, kemudian melalui Get TAK kedua menghasilkan keluaran `(b)`. Apakah nilai `(a)` dan `(b)`?",
        options: [
          { id: "a", text: "`(a) = 0` dan `(b) = 1`" },
          { id: "b", text: "`(a) = 1` dan `(b) = 0`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "`(a) = 0` dan `(b) = 0`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "d", text: "`(a) = 1` dan `(b) = 1`", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Get TAK pertama menyongsangkan `A = 1` menjadi `(a) = 0`, manakala Get TAK kedua menyongsangkan semula `0` menjadi `(b) = 1` (kembali kepada `A`).",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.3 — Jadual kebenaran dan ungkapan Boolean get logik asas & kombinasi
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.3",
    code: "1.3.3",
    title: "Jadual Kebenaran dan Ungkapan Boolean Get Logik",
    titleMs: "Jadual Kebenaran dan Ungkapan Boolean Get Logik",
    objective:
      "Membina jadual kebenaran serta menulis ungkapan Boolean bagi menerangkan tindakan get logik asas dan kombinasi get logik.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f5-1.3.3-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Jadual 1.3.4 buku teks (hlm. 42), berapakah jumlah baris kebarangkalian gabungan nilai input dalam jadual kebenaran bagi sebuah litar yang mempunyai **3 pemboleh ubah input** (`A`, `B`, dan `C`)?",
        accept: ["8"],
        placeholder: "Bilangan baris...",
        traps: [
          { answer: "6", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "9", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "16", misconception: "mc-f5-1b-truth-table-rows" },
        ],
        explanation:
          "Formula kebarangkalian gabungan input ialah `2ⁿ`. Bagi `n = 3` pemboleh ubah input, `2³ = 8` baris gabungan input (`000` hingga `111`).",
      },
      {
        id: "f5-1.3.3-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Berapakah jumlah kebarangkalian gabungan input dalam jadual kebenaran bagi litar logik yang mempunyai **4 pemboleh ubah input** (`A`, `B`, `C`, dan `D`) seperti Contoh 4 buku teks?",
        accept: ["16"],
        placeholder: "Bilangan baris...",
        traps: [
          { answer: "8", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "12", misconception: "mc-f5-1b-truth-table-rows" },
        ],
        explanation:
          "Bagi `4` pemboleh ubah input, `2⁴ = 16` baris kebarangkalian gabungan input perduaan (`0000` hingga `1111`).",
      },
      {
        id: "f5-1.3.3-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Nyatakan nilai output `F` bagi get **TAK DAN** (`F = (A · B)'`) apabila diberi input `A = 1` dan `B = 1`.",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Bagi `A = 1` dan `B = 1`, operasi DAN menghasilkan `1 · 1 = 1`; selepas disongsangkan oleh bar TAK DAN, output `F` menjadi `0`.",
      },
      {
        id: "f5-1.3.3-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Nyatakan nilai output `F` bagi get **TAK ATAU** (`F = (A + B)'`) apabila diberi input `A = 0` dan `B = 0`.",
        accept: ["1"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "0", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Bagi `A = 0` dan `B = 0`, `A + B = 0`; apabila disongsangkan oleh get TAK ATAU, output `F` ialah `1`.",
      },
      {
        id: "f5-1.3.3-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Nyatakan nilai output `F` bagi get **XATAU** (eksklusif ATAU) apabila kedua-dua input bernilai sama iaitu `A = 1` dan `B = 1`.",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-xor-vs-xnor" }],
        explanation:
          "Jadual 1.3.5 menegaskan sifat get XATAU: jika kedua-dua input bernilai sama (`0,0` atau `1,1`), output yang dihasilkan ialah `0`.",
      },
      {
        id: "f5-1.3.3-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Berdasarkan Latihan Pengayaan 1 Soalan 8 (hlm. 56), nyatakan urutan 4 bit output `w, x, y, z` (dipisahkan koma, atau tanpa pemisah) bagi jadual kebenaran get **XTAKATAU** untuk input `(0,0)`, `(0,1)`, `(1,0)`, dan `(1,1)`.",
        accept: ["1,0,0,1", "1, 0, 0, 1", "1001"],
        placeholder: "4 bit dipisahkan koma...",
        traps: [
          { answer: "0,1,1,0", misconception: "mc-f5-1b-xor-vs-xnor" },
          { answer: "0110", misconception: "mc-f5-1b-xor-vs-xnor" },
          { answer: "1,1,1,0", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        explanation:
          "Output get XTAKATAU ialah songsangan XATAU: ia menghasilkan `1` apabila kedua-dua input sama (`0,0 → 1` dan `1,1 → 1`) serta `0` apabila input berbeza (`0,1 → 0` dan `1,0 → 0`).",
      },
      {
        id: "f5-1.3.3-q07",
        kind: "input",
        skill: "recall",
        prompt:
          "Tulis ungkapan Boolean bagi output `F` sebuah get **ATAU** yang menerima dua input `A` dan `B` (gunakan huruf besar dan simbol operator piawai).",
        accept: ["F = A + B", "A + B", "F = B + A", "B + A"],
        placeholder: "F = ...",
        traps: [
          { answer: "F = A . B", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { answer: "A . B", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "Dalam algebra Boolean (Jadual 1.3.5), operasi get ATAU diwakili oleh tanda tambah: `F = A + B` (dibaca `A ATAU B`).",
      },
      {
        id: "f5-1.3.3-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah padanan get logik dengan ungkapan Boolean yang **tepat** berdasarkan Jadual 1.3.5 buku teks?",
        options: [
          { id: "a", text: "Get DAN: `F = A · B` dan Get ATAU: `F = A + B`" },
          { id: "b", text: "Get DAN: `F = A + B` dan Get ATAU: `F = A · B`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "Get TAK DAN: `F = A + B` dan Get TAK: `F = A · B`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "d", text: "Get XATAU: `F = A · B` dan Get XTAKATAU: `F = A + B`", misconception: "mc-f5-1b-xor-vs-xnor" },
        ],
        answer: "a",
        explanation:
          "Operator titik `·` mewakili pendaraban logik (get DAN), manakala operator `+` mewakili penambahan logik (get ATAU).",
      },
      {
        id: "f5-1.3.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sebuah get logik dua input menghasilkan jujukan output `0, 1, 1, 0` bagi input `(0,0), (0,1), (1,0), (1,1)`. Apakah jenis get logik tersebut?",
        options: [
          { id: "a", text: "Get XATAU (Eksklusif ATAU)" },
          { id: "b", text: "Get ATAU (tambah logik A + B)", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "c", text: "Get XTAKATAU (Eksklusif TAK-ATAU)", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "d", text: "Get TAK ATAU (ATAU diikuti TAK)", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Hanya get XATAU yang menghasilkan `1` apabila input berlainan (`0,1` dan `1,0`) dan menghasilkan `0` apabila kedua-dua input sama (`0,0` dan `1,1`). Sebagai perbandingan, ATAU menghasilkan `0, 1, 1, 1`, XTAKATAU `1, 0, 0, 1` dan TAK ATAU `1, 0, 0, 0`.",
      },
      {
        id: "f5-1.3.3-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Get logik manakah yang menghasilkan output `1` **hanya** apabila kesemua inputnya bernilai `0` (`A = 0` dan `B = 0`), dan `0` bagi kesemua gabungan lain?",
        options: [
          { id: "a", text: "Get TAK ATAU (`F = (A + B)'`)" },
          { id: "b", text: "Get TAK DAN (`F = (A · B)'`)", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "Get DAN (`F = A · B`)", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "d", text: "Get ATAU (`F = A + B`)", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Get ATAU menghasilkan `0, 1, 1, 1`; apabila disongsangkan menjadi get TAK ATAU, jadual kebenarannya menjadi `1, 0, 0, 0`.",
      },
      {
        id: "f5-1.3.3-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Bagi get **TAK DAN** dua input, berapakah bilangan baris dalam jadual kebenarannya yang menghasilkan nilai output `1`?",
        options: [
          { id: "a", text: "3 baris (semua gabungan kecuali `A = 1, B = 1`)" },
          { id: "b", text: "1 baris sahaja (iaitu `A = 1, B = 1`)", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "2 baris sahaja", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "d", text: "4 baris kesemuanya", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Jadual kebenaran get TAK DAN menghasilkan output `1, 1, 1, 0` bagi `(0,0), (0,1), (1,0), (1,1)` — iaitu 3 baris bernilai `1`.",
      },
      {
        id: "f5-1.3.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah dua kegunaan utama membina **jadual kebenaran** mengikut halaman 42 buku teks?",
        options: [
          {
            id: "a",
            text: "Menyemak output get/litar logik serta membuktikan teorem algebra Boolean.",
          },
          {
            id: "b",
            text: "Mengira kos elektrik cip silikon serta menentukan bilangan pin fizikal perumah plastik.",
            misconception: "mc-f5-1b-ic-components",
          },
          {
            id: "c",
            text: "Menukar kod sumber Java terus kepada pangkalan data SQL.",
          },
          {
            id: "d",
            text: "Menggantikan semua get logik dalam komputer dengan suis mekanikal.",
            misconception: "mc-f5-1b-ic-components",
          },
        ],
        answer: "a",
        explanation:
          "Buku teks (hlm. 42) menyatakan jadual kebenaran digunakan untuk menyemak output get/litar logik dan membuktikan kesetaraan teorem algebra Boolean.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.4 — Jadual kebenaran bagi litar logik gabungan dua input
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.4",
    code: "1.3.4",
    title: "Jadual Kebenaran Litar Logik Gabungan Dua Input",
    titleMs: "Jadual Kebenaran Litar Logik Gabungan Dua Input",
    objective:
      "Menjejak nilai keluaran perantaraan setiap get dan melengkapkan jadual kebenaran bagi litar logik gabungan dua input.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f5-1.3.4-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Contoh 5 buku teks (hlm. 46–47): `P = (A · B)'` (Get TAK DAN), `Q = A'` (Get TAK), dan `F = P + Q` (Get ATAU). Apakah nilai output akhir `F` apabila `A = 1` dan `B = 1`?",
        code: "P = (A . B)'\nQ = A'\nF = P + Q\n// Uji bagi A = 1, B = 1",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Apabila `A = 1, B = 1`: `P = (1 · 1)' = 0` dan `Q = 1' = 0`. Maka melalui get ATAU, `F = 0 + 0 = 0`.",
      },
      {
        id: "f5-1.3.4-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Masih pada litar Contoh 5 (`P = (A · B)'`, `Q = A'`, `F = P + Q`), apakah nilai perantaraan `P` dan output akhir `F` (tulis dalam format `P,F`, iaitu dua bit dipisahkan koma) apabila `A = 0` dan `B = 1`?",
        code: "P = (A . B)'\nQ = A'\nF = P + Q\n// Uji bagi A = 0, B = 1",
        accept: ["1,1", "1, 1"],
        placeholder: "P,F",
        traps: [
          { answer: "0,1", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "1,0", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "Bagi `A = 0, B = 1`: `0 · 1 = 0` disongsangkan oleh TAK DAN menjadi `P = 1`; `Q = 0' = 1`; maka `F = 1 + 1 = 1`.",
      },
      {
        id: "f5-1.3.4-q03",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi satu litar gabungan dua input: `P = A'` (Get TAK), `Q = P · B` (Get DAN), dan `F = (Q + A)'` (Get TAK ATAU). Nyatakan nilai `F` apabila `A = 0` dan `B = 0`.",
        code: "P = A'\nQ = P . B\nF = (Q + A)'\n// Input: A = 0, B = 0",
        accept: ["1"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "0", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "`P = 0' = 1`; `Q = 1 · 0 = 0`; `Q + A = 0 + 0 = 0`; selepas melalui get TAK ATAU, `F = 0' = 1`.",
      },
      {
        id: "f5-1.3.4-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Bagi litar yang sama (`P = A'`, `Q = P · B`, `F = (Q + A)'`), nyatakan nilai `F` apabila `A = 0` dan `B = 1`.",
        code: "P = A'\nQ = P . B\nF = (Q + A)'\n// Input: A = 0, B = 1",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-circuit-trace-order" }],
        explanation:
          "`P = 0' = 1`; `Q = 1 · 1 = 1`; `Q + A = 1 + 0 = 1`; disongsangkan oleh TAK ATAU menghasilkan `F = 0`.",
      },
      {
        id: "f5-1.3.4-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak litar berikut: Get 1 ialah `ATAU` (`P = A + B`), Get 2 ialah `TAK DAN` (`Q = (A · B)'`), dan Get 3 ialah `DAN` (`F = P · Q`). Nyatakan jujukan 4 nilai output `F` bagi `(0,0), (0,1), (1,0), (1,1)` dipisahkan koma.",
        code: "P = A + B\nQ = (A . B)'\nF = P . Q",
        accept: ["0,1,1,0", "0, 1, 1, 0", "0110"],
        placeholder: "4 bit dipisahkan koma...",
        traps: [
          { answer: "1,0,0,1", misconception: "mc-f5-1b-xor-vs-xnor" },
          { answer: "0,1,1,1", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        explanation:
          "`(0,0): 0·1=0`; `(0,1): 1·1=1`; `(1,0): 1·1=1`; `(1,1): 1·0=0`. Jujukan `0,1,1,0` ini membuktikan gabungan `(A + B) · (A · B)'` adalah setara dengan get `XATAU`!",
      },
      {
        id: "f5-1.3.4-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Latihan Pengukuhan 1.3 Soalan 6 (hlm. 54): Get 1 (TAK) menerima `A` menghasilkan `P = A'`; Get 2 (ATAU) menerima `P` dan `B` menghasilkan `Q = A' + B`; Get 3 (TAK DAN) menerima `A` dan `B` menghasilkan `R = (A · B)'`; Get 4 (TAK ATAU) menerima `Q` dan `R` menghasilkan `F = (Q + R)'`. Apakah nilai `F` apabila `A = 1` dan `B = 0`?",
        code: "P = A'\nQ = P + B\nR = (A . B)'\nF = (Q + R)'\n// Uji A = 1, B = 0",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Apabila `A = 1, B = 0`: `P = 0`, `Q = 0 + 0 = 0`, tetapi `R = (1 · 0)' = 1`. Maka `Q + R = 0 + 1 = 1`, dan disongsangkan oleh Get 4 (TAK ATAU) menjadi `F = 0`.",
      },
      {
        id: "f5-1.3.4-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi litar `P = (A + B)'` (Get TAK ATAU) dan `F = P · B` (Get DAN). Apakah nilai output `F` apabila `A = 0` dan `B = 1`?",
        code: "P = (A + B)'\nF = P . B\n// Input: A = 0, B = 1",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Apabila `A = 0, B = 1`: `A + B = 1`, maka `P = (1)' = 0`. Seterusnya `F = P · B = 0 · 1 = 0`.",
      },
      {
        id: "f5-1.3.4-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Semasa membina jadual kebenaran bagi sebuah litar logik gabungan yang mengandungi tiga get logik (`P`, `Q`, dan output akhir `F`), apakah langkah terbaik bagi mengelakkan kesilapan?",
        options: [
          {
            id: "a",
            text: "Menyediakan lajur bagi output perantaraan `P` dan `Q` sebelum menilai lajur `F`.",
          },
          {
            id: "b",
            text: "Meneka terus lajur output akhir `F` tanpa mengira nilai keluaran get perantaraan.",
            misconception: "mc-f5-1b-circuit-trace-order",
          },
          {
            id: "c",
            text: "Menggunakan 2 baris input sahaja walaupun litar mempunyai dua pemboleh ubah `A` dan `B`.",
            misconception: "mc-f5-1b-truth-table-rows",
          },
          {
            id: "d",
            text: "Menukar semua get TAK DAN kepada get ATAU terlebih dahulu.",
            misconception: "mc-f5-1b-nand-nor-invert",
          },
        ],
        answer: "a",
        explanation:
          "Jadual 1.3.6 (hlm. 47) menunjukkan output setiap get perantaraan (`P` dan `Q`) dijadikan lajur dalam jadual kebenaran, diisi dari kiri ke kanan, supaya nilai akhir `F` dapat dijejak dengan tepat baris demi baris.",
      },
      {
        id: "f5-1.3.4-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Manakah antara berikut merupakan lajur output akhir `F` dalam Jadual 1.3.6 (Contoh 5: `F = (A · B)' + A'`) bagi baris input `(0,0), (0,1), (1,0), (1,1)`?",
        options: [
          { id: "a", text: "`1, 1, 1, 0`" },
          { id: "b", text: "`0, 0, 0, 1`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "`1, 0, 0, 1`", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "d", text: "`0, 1, 1, 1`", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        answer: "a",
        explanation:
          "Dalam Jadual 1.3.6 (hlm. 47), `F = 1` bagi `(0,0)`, `(0,1)`, dan `(1,0)`, serta `F = 0` hanya apabila `A = 1` dan `B = 1`.",
      },
      {
        id: "f5-1.3.4-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Perhatikan keputusan Jadual 1.3.6 di mana litar `F = (A · B)' + A'` menghasilkan output `1, 1, 1, 0`. Satu get logik tunggal manakah yang mempunyai jadual kebenaran yang **sama persis** dengan keseluruhan litar gabungan tersebut?",
        options: [
          { id: "a", text: "Get TAK DAN" },
          { id: "b", text: "Get DAN", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "Get TAK ATAU", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "d", text: "Get XATAU", misconception: "mc-f5-1b-xor-vs-xnor" },
        ],
        answer: "a",
        explanation:
          "Oleh sebab `A'` sudah terkandung dalam `(A · B)' = A' + B'`, output `1, 1, 1, 0` adalah setara sepenuhnya dengan sebuah get `TAK DAN`!",
      },
      {
        id: "f5-1.3.4-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Diberi litar gabungan `F = (A · B') + (A' · B)`. Apakah nilai `F` apabila `A = 1` dan `B = 0`?",
        options: [
          { id: "a", text: "`1`" },
          { id: "b", text: "`0`", misconception: "mc-f5-1b-circuit-trace-order" },
          { id: "c", text: "`2`", misconception: "mc-f5-1b-binary-current" },
          { id: "d", text: "Tiada output", misconception: "mc-f5-1b-binary-current" },
        ],
        answer: "a",
        explanation:
          "Gantikan `A = 1, B = 0`: `B' = 1` dan `A' = 0`. Maka `(1 · 1) + (0 · 0) = 1 + 0 = 1`.",
      },
      {
        id: "f5-1.3.4-q12",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Jika sebuah litar mempunyai get `XATAU` yang menerima `A` dan `B` menghasilkan `P`, diikuti get `DAN` yang menerima `P` dan `A` menghasilkan `F`, bilakah `F` bernilai `1`?",
        options: [
          { id: "a", text: "Hanya apabila `A = 1` dan `B = 0`" },
          { id: "b", text: "Hanya apabila `A = 1` dan `B = 1`", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "c", text: "Hanya apabila `A = 0` dan `B = 1`", misconception: "mc-f5-1b-circuit-trace-order" },
          { id: "d", text: "Apabila `A = 0` dan `B = 0`", misconception: "mc-f5-1b-xor-vs-xnor" },
        ],
        answer: "a",
        explanation:
          "Supaya `F = P · A = 1`, kedua-dua `A` dan `P` mesti `1`. Jika `A = 1`, get XATAU `P = A ⊕ B` hanya bernilai `1` apabila `B = 0`.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.5 — Membina ungkapan Boolean bagi litar logik gabungan dua input
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.5",
    code: "1.3.5",
    title: "Membina Ungkapan Boolean Litar Logik Gabungan Dua Input",
    titleMs: "Membina Ungkapan Boolean Litar Logik Gabungan Dua Input",
    objective:
      "Menerbitkan ungkapan Boolean langkah demi langkah daripada rajah atau penerangan litar get logik gabungan dua input.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f5-1.3.5-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Rajah 1.3.3 buku teks (hlm. 48): Bahagian 1 menyalurkan input `B` melalui Get TAK menghasilkan `P = B'`. Bahagian 2 menyalurkan `A` dan `P` ke dalam Get DAN menghasilkan `Q`. Tulis ungkapan Boolean bagi `Q` (gunakan tanda `'` untuk bar dan `.` untuk DAN).",
        code: "P = B'\nQ = ____",
        accept: ["A.B'", "A . B'", "AB'", "B'.A", "B'A", "A·B'", "B'·A"],
        placeholder: "Ungkapan bagi Q...",
        traps: [
          { answer: "A+B'", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { answer: "(A.B)'", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        explanation:
          "Get DAN mendarabkan secara logik input `A` dengan `P = B'`, menghasilkan `Q = A.B'` (dibaca `A darab B bar`).",
      },
      {
        id: "f5-1.3.5-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Sambungan Rajah 1.3.3 (hlm. 48): Bahagian 3 menyalurkan `Q` (iaitu `A.B'`) bersama-sama talian `A` ke dalam Get ATAU bagi menghasilkan output akhir `F`. Lengkapkan ungkapan Boolean bagi `F`.",
        code: "Q = A.B'\nF = ________",
        accept: [
          "A.B' + A",
          "A.B'+A",
          "AB' + A",
          "A + A.B'",
          "A + AB'",
          "B'.A + A",
          "B'A + A",
          "A + B'.A",
          "A + B'A",
          "A·B' + A",
          "B'·A + A",
          "A + A·B'",
          "A + B'·A",
          "(A.B') + A",
          "(AB') + A",
          "(B'.A) + A",
          "(B'A) + A",
          "A + (A.B')",
          "A + (AB')",
          "A + (B'.A)",
          "A + (B'A)",
        ],
        placeholder: "Ungkapan Boolean akhir...",
        traps: [
          { answer: "A.B' . A", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { answer: "(A.B' + A)'", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        explanation:
          "Get ATAU menggabungkan kedua-dua inputnya dengan tanda `+`, menghasilkan `F = A.B' + A`.",
      },
      {
        id: "f5-1.3.5-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Input `A` melalui Get TAK menghasilkan `P`, manakala input `B` melalui Get TAK menghasilkan `Q`. Kedua-dua `P` dan `Q` kemudiannya memasuki sebuah Get DAN menghasilkan `F`. Tulis ungkapan Boolean bagi `F` (gunakan `'` sebagai tanda bar).",
        code: "P = A'\nQ = B'\nF = ______",
        accept: ["A'.B'", "A' . B'", "A'B'", "B'.A'", "B'A'", "A'·B'", "B'·A'"],
        placeholder: "Ungkapan Boolean, guna ' sebagai bar...",
        traps: [
          { answer: "(A.B)'", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "A'+B'", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "Oleh sebab setiap input disongsangkan secara berasingan sebelum memasuki get DAN, ungkapannya ialah `A'.B'` (bukannya `(A.B)'`).",
      },
      {
        id: "f5-1.3.5-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam sebuah litar dua input, Get 1 ialah `DAN` yang menerima `A` dan `B` (`P = A.B`), Get 2 ialah `ATAU` yang menerima `A` dan `B` (`Q = A + B`), dan Get 3 ialah `DAN` yang menerima `P` dan `Q`. Lengkapkan ungkapan Boolean bagi output `F`.",
        code: "P = A.B\nQ = A + B\nF = (A.B) _ (A + B)",
        accept: [".", "*", "·", "×"],
        placeholder: "Simbol operator Get 3...",
        traps: [{ answer: "+", misconception: "mc-f5-1b-and-vs-or-boolean" }],
        explanation:
          "Get 3 ialah get DAN, maka hasil `(A.B)` dan `(A + B)` dihubungkan menggunakan operator titik `.` iaitu `F = (A.B) . (A + B)`.",
      },
      {
        id: "f5-1.3.5-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Jika `P = A + B` disalurkan terus ke dalam sebuah Get **TAK** untuk menghasilkan `F`, tulis ungkapan Boolean bagi `F` menggunakan kurungan dan tanda `'`.",
        code: "P = A + B\nF = _______",
        accept: ["(A + B)'", "(A+B)'", "(B + A)'"],
        placeholder: "(...)'",
        traps: [
          { answer: "A' + B'", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "(A . B)'", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "Menyongsangkan keseluruhan hasil `A + B` wajib meletakkan tanda bar/pelengkap pada keseluruhan kurungan: `(A + B)'` (setara dengan get TAK ATAU).",
      },
      {
        id: "f5-1.3.5-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Berapakah bilangan keseluruhan get logik yang terdapat dalam litar yang diwakili oleh ungkapan Boolean `F = (A' . B) + B'` (andaikan setiap tanda `'` menggunakan get TAK berasingan)?",
        accept: ["4"],
        placeholder: "Bilangan get...",
        traps: [
          { answer: "2", misconception: "mc-f5-1b-circuit-trace-order" },
          { answer: "3", misconception: "mc-f5-1b-circuit-trace-order" },
        ],
        explanation:
          "Terdapat 2 get TAK (untuk `A'` dan `B'`), 1 get DAN (untuk `A' . B`), dan 1 get ATAU (untuk `+`), menjadikan jumlahnya `4` get logik.",
      },
      {
        id: "f5-1.3.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan litar antara ungkapan Boolean `F = A' · B'` dengan `F = (A · B)'`?",
        options: [
          {
            id: "a",
            text: "`A' · B'` menyongsangkan setiap input sebelum Get DAN; `(A · B)'` menyongsangkan output Get DAN.",
          },
          {
            id: "b",
            text: "Tiada perbezaan kerana bar boleh dipindahkan ke dalam kurungan, jadi jadual kebenarannya sama.",
            misconception: "mc-f5-1b-nand-nor-invert",
          },
          {
            id: "c",
            text: "`A' · B'` menggabungkan dua input bersongsang dengan Get ATAU; `(A · B)'` menggunakan Get XATAU.",
            misconception: "mc-f5-1b-and-vs-or-boolean",
          },
          {
            id: "d",
            text: "`(A · B)'` hanya memerlukan Get DAN kerana bar di luar kurungan tidak memerlukan Get TAK.",
            misconception: "mc-f5-1b-nand-nor-invert",
          },
        ],
        answer: "a",
        explanation:
          "Dalam `A' · B'`, `A` dan `B` disongsangkan secara berasingan (dua get TAK) sebelum memasuki get DAN. Dalam `(A · B)'`, `A` dan `B` didarab dahulu dan hasilnya disongsangkan (get TAK DAN). Jadual kebenarannya berbeza: `A' · B'` bernilai `1` hanya bagi `(0,0)`, manakala `(A · B)'` bernilai `1` bagi `(0,0), (0,1), (1,0)`.",
      },
      {
        id: "f5-1.3.5-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam Latihan Pengukuhan 1.3 Soalan 6 (hlm. 54): Get 1 (TAK) menghasilkan `A'`, Get 2 (ATAU) menggabungkan `A'` dengan `B`, Get 3 (TAK DAN) menggabungkan `A` dengan `B`, dan Get 4 (TAK ATAU) menggabungkan keluaran Get 2 dan Get 3. Manakah ungkapan Boolean penuh bagi `F`?",
        options: [
          { id: "a", text: "`F = ((A' + B) + (A · B)')'`" },
          { id: "b", text: "`F = (A' · B) + (A · B)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "`F = (A + B)' · (A + B)`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "d", text: "`F = A' + B + (A · B)'` (tanpa bar pada Get 4)", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Keluaran Get 2 ialah `(A' + B)` dan keluaran Get 3 ialah `(A · B)'`. Oleh sebab Get 4 ialah get TAK ATAU, kedua-dua keluaran itu ditambah (`+`) dan keseluruhan hasilnya dibarkan (`'`).",
      },
      {
        id: "f5-1.3.5-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Latihan Pengayaan 1 Soalan 8 (hlm. 57), sebuah litar menerima 3 input: `A` dan `B` masuk ke Get TAK DAN menghasilkan `P`, manakala `C` masuk ke Get TAK menghasilkan `Q`. Akhirnya `P`, input `B` dan `Q` masuk ke satu Get DAN menghasilkan `X`. Apakah ungkapan Boolean bagi `X`?",
        options: [
          { id: "a", text: "`X = (A · B)' · B · C'`" },
          { id: "b", text: "`X = (A · B)' + B + C'`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "`X = A' · B' · B · C'`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "d", text: "`X = ((A · B) · B · C)'`", misconception: "mc-f5-1b-circuit-trace-order" },
        ],
        answer: "a",
        explanation:
          "`P = (A · B)'` daripada get TAK DAN dan `Q = C'` daripada get TAK. Get DAN terakhir menggabungkan `P`, `B` dan `Q` menjadi `X = (A · B)' · B · C'`.",
      },
      {
        id: "f5-1.3.5-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah menerbitkan ungkapan Boolean bagi litar Rajah 1.3.3 (hlm. 48) mengikut tertib daripada input ke output akhir.",
        steps: [
          { id: "s1", text: "Kenal pasti dua pemboleh ubah input litar iaitu A dan B serta pecahkan litar mengikut bahagian get" },
          { id: "s2", text: "Tentukan keluaran Get TAK yang menerima input B sebagai P = B'" },
          { id: "s3", text: "Gabungkan input A dan P melalui Get DAN untuk memperoleh Q = A . B'" },
          { id: "s4", text: "Gabungkan keluaran Q dan talian input A melalui Get ATAU menjadi F = A . B' + A" },
        ],
        misconception: "mc-f5-1b-circuit-trace-order",
        explanation:
          "Buku teks membahagikan litar kepada Bahagian 1 (`P = B'`), Bahagian 2 (`Q = A . B'`), dan Bahagian 3 (`F = A . B' + A`) mengikut aliran isyarat dari kiri ke kanan.",
      },
      {
        id: "f5-1.3.5-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah penerbitan ungkapan Boolean bagi litar Contoh 5 (`F = (A · B)' + A'`) dari peringkat input sehingga output.",
        steps: [
          { id: "s1", text: "Salurkan input A dan B ke dalam Get TAK DAN untuk menghasilkan keluaran P = (A . B)'" },
          { id: "s2", text: "Salurkan cabang input A ke dalam Get TAK untuk menghasilkan keluaran songsang Q = A'" },
          { id: "s3", text: "Masukkan kedua-dua keluaran P dan Q ke dalam Get ATAU pada peringkat akhir" },
          { id: "s4", text: "Tulis ungkapan penuh output sebagai F = (A . B)' + A'" },
        ],
        altOrders: [["s2", "s1", "s3", "s4"]],
        misconception: "mc-f5-1b-circuit-trace-order",
        explanation:
          "Setiap cabang perantaraan (`P` dan `Q`) diterbitkan dahulu sebelum digabungkan pada get ATAU terakhir. Cabang `P` dan `Q` berada pada peringkat yang sama dan tidak bergantung antara satu sama lain, jadi `P` atau `Q` boleh diterbitkan dahulu.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.6 — Menghasilkan litar get logik & jadual kebenaran berdasarkan pernyataan logik
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.6",
    code: "1.3.6",
    title: "Litar Get Logik dan Jadual Kebenaran daripada Pernyataan Logik",
    titleMs: "Litar Get Logik dan Jadual Kebenaran daripada Pernyataan Logik",
    objective:
      "Menukar pernyataan logik kepada ungkapan Boolean, menentukan binaan get logik setiap sebutan dan menghasilkan jadual kebenarannya.",
    game: "code-complete",
    draw: 9,
    items: [
      {
        id: "f5-1.3.6-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk contoh pada halaman 50 buku teks: tukarkan syarat pernyataan logik `(A = 0 DAN B = 0)` kepada sebutan ungkapan Boolean (gunakan tanda `'` untuk bar dan `.` untuk DAN).",
        accept: ["A'.B'", "A' . B'", "A'B'", "B'.A'", "B'A'", "A'·B'", "B'·A'"],
        placeholder: "Sebutan Boolean...",
        traps: [
          { answer: "A.B", misconception: "mc-f5-1b-statement-to-boolean" },
          { answer: "(A.B)'", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "A'+B'", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "Syarat `A = 0` diwakili oleh `A'` (melalui get TAK) dan `B = 0` diwakili oleh `B'`, lalu dihubungkan oleh get DAN menjadi `A'.B'`.",
      },
      {
        id: "f5-1.3.6-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Tukarkan syarat pernyataan logik `(A = 1 DAN B = 0)` kepada sebutan ungkapan Boolean (gunakan `'` untuk bar).",
        accept: ["A.B'", "A . B'", "AB'", "B'.A", "B'A", "A·B'", "B'·A"],
        placeholder: "Sebutan Boolean...",
        traps: [
          { answer: "A'.B", misconception: "mc-f5-1b-statement-to-boolean" },
          { answer: "A+B'", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        explanation:
          "`A = 1` kekal sebagai `A`, manakala `B = 0` disongsangkan oleh satu get TAK menjadi `B'`, dihubungkan dengan get DAN sebagai `A.B'`.",
      },
      {
        id: "f5-1.3.6-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Berdasarkan Langkah 2 pada halaman 50 buku teks, berapakah bilangan get logik asas yang diperlukan untuk membina bahagian sebutan `A' · B'` sahaja?",
        accept: ["3"],
        placeholder: "Bilangan get...",
        traps: [
          { answer: "1", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "2", misconception: "mc-f5-1b-statement-to-boolean" },
        ],
        explanation:
          "Langkah 2 buku teks (hlm. 50) menerangkan tiga get terlibat: dua get TAK untuk menghasilkan `A'` dan `B'`, serta satu get DAN bagi menghubungkan `(A' DAN B')`.",
      },
      {
        id: "f5-1.3.6-q04",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Jadual 1.3.7 buku teks (hlm. 51) bagi ungkapan `F = A'B' + AB + AB'`, apakah nilai output `F` apabila `A = 0` dan `B = 1`?",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Apabila `A = 0, B = 1`: `A'B' = 1·0 = 0`, `AB = 0·1 = 0`, dan `AB' = 0·0 = 0`. Maka `F = 0 + 0 + 0 = 0`.",
      },
      {
        id: "f5-1.3.6-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Aktiviti 5(a) buku teks (hlm. 51): `Nilai output F = 1, jika (A = 0 ATAU B = 0) ATAU (A = 1 DAN B = 0)`. Apakah nilai output `F` apabila `A = 1` dan `B = 1`?",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Apabila `A = 1` dan `B = 1`: syarat `(A = 0 ATAU B = 0)` adalah palsu (`0`), dan syarat `(A = 1 DAN B = 0)` juga palsu (`0`). Maka `F = 0`.",
      },
      {
        id: "f5-1.3.6-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Aktiviti 5(b) buku teks (hlm. 51): `Q = (A' · B') + (A · B)'`. Nyatakan nilai `Q` apabila `A = 0` dan `B = 0`.",
        accept: ["1"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "0", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Apabila `A = 0, B = 0`: `A' = 1` dan `B' = 1`, menjadikan `A' · B' = 1 · 1 = 1`. `A · B = 0`, jadi `(A · B)' = 1`. Maka `Q = 1 + 1 = 1`.",
      },
      {
        id: "f5-1.3.6-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Diberi pernyataan logik: `Output F = 1 jika (A = 0 DAN B = 1) ATAU (A = 1 DAN B = 0)`. Manakah ungkapan Boolean yang mewakili pernyataan tersebut dengan tepat?",
        options: [
          { id: "a", text: "`F = A'·B + A·B'`" },
          { id: "b", text: "`F = A·B + A'·B'`", misconception: "mc-f5-1b-statement-to-boolean" },
          { id: "c", text: "`F = (A + B') · (A' + B)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "d", text: "`F = (A·B)' + (A·B)'`", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "`(A = 0 DAN B = 1)` menjadi `A'·B`, `(A = 1 DAN B = 0)` menjadi `A·B'`, dan kata hubung `ATAU` diwakili oleh `+`.",
      },
      {
        id: "f5-1.3.6-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam contoh pembinaan litar bagi `F = A'B' + AB + AB'` pada halaman 50 buku teks, apakah get logik yang digunakan pada **Langkah 5** untuk menggabungkan ketiga-tiga cabang hasil darab (`A'B'`, `AB`, dan `AB'`)?",
        options: [
          { id: "a", text: "Get ATAU tiga input" },
          { id: "b", text: "Get DAN tiga input", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "Get TAK tiga input", misconception: "mc-f5-1b-not-single-input" },
          { id: "d", text: "Get TAK DAN satu input", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Ketiga-tiga sebutan dihubungkan dengan operator `+` (ATAU), maka Langkah 5 menggunakan sebuah get ATAU berinput tiga untuk menghasilkan output `F`.",
      },
      {
        id: "f5-1.3.6-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Manakah pernyataan logik yang sepadan dengan ungkapan Boolean `F = (A + B') · A'`?",
        options: [
          { id: "a", text: "`F = 1` jika `(A = 1 ATAU B = 0)` DAN `(A = 0)`" },
          { id: "b", text: "`F = 1` jika `(A = 0 DAN B = 1)` ATAU `(A = 1)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "`F = 1` jika `(A = 1 ATAU B = 1)` DAN `(A = 1)`", misconception: "mc-f5-1b-statement-to-boolean" },
          { id: "d", text: "`F = 1` jika `(A = 0 ATAU B = 0)` ATAU `(A = 0)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        answer: "a",
        explanation:
          "`(A + B')` bermaksud `(A = 1 ATAU B = 0)`, titik `·` bermaksud `DAN`, manakala `A'` bermaksud `(A = 0)`.",
      },
      {
        id: "f5-1.3.6-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah membina litar get logik dan jadual kebenaran daripada pernyataan logik mengikut kaedah halaman 50 buku teks.",
        steps: [
          { id: "s1", text: "Kenal pasti dan kira bilangan pemboleh ubah input yang terlibat (contohnya A dan B)" },
          { id: "s2", text: "Pecahkan ungkapan Boolean kepada sebutan-sebutan kecil dan tentukan get TAK serta get DAN bagi setiap sebutan" },
          { id: "s3", text: "Hubungkan keluaran semua sebutan menggunakan get ATAU bagi membentuk rajah litar logik lengkap" },
          { id: "s4", text: "Bina jadual kebenaran dengan menyenaraikan lajur input, lajur setiap get perantaraan dan lajur output akhir F" },
        ],
        misconception: "mc-f5-1b-circuit-trace-order",
        explanation:
          "Kaedah sistematik buku teks bermula dengan mengenal pasti input, membina sub-litar setiap sebutan, menggabungkannya pada get akhir, dan mengesahkan output melalui jadual kebenaran.",
      },
      {
        id: "f5-1.3.6-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah penterjemahan pernyataan `F = 1 jika (A = 0 DAN B = 0) ATAU (A = 1 DAN B = 1)` kepada litar get logik.",
        steps: [
          { id: "s1", text: "Terjemah syarat pertama (A = 0 DAN B = 0) kepada A'.B' menggunakan dua get TAK dan satu get DAN" },
          { id: "s2", text: "Terjemah syarat kedua (A = 1 DAN B = 1) kepada A.B menggunakan satu get DAN" },
          { id: "s3", text: "Sambungkan keluaran A'.B' dan A.B ke dalam satu get ATAU untuk menghasilkan F" },
          { id: "s4", text: "Uji keempat-empat baris input (0,0), (0,1), (1,0), (1,1) dalam jadual kebenaran" },
        ],
        altOrders: [["s2", "s1", "s3", "s4"]],
        misconception: "mc-f5-1b-statement-to-boolean",
        explanation:
          "Setiap syarat `DAN` dibina sebagai cabang get DAN (dengan get TAK bagi input bernilai 0), kemudian digabungkan melalui get ATAU dan diuji dalam jadual kebenaran. Kedua-dua cabang tidak bergantung antara satu sama lain, jadi syarat pertama atau kedua boleh diterjemah dahulu.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3.7 — Penghasilan litar get logik, jadual kebenaran & ungkapan Boolean dalam penyelesaian masalah
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3.7",
    code: "1.3.7",
    title: "Penyelesaian Masalah Litar Get Logik, Jadual Kebenaran & Boolean",
    titleMs: "Penyelesaian Masalah Litar Get Logik, Jadual Kebenaran & Boolean",
    objective:
      "Menyelesaikan masalah dunia sebenar seperti sistem penggera dan lampu isyarat dengan menghasilkan ungkapan Boolean, litar get logik serta jadual kebenaran yang lengkap.",
    game: "trace-predict",
    draw: 10,
    items: [
      {
        id: "f5-1.3.7-q01",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Contoh 6 buku teks (hlm. 52, Sistem Penggera): siren `F` akan berbunyi (`1`) jika `(A = ON DAN B = ON)` ATAU `(A = OFF DAN B = OFF)` iaitu `F = A·B + A'·B'`. Adakah siren berbunyi (`1`) atau senyap (`0`) apabila suis `A = 0 (OFF)` dan `B = 0 (OFF)`?",
        accept: ["1"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "0", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Apabila kedua-dua `A = 0` dan `B = 0`, sebutan `A'·B' = 1 · 1 = 1`, maka `F = 0 + 1 = 1` (siren berbunyi).",
      },
      {
        id: "f5-1.3.7-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Masih pada Sistem Penggera Contoh 6 (`F = A·B + A'·B'`), nyatakan keadaan output `F` (`0` atau `1`) apabila penderia `A = 1 (ON)` tetapi penderia `B = 0 (OFF)`.",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-xor-vs-xnor" }],
        explanation:
          "Apabila `A = 1, B = 0`: `A·B = 0` dan `A'·B' = 0 · 1 = 0`, maka `F = 0` (siren tidak berbunyi).",
      },
      {
        id: "f5-1.3.7-q03",
        kind: "input",
        skill: "analyse",
        prompt:
          "Merujuk Contoh 6 (hlm. 52), buku teks menyatakan bahawa cabang `A' · B'` adalah **setara** dengan satu get kombinasi tunggal mengikut hukum De Morgan `(A + B)' = A' · B'`. Namakan get kombinasi tunggal tersebut.",
        accept: ["TAK ATAU", "get TAK ATAU", "NOR", "TAK-ATAU", "get TAK-ATAU", "get NOR"],
        placeholder: "Nama get logik...",
        traps: [
          { answer: "TAK DAN", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "XATAU", misconception: "mc-f5-1b-xor-vs-xnor" },
        ],
        explanation:
          "Mengikut catatan pada Langkah 4 Contoh 6 (hlm. 52), `(A + B)' = A' · B'`, maka dua get TAK dan satu get DAN bagi `A'·B'` boleh digantikan terus dengan satu get `TAK ATAU`!",
      },
      {
        id: "f5-1.3.7-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 6 buku teks (hlm. 52, Sistem Lampu Isyarat 3 input `A`, `B`, `C`): berapakah jumlah baris keseluruhan dalam jadual kebenaran bagi menguji semua gabungan input lampu isyarat tersebut?",
        accept: ["8"],
        placeholder: "Jumlah baris...",
        traps: [
          { answer: "3", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "6", misconception: "mc-f5-1b-truth-table-rows" },
        ],
        explanation:
          "Sistem lampu isyarat tersebut menggunakan 3 input (`A`, `B`, dan `C`), maka jadual kebenarannya mempunyai `2³ = 8` baris.",
      },
      {
        id: "f5-1.3.7-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Dalam Sistem Lampu Isyarat Aktiviti 6 (hlm. 52), output `F = 1` hanya apabila tepat satu input bernilai `ON (1)` dan dua lagi `OFF (0)` (`F = A·B'·C' + A'·B·C' + A'·B'·C`). Berapakah nilai `F` jika `A = 1`, `B = 1`, dan `C = 0`?",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Bagi `A = 1, B = 1, C = 0`, ketiga-tiga sebutan `1·0·1`, `0·1·1`, dan `0·0·0` bernilai `0`, lalu `F = 0` (mengelakkan dua lampu menyala serentak!).",
      },
      {
        id: "f5-1.3.7-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Sebuah mesin penyiram tanaman automatik menyala (`F = 1`) apabila tanah kering (`K = 1`) **DAN** waktu bukan tengah hari panas (`P = 0`), iaitu `F = K · P'`. Apakah nilai `F` apabila tanah kering (`K = 1`) dan waktu tengah hari panas (`P = 1`)?",
        accept: ["0"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "1", misconception: "mc-f5-1b-statement-to-boolean" }],
        explanation:
          "Apabila `K = 1` dan `P = 1`, nilai `P' = 0`. Maka `F = 1 · 0 = 0` (penyiram tidak diaktifkan pada tengah hari panas).",
      },
      {
        id: "f5-1.3.7-q07",
        kind: "input",
        skill: "trace",
        prompt:
          "Merujuk Latihan Pengayaan 1 Soalan 7 (hlm. 57): diberi ungkapan 3 input `Q = A·B·C + (A·B·C)'`. Apakah nilai `Q` bagi sebarang gabungan input `A, B, C` (contohnya `A = 1, B = 0, C = 1`)?",
        accept: ["1"],
        placeholder: "0 atau 1...",
        traps: [{ answer: "0", misconception: "mc-f5-1b-nand-nor-invert" }],
        explanation:
          "Dalam algebra Boolean, sebarang sebutan `X` yang di-ATAU-kan dengan pelengkapnya `X'` (`X + X'`) sentiasa menghasilkan nilai `1`!",
      },
      {
        id: "f5-1.3.7-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Merujuk Aktiviti 6 buku teks (hlm. 52): Lampu isyarat mengeluarkan `F = 1` jika `(A = ON, B = OFF, C = OFF)` ATAU `(A = OFF, B = ON, C = OFF)` ATAU `(A = OFF, B = OFF, C = ON)`. Manakah ungkapan Boolean yang betul?",
        options: [
          { id: "a", text: "`F = A·B'·C' + A'·B·C' + A'·B'·C`" },
          { id: "b", text: "`F = A·B·C + A'·B'·C'`", misconception: "mc-f5-1b-statement-to-boolean" },
          { id: "c", text: "`F = (A + B' + C') · (A' + B + C') · (A' + B' + C)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "d", text: "`F = A'·B·C + A·B'·C + A·B·C'`", misconception: "mc-f5-1b-statement-to-boolean" },
        ],
        answer: "a",
        explanation:
          "Setiap keadaan `ON` diwakili oleh pemboleh ubah asal dan keadaan `OFF` diwakili oleh tanda bar `'`; ketiga-tiga keadaan dihubungkan oleh operator `+` (ATAU).",
      },
      {
        id: "f5-1.3.7-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Perhatikan Sistem Penggera Contoh 6 (`F = A·B + A'·B'`) yang menghasilkan output `1, 0, 0, 1` bagi `(0,0), (0,1), (1,0), (1,1)`. Jika seorang jurutera ingin menggantikan keseluruhan litar tersebut dengan **satu get kombinasi tunggal** untuk menjimatkan saiz cip, get manakah yang patut dipilih?",
        options: [
          { id: "a", text: "Get XTAKATAU (Eksklusif TAK-ATAU)" },
          { id: "b", text: "Get XATAU (Eksklusif ATAU)", misconception: "mc-f5-1b-xor-vs-xnor" },
          { id: "c", text: "Get TAK DAN", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "d", text: "Get TAK ATAU", misconception: "mc-f5-1b-nand-nor-invert" },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda (hlm. 52) menerangkan bahawa persamaan Boolean memudahkan pengubahsuaian saiz litar melalui penggantian get; output `1, 0, 0, 1` adalah setara sepenuhnya dengan satu get `XTAKATAU`.",
      },
      {
        id: "f5-1.3.7-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sebuah peti besi bank hanya boleh dibuka (`F = 1`) apabila Pengurus menekan suis kelulusan (`M = 1`) **DAN** sekurang-kurangnya seorang daripada dua juruwang (`J1 = 1` **ATAU** `J2 = 1`) mengesahkan kunci. Manakah ungkapan Boolean yang tepat?",
        options: [
          { id: "a", text: "`F = M · (J1 + J2)`" },
          { id: "b", text: "`F = M + (J1 · J2)`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "`F = M' · (J1 + J2)'`", misconception: "mc-f5-1b-statement-to-boolean" },
          { id: "d", text: "`F = M · J1 · J2`", misconception: "mc-f5-1b-and-vs-or-boolean" },
        ],
        answer: "a",
        explanation:
          "Sekurang-kurangnya seorang juruwang diwakili oleh `(J1 + J2)`, kemudian di-DAN-kan dengan kelulusan wajib Pengurus `M`, menghasilkan `F = M · (J1 + J2)`.",
      },
      {
        id: "f5-1.3.7-q11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Merujuk Latihan Pengayaan 1 Soalan 9 (hlm. 57): `Q = A·B·C + A·(B' + C')`. Apakah nilai `Q` apabila `A = 1`, `B = 1`, dan `C = 0`?",
        options: [
          { id: "a", text: "`1`" },
          { id: "b", text: "`0`", misconception: "mc-f5-1b-circuit-trace-order" },
          { id: "c", text: "`2`", misconception: "mc-f5-1b-binary-current" },
          { id: "d", text: "Ralat litar", misconception: "mc-f5-1b-circuit-trace-order" },
        ],
        answer: "a",
        explanation:
          "Gantikan `A = 1, B = 1, C = 0`: `A·B·C = 1·1·0 = 0`, manakala `A·(B' + C') = 1·(0 + 1) = 1·1 = 1`. Maka `Q = 0 + 1 = 1`.",
      },
      {
        id: "f5-1.3.7-q12",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah jurutera komputer menulis ungkapan Boolean terlebih dahulu semasa mereka bentuk litar bersepadu bagi sesuatu sistem kawalan?",
        options: [
          {
            id: "a",
            text: "Supaya litar boleh dipermudah atau digantikan dengan get yang setara tanpa mengubah output.",
          },
          {
            id: "b",
            text: "Kerana cip silikon hanya boleh berfungsi selepas kertas jadual kebenaran dimasukkan ke dalam perumah plastik.",
            misconception: "mc-f5-1b-ic-components",
          },
          {
            id: "c",
            text: "Supaya semua get logik boleh dibuang dan digantikan dengan perintang sahaja.",
            misconception: "mc-f5-1b-ic-components",
          },
          {
            id: "d",
            text: "Untuk menukar sistem perduaan komputer kepada sistem perpuluhan.",
            misconception: "mc-f5-1b-binary-current",
          },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda (hlm. 52) menekankan bahawa ungkapan Boolean membolehkan litar asas (DAN, TAK, ATAU) dipermudah atau digantikan dengan get kombinasi (TAK DAN / TAK ATAU) yang lebih kompak tetapi menghasilkan output yang sama.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 1.3 — Cabaran Penguasaan 1.3: Get Logik (Boss)
  // -------------------------------------------------------------------------
  {
    id: "f5-1.3",
    code: "1.3",
    title: "Cabaran Penguasaan 1.3: Get Logik",
    titleMs: "Cabaran Penguasaan 1.3: Get Logik",
    objective:
      "Menguasai sepenuhnya binaan dan evolusi litar bersepadu, simbol get logik asas & kombinasi, jadual kebenaran, ungkapan Boolean serta penyelesaian masalah litar logik.",
    game: "escape-room",
    boss: true,
    draw: 9,
    items: [
      {
        id: "f5-1.3-b01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan setiap get logik berikut kepada kumpulan Get Logik Asas atau Kombinasi Get Logik mengikut DSKP Sains Komputer Tingkatan 5.",
        buckets: [
          { id: "asas", label: "Get Logik Asas" },
          { id: "komb", label: "Kombinasi Get Logik" },
        ],
        cards: [
          { id: "c1", text: "Get DAN (`F = A · B`) dan Get ATAU (`F = A + B`)", bucket: "asas", misconception: "mc-f5-1b-gate-symbols" },
          { id: "c2", text: "Get TAK (`F = A'`, penyongsang satu input)", bucket: "asas", misconception: "mc-f5-1b-not-single-input" },
          { id: "c3", text: "Get TAK DAN (`F = (A · B)'`) dan Get TAK ATAU (`F = (A + B)'`)", bucket: "komb", misconception: "mc-f5-1b-gate-symbols" },
          { id: "c4", text: "Get XATAU dan Get XTAKATAU", bucket: "komb", misconception: "mc-f5-1b-gate-symbols" },
        ],
        explanation:
          "Get logik asas terdiri daripada TAK, DAN, dan ATAU, manakala kombinasi get logik terdiri daripada TAK DAN, TAK ATAU, XATAU, dan XTAKATAU.",
      },
      {
        id: "f5-1.3-b02",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap get logik dua input dengan sifat output jadual kebenarannya yang unik.",
        pairs: [
          { id: "p1", left: "Get DAN", right: "Menghasilkan output 1 hanya apabila kedua-dua input bernilai 1" },
          { id: "p2", left: "Get TAK ATAU", right: "Menghasilkan output 1 hanya apabila kedua-dua input bernilai 0" },
          { id: "p3", left: "Get XATAU", right: "Menghasilkan output 0 apabila kedua-dua input mempunyai nilai yang sama" },
          { id: "p4", left: "Get XTAKATAU", right: "Menghasilkan output 1 apabila kedua-dua input mempunyai nilai yang sama" },
        ],
        explanation:
          "Empat ciri penentu ini memudahkan pengecaman pantas sebarang jadual kebenaran 2-input dalam peperiksaan SPM.",
      },
      {
        id: "f5-1.3-b03",
        kind: "input",
        skill: "trace",
        prompt:
          "Jejak litar logik gabungan berikut: `P = (A + B)'`, `Q = A ⊕ B` (get XATAU), dan `F = P + Q`. Nyatakan jujukan 4 bit output `F` bagi `(0,0), (0,1), (1,0), (1,1)` dipisahkan koma.",
        code: "P = (A + B)'\nQ = A XATAU B\nF = P + Q",
        accept: ["1,1,1,0", "1, 1, 1, 0", "1110"],
        placeholder: "4 bit dipisahkan koma...",
        traps: [
          { answer: "0,1,1,0", misconception: "mc-f5-1b-circuit-trace-order" },
          { answer: "1,0,0,0", misconception: "mc-f5-1b-circuit-trace-order" },
          { answer: "0,1,1,1", misconception: "mc-f5-1b-nand-nor-invert" },
          { answer: "1,0,0,1", misconception: "mc-f5-1b-xor-vs-xnor" },
        ],
        explanation:
          "`P` bernilai `1,0,0,0` dan `Q` bernilai `0,1,1,0`. Apabila digabungkan melalui get ATAU (`P + Q`), output `F` ialah `1,1,1,0`. Jawapan `0,1,1,0` atau `1,0,0,0` hanya mengambil satu cabang (`Q` atau `P`), manakala `0,1,1,1` terlupa songsangan get TAK ATAU dan `1,0,0,1` menukar XATAU dengan XTAKATAU.",
      },
      {
        id: "f5-1.3-b04",
        kind: "input",
        skill: "apply",
        prompt:
          "Sebuah litar keselamatan makmal mempunyai **5 penderia input** berasingan (`A, B, C, D, E`). Berapakah jumlah baris kebarangkalian gabungan input dalam jadual kebenaran penuh litar tersebut?",
        accept: ["32"],
        placeholder: "Jumlah baris...",
        traps: [
          { answer: "10", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "16", misconception: "mc-f5-1b-truth-table-rows" },
          { answer: "25", misconception: "mc-f5-1b-truth-table-rows" },
        ],
        explanation:
          "Mengikut formula `2ⁿ`, bagi `5` pemboleh ubah input, jumlah kebarangkalian gabungan input ialah `2⁵ = 32` baris.",
      },
      {
        id: "f5-1.3-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Seorang murid menterjemah dan menjejak sistem kipas automatik `F = (S · P') + M` bagi input `S = 1, P = 1, M = 0`. Klik baris langkah kerja murid yang mengandungi **ralat logik Boolean**.",
        lines: [
          "// Diberi ungkapan F = (S . P') + M dengan S = 1, P = 1, M = 0",
          "Langkah 1: Songsangkan P = 1 melalui Get TAK menjadi P' = 1",
          "Langkah 2: Darabkan S dengan P' melalui Get DAN untuk mendapat hasil perantaraan",
          "Langkah 3: Tambahkan hasil perantaraan dengan M melalui Get ATAU untuk mendapat F",
        ],
        answer: 1,
        lineTraps: {
          "0": "mc-f5-1b-statement-to-boolean",
          "2": "mc-f5-1b-and-vs-or-boolean",
          "3": "mc-f5-1b-and-vs-or-boolean",
        },
        explanation:
          "Pada Langkah 1 (baris 2), apabila `P = 1` melalui Get TAK, nilainya wajib disongsangkan menjadi `P' = 0` (bukannya kekal `1`). Langkah 2 dan 3 betul: `S · P'` menggunakan get DAN dan `+ M` menggunakan get ATAU, jadi `F = (1 · 0) + 0 = 0`.",
      },
      {
        id: "f5-1.3-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Semak terjemahan pernyataan logik kepada ungkapan Boolean di bawah dan klik baris yang mempunyai **kesilapan terjemahan**.",
        lines: [
          "Pernyataan: F = 1 jika (A = 0 DAN B = 1) ATAU (A = 1 DAN B = 1)",
          "Cabang 1: Syarat (A = 0 DAN B = 1) ditulis sebagai A . B'",
          "Cabang 2: Syarat (A = 1 DAN B = 1) ditulis sebagai A . B",
          "Gabungan ATAU: Ungkapan dihubungkan dengan simbol tambah '+'",
        ],
        answer: 1,
        lineTraps: {
          "2": "mc-f5-1b-statement-to-boolean",
          "3": "mc-f5-1b-and-vs-or-boolean",
        },
        explanation:
          "Pada baris 2, syarat `(A = 0 DAN B = 1)` memerlukan bar pada `A` (kerana `A = 0`) dan tiada bar pada `B` (kerana `B = 1`), iaitu `A' . B` dan bukannya `A . B'`.",
      },
      {
        id: "f5-1.3-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun empat langkah penyelesaian masalah pembinaan litar sistem penggera dalam Contoh 6 buku teks (hlm. 51–52) mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Tulis pernyataan/ungkapan logik bagi mewakili situasi masalah yang diberikan" },
          { id: "s2", text: "Tukar dan tulis semula pernyataan logik dalam bentuk ungkapan Boolean" },
          { id: "s3", text: "Lukis rajah litar get logik lengkap bagi mewakili ungkapan Boolean tersebut" },
          { id: "s4", text: "Bina jadual kebenaran bagi mengesahkan output litar terhadap semua gabungan input" },
        ],
        misconception: "mc-f5-1b-circuit-trace-order",
        explanation:
          "Contoh 6 menetapkan 4 langkah piawai: pernyataan logik → ungkapan Boolean → rajah litar get logik → jadual kebenaran.",
      },
      {
        id: "f5-1.3-b08",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih **semua** pernyataan yang **benar** mengenai litar bersepadu (IC) dan algebra get logik.",
        options: [
          { id: "a", text: "Ungkapan `(A + B)'` adalah setara dengan `A' · B'` (get TAK ATAU setara dengan input bersongsang ke get DAN)." },
          { id: "b", text: "Litar bersepadu GSI (Penyepaduan skala giga) memuatkan lebih daripada 1,000,000 get logik per cip." },
          { id: "c", text: "Get TAK boleh menerima tiga talian input secara serentak.", misconception: "mc-f5-1b-not-single-input" },
          { id: "d", text: "Lembaran emas di dalam IC berfungsi menyambungkan serpihan silikon kepada pin-pin litar bersepadu." },
        ],
        answer: ["a", "b", "d"],
        explanation:
          "Get TAK hanya mempunyai satu input sahaja; kesetaraan `(A + B)' = A' · B'`, kapasiti GSI `> 1,000,000` get, serta fungsi lembaran emas dalam IC semuanya benar mengikut buku teks.",
      },
      {
        id: "f5-1.3-b09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah nilai output `X` bagi litar 3-input `X = (A · B)' · (B + C)'` apabila `A = 1`, `B = 0`, dan `C = 0`?",
        options: [
          { id: "a", text: "`1`" },
          { id: "b", text: "`0`", misconception: "mc-f5-1b-nand-nor-invert" },
          { id: "c", text: "`2`", misconception: "mc-f5-1b-binary-current" },
          { id: "d", text: "Tidak tertakrif", misconception: "mc-f5-1b-circuit-trace-order" },
        ],
        answer: "a",
        explanation:
          "Gantikan `A = 1, B = 0, C = 0`: `(1 · 0)' = 0' = 1` dan `(0 + 0)' = 0' = 1`. Maka `X = 1 · 1 = 1`.",
      },
      {
        id: "f5-1.3-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Sebuah pintu automatik hospital terbuka (`F = 1`) jika penderia hadapan mengesan pesakit (`H = 1`) **ATAU** penderia belakang mengesan pesakit (`B = 1`), **TETAPI** pintu mesti kekal tertutup (`F = 0`) apabila suis kunci kecemasan diaktifkan (`K = 1`). Manakah ungkapan Boolean yang memenuhi keperluan ini?",
        options: [
          { id: "a", text: "`F = (H + B) · K'`" },
          { id: "b", text: "`F = (H · B) + K`", misconception: "mc-f5-1b-and-vs-or-boolean" },
          { id: "c", text: "`F = (H + B) · K`", misconception: "mc-f5-1b-statement-to-boolean" },
          { id: "d", text: "`F = H' · B' · K'`", misconception: "mc-f5-1b-statement-to-boolean" },
        ],
        answer: "a",
        explanation:
          "Mana-mana penderia mengesan pesakit ialah `(H + B)`, dan syarat kunci kecemasan tidak aktif (`K = 0`) ialah `K'`; kedua-duanya wajib dipenuhi serentak melalui get DAN: `(H + B) · K'`.",
      },
      {
        id: "f5-1.3-b11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Badan piawai antarabangsa manakah yang mencipta simbol-simbol get logik yang digunakan dalam litar logik berdigit?",
        options: [
          { id: "a", text: "IEEE / ANSI" },
          { id: "b", text: "WIPO / SKMM", misconception: "mc-f5-1b-ic-components" },
          { id: "c", text: "ASCII / SQL", misconception: "mc-f5-1b-ic-components" },
          { id: "d", text: "HTML / W3C", misconception: "mc-f5-1b-ic-components" },
        ],
        answer: "a",
        explanation:
          "Institute of Electrical and Electronics Engineers (IEEE) dan American National Standards Institute (ANSI) ialah badan piawai yang mencipta simbol get logik berdigit (hlm. 40–41).",
      },
    ],
  },
];

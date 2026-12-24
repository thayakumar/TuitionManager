import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f4-2b-datasheet-vs-design":
    "Mengelirukan mod Datasheet View (untuk memapar dan mengisi baris rekod data) dengan mod Design View (untuk mentakrifkan nama atribut, jenis data, Field Size dan kunci primer jadual).",
  "mc-f4-2b-text-vs-number":
    "Memilih jenis data Number bagi data berangka seperti nombor telefon, poskod atau nombor kad pengenalan yang mengandungi sifar pendahulu atau sengkang serta tidak melibatkan pengiraan aritmetik, sedangkan Short Text (Text) sepatutnya digunakan.",
  "mc-f4-2b-memo-index-sort":
    "Menganggap jenis data Memo (Long Text) terhad kepada 255 aksara atau sesuai dijadikan kunci primer berindeks seperti Short Text (Text).",
  "mc-f4-2b-autonumber-manual":
    "Menyangka nilai atribut berjenis data AutoNumber perlu ditaip secara manual oleh pengguna, sedangkan nilainya dijana secara unik dan berjujukan oleh DBMS.",
  "mc-f4-2b-fk-must-be-unique":
    "Menyangka kunci asing mesti mempunyai nilai unik atau ditandakan sebagai kunci primer tunggal dalam jadual anak, sedangkan kunci asing boleh berulang bagi mewakili hubungan satu-ke-banyak (1:M).",
  "mc-f4-2b-referential-integrity":
    "Mengabaikan tetapan Enforce Referential Integrity semasa membina Relationships sehingga rekod jadual anak boleh merujuk nilai kunci asing yang tidak wujud dalam jadual induk.",
  "mc-f4-2b-form-stores-data":
    "Menyangka objek Borang (Form) menyimpan data secara berasingan daripada jadual, sedangkan borang hanyalah antara muka untuk memapar, mengutip, mengesahkan dan mengemas kini rekod dalam jadual berkaitan.",
  "mc-f4-2b-form-view-vs-design":
    "Cuba mengubah suai reka letak, warna latar, logo atau kedudukan kawalan borang semasa berada dalam Form View dan bukannya menukar kepada Layout View atau Design View.",
  "mc-f4-2b-validation-attr-vs-record":
    "Mengelirukan Validation Rule untuk atribut (mengesahkan format atau julat satu medan sahaja) dengan Validation Rule untuk rekod (membandingkan dua atau lebih atribut dalam jadual yang sama).",
  "mc-f4-2b-query-and-vs-or-row":
    "Meletakkan syarat pada baris Criteria yang sama apabila mahukan logik ATAU (OR), atau meletakkan syarat pada baris berasingan (Criteria dan Or) apabila mahukan kedua-dua syarat dipenuhi serentak (DAN / AND).",
  "mc-f4-2b-query-wildcard-syntax":
    "Menulis corak Like dalam Microsoft Access dengan salah, seperti tanpa kata kunci Like, menggunakan aksara kad bebas yang salah (contohnya % atau 9 dan bukannya * bagi sebarang jujukan aksara atau # bagi satu digit), atau tertinggal aksara tetap seperti sengkang dalam corak.",
  "mc-f4-2b-query-grid-rows":
    "Keliru tentang peranan baris dalam grid Query Design (Field, Table, Sort, Show, Criteria dan Or), contohnya menyangka syarat tapisan ditaip pada baris Field, Sort atau Show dan bukannya pada baris Criteria.",
  "mc-f4-2b-query-date-overdue":
    "Menggunakan operator >Date() dan bukannya <Date() pada atribut tarikhPulang apabila mencari rekod pinjaman buku yang sudah melewati tarikh pulang.",
  "mc-f4-2b-query-show-checkbox":
    "Menyangka atribut yang tidak ditandakan kotak semak Show dalam grid Query Design tidak boleh digunakan untuk menapis rekod pada baris Criteria.",
  "mc-f4-2b-report-edits-data":
    "Menganggap Laporan (Report) digunakan untuk memasukkan atau menyunting rekod data baharu seperti Borang (Form), sedangkan laporan bertujuan merumus, mempersembahkan dan mencetak maklumat.",
  "mc-f4-2b-macro-datamode":
    "Memilih Data Mode sebagai Edit atau Read Only dalam tindakan makro OpenForm apabila tujuannya adalah memaparkan borang kosong baharu untuk menambah rekod (Add).",
  "mc-f4-2b-macro-bracket-syntax":
    "Menulis nama kawalan atau rujukan parameter objek borang dalam makro dan query tanpa tanda kurungan siku [ ] atau pemisah tanda seru ! (contohnya [idPeminjam] atau [Forms]![NamaBorang]![NamaKawalan]).",
  "mc-f4-2b-switchboard-autostart":
    "Menyangka menu Switchboard akan terpapar secara automatik apabila pangkalan data dibuka tanpa menetapkannya pada pilihan Display Form di bawah Access Options -> Current Database.",
  "mc-f4-2b-data-dict-vs-dfd":
    "Mengelirukan fungsi kamus data (data dictionary — katalog terperinci semua atribut, jenis data, saiz/format dan penerangan) dengan rajah alir data (DFD — aliran data merentasi proses).",
  "mc-f4-2b-partial-vs-transitive":
    "Mengelirukan proses penormalan 1NF ke 2NF (menghapuskan kebergantungan fungsi separa pada kunci komposit) dengan penormalan 2NF ke 3NF (menghapuskan kebergantungan fungsi transitif antara atribut bukan kunci).",
  "mc-f4-2b-composite-key-ctrl":
    "Menetapkan kunci primer komposit dalam Design View dengan mengklik ikon Primary Key pada satu atribut demi satu atribut secara berasingan dan bukannya memilih kesemua baris atribut kunci serentak menggunakan kekunci Ctrl.",
  "mc-f4-2b-sdlc-phase-order":
    "Melangkau fasa perancangan, analisis keperluan serta reka bentuk penormalan dengan terus membina jadual dan antara muka fizikal dalam DBMS sehingga menjejaskan integriti data.",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f4-2.3.1 — Membina Jadual Berpandukan Skema Hubungan
  // =========================================================================
  {
    id: "f4-2.3.1",
    code: "2.3.1",
    title: "Membina Jadual Berpandukan Skema Hubungan",
    titleMs: "Membina Jadual Berpandukan Skema Hubungan dalam Perisian Pangkalan Data Hubungan",
    game: "match-up",
    objective:
      "Membina jadual hubungan dalam mod Design View berpandukan skema hubungan, memilih jenis data dan Field Size yang tepat, menetapkan kunci primer serta menghubungkan jadual dengan Enforce Referential Integrity.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.1-q01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap jenis data Microsoft Access dengan ciri atau kegunaan yang paling tepat.",
        pairs: [
          {
            id: "p1",
            left: "Short Text (Text)",
            right: "Teks atau gabungan teks dan nombor sehingga 255 aksara seperti nama atau nombor telefon",
          },
          {
            id: "p2",
            left: "Number",
            right: "Nilai angka yang boleh diproses menggunakan operasi pengiraan aritmetik",
          },
          {
            id: "p3",
            left: "Date/Time",
            right: "Data khusus untuk menyimpan nilai tarikh dan masa seperti tarikhPinjam",
          },
          {
            id: "p4",
            left: "AutoNumber",
            right: "Nombor berjujukan unik yang dijana secara automatik oleh Access bagi setiap rekod baharu",
          },
          {
            id: "p5",
            left: "Currency",
            right: "Nilai kewangan atau mata wang dengan ketepatan titik perpuluhan yang tetap",
          },
        ],
        explanation:
          "Pemilihan jenis data yang tepat dalam Design View menjimatkan ruang storan dan memastikan operasi seperti pengiraan atau penyisihan tarikh berfungsi dengan betul.",
      },
      {
        id: "f4-2.3.1-q02",
        kind: "match",
        skill: "understand",
        prompt: "Padankan komponen antara muka pembinaan jadual Microsoft Access dengan fungsinya.",
        pairs: [
          {
            id: "p1",
            left: "Design View",
            right: "Mod untuk mentakrifkan nama atribut, jenis data, deskripsi dan kunci primer jadual",
          },
          {
            id: "p2",
            left: "Datasheet View",
            right: "Mod hamparan berbaris dan berlajur untuk melihat serta memasukkan rekod data terus ke jadual",
          },
          {
            id: "p3",
            left: "Field Size (General Property)",
            right: "Menetapkan had panjang maksimum aksara atau saiz nilai bagi sesuatu atribut",
          },
          {
            id: "p4",
            left: "Ikon Primary Key",
            right: "Menandakan atribut terpilih sebagai pengenal pasti unik bagi setiap rekod dalam jadual",
          },
        ],
        explanation:
          "Struktur skema jadual dibina dalam Design View terlebih dahulu sebelum rekod data dimasukkan dalam Datasheet View atau melalui borang.",
      },
      {
        id: "f4-2.3.1-q03",
        kind: "match",
        skill: "apply",
        prompt:
          "Berdasarkan Sistem Pinjaman Buku Sekolah, padankan setiap atribut dengan jenis data Microsoft Access yang paling sesuai.",
        pairs: [
          {
            id: "p1",
            left: "telefonPeminjam (contoh: 012-2222222)",
            right: "Short Text (Text)",
          },
          {
            id: "p2",
            left: "tarikhPulang (contoh: 10-Okt-2016)",
            right: "Date/Time",
          },
          {
            id: "p3",
            left: "statusPulang (Ya atau Tidak)",
            right: "Yes/No",
          },
          {
            id: "p4",
            left: "jumlahDendaLewat (contoh: RM 2.50)",
            right: "Currency",
          },
          {
            id: "p5",
            left: "sinopsisPenuhBuku (ulasan melebihi 1,000 aksara)",
            right: "Long Text (Memo)",
          },
        ],
        explanation:
          "Nombor telefon mengandungi sifar pendahulu dan sengkang serta tidak dikira secara aritmetik, maka ia disimpan sebagai Short Text, manakala teks panjang melebihi 255 aksara menggunakan Long Text (Memo).",
      },
      {
        id: "f4-2.3.1-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap elemen dalam tetingkap Relationships Microsoft Access dengan peranannya semasa menghubungkan jadual BUKU, PEMINJAM dan PINJAMAN.",
        pairs: [
          {
            id: "p1",
            left: "idPeminjam dalam jadual PEMINJAM",
            right: "Kunci primer yang mengenal pasti setiap peminjam secara unik",
          },
          {
            id: "p2",
            left: "idPeminjam dalam jadual PINJAMAN",
            right: "Kunci asing yang merujuk kepada kunci primer dalam jadual PEMINJAM",
          },
          {
            id: "p3",
            left: "Enforce Referential Integrity",
            right: "Memastikan rekod pinjaman tidak boleh merujuk ID peminjam yang tiada dalam jadual induk",
          },
          {
            id: "p4",
            left: "Simbol kekardinalan 1 dan ∞ pada garis hubungan",
            right: "Menunjukkan hubungan satu-ke-banyak (1:M) antara jadual induk dan jadual anak",
          },
        ],
        explanation:
          "Menarik atribut kunci primer ke kunci asing dan menandakan kotak Enforce Referential Integrity akan memaparkan simbol kekardinalan serta memelihara integriti rujukan.",
      },
      {
        id: "f4-2.3.1-q05",
        kind: "match",
        skill: "analyse",
        prompt:
          "Padankan setiap notasi skema hubungan berikut dengan terjemahan pembinaan jadual yang betul dalam Microsoft Access.",
        pairs: [
          {
            id: "p1",
            left: "BUKU(noPanggilanBuku <KP>, namaBuku, pengarang, subjek)",
            right: "Jadual bernama BUKU dengan noPanggilanBuku ditetapkan sebagai Primary Key",
          },
          {
            id: "p2",
            left: "PEMINJAM(idPeminjam <KP>, namaPeminjam, telefonPeminjam)",
            right: "Jadual bernama PEMINJAM dengan tiga atribut dan idPeminjam sebagai kunci primer",
          },
          {
            id: "p3",
            left: "idPeminjam <KA> dalam jadual PINJAMAN",
            right: "Atribut berjenis data sama dengan kunci primer PEMINJAM untuk dihubungkan dalam Relationships",
          },
          {
            id: "p4",
            left: "Blank Database -> Namakan fail -> Klik Create",
            right: "Langkah permulaan mencipta fail pangkalan data baharu sebelum jadual Table1 disimpan",
          },
        ],
        explanation:
          "Setiap skema hubungan diterjemahkan kepada satu jadual; kunci primer (<KP>) ditandakan dengan ikon Primary Key manakala kunci asing (<KA>) mesti sepadan jenis datanya dengan kunci primer rujukan.",
      },
      {
        id: "f4-2.3.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apabila jadual baharu `Table1` dicipta dalam Microsoft Access, ia dibuka dalam mod `Datasheet View`. Apakah mod yang perlu dipilih untuk menamakan atribut dan menetapkan jenis data?",
        options: [
          { id: "a", text: "Design View" },
          { id: "b", text: "Datasheet View", misconception: "mc-f4-2b-datasheet-vs-design" },
          { id: "c", text: "Print Preview" },
          { id: "d", text: "Form View", misconception: "mc-f4-2b-form-view-vs-design" },
        ],
        answer: "a",
        explanation:
          "Dalam mod Design View, pembangun pangkalan data boleh menentukan nama atribut (Field Name), jenis data (Data Type), deskripsi serta kunci primer bagi jadual.",
      },
      {
        id: "f4-2.3.1-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Mengapakah atribut `telefonPeminjam` (contohnya `016-6666666`) dalam jadual `PEMINJAM` lebih sesuai diberikan jenis data `Short Text` (`Text`) berbanding `Number`?",
        options: [
          {
            id: "a",
            text: "Kerana ia mempunyai sifar pendahulu serta tanda sengkang dan tidak terlibat dalam pengiraan aritmetik",
          },
          {
            id: "b",
            text: "Kerana jenis data Number tidak boleh disimpan di dalam jadual Microsoft Access",
          },
          {
            id: "c",
            text: "Kerana nombor telefon melebihi had 255 aksara bagi jenis data Number",
          },
          {
            id: "d",
            text: "Supaya nombor telefon tersebut boleh didarab dan dibahagi secara automatik dalam Query",
            misconception: "mc-f4-2b-text-vs-number",
          },
        ],
        answer: "a",
        explanation:
          "Jika jenis data Number digunakan, sifar pertama pada '016' akan digugurkan dan aksara sengkang '-' tidak dibenarkan; Short Text mengekalkan format tepat nombor telefon.",
      },
      {
        id: "f4-2.3.1-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan utama antara jenis data `Text` (`Short Text`) dengan `Memo` (`Long Text`) dalam Microsoft Access seperti yang dihuraikan dalam buku teks?",
        options: [
          {
            id: "a",
            text: "Text terhad kepada 255 aksara, manakala Memo boleh menampung sehingga 65,535 aksara",
          },
          {
            id: "b",
            text: "Memo terhad kepada 255 aksara dan sesuai dijadikan kunci primer berindeks, manakala Text menyimpan teks panjang",
            misconception: "mc-f4-2b-memo-index-sort",
          },
          {
            id: "c",
            text: "Text hanya menyimpan nilai angka manakala Memo hanya menyimpan tarikh",
            misconception: "mc-f4-2b-text-vs-number",
          },
          {
            id: "d",
            text: "Memo menjana nombor unik secara automatik apabila rekod baharu ditambah",
            misconception: "mc-f4-2b-autonumber-manual",
          },
        ],
        answer: "a",
        explanation:
          "Jenis data Text mempunyai saiz maksimum 255 aksara (atau mengikut Field Size) dan boleh diisih atau diindeks, manakala Memo digunakan untuk teks panjang sehingga 65,535 aksara.",
      },
      {
        id: "f4-2.3.1-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Semasa membina hubungan antara jadual `PEMINJAM` dan `PINJAMAN` dalam tetingkap `Relationships`, apakah kesan menandakan kotak `Enforce Referential Integrity`?",
        options: [
          {
            id: "a",
            text: "Menghalang rekod PINJAMAN yang merujuk idPeminjam yang tiada dalam jadual PEMINJAM",
          },
          {
            id: "b",
            text: "Menjadikan atribut idPeminjam dalam jadual PINJAMAN mesti unik dan tidak boleh berulang langsung",
            misconception: "mc-f4-2b-fk-must-be-unique",
          },
          {
            id: "c",
            text: "Menggabungkan jadual PEMINJAM dan PINJAMAN menjadi satu jadual tidak ternormal (0NF)",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Menjana borang dan laporan cetakan secara automatik bagi kedua-dua jadual",
          },
        ],
        answer: "a",
        explanation:
          "Enforce Referential Integrity memaparkan simbol kekardinalan (1 ke ∞) dan menjamin tiada rekod yatim (orphan record) dapat dimasukkan ke dalam jadual anak PINJAMAN.",
      },
      {
        id: "f4-2.3.1-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam jadual `PESERTA`, atribut `nokp` ditetapkan sebagai `Short Text`. Di bahagian manakah pembangun perlu mengehadkan panjang maksimum input kepada `14` aksara sahaja?",
        options: [
          { id: "a", text: "Sifat Field Size pada tab General dalam Design View" },
          { id: "b", text: "Lebar lajur nokp yang diseret pada baris pertama rekod dalam Datasheet View", misconception: "mc-f4-2b-datasheet-vs-design" },
          { id: "c", text: "Tetingkap Switchboard Manager di bawah tab Database Tools" },
          { id: "d", text: "Lajur AutoNumber pada baris kunci asing", misconception: "mc-f4-2b-autonumber-manual" },
        ],
        answer: "a",
        explanation:
          "Saiz maksimum aksara bagi atribut jenis teks dikawal melalui sifat Field Size di bawah tab General dalam mod Design View (contohnya 14 aksara untuk format XXXXXX-XX-XXXX).",
      },
    ],
  },

  // =========================================================================
  // 2. f4-2.3.2 — Mencipta Borang yang Berkaitan dengan Kandungan Jadual
  // =========================================================================
  {
    id: "f4-2.3.2",
    code: "2.3.2",
    title: "Mencipta Borang Berkaitan Kandungan Jadual",
    titleMs: "Mencipta Borang yang Berkaitan dengan Kandungan Jadual",
    game: "parsons",
    objective:
      "Menyusun langkah penciptaan dan penggubalan borang menggunakan ikon Form, Form Wizard, Layout View dan Form Design yang berhubung terus dengan kandungan jadual.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.2-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah-langkah menjana dan menggubal `BorangPinjaman` secara automatik daripada jadual `Pinjaman` dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Pilih jadual Pinjaman dalam panel navigasi All Tables di sebelah kiri" },
          { id: "s2", text: "Klik tab Create pada bar menu dan klik ikon Form untuk menjana borang automatik" },
          { id: "s3", text: "Ubah suai fon, saiz teks, warna latar dan logo melalui tab Format dalam Layout View" },
          { id: "s4", text: "Klik kanan tab borang, pilih Save dan namakan borang sebagai BorangPinjaman" },
        ],
        altOrders: [["s1", "s2", "s4", "s3"]],
        misconception: "mc-f4-2b-form-view-vs-design",
        explanation:
          "Jadual sumber dipilih terlebih dahulu sebelum menekan Create -> Form. Selepas borang terjana, penggubalan pada tab Format dan penyimpanan sebagai BorangPinjaman boleh dibuat dalam mana-mana urutan, jadi kedua-dua susunan diterima.",
      },
      {
        id: "f4-2.3.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menghasilkan borang baharu dengan memilih atribut tertentu sahaja menggunakan `Form Wizard`.",
        steps: [
          { id: "s1", text: "Klik tab Create dan pilih ikon Form Wizard" },
          { id: "s2", text: "Pilih jadual sumber daripada senarai Tables/Queries dan pindahkan atribut yang dikehendaki ke Selected Fields" },
          { id: "s3", text: "Pilih susun atur borang seperti Columnar atau Tabular dan klik Next" },
          { id: "s4", text: "Masukkan tajuk borang yang sesuai dan klik Finish untuk membuka borang" },
        ],
        explanation:
          "Form Wizard memandu pembangun langkah demi langkah untuk memilih jadual/query, menentukan medan yang perlu dipaparkan, memilih susun atur dan menamakan borang.",
      },
      {
        id: "f4-2.3.2-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun tatacara membuka semula `BorangPinjaman` yang telah ditutup untuk menerokai rekod-rekod jadual `Pinjaman`.",
        steps: [
          { id: "s1", text: "Cari objek BorangPinjaman dalam panel navigasi All Tables di sebelah kiri" },
          { id: "s2", text: "Klik kanan ikon BorangPinjaman dan pilih Open daripada menu drop-down" },
          { id: "s3", text: "Semak paparan data rekod pertama dalam mod Form View" },
          { id: "s4", text: "Tekan butang Next record atau Previous record di bar navigasi bawah untuk menerokai rekod lain" },
        ],
        explanation:
          "Membuka borang melalui klik kanan -> Open melancarkannya dalam Form View yang membolehkan pengguna menelusuri setiap rekod menggunakan butang navigasi.",
      },
      {
        id: "f4-2.3.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah mencipta borang khas dalam `Form Design` yang mempunyai kotak kombo (`Combo Box`) untuk membaca nilai `idPeminjam` daripada jadual `PEMINJAM`.",
        steps: [
          { id: "s1", text: "Klik tab Create dan pilih ikon Form Design untuk membuka kanvas borang kosong" },
          { id: "s2", text: "Klik ikon Combo Box pada reben Controls dan lukiskan kotak kombo di atas borang" },
          { id: "s3", text: "Pilih opsyen membaca nilai daripada jadual atau query dalam Combo Box Wizard" },
          { id: "s4", text: "Pilih jadual PEMINJAM serta atribut idPeminjam, kemudian simpan borang tersebut" },
        ],
        explanation:
          "Dalam Form Design, kawalan Combo Box membolehkan pengguna memilih nilai atribut sedia ada terus daripada jadual berkaitan tanpa menaip secara rambang.",
      },
      {
        id: "f4-2.3.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Satu borang sedang dibuka dalam `Form View` dan tidak dapat digubal. Susun langkah yang betul untuk mengubah suai tajuk serta logo borang tersebut.",
        steps: [
          { id: "s1", text: "Klik kanan tab atau ikon borang dan tukar mod paparan kepada Layout View atau Design View" },
          { id: "s2", text: "Klik bahagian pengepala borang untuk menyunting teks tajuk serta memasukkan logo organisasi" },
          { id: "s3", text: "Simpan perubahan reka bentuk borang menggunakan arahan Save" },
          { id: "s4", text: "Tukar semula mod paparan kepada Form View untuk menguji paparan pengguna" },
        ],
        altOrders: [["s1", "s2", "s4", "s3"]],
        misconception: "mc-f4-2b-form-view-vs-design",
        explanation:
          "Borang dalam Form View dikhususkan untuk melihat dan memasukkan data sahaja; pengubahsuaian reka bentuk mesti dilakukan dalam Layout View atau Design View. Selepas menyunting, perubahan boleh disimpan sebelum atau selepas menukar semula ke Form View, jadi kedua-dua susunan diterima.",
      },
      {
        id: "f4-2.3.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara berikut, yang manakah BUKAN tujuan penggunaan borang (`Form`) dalam sistem pangkalan data?",
        options: [
          { id: "a", text: "Menyimpan data secara terpisah supaya jadual asal tidak berubah apabila rekod baharu ditambah" },
          { id: "b", text: "Memaparkan data daripada setiap rekod dalam susun atur yang lebih mudah difahami pengguna" },
          { id: "c", text: "Mengutip data untuk disimpan sebagai rekod baharu melalui antara muka yang mesra pengguna" },
          { id: "d", text: "Mengesahkan data yang dimasukkan melalui ciri-ciri kawalan pada borang" },
        ],
        answer: "a",
        explanation:
          "Borang tidak menyimpan salinan data yang terpisah; setiap data yang dikutip dan disimpan melalui borang akan direkodkan terus ke dalam jadual asas berkaitan.",
      },
      {
        id: "f4-2.3.2-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Jenis borang Microsoft Access yang mempamerkan kedua-dua paparan borang dan jadual lembaran data secara serentak pada satu skrin dikenali sebagai...",
        options: [
          { id: "a", text: "Split Form" },
          { id: "b", text: "Multiple Items" },
          { id: "c", text: "Blank Report", misconception: "mc-f4-2b-report-edits-data" },
          { id: "d", text: "Datasheet Table", misconception: "mc-f4-2b-datasheet-vs-design" },
        ],
        answer: "a",
        explanation:
          "Split Form membahagikan paparan kepada dua bahagian iaitu borang satu rekod dan senarai jadual, memudahkan pengguna memilih baris jadual sambil menyunting butirannya.",
      },
      {
        id: "f4-2.3.2-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Seorang guru ingin membina satu borang yang mempamerkan beberapa rekod murid sekali gus dalam susunan baris pada satu paparan borang yang sama. Jenis borang manakah yang paling tepat?",
        options: [
          { id: "a", text: "Multiple Items" },
          { id: "b", text: "Single Column Form" },
          { id: "c", text: "Print Preview", misconception: "mc-f4-2b-report-edits-data" },
          { id: "d", text: "Macro Builder" },
        ],
        answer: "a",
        explanation:
          "Mengikut Jadual 2.12 dalam buku teks, borang jenis Multiple Items mempamerkan beberapa rekod jadual serentak di dalam satu borang.",
      },
      {
        id: "f4-2.3.2-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pembangun pangkalan data menggunakan `Layout View` selepas menjana borang secara automatik daripada jadual `Buku`?",
        options: [
          {
            id: "a",
            text: "Untuk menggubal fon, warna dan susun atur borang sambil melihat data sebenar",
          },
          {
            id: "b",
            text: "Untuk menukar kunci primer jadual Buku kepada kunci asing",
            misconception: "mc-f4-2b-fk-must-be-unique",
          },
          {
            id: "c",
            text: "Kerana rekod baharu hanya boleh dimasukkan ke dalam jadual melalui Design View",
            misconception: "mc-f4-2b-form-view-vs-design",
          },
          {
            id: "d",
            text: "Untuk memutuskan hubungan borang dengan jadual Buku supaya data borang disimpan berasingan",
            misconception: "mc-f4-2b-form-stores-data",
          },
        ],
        answer: "a",
        explanation:
          "Borang automatik biasanya kelihatan ringkas; Layout View membolehkan pembangun menghias serta melaras saiz medan secara visual berpandukan data sebenar.",
      },
      {
        id: "f4-2.3.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bilakah pilihan `Form Design` lebih sesuai digunakan berbanding penjanaan borang satu-klik (`Create` -> `Form`)?",
        options: [
          {
            id: "a",
            text: "Apabila borang perlu direka dari awal dengan kawalan dan atribut pilihan sendiri",
          },
          {
            id: "b",
            text: "Apabila pengguna akhir hanya mahu mencetak senarai laporan tahunan tanpa sebarang input",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "c",
            text: "Apabila pembangun mahu menetapkan Enforce Referential Integrity",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Apabila pembangun mahu menukar jenis data medan jadual daripada Number kepada Currency",
            misconception: "mc-f4-2b-datasheet-vs-design",
          },
        ],
        answer: "a",
        explanation:
          "Form Design membolehkan borang direka cipta secara khusus dengan meletakkan kawalan seperti kotak teks, kotak kombo dan butang arahan mengikut keperluan sistem.",
      },
    ],
  },

  // =========================================================================
  // 3. f4-2.3.3 — Memasukkan Data dalam Jadual melalui Borang
  // =========================================================================
  {
    id: "f4-2.3.3",
    code: "2.3.3",
    title: "Memasukkan Data dalam Jadual melalui Borang",
    titleMs: "Memasukkan Data dalam Jadual melalui Borang",
    game: "group-sort",
    objective:
      "Mengelaskan operasi navigasi serta pengurusan rekod pada borang, membezakan mod paparan borang dan menerapkan Validation Rule peringkat atribut serta rekod.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.3-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan setiap tindakan butang pada bar bawah borang Microsoft Access mengikut kategori fungsinya.",
        buckets: [
          { id: "nav", label: "Navigasi Meneroka Rekod Sedia Ada" },
          { id: "urus", label: "Penambahan & Pengurusan Rekod" },
        ],
        cards: [
          { id: "c1", text: "Menekan butang Next record untuk ke rekod seterusnya", bucket: "nav" },
          { id: "c2", text: "Menekan butang Previous record untuk kembali ke rekod terdahulu", bucket: "nav" },
          { id: "c3", text: "Menekan butang Last record untuk melompat ke rekod terakhir jadual", bucket: "nav" },
          { id: "c4", text: "Menekan butang New (blank) record untuk membuka ruang borang kosong baharu", bucket: "urus" },
          { id: "c5", text: "Menaip butiran pinjaman baharu lalu memilih Save pada tab borang", bucket: "urus" },
          { id: "c6", text: "Memilih Delete Record untuk menghapuskan rekod yang sedang dipaparkan", bucket: "urus" },
        ],
        explanation:
          "Butang First, Previous, Next dan Last record digunakan untuk bernavigasi merentasi rekod sedia ada, manakala New (blank) record, Save dan Delete mengubah kandungan rekod jadual.",
      },
      {
        id: "f4-2.3.3-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kelaskan setiap syarat pengesahan data berikut kepada `Validation Rule untuk Atribut` atau `Validation Rule untuk Rekod`.",
        buckets: [
          { id: "atribut", label: "Validation Rule untuk Atribut" },
          { id: "rekod", label: "Validation Rule untuk Rekod" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memastikan idPeminjam mematuhi format tepat 6 digit nombor sahaja",
            bucket: "atribut",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          {
            id: "c2",
            text: 'Mengehadkan nilai medan jantina kepada "Lelaki" Or "Wanita" sahaja',
            bucket: "atribut",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          {
            id: "c3",
            text: 'Memastikan nilai medan keputusan hanya menerima "Lulus", "Gagal" atau "Tidak Hadir"',
            bucket: "atribut",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          {
            id: "c4",
            text: "Memastikan tarikhPulang mestilah lebih lewat atau sama dengan tarikhPinjam",
            bucket: "rekod",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          {
            id: "c5",
            text: "Memastikan markahLulus tidak melebihi markahPenuh dalam baris jadual yang sama",
            bucket: "rekod",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          {
            id: "c6",
            text: "Membandingkan tarikhTamatKursus supaya selepas tarikhMulaKursus pada rekod yang sama",
            bucket: "rekod",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
        ],
        explanation:
          "Validation Rule untuk atribut menyemak input satu medan secara kendiri, manakala Validation Rule untuk rekod membandingkan dua atau lebih atribut dalam jadual yang sama.",
      },
      {
        id: "f4-2.3.3-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan aktiviti berikut mengikut mod paparan borang yang betul dalam Microsoft Access.",
        buckets: [
          { id: "formview", label: "Form View" },
          { id: "layoutdesign", label: "Layout View / Design View" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memasukkan rekod peminjam baharu selepas menekan New (blank) record",
            bucket: "formview",
            misconception: "mc-f4-2b-form-view-vs-design",
          },
          {
            id: "c2",
            text: "Menyunting nombor telefon peminjam sedia ada yang bertukar talian",
            bucket: "formview",
            misconception: "mc-f4-2b-form-view-vs-design",
          },
          {
            id: "c3",
            text: "Menelusuri rekod dari baris pertama hingga baris terakhir jadual",
            bucket: "formview",
          },
          {
            id: "c4",
            text: "Melaras lebar kotak teks dan menukar warna latar belakang borang",
            bucket: "layoutdesign",
            misconception: "mc-f4-2b-form-view-vs-design",
          },
          {
            id: "c5",
            text: "Menambah kawalan butang arahan (Command Button) dan kotak kombo baharu",
            bucket: "layoutdesign",
            misconception: "mc-f4-2b-form-view-vs-design",
          },
          {
            id: "c6",
            text: "Menukar logo sekolah dan jenis fon pada tajuk pengepala borang",
            bucket: "layoutdesign",
          },
        ],
        explanation:
          "Form View digunakan oleh pengguna untuk berinteraksi dengan data rekod, manakala Layout View dan Design View digunakan untuk mengubah struktur serta rupa bentuk borang.",
      },
      {
        id: "f4-2.3.3-q04",
        kind: "sort",
        skill: "apply",
        prompt:
          'Atribut `nokp` menggunakan `Validation Rule`: `Like "######-##-####"` dan `keputusan` menggunakan `"Lulus" Or "Gagal"`. Asingkan input pengguna berikut mengikut penilaian Boolean Microsoft Access.',
        buckets: [
          { id: "true", label: "Bernilai True (Diterima & Disimpan)" },
          { id: "false", label: "Bernilai False (Ditolak & Diprom Semula)" },
        ],
        cards: [
          { id: "c1", text: 'nokp diisi dengan "850415-02-9234"', bucket: "true" },
          { id: "c2", text: 'keputusan diisi dengan "Lulus"', bucket: "true" },
          { id: "c3", text: 'nokp diisi dengan "081120-10-5432"', bucket: "true" },
          { id: "c4", text: 'nokp diisi dengan "850415029234" tanpa tanda sengkang', bucket: "false" },
          { id: "c5", text: 'keputusan diisi dengan "Cemerlang"', bucket: "false" },
          { id: "c6", text: 'nokp diisi dengan "AB0415-02-9234" yang mengandungi huruf', bucket: "false" },
        ],
        explanation:
          "Ungkapan Validation Rule ialah ungkapan Boolean; jika input bernilai False, Access menolak penyimpanan rekod dan memaparkan mesej supaya pengguna memasukkan nilai yang sah.",
      },
      {
        id: "f4-2.3.3-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Padankan ciri-ciri paparan borang berikut ke dalam jenis borang Microsoft Access yang betul.",
        buckets: [
          { id: "split", label: "Split Form" },
          { id: "multi", label: "Multiple Items" },
          { id: "design", label: "Form Design" },
        ],
        cards: [
          { id: "c1", text: "Memaparkan borang satu rekod serentak dengan jadual Datasheet pada skrin yang sama", bucket: "split" },
          { id: "c2", text: "Memudahkan pengguna mengklik baris dalam jadual bawah untuk melihat butiran penuh di atas", bucket: "split" },
          { id: "c3", text: "Mempamerkan banyak rekod jadual sekali gus dalam susun atur borang berulang", bucket: "multi" },
          { id: "c4", text: "Menyerupai senarai jadual tetapi mengekalkan penggayaan fon, warna dan pengepala borang", bucket: "multi" },
          { id: "c5", text: "Menyediakan grid kosong untuk melukis kotak kombo dan butang arahan secara bebas", bucket: "design" },
          { id: "c6", text: "Membolehkan pembangun memilih rekod atau kawalan khusus daripada satu atau lebih jadual", bucket: "design" },
        ],
        explanation:
          "Ketiga-tiga jenis borang ini memberi fleksibiliti berbeza: Split Form menggabungkan borang dan jadual, Multiple Items menyenaraikan banyak rekod, manakala Form Design memberi kawalan reka cipta penuh.",
      },
      {
        id: "f4-2.3.3-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Seorang pembantu perpustakaan sedang melihat rekod pertama dalam `BorangPinjaman` dan ingin memasukkan satu rekod pinjaman baharu. Butang manakah pada bar bawah borang yang perlu diklik untuk membuka borang kosong?",
        options: [
          { id: "a", text: "New (blank) record" },
          { id: "b", text: "Previous record" },
          { id: "c", text: "First record" },
          { id: "d", text: "Tukar ke Layout View", misconception: "mc-f4-2b-form-view-vs-design" },
        ],
        answer: "a",
        explanation:
          "Mengikut langkah pemasukan data melalui borang, menekan butang New (blank) record pada bar navigasi bawah akan memaparkan ruang kosong untuk menaip rekod baharu.",
      },
      {
        id: "f4-2.3.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang berlaku apabila seorang pengguna memasukkan data melalui `BorangPeminjam` dan menyimpan rekod tersebut?",
        options: [
          { id: "a", text: "Rekod baharu itu terus ditambah dan disimpan ke dalam jadual PEMINJAM" },
          {
            id: "b",
            text: "Rekod itu hanya tersimpan di dalam fail borang dan perlu disalin secara manual ke jadual PEMINJAM",
            misconception: "mc-f4-2b-form-stores-data",
          },
          { id: "c", text: "Jadual PEMINJAM akan dipadamkan dan digantikan dengan jadual baharu" },
          {
            id: "d",
            text: "Data hanya akan masuk ke jadual selepas sebuah Report dijana",
            misconception: "mc-f4-2b-report-edits-data",
          },
        ],
        answer: "a",
        explanation:
          "Borang dihubungkan secara langsung dengan kandungan jadual; sebarang penambahan, penyuntingan atau penghapusan rekod pada borang dikemas kini terus dalam jadual asal.",
      },
      {
        id: "f4-2.3.3-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang dilakukan oleh Microsoft Access sekiranya ungkapan Boolean dalam `Validation Rule` menilai input pengguna kepada `False`?",
        options: [
          {
            id: "a",
            text: "Access tidak menyimpan rekod tersebut dan memaparkan prom supaya pengguna memasukkan nilai baharu yang sah",
          },
          {
            id: "b",
            text: "Access tetap menyimpan input tersebut tetapi menukarkan warnanya kepada merah dalam jadual",
          },
          {
            id: "c",
            text: "Access memadamkan keseluruhan jadual bagi menjaga integriti pangkalan data",
          },
          {
            id: "d",
            text: "Access menukar jenis data atribut tersebut kepada Memo secara automatik",
            misconception: "mc-f4-2b-memo-index-sort",
          },
        ],
        answer: "a",
        explanation:
          "Validation Rule menilai input kepada True atau False sahaja; apabila False, penyimpanan disekat dan pengguna diminta membetulkan input demi memelihara integriti data.",
      },
      {
        id: "f4-2.3.3-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pengesahan data (`data validation`) sewaktu kemasukan data melalui borang amat penting bagi sesebuah sistem pangkalan data?",
        options: [
          {
            id: "a",
            text: "Memastikan input menepati format dan julat yang ditetapkan demi integriti data",
          },
          {
            id: "b",
            text: "Menukarkan jadual tidak ternormal 0NF kepada bentuk 3NF secara automatik",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c",
            text: "Membolehkan kunci asing menyimpan nilai yang belum wujud dalam jadual induk supaya input tidak tersekat",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Menggantikan keperluan menetapkan kunci primer pada semua jadual pangkalan data",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa pengesahan data, kesilapan input rambang (seperti ID peminjam yang tidak menepati format 6 digit) akan mencemarkan ketepatan dan integriti data.",
      },
      {
        id: "f4-2.3.3-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Pembangun ingin memastikan dalam jadual `PINJAMAN`, nilai `tarikhPulang` tidak boleh lebih awal daripada `tarikhPinjam`. Jenis pengesahan manakah yang mesti digunakan?",
        options: [
          { id: "a", text: "Validation Rule untuk rekod pada jadual PINJAMAN" },
          {
            id: "b",
            text: "Validation Rule untuk atribut pada medan tarikhPulang sahaja",
            misconception: "mc-f4-2b-validation-attr-vs-record",
          },
          { id: "c", text: "Field Size pada medan namaPeminjam", misconception: "mc-f4-2b-datasheet-vs-design" },
          { id: "d", text: "AutoNumber pada medan tarikhPulang", misconception: "mc-f4-2b-autonumber-manual" },
        ],
        answer: "a",
        explanation:
          "Validation Rule peringkat rekod digunakan apabila pengesahan perlu merujuk dan membandingkan dua atau lebih atribut (tarikhPulang >= tarikhPinjam) dalam jadual yang sama.",
      },
    ],
  },

  // =========================================================================
  // 4. f4-2.3.4 — Menghasilkan Query (Satu Jadual Berbilang Kriteria & Dua Jadual Satu Kriteria)
  // =========================================================================
  {
    id: "f4-2.3.4",
    code: "2.3.4",
    title: "Menghasilkan Query Carian Maklumat",
    titleMs: "Menghasilkan Query (Satu Jadual Berbilang Kriteria & Dua Jadual Satu Kriteria)",
    game: "code-complete",
    objective:
      "Melengkapkan grid Query Design menggunakan operator perbandingan, logik AND/OR serta kad bebas (*), dan menjejak hasil query satu jadual berbilang kriteria serta dua jadual satu kriteria.",
    draw: 9,
    items: [
      {
        id: "f4-2.3.4-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Dalam grid `Query Design` Microsoft Access, apakah nama baris (dalam bahasa Inggeris seperti pada antara muka Access) yang digunakan untuk mengisi syarat carian utama bagi mengehadkan rekod yang dipaparkan?",
        code: "Field:     namaBuku\nTable:     BUKU\nSort:\nShow:      [✓]\n_________: \"Java Programming\"",
        accept: ["Criteria"],
        placeholder: "Taip nama baris grid...",
        traps: [
          { answer: "Sort", misconception: "mc-f4-2b-query-grid-rows" },
          { answer: "Show", misconception: "mc-f4-2b-query-grid-rows" },
          { answer: "Field", misconception: "mc-f4-2b-query-grid-rows" },
        ],
        explanation:
          "Grid Query Design mengandungi baris Field, Table, Sort, Show, Criteria dan Or; baris Criteria digunakan untuk memasukkan syarat tapisan utama.",
      },
      {
        id: "f4-2.3.4-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Seorang pustakawan membina `QueryPeminjamLewat`. Lengkapkan ungkapan pada baris `Criteria` bagi lajur `tarikhPulang` untuk memaparkan rekod pinjaman yang tarikh pulangnya lebih awal daripada tarikh semasa sistem komputer:",
        code: "Field:    tarikhPulang\nTable:    PINJAMAN\nShow:     [✓]\nCriteria: ________",
        accept: ["<Date()", "< Date()"],
        placeholder: "Contoh: <Fungsi()",
        traps: [
          { answer: ">Date()", misconception: "mc-f4-2b-query-date-overdue" },
          { answer: "> Date()", misconception: "mc-f4-2b-query-date-overdue" },
          { answer: "=Date()", misconception: "mc-f4-2b-query-date-overdue" },
        ],
        explanation:
          "Pinjaman dikira lewat apabila tarikhPulang telah berlalu berbanding tarikh hari ini, maka ungkapan <Date() digunakan untuk menguji tarikh yang lebih kecil (awal) daripada tarikh semasa sistem.",
      },
      {
        id: "f4-2.3.4-q03",
        kind: "input",
        skill: "apply",
        prompt:
          'Anda ingin memaparkan rekod daripada satu jadual `BUKU` yang merangkumi kedua-dua kategori subjek `"Sains"` dan kategori subjek `"Matematik"` pada baris `Criteria` yang sama. Taipkan satu kata kunci operator logik Access untuk melengkapkan tempat kosong berikut:',
        code: 'Field:    subjek\nTable:    BUKU\nCriteria: "Sains" ___ "Matematik"',
        accept: ["Or"],
        placeholder: "Taip operator logik...",
        traps: [
          { answer: "And", misconception: "mc-f4-2b-query-and-vs-or-row" },
          { answer: "Not", misconception: "mc-f4-2b-query-and-vs-or-row" },
        ],
        explanation:
          'Sebuah rekod buku mempunyai satu nilai subjek pada satu masa; untuk mendapatkan buku subjek Sains mahupun Matematik, operator logik "Sains" Or "Matematik" (atau baris Or) mesti digunakan.',
      },
      {
        id: "f4-2.3.4-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan ungkapan `Criteria` pada medan `noPanggilanBuku` menggunakan kata kunci `Like` dan aksara kad bebas (`wildcard`) Access supaya memaparkan semua buku yang nombor panggilannya bermula dengan `IPB`:",
        code: "Field:    noPanggilanBuku\nTable:    BUKU\nCriteria: _______________",
        accept: ['Like "IPB*"', "Like 'IPB*'"],
        placeholder: 'Contoh: Like "..."',
        traps: [
          { answer: '"IPB*"', misconception: "mc-f4-2b-query-wildcard-syntax" },
          { answer: 'Like "IPB%"', misconception: "mc-f4-2b-query-wildcard-syntax" },
          { answer: '"IPB"', misconception: "mc-f4-2b-query-wildcard-syntax" },
        ],
        explanation:
          'Dalam Microsoft Access, carian corak awalan menggunakan operator Like bersama tanda asterisk (*) iaitu Like "IPB*" untuk mewakili sebarang jujukan aksara selepas IPB.',
      },
      {
        id: "f4-2.3.4-q05",
        kind: "input",
        skill: "trace",
        prompt:
          "Teliti data jadual `BUKU` dan tetapan `Query Design` satu jadual dengan dua kriteria di bawah. Berapakah bilangan rekod buku yang dipaparkan apabila ikon `Run` diklik?",
        code: 'Jadual BUKU:\n1. IPB124044 | Java Programming    | Komputer  | 2018\n2. IPB257868 | C Programming       | Komputer  | 2021\n3. IPB192254 | Fizik Moden         | Sains     | 2022\n4. IPB051375 | Sistem Pangkalan    | Komputer  | 2023\n5. IPB051325 | Kalkulus Asas       | Matematik | 2019\n\nQuery Design Grid:\nField:    subjek        | tahunTerbit\nTable:    BUKU          | BUKU\nCriteria: "Komputer"    | >=2020',
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Masukkan bilangan rekod...",
        traps: [
          { answer: "3", misconception: "mc-f4-2b-query-and-vs-or-row" },
          { answer: "4", misconception: "mc-f4-2b-query-and-vs-or-row" },
        ],
        explanation:
          'Meletakkan dua syarat pada baris Criteria yang sama membentuk hubungan logik DAN (AND): hanya rekod ke-2 (C Programming, 2021) dan ke-4 (Sistem Pangkalan, 2023) memenuhi kedua-dua syarat subjek = "Komputer" DAN tahunTerbit >= 2020.',
      },
      {
        id: "f4-2.3.4-q06",
        kind: "input",
        skill: "trace",
        prompt:
          "Teliti `query` yang menggabungkan dua jadual (`PEMINJAM` dan `PINJAMAN`) menggunakan satu kriteria di bawah. Apakah nilai `namaPeminjam` yang terpapar dalam hasil `query`?",
        code: 'Jadual PEMINJAM:\n125007 | Harris bin Aman | 016-6666666\n125096 | Francis Embong  | 012-2222222\n\nJadual PINJAMAN:\nIPB124044 | 125007 | 27-Sep-2016 | 10-Okt-2016\nIPB051375 | 125096 | 28-Sep-2016 | 11-Okt-2016\n\nQuery Design Grid:\nField:    namaPeminjam  | noPanggilanBuku\nTable:    PEMINJAM      | PINJAMAN\nShow:     [✓]           | [ ]\nCriteria:               | "IPB051375"',
        accept: ["Francis Embong"],
        placeholder: "Taip nama peminjam...",
        traps: [
          { answer: "Harris bin Aman, Francis Embong", misconception: "mc-f4-2b-query-show-checkbox" },
          { answer: "Francis Embong, Harris bin Aman", misconception: "mc-f4-2b-query-show-checkbox" },
          { answer: "Harris bin Aman dan Francis Embong", misconception: "mc-f4-2b-query-show-checkbox" },
          { answer: "Francis Embong dan Harris bin Aman", misconception: "mc-f4-2b-query-show-checkbox" },
        ],
        explanation:
          'Walaupun kotak Show bagi noPanggilanBuku tidak ditandakan, kriterianya "IPB051375" tetap menapis rekod PINJAMAN milik idPeminjam 125096, lalu memaparkan namaPeminjam "Francis Embong" daripada jadual PEMINJAM. Jika kriteria itu diabaikan, kedua-dua nama akan terpapar.',
      },
      {
        id: "f4-2.3.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam grid `Query Design` bagi satu jadual `PESERTA`, syarat `\"Perak\"` diletakkan pada baris `Criteria` di bawah medan `negeri`, manakala syarat `\"Lulus\"` diletakkan pada baris `Or` (baris di bawahnya) di bawah medan `keputusan`. Rekod manakah yang akan dipaparkan?",
        options: [
          { id: "a", text: "Semua peserta dari negeri Perak ATAU mana-mana peserta yang mendapat keputusan Lulus" },
          {
            id: "b",
            text: "Hanya peserta yang berasal dari negeri Perak DAN serentak mendapat keputusan Lulus sahaja",
            misconception: "mc-f4-2b-query-and-vs-or-row",
          },
          { id: "c", text: "Tiada rekod dipaparkan kerana dua atribut berbeza tidak boleh diuji dalam satu query" },
          {
            id: "d",
            text: "Semua rekod peserta dari negeri selain Perak yang gagal dalam ujian",
          },
        ],
        answer: "a",
        explanation:
          "Meletakkan dua syarat pada baris berlainan (satu pada baris Criteria dan satu lagi pada baris Or) menghasilkan operasi logik ATAU (OR), iaitu rekod yang memenuhi sekurang-kurangnya satu syarat akan dipaparkan.",
      },
      {
        id: "f4-2.3.4-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah fungsi menyahtanda (membuang tanda semak) pada kotak `Show` bagi sesuatu atribut di dalam grid `Query Design`?",
        options: [
          {
            id: "a",
            text: "Lajur itu disembunyikan daripada hasil query, tetapi masih boleh digunakan dalam Sort dan Criteria",
          },
          {
            id: "b",
            text: "Lajur itu disembunyikan dan syarat Criteria padanya turut diabaikan sepenuhnya apabila query dijalankan",
            misconception: "mc-f4-2b-query-show-checkbox",
          },
          {
            id: "c",
            text: "Atribut tersebut akan dipadamkan secara kekal daripada jadual asal pangkalan data",
            misconception: "mc-f4-2b-datasheet-vs-design",
          },
          {
            id: "d",
            text: "Atribut tersebut ditukarkan secara automatik menjadi kunci primer baharu",
          },
        ],
        answer: "a",
        explanation:
          "Opsyen Show mengawal sama ada lajur atribut dipamerkan dalam output query; pengguna sering menyembunyikan lajur kriteria yang sudah diketahui nilainya supaya paparan hasil lebih kemas.",
      },
      {
        id: "f4-2.3.4-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah sebuah `query` yang menggabungkan dua jadual (`BUKU` dan `PINJAMAN`) memerlukan garis hubungan antara kunci primer dan kunci asing dalam panel ERD atas `Query Design`?",
        options: [
          {
            id: "a",
            text: "Supaya Access memadankan setiap rekod pinjaman dengan rekod buku yang sepadan",
          },
          {
            id: "b",
            text: "Supaya kedua-dua jadual dicantumkan secara kekal menjadi satu jadual 0NF di dalam storan",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "c",
            text: "Kerana Microsoft Access tidak membenarkan kriteria ditaip jika kurang daripada tiga jadual dipilih",
          },
          {
            id: "d",
            text: "Untuk menukar jenis data Short Text kepada AutoNumber semasa carian",
            misconception: "mc-f4-2b-autonumber-manual",
          },
        ],
        answer: "a",
        explanation:
          "Garis hubungan pada atribut sepunya (noPanggilanBuku) memastikan hasil gabungan dua jadual memaparkan nama buku yang tepat bagi setiap rekod transaksi pinjaman. Tanpa garis ini, setiap rekod PINJAMAN digabungkan dengan semua rekod BUKU (gabungan silang) dan hasilnya salah.",
      },
      {
        id: "f4-2.3.4-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menghasilkan `query` melibatkan dua jadual dengan satu kriteria menggunakan `Query Design` dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Klik tab Create pada bar menu dan klik ikon Query Design" },
          { id: "s2", text: "Dwiklik kedua-dua jadual yang berkaitan dalam tetingkap Show Table supaya hubungan ERD dipaparkan" },
          { id: "s3", text: "Dwiklik atribut-atribut yang diperlukan daripada kotak ERD jadual untuk dimasukkan ke grid atribut query" },
          { id: "s4", text: "Taipkan syarat carian pada baris Criteria di bawah atribut sasaran" },
          { id: "s5", text: "Klik ikon Run (!) pada tab Design untuk menguji hasil carian dan simpan objek query" },
        ],
        explanation:
          "Dalam Query Design, jadual-jadual berkaitan ditambah terlebih dahulu, diikuti pemilihan atribut ke grid, penetapan syarat pada baris Criteria, pengujian dengan Run dan penyimpanan.",
      },
      {
        id: "f4-2.3.4-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menghasilkan `QueryPinjaman` merentasi lebih daripada satu jadual menggunakan `Query Wizard`.",
        steps: [
          { id: "s1", text: "Klik tab Create dan pilih ikon Query Wizard untuk melancarkan tetingkap dialog" },
          { id: "s2", text: "Pilih jadual pertama daripada senarai Tables/Queries dan pindahkan atribut terpilih ke ruangan Selected Fields" },
          { id: "s3", text: "Tukar pilihan senarai Tables/Queries kepada jadual kedua dan tambahkan atribut berkaitan ke Selected Fields" },
          { id: "s4", text: "Berikan nama QueryPinjaman dan klik Finish untuk menyimpan serta memaparkan hasil gabungan" },
        ],
        explanation:
          "Query Wizard membolehkan atribut daripada beberapa jadual berbeza dipilih secara berurutan dalam satu tetingkap dialog sebelum disimpan sebagai satu objek query.",
      },
    ],
  },

  // =========================================================================
  // 5. f4-2.3.5 — Menjana Laporan Berdasarkan Hasil Query
  // =========================================================================
  {
    id: "f4-2.3.5",
    code: "2.3.5",
    title: "Menjana Laporan Berdasarkan Hasil Query",
    titleMs: "Menjana Laporan Berdasarkan Hasil Query",
    game: "rank-order",
    objective:
      "Menyusun tatacara penjanaan, pengubahsuaian format serta cetakan laporan berdasarkan hasil query menggunakan alat Report dan Report Wizard.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.5-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menjana laporan secara automatik berdasarkan hasil `QueryPeminjamLewat` dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Klik objek QueryPeminjamLewat pada panel navigasi All Tables di sebelah kiri" },
          { id: "s2", text: "Pilih tab Create pada bar menu dan klik ikon Report untuk menjana laporan secara automatik" },
          { id: "s3", text: "Sunting tajuk, lebar lajur atau format persembahan laporan dalam Layout View atau Design View" },
          { id: "s4", text: "Klik Save dan berikan nama yang sesuai seperti LaporanPinjamanLewat" },
        ],
        altOrders: [["s1", "s2", "s4", "s3"]],
        explanation:
          "Dengan memilih objek query terlebih dahulu lalu menekan Create -> Report, Microsoft Access terus membina laporan yang memaparkan rekod-rekod hasil tapisan query tersebut. Selepas laporan terjana, menyunting formatnya dan menyimpannya sebagai LaporanPinjamanLewat boleh dibuat dalam mana-mana urutan.",
      },
      {
        id: "f4-2.3.5-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menjana laporan terperinci yang dikumpulkan dan diisih berdasarkan hasil `query` menggunakan `Report Wizard`.",
        steps: [
          { id: "s1", text: "Klik tab Create dan pilih ikon Report Wizard" },
          { id: "s2", text: "Pilih objek query sumber daripada senarai Tables/Queries dan masukkan medan yang diperlukan ke Selected Fields" },
          { id: "s3", text: "Tentukan aras pengumpulan (Grouping) serta tertib isihan (Sort order) bagi rekod laporan" },
          { id: "s4", text: "Pilih susun atur serta orientasi halaman (Portrait/Landscape), namakan laporan dan klik Finish" },
        ],
        explanation:
          "Report Wizard memudahkan pembangun memilih query sumber, mengumpulkan rekod mengikut kategori, menetapkan urutan isihan dan memilih orientasi kertas sebelum laporan terhasil.",
      },
      {
        id: "f4-2.3.5-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menyemak susun atur halaman laporan dan mencetaknya ke pencetak fizikal.",
        steps: [
          { id: "s1", text: "Buka objek laporan yang telah disimpan daripada panel navigasi All Tables" },
          { id: "s2", text: "Pilih tab Home, klik ikon View dan pilih mod Print Preview" },
          { id: "s3", text: "Semak jidar, pemisahan halaman dan kesempurnaan semua lajur data pada previu cetakan" },
          { id: "s4", text: "Klik ikon Print untuk mencetak laporan" },
        ],
        explanation:
          "Semakan dalam mod Print Preview memastikan tiada lajur atau teks yang terpotong merentasi helaian kertas sebelum arahan Print dilaksanakan.",
      },
      {
        id: "f4-2.3.5-q04",
        kind: "order",
        skill: "analyse",
        prompt:
          "Susun aliran kerja lengkap daripada data mentah perpustakaan sehingga terhasilnya laporan cetakan senarai peminjam yang lewat memulangkan buku.",
        steps: [
          { id: "s1", text: "Pastikan jadual PEMINJAM, BUKU dan PINJAMAN telah diisi rekod serta dihubungkan dalam Relationships" },
          { id: "s2", text: "Bina QueryPeminjamLewat dengan syarat kriteria tarikhPulang <Date() dan uji dengan ikon Run" },
          { id: "s3", text: "Pilih QueryPeminjamLewat dan jana objek laporan baharu menerusi tab Create -> Report" },
          { id: "s4", text: "Kemas kini tajuk laporan serta semak hasil menerusi Print Preview untuk diserahkan dalam mesyuarat" },
        ],
        explanation:
          "Laporan yang menapis data khusus tidak dibina terus daripada jadual mentah, sebaliknya bersandarkan objek query yang telah diuji ketepatan kriterianya.",
      },
      {
        id: "f4-2.3.5-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membina laporan dinamik `LaporanPeminjamSpesifik` yang memaparkan butiran seorang peminjam berdasarkan pilihan kotak kombo pada `BorangSemakPeminjam`.",
        steps: [
          { id: "s1", text: "Salin QueryPeminjam menjadi QueryPeminjamSpesifik dalam panel All Tables" },
          { id: "s2", text: "Masukkan kriteria parameter [Forms]![BorangSemakPeminjam]![Combo1] pada lajur idPeminjam dalam Query Design" },
          { id: "s3", text: "Simpan QueryPeminjamSpesifik dan jana laporan baharu menggunakan tab Create -> Report" },
          { id: "s4", text: "Sunting persembahan laporan dan simpan objek sebagai LaporanPeminjamSpesifik" },
        ],
        explanation:
          "Laporan yang berasaskan query berparameter akan menapis dan memaparkan rekod secara dinamik mengikut ID peminjam yang dipilih pengguna pada borang.",
      },
      {
        id: "f4-2.3.5-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengikut buku teks Sains Komputer Tingkatan 4, yang manakah antara berikut merupakan kegunaan utama penjanaan laporan (`Report`) dalam organisasi?",
        options: [
          {
            id: "a",
            text: "Menghasilkan laporan untuk mesyuarat, membantu organisasi membuat keputusan dan membantu dalam penerbitan",
          },
          {
            id: "b",
            text: "Membolehkan pengguna memasukkan, menyunting dan memadamkan rekod jadual secara interaktif",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "c",
            text: "Mentakrifkan jenis data, Field Size dan kunci primer bagi setiap atribut jadual",
            misconception: "mc-f4-2b-datasheet-vs-design",
          },
          {
            id: "d",
            text: "Mewujudkan kekangan Enforce Referential Integrity antara kunci primer dan kunci asing",
            misconception: "mc-f4-2b-referential-integrity",
          },
        ],
        answer: "a",
        explanation:
          "Laporan menerbitkan data dalam format yang kemas dan mudah difahami untuk pembentangan mesyuarat, sokongan membuat keputusan pengurusan serta tujuan penerbitan.",
      },
      {
        id: "f4-2.3.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah laporan `Senarai Peserta Lulus` dijana berdasarkan objek `Query` dan bukannya terus daripada jadual asal `UJIAN`?",
        options: [
          {
            id: "a",
            text: "Kerana Query menapis rekod 'Lulus' dan boleh menggabungkan nama daripada jadual PESERTA",
          },
          {
            id: "b",
            text: "Kerana Microsoft Access menghalang ikon Report daripada diklik apabila jadual dipilih",
          },
          {
            id: "c",
            text: "Kerana laporan yang dijana daripada jadual tidak boleh dibuka dalam Print Preview",
          },
          {
            id: "d",
            text: "Supaya pengguna boleh menaip keputusan ujian baharu terus di atas helaian laporan, seperti pada borang",
            misconception: "mc-f4-2b-report-edits-data",
          },
        ],
        answer: "a",
        explanation:
          "Jadual UJIAN menyimpan semua rekod termasuk gagal dan hanya memegang kunci asing nokp; Query menapis keputusan 'Lulus' serta mencantumkan butiran penuh daripada jadual berkaitan untuk laporan.",
      },
      {
        id: "f4-2.3.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan fungsi utama antara objek `Borang (Form)` dengan objek `Laporan (Report)` dalam sistem pangkalan data?",
        options: [
          {
            id: "a",
            text: "Borang untuk input dan kemas kini data, manakala Laporan untuk persembahan dan cetakan maklumat",
          },
          {
            id: "b",
            text: "Borang hanya boleh dibina daripada Query, manakala Laporan hanya boleh dibina daripada jadual tunggal",
          },
          {
            id: "c",
            text: "Laporan digunakan untuk memasukkan rekod baharu, manakala Borang hanya untuk bacaan cetakan",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "d",
            text: "Borang menyimpan data sebenar pangkalan data, manakala Laporan menyimpan kamus data",
            misconception: "mc-f4-2b-form-stores-data",
          },
        ],
        answer: "a",
        explanation:
          "Borang mengendalikan interaksi input/edit rekod demi rekod oleh pengguna, manakala laporan mempersembahkan hasil carian atau rumusan data dalam bentuk sedia cetak.",
      },
      {
        id: "f4-2.3.5-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sekiranya tiga rekod pinjaman lewat yang baharu dimasukkan ke dalam jadual `PINJAMAN` pada hari ini, apakah yang perlu dilakukan untuk memastikan `LaporanPinjamanLewat` memaparkan data terkini?",
        options: [
          {
            id: "a",
            text: "Buka semula LaporanPinjamanLewat kerana ia menilai semula hasil terkini daripada QueryPeminjamLewat secara automatik",
          },
          {
            id: "b",
            text: "Padamkan laporan lama dan bina semula laporan baharu dari awal melalui Create -> Report setiap hari",
          },
          {
            id: "c",
            text: "Taipkan ketiga-tiga rekod baharu tersebut secara manual di dalam Design View laporan",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "d",
            text: "Tukarkan jenis data tarikhPulang daripada Date/Time kepada Short Text terlebih dahulu",
            misconception: "mc-f4-2b-text-vs-number",
          },
        ],
        answer: "a",
        explanation:
          "Objek laporan dihubungkan secara langsung kepada query sumbernya; setiap kali laporan dibuka, query dijalankan secara dinamik terhadap data jadual yang paling mutakhir.",
      },
      {
        id: "f4-2.3.5-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam mod paparan manakah pembangun pangkalan data boleh mengubah suai kedudukan tajuk, menambah logo atau melaras semula kotak atribut pada laporan secara manual tanpa melihat helaian cetakan sahaja?",
        options: [
          { id: "a", text: "Design View atau Layout View" },
          { id: "b", text: "Datasheet View", misconception: "mc-f4-2b-datasheet-vs-design" },
          { id: "c", text: "Print Preview (pratonton cetakan)" },
          { id: "d", text: "Relationships Window" },
        ],
        answer: "a",
        explanation:
          "Persembahan laporan yang dijana secara automatik boleh disunting dan dikemaskan secara manual dalam mod Design View atau Layout View.",
      },
    ],
  },

  // =========================================================================
  // 6. f4-2.3.6 — Sistem Maklumat Mudah melalui Makro dan Menu (Switchboard)
  // =========================================================================
  {
    id: "f4-2.3.6",
    code: "2.3.6",
    title: "Sistem Maklumat Mudah melalui Makro dan Switchboard",
    titleMs: "Sistem Maklumat Mudah melalui Makro dan Menu (Switchboard)",
    game: "parsons",
    objective:
      "Menyusun pembinaan makro automasi (OpenForm, OpenReport, GoToControl, CloseDatabase/QuitAccess) serta membangunkan menu Switchboard yang mengandungi Borang, Laporan dan fungsi Keluar dari sistem.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.6-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membina makro `pinjamBaru` yang membuka `BorangPinjaman` terus sebagai borang kosong baharu (mod `Add`) dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Klik tab Create pada bar menu dan pilih ikon Macro untuk membuka Macro Builder" },
          { id: "s2", text: "Pilih tindakan OpenForm daripada senarai drop-down pada lajur Action" },
          { id: "s3", text: "Isi panel Action Arguments: pilih BorangPinjaman pada Form Name, View sebagai Form dan Data Mode sebagai Add" },
          { id: "s4", text: "Simpan objek makro dengan nama pinjamBaru dan klik Run untuk menguji paparan borang kosong" },
        ],
        misconception: "mc-f4-2b-macro-datamode",
        explanation:
          "Menetapkan Data Mode kepada Add dalam argumen tindakan OpenForm memastikan borang dibuka dalam keadaan kosong untuk kemasukan rekod baharu.",
      },
      {
        id: "f4-2.3.6-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membenamkan makro pembuka laporan pada butang arahan (`Command Button`) `Butiran Pinjaman` di atas `BorangSemakPeminjam`.",
        steps: [
          { id: "s1", text: "Buka BorangSemakPeminjam dalam mod Design View" },
          { id: "s2", text: "Klik kanan butang Command 'Butiran Pinjaman' dan pilih Build Event" },
          { id: "s3", text: "Pilih Macro Builder daripada kotak dialog Choose Builder dan klik OK" },
          { id: "s4", text: "Pilih tindakan OpenReport serta tetapkan Report Name kepada LaporanPeminjamSpesifik, kemudian simpan makro" },
        ],
        explanation:
          "Melalui Build Event -> Macro Builder pada butang Command, tindakan OpenReport akan dilaksanakan secara automatik setiap kali pengguna mengklik butang tersebut dalam Form View.",
      },
      {
        id: "f4-2.3.6-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membina menu utama menggunakan `Switchboard Manager` yang merangkumi item Borang, Laporan dan Keluar dari sistem.",
        steps: [
          { id: "s1", text: "Klik tab Database Tools dan pilih ikon Switchboard Manager" },
          { id: "s2", text: "Pilih Main Switchboard, klik Edit dan berikan nama menu yang bersesuaian" },
          { id: "s3", text: "Klik New untuk menambah item menu membuka Borang dan item menu membuka Laporan dengan memilih Command yang sepadan" },
          { id: "s4", text: "Klik New sekali lagi untuk menambah item Keluar Aplikasi dengan memilih Command Exit Application, kemudian klik OK" },
          { id: "s5", text: "Buka objek Switchboard dan uji setiap butang menu untuk memastikan tiada ralat" },
        ],
        explanation:
          "Switchboard menyatukan capaian kepada Borang, Laporan dan arahan Keluar dari sistem dalam satu antara muka mesra pengguna menerusi Switchboard Manager.",
      },
      {
        id: "f4-2.3.6-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menukar tetapan Microsoft Access supaya menu `Switchboard` terbuka secara automatik setiap kali fail pangkalan data dilancarkan.",
        steps: [
          { id: "s1", text: "Klik butang File / Microsoft Office Button dan pilih Access Options" },
          { id: "s2", text: "Pilih kategori Current Database pada panel sebelah kiri tetingkap Access Options" },
          { id: "s3", text: "Pilih Switchboard daripada senarai drop-down pada ruangan Display Form dan klik OK" },
          { id: "s4", text: "Tutup dan buka semula fail pangkalan data untuk mengesahkan Switchboard muncul secara automatik" },
        ],
        misconception: "mc-f4-2b-switchboard-autostart",
        explanation:
          "Menetapkan Switchboard pada Display Form di bawah Current Database memastikan pengguna terus disambut oleh menu utama sebaik sahaja pangkalan data dibuka.",
      },
      {
        id: "f4-2.3.6-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah mengemas kini makro `pinjamBaru` supaya kursor berpindah secara automatik ke kotak teks `idPeminjam` sejurus selepas borang dibuka.",
        steps: [
          { id: "s1", text: "Klik kanan objek makro pinjamBaru dalam panel navigasi dan pilih Design View" },
          { id: "s2", text: "Pilih baris tindakan baharu di bawah OpenForm dan pilih GoToControl pada lajur Action" },
          { id: "s3", text: "Masukkan nama kawalan [idPeminjam] di dalam kurungan siku pada ruangan Control Name / Arguments" },
          { id: "s4", text: "Simpan makro pinjamBaru dan klik Run untuk mengesahkan kursor terus berada pada medan ID Peminjam" },
        ],
        misconception: "mc-f4-2b-macro-bracket-syntax",
        explanation:
          "Tindakan GoToControl dengan argumen [idPeminjam] menggerakkan fokus kursor terus kepada kotak teks sasaran sejurus selepas borang dibuka oleh tindakan OpenForm.",
      },
      {
        id: "f4-2.3.6-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah takrifan paling tepat bagi objek `Makro (Macro)` dalam perisian Microsoft Access?",
        options: [
          {
            id: "a",
            text: "Siri arahan yang dilaksanakan secara automatik apabila suatu peristiwa berlaku seperti data dimasukkan atau butang ditekan",
          },
          {
            id: "b",
            text: "Katalog dokumen bertulis yang menyenaraikan semua atribut, jenis data dan saiz medan dalam jadual",
            misconception: "mc-f4-2b-data-dict-vs-dfd",
          },
          {
            id: "c",
            text: "Jadual perantara untuk menghapuskan hubungan banyak-ke-banyak (M:N) dalam ERD",
          },
          {
            id: "d",
            text: "Mod cetakan khusus untuk menyemak margin laporan sebelum dihantar ke pencetak",
          },
        ],
        answer: "a",
        explanation:
          "Makro mengautomasikan tugasan berulang dalam Access (seperti membuka borang, memaparkan mesej atau menjana laporan) apabila dicetuskan oleh pengguna.",
      },
      {
        id: "f4-2.3.6-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam tindakan makro `OpenForm`, apakah nilai argumen `Data Mode` yang mesti dipilih jika pembangun mahu pengguna hanya dapat melihat rekod pada borang tanpa membenarkan sebarang pindaan atau penambahan data?",
        options: [
          { id: "a", text: "Read-Only" },
          { id: "b", text: "Add", misconception: "mc-f4-2b-macro-datamode" },
          { id: "c", text: "Edit", misconception: "mc-f4-2b-macro-datamode" },
          { id: "d", text: "Datasheet" },
        ],
        answer: "a",
        explanation:
          "Argumen Data Mode bagi OpenForm mempunyai tiga pilihan iaitu Read-Only (baca sahaja), Edit (boleh sunting rekod sedia ada) dan Add (borang kosong untuk rekod baharu). Datasheet ialah pilihan bagi argumen View, bukan Data Mode.",
      },
      {
        id: "f4-2.3.6-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengikut Standard Pembelajaran 2.3.6, tiga komponen utama yang perlu terkandung dalam menu antara muka (`Switchboard`) bagi satu sistem maklumat mudah ialah...",
        options: [
          { id: "a", text: "Borang, Laporan dan Keluar dari sistem" },
          { id: "b", text: "Kamus data, Rajah Alir Data (DFD) dan Skema 0NF", misconception: "mc-f4-2b-data-dict-vs-dfd" },
          { id: "c", text: "Design View, Relationships dan Field Size", misconception: "mc-f4-2b-datasheet-vs-design" },
          { id: "d", text: "AutoNumber, Currency dan Validation Rule" },
        ],
        answer: "a",
        explanation:
          "Sistem maklumat mudah melalui Switchboard menyediakan navigasi lengkap kepada pengguna untuk mengakses Borang (input/kemas kini), menjana Laporan dan Keluar dari sistem dengan selamat.",
      },
      {
        id: "f4-2.3.6-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Pembangun ingin mencipta butang makro `Keluar Sistem` pada borang menu utama untuk menutup pangkalan data atau keluar daripada aplikasi Microsoft Access. Tindakan (`Action`) makro manakah yang sesuai dipilih dalam `Macro Builder`?",
        options: [
          { id: "a", text: "CloseDatabase atau Quit (QuitAccess)" },
          { id: "b", text: "GoToControl", misconception: "mc-f4-2b-macro-bracket-syntax" },
          { id: "c", text: "MsgBox" },
          { id: "d", text: "StopAllMacros atau CloseWindow" },
        ],
        answer: "a",
        explanation:
          "Tindakan makro CloseDatabase menutup fail pangkalan data semasa manakala Quit menamatkan aplikasi Microsoft Access. Buku teks (hlm. 265) menamakannya Quit; Access yang lebih baharu menamakannya QuitAccess. CloseWindow hanya menutup tetingkap objek seperti borang, dan StopAllMacros hanya menghentikan makro yang sedang berjalan.",
      },
      {
        id: "f4-2.3.6-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam `QueryPeminjamSpesifik`, baris `Criteria` pada medan `idPeminjam` mengandungi ungkapan `[Forms]![BorangSemakPeminjam]![Combo1]`. Apakah peranan ungkapan kriteria jenis parameter ini?",
        options: [
          {
            id: "a",
            text: "Membaca nilai ID peminjam yang dipilih pengguna daripada kotak kombo Combo1 pada BorangSemakPeminjam secara dinamik",
          },
          {
            id: "b",
            text: "Mencari rekod peminjam yang mempunyai teks literal '[Combo1]' sebagai nombor kad pengenalan",
            misconception: "mc-f4-2b-macro-bracket-syntax",
          },
          {
            id: "c",
            text: "Menukarkan kotak kombo Combo1 menjadi laporan cetakan secara kekal",
          },
          {
            id: "d",
            text: "Memadamkan BorangSemakPeminjam setiap kali query selesai dijalankan",
          },
        ],
        answer: "a",
        explanation:
          "Sintaks [Forms]![NamaBorang]![NamaKawalan] membolehkan query mengambil nilai semasa daripada kawalan borang sebagai syarat tapisan sebelum menjana laporan khusus.",
      },
    ],
  },

  // =========================================================================
  // 7. f4-2.3.7 — Mendokumentasikan Hasil Kerja Pembangunan Pangkalan Data
  // =========================================================================
  {
    id: "f4-2.3.7",
    code: "2.3.7",
    title: "Mendokumentasikan Hasil Kerja Pangkalan Data",
    titleMs: "Mendokumentasikan Hasil Kerja Pembangunan Pangkalan Data",
    game: "match-up",
    objective:
      "Memadankan elemen dokumentasi pembangunan pangkalan data seperti kamus data, DFD, ERD, spesifikasi entiti, Database Documenter serta peranan dokumentasi teknikal dan pengguna.",
    draw: 8,
    items: [
      {
        id: "f4-2.3.7-q01",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap komponen dokumentasi pangkalan data dengan kandungan utamanya mengikut buku teks.",
        pairs: [
          {
            id: "p1",
            left: "Nama pangkalan data",
            right: "Butiran asas seperti tarikh pembangunan, versi, pemilik dan sasaran pengguna",
          },
          {
            id: "p2",
            left: "Objektif pangkalan data",
            right: "Matlamat sistem yang diperoleh melalui soal selidik, temu bual, bengkel atau pemerhatian",
          },
          {
            id: "p3",
            left: "Rajah alir data (Data Flow Diagram)",
            right: "Gambaran bentuk data dan arah aliran data merentasi proses-proses sistem",
          },
          {
            id: "p4",
            left: "Kamus data (Data Dictionary)",
            right: "Katalog semua atribut berserta jenis data, format/saiz dan penjelasan terperinci",
          },
          {
            id: "p5",
            left: "Model konsep (ERD)",
            right: "Rajah entiti, atribut, kunci primer, kunci asing serta kekardinalan perhubungan",
          },
        ],
        explanation:
          "Dokumentasi yang lengkap merangkumi maklumat pentadbiran, objektif, DFD, kamus data dan model konsep supaya struktur pangkalan data mudah difahami untuk jangka masa panjang.",
      },
      {
        id: "f4-2.3.7-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap bahagian spesifikasi reka bentuk dalam dokumentasi dengan contoh kandungannya bagi Sistem Pinjaman Buku.",
        pairs: [
          {
            id: "p1",
            left: "Spesifikasi entiti dan atribut",
            right: "Jadual ringkasan yang menerangkan tujuan entiti Peminjam, Buku dan Pinjaman serta senarai atributnya",
          },
          {
            id: "p2",
            left: "Reka bentuk logikal (struktur jadual)",
            right: "Skema hubungan ternormal seperti PEMINJAM(idPeminjam <KP>, namaPeminjam, telefonPeminjam)",
          },
          {
            id: "p3",
            left: "Jadual hubungan ternormal dan sampel data",
            right: "Jadual berasaskan skema 3NF yang diisi dengan beberapa baris rekod data contoh",
          },
          {
            id: "p4",
            left: "Lakaran reka bentuk query, borang dan laporan",
            right: "Rangka visual borang input, senarai atribut/kriteria query serta rupa bentuk cetakan laporan",
          },
        ],
        explanation:
          "Daripada spesifikasi entiti hingga lakaran antara muka, setiap artifak reka bentuk didokumentasikan supaya pembangun dan pentadbir dapat membuat semakan silang.",
      },
      {
        id: "f4-2.3.7-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap lajur dalam jadual Kamus Data (`Data Dictionary`) dengan contoh maklumat yang direkodkan.",
        pairs: [
          {
            id: "p1",
            left: "Nama atribut",
            right: "ID Peminjam",
          },
          {
            id: "p2",
            left: "Jenis data",
            right: "Char (6) atau Short Text",
          },
          {
            id: "p3",
            left: "Format",
            right: "999999 (enam digit angka)",
          },
          {
            id: "p4",
            left: "Penjelasan",
            right: "Nombor pengenalan unik bagi setiap murid yang meminjam buku di perpustakaan",
          },
        ],
        explanation:
          "Kamus data memperincikan setiap atribut dari segi nama, jenis data, format/saiz dan penerangan supaya tiada kekeliruan takrifan data semasa membina jadual.",
      },
      {
        id: "f4-2.3.7-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan peranan individu serta kategori dokumentasi sistem pangkalan data dengan tanggungjawab atau tujuannya.",
        pairs: [
          {
            id: "p1",
            left: "Pereka bentuk pangkalan data",
            right: "Menghasilkan model konsep, skema hubungan ternormal dan dokumentasi reka bentuk awal",
          },
          {
            id: "p2",
            left: "Pembangun pangkalan data",
            right: "Membina, mengubah suai dan menguji objek pangkalan data berpandukan dokumen reka bentuk",
          },
          {
            id: "p3",
            left: "Pentadbir pangkalan data",
            right: "Merujuk dokumentasi teknikal untuk mengkonfigurasi, menyelenggara dan memelihara integriti data",
          },
          {
            id: "p4",
            left: "Dokumentasi pengguna (manual pengguna)",
            right: "Panduan langkah demi langkah kepada pengguna akhir cara mengendalikan menu Switchboard, borang dan laporan",
          },
        ],
        explanation:
          "Dokumentasi teknikal menghubungkan pereka bentuk, pembangun dan pentadbir pangkalan data, manakala dokumentasi pengguna membimbing pengguna akhir mengoperasikan sistem.",
      },
      {
        id: "f4-2.3.7-q05",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan setiap langkah penjanaan dokumentasi struktur automatik dalam Microsoft Access dengan tindakan yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Langkah 1: Membuka reben alatan pangkalan data",
            right: "Klik tab Database Tools pada bar menu utama",
          },
          {
            id: "p2",
            left: "Langkah 2: Melancarkan fitur dokumentasi terbina dalam",
            right: "Klik ikon Database Documenter",
          },
          {
            id: "p3",
            left: "Langkah 3: Menentukan skop laporan struktur",
            right: "Tandakan jadual, query, borang, laporan dan makro yang perlu didokumentasikan lalu klik OK",
          },
          {
            id: "p4",
            left: "Langkah 4: Semakan silang jaminan kualiti",
            right: "Bandingkan laporan objek yang dijana dengan skema hubungan 3NF serta ERD asal",
          },
        ],
        explanation:
          "Fitur Database Documenter di bawah tab Database Tools menjana laporan teknikal struktur objek Access secara automatik untuk dirujuk atau dicetak.",
      },
      {
        id: "f4-2.3.7-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah pendokumentasian hasil kerja pembangunan pangkalan data sangat kritikal bagi sesebuah organisasi?",
        options: [
          {
            id: "a",
            text: "Membolehkan pentadbir baharu memahami struktur sistem apabila pembangun asal bertukar",
          },
          {
            id: "b",
            text: "Kerana Microsoft Access tidak akan melaksanakan sebarang Query selagi fail dokumen belum dicetak",
          },
          {
            id: "c",
            text: "Untuk menggantikan fungsi Enforce Referential Integrity di dalam tetingkap Relationships",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Supaya jadual pangkalan data tidak memerlukan sebarang kunci primer lagi",
          },
        ],
        answer: "a",
        explanation:
          "Pangkalan data digunakan untuk tempoh yang lama; apabila pembangun asal bertukar dan keperluan organisasi berubah, dokumentasi menjadi rujukan utama pentadbir bagi mengelakkan kerosakan integriti data.",
      },
      {
        id: "f4-2.3.7-q07",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Komponen dokumentasi yang berfungsi sebagai katalog lengkap bagi semua atribut dalam pangkalan data berserta jenis data, format dan penjelasannya dikenali sebagai...",
        options: [
          { id: "a", text: "Kamus data (Data Dictionary)" },
          { id: "b", text: "Rajah alir data (Data Flow Diagram)", misconception: "mc-f4-2b-data-dict-vs-dfd" },
          { id: "c", text: "Switchboard Manager" },
          { id: "d", text: "Macro Builder" },
        ],
        answer: "a",
        explanation:
          "Kamus data (data dictionary) ialah katalog semua atribut yang disediakan selepas analisis rajah alir data sebagai asas pembinaan model konsep dan skema hubungan.",
      },
      {
        id: "f4-2.3.7-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Fitur terbina dalam Microsoft Access yang menjana laporan struktur terperinci bagi jadual, `query`, borang, laporan dan makro secara automatik ialah...",
        options: [
          { id: "a", text: "Database Documenter di bawah tab Database Tools" },
          { id: "b", text: "Report Wizard di bawah tab Create" },
          { id: "c", text: "Switchboard Manager di bawah tab Home" },
          { id: "d", text: "Validation Rule di bawah tab Format", misconception: "mc-f4-2b-validation-attr-vs-record" },
        ],
        answer: "a",
        explanation:
          "Database Tools -> Database Documenter membolehkan pembangun memilih objek pangkalan data dan menjana laporan spesifikasi struktur secara automatik.",
      },
      {
        id: "f4-2.3.7-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara teknik berikut, yang manakah digunakan oleh pasukan pembangun untuk mengenal pasti dan mendokumentasikan objektif serta keperluan pangkalan data pada peringkat awal?",
        options: [
          { id: "a", text: "Soal selidik, temu bual, bengkel, pemerhatian dan kajian dokumentasi organisasi" },
          { id: "b", text: "Menjana laporan Database Documenter bagi jadual yang sudah siap dibina dalam Access", misconception: "mc-f4-2b-sdlc-phase-order" },
          { id: "c", text: "Menormalkan skema hubungan sehingga 3NF sebelum berjumpa pengguna", misconception: "mc-f4-2b-sdlc-phase-order" },
          { id: "d", text: "Menyalin struktur jadual sistem sekolah lain tanpa bertanya pengguna" },
        ],
        answer: "a",
        explanation:
          "Teknik kutipan keperluan seperti soal selidik, temu bual, bengkel, pemerhatian dan kajian dokumen sedia ada memastikan objektif pangkalan data selari dengan keperluan sebenar organisasi. Penormalan dan Database Documenter dibuat kemudian, selepas keperluan pengguna diketahui.",
      },
      {
        id: "f4-2.3.7-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Apakah tujuan utama membuat semakan silang antara output `Database Documenter` dengan rajah `ERD` dan skema hubungan asal?",
        options: [
          {
            id: "a",
            text: "Mengesahkan jadual, kunci dan hubungan dalam Access sepadan dengan reka bentuk 3NF",
          },
          {
            id: "b",
            text: "Memastikan semua atribut berjenis Short Text telah ditukarkan kepada jenis AutoNumber",
            misconception: "mc-f4-2b-autonumber-manual",
          },
          {
            id: "c",
            text: "Mengesahkan bahawa tiada sebarang hubungan kunci asing wujud antara jadual-jadual",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Menghapuskan keperluan menyediakan panduan pengguna bagi sistem Switchboard",
          },
        ],
        answer: "a",
        explanation:
          "Rujukan silang antara laporan Database Documenter, skema hubungan dan ERD memastikan implementasi jadual, kunci dan hubungan dalam Access benar-benar mematuhi reka bentuk 3NF.",
      },
    ],
  },

  // =========================================================================
  // 8. f4-2.3 — BOSS: Cabaran Penguasaan 2.3: Pembangunan Pangkalan Data Hubungan
  // =========================================================================
  {
    id: "f4-2.3",
    code: "2.3",
    title: "Cabaran Penguasaan 2.3: Pembangunan Pangkalan Data Hubungan",
    titleMs: "Cabaran Penguasaan 2.3: Pembangunan Pangkalan Data Hubungan",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan kemahiran membina jadual, hubungan, borang, pengesahan data, query berbilang kriteria dan dua jadual, laporan, makro, Switchboard serta dokumentasi pangkalan data.",
    draw: 9,
    items: [
      {
        id: "f4-2.3-b01",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sebuah perpustakaan mempunyai jadual `PEMINJAM(idPeminjam <KP>, namaPeminjam)` dan `PINJAMAN(noPinjaman <KP>, idPeminjam <KA>, tarikhPinjam, tarikhPulang)` dengan `Enforce Referential Integrity` diaktifkan. Apakah yang berlaku jika kerani cuba memasukkan rekod `PINJAMAN` dengan `idPeminjam = \"999999\"` yang belum wujud dalam jadual `PEMINJAM`?",
        options: [
          {
            id: "a",
            text: "Microsoft Access menolak penyimpanan rekod tersebut kerana melanggar integriti rujukan dengan jadual induk PEMINJAM",
          },
          {
            id: "b",
            text: "Microsoft Access mencipta rekod peminjam kosong baharu bernombor 999999 secara automatik dalam jadual PEMINJAM",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "c",
            text: "Rekod disimpan seperti biasa kerana kunci asing tidak mempunyai sebarang kaitan dengan data jadual induk",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "d",
            text: "Atribut idPeminjam dalam jadual PINJAMAN bertukar menjadi AutoNumber secara automatik",
            misconception: "mc-f4-2b-autonumber-manual",
          },
        ],
        answer: "a",
        explanation:
          "Enforce Referential Integrity mewajibkan setiap nilai kunci asing dalam jadual anak (PINJAMAN) sepadan dengan nilai kunci primer sedia ada dalam jadual induk (PEMINJAM).",
      },
      {
        id: "f4-2.3-b02",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA pernyataan yang BENAR mengenai objek `Borang (Form)` dan `Laporan (Report)` dalam Microsoft Access.",
        options: [
          {
            id: "a",
            text: "Borang membolehkan pengguna menambah rekod baharu ke dalam jadual melalui butang New (blank) record",
          },
          {
            id: "b",
            text: "Laporan boleh dijana terus berdasarkan hasil tapisan sesuatu objek Query",
          },
          {
            id: "c",
            text: "Reka bentuk persembahan borang dan laporan boleh diubah suai dalam Layout View atau Design View",
          },
          {
            id: "d",
            text: "Borang menyimpan data secara berasingan tanpa mengemas kini kandungan jadual asal",
            misconception: "mc-f4-2b-form-stores-data",
          },
          {
            id: "e",
            text: "Laporan direka khusus untuk pengguna menaip masuk rekod transaksi harian baharu",
            misconception: "mc-f4-2b-report-edits-data",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Borang mengendalikan input/navigasi rekod jadual, laporan mempersembahkan hasil jadual/query untuk cetakan dan keputusan, serta kedua-duanya boleh digubal dalam Layout View atau Design View.",
      },
      {
        id: "f4-2.3-b03",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam makro `pinjamBaru`, tindakan `GoToControl` ditambah untuk menggerakkan kursor terus ke kotak teks bernama `idPeminjam`. Taipkan nilai argumen yang perlu diisi (termasuk tanda kurungan siku yang wajib mengikut buku teks):",
        code: "Action:    GoToControl\nArguments: ____________",
        accept: ["[idPeminjam]"],
        placeholder: "Contoh: [namaKawalan]",
        traps: [
          { answer: "idPeminjam", misconception: "mc-f4-2b-macro-bracket-syntax" },
          { answer: "(idPeminjam)", misconception: "mc-f4-2b-macro-bracket-syntax" },
          { answer: '"idPeminjam"', misconception: "mc-f4-2b-macro-bracket-syntax" },
        ],
        explanation:
          "Mengikut Contoh 9 dalam buku teks, nama kawalan argumen bagi tindakan GoToControl mesti ditulis di dalam kurungan siku iaitu [idPeminjam].",
      },
      {
        id: "f4-2.3-b04",
        kind: "input",
        skill: "trace",
        prompt:
          "Teliti jadual `PINJAMAN` dan grid `Query Design` di bawah. Andaikan tarikh semasa sistem komputer `Date()` ialah `12-Okt-2016`. Berapakah bilangan rekod yang dipaparkan apabila `query` dijalankan?",
        code: 'Jadual PINJAMAN (noPanggilanBuku | idPeminjam | tarikhPulang):\n1. IPB124044 | 125007 | 10-Okt-2016\n2. IPB257868 | 125007 | 10-Okt-2016\n3. IPB192254 | 125096 | 10-Okt-2016\n4. IPB051375 | 125007 | 15-Okt-2016\n5. IPB051325 | 125096 | 18-Okt-2016\n\nQuery Design Grid:\nField:    idPeminjam  | tarikhPulang\nTable:    PINJAMAN    | PINJAMAN\nCriteria: "125007"    | <Date()',
        accept: ["2"],
        inputMode: "numeric",
        placeholder: "Masukkan bilangan rekod...",
        traps: [
          { answer: "3", misconception: "mc-f4-2b-query-and-vs-or-row" },
          { answer: "1", misconception: "mc-f4-2b-query-date-overdue" },
          { answer: "4", misconception: "mc-f4-2b-query-and-vs-or-row" },
        ],
        explanation:
          'Kedua-dua syarat berada pada baris Criteria yang sama (logik AND): idPeminjam = "125007" DAN tarikhPulang < 12-Okt-2016. Hanya rekod 1 dan rekod 2 memenuhi kedua-dua syarat tersebut.',
      },
      {
        id: "f4-2.3-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Pustakawan ingin membina `query` satu jadual untuk memaparkan buku yang bersubjek `\"Komputer\"` DAN diterbitkan oleh pengarang bermula huruf `\"M\"` serentak. Walau bagaimanapun, hasil carian turut memaparkan buku subjek Sains karangan Maruyama. Ketik baris tetapan grid `Query Design` yang mengandungi ralat logik.",
        lines: [
          "Field:    namaBuku   | subjek       | pengarang",
          "Table:    BUKU       | BUKU         | BUKU",
          "Sort:     Ascending  |              |",
          "Show:     [✓]        | [✓]          | [✓]",
          'Criteria:            | "Komputer"   |',
          'Or:                  |              | Like "M*"',
        ],
        answer: 5,
        lineTraps: {
          "2": "mc-f4-2b-query-show-checkbox",
          "3": "mc-f4-2b-query-show-checkbox",
          "4": "mc-f4-2b-query-and-vs-or-row",
        },
        explanation:
          'Meletakkan Like "M*" pada baris Or (baris ke-6) mewujudkan syarat ATAU; syarat tersebut mesti diletakkan pada baris Criteria yang sama dengan "Komputer" untuk membentuk syarat DAN (AND).',
      },
      {
        id: "f4-2.3-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Makro `pinjamBaru` di bawah sepatutnya membuka `BorangPinjaman` sebagai borang kosong baharu untuk kemasukan rekod, tetapi pengguna mendapati borang memaparkan rekod lama dan semua medan dikunci daripada sebarang input. Ketik baris tetapan makro yang salah.",
        lines: [
          "Action: OpenForm",
          "Form Name: BorangPinjaman",
          "View: Form",
          "Filter Name: (kosong)",
          "Data Mode: Read-Only",
          "Window Mode: Normal",
        ],
        answer: 4,
        lineTraps: {
          "2": "mc-f4-2b-form-view-vs-design",
        },
        explanation:
          "Data Mode ditetapkan kepada Read-Only yang menghalang kemasukan data; ia sepatutnya ditetapkan kepada Add supaya BorangPinjaman dibuka sebagai borang kosong baharu.",
      },
      {
        id: "f4-2.3-b07",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap alat atau objek Microsoft Access dengan tugas pembangunan yang paling tepat.",
        pairs: [
          {
            id: "p1",
            left: "Table Design View",
            right: "Menetapkan nama atribut, jenis data, Field Size, Validation Rule dan Primary Key",
          },
          {
            id: "p2",
            left: "Query Design",
            right: "Mencari serta menapis maklumat merentasi satu atau lebih jadual menggunakan Criteria",
          },
          {
            id: "p3",
            left: "Switchboard Manager",
            right: "Membina menu antara muka utama yang menggabungkan borang, laporan dan arahan keluar sistem",
          },
          {
            id: "p4",
            left: "Database Documenter",
            right: "Menjana laporan dokumentasi struktur teknikal bagi semua objek pangkalan data secara automatik",
          },
        ],
        explanation:
          "Setiap komponen Access mempunyai peranan khusus daripada pembinaan struktur jadual, penapisan query, penyatuan menu Switchboard hinggalah penjanaan dokumentasi.",
      },
      {
        id: "f4-2.3-b08",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kelaskan setiap situasi kerja berikut kepada objek Microsoft Access yang paling sesuai digunakan.",
        buckets: [
          { id: "borang", label: "Borang (Form)" },
          { id: "query", label: "Carian (Query)" },
          { id: "laporan", label: "Laporan (Report)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Kerani mendaftarkan butiran ahli perpustakaan baharu menggunakan skrin input satu rekod",
            bucket: "borang",
          },
          {
            id: "c2",
            text: "Pengguna memilih ID peminjam daripada kotak kombo dan menekan butang arahan",
            bucket: "borang",
          },
          {
            id: "c3",
            text: "Menapis rekod gabungan jadual BUKU dan PINJAMAN yang memenuhi syarat tarikhPulang <Date()",
            bucket: "query",
          },
          {
            id: "c4",
            text: 'Mengekstrak senarai buku bersubjek "Sains" Or "Matematik" sahaja daripada ribuan rekod',
            bucket: "query",
          },
          {
            id: "c5",
            text: "Menyediakan dokumen cetakan rasmi senarai peminjam lewat untuk dibentangkan dalam mesyuarat",
            bucket: "laporan",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "c6",
            text: "Menyemak susun atur helaian rumusan keputusan tahunan dalam mod Print Preview",
            bucket: "laporan",
          },
        ],
        explanation:
          "Borang digunakan untuk input dan interaksi pengguna, Query menapis serta menggabungkan data mengikut syarat, manakala Laporan memformat hasil untuk pembentangan dan cetakan.",
      },
      {
        id: "f4-2.3-b09",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran pembinaan fitur semakan laporan peminjam spesifik (Contoh 10 buku teks) dari mula hingga pengujian.",
        steps: [
          { id: "s1", text: "Bina BorangSemakPeminjam dalam Form Design dengan kotak kombo Combo1 (membaca idPeminjam) dan butang Command" },
          { id: "s2", text: "Bina QueryPeminjamSpesifik dengan kriteria parameter [Forms]![BorangSemakPeminjam]![Combo1] pada medan idPeminjam" },
          { id: "s3", text: "Jana LaporanPeminjamSpesifik berdasarkan hasil QueryPeminjamSpesifik" },
          { id: "s4", text: "Gunakan Build Event -> Macro Builder pada butang Command untuk memanggil tindakan OpenReport bagi LaporanPeminjamSpesifik" },
          { id: "s5", text: "Tukar borang ke Form View, pilih satu ID peminjam pada kotak kombo dan klik butang untuk menguji laporan" },
        ],
        explanation:
          "Integrasi kotak kombo borang, query berparameter, laporan dan makro butang membolehkan pengguna menjana laporan khusus secara automatik dengan satu klik.",
      },
      {
        id: "f4-2.3-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang pentadbir pangkalan data baharu ingin menambah atribut `emelPeminjam` ke dalam sistem sedia ada dan perlu menyemak terlebih dahulu konvensyen penamaan, jenis data serta saiz aksara semua atribut sedia ada. Bahagian dokumentasi manakah yang paling tepat untuk dirujuk?",
        options: [
          { id: "a", text: "Kamus data (Data Dictionary)" },
          { id: "b", text: "Rajah alir data (Data Flow Diagram)", misconception: "mc-f4-2b-data-dict-vs-dfd" },
          { id: "c", text: "Tetapan Display Form dalam Current Database", misconception: "mc-f4-2b-switchboard-autostart" },
          { id: "d", text: "Manual penggunaan butang Switchboard pengguna akhir" },
        ],
        answer: "a",
        explanation:
          "Kamus data merekodkan katalog semua atribut bersama jenis data, format/saiz dan penjelasan terperinci yang menjadi rujukan piawai pentadbir semasa mengemas kini struktur jadual.",
      },
      {
        id: "f4-2.3-b11",
        kind: "multi",
        skill: "apply",
        prompt:
          "Pilih SEMUA langkah atau pertimbangan yang BETUL semasa menghasilkan sistem antara muka `Switchboard` dalam Microsoft Access.",
        options: [
          {
            id: "a",
            text: "Memastikan pengguna boleh mengakses borang yang sesuai untuk meninjau, menambah atau mengemas kini rekod",
          },
          {
            id: "b",
            text: "Menyediakan item menu yang membantu pengguna melancarkan laporan-laporan yang diperlukan",
          },
          {
            id: "c",
            text: "Menyediakan item menu untuk membolehkan pengguna keluar daripada sistem selepas urusan selesai",
          },
          {
            id: "d",
            text: "Menetapkan Switchboard pada Display Form di bawah Current Database supaya terbuka secara automatik",
          },
          {
            id: "e",
            text: "Memadamkan semua jadual asal selepas Switchboard siap kerana Switchboard menyimpan keseluruhan rekod data",
            misconception: "mc-f4-2b-form-stores-data",
          },
          {
            id: "f",
            text: "Membuka Switchboard Manager melalui tab Create kerana Switchboard ialah sejenis borang baharu",
          },
          {
            id: "g",
            text: "Membiarkan tetapan Display Form kosong kerana Switchboard tetap terbuka sendiri setiap kali pangkalan data dibuka",
            misconception: "mc-f4-2b-switchboard-autostart",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Switchboard ialah antara muka mesra pengguna yang menyatukan borang, laporan dan fungsi keluar sistem serta boleh disetkan dibuka secara automatik melalui Current Database -> Display Form. Switchboard Manager dibuka melalui tab Database Tools, dan Switchboard tidak terbuka sendiri tanpa tetapan Display Form.",
      },
    ],
  },

  // =========================================================================
  // 9. f4-2.4.1 — Menghasilkan Sebuah Pangkalan Data yang Ternormal
  // =========================================================================
  {
    id: "f4-2.4.1",
    code: "2.4.1",
    title: "Menghasilkan Pangkalan Data yang Ternormal",
    titleMs: "Menghasilkan Sebuah Pangkalan Data yang Ternormal",
    game: "parsons",
    objective:
      "Menyusun proses penormalan jadual daripada bentuk tidak ternormal (0NF) kepada 1NF, 2NF dan 3NF dengan menghapuskan data berulang, kebergantungan fungsi separa serta kebergantungan fungsi transitif.",
    draw: 8,
    items: [
      {
        id: "f4-2.4.1-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah penormalan lengkap daripada jadual mentah tidak ternormal (`0NF`) sehingga menghasilkan skema pangkalan data `3NF`.",
        steps: [
          { id: "s1", text: "Pecahkan sel yang mengandungi berbilang nilai supaya setiap sel atomik, kemudian kenal pasti kunci primer (atau kunci komposit)" },
          { id: "s2", text: "Kenal pasti atribut bukan kunci yang bergantung pada sebahagian kunci primer komposit sahaja" },
          { id: "s3", text: "Asingkan atribut yang bergantung separa ke jadual baharu dan kekalkan kunci primernya sebagai kunci asing dalam jadual asal" },
          { id: "s4", text: "Kenal pasti serta asingkan atribut bukan kunci yang bergantung pada atribut bukan kunci lain ke jadual baharu" },
        ],
        misconception: "mc-f4-2b-partial-vs-transitive",
        explanation:
          "Penormalan dijalankan secara berperingkat: 1NF memastikan keatomikan data dan kunci primer, 2NF menghapuskan kebergantungan fungsi separa, manakala 3NF menghapuskan kebergantungan fungsi transitif.",
      },
      {
        id: "f4-2.4.1-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan kajian kes `Sistem Pengurusan Peserta Kursus Kemahiran` dalam buku teks, susun langkah menukarkan skema `1NF` `UJIAN(nama, nokp <KP>, telefon, jantina, alamat, kodKursus <KP>, kursus, pengajar, alamatPengajar, tarikhUjian, keputusan)` kepada `2NF`.",
        steps: [
          { id: "s1", text: "Semak atribut dalam skema UJIAN yang hanya bergantung kepada sebahagian kunci komposit (nokp sahaja atau kodKursus sahaja)" },
          { id: "s2", text: "Asingkan atribut peserta ke dalam skema PESERTA(nama, nokp <KP>, telefon, jantina, alamat) dan jadikan nokp sebagai <KA> dalam UJIAN" },
          { id: "s3", text: "Asingkan atribut kursus ke dalam skema KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar) dan jadikan kodKursus sebagai <KA> dalam UJIAN" },
          { id: "s4", text: "Kekalkan atribut yang bergantung penuh kepada kedua-dua kunci dalam UJIAN(nokp <KP><KA>, kodKursus <KP><KA>, tarikhUjian, keputusan)" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f4-2b-partial-vs-transitive",
        explanation:
          "Dalam 1NF UJIAN, butiran peserta hanya bergantung pada nokp manakala butiran kursus hanya bergantung pada kodKursus; pemisahan kedua-duanya menghapuskan semua kebergantungan separa (2NF). Kedua-dua pemisahan ini tidak bergantung antara satu sama lain, jadi PESERTA atau KURSUS boleh diasingkan dahulu.",
      },
      {
        id: "f4-2.4.1-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menukarkan skema `2NF` `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)` kepada bentuk `3NF`.",
        steps: [
          { id: "s1", text: "Kenal pasti kebergantungan fungsi transitif iaitu alamatPengajar ditentukan oleh atribut bukan kunci pengajar" },
          { id: "s2", text: "Cipta hubungan baharu PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar) dengan pengajar sebagai kunci primer" },
          { id: "s3", text: "Keluarkan alamatPengajar daripada skema KURSUS dan kekalkan pengajar sebagai kunci asing <KA>" },
          { id: "s4", text: "Sahkan skema KURSUS(kodKursus <KP>, kursus, pengajar <KA>) kini bebas daripada kebergantungan transitif" },
        ],
        altOrders: [["s1", "s3", "s2", "s4"]],
        misconception: "mc-f4-2b-partial-vs-transitive",
        explanation:
          "Memindahkan atribut yang bergantung secara transitif (alamatPengajar) bersama salinan penentunya (pengajar) ke jadual PENGAJAR_KURSUS menukarkan hubungan 2NF kepada 3NF. Pada peringkat reka bentuk, PENGAJAR_KURSUS boleh dicipta sebelum atau selepas alamatPengajar dikeluarkan daripada KURSUS.",
      },
      {
        id: "f4-2.4.1-q04",
        kind: "order",
        skill: "analyse",
        prompt:
          "Diberi skema pesanan kedai alat tulis `1NF`: `PESANAN(noOrder <KP>, tarikh, noProduk <KP>, namaProduk, kuantiti, noVendor, namaVendor)`. Susun langkah menormalkannya sehingga `3NF`.",
        steps: [
          { id: "s1", text: "Pisahkan kebergantungan separa pada noOrder ke dalam ORDER(noOrder <KP>, tarikh)" },
          { id: "s2", text: "Pisahkan atribut yang bergantung pada noProduk ke dalam PRODUK(noProduk <KP>, namaProduk, noVendor, namaVendor) supaya tinggal BUTIRAN_ORDER(noOrder <KP><KA>, noProduk <KP><KA>, kuantiti)" },
          { id: "s3", text: "Kenal pasti kebergantungan transitif noProduk -> noVendor -> namaVendor di dalam hubungan PRODUK" },
          { id: "s4", text: "Bentuk hubungan VENDOR(noVendor <KP>, namaVendor) dan kemas kini PRODUK(noProduk <KP>, namaProduk, noVendor <KA>)" },
        ],
        explanation:
          "Kuantiti bergantung penuh kepada gabungan (noOrder, noProduk), tarikh serta produk dipisahkan pada peringkat 2NF, dan namaVendor yang bergantung pada noVendor diasingkan pada peringkat 3NF.",
      },
      {
        id: "f4-2.4.1-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menganalisis senario pengguna dan mereka bentuk skema pangkalan data ternormal sebelum membina jadual fizikal.",
        steps: [
          { id: "s1", text: "Kumpul sampel borang, senarai penyertaan serta laporan manual daripada persekitaran pengguna" },
          { id: "s2", text: "Kenal pasti entiti, atribut kunci serta kekardinalan hubungan lalu lakarkan model konsep ERD" },
          { id: "s3", text: "Susun atribut ke dalam skema hubungan dan laksanakan penormalan 1NF, 2NF sehingga 3NF" },
          { id: "s4", text: "Semak kesemua jadual yang terhasil supaya tiada kelewahan data dan setiap hubungan terjalin melalui kunci primer serta kunci asing" },
        ],
        explanation:
          "Reka bentuk konsep (ERD) dan reka bentuk logikal (penormalan ke 3NF) mesti diselesaikan terlebih dahulu supaya jadual fizikal yang dibina bebas daripada anomali data.",
      },
      {
        id: "f4-2.4.1-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah syarat utama yang mesti dipenuhi apabila menukarkan jadual tidak ternormal (`0NF`) kepada bentuk normal pertama (`1NF`)?",
        options: [
          {
            id: "a",
            text: "Setiap sel mengandungi satu nilai atomik dan jadual mempunyai atribut kunci primer",
          },
          {
            id: "b",
            text: "Semua kebergantungan fungsi transitif antara atribut bukan kunci telah dipisahkan ke jadual baharu",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c",
            text: "Semua jadual telah digabungkan ke dalam menu Switchboard Manager",
          },
          {
            id: "d",
            text: "Tiada sebarang kunci komposit dibenarkan wujud di dalam skema hubungan",
          },
        ],
        answer: "a",
        explanation:
          "Mengikut buku teks, ciri struktur 1NF ialah setiap baris mengandungi data atomik (satu nilai sahaja bagi setiap atribut dalam satu baris) dan jadual mempunyai atribut kunci unik.",
      },
      {
        id: "f4-2.4.1-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam jadual `1NF` `UJIAN(nokp <KP>, kodKursus <KP>, nama, telefon, kursus, tarikhUjian, keputusan)`, mengapakah jadual ini BELUM berada dalam bentuk `2NF`?",
        options: [
          {
            id: "a",
            text: "Kerana nama dan telefon bergantung pada nokp sahaja, iaitu sebahagian kunci komposit",
          },
          {
            id: "b",
            text: "Kerana satu sel keputusan menyimpan dua nilai serentak iaitu 'Gagal, Lulus'",
          },
          {
            id: "c",
            text: "Kerana tarikhUjian bergantung secara transitif kepada telefon, iaitu atribut bukan kunci",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "d",
            text: "Kerana jadual 2NF tidak membenarkan penggunaan kunci asing antara jadual",
            misconception: "mc-f4-2b-fk-must-be-unique",
          },
        ],
        answer: "a",
        explanation:
          "Jadual 1NF dengan kunci komposit (nokp, kodKursus) belum mencapai 2NF selagi wujud atribut bukan kunci yang hanya bergantung pada salah satu atribut kunci primer tersebut. Di sini nama dan telefon bergantung pada nokp sahaja, manakala kursus bergantung pada kodKursus sahaja.",
      },
      {
        id: "f4-2.4.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam skema `2NF` `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)`, organisasi `ICON TRAINING` mengajar beberapa kursus berbeza sehingga alamatnya `10, Mid Valley City` diulang berkali-kali. Apakah punca kelewahan ini?",
        options: [
          {
            id: "a",
            text: "Kebergantungan transitif, iaitu alamatPengajar bergantung pada atribut bukan kunci pengajar",
          },
          {
            id: "b",
            text: "Kebergantungan separa, iaitu alamatPengajar bergantung pada sebahagian kunci komposit kodKursus",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c",
            text: "Jadual KURSUS masih berada dalam bentuk tidak ternormal 0NF",
          },
          {
            id: "d",
            text: "Atribut kodKursus tidak mempunyai nilai yang unik bagi setiap kursus",
          },
        ],
        answer: "a",
        explanation:
          "Dalam jadual KURSUS, kodKursus ialah kunci primer tunggal (maka sudah 2NF), tetapi alamatPengajar ditentukan oleh pengajar (bukan kunci), iaitu kebergantungan fungsi transitif yang perlu dihapuskan untuk mencapai 3NF.",
      },
      {
        id: "f4-2.4.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah jadual yang dibiarkan dalam bentuk `1NF` masih tidak sesuai dilaksanakan terus di dalam sistem pangkalan data?",
        options: [
          {
            id: "a",
            text: "Butiran peserta masih berulang bagi setiap ujian yang diambilnya, iaitu kelewahan data",
          },
          {
            id: "b",
            text: "Perisian Microsoft Access tidak dapat menyimpan jadual yang mempunyai lebih daripada tiga atribut",
          },
          {
            id: "c",
            text: "Jadual 1NF tidak mempunyai sebarang baris atau lajur untuk diisi dengan rekod",
          },
          {
            id: "d",
            text: "Kerana jadual 1NF telah pun berpecah kepada terlalu banyak jadual kecil tanpa kunci asing",
          },
        ],
        answer: "a",
        explanation:
          "Penukaran 0NF kepada 1NF hanya menjadikan nilai atomik tetapi tidak mengurangkan ulangan butiran peserta dan kursus; kelewahan data ini menyebabkan anomali kemas kini, sisipan dan penghapusan.",
      },
      {
        id: "f4-2.4.1-q10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Selepas kebergantungan transitif dalam `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)` dihapuskan ke tahap `3NF`, apakah sepasang skema hubungan yang terhasil?",
        options: [
          {
            id: "a",
            text: "KURSUS(kodKursus <KP>, kursus, pengajar <KA>) dan PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar)",
          },
          {
            id: "b",
            text: "KURSUS(kodKursus <KP>, kursus) dan PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar) tanpa sebarang kunci asing",
            misconception: "mc-f4-2b-referential-integrity",
          },
          {
            id: "c",
            text: "KURSUS(kodKursus <KP>, alamatPengajar <KA>) dan PENGAJAR_KURSUS(kodKursus <KP>, pengajar)",
          },
          {
            id: "d",
            text: "KURSUS(pengajar <KP>, kodKursus, kursus) dan PENGAJAR_KURSUS(alamatPengajar <KP>, pengajar)",
          },
        ],
        answer: "a",
        explanation:
          "Penentu transitif iaitu pengajar menjadi kunci primer dalam hubungan baharu PENGAJAR_KURSUS dan kekal sebagai kunci asing (<KA>) dalam hubungan asal KURSUS untuk menjalinkan kedua-dua jadual.",
      },
    ],
  },

  // =========================================================================
  // 10. f4-2.4.2 — Membangunkan Sistem Pangkalan Data dengan Antara Muka Bergrafik mengikut SDLC
  // =========================================================================
  {
    id: "f4-2.4.2",
    code: "2.4.2",
    title: "Pembangunan Sistem Pangkalan Data mengikut SDLC",
    titleMs: "Membangunkan Sistem Pangkalan Data dengan Antara Muka Bergrafik mengikut SDLC",
    game: "rank-order",
    objective:
      "Menyusun fasa-fasa pembangunan sistem pangkalan data mengikut SDLC serta langkah pelaksanaan jadual 3NF, kunci komposit, Validation Rule dan antara muka bergrafik dalam DBMS.",
    draw: 8,
    items: [
      {
        id: "f4-2.4.2-q01",
        kind: "order",
        skill: "recall",
        prompt:
          "Susun empat fasa utama pembangunan sistem pangkalan data untuk sistem maklumat seperti yang dinyatakan dalam Rajah 2.4.1 buku teks.",
        steps: [
          { id: "s1", text: "Merancang dan menganalisis (menyelidik keperluan pengguna, objektif serta sumber data, borang dan laporan)" },
          { id: "s2", text: "Mereka bentuk (menghasilkan model konsep ERD dan reka bentuk logikal skema hubungan ternormal)" },
          { id: "s3", text: "Membina (memilih DBMS, membina jadual 3NF, membina antara muka query/borang/laporan, mengisi data dan menguji)" },
          { id: "s4", text: "Menyelenggara (memantau prestasi sistem, membuat penalaan dan mengubah suai sistem apabila perlu)" },
        ],
        misconception: "mc-f4-2b-sdlc-phase-order",
        explanation:
          "Pembangunan sistem pangkalan data yang sistematik mematuhi urutan Merancang & Menganalisis -> Mereka bentuk -> Membina -> Menyelenggara supaya sistem memenuhi keperluan pengguna.",
      },
      {
        id: "f4-2.4.2-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah melaksanakan sistem pangkalan data `UjianBengkelKemahiran` dengan antara muka bergrafik dalam fasa `Membina` menggunakan Microsoft Access.",
        steps: [
          { id: "s1", text: "Cipta fail pangkalan data UjianBengkelKemahiran dan bina kesemua jadual 3NF (PESERTA, UJIAN, KURSUS, PENGAJAR_KURSUS) dalam Design View" },
          { id: "s2", text: "Tetapkan kunci primer, Field Properties serta Validation Rule, kemudian bina hubungan antara jadual dalam Relationships" },
          { id: "s3", text: "Hasilkan borang bagi jadual-jadual berkaitan dan masukkan rekod data melalui borang" },
          { id: "s4", text: "Sediakan query untuk menapis senarai peserta lulus dan jana laporan berdasarkan hasil query tersebut" },
          { id: "s5", text: "Gunakan Switchboard untuk menggabungkan semua borang serta laporan dalam satu antara muka utama dan jalankan pengujian" },
        ],
        misconception: "mc-f4-2b-sdlc-phase-order",
        explanation:
          "Dalam fasa Membina, struktur jadual 3NF dan hubungan diwujudkan dahulu, diikuti pembinaan borang serta kemasukan data, pembinaan query dan laporan, serta penyatuan antara muka Switchboard.",
      },
      {
        id: "f4-2.4.2-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah menetapkan kunci primer komposit (`nokp` dan `kodKursus`) bagi jadual `UJIAN` dalam Microsoft Access.",
        steps: [
          { id: "s1", text: "Buka jadual UJIAN dalam mod Design View dan pastikan atribut nokp serta kodKursus telah dimasukkan" },
          { id: "s2", text: "Tekan dan tahan kekunci Ctrl pada papan kekunci sambil mengklik pemilih baris bagi kedua-dua atribut nokp dan kodKursus" },
          { id: "s3", text: "Klik ikon Primary Key pada tab Design supaya simbol kunci muncul serentak pada kedua-dua baris atribut" },
          { id: "s4", text: "Klik Save untuk menyimpan struktur kunci komposit jadual UJIAN" },
        ],
        misconception: "mc-f4-2b-composite-key-ctrl",
        explanation:
          "Kedua-dua baris atribut mesti dipilih serentak dengan menekan kekunci Ctrl sebelum mengklik ikon Primary Key supaya Access membentuk satu kunci primer komposit.",
      },
      {
        id: "f4-2.4.2-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aktiviti yang dilaksanakan oleh penganalisis sistem semasa fasa `Merancang dan Menganalisis` bagi `Sistem Pengurusan Peserta Kursus Kemahiran`.",
        steps: [
          { id: "s1", text: "Jalankan soal selidik bersama pengguna untuk mengenal pasti objektif dan kegunaan sistem pangkalan data" },
          { id: "s2", text: "Kumpul dan kaji sumber data sedia ada (borang pendaftaran, senarai pengajar, senarai keputusan ujian dan sampel laporan manual) serta cara data itu dihasilkan" },
          { id: "s3", text: "Hasilkan rajah alir data (DFD) untuk memetakan aliran maklumat peserta, kursus dan ujian" },
        ],
        explanation:
          "Fasa Merancang dan Menganalisis bermula dengan soal selidik objektif/kegunaan, diikuti pengumpulan dan kajian dokumen sumber, kemudian penghasilan rajah alir data berdasarkan sumber tersebut sebelum memasuki fasa reka bentuk ERD.",
      },
      {
        id: "f4-2.4.2-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah membina jadual `PESERTA` dengan sifat medan (`Field Properties`) yang lengkap dalam Microsoft Access mengikut buku teks.",
        steps: [
          { id: "s1", text: "Klik tab Create -> Table, kemudian klik Save untuk menamakan jadual sebagai PESERTA" },
          { id: "s2", text: "Tukar mod jadual kepada Design View dan masukkan atribut nama, nokp, telefon, jantina serta alamat" },
          { id: "s3", text: "Pilih baris atribut nokp dan klik ikon Primary Key" },
          { id: "s4", text: 'Tetapkan Field Size nokp kepada 14, Required kepada Yes dan Validation Rule kepada Like "######-##-####"' },
          { id: "s5", text: "Simpan jadual PESERTA selepas melengkapkan properties untuk kesemua atribut lain" },
        ],
        altOrders: [["s1", "s2", "s4", "s3", "s5"]],
        explanation:
          "Pembinaan setiap jadual 3NF merangkumi penamaan jadual, kemasukan atribut dalam Design View, penetapan kunci primer dan konfigurasi Field Properties demi kawalan integriti input. Kunci primer dan Field Properties nokp boleh ditetapkan dalam mana-mana urutan dalam Design View.",
      },
      {
        id: "f4-2.4.2-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam fasa manakah bagi pembangunan sistem pangkalan data mengikut `SDLC` aktiviti menterjemahkan `ERD` kepada skema hubungan dan melakukan penormalan sehingga `3NF` dijalankan?",
        options: [
          { id: "a", text: "Fasa Mereka bentuk" },
          { id: "b", text: "Fasa Merancang dan menganalisis", misconception: "mc-f4-2b-sdlc-phase-order" },
          { id: "c", text: "Fasa Membina", misconception: "mc-f4-2b-sdlc-phase-order" },
          { id: "d", text: "Fasa Menyelenggara" },
        ],
        answer: "a",
        explanation:
          "Fasa Mereka bentuk terbahagi kepada dua bahagian iaitu reka bentuk konsep menggunakan ERD dan reka bentuk logikal menerusi penterjemahan skema hubungan serta penormalan.",
      },
      {
        id: "f4-2.4.2-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Apakah kesilapan yang berlaku jika seorang murid cuba menetapkan kunci komposit (`nokp` dan `kodKursus`) dalam `Design View` dengan mengklik baris `nokp` lalu menekan `Primary Key`, kemudian mengklik baris `kodKursus` sahaja lalu menekan `Primary Key` tanpa menekan kekunci `Ctrl`?",
        options: [
          {
            id: "a",
            text: "Tanda kunci primer berpindah daripada nokp kepada kodKursus sahaja",
          },
          {
            id: "b",
            text: "Microsoft Access memadamkan atribut nokp daripada jadual secara automatik",
          },
          {
            id: "c",
            text: "Kedua-dua atribut terus bertukar jenis data kepada AutoNumber",
            misconception: "mc-f4-2b-autonumber-manual",
          },
          {
            id: "d",
            text: "Kedua-dua atribut berjaya menjadi kunci komposit tanpa sebarang masalah",
            misconception: "mc-f4-2b-composite-key-ctrl",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa memilih kedua-dua baris secara serentak menggunakan kekunci Ctrl, menekan ikon Primary Key pada baris baharu hanya akan mengalihkan kunci tunggal ke baris tersebut.",
      },
      {
        id: "f4-2.4.2-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam pembinaan jadual `UJIAN` (Jadual 2.4.9 buku teks), apakah fungsi menggunakan `Lookup Wizard` pada atribut kunci asing `kodKursus`?",
        options: [
          {
            id: "a",
            text: "Memaparkan senarai nilai kodKursus yang sah daripada jadual induk KURSUS",
          },
          {
            id: "b",
            text: "Menjana laporan cetakan bagi semua peserta yang gagal dalam kursus tersebut secara automatik",
            misconception: "mc-f4-2b-report-edits-data",
          },
          {
            id: "c",
            text: "Menukarkan jadual UJIAN daripada bentuk 3NF kembali kepada bentuk 0NF",
          },
          {
            id: "d",
            text: "Menggantikan fungsi Switchboard sebagai menu utama aplikasi",
          },
        ],
        answer: "a",
        explanation:
          "Lookup Wizard memudahkan pengguna memilih nilai kunci asing kodKursus yang sedia wujud daripada jadual KURSUS melalui senarai pilihan, sekali gus mengelakkan ralat salah taip.",
      },
      {
        id: "f4-2.4.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara berikut, aktiviti manakah dilaksanakan semasa fasa `Menyelenggara` dalam kitar hayat pembangunan sistem pangkalan data (`SDLC`)?",
        options: [
          {
            id: "a",
            text: "Memantau prestasi sistem, membuat penalaan dan mengubah suai sistem apabila perlu",
          },
          {
            id: "b",
            text: "Melakukan soal selidik pertama untuk menentukan nama sistem dan objektif awal projek",
            misconception: "mc-f4-2b-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Melakar ERD konsep buat kali pertama sebelum sebarang jadual wujud",
            misconception: "mc-f4-2b-sdlc-phase-order",
          },
          {
            id: "d",
            text: "Memilih perisian DBMS yang bakal digunakan untuk menterjemahkan skema hubungan",
            misconception: "mc-f4-2b-sdlc-phase-order",
          },
        ],
        answer: "a",
        explanation:
          "Selepas sistem siap dibina dan diuji, fasa Menyelenggara memastikan prestasi sistem terus dipantau, ditala dan dikemas kini selaras dengan perubahan keperluan organisasi.",
      },
      {
        id: "f4-2.4.2-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah pembangunan sistem pangkalan data dengan antara muka bergrafik (`GUI`) mesti dilaksanakan secara sistematik mengikut fasa `SDLC`?",
        options: [
          {
            id: "a",
            text: "Supaya struktur data ternormal bebas kelewahan dan antara muka borang, query serta laporan benar-benar menyelesaikan masalah pengguna",
          },
          {
            id: "b",
            text: "Supaya pembangun boleh terus melukis Switchboard pada hari pertama tanpa perlu menyiasat data pengguna",
            misconception: "mc-f4-2b-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Kerana perisian DBMS tidak membenarkan butang Save ditekan tanpa fail rajah DFD dilampirkan",
          },
          {
            id: "d",
            text: "Untuk memastikan kesemua data organisasi disimpan di dalam satu jadual tunggal yang besar",
          },
        ],
        answer: "a",
        explanation:
          "Pendekatan berfasa SDLC memastikan keperluan pengguna difahami terlebih dahulu, data dinormalkan ke 3NF tanpa anomali dan antara muka GUI diuji rapi sebelum digunakan.",
      },
    ],
  },

  // =========================================================================
  // 11. f4-2.4 — BOSS: Cabaran Penguasaan 2.4: Pembangunan Sistem Pangkalan Data
  // =========================================================================
  {
    id: "f4-2.4",
    code: "2.4",
    title: "Cabaran Penguasaan 2.4: Pembangunan Sistem Pangkalan Data",
    titleMs: "Cabaran Penguasaan 2.4: Pembangunan Sistem Pangkalan Data",
    boss: true,
    game: "escape-room",
    objective:
      "Menyelesaikan masalah pembangunan sistem pangkalan data secara menyeluruh merangkumi penormalan 0NF hingga 3NF, pelaksanaan jadual serta kekangan data dalam DBMS dan pengurusan fasa SDLC.",
    draw: 9,
    items: [
      {
        id: "f4-2.4-b01",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Sebuah klinik mempunyai skema hubungan `RAWATAN(idPesakit <KP>, idRawatan <KP>, tarikhRawatan, idDoktor, namaDoktor, bilikDoktor)`. Setiap `idPesakit` bersama `idRawatan` menentukan `tarikhRawatan` dan `idDoktor` secara penuh, manakala `idDoktor` menentukan `namaDoktor` serta `bilikDoktor`. Pada tahap bentuk normal manakah skema `RAWATAN` ini berada sekarang?",
        options: [
          {
            id: "a",
            text: "2NF, kerana tiada kebergantungan separa tetapi masih ada kebergantungan transitif",
          },
          {
            id: "b",
            text: "3NF kerana semua atribut telah pun bebas daripada kebergantungan separa dan transitif",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c",
            text: "1NF sahaja kerana namaDoktor hanya bergantung kepada idPesakit secara separa",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "d",
            text: "0NF kerana jadual ini mempunyai kunci primer komposit",
          },
        ],
        answer: "a",
        explanation:
          "Tiada atribut bergantung pada idPesakit sahaja atau idRawatan sahaja (maka sudah mencapai 2NF), namun namaDoktor dan bilikDoktor bergantung kepada atribut bukan kunci idDoktor (kebergantungan transitif, belum 3NF).",
      },
      {
        id: "f4-2.4-b02",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Pilih SEMUA skema hubungan yang terhasil pada tahap `3NF` bagi `Sistem Pengurusan Peserta Kursus Kemahiran` dalam Bab 2.4.",
        options: [
          { id: "a", text: "PESERTA(nama, nokp <KP>, telefon, jantina, alamat)" },
          { id: "b", text: "UJIAN(nokp <KP><KA>, kodKursus <KP><KA>, tarikhUjian, keputusan)" },
          { id: "c", text: "KURSUS(kodKursus <KP>, kursus, pengajar <KA>)" },
          { id: "d", text: "PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar)" },
          {
            id: "e",
            text: "KURSUS_PENUH(kodKursus <KP>, kursus, pengajar, alamatPengajar)",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Pada tahap 3NF, jadual asal dipecahkan kepada empat hubungan ternormal iaitu PESERTA, UJIAN, KURSUS dan PENGAJAR_KURSUS yang saling berhubung melalui kunci primer dan kunci asing.",
      },
      {
        id: "f4-2.4-b03",
        kind: "input",
        skill: "apply",
        prompt:
          "Dalam jadual `PESERTA` (Jadual 2.4.8 buku teks), atribut `nokp` menggunakan ungkapan `Validation Rule` dengan kata kunci `Like` supaya hanya menerima format nombor kad pengenalan Malaysia `6 digit - 2 digit - 4 digit` (contohnya `850415-02-9234`). Taipkan corak topeng aksara di dalam tanda petikan berikut:",
        code: 'Validation Rule: Like "______________"',
        accept: ["######-##-####", '"######-##-####"', 'Like "######-##-####"'],
        placeholder: "Contoh: ######-...",
        traps: [
          { answer: "******-**-****", misconception: "mc-f4-2b-query-wildcard-syntax" },
          { answer: "999999-99-9999", misconception: "mc-f4-2b-query-wildcard-syntax" },
          { answer: "##############", misconception: "mc-f4-2b-query-wildcard-syntax" },
        ],
        explanation:
          'Dalam Microsoft Access Validation Rule bersama operator Like, setiap simbol pagar (#) mewakili tepat satu digit angka (0–9), menghasilkan corak Like "######-##-####".',
      },
      {
        id: "f4-2.4-b04",
        kind: "input",
        skill: "trace",
        prompt:
          "Diberi skema `1NF` kedai alat tulis: `TRANSAKSI(noOrder <KP>, tarikhOrder, noProduk <KP>, namaProduk, kuantiti, noVendor, namaVendor)`. Diketahui `tarikhOrder` hanya bergantung pada `noOrder`, `namaProduk` dan `noVendor` hanya bergantung pada `noProduk`, manakala `namaVendor` bergantung pada `noVendor`. Berapakah jumlah jadual berstruktur `3NF` yang terhasil selepas penormalan selesai?",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Masukkan bilangan jadual 3NF...",
        traps: [
          { answer: "3", misconception: "mc-f4-2b-partial-vs-transitive" },
          { answer: "2", misconception: "mc-f4-2b-partial-vs-transitive" },
        ],
        explanation:
          "Empat jadual 3NF terhasil: (1) ORDER(noOrder <KP>, tarikhOrder), (2) BUTIRAN_ORDER(noOrder <KP><KA>, noProduk <KP><KA>, kuantiti), (3) PRODUK(noProduk <KP>, namaProduk, noVendor <KA>) dan (4) VENDOR(noVendor <KP>, namaVendor).",
      },
      {
        id: "f4-2.4-b05",
        kind: "bug",
        skill: "debug",
        prompt:
          "Seorang murid mendakwa set skema hubungan bagi Sistem Pengurusan Peserta Kursus Kemahiran di bawah telah mencapai bentuk normal ketiga (`3NF`). Ketik baris skema yang masih melanggar syarat `3NF`.",
        lines: [
          "// Skema hubungan sistem kursus kemahiran:",
          "PESERTA(nokp <KP>, nama, telefon, jantina, alamat)",
          "UJIAN(nokp <KP><KA>, kodKursus <KP><KA>, tarikhUjian, keputusan)",
          "KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)",
          "// Hubungan kunci asing: UJIAN.nokp -> PESERTA.nokp, UJIAN.kodKursus -> KURSUS.kodKursus",
        ],
        answer: 3,
        lineTraps: {
          "1": "mc-f4-2b-partial-vs-transitive",
          "2": "mc-f4-2b-composite-key-ctrl",
          "4": "mc-f4-2b-referential-integrity",
        },
        explanation:
          "Baris KURSUS masih menyimpan pengajar bersama alamatPengajar; kebergantungan transitif (kodKursus -> pengajar -> alamatPengajar) mesti dipisahkan ke jadual PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar).",
      },
      {
        id: "f4-2.4-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Semasa fasa `Membina` jadual `PESERTA` dalam `Design View` Microsoft Access, pembangun menetapkan spesifikasi sifat medan di bawah tetapi gagal menyimpan nombor kad pengenalan seperti `\"850415-02-9234\"`. Ketik baris spesifikasi yang mengandungi ralat pemilihan jenis data.",
        lines: [
          "Jadual: PESERTA (Mod Design View)",
          "Field Name: nokp",
          "Data Type: Number",
          "Primary Key: Ya (Ikon kunci diaktifkan)",
          "Required: Yes",
          'Validation Rule: Like "######-##-####"',
        ],
        answer: 2,
        lineTraps: {
          "3": "mc-f4-2b-composite-key-ctrl",
          "4": "mc-f4-2b-datasheet-vs-design",
          "5": "mc-f4-2b-validation-attr-vs-record",
        },
        explanation:
          "Data Type: Number tidak boleh menyimpan aksara sengkang (-) atau sifar pendahulu pada nombor kad pengenalan; nokp mesti ditetapkan kepada jenis data Short Text (Text) dengan Field Size 14.",
      },
      {
        id: "f4-2.4-b07",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap fasa `SDLC` pangkalan data dengan artifak atau hasil kerja yang dihasilkan dalam projek `UjianBengkelKemahiran`.",
        pairs: [
          {
            id: "p1",
            left: "Merancang dan menganalisis",
            right: "Soal selidik keperluan, senarai sumber data dan rajah alir data (DFD) kursus kemahiran",
          },
          {
            id: "p2",
            left: "Mereka bentuk",
            right: "Rajah ERD konsep serta empat skema hubungan ternormal pada tahap 3NF",
          },
          {
            id: "p3",
            left: "Membina",
            right: "Fail Access UjianBengkelKemahiran lengkap dengan jadual, borang, query peserta lulus, laporan dan Switchboard",
          },
          {
            id: "p4",
            left: "Menyelenggara",
            right: "Pemantauan prestasi sistem, penalaan pangkalan data serta pengubahsuaian struktur mengikut keperluan baharu",
          },
        ],
        explanation:
          "Setiap fasa SDLC menghasilkan output khusus yang menjadi input kepada fasa seterusnya bagi menjamin kualiti sistem pangkalan data.",
      },
      {
        id: "f4-2.4-b08",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kelaskan setiap tindakan penormalan berikut mengikut peringkat peralihan bentuk normal yang tepat.",
        buckets: [
          { id: "ke1nf", label: "0NF kepada 1NF" },
          { id: "ke2nf", label: "1NF kepada 2NF" },
          { id: "ke3nf", label: "2NF kepada 3NF" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memecahkan sel yang mengandungi dua kursus bagi seorang peserta kepada baris-baris atomik berasingan",
            bucket: "ke1nf",
          },
          {
            id: "c2",
            text: "Mengenal pasti gabungan atribut unik (nokp, kodKursus) sebagai kunci primer bagi jadual rata",
            bucket: "ke1nf",
          },
          {
            id: "c3",
            text: "Mengasingkan atribut nama, telefon dan alamat yang hanya bergantung pada nokp ke jadual PESERTA",
            bucket: "ke2nf",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c4",
            text: "Mengasingkan atribut kursus, pengajar dan alamatPengajar yang hanya bergantung pada kodKursus ke jadual KURSUS",
            bucket: "ke2nf",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c5",
            text: "Memindahkan alamatPengajar yang bergantung pada atribut bukan kunci pengajar ke jadual PENGAJAR_KURSUS",
            bucket: "ke3nf",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
          {
            id: "c6",
            text: "Memindahkan namaVendor yang ditentukan oleh atribut bukan kunci noVendor keluar daripada jadual PRODUK",
            bucket: "ke3nf",
            misconception: "mc-f4-2b-partial-vs-transitive",
          },
        ],
        explanation:
          "1NF menyelesaikan isu data tidak atomik dan ketiadaan kunci, 2NF menghapuskan kebergantungan separa pada kunci komposit, manakala 3NF menghapuskan kebergantungan transitif sesama atribut bukan kunci.",
      },
      {
        id: "f4-2.4-b09",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aliran penyelesaian masalah pembangunan sistem pangkalan data kedai alat tulis mengikut `SDLC` dari kajian awal sehingga operasi.",
        steps: [
          { id: "s1", text: "Temu bual majikan serta kaji resit/invois pesanan manual untuk memahami objektif dan aliran data kedai" },
          { id: "s2", text: "Lukis ERD dan normalkan skema pesanan daripada 0NF, 1NF, 2NF sehingga mencapai jadual 3NF" },
          { id: "s3", text: "Bina jadual 3NF, kunci primer/komposit, Validation Rule serta Relationships di dalam Microsoft Access" },
          { id: "s4", text: "Bina borang input transaksi, query carian stok/jualan, laporan bulanan serta menu Switchboard, kemudian uji sistem" },
          { id: "s5", text: "Dokumentasikan hasil kerja dan pantau prestasi sistem secara berkala dalam fasa penyelenggaraan" },
        ],
        misconception: "mc-f4-2b-sdlc-phase-order",
        explanation:
          "Penyelesaian masalah dunia sebenar menggunakan pangkalan data perlu melalui analisis, reka bentuk 3NF, pembinaan GUI serta pengujian, diikuti dokumentasi dan penyelenggaraan.",
      },
      {
        id: "f4-2.4-b10",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Dalam jadual `UJIAN`, seorang peserta bernama `Bryan Ng` mengambil kursus `4436` pada `5-Jun-16` (Gagal) dan menduduki semula ujian kursus `4436` yang sama pada `15-Aug-16` (Lulus). Bagaimanakah kunci primer komposit jadual `UJIAN` perlu direka bentuk sekiranya sistem perlu menyimpan kedua-dua percubaan ujian bagi peserta dan kursus yang sama?",
        options: [
          {
            id: "a",
            text: "Sertakan tarikhUjian bersama nokp dan kodKursus sebagai sebahagian kunci komposit (atau gunakan ID percubaan ujian unik)",
          },
          {
            id: "b",
            text: "Buang semua kunci primer daripada jadual UJIAN supaya semua baris boleh berulang tanpa had",
          },
          {
            id: "c",
            text: "Jadikan atribut keputusan sahaja sebagai kunci primer tunggal jadual UJIAN",
          },
          {
            id: "d",
            text: "Gabungkan semula jadual PESERTA, KURSUS dan UJIAN kembali kepada jadual tidak ternormal 0NF",
          },
        ],
        answer: "a",
        explanation:
          "Apabila pasangan (nokp, kodKursus) boleh berulang pada tarikh berbeza bagi percubaan ulangan, menambah tarikhUjian ke dalam kunci komposit (atau memperkenalkan kunci unik percubaan) memastikan setiap rekod kekal unik.",
      },
      {
        id: "f4-2.4-b11",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA tugas yang termasuk di bawah fasa `Membina` dalam pembangunan sistem pangkalan data mengikut `SDLC`.",
        options: [
          { id: "a", text: "Memilih perisian Sistem Pengurusan Pangkalan Data (DBMS) yang sesuai" },
          { id: "b", text: "Menterjemahkan skema hubungan ternormal kepada jadual pangkalan data fizikal" },
          { id: "c", text: "Membina antara muka bergrafik menggunakan objek query, borang, laporan dan Switchboard" },
          { id: "d", text: "Memasukkan data dan menguji sistem pangkalan data secukupnya" },
          {
            id: "e",
            text: "Menjalankan soal selidik pertama untuk mengenal pasti sama ada organisasi memerlukan pangkalan data",
            misconception: "mc-f4-2b-sdlc-phase-order",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Mengikut buku teks (halaman 292), fasa Membina merangkumi pemilihan DBMS, pembinaan pangkalan data berasaskan skema hubungan, pembinaan antara muka (query, borang, laporan), kemasukan data dan pengujian.",
      },
    ],
  },
];

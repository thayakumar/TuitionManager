import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f4-1c-array-index-one":
    "Menganggap indeks tatasusunan (array) Java bermula daripada 1 dan bukannya 0, sehingga tersilap mencapai elemen atau menulis indeks bagi elemen ke-n sebagai [n] dan bukannya [n-1].",
  "mc-f4-1c-array-out-of-bounds":
    "Mengakses indeks yang sama dengan saiz tatasusunan (contohnya senarai[6] bagi saiz 6) yang mencetuskan ralat masa larian di luar batasan tatasusunan kerana indeks sah hanyalah 0 hingga saiz - 1.",
  "mc-f4-1c-array-init-syntax":
    "Meletakkan saiz di dalam kurungan siku semasa pengumpukan nilai awal menggunakan kurung dakap {} (contohnya int[3] markah = {56, 78, 34};) atau menggunakan tanda kurung biasa () dan bukannya kurung dakap {}.",
  "mc-f4-1c-array-mixed-types":
    "Menyangka satu tatasusunan Java boleh menyimpan pelbagai jenis data serentak (contohnya int dan String dalam satu tatasusunan), sedangkan semua elemen tatasusunan mesti mempunyai jenis data yang sama.",
  "mc-f4-1c-subprogram-param-order":
    "Menghantar argumen (parameter sebenar) tanpa mengikut susunan jenis data atau bilangan parameter rasmi yang diisytiharkan pada pengepala subatur cara.",
  "mc-f4-1c-void-vs-return":
    "Keliru antara prosedur (jenis pulangan void, tidak mengembalikan data dan tiada penyataan return nilai) dengan fungsi (mempunyai jenis data pulangan seperti int/double/String dan diakhiri return nilai).",
  "mc-f4-1c-uncaught-return-value":
    "Memanggil subatur cara jenis fungsi tanpa menyambut atau mengumpukkan nilai yang dipulangkan ke dalam pemboleh ubah atau penyataan output (contohnya menulis mintaNombor(); sahaja).",
  "mc-f4-1c-pass-by-value-vs-array":
    "Keliru antara penghantaran pemboleh ubah mudah (salinan nilai tidak mengubah pemboleh ubah asal dalam pemanggil) dengan penghantaran tatasusunan melalui parameter (perubahan elemen dalam subatur cara mengubah tatasusunan asal).",
  "mc-f4-1c-math-util-confusion":
    "Keliru fungsi utiliti terbina dalam (built-in) Java seperti Math.floor() (integer terdekat kurang atau sama dengan n), Math.round() (bundar ke integer terdekat), atau julat (int)(Math.random()*10) + 1.",
  "mc-f4-1c-sdlc-phase-order":
    "Mencampuradukkan urutan lima fasa Model Air Terjun SDLC (Analisis Masalah → Reka Bentuk Penyelesaian → Pelaksanaan Penyelesaian → Uji dan Nyah Ralat → Dokumentasi) atau mengekod sebelum mereka bentuk algoritma.",
  "mc-f4-1c-sdlc-testing-types":
    "Keliru antara jenis pengujian dalam SDLC (Ujian Sendiri/Unit, Ujian Sistem, Ujian Integrasi dan Ujian Penerimaan) atau antara peringkat semakan kod (Sendiri, Rakan Sebaya dan Pasukan Projek).",
  "mc-f4-1c-gui-component-role":
    "Keliru fungsi komponen Swing Controls dalam Java NetBeans antara JLabel (melabel dan memaparkan output), JTextField (menerima input teks pengguna), dan JButton (mencetuskan tindakan Kira, Reset atau Keluar).",
  "mc-f4-1c-length-vs-method":
    "Keliru antara atribut `.length` bagi tatasusunan dengan kaedah `.length()` bagi `String` atau `.size()` bagi senarai, lalu menambah tanda kurung atau menggunakan nama yang salah.",
  "mc-f4-1a-wrong-operator":
    "Tersilap membaca operator aritmetik dalam ungkapan semasa menjejak, contohnya menolak atau menambah apabila ungkapan sebenarnya menambah atau mendarab.",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1.6.1 Struktur Tatasusunan (Array) Satu Dimensi
  // =========================================================================
  {
    id: "f4-1.6.1",
    code: "1.6.1",
    title: "Struktur Tatasusunan (Array) Satu Dimensi",
    titleMs: "Struktur Tatasusunan (Array) Satu Dimensi",
    game: "code-complete",
    objective:
      "Mengisytiharkan tatasusunan satu dimensi dalam Java, memperuntukkan saiz dengan kata kunci new, mengumpukkan nilai awal dan mencapai elemen menggunakan indeks berasaskan sifar.",
    draw: 9,
    items: [
      {
        id: "f4-1.6.1-q01",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan kata kunci Java yang tertinggal pada baris kedua untuk memperuntukkan 6 ruang memori integer bagi tatasusunan `senaraiMarkah`.",
        code: "int[] senaraiMarkah;\nsenaraiMarkah = ____ int[6];",
        placeholder: "Taip kata kunci Java",
        accept: ["new"],
        traps: [
          { answer: "int", misconception: "mc-f4-1c-array-init-syntax" },
          { answer: "array", misconception: "mc-f4-1c-array-init-syntax" },
        ],
        explanation:
          "Kata kunci `new` digunakan dalam Java untuk memperuntukkan blok ruang memori mengikut saiz tatasusunan yang dinyatakan, iaitu `new int[6]`.",
      },
      {
        id: "f4-1.6.1-q02",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Berdasarkan tatasusunan `hariMinggu` di bawah, apakah nombor indeks yang perlu dimasukkan di dalam `hariMinggu[____]` untuk mencetak elemen `\"Jumaat\"`?",
        code: 'String[] hariMinggu = {"Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu", "Ahad"};\nSystem.out.println(hariMinggu[____]);',
        placeholder: "Contoh: 0",
        accept: ["4"],
        traps: [
          { answer: "5", misconception: "mc-f4-1c-array-index-one" },
          { answer: "3", misconception: "mc-f4-1c-array-index-one" },
        ],
        explanation:
          "Indeks tatasusunan bermula daripada `0`: `\"Isnin\"` ialah `[0]`, `\"Selasa\"` `[1]`, `\"Rabu\"` `[2]`, `\"Khamis\"` `[3]`, dan `\"Jumaat\"` berada pada indeks `[4]`.",
      },
      {
        id: "f4-1.6.1-q03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Tatasusunan `senaraiUmur` diisytiharkan dengan pengumpukan nilai awal berikut. Apakah nilai yang dipaparkan oleh penyataan `System.out.println(senaraiUmur[3]);`?",
        code: "int[] senaraiUmur = {16, 17, 18, 19, 20};\nSystem.out.println(senaraiUmur[3]);",
        placeholder: "Taip nilai output",
        accept: ["19"],
        traps: [
          { answer: "18", misconception: "mc-f4-1c-array-index-one" },
          { answer: "20", misconception: "mc-f4-1c-array-index-one" },
        ],
        explanation:
          "Indeks `0` menyimpan `16`, indeks `1` menyimpan `17`, indeks `2` menyimpan `18`, manakala indeks `3` menyimpan elemen keempat iaitu `19`.",
      },
      {
        id: "f4-1.6.1-q04",
        kind: "input",
        skill: "apply",
        inputMode: "numeric",
        prompt:
          "Jika tatasusunan `String[] atlet = new String[6];` diisytiharkan, apakah nombor indeks TERAKHIR yang sah bagi tatasusunan tersebut?",
        code: "String[] atlet = new String[6];",
        placeholder: "Taip nombor indeks",
        accept: ["5"],
        traps: [
          { answer: "6", misconception: "mc-f4-1c-array-out-of-bounds" },
          { answer: "7", misconception: "mc-f4-1c-array-out-of-bounds" },
        ],
        explanation:
          "Tatasusunan bersaiz `6` mempunyai enam ruang memori berindeks `0, 1, 2, 3, 4` dan `5` (`saiz - 1`). Indeks `6` tidak wujud dan berada di luar batasan tatasusunan.",
      },
      {
        id: "f4-1.6.1-q05",
        kind: "input",
        skill: "recall",
        prompt:
          "Lengkapkan atribut tatasusunan Java pada syarat gelung `for` di bawah supaya gelung berulang mengikut bilangan elemen sebenar dalam `senaraiMarkah`.",
        code: "int[] senaraiMarkah = {86, 78, 80, 92};\nfor (int i = 0; i < senaraiMarkah.______; i++) {\n    System.out.println(senaraiMarkah[i]);\n}",
        placeholder: "Taip nama atribut",
        accept: ["length"],
        traps: [
          { answer: "length()", misconception: "mc-f4-1c-length-vs-method" },
          { answer: "size", misconception: "mc-f4-1c-length-vs-method" },
          { answer: "size()", misconception: "mc-f4-1c-length-vs-method" },
        ],
        explanation:
          "Dalam Java, saiz tatasusunan diperoleh melalui atribut `.length` (tanpa tanda kurung `()`), contohnya `senaraiMarkah.length` menghasilkan `4`.",
      },
      {
        id: "f4-1.6.1-q06",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Tatasusunan `int[] markah = new int[4];` baru sahaja diisytiharkan dan hanya `markah[0] = 75;` telah diumpukkan nilai. Apakah nilai lalai yang tersimpan di dalam `markah[2]`?",
        code: "int[] markah = new int[4];\nmarkah[0] = 75;\nSystem.out.println(markah[2]);",
        placeholder: "Taip nilai lalai",
        accept: ["0"],
        traps: [
          { answer: "75", misconception: "mc-f4-1c-array-index-one" },
          { answer: "2", misconception: "mc-f4-1c-array-index-one" },
        ],
        explanation:
          "Apabila tatasusunan jenis `int[]` diperuntukkan ruang memori menggunakan `new int[4]`, setiap sel memori yang belum diberikan nilai memegang nilai lalai `0`.",
      },
      {
        id: "f4-1.6.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara penyataan Java berikut, yang manakah betul untuk mengisytiharkan tatasusunan `markah` dan mengumpukkan nilai awal `56`, `78` dan `34` dalam satu baris?",
        options: [
          { id: "a", text: "int[] markah = {56, 78, 34};" },
          {
            id: "b",
            text: "int[3] markah = {56, 78, 34};",
            misconception: "mc-f4-1c-array-init-syntax",
          },
          {
            id: "c",
            text: "int[] markah = (56, 78, 34);",
            misconception: "mc-f4-1c-array-init-syntax",
          },
          {
            id: "d",
            text: 'int[] markah = {56, "78", 34};',
            misconception: "mc-f4-1c-array-mixed-types",
          },
        ],
        answer: "a",
        explanation:
          "Semasa pengumpukan nilai awal menggunakan kurung dakap `{ }`, saiz tatasusunan ditentukan secara automatik mengikut bilangan elemen tanpa perlu menulis saiz di dalam `[]`.",
      },
      {
        id: "f4-1.6.1-q08",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Apakah yang berlaku apabila penyataan kedua dalam segmen kod Java di bawah dijalankan?",
        code: 'String[] hariMinggu = {"Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu", "Ahad"};\nSystem.out.println(hariMinggu[7]);',
        options: [
          {
            id: "a",
            text: "Ralat masa larian kerana indeks 7 di luar batasan tatasusunan",
          },
          {
            id: "b",
            text: 'Mencetak elemen terakhir iaitu "Ahad" kerana indeks dikira bermula dari 1',
            misconception: "mc-f4-1c-array-index-one",
          },
          {
            id: "c",
            text: 'Mencetak semula elemen pertama iaitu "Isnin" kerana indeks berpusing semula',
            misconception: "mc-f4-1c-array-out-of-bounds",
          },
          {
            id: "d",
            text: "Mencetak angka 7 pada skrin output",
          },
        ],
        answer: "a",
        explanation:
          "`hariMinggu` mempunyai saiz `7` dengan indeks `0` hingga `6`. Memanggil `hariMinggu[7]` mencetuskan ralat masa larian (`ArrayIndexOutOfBoundsException`) kerana di luar batasan tatasusunan.",
      },
      {
        id: "f4-1.6.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah perbezaan utama struktur memori tatasusunan berbanding pemboleh ubah mudah apabila menyimpan senarai markah yang banyak?",
        options: [
          {
            id: "a",
            text: "Elemen jenis data yang sama disimpan bersebelahan dalam satu blok memori berindeks di bawah satu nama",
          },
          {
            id: "b",
            text: "Tatasusunan boleh mencampurkan elemen jenis int, double dan String dalam satu sel memori tunggal",
            misconception: "mc-f4-1c-array-mixed-types",
          },
          {
            id: "c",
            text: "Setiap elemen tatasusunan mesti diberikan nama pemboleh ubah berbeza seperti markah1, markah2 dan markah3",
          },
          {
            id: "d",
            text: "Pemboleh ubah mudah menggunakan indeks bermula daripada sifar manakala tatasusunan tidak mempunyai indeks",
            misconception: "mc-f4-1c-array-index-one",
          },
        ],
        answer: "a",
        explanation:
          "Berbeza dengan pemboleh ubah mudah yang ditempatkan di alamat memori berasingan dengan nama berbeza, tatasusunan meletakkan semua elemen sebelah-menyebelah dalam satu blok memori berindeks di bawah satu nama.",
      },
      {
        id: "f4-1.6.1-q10",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java berikut mengikut urutan yang betul untuk mengisytiharkan tatasusunan `senaraiNama`, memperuntukkan saiz 3, mengumpukkan elemen pertama dan mencetaknya.",
        steps: [
          { id: "s1", text: "String[] senaraiNama;" },
          { id: "s2", text: "senaraiNama = new String[3];" },
          { id: "s3", text: 'senaraiNama[0] = "Adam";' },
          { id: "s4", text: "System.out.println(senaraiNama[0]);" },
        ],
        misconception: "mc-f4-1c-array-init-syntax",
        explanation:
          "Tatasusunan mesti diisytiharkan namanya dahulu (`String[] senaraiNama;`), diperuntukkan saiznya dengan `new String[3]`, diumpukkan nilai pada indeks `[0]`, dan barulah nilainya dicetak.",
      },
      {
        id: "f4-1.6.1-q11",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod Java berikut untuk mengisytiharkan tatasusunan `senaraiTinggi` dengan nilai awal dan mencetak semua 4 elemen menggunakan struktur kawalan ulangan `for`.",
        steps: [
          { id: "s1", text: "double[] senaraiTinggi = {182.1, 172.5, 173.2, 175.0};" },
          { id: "s2", text: "for (int i = 0; i < 4; i++) {" },
          { id: "s3", text: "    System.out.println(senaraiTinggi[i]);" },
          { id: "s4", text: "} // tamat gelung for" },
        ],
        misconception: "mc-f4-1c-array-index-one",
        explanation:
          "Selepas pengumpukan nilai awal `senaraiTinggi`, gelung `for` mengulang indeks `i` dari `0` hingga `3` (`i < 4`) bagi mencetak setiap elemen mengikut turutan.",
      },
      {
        id: "f4-1.6.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah data perlu disimpan dalam pemboleh ubah semasa atur cara dijalankan?",
        options: [
          { id: "a", text: "Supaya data itu boleh diproses" },
          { id: "b", text: "Supaya data itu tidak mempunyai jenis data" },
          { id: "c", text: "Supaya kod sumber tidak perlu dikompil" },
          { id: "d", text: "Supaya data itu kekal selepas atur cara tamat" },
        ],
        answer: "a",
        explanation: "Atur cara memproses data menjadi maklumat. Data mesti berada dalam pemboleh ubah dahulu sebelum atur cara dapat memprosesnya.",
      },
      {
        id: "f4-1.6.1-q13",
        kind: "input",
        skill: "recall",
        prompt: "Lengkapkan ayat: **____** ialah slot memori yang telah dikhaskan untuk menyimpan data.",
        accept: ["pemboleh ubah", "pembolehubah", "variable", "pemboleh ubah (variable)"],
        placeholder: "Taip istilah",
        explanation: "Pemboleh ubah menempah satu slot dalam memori. Pemboleh ubah mudah menggunakan satu slot sahaja, jadi ia menyimpan satu nilai pada satu masa.",
      },
      {
        id: "f4-1.6.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Antara yang berikut, yang manakah pengisytiharan betul bagi **pemboleh ubah mudah** `umur` yang menyimpan satu integer?",
        options: [
          { id: "a", text: "`umur int;`" },
          { id: "b", text: "`int umur;`" },
          { id: "c", text: "`int[] umur;`" },
          { id: "d", text: "`new int umur;`" },
        ],
        answer: "b",
        explanation: "Sintaksnya ialah jenis data diikuti nama pemboleh ubah dan simbol `;`. Tanda `[]` pula menunjukkan tatasusunan, bukan pemboleh ubah mudah.",
      },
      {
        id: "f4-1.6.1-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang guru mahu menyimpan 100 markah. Mengapakah penggunaan pemboleh ubah mudah **kurang ekonomik**?",
        options: [
          { id: "a", text: "Pemboleh ubah mudah tidak boleh menyimpan integer" },
          { id: "b", text: "Semua markah akan disimpan dalam satu slot memori" },
          { id: "c", text: "Guru perlu mengisytiharkan 100 pemboleh ubah" },
          { id: "d", text: "Java membenarkan satu pemboleh ubah sahaja dalam atur cara" },
        ],
        answer: "c",
        explanation: "Satu pemboleh ubah mudah menyimpan satu nilai sahaja, jadi 100 markah memerlukan 100 pemboleh ubah. Satu tatasusunan boleh menyimpan semuanya di bawah satu nama.",
      },
      {
        id: "f4-1.6.1-q16",
        kind: "input",
        skill: "recall",
        prompt: "Diberi `int[] senaraiMarkah = {86, 78, 80};`. Apakah istilah bagi setiap nilai seperti 86 yang disimpan di dalam tatasusunan ini?",
        accept: ["elemen", "element", "elemen tatasusunan", "elemen (element)"],
        placeholder: "Taip istilah",
        explanation: "Setiap data di dalam tatasusunan dipanggil elemen. Indeks pula ialah nombor kedudukan elemen itu, bermula daripada 0.",
      },
      {
        id: "f4-1.6.1-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Tatasusunan diibaratkan sebuah asrama dengan bilik `no[0]` hingga `no[5]`. Apakah kegunaan indeks kepada pemilik asrama itu?",
        options: [
          { id: "a", text: "Membolehkan enam orang guru tinggal di dalam bilik `no[0]`" },
          { id: "b", text: "Menukar jenis penghuni yang dibenarkan tinggal di asrama" },
          { id: "c", text: "Menambah bilik `no[6]` secara automatik apabila asrama penuh" },
          { id: "d", text: "Mengesan bilik kosong dan mengemas kini status bilik" },
        ],
        answer: "d",
        explanation: "Setiap bilik mempunyai nombor indeks yang tersendiri, jadi bilik yang dicari mudah dikesan. Begitu juga elemen tatasusunan dicapai dan dikemas kini melalui indeksnya.",
      },
      {
        id: "f4-1.6.1-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Rajah di bawah menunjukkan blok memori sebuah tatasusunan. Apakah nama bagi bahagian P, Q dan R mengikut urutan?",
        code: "P:  senaraiUmur\nQ:  34 | 56 | 78 | 89 | 56 | 95\nR:   0 |  1 |  2 |  3 |  4 |  5",
        options: [
          { id: "a", text: "Nama tatasusunan, elemen, indeks" },
          { id: "b", text: "Nama tatasusunan, indeks, elemen" },
          { id: "c", text: "Elemen, nama tatasusunan, indeks" },
          { id: "d", text: "Jenis data, elemen, saiz tatasusunan" },
        ],
        answer: "a",
        explanation: "`senaraiUmur` ialah nama tatasusunan, 34 hingga 95 ialah elemen yang disimpan, dan 0 hingga 5 ialah indeks setiap elemen.",
      },
      {
        id: "f4-1.6.1-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Markah tiga murid disimpan sebagai `int[] markah = {56, 78, 34};`. Guru mahu menambah satu lagi markah, iaitu 90. Apakah yang perlu dilakukan?",
        options: [
          { id: "a", text: "Mengisytiharkan pemboleh ubah baharu bernama `markah4`" },
          { id: "b", text: "Mengisytiharkan satu lagi tatasusunan khas untuk 90" },
          { id: "c", text: "Menukar jenis data tatasusunan itu kepada `String`" },
          { id: "d", text: "Menambah 90 ke dalam senarai di antara `{` dan `}`" },
        ],
        answer: "d",
        explanation: "Semua markah berkongsi satu nama tatasusunan. Data baharu ditambah sebagai elemen, jadi nama pemboleh ubah yang baharu tidak diperlukan.",
      },
      {
        id: "f4-1.6.1-q20",
        kind: "mcq",
        skill: "understand",
        prompt: "Bagaimanakah tiga markah dalam kod di bawah disimpan di dalam memori komputer?",
        code: "int markah1 = 56, markah2 = 78, markah3 = 34;",
        options: [
          { id: "a", text: "Berjujukan di bawah satu nama" },
          { id: "b", text: "Dalam satu sel memori yang dikongsi" },
          { id: "c", text: "Pada lokasi memori yang berbeza" },
          { id: "d", text: "Sebagai tiga elemen sebuah tatasusunan" },
        ],
        answer: "c",
        explanation: "`markah1`, `markah2` dan `markah3` ialah tiga pemboleh ubah mudah, jadi setiap satu mendapat lokasi memorinya sendiri. Hanya elemen tatasusunan disimpan sebelah-menyebelah dalam satu blok.",
      },
      {
        id: "f4-1.6.1-q21",
        kind: "mcq",
        skill: "debug",
        prompt: "Apakah yang berlaku apabila atur cara yang mengandungi baris kedua di bawah dikompil?",
        code: "String[] hari = {\"Isnin\", \"Selasa\", \"Rabu\", \"Khamis\"};\nSystem.out.println(hari[\"3\"]);",
        options: [
          { id: "a", text: "Ralat masa larian kerana indeks 3 di luar batasan", misconception: "mc-f4-1b-error-type-confusion" },
          { id: "b", text: "Ralat sintaks kerana indeks bukan integer" },
          { id: "c", text: "`Khamis` dicetak kerana `\"3\"` dibaca sebagai nombor 3" },
          { id: "d", text: "`Rabu` dicetak kerana elemen ketiga ialah `Rabu`" },
        ],
        answer: "b",
        explanation: "`\"3\"` dalam tanda petik ialah `String`, sedangkan indeks mesti integer. Kesilapan ini ialah ralat sintaks, berbeza daripada indeks di luar batasan yang memberi ralat masa larian.",
      },
      {
        id: "f4-1.6.1-q22",
        kind: "input",
        skill: "recall",
        prompt: "Arahan komputer boleh dipecahkan kepada kumpulan kecil yang dipanggil fungsi. Pemboleh ubah pula boleh dipecahkan kepada kumpulan kecil yang dipanggil apa?",
        accept: ["tatasusunan", "array", "tatasusunan (array)"],
        placeholder: "Taip istilah",
        explanation: "Tatasusunan mengumpulkan nilai yang berkait di bawah satu nama. Kod menjadi lebih mudah ditulis, dibaca dan dikemas kini.",
      },
      {
        id: "f4-1.6.1-q23",
        kind: "input",
        skill: "trace",
        prompt: "Jejak kod Java di bawah. Apakah nombor yang dicetak?",
        code: "int[] a = {5, 8, 2, 9};\na[1] = a[3];\na[3] = 4;\nSystem.out.println(a[1]);",
        accept: ["9"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "8", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation: "`a[1] = a[3];` menyalin nilai 9 ke dalam `a[1]`. Perubahan `a[3]` kepada 4 selepas itu tidak menjejaskan `a[1]`, jadi 9 dicetak.",
      },
      {
        id: "f4-1.6.1-q24",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod supaya atur cara mencetak 17, iaitu stok kedai kedua yang melebihi stok kedai pertama sebanyak 5.",
        steps: [
          { id: "s1", text: "int[] stok;" },
          { id: "s2", text: "stok = new int[2];" },
          { id: "s3", text: "stok[0] = 12;" },
          { id: "s4", text: "stok[1] = stok[0] + 5;" },
          { id: "s5", text: "System.out.println(stok[1]);" },
        ],
        explanation: "Nama diisytiharkan dahulu, kemudian saiz ditetapkan dengan `new`. `stok[0]` mesti diberi nilai 12 sebelum ia digunakan untuk mengira `stok[1]`.",
      },
    ],
  },

  // =========================================================================
  // 1.6.2 Menggunakan Subatur Cara, Menghantar Parameter dan Mengembalikan Data
  // =========================================================================
  {
    id: "f4-1.6.2",
    code: "1.6.2",
    title: "Menggunakan Subatur Cara, Menghantar Parameter dan Mengembalikan Data",
    titleMs: "Menggunakan Subatur Cara, Memahami Konsep Menghantar Parameter ke Subatur Cara dan Mengembalikan Data",
    game: "trace-predict",
    objective:
      "Menjejak aliran kawalan antara subatur cara pemanggil dengan subatur cara dipanggil, memadankan parameter rasmi dan sebenar, serta menentukan nilai yang dikembalikan melalui penyataan return.",
    draw: 10,
    items: [
      {
        id: "f4-1.6.2-q01",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak pelaksanaan atur cara Java di bawah bermula daripada `main()`. Apakah output yang dicetak pada skrin?",
        code: "public static void main(String[] args) {\n    cariJumlah(4, 6, 10);\n}\nstatic void cariJumlah(int x, int y, int z) {\n    int jawapan = x + y + z;\n    System.out.print(jawapan);\n}",
        placeholder: "Taip output berangka",
        accept: ["20"],
        traps: [
          { answer: "10", misconception: "mc-f4-1c-subprogram-param-order" },
          { answer: "4610", misconception: "mc-f4-1c-subprogram-param-order" },
        ],
        explanation:
          "Panggilan `cariJumlah(4, 6, 10)` mengumpukkan `x = 4`, `y = 6` dan `z = 10` mengikut urutan. Hasil tambah `4 + 6 + 10 = 20` dicetak pada skrin.",
      },
      {
        id: "f4-1.6.2-q02",
        kind: "input",
        skill: "trace",
        prompt:
          "Teliti susunan panggilan subatur cara di dalam `main()`. Apakah output penuh yang terhasil apabila atur cara ini dijalankan?",
        code: 'public static void main(String[] args) {\n    cetakB();\n    cetakA();\n    cetakB();\n}\nstatic void cetakA() { System.out.print("A"); }\nstatic void cetakB() { System.out.print("B"); }',
        placeholder: "Contoh: ABC",
        accept: ["BAB"],
        traps: [
          { answer: "AB", misconception: "mc-f4-1c-subprogram-param-order" },
          { answer: "ABB", misconception: "mc-f4-1c-subprogram-param-order" },
        ],
        explanation:
          "Pelaksanaan sentiasa mengikut turutan panggilan di dalam `main()`, bukan turutan definisi subatur cara: `cetakB()` → `B`, `cetakA()` → `A`, kemudian `cetakB()` → `B`, menghasilkan `BAB`.",
      },
      {
        id: "f4-1.6.2-q03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak nilai yang dikembalikan oleh subatur cara `kiraBaki` kepada `main()`. Apakah output yang dicetak?",
        code: "public static void main(String[] args) {\n    int baki = kiraBaki(50, 18);\n    System.out.print(baki);\n}\nstatic int kiraBaki(int wang, int harga) {\n    return wang - harga;\n}",
        placeholder: "Taip nilai output",
        accept: ["32"],
        traps: [
          { answer: "-32", misconception: "mc-f4-1c-subprogram-param-order" },
          { answer: "68", misconception: "mc-f4-1c-subprogram-param-order" },
        ],
        explanation:
          "Argumen `50` diterima oleh parameter `wang` dan `18` diterima oleh `harga` mengikut susunan. Subatur cara memulangkan `50 - 18 = 32` ke dalam pemboleh ubah `baki`.",
      },
      {
        id: "f4-1.6.2-q04",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Dalam Java, pemboleh ubah mudah dihantar mengikut nilai (salinan). Apakah output yang dicetak oleh `System.out.print(nom);` di dalam `main()`?",
        code: "public static void main(String[] args) {\n    int nom = 9;\n    ubahNilai(nom);\n    System.out.print(nom);\n}\nstatic void ubahNilai(int nom) {\n    nom = nom + 5;\n}",
        placeholder: "Taip nilai nom",
        accept: ["9"],
        traps: [
          { answer: "14", misconception: "mc-f4-1c-pass-by-value-vs-array" },
          { answer: "5", misconception: "mc-f4-1c-pass-by-value-vs-array" },
        ],
        explanation:
          "Java tidak mengubah nilai parameter sebenar bagi pemboleh ubah mudah. Perubahan `nom = nom + 5` hanya berlaku pada salinan parameter setempat dalam `ubahNilai()`, maka `nom` dalam `main()` kekal `9`.",
      },
      {
        id: "f4-1.6.2-q05",
        kind: "input",
        skill: "recall",
        prompt:
          "Apakah nama subatur cara WAJIB yang menjadi titik mula dan titik akhir pelaksanaan setiap atur cara aplikasi Java (taip namanya sahaja tanpa kurungan)?",
        code: "public static void ____(String[] args) {\n    System.out.println(\"Hello Malaysia.\");\n}",
        placeholder: "Taip nama subatur cara",
        accept: ["main"],
        traps: [
          { answer: "start", misconception: "mc-f4-1c-void-vs-return" },
          { answer: "void", misconception: "mc-f4-1c-void-vs-return" },
        ],
        explanation:
          "Subatur cara `main` (`public static void main(String[] args)`) ialah modul utama yang wajib wujud dan mengandungi penyataan pertama serta terakhir yang dilaksanakan komputer.",
      },
      {
        id: "f4-1.6.2-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Lengkapkan kata kunci Java yang digunakan pada baris akhir badan subatur cara `getAlamat()` untuk mengembalikan data rentetan kepada pemanggil.",
        code: 'static String getAlamat() {\n    String bandar = "Kuching";\n    ______ bandar;\n}',
        placeholder: "Taip kata kunci Java",
        accept: ["return"],
        traps: [
          { answer: "void", misconception: "mc-f4-1c-void-vs-return" },
          { answer: "print", misconception: "mc-f4-1c-void-vs-return" },
        ],
        explanation:
          "Sekiranya subatur cara mengembalikan data, baris akhir badannya mesti menggunakan penyataan `return` diikuti data atau pemboleh ubah yang sepadan dengan jenis data pulangan (`String`).",
      },
      {
        id: "f4-1.6.2-q07",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak dua panggilan berturut-turut kepada `gandaDua()` di bawah. Apakah nilai akhir `hasil` yang dipaparkan?",
        code: "public static void main(String[] args) {\n    int a = gandaDua(3);\n    int hasil = gandaDua(a + 1);\n    System.out.print(hasil);\n}\nstatic int gandaDua(int n) {\n    return n * 2;\n}",
        placeholder: "Taip nilai hasil",
        accept: ["14"],
        traps: [
          { answer: "7", misconception: "mc-f4-1c-uncaught-return-value" },
          { answer: "12", misconception: "mc-f4-1c-subprogram-param-order" },
          { answer: "8", misconception: "mc-f4-1c-subprogram-param-order" },
        ],
        explanation:
          "Panggilan pertama `gandaDua(3)` memulangkan `6` (`a = 6`). Seterusnya `a + 1 = 7` dihantar kepada `gandaDua(7)` yang memulangkan `7 * 2 = 14`.",
      },
      {
        id: "f4-1.6.2-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Diberi definisi subatur cara di bawah. Antara panggilan berikut di dalam `main()`, yang manakah SEPADAN dengan pengisytiharan parameter rasminya?",
        code: 'static void paparKuantiti(String item, int x) {\n    System.out.print("Kuantiti " + item + " adalah " + x);\n}',
        options: [
          { id: "a", text: 'paparKuantiti("telefon pintar", 30);' },
          {
            id: "b",
            text: 'paparKuantiti(30, "telefon pintar");',
            misconception: "mc-f4-1c-subprogram-param-order",
          },
          {
            id: "c",
            text: 'paparKuantiti("telefon pintar", 10.5);',
            misconception: "mc-f4-1c-subprogram-param-order",
          },
          {
            id: "d",
            text: 'paparKuantiti("telefon pintar", 10, 1500);',
            misconception: "mc-f4-1c-subprogram-param-order",
          },
        ],
        answer: "a",
        explanation:
          "Pengepala `(String item, int x)` memerlukan tepat dua argumen mengikut tertib jenis data `String` diikuti `int`, iaitu `paparKuantiti(\"telefon pintar\", 30);`.",
      },
      {
        id: "f4-1.6.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah peranan kata kunci `static` pada pengepala subatur cara seperti `static void hello()` apabila dipanggil daripada `main()`?",
        options: [
          {
            id: "a",
            text: "Subatur cara menjadi kepunyaan class, jadi boleh dipanggil terus tanpa menghasilkan objek",
          },
          {
            id: "b",
            text: "Menentukan bahawa subatur cara tersebut mesti memulangkan nilai integer tetap",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c",
            text: "Menghalang subatur cara daripada menerima sebarang parameter daripada pemanggil",
            misconception: "mc-f4-1c-subprogram-param-order",
          },
          {
            id: "d",
            text: "Menukar nilai parameter menjadi pemalar yang tidak boleh dikira di dalam badan subatur cara",
          },
        ],
        answer: "a",
        explanation:
          "Menurut buku teks, kata kunci `static` bermaksud subatur cara ialah kepunyaan `class` dan bukannya objek, membolehkannya digunakan terus daripada `main()` tanpa penghasilan objek.",
      },
      {
        id: "f4-1.6.2-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam hubungan antara dua subatur cara, apakah perbezaan antara *parameter rasmi* (*formal parameter*) dengan *parameter sebenar* (*actual parameter*)?",
        options: [
          {
            id: "a",
            text: "Parameter rasmi diisytiharkan pada pengepala subatur cara, manakala parameter sebenar ialah nilai yang dihantar oleh pemanggil",
          },
          {
            id: "b",
            text: "Parameter rasmi hanya untuk jenis String, manakala parameter sebenar hanya untuk jenis int dan double",
            misconception: "mc-f4-1c-subprogram-param-order",
          },
          {
            id: "c",
            text: "Parameter rasmi ditulis di dalam penyataan return, manakala parameter sebenar ditulis selepas kata kunci void",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "d",
            text: "Parameter rasmi berada di luar class, manakala parameter sebenar berada di luar main()",
          },
        ],
        answer: "a",
        explanation:
          "Ungkapan parameter rasmi merujuk pemboleh ubah pada pengepala subatur cara dipanggil (contohnya `(int x, int y)`), manakala parameter sebenar ialah nilai/pemboleh ubah dalam subatur cara pemanggil.",
      },
      {
        id: "f4-1.6.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Di dalam suatu subatur cara yang menggunakan objek `Scanner sc = new java.util.Scanner(System.in);`, kaedah manakah yang digunakan untuk membaca keseluruhan satu baris teks termasuk ruang kosong?",
        options: [
          { id: "a", text: "sc.nextLine()" },
          { id: "b", text: "sc.nextInt()" },
          { id: "c", text: "sc.nextDouble()" },
          { id: "d", text: "sc.next()" },
        ],
        answer: "a",
        explanation:
          "`nextLine()` membaca satu baris teks penuh, berbeza dengan `next()` (satu perkataan sahaja), `nextInt()` (nilai `int`), dan `nextDouble()` (nilai `double`).",
      },
      {
        id: "f4-1.6.2-q12",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Mengapakah definisi subatur cara di bawah gagal dikompil dengan ralat sintaks dalam Java?",
        code: 'static int getTelefon() {\n    return "012-3456789";\n}',
        options: [
          {
            id: "a",
            text: "Nilai pulangan String tidak sepadan dengan jenis pulangan int pada pengepala",
          },
          {
            id: "b",
            text: "Nama subatur cara tidak dibenarkan bermula dengan perkataan get",
          },
          {
            id: "c",
            text: "Penyataan return hanya boleh digunakan di dalam prosedur jenis void",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "d",
            text: "Bekas parameter () wajib mengandungi sekurang-kurangnya satu parameter",
            misconception: "mc-f4-1c-subprogram-param-order",
          },
        ],
        answer: "a",
        explanation:
          "Jenis data nilai pada penyataan `return` mestilah sepadan dengan jenis data pulangan pada pengepala subatur cara. Untuk memulangkan `\"012-3456789\"`, pengepala mestilah `static String getTelefon()`.",
      },
      {
        id: "f4-1.6.2-q13",
        kind: "input",
        skill: "recall",
        prompt: "Lengkapkan ayat: modul-modul dalam kod Java dipanggil **____**, iaitu struktur untuk himpunan kod komputer.",
        accept: ["subatur cara", "sub atur cara", "subaturcara", "method"],
        placeholder: "Taip istilah",
        explanation: "Subatur cara menghimpunkan baris kod yang berkait di bawah satu nama. Contohnya ialah `main()` dan subatur cara lain yang ditulis oleh pengatur cara.",
      },
      {
        id: "f4-1.6.2-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Kod sistem perpustakaan mengandungi 3000 baris di dalam `main()` sahaja. Langkah manakah yang menepati konsep **modularisasi**?",
        options: [
          { id: "a", text: "Memindahkan semua 3000 baris ke dalam satu modul baharu yang sama panjang" },
          { id: "b", text: "Memendekkan nama setiap pemboleh ubah supaya fail kod menjadi lebih kecil" },
          { id: "c", text: "Menyalin setiap baris kod sebanyak dua kali supaya mudah dicari" },
          { id: "d", text: "Menghimpunkan kod yang berkait dalam modul pendek yang khusus" },
        ],
        answer: "d",
        explanation: "Modularisasi memecahkan kod panjang kepada beberapa modul. Setiap modul lebih pendek dan mempunyai tujuan tertentu, jadi memindahkan semuanya ke satu modul panjang tidak membantu.",
      },
      {
        id: "f4-1.6.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Apakah tugas Baris A, B dan C di dalam subatur cara ini mengikut urutan?",
        code: "static void luasSegiEmpatSama() {\n    double sisi = scanner.nextDouble();   // Baris A\n    double luas = sisi * sisi;            // Baris B\n    System.out.println(luas);             // Baris C\n}",
        options: [
          { id: "a", text: "Memproses data, menerima input, memaparkan maklumat" },
          { id: "b", text: "Menerima input, memaparkan maklumat, memproses data" },
          { id: "c", text: "Menerima input, memproses data, memaparkan maklumat" },
          { id: "d", text: "Memaparkan maklumat, memproses data, menerima input" },
        ],
        answer: "c",
        explanation: "`nextDouble()` menerima input, `sisi * sisi` memproses data dan `println` memaparkan maklumat. Ketiga-tiga jenis penyataan ini boleh terdapat dalam satu subatur cara.",
      },
      {
        id: "f4-1.6.2-q16",
        kind: "input",
        skill: "recall",
        prompt: "Sebuah subatur cara mempunyai dua bahagian. `static void hello()` ialah pengepala. Apakah nama bahagian yang mengandungi kod di antara `{` dan `}`?",
        accept: ["badan", "badan subatur cara", "body", "badan (body)"],
        placeholder: "Taip nama bahagian",
        explanation: "Badan bermula dengan `{` dan berakhir dengan `}`. Semua penyataan yang dilaksanakan oleh subatur cara ditulis di sini.",
      },
      {
        id: "f4-1.6.2-q17",
        kind: "mcq",
        skill: "apply",
        prompt: "Antara nama subatur cara berikut, yang manakah mematuhi peraturan penamaan?",
        options: [
          { id: "a", text: "`2kiraLuas`" },
          { id: "b", text: "`kiraLuas2`" },
          { id: "c", text: "`kira#Luas`" },
          { id: "d", text: "`&kiraLuas`" },
        ],
        answer: "b",
        explanation: "Nama mesti bermula dengan huruf dan boleh mengandungi angka, tetapi bukan simbol. `2kiraLuas` bermula dengan angka, manakala `#` dan `&` ialah simbol.",
      },
      {
        id: "f4-1.6.2-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Subatur cara `paparMenu` tidak menerima sebarang parameter. Pengepala manakah yang betul?",
        options: [
          { id: "a", text: "`static void paparMenu()`" },
          { id: "b", text: "`static void paparMenu`" },
          { id: "c", text: "`static void paparMenu[]`" },
          { id: "d", text: "`static paparMenu(void)`" },
        ],
        answer: "a",
        explanation: "Bekas parameter mesti ditulis walaupun kosong, iaitu `()`. Jika ada parameter, jenis data dan namanya ditulis di dalam kurungan itu.",
      },
      {
        id: "f4-1.6.2-q19",
        kind: "input",
        skill: "debug",
        prompt: "Kod di bawah gagal dikompil. Apakah **simbol** yang tertinggal pada hujung baris kedua?",
        code: "static void salam() {\n    System.out.println(\"Selamat pagi\")\n    System.out.println(\"Murid\");\n}",
        accept: [";", "koma bertindih", "koma bertitik", "semicolon", "simbol ;", "; (koma bertindih)"],
        placeholder: "Taip satu simbol",
        explanation: "Setiap penyataan Java diakhiri dengan simbol koma bertindih `;`. Tanpa simbol ini, pengkompil memberi ralat sintaks.",
      },
      {
        id: "f4-1.6.2-q20",
        kind: "input",
        skill: "trace",
        prompt: "Jejak badan `main()` di bawah dari atas ke bawah. Apakah output penuhnya? Taip tanpa ruang kosong.",
        code: "int x = 4;\nx = x + 3;\nSystem.out.print(x);\nx = x * 2;\nSystem.out.print(x);",
        accept: ["714"],
        inputMode: "numeric",
        placeholder: "Taip output",
        explanation: "Penyataan dilaksanakan satu demi satu dari atas ke bawah. `x` menjadi 7 dan dicetak, kemudian menjadi 14 dan dicetak di sebelahnya, jadi output ialah 714.",
      },
      {
        id: "f4-1.6.2-q21",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam `public static void main(String[] args)`, apakah yang ditunjukkan oleh kata kunci `public`?",
        options: [
          { id: "a", text: "Ia tidak memulangkan sebarang data kepada pemanggil" },
          { id: "b", text: "Ia dapat digunakan terus tanpa menghasilkan objek" },
          { id: "c", text: "Ia boleh diakses dari mana-mana kod projek" },
          { id: "d", text: "Ia menerima parameter tatasusunan bernama `args`" },
        ],
        answer: "c",
        explanation: "`public` ialah skop akses. `static` membolehkan penggunaan tanpa objek, `void` bermaksud tiada data dipulangkan, dan `args` ialah parameternya.",
      },
      {
        id: "f4-1.6.2-q22",
        kind: "mcq",
        skill: "debug",
        prompt: "Mengapakah kod di bawah menimbulkan ralat apabila dikompil?",
        code: "public class MyClass {\n    System.out.println(\"Mula\");\n    public static void main(String[] args) {\n        System.out.println(\"Hai\");\n    }\n}",
        options: [
          { id: "a", text: "Penyataan mencetak `Mula` berada di luar subatur cara" },
          { id: "b", text: "Subatur cara `main` tidak boleh ditulis di dalam badan class" },
          { id: "c", text: "Kata kunci `public` dan `static` tidak boleh ditulis bersama-sama" },
          { id: "d", text: "Satu class tidak boleh mempunyai dua penyataan mencetak" },
        ],
        answer: "a",
        explanation: "Penyataan kod hanya boleh ditulis di dalam subatur cara. Baris yang mencetak `Mula` berada terus di dalam badan class, jadi ia perlu dipindahkan ke dalam `main()`.",
      },
      {
        id: "f4-1.6.2-q23",
        kind: "mcq",
        skill: "understand",
        prompt: "Di manakah subatur cara baharu `hello()` patut ditulis dalam fail kod sumber Java?",
        options: [
          { id: "a", text: "Di dalam badan `main()` sebelum penyataan pertama" },
          { id: "b", text: "Di luar `main()` tetapi di dalam badan class" },
          { id: "c", text: "Di luar badan class, selepas simbol `}` yang terakhir" },
          { id: "d", text: "Di dalam kurungan parameter pada pengepala `main()`" },
        ],
        answer: "b",
        explanation: "Semua subatur cara mesti berada di dalam badan class. Subatur cara baharu diletakkan di luar `main()`, kemudian dipanggil dari `main()`.",
      },
      {
        id: "f4-1.6.2-q24",
        kind: "input",
        skill: "recall",
        prompt: "Selain `main()`, pengatur cara boleh menulis subatur cara baharu. Aktiviti menulis subatur cara ini disebut sebagai ____ subatur cara.",
        accept: ["pentakrifan", "pendefinisian", "mentakrifkan", "definisi", "takrifan"],
        placeholder: "Taip satu perkataan",
        explanation: "Pentakrifan ialah menulis pengepala dan badan subatur cara. Panggilan pula ialah menggunakan namanya supaya kod di dalamnya dilaksanakan.",
      },
      {
        id: "f4-1.6.2-q25",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan kod untuk membaca input pengguna. Perkataan yang **sama** diisi pada kedua-dua tempat kosong.",
        code: "java.util.____ sc = new java.util.____(System.in);\nint umur = sc.nextInt();",
        accept: ["Scanner"],
        caseSensitive: true,
        placeholder: "Taip satu perkataan",
        explanation: "`java.util.Scanner` membaca input pengguna. Objeknya dibuat sekali dengan `new java.util.Scanner(System.in)`, kemudian digunakan dengan `nextInt()`, `nextDouble()` atau `nextLine()`.",
      },
      {
        id: "f4-1.6.2-q26",
        kind: "mcq",
        skill: "analyse",
        prompt: "Bagi penyataan `paparGaji();` dalam kod di bawah, yang manakah **pemanggil** dan yang manakah subatur cara yang **dipanggil**?",
        code: "public static void main(String[] args) {\n    kiraGaji();\n}\nstatic void kiraGaji() {\n    paparGaji();\n}\nstatic void paparGaji() {\n    System.out.println(\"RM500\");\n}",
        options: [
          { id: "a", text: "Pemanggil `paparGaji`, dipanggil `kiraGaji`" },
          { id: "b", text: "Pemanggil `main`, dipanggil `paparGaji`" },
          { id: "c", text: "Pemanggil `paparGaji`, dipanggil `main`" },
          { id: "d", text: "Pemanggil `kiraGaji`, dipanggil `paparGaji`" },
        ],
        answer: "d",
        explanation: "Pemanggil ialah subatur cara yang badannya mengandungi panggilan itu. `paparGaji();` ditulis di dalam badan `kiraGaji`, jadi `kiraGaji` ialah pemanggil.",
      },
      {
        id: "f4-1.6.2-q27",
        kind: "mcq",
        skill: "debug",
        prompt: "Zara menulis panggilan `cetakResit();` di dalam `main()`, tetapi tiada subatur cara bernama `cetakResit` dalam class itu. Apakah yang perlu dilakukan?",
        options: [
          { id: "a", text: "Menulis panggilan `cetakResit();` sebanyak dua kali" },
          { id: "b", text: "Menukar nama `main()` kepada `cetakResit()`" },
          { id: "c", text: "Mengisytiharkan pemboleh ubah bernama `cetakResit`" },
          { id: "d", text: "Mentakrifkan `cetakResit()` di dalam class itu" },
        ],
        answer: "d",
        explanation: "Subatur cara perlu ditakrifkan dahulu, iaitu pengepala dan badannya ditulis, sebelum ia dapat dipanggil oleh `main()` atau subatur cara lain.",
      },
      {
        id: "f4-1.6.2-q28",
        kind: "mcq",
        skill: "analyse",
        prompt: "Dalam penyataan `return harga * kuantiti;`, data dipulangkan dalam bentuk apa?",
        options: [
          { id: "a", text: "Hasil ungkapan" },
          { id: "b", text: "Nilai pemalar" },
          { id: "c", text: "Nilai data itu sendiri" },
          { id: "d", text: "Nilai dalam satu pemboleh ubah" },
        ],
        answer: "a",
        explanation: "`harga * kuantiti` ialah ungkapan, jadi hasil pengiraannya yang dipulangkan. `return jumlah;` pula memulangkan nilai pemboleh ubah dan `return 100;` memulangkan nilai data itu sendiri.",
      },
      {
        id: "f4-1.6.2-q29",
        kind: "mcq",
        skill: "understand",
        prompt: "Farah mahu satu subatur cara memulangkan nama murid (`String`) dan umurnya (`int`) serentak. Mengapakah cara ini tidak boleh digunakan?",
        options: [
          { id: "a", text: "Subatur cara tidak boleh memulangkan data jenis `String`" },
          { id: "b", text: "Satu subatur cara memulangkan satu jenis data sahaja" },
          { id: "c", text: "Subatur cara tidak boleh memulangkan data kepada `main()`" },
          { id: "d", text: "Data `int` hanya boleh dipulangkan oleh subatur cara `void`" },
        ],
        answer: "b",
        explanation: "Pengepala subatur cara mempunyai satu jenis data pulangan sahaja. Farah boleh menulis dua subatur cara, contohnya `getNama()` dan `getUmur()`.",
      },
    ],
  },

  // =========================================================================
  // 1.6.3 Membezakan antara Function dan Procedure pada Subatur Cara Java
  // =========================================================================
  {
    id: "f4-1.6.3",
    code: "1.6.3",
    title: "Membezakan antara Function dan Procedure pada Subatur Cara Java",
    titleMs: "Perbezaan antara Fungsi (Function) dan Prosedur (Procedure) pada Subatur Cara",
    game: "group-sort",
    objective:
      "Mengelaskan ciri sintaks, cara panggilan, kesesuaian situasi penggunaan serta fungsi utiliti Math antara subatur cara jenis Fungsi (Function) dan Prosedur (Procedure).",
    draw: 8,
    items: [
      {
        id: "f4-1.6.3-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan setiap ciri subatur cara Java berikut ke dalam kategori **Prosedur (`Procedure`)** atau **Fungsi (`Function`)**.",
        buckets: [
          { id: "prosedur", label: "Prosedur (Procedure)" },
          { id: "fungsi", label: "Fungsi (Function)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menggunakan kata kunci void sebagai jenis data pulangan pada pengepala",
            bucket: "prosedur",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c2",
            text: "Tidak mengembalikan sebarang nilai data kepada subatur cara pemanggil",
            bucket: "prosedur",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c3",
            text: "Badan subatur cara diakhiri dengan penyataan return diikuti nilai data",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c4",
            text: "Jenis data pulangan pada pengepala ialah int, double, char, String atau tatasusunan",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c5",
            text: "Nilai yang dipulangkan perlu disambut menggunakan pemboleh ubah atau ungkapan",
            bucket: "fungsi",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
          {
            id: "c6",
            text: "Dipanggil terus sebagai penyataan berdiri sendiri seperti hello();",
            bucket: "prosedur",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
        ],
        explanation:
          "Prosedur menggunakan `void` dan hanya mengembalikan kawalan, manakala fungsi mengisytiharkan jenis data pulangan dan menggunakan `return` untuk mengembalikan data kepada pemanggil.",
      },
      {
        id: "f4-1.6.3-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Berdasarkan pengepala dan penyataan kod Java berikut, kelaskan setiap satu kepada **Prosedur (`Procedure`)** atau **Fungsi (`Function`)**.",
        buckets: [
          { id: "prosedur", label: "Prosedur (Procedure)" },
          { id: "fungsi", label: "Fungsi (Function)" },
        ],
        cards: [
          {
            id: "c1",
            text: "static void paparInfo() { System.out.println(nama); }",
            bucket: "prosedur",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c2",
            text: "static String getNama() { return scanner.nextLine(); }",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c3",
            text: "static int mintaNombor() { return 100; }",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c4",
            text: "static void kuasaDua(int nom) { System.out.print(nom * nom); }",
            bucket: "prosedur",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c5",
            text: "static double kiraPurata(double jumlah, int bil) { return jumlah / bil; }",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c6",
            text: "public static void main(String[] args) { ... }",
            bucket: "prosedur",
            misconception: "mc-f4-1c-void-vs-return",
          },
        ],
        explanation:
          "Mana-mana subatur cara berpengepala `void` (termasuk `main`) ialah prosedur, manakala subatur cara yang memulangkan `String`, `int` atau `double` dengan `return` ialah fungsi.",
      },
      {
        id: "f4-1.6.3-q03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Tentukan sama ada situasi pengaturcaraan berikut lebih sesuai dilaksanakan menggunakan **Prosedur** atau **Fungsi**.",
        buckets: [
          { id: "prosedur", label: "Pilih Prosedur" },
          { id: "fungsi", label: "Pilih Fungsi" },
        ],
        cards: [
          {
            id: "c1",
            text: "Memaparkan mesej alu-aluan di skrin tanpa memulangkan sebarang nilai",
            bucket: "prosedur",
          },
          {
            id: "c2",
            text: "Hasil pengiraan perlu disimpan dalam pemboleh ubah di dalam main() untuk pengiraan seterusnya",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c3",
            text: "Meminta input markah daripada pengguna untuk dipulangkan kepada subatur cara pemanggil",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c4",
            text: "Hasil pemprosesan hanya dicetak sekali di dalam subatur cara itu sahaja dan tidak diperlukan lagi",
            bucket: "prosedur",
          },
          {
            id: "c5",
            text: "Mengira nilai hipotenus segi tiga untuk digunakan dalam ungkapan matematik lain di main()",
            bucket: "fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
        ],
        explanation:
          "Fungsi dipilih apabila hasil proses atau input perlu dipulangkan dan digunakan lagi oleh pemanggil; prosedur dipilih apabila subatur cara hanya memaparkan output atau hasilnya tamat di situ sahaja.",
      },
      {
        id: "f4-1.6.3-q04",
        kind: "sort",
        skill: "apply",
        prompt:
          "Asingkan setiap ungkapan fungsi utiliti `Math` Java berikut mengikut **nilai berangka** yang dipulangkannya (`2` atau `3`, iaitu `2.0`/`2` berbanding `3.0`/`3`).",
        buckets: [
          { id: "dua", label: "Menghasilkan nilai 2 (atau 2.0)" },
          { id: "tiga", label: "Menghasilkan nilai 3 (atau 3.0)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Math.floor(2.7)",
            bucket: "dua",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c2",
            text: "Math.round(2.7)",
            bucket: "tiga",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c3",
            text: "Math.round(2.3)",
            bucket: "dua",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c4",
            text: "Math.sqrt(9)",
            bucket: "tiga",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c5",
            text: "Math.min(2, 3)",
            bucket: "dua",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c6",
            text: "Math.max(2, 3)",
            bucket: "tiga",
            misconception: "mc-f4-1c-math-util-confusion",
          },
        ],
        explanation:
          "`Math.floor(2.7)` memulangkan integer terdekat yang kurang atau sama dengan `2.7` iaitu `2.0`, manakala `Math.round(2.7)` membundarkan kepada integer terdekat iaitu `3`.",
      },
      {
        id: "f4-1.6.3-q05",
        kind: "sort",
        skill: "debug",
        prompt:
          "Diberi `static int mintaNombor() { return 100; }` dan `static void cetakSalam() { System.out.print(\"Hai\"); }`. Asingkan penyataan panggilan di dalam `main()` kepada **Panggilan Betul** atau **Panggilan Bermasalah / Ralat**.",
        buckets: [
          { id: "betul", label: "Panggilan Betul" },
          { id: "salah", label: "Panggilan Bermasalah / Ralat" },
        ],
        cards: [
          {
            id: "c1",
            text: "int x = mintaNombor();",
            bucket: "betul",
          },
          {
            id: "c2",
            text: "System.out.println(mintaNombor());",
            bucket: "betul",
          },
          {
            id: "c3",
            text: "cetakSalam();",
            bucket: "betul",
          },
          {
            id: "c4",
            text: "mintaNombor(); // nilai pulangan dibiarkan hilang begitu sahaja",
            bucket: "salah",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
          {
            id: "c5",
            text: "int y = cetakSalam();",
            bucket: "salah",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c6",
            text: "System.out.println(cetakSalam());",
            bucket: "salah",
            misconception: "mc-f4-1c-void-vs-return",
          },
        ],
        explanation:
          "Fungsi `mintaNombor()` memulangkan `int`, maka nilainya perlu disambut oleh pemboleh ubah atau `println()`. Prosedur `cetakSalam()` berjenis `void` (tiada nilai pulangan), jadi ia tidak boleh diumpukkan kepada pemboleh ubah atau dimasukkan ke dalam `println()`.",
      },
      {
        id: "f4-1.6.3-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah persamaan utama antara subatur cara jenis **Prosedur (`Procedure`)** dengan **Fungsi (`Function`)** dalam Java?",
        options: [
          {
            id: "a",
            text: "Kedua-duanya mengembalikan kawalan kepada subatur cara pemanggil selepas selesai",
          },
          {
            id: "b",
            text: "Kedua-duanya wajib mengembalikan satu nilai data menggunakan penyataan return",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c",
            text: "Kedua-duanya menggunakan kata kunci void pada pengepala subatur cara",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "d",
            text: "Kedua-duanya mesti diumpukkan kepada pemboleh ubah apabila dipanggil di dalam main()",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
        ],
        answer: "a",
        explanation:
          "Jadual perbandingan buku teks menegaskan persamaan kedua-dua prosedur dan fungsi ialah kedua-duanya mengembalikan kawalan kepada pemanggil sebaik sahaja tamat dilaksanakan.",
      },
      {
        id: "f4-1.6.3-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah nilai yang dipulangkan oleh fungsi utiliti Java `Math.floor(-2.7)`?",
        options: [
          { id: "a", text: "-3 (atau -3.0)" },
          {
            id: "b",
            text: "-2 (atau -2.0)",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c",
            text: "2 (atau 2.0)",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          { id: "d", text: "3 (atau 3.0)" },
        ],
        answer: "a",
        explanation:
          "`Math.floor(n)` memulangkan integer paling dekat tetapi **kurang atau sama dengan** nilai `n`. Bagi `-2.7`, integer terdekat yang kurang daripadanya ialah `-3` (`-3.0`).",
      },
      {
        id: "f4-1.6.3-q08",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Teliti Atur Cara A dan Atur Cara B di bawah (Latihan Formatif 1.6). Apakah yang berlaku apabila `System.out.print(inkremen(9));` dijalankan dalam kedua-dua atur cara?",
        code: "// Atur Cara A:\nstatic void inkremen(int nom) { nom = nom + 1; }\n\n// Atur Cara B:\nstatic int inkremen(int nom) { nom = nom + 1; return nom; }",
        options: [
          {
            id: "a",
            text: "Atur Cara A menghasilkan ralat kompilasi, manakala Atur Cara B mencetak 10",
          },
          {
            id: "b",
            text: "Kedua-dua Atur Cara A dan Atur Cara B mencetak 10",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c",
            text: "Atur Cara A mencetak 9, manakala Atur Cara B mencetak 10",
            misconception: "mc-f4-1c-pass-by-value-vs-array",
          },
          {
            id: "d",
            text: "Atur Cara A mencetak 10, manakala Atur Cara B menghasilkan ralat kompilasi",
            misconception: "mc-f4-1c-void-vs-return",
          },
        ],
        answer: "a",
        explanation:
          "Dalam Atur Cara A, `inkremen` ialah prosedur (`void`) yang tidak memulangkan sebarang nilai, maka ia tidak boleh diletakkan di dalam `System.out.print(...)`. Dalam Atur Cara B, fungsi `inkremen` memulangkan `10`.",
      },
      {
        id: "f4-1.6.3-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara definisi fungsi Java berikut, yang manakah betul untuk mengira dan memulangkan panjang hipotenus sebuah segi tiga bersudut tegak, iaitu √(x² + y²)?",
        options: [
          {
            id: "a",
            text: "static double kiraHipotenus(double x, double y) { return Math.sqrt(x * x + y * y); }",
          },
          {
            id: "b",
            text: "static void kiraHipotenus(double x, double y) { return Math.sqrt(x * x + y * y); }",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c",
            text: "static double kiraHipotenus(double x, double y) { Math.sqrt(x * x + y * y); }",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
          {
            id: "d",
            text: "static double kiraHipotenus(double x, double y) { return Math.pow(x * x + y * y, 2); }",
            misconception: "mc-f4-1c-math-util-confusion",
          },
        ],
        answer: "a",
        explanation:
          "`Math.sqrt(double n)` memulangkan nilai bertitik perpuluhan (`double`), maka fungsi perlu mempunyai jenis data pulangan `double` dan diakhiri penyataan `return Math.sqrt(x * x + y * y);`. Fungsi `void` tidak boleh memulangkan nilai, fungsi tanpa `return` gagal dikompil, manakala `Math.pow(..., 2)` mengkuasaduakan nilai dan bukannya mencari punca kuasa dua.",
      },
      {
        id: "f4-1.6.3-q10",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Apakah kesilapan umum yang berlaku dalam segmen kod panggilan fungsi di bawah?",
        code: "static int mintaNombor() { return 100; }\n\npublic static void main(String[] args) {\n    int x = 0;\n    mintaNombor();\n    System.out.print(x);\n}",
        options: [
          {
            id: "a",
            text: "Nilai pulangan tidak disambut; sepatutnya ditulis x = mintaNombor();",
          },
          {
            id: "b",
            text: "Fungsi mintaNombor() sepatutnya menggunakan kata kunci void dan bukannya int",
            misconception: "mc-f4-1c-void-vs-return",
          },
          {
            id: "c",
            text: "Pemboleh ubah x tidak boleh diisytiharkan di dalam main()",
          },
          {
            id: "d",
            text: "Panggilan mintaNombor() wajib menghantar argumen 100 di dalam kurungan",
            misconception: "mc-f4-1c-subprogram-param-order",
          },
        ],
        answer: "a",
        explanation:
          "Tanpa penyataan umpukan `x = mintaNombor();`, nilai `100` yang dipulangkan oleh fungsi dibuang begitu sahaja dan `System.out.print(x);` hanya mencetak `0`.",
      },
      {
        id: "f4-1.6.3-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah `Math.sqrt()` boleh dipanggil walaupun pengatur cara tidak pernah menulis takrifannya?",
        options: [
          { id: "a", text: "Fungsi itu ditulis semula oleh `main()` setiap kali" },
          { id: "b", text: "Fungsi itu ialah prosedur, jadi takrifan tidak perlu" },
          { id: "c", text: "Fungsi itu sudah sedia ada dalam Java" },
          { id: "d", text: "Fungsi itu ialah sebuah tatasusunan nombor" },
        ],
        answer: "c",
        explanation: "Fungsi utiliti seperti `Math.sqrt()` ialah fungsi built-in, iaitu sudah sedia ada dalam bahasa Java. Subatur cara lain mesti ditakrifkan oleh pengatur cara dahulu.",
      },
      {
        id: "f4-1.6.3-q12",
        kind: "sort",
        skill: "apply",
        prompt: "Masukkan setiap situasi ke dalam fungsi utiliti `Math` yang paling sesuai digunakan.",
        buckets: [
          { id: "max", label: "Math.max" },
          { id: "min", label: "Math.min" },
          { id: "round", label: "Math.round" },
          { id: "sqrt", label: "Math.sqrt" },
        ],
        cards: [
          { id: "c1", text: "Mencari markah yang lebih tinggi antara dua ujian", bucket: "max", misconception: "mc-f4-1c-math-util-confusion" },
          { id: "c2", text: "Mencari suhu yang lebih panas antara dua bandar", bucket: "max" },
          { id: "c3", text: "Mencari harga yang lebih murah antara dua kedai", bucket: "min", misconception: "mc-f4-1c-math-util-confusion" },
          { id: "c4", text: "Mencari masa larian yang lebih singkat antara dua pelari", bucket: "min" },
          { id: "c5", text: "Menukar 36.7 kepada integer terdekat, iaitu 37", bucket: "round", misconception: "mc-f4-1c-math-util-confusion" },
          { id: "c6", text: "Mencari panjang sisi segi empat sama daripada luasnya", bucket: "sqrt" },
        ],
        explanation: "`Math.max` memulangkan nombor lebih besar, `Math.min` nombor lebih kecil, `Math.round` integer terdekat dan `Math.sqrt` punca kuasa dua. Sisi segi empat sama ialah punca kuasa dua luasnya.",
      },
      {
        id: "f4-1.6.3-q13",
        kind: "sort",
        skill: "debug",
        prompt: "Asingkan takrifan subatur cara berikut kepada **Betul** atau **Mempunyai ralat**.",
        buckets: [
          { id: "ok", label: "Betul" },
          { id: "ralat", label: "Mempunyai ralat" },
        ],
        cards: [
          { id: "c1", text: "static int umur() { return 16; }", bucket: "ok" },
          { id: "c2", text: "static void umur() { return 16; }", bucket: "ralat", misconception: "mc-f4-1c-void-vs-return" },
          { id: "c3", text: "static String nama() { return \"Ali\"; }", bucket: "ok" },
          { id: "c4", text: "static int nama() { return \"Ali\"; }", bucket: "ralat" },
          { id: "c5", text: "static void salam() { System.out.print(\"Hai\"); }", bucket: "ok" },
          { id: "c6", text: "static double gaji() { System.out.print(500.0); }", bucket: "ralat", misconception: "mc-f4-1c-void-vs-return" },
        ],
        explanation: "`void` tidak boleh memulangkan data, manakala `int`, `double` dan `String` mesti memulangkan data yang sejenis dengan `return`. `gaji()` hanya mencetak, jadi ia tiada data untuk dipulangkan.",
      },
      {
        id: "f4-1.6.3-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Jejak atur cara di bawah. Apakah output yang dicetak?",
        code: "static int tambahLima(int n) { return n + 5; }\nstatic void papar(int n) { System.out.print(n); }\n\npublic static void main(String[] args) {\n    int a = tambahLima(10);\n    papar(tambahLima(a));\n}",
        options: [
          { id: "a", text: "20" },
          { id: "b", text: "10" },
          { id: "c", text: "15" },
          { id: "d", text: "25" },
        ],
        answer: "a",
        explanation: "Panggilan pertama memulangkan 15 dan disimpan dalam `a`. Panggilan kedua menghantar 15, memulangkan 20, dan nilai itu dicetak oleh prosedur `papar`.",
      },
      {
        id: "f4-1.6.3-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Kantin memerlukan subatur cara yang mengira jumlah bayaran. Jumlah itu akan digunakan lagi oleh `main()` untuk mengira baki wang. Jenis manakah yang sesuai?",
        options: [
          { id: "a", text: "Prosedur, kerana hasilnya digunakan lagi", misconception: "mc-f4-1c-void-vs-return" },
          { id: "b", text: "Fungsi, kerana hasilnya hanya untuk paparan" },
          { id: "c", text: "Prosedur, kerana `void` memulangkan jumlah itu", misconception: "mc-f4-1c-void-vs-return" },
          { id: "d", text: "Fungsi, kerana hasilnya digunakan lagi" },
        ],
        answer: "d",
        explanation: "Apabila pemanggil perlu menggunakan hasil itu lagi, pilih fungsi kerana fungsi memulangkan data. Prosedur sesuai jika hasilnya dipaparkan sekali sahaja.",
      },
      {
        id: "f4-1.6.3-q16",
        kind: "mcq",
        skill: "debug",
        prompt: "Prosedur di bawah hendak ditukar menjadi fungsi yang memulangkan luas. Apakah perubahan yang perlu dibuat?",
        code: "static void luas(int s) {\n    System.out.print(s * s);\n}",
        options: [
          { id: "a", text: "Kekalkan `void` dan tambah `return s * s;` di hujung badan", misconception: "mc-f4-1c-void-vs-return" },
          { id: "b", text: "Tukar `void` kepada `int` dan `System.out.print` kepada `return`" },
          { id: "c", text: "Tukar `void` kepada `int` dan kekalkan badan seperti asal", misconception: "mc-f4-1c-void-vs-return" },
          { id: "d", text: "Buang parameter `s` dan kekalkan semua yang lain" },
        ],
        answer: "b",
        explanation: "Fungsi memerlukan jenis data pulangan pada pengepala dan penyataan `return` pada akhir badan. Hasilnya ialah `static int luas(int s) { return s * s; }`.",
      },
      {
        id: "f4-1.6.3-q17",
        kind: "sort",
        skill: "understand",
        prompt: "Adakah ciri ini milik prosedur sahaja, fungsi sahaja, atau kedua-duanya? Letakkan setiap kad di tempat yang betul.",
        buckets: [
          { id: "p", label: "Prosedur sahaja" },
          { id: "f", label: "Fungsi sahaja" },
          { id: "k", label: "Kedua-duanya" },
        ],
        cards: [
          { id: "c1", text: "Mengembalikan kawalan kepada pemanggil", bucket: "k" },
          { id: "c2", text: "Boleh menerima parameter dalam kurungan", bucket: "k" },
          { id: "c3", text: "Pengepalanya menggunakan `void`", bucket: "p", misconception: "mc-f4-1c-void-vs-return" },
          { id: "c4", text: "Sesuai untuk memaparkan mesej sahaja", bucket: "p" },
          { id: "c5", text: "Badannya berakhir dengan `return` dan data", bucket: "f", misconception: "mc-f4-1c-void-vs-return" },
          { id: "c6", text: "Hasil panggilannya diumpukkan kepada pemboleh ubah", bucket: "f" },
        ],
        explanation: "Kedua-dua jenis mengembalikan kawalan dan boleh menerima parameter. Bezanya, fungsi turut memulangkan data dengan `return`, manakala prosedur menggunakan `void`.",
      },
      {
        id: "f4-1.6.3-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah nilai bagi ungkapan `Math.max(Math.min(8, 5), Math.sqrt(36))`?",
        options: [
          { id: "a", text: "5.0", misconception: "mc-f4-1c-math-util-confusion" },
          { id: "b", text: "8.0", misconception: "mc-f4-1c-math-util-confusion" },
          { id: "c", text: "6.0" },
          { id: "d", text: "36.0" },
        ],
        answer: "c",
        explanation: "`Math.min(8, 5)` memulangkan 5 dan `Math.sqrt(36)` memulangkan 6.0. `Math.max` kemudian memilih nombor yang lebih besar, iaitu 6.0.",
      },
    ],
  },

  // =========================================================================
  // 1.6.4 Menulis Atur Cara Bermodular yang Mengandungi Struktur Tatasusunan
  // =========================================================================
  {
    id: "f4-1.6.4",
    code: "1.6.4",
    title: "Menulis Atur Cara Bermodular yang Mengandungi Struktur Tatasusunan",
    titleMs: "Menulis Atur Cara Bermodular yang Mengandungi Struktur Tatasusunan",
    game: "parsons",
    objective:
      "Menyusun atur cara Java bermodular yang menghantar struktur tatasusunan sebagai parameter ke prosedur dan fungsi serta memproses elemennya dengan gelung for.",
    draw: 8,
    items: [
      {
        id: "f4-1.6.4-q01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun subatur cara di dalam `main()` mengikut urutan logik yang betul untuk membaca nama serta markah murid, menentukan gred, dan akhirnya memaparkan maklumat lengkap murid.",
        steps: [
          { id: "s1", text: "public static void main(String[] args) {" },
          { id: "s2", text: "    getNama();\n    getMarkah();" },
          { id: "s4", text: "    setGred();" },
          { id: "s5", text: "    paparInfo();" },
          { id: "s6", text: "} // tamat main" },
        ],
        misconception: "mc-f4-1c-subprogram-param-order",
        explanation:
          "Data input (`getNama()` dan `getMarkah()`) mesti diperoleh terlebih dahulu sebelum gred dapat diproses oleh `setGred()`, dan akhir sekali kesemua maklumat dipaparkan oleh `paparInfo()`. `getNama()` dipanggil sebelum `getMarkah()` kerana `getMarkah()` memaparkan nama murid semasa meminta markah.",
      },
      {
        id: "f4-1.6.4-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi prosedur `paparSenarai` yang menerima tatasusunan integer sebagai parameter dan mencetak kesemua elemennya menggunakan gelung `for`.",
        steps: [
          { id: "s1", text: "static void paparSenarai(int[] senaraiNombor) {" },
          { id: "s2", text: "    for (int i = 0; i < senaraiNombor.length; i++) {" },
          { id: "s3", text: '        System.out.print(senaraiNombor[i] + " ");' },
          { id: "s4", text: "    } // tamat gelung for" },
          { id: "s5", text: "} // tamat prosedur paparSenarai" },
        ],
        misconception: "mc-f4-1c-array-index-one",
        explanation:
          "Pengepala `static void paparSenarai(int[] senaraiNombor)` menerima parameter tatasusunan, diikuti gelung `for` dari `i = 0` hingga `senaraiNombor.length - 1` untuk mencetak setiap elemen.",
      },
      {
        id: "f4-1.6.4-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod bagi prosedur `setSenaraiRawak` yang mengisi 10 elemen tatasusunan kosong dengan nombor integer rawak antara 1 hingga 10 menggunakan `Math.random()`.",
        steps: [
          { id: "s1", text: "static void setSenaraiRawak(int[] senaraiNombor) {" },
          { id: "s2", text: "    for (int i = 0; i < 10; i++) {" },
          { id: "s3", text: "        senaraiNombor[i] = (int)(Math.random() * 10) + 1;" },
          { id: "s4", text: "    } // tamat gelung for" },
          { id: "s5", text: "} // tamat prosedur setSenaraiRawak" },
        ],
        misconception: "mc-f4-1c-math-util-confusion",
        explanation:
          "Ungkapan `(int)(Math.random() * 10) + 1` menjana integer rawak dari `1` hingga `10` dan menyimpannya terus ke dalam setiap ruang berindeks `senaraiNombor[i]`.",
      },
      {
        id: "f4-1.6.4-q04",
        kind: "order",
        skill: "analyse",
        prompt:
          "Susun baris kod bagi fungsi `cariTerbesar` yang menyemak setiap elemen dalam tatasusunan `double[] terima` dan mengembalikan nilai elemen yang paling besar.",
        steps: [
          { id: "s1", text: "static double cariTerbesar(double[] terima) {" },
          { id: "s2", text: "    double maks = terima[0];" },
          { id: "s3", text: "    for (int i = 1; i < terima.length; i++) {" },
          { id: "s4", text: "        if (terima[i] > maks) { maks = terima[i]; }" },
          { id: "s5", text: "    } // tamat gelung semakan" },
          { id: "s6", text: "    return maks;" },
          { id: "s7", text: "} // tamat fungsi cariTerbesar" },
        ],
        misconception: "mc-f4-1c-void-vs-return",
        explanation:
          "Fungsi memulakan `maks` dengan elemen pertama `terima[0]`, membandingkan baki elemen menggunakan gelung `for`, dan memulangkan `maks` pada akhir fungsi selepas gelung selesai.",
      },
      {
        id: "f4-1.6.4-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod di dalam `main()` untuk mengisytiharkan tatasusunan `markah`, menghantarnya ke fungsi `kiraJumlah`, dan mencetak jumlah yang dipulangkan.",
        steps: [
          { id: "s1", text: "public static void main(String[] args) {" },
          { id: "s2", text: "    int[] markah = {80, 75, 90, 85};" },
          { id: "s3", text: "    int jumlah = kiraJumlah(markah);" },
          { id: "s4", text: '    System.out.println("Jumlah: " + jumlah);' },
          { id: "s5", text: "} // tamat main" },
        ],
        misconception: "mc-f4-1c-uncaught-return-value",
        explanation:
          "Tatasusunan `markah` diisytiharkan terlebih dahulu, dihantar menggunakan namanya sahaja (`kiraJumlah(markah)`), disambut oleh `jumlah`, dan akhirnya dipaparkan.",
      },
      {
        id: "f4-1.6.4-q06",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara pengepala subatur cara berikut, yang manakah betul untuk menerima tatasusunan integer sebagai parameter?",
        options: [
          { id: "a", text: "static void paparSenarai(int[] senaraiNombor)" },
          {
            id: "b",
            text: "static void paparSenarai(int senaraiNombor)",
            misconception: "mc-f4-1c-subprogram-param-order",
          },
          {
            id: "c",
            text: "static void paparSenarai(int[10] senaraiNombor)",
            misconception: "mc-f4-1c-array-init-syntax",
          },
          {
            id: "d",
            text: "static void paparSenarai(new int[] senaraiNombor)",
            misconception: "mc-f4-1c-array-init-syntax",
          },
        ],
        answer: "a",
        explanation:
          "Bagi menerima tatasusunan sebagai parameter, jenis data diikuti tanda kurung siku kosong `int[]` dinyatakan pada pengepala subatur cara tanpa saiz di dalam `[]`.",
      },
      {
        id: "f4-1.6.4-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output yang dipaparkan oleh `System.out.print(senarai[0]);` selepas prosedur `tukarPertama` selesai dijalankan?",
        code: "public static void main(String[] args) {\n    int[] senarai = {10, 20, 30};\n    tukarPertama(senarai);\n    System.out.print(senarai[0]);\n}\nstatic void tukarPertama(int[] data) {\n    data[0] = 99;\n}",
        options: [
          { id: "a", text: "99" },
          {
            id: "b",
            text: "10",
            misconception: "mc-f4-1c-pass-by-value-vs-array",
          },
          {
            id: "c",
            text: "20",
            misconception: "mc-f4-1c-array-index-one",
          },
          { id: "d", text: "0" },
        ],
        answer: "a",
        explanation:
          "Berbeza dengan pemboleh ubah mudah, penghantaran tatasusunan melalui parameter merujuk blok memori tatasusunan yang sama. Mengubah `data[0] = 99` mengubah terus `senarai[0]` dalam `main()` tanpa perlu `return`.",
      },
      {
        id: "f4-1.6.4-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Contoh 64 buku teks, apakah julat nombor integer rawak yang dijanakan oleh ungkapan `(int)(Math.random() * 10) + 1`?",
        options: [
          { id: "a", text: "1 hingga 10" },
          {
            id: "b",
            text: "0 hingga 9",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "c",
            text: "0 hingga 10",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "d",
            text: "1 hingga 9",
            misconception: "mc-f4-1c-math-util-confusion",
          },
        ],
        answer: "a",
        explanation:
          "`(int)(Math.random() * 10)` mengambil bahagian integer daripada `0.0` hingga `9.999...` iaitu `0` hingga `9`. Apabila ditambah `1`, julatnya menjadi `1` hingga `10`.",
      },
      {
        id: "f4-1.6.4-q09",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Jika `double[] senaraiNombor = {2.0, 3.142, 37.5};` diisytiharkan di dalam `main()`, bagaimanakah cara yang betul untuk menghantar keseluruhan tatasusunan tersebut kepada fungsi `cariTerbesar`?",
        options: [
          { id: "a", text: "double maks = cariTerbesar(senaraiNombor);" },
          {
            id: "b",
            text: "double maks = cariTerbesar(senaraiNombor[]);",
            misconception: "mc-f4-1c-array-init-syntax",
          },
          {
            id: "c",
            text: "double maks = cariTerbesar(senaraiNombor[3]);",
            misconception: "mc-f4-1c-array-out-of-bounds",
          },
          {
            id: "d",
            text: "cariTerbesar(double[] senaraiNombor);",
            misconception: "mc-f4-1c-uncaught-return-value",
          },
        ],
        answer: "a",
        explanation:
          "Semasa memanggil subatur cara, hanya nama tatasusunan (`senaraiNombor`) ditulis sebagai argumen tanpa `[]` atau jenis data, dan nilai pulangannya disambut oleh pemboleh ubah `double maks`.",
      },
      {
        id: "f4-1.6.4-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah kelebihan mengisytiharkan pemboleh ubah sejagat (*global*, dengan kata kunci `static` di dalam badan `class` tetapi di luar mana-mana subatur cara) seperti dalam atur cara `getNama()`, `getMarkah()`, `setGred()` dan `paparInfo()`?",
        options: [
          {
            id: "a",
            text: "Semua subatur cara di dalam class tersebut dapat membaca dan menulis kepada set pemboleh ubah yang sama",
          },
          {
            id: "b",
            text: "Nilai pemboleh ubah sejagat kekal tersimpan di dalam cakera keras walaupun selepas atur cara ditamatkan",
          },
          {
            id: "c",
            text: "Pemboleh ubah sejagat membolehkan satu pemboleh ubah mudah menyimpan 100 markah serentak seperti tatasusunan",
            misconception: "mc-f4-1c-array-mixed-types",
          },
          {
            id: "d",
            text: "Atur cara tidak lagi memerlukan subatur cara main() untuk dilaksanakan",
          },
        ],
        answer: "a",
        explanation:
          "Pemboleh ubah sejagat di peringkat `class` boleh dicapai oleh semua subatur cara dalam atur cara tersebut sepanjang tempoh atur cara sedang berjalan, dan ruang memorinya tamat apabila atur cara berakhir.",
      },
      {
        id: "f4-1.6.4-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang berlaku kepada ruang memori bagi pemboleh ubah sejagat selepas atur cara tamat?",
        options: [
          { id: "a", text: "Ruang memori itu turut tamat" },
          { id: "b", text: "Ruang memori itu kekal sehingga komputer ditutup" },
          { id: "c", text: "Ruang memori itu disimpan ke dalam fail kod sumber" },
          { id: "d", text: "Ruang memori itu dipindahkan kepada atur cara lain" },
        ],
        answer: "a",
        explanation: "Pemboleh ubah sejagat hanya berfungsi semasa atur caranya berjalan. Apabila atur cara tamat, ruang memorinya juga tamat.",
      },
      {
        id: "f4-1.6.4-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Hakim mahu satu fungsi `static int` mengembalikan 30 markah murid serentak. Mengapakah cara ini gagal?",
        options: [
          { id: "a", text: "Fungsi tidak boleh mengembalikan data jenis integer" },
          { id: "b", text: "Fungsi cuma boleh mengembalikan satu nilai" },
          { id: "c", text: "Fungsi cuma boleh dipanggil sekali dalam atur cara" },
          { id: "d", text: "Fungsi tidak boleh mempunyai sebarang parameter" },
        ],
        answer: "b",
        explanation: "Satu fungsi mengembalikan satu nilai sahaja. Untuk data yang banyak, gunakan tatasusunan sebagai parameter kerana elemennya boleh diubah terus oleh subatur cara.",
      },
      {
        id: "f4-1.6.4-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah subatur cara perlu menerima 100 bacaan suhu jenis integer. Cara menghantar data yang manakah **paling sesuai**?",
        options: [
          { id: "a", text: "Seratus parameter integer yang berlainan nama" },
          { id: "b", text: "Satu parameter integer yang menyimpan jumlah suhu" },
          { id: "c", text: "Satu parameter tatasusunan integer" },
          { id: "d", text: "Seratus subatur cara dengan satu parameter setiap satu" },
        ],
        answer: "c",
        explanation: "Tatasusunan menyimpan banyak elemen di bawah satu nama, jadi kesemua 100 nilai dihantar sebagai satu parameter sahaja.",
      },
      {
        id: "f4-1.6.4-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Antara nilai berikut, yang manakah boleh dijana terus oleh `Math.random()`?",
        options: [
          { id: "a", text: "4.7" },
          { id: "b", text: "10" },
          { id: "c", text: "-0.47" },
          { id: "d", text: "0.47" },
        ],
        answer: "d",
        explanation: "`Math.random()` menjana nombor perpuluhan rawak antara 0.0 dan 1.0 sahaja. Untuk mendapatkan nombor yang lebih besar, hasilnya perlu didarab dahulu.",
      },
      {
        id: "f4-1.6.4-q15",
        kind: "order",
        skill: "trace",
        prompt: "Susun langkah pengiraan ungkapan `(int)(Math.random() * 10) + 1` daripada mula hingga mendapat jawapan.",
        steps: [
          { id: "s1", text: "`Math.random()` menjana 0.47" },
          { id: "s2", text: "0.47 didarab dengan 10 menjadi 4.7" },
          { id: "s3", text: "`(int)` mengambil bahagian integer, iaitu 4" },
          { id: "s4", text: "4 ditambah 1 menjadi 5" },
        ],
        misconception: "mc-f4-1b-math-random-range",
        explanation: "Kurungan `(Math.random() * 10)` dikira dahulu, kemudian `(int)` membuang bahagian perpuluhan. Tambah 1 memastikan nombor yang dijana berada antara 1 dan 10.",
      },
      {
        id: "f4-1.6.4-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod bagi fungsi `kiraPurata` yang menerima 5 markah dalam tatasusunan dan memulangkan puratanya.",
        steps: [
          { id: "s1", text: "static double kiraPurata(int[] markah) {" },
          { id: "s2", text: "    int jumlah = 0;" },
          { id: "s3", text: "    for (int i = 0; i < 5; i++) {" },
          { id: "s4", text: "        jumlah = jumlah + markah[i];" },
          { id: "s5", text: "    }\n    return jumlah / 5.0;\n}" },
        ],
        explanation: "Jumlah dimulakan dengan 0, kemudian gelung `for` menambah setiap elemen dari indeks 0 hingga 4. Purata dipulangkan selepas gelung tamat.",
      },
      {
        id: "f4-1.6.4-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod supaya `main()` menghantar tatasusunan `gaji` kepada prosedur `tambahBonus`, kemudian memaparkan gaji pertama yang baharu.",
        steps: [
          { id: "s1", text: "public static void main(String[] args) {" },
          { id: "s2", text: "    int[] gaji = {1200, 1500};" },
          { id: "s3", text: "    tambahBonus(gaji);" },
          { id: "s4", text: "    System.out.println(gaji[0]);" },
          { id: "s5", text: "}" },
        ],
        explanation: "Tatasusunan mesti wujud sebelum dihantar. `tambahBonus` mengubah elemen `gaji` secara terus, jadi `main()` boleh memaparkannya tanpa menyambut sebarang nilai pulangan.",
      },
      {
        id: "f4-1.6.4-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Prosedur `gandakan` menerima tatasusunan daripada `main()`. Apakah nombor yang dipaparkan pada skrin selepas gelung selesai mengubah setiap elemen?",
        code: "static void gandakan(int[] n) {\n    for (int i = 0; i < 3; i++) {\n        n[i] = n[i] * 2;\n    }\n}\npublic static void main(String[] args) {\n    int[] a = {4, 7, 9};\n    gandakan(a);\n    System.out.print(a[1] + a[2]);\n}",
        options: [
          { id: "a", text: "32" },
          { id: "b", text: "16", misconception: "mc-f4-1c-pass-by-value-vs-array" },
          { id: "c", text: "22", misconception: "mc-f4-1c-array-index-one" },
          { id: "d", text: "23" },
        ],
        answer: "a",
        explanation: "Prosedur `gandakan` menukar elemen tatasusunan asal kepada 8, 14 dan 18. `a[1] + a[2]` ialah 14 + 18 = 32.",
      },
      {
        id: "f4-1.6.4-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "`mata` ialah pemboleh ubah sejagat dalam sebuah permainan. `main()` memanggil `mula()`, kemudian `kenaPerangkap()` dua kali, dan akhirnya mencetak `mata`. Apakah nilai yang dicetak?",
        code: "static int mata;\n\nstatic void mula() {\n    mata = 10;\n}\nstatic void kenaPerangkap() {\n    mata = mata - 3;\n}",
        options: [
          { id: "a", text: "10" },
          { id: "b", text: "4" },
          { id: "c", text: "7" },
          { id: "d", text: "0" },
        ],
        answer: "b",
        explanation: "Semua subatur cara membaca dan menulis kepada `mata` yang sama. `mula()` menjadikannya 10, kemudian setiap `kenaPerangkap()` menolak 3, iaitu 7 dan akhirnya 4.",
      },
    ],
  },

  // =========================================================================
  // 1.6 Boss: Cabaran Penguasaan 1.6 — Struktur Data dan Modular Java
  // =========================================================================
  {
    id: "f4-1.6",
    code: "1.6",
    title: "Cabaran Penguasaan 1.6: Struktur Data dan Modular Java",
    titleMs: "Cabaran Penguasaan 1.6: Struktur Data dan Modular Java",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan penguasaan tatasusunan satu dimensi, penghantaran parameter, pembezaan fungsi dan prosedur serta penyahpijatan atur cara bermodular Java.",
    draw: 9,
    items: [
      {
        id: "f4-1.6-b01",
        kind: "bug",
        skill: "debug",
        prompt:
          "Atur cara ini sepatutnya mencetak kesemua 5 markah dalam tatasusunan `markah`, tetapi mencetuskan ralat masa larian `ArrayIndexOutOfBoundsException`. Tekan baris yang mengandungi ralat tersebut.",
        lines: [
          "public static void main(String[] args) {",
          "    int[] markah = {72, 85, 90, 68, 95};",
          "    for (int i = 0; i <= markah.length; i++) {",
          "        System.out.println(markah[i]);",
          "    }",
          "}",
        ],
        answer: 2,
        lineTraps: {
          "1": "mc-f4-1c-array-init-syntax",
          "3": "mc-f4-1c-array-index-one",
        },
        explanation:
          "Pada baris 3 (`i <= markah.length`), apabila `i` mencapai `5`, `markah[5]` berada di luar batasan indeks sah (`0` hingga `4`). Syarat gelung sepatutnya ditulis `i < markah.length`.",
      },
      {
        id: "f4-1.6-b02",
        kind: "bug",
        skill: "debug",
        prompt:
          "Subatur cara `kiraPurata` bertujuan memulangkan purata tatasusunan kepada `main()`, tetapi gagal dikompil. Tekan baris yang mengandungi ralat pada pengepala subatur cara.",
        lines: [
          "public static void main(String[] args) {",
          "    double[] suhu = {30.5, 31.0, 28.5};",
          "    double purata = kiraPurata(suhu);",
          "    System.out.println(purata);",
          "}",
          "static void kiraPurata(double[] s) {",
          "    double jumlah = s[0] + s[1] + s[2];",
          "    return jumlah / s.length;",
          "}",
        ],
        answer: 5,
        lineTraps: {
          "2": "mc-f4-1c-uncaught-return-value",
          "7": "mc-f4-1c-void-vs-return",
        },
        explanation:
          "Baris 6 menggunakan jenis data pulangan `void` sedangkan subatur cara ini memulangkan nilai perpuluhan melalui `return jumlah / s.length;` dan disambut sebagai `double purata`. Pengepalanya mestilah `static double kiraPurata(double[] s)`.",
      },
      {
        id: "f4-1.6-b03",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Jejak atur cara bermodular yang mengandungi tatasusunan di bawah dengan teliti. Apakah output yang dicetak pada skrin?",
        code: "public static void main(String[] args) {\n    int[] data = {4, 7, 2, 9};\n    gandaElemenKedua(data);\n    System.out.print(kiraHasilTambah(data));\n}\nstatic void gandaElemenKedua(int[] t) {\n    t[1] = t[1] * 2;\n}\nstatic int kiraHasilTambah(int[] t) {\n    int jum = 0;\n    for (int i = 0; i < t.length; i++) {\n        jum = jum + t[i];\n    }\n    return jum;\n}",
        placeholder: "Taip output berangka",
        accept: ["29"],
        traps: [
          { answer: "22", misconception: "mc-f4-1c-pass-by-value-vs-array" },
          { answer: "26", misconception: "mc-f4-1c-array-index-one" },
        ],
        explanation:
          "`t[1]` ialah elemen kedua iaitu `7`. Selepas `gandaElemenKedua(data)`, tatasusunan `data` menjadi `{4, 14, 2, 9}`. Hasil tambah kesemua elemen ialah `4 + 14 + 2 + 9 = 29`.",
      },
      {
        id: "f4-1.6-b04",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Berdasarkan fungsi utiliti `Math` dalam Java, kirakan nilai yang dicetak oleh penyataan di bawah.",
        code: "int jawapan = (int) Math.sqrt(64) + (int) Math.round(4.6);\nSystem.out.print(jawapan);",
        placeholder: "Taip nilai jawapan",
        accept: ["13"],
        traps: [
          { answer: "12", misconception: "mc-f4-1c-math-util-confusion" },
          { answer: "37", misconception: "mc-f4-1c-math-util-confusion" },
        ],
        explanation:
          "`Math.sqrt(64)` memulangkan `8.0` (`8`) dan `Math.round(4.6)` membulatkan `4.6` kepada integer terdekat iaitu `5`. Maka `8 + 5 = 13`.",
      },
      {
        id: "f4-1.6-b05",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA penyataan yang benar mengenai kelebihan menggunakan struktur modul (subatur cara) dalam pembangunan atur cara yang besar.",
        options: [
          { id: "a", text: "Kod komputer lebih mudah digunakan semula apabila diperlukan" },
          { id: "b", text: "Projek pengaturcaraan yang kompleks menjadi lebih ringkas dan terurus" },
          { id: "c", text: "Lebih mudah untuk diuji, dinyah pijat dan dibaiki mengikut modul" },
          { id: "d", text: "Membolehkan tugasan pengaturcaraan dibahagikan kepada ahli kumpulan yang berbeza" },
          {
            id: "e",
            text: "Membolehkan satu tatasusunan menyimpan pelbagai jenis data berbeza secara serentak",
            misconception: "mc-f4-1c-array-mixed-types",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Rajah 1.54 buku teks menggariskan kelebihan modularisasi: kebolehgunaan semula, projek kompleks menjadi ringkas, mudah diuji/dinyah pijat, dan pembahagian tugasan antara ahli kumpulan.",
      },
      {
        id: "f4-1.6-b06",
        kind: "multi",
        skill: "apply",
        prompt:
          "Pilih SEMUA penyataan pengisytiharan atau pengumpukan tatasusunan Java yang SAH dari segi sintaks.",
        options: [
          { id: "a", text: "int[] senaraiMarkah = new int[6];" },
          { id: "b", text: 'String[] atlet = {"Misbun", "Chong Wei", "Pandelela"};' },
          { id: "c", text: "double[] tinggi; tinggi = new double[4];" },
          {
            id: "d",
            text: "int[4] umur = {16, 17, 16, 17};",
            misconception: "mc-f4-1c-array-init-syntax",
          },
          {
            id: "e",
            text: 'int[] campur = {10, "Sepuluh", 20};',
            misconception: "mc-f4-1c-array-mixed-types",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "`new int[6]`, senarai nilai awal `{\"Misbun\", ...}` dan pengisytiharan `double[] tinggi;` yang kemudiannya diperuntukkan `new double[4]` semuanya sah. `int[4] umur = {...}` salah kerana saiz tidak boleh ditulis dalam `[]` apabila nilai awal diberi dalam `{}`, manakala `int[] campur = {10, \"Sepuluh\", 20}` salah kerana mencampurkan `String` ke dalam tatasusunan `int[]`.",
      },
      {
        id: "f4-1.6-b07",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap komponen pengepala subatur cara `public static int kiraLuas(int panjang, int lebar)` dengan peranannya.",
        pairs: [
          {
            id: "p1",
            left: "static",
            right: "Kata kunci khas supaya subatur cara boleh dipanggil terus tanpa objek",
          },
          {
            id: "p2",
            left: "int (sebelum kiraLuas)",
            right: "Jenis data pulangan yang akan dikembalikan oleh fungsi",
          },
          {
            id: "p3",
            left: "kiraLuas",
            right: "Nama subatur cara yang diberikan oleh pengatur cara",
          },
          {
            id: "p4",
            left: "(int panjang, int lebar)",
            right: "Bekas parameter rasmi yang menerima nilai daripada pemanggil",
          },
        ],
        explanation:
          "Pengepala subatur cara terdiri daripada skop/kata kunci khas (`public static`), jenis data pulangan (`int`), nama subatur cara (`kiraLuas`) dan bekas parameter `(int panjang, int lebar)`.",
      },
      {
        id: "f4-1.6-b08",
        kind: "sort",
        skill: "trace",
        prompt:
          "Diberi `String[] negara = new String[4]; negara[0] = \"Malaysia\"; negara[2] = \"Brunei\";` dan `int[] kod = new int[4]; kod[1] = 60;`. Asingkan setiap capaian elemen mengikut nilai yang tersimpan di dalam sel memorinya.",
        buckets: [
          { id: "bernilai", label: "Menyimpan data yang diumpukkan" },
          { id: "null", label: "Menyimpan nilai lalai null" },
          { id: "sifar", label: "Menyimpan nilai lalai 0" },
        ],
        cards: [
          { id: "c1", text: "negara[0]", bucket: "bernilai" },
          {
            id: "c2",
            text: "negara[1]",
            bucket: "null",
            misconception: "mc-f4-1c-array-index-one",
          },
          { id: "c3", text: "negara[3]", bucket: "null" },
          { id: "c4", text: "kod[1]", bucket: "bernilai" },
          {
            id: "c5",
            text: "kod[0]",
            bucket: "sifar",
            misconception: "mc-f4-1c-array-index-one",
          },
          { id: "c6", text: "kod[3]", bucket: "sifar" },
        ],
        explanation:
          "Sel tatasusunan `String[]` yang belum diumpukkan nilai memegang `null` (`negara[1]`, `negara[3]`), manakala sel `int[]` yang belum diumpukkan memegang nilai lalai `0` (`kod[0]`, `kod[2]`, `kod[3]`).",
      },
      {
        id: "f4-1.6-b09",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod fungsi `kiraLulus` yang menerima tatasusunan markah dan memulangkan bilangan murid yang mendapat markah sekurang-kurangnya 40.",
        steps: [
          { id: "s1", text: "static int kiraLulus(int[] senaraiMarkah) {" },
          { id: "s2", text: "    int bilLulus = 0;" },
          { id: "s3", text: "    for (int i = 0; i < senaraiMarkah.length; i++) {" },
          { id: "s4", text: "        if (senaraiMarkah[i] >= 40) { bilLulus++; }" },
          { id: "s5", text: "    } // tamat gelung for" },
          { id: "s6", text: "    return bilLulus;" },
          { id: "s7", text: "} // tamat fungsi kiraLulus" },
        ],
        misconception: "mc-f4-1c-void-vs-return",
        explanation:
          "Pembilang `bilLulus` dimulakan dengan `0`, ditambah `1` setiap kali `senaraiMarkah[i] >= 40` di dalam gelung `for`, dan dikembalikan dengan `return bilLulus;` selepas gelung tamat.",
      },
      {
        id: "f4-1.6-b10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam perbandingan konsep buku teks, apakah perbezaan antara **algoritma** dengan **struktur data**?",
        options: [
          {
            id: "a",
            text: "Algoritma memproses data, manakala struktur data menyimpan data secara tersusun dalam ingatan",
          },
          {
            id: "b",
            text: "Algoritma hanya digunakan untuk nombor integer, manakala struktur data hanya untuk rentetan String",
            misconception: "mc-f4-1c-array-mixed-types",
          },
          {
            id: "c",
            text: "Algoritma ialah slot memori berindeks, manakala struktur data ialah carta alir",
          },
          {
            id: "d",
            text: "Algoritma ialah subatur cara void, manakala struktur data ialah subatur cara fungsi",
            misconception: "mc-f4-1c-void-vs-return",
          },
        ],
        answer: "a",
        explanation:
          "Algoritma menentukan langkah pemprosesan ke atas data, manakala struktur data (seperti tatasusunan, timbunan dan giliran) menyusun data di dalam memori komputer agar capaian menjadi efisien.",
      },
      {
        id: "f4-1.6-b11",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Apakah output yang dihasilkan oleh atur cara Java di bawah?",
        code: 'public static void main(String[] args) {\n    String[] gred = {"A", "B", "C", "D"};\n    int indeks = Math.min(3, 1);\n    System.out.print(gred[indeks + 1]);\n}',
        options: [
          { id: "a", text: "C" },
          {
            id: "b",
            text: "B",
            misconception: "mc-f4-1c-array-index-one",
          },
          {
            id: "c",
            text: "D",
            misconception: "mc-f4-1c-math-util-confusion",
          },
          {
            id: "d",
            text: "Ralat masa larian di luar batasan tatasusunan",
            misconception: "mc-f4-1c-array-out-of-bounds",
          },
        ],
        answer: "a",
        explanation:
          "`Math.min(3, 1)` memulangkan nilai lebih kecil iaitu `1`. Maka `indeks + 1` bernilai `2`, dan `gred[2]` merujuk elemen ketiga iaitu `\"C\"`.",
      },
      {
        id: "f4-1.6-b12",
        kind: "match",
        skill: "recall",
        prompt: "Buka kunci pintu istilah: padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Pemboleh ubah", right: "Slot memori yang dikhaskan untuk menyimpan data" },
          { id: "p2", left: "Elemen", right: "Satu data yang disimpan di dalam tatasusunan" },
          { id: "p3", left: "Subatur cara", right: "Struktur untuk himpunan kod komputer" },
          { id: "p4", left: "Parameter", right: "Pemboleh ubah untuk nilai hantaran kepada subatur cara" },
          { id: "p5", left: "Penyataan", right: "Sebaris kod yang diakhiri dengan simbol `;`" },
        ],
        explanation: "Pemboleh ubah dan elemen berkaitan dengan penyimpanan data. Subatur cara menghimpunkan penyataan, dan parameter membawa nilai masuk ke dalamnya.",
      },
      {
        id: "f4-1.6-b13",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara stok kedai ini gagal dikompil. Tekan baris yang mengandungi kesilapan pada indeks tatasusunan.",
        lines: [
          "public static void main(String[] args) {",
          "    int[] stok = new int[3];",
          "    stok[0] = 15;",
          "    stok[\"1\"] = 20;",
          "    stok[2] = stok[0] + 5;",
          "    System.out.println(stok[2]);",
          "}",
        ],
        answer: 3,
        lineTraps: { "2": "mc-f4-1c-array-index-one" },
        explanation: "Indeks mesti integer, tetapi `\"1\"` dalam tanda petik ialah `String`. Baris itu perlu ditulis `stok[1] = 20;`.",
      },
      {
        id: "f4-1.6-b14",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA pernyataan yang betul tentang struktur subatur cara Java.",
        options: [
          { id: "a", text: "Badan subatur cara berada di antara `{` dan `}`" },
          { id: "b", text: "Namanya boleh bermula dengan angka atau simbol" },
          { id: "c", text: "Setiap penyataan diakhiri dengan simbol `;`" },
          { id: "d", text: "Penyataan boleh ditulis di luar semua subatur cara" },
          { id: "e", text: "Subatur cara mesti ditulis di dalam badan class" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Subatur cara berada dalam badan class, badannya dikurung oleh `{` dan `}`, dan setiap penyataan diakhiri `;`. Nama subatur cara bermula dengan huruf, dan penyataan hanya sah di dalam subatur cara.",
      },
      {
        id: "f4-1.6-b15",
        kind: "order",
        skill: "trace",
        prompt: "`main()` mengandungi `int luas = kiraLuas(5, 4);` dan kemudian `System.out.print(luas);`. Susun kejadian mengikut urutan pelaksanaan.",
        steps: [
          { id: "s1", text: "`main()` memanggil `kiraLuas` dengan nilai 5 dan 4" },
          { id: "s2", text: "Kawalan berpindah kepada `kiraLuas`" },
          { id: "s3", text: "Badan `kiraLuas` mengira 5 darab 4" },
          { id: "s4", text: "`return` memulangkan 20 dan kawalan kepada `main()`" },
          { id: "s5", text: "Nilai 20 disimpan dalam `luas`" },
          { id: "s6", text: "`main()` mencetak 20" },
        ],
        explanation: "Pemanggil menyerahkan kawalan kepada subatur cara yang dipanggil. Selepas `return`, kawalan dan data kembali kepada `main()` yang menyimpan dan mencetaknya.",
      },
      {
        id: "f4-1.6-b16",
        kind: "input",
        skill: "trace",
        prompt: "Jejak atur cara yang menggabungkan tatasusunan dengan fungsi di bawah. Apakah nombor yang dicetak?",
        code: "static int beza(int a, int b) {\n    return a - b;\n}\npublic static void main(String[] args) {\n    int[] n = {12, 5, 9};\n    n[1] = beza(n[0], n[2]);\n    System.out.print(n[1] + n[2]);\n}",
        accept: ["12"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "14", misconception: "mc-f4-1a-trace-old-value" },
        ],
        explanation: "`beza(12, 9)` memulangkan 3 dan disimpan dalam `n[1]`, menggantikan 5. Kemudian `n[1] + n[2]` ialah 3 + 9 = 12.",
      },
      {
        id: "f4-1.6-b17",
        kind: "sort",
        skill: "analyse",
        prompt: "Rekod markah sekolah boleh disimpan dengan dua cara. Asingkan setiap ciri kepada cara yang betul.",
        buckets: [
          { id: "mudah", label: "Pemboleh ubah mudah" },
          { id: "tata", label: "Tatasusunan" },
        ],
        cards: [
          { id: "c1", text: "100 markah memerlukan 100 nama", bucket: "mudah" },
          { id: "c2", text: "Setiap nama menyimpan satu nilai sahaja", bucket: "mudah" },
          { id: "c3", text: "Data berada di lokasi memori yang berasingan", bucket: "mudah" },
          { id: "c4", text: "Nilai dicapai menggunakan nombor indeks", bucket: "tata" },
          { id: "c5", text: "Data berada sebelah-menyebelah dalam satu blok memori", bucket: "tata" },
          { id: "c6", text: "Markah baharu ditambah tanpa nama baharu", bucket: "tata" },
        ],
        explanation: "Pemboleh ubah mudah menyimpan satu nilai bagi setiap nama. Tatasusunan pula menyimpan banyak nilai sejenis di bawah satu nama dalam satu blok memori berindeks.",
      },
      {
        id: "f4-1.6-b18",
        kind: "mcq",
        skill: "debug",
        prompt: "Empat pengepala subatur cara ditemui di pintu makmal. Pengepala manakah yang **salah** kerana nama parameternya?",
        options: [
          { id: "a", text: "`static void beli(int x, double y)`" },
          { id: "b", text: "`static void beli(String item, int x)`" },
          { id: "c", text: "`static void beli(int x, double x)`" },
          { id: "d", text: "`static void beli(int kuantiti, int harga)`" },
        ],
        answer: "c",
        explanation: "Setiap parameter dalam satu subatur cara mesti mempunyai nama yang unik. `x` digunakan dua kali, walaupun jenis datanya berbeza.",
      },
      {
        id: "f4-1.6-b19",
        kind: "mcq",
        skill: "understand",
        prompt: "Kod rahsia memerlukan nama subatur cara yang, mengikut kebiasaan, **memulangkan** nombor telefon. Nama manakah yang paling sesuai?",
        options: [
          { id: "a", text: "`paparTelefon`" },
          { id: "b", text: "`telefonVoid`" },
          { id: "c", text: "`cetakTelefon`" },
          { id: "d", text: "`getTelefon`" },
        ],
        answer: "d",
        explanation: "Nama subatur cara yang memulangkan data biasanya bermula dengan `get`, seperti `getNama` dan `getAlamat`. Nama seperti `papar` dan `cetak` menggambarkan paparan sahaja.",
      },
    ],
  },

  // =========================================================================
  // 1.7.1 Fasa Kitaran Hayat Pembangunan Sistem (SDLC)
  // =========================================================================
  {
    id: "f4-1.7.1",
    code: "1.7.1",
    title: "Fasa Kitaran Hayat Pembangunan Sistem (SDLC)",
    titleMs: "Kitaran Hayat Pembangunan Sistem (SDLC)",
    game: "rank-order",
    objective:
      "Menyusun urutan lima fasa Model Air Terjun dalam SDLC serta menghuraikan aktiviti, peringkat semakan kod dan jenis pengujian pada setiap fasa.",
    draw: 8,
    items: [
      {
        id: "f4-1.7.1-q01",
        kind: "order",
        skill: "recall",
        prompt:
          "Susun lima fasa **Model Air Terjun** (*Waterfall Model*) dalam Kitaran Hayat Pembangunan Sistem (SDLC) mengikut tertib daripada fasa pertama hingga fasa terakhir.",
        steps: [
          { id: "s1", text: "Analisis Masalah" },
          { id: "s2", text: "Reka Bentuk Penyelesaian" },
          { id: "s3", text: "Pelaksanaan Penyelesaian" },
          { id: "s4", text: "Uji dan Nyah Ralat" },
          { id: "s5", text: "Dokumentasi" },
        ],
        misconception: "mc-f4-1c-sdlc-phase-order",
        explanation:
          "Model Air Terjun mempunyai lima fasa berjujukan: Analisis Masalah → Reka Bentuk Penyelesaian → Pelaksanaan Penyelesaian → Uji dan Nyah Ralat → Dokumentasi.",
      },
      {
        id: "f4-1.7.1-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun aktiviti pembangunan aplikasi **pengiraan gaji staf** berikut mengikut urutan fasa Model Air Terjun daripada awal hingga akhir.",
        steps: [
          {
            id: "s1",
            text: "Mengenal pasti input (kadar sejam, bilangan jam), proses dan output menggunakan Carta IPO",
          },
          {
            id: "s2",
            text: "Menulis pseudokod dan melakar carta alir bagi algoritma pengiraan gaji staf",
          },
          {
            id: "s3",
            text: "Mengekod atur cara Gajistaf.java dan mengkompilnya kepada kod boleh laksana",
          },
          {
            id: "s4",
            text: "Menyemak ralat sintaks, ralat masa larian serta ralat logik menggunakan senarai semak pengujian",
          },
          {
            id: "s5",
            text: "Mengumpulkan laporan pengujian, carta IPO, carta alir, komen kod dan Carta Gantt",
          },
        ],
        misconception: "mc-f4-1c-sdlc-phase-order",
        explanation:
          "Pembangunan bermula dengan analisis IPO (Analisis Masalah), diikuti pseudokod/carta alir (Reka Bentuk), pengekodan/pengkompilan (Pelaksanaan), pengujian ralat (Uji dan Nyah Ralat), dan penyediaan dokumen lengkap (Dokumentasi).",
      },
      {
        id: "f4-1.7.1-q03",
        kind: "order",
        skill: "recall",
        prompt:
          "Susun tiga peringkat **semakan kod** (*code review*) dalam fasa Uji dan Nyah Ralat mengikut urutan pelaksanaannya seperti dalam Jadual 1.22 buku teks.",
        steps: [
          { id: "s1", text: "Semakan Sendiri oleh pengarang semasa pengekodan dijalankan" },
          { id: "s2", text: "Semakan Rakan Sebaya selepas tamat sesuatu modul" },
          {
            id: "s3",
            text: "Semakan oleh pasukan projek yang diketuai pakar bahasa pengaturcaraan selepas kedua-dua peringkat awal",
          },
        ],
        misconception: "mc-f4-1c-sdlc-testing-types",
        explanation:
          "Semakan kod dilakukan secara berperingkat bermula daripada pengarang sendiri semasa mengekod, diikuti rakan sebaya sebaik tamat modul, dan akhirnya pasukan projek yang diketuai pakar bahasa pengaturcaraan.",
      },
      {
        id: "f4-1.7.1-q04",
        kind: "order",
        skill: "understand",
        prompt:
          "Berdasarkan huraian setiap jenis pengujian dalam buku teks, susun empat **jenis pengujian** perisian berikut daripada pengujian unit terkecil sehingga pengesahan akhir oleh pengguna sistem.",
        steps: [
          { id: "s1", text: "Ujian Sendiri (Unit) — memastikan setiap unit dalam sistem berfungsi" },
          {
            id: "s2",
            text: "Ujian Sistem — menguji sistem secara keseluruhan selepas ujian ke atas unit individu",
          },
          {
            id: "s3",
            text: "Ujian Integrasi — memastikan sistem baharu dapat berfungsi bersama sistem sedia ada",
          },
          {
            id: "s4",
            text: "Ujian Penerimaan — dijalankan oleh pengguna sistem untuk memastikan kehendak pengguna dipenuhi",
          },
        ],
        altOrders: [["s1", "s2", "s4", "s3"]],
        misconception: "mc-f4-1c-sdlc-testing-types",
        explanation:
          "Pengujian berkembang daripada unit individu (Ujian Sendiri), keseluruhan sistem (Ujian Sistem), gabungan dengan sistem sedia ada (Ujian Integrasi), sehinggalah pengesahan oleh pengguna sebenar (Ujian Penerimaan). Buku teks (hlm. 174) menyatakan Ujian Penerimaan dijalankan semasa Ujian Integrasi, maka mana-mana satu daripada dua ujian terakhir ini boleh disusun dahulu.",
      },
      {
        id: "f4-1.7.1-q05",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah untuk mengisi **Carta Analisis IPO** semasa menganalisis masalah kiraan gaji staf mengikut kaedah penyelesaian dalam Contoh 65 buku teks.",
        steps: [
          {
            id: "s1",
            text: "Tentukan hasil penyelesaian yang dikehendaki terlebih dahulu iaitu gaji staf sebagai Output",
          },
          {
            id: "s2",
            text: "Kenal pasti formula pemprosesan iaitu kadar sejam bekerja didarabkan dengan bilangan jam bekerja sebagai Proses",
          },
          {
            id: "s3",
            text: "Tentukan data yang diperlukan oleh formula tersebut iaitu kadar sejam dan bilangan jam bekerja sebagai Input",
          },
        ],
        misconception: "mc-f4-1c-sdlc-phase-order",
        explanation:
          "Contoh 65 buku teks menunjukkan cara sistematik mengisi carta IPO: kenal pasti Output yang dikehendaki dahulu, tentukan formula Proses untuk menghasilkannya, kemudian senaraikan Input yang diperlukan oleh formula itu.",
      },
      {
        id: "f4-1.7.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara lima fasa dalam Model Air Terjun SDLC, fasa manakah yang mengambil tempoh masa **paling lama** kerana kerja dibahagikan kepada submodul dan aktiviti pengekodan dijalankan?",
        options: [
          { id: "a", text: "Fasa Pelaksanaan Penyelesaian" },
          {
            id: "b",
            text: "Fasa Analisis Masalah",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Fasa Reka Bentuk Penyelesaian",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          { id: "d", text: "Fasa Dokumentasi" },
        ],
        answer: "a",
        explanation:
          "Buku teks menyatakan bahawa Fasa Pelaksanaan Penyelesaian merupakan fasa paling lama dalam SDLC kerana melibatkan pembahagian submodul/unit, pengekodan sumber dan pengkompilan.",
      },
      {
        id: "f4-1.7.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Fasa Reka Bentuk Penyelesaian, reka bentuk dibahagikan kepada aspek **logikal** dan **fizikal**. Apakah yang terkandung dalam **reka bentuk logikal**?",
        options: [
          {
            id: "a",
            text: "Spesifikasi abstrak tentang apa yang dilakukan sistem: input, output, proses dan kawalan keselamatan",
          },
          {
            id: "b",
            text: "Spesifikasi fizikal sebenar yang menetapkan perkakasan komputer dan tatacara pemasangan",
          },
          {
            id: "c",
            text: "Proses menukarkan kod sumber Java kepada fail kod boleh laksana melalui pengkompil",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "d",
            text: "Pengujian sistem bersama-sama pengguna akhir untuk mendapatkan tandatangan penerimaan",
            misconception: "mc-f4-1c-sdlc-testing-types",
          },
        ],
        answer: "a",
        explanation:
          "Rajah 1.71 membezakan reka bentuk logikal (spesifikasi abstrak tentang apa yang dilakukan sistem: input, output, proses, kawalan keselamatan) daripada reka bentuk fizikal (spesifikasi fizikal sebenar: perkakasan, reka bentuk dan tatacara).",
      },
      {
        id: "f4-1.7.1-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sekolah membangunkan *Sistem Daftar Murid* baharu yang perlu dihubungkan dan berfungsi bersama *Sistem Peminjaman Buku* sedia ada di Pusat Sumber Sekolah. Apakah jenis pengujian yang paling tepat dijalankan?",
        options: [
          { id: "a", text: "Ujian Integrasi" },
          {
            id: "b",
            text: "Ujian Sendiri (Unit)",
            misconception: "mc-f4-1c-sdlc-testing-types",
          },
          {
            id: "c",
            text: "Semakan Kod Pengarang",
            misconception: "mc-f4-1c-sdlc-testing-types",
          },
          { id: "d", text: "Analisis IPO" },
        ],
        answer: "a",
        explanation:
          "Ujian Integrasi dijalankan khusus untuk memastikan sistem baharu dapat berinteraksi dan berfungsi dengan lancar bersama sistem sedia ada.",
      },
      {
        id: "f4-1.7.1-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah peranan utama **Carta Gantt** dan **API** (*Application Programming Interface*) dalam dokumentasi pembangunan aplikasi?",
        options: [
          {
            id: "a",
            text: "Carta Gantt menjadualkan aktiviti pembangunan, manakala API menetapkan cara komponen berinteraksi",
          },
          {
            id: "b",
            text: "Carta Gantt digunakan untuk mengkompil kod Java, manakala API digunakan untuk melukis carta alir",
          },
          {
            id: "c",
            text: "Carta Gantt menyimpan senarai ralat sintaks, manakala API menggantikan keperluan fasa analisis masalah",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "d",
            text: "Kedua-duanya hanya disediakan untuk pengguna akhir tanpa melibatkan pasukan pengatur cara",
          },
        ],
        answer: "a",
        explanation:
          "Carta Gantt membantu pasukan mengurus jadual dan tarikh akhir setiap peringkat pembangunan, manakala API menentukan bagaimana komponen perisian berinteraksi (ibarat pelayan restoran antara pelanggan dan dapur).",
      },
      {
        id: "f4-1.7.1-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengapakah struktur fasa dalam **Model Air Terjun** digambarkan mengalir satu arah ke bawah seperti air terjun?",
        options: [
          {
            id: "a",
            text: "Setiap fasa disiapkan dahulu dan hasilnya menjadi input kepada fasa seterusnya",
          },
          {
            id: "b",
            text: "Semua lima fasa dilaksanakan secara serentak oleh seorang pengatur cara tanpa sebarang turutan",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Fasa pengekodan dilakukan paling awal sebelum keperluan pengguna dikumpulkan",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "d",
            text: "Dokumentasi hanya dibenarkan ditulis selepas perisian dijual di pasaran selama setahun",
          },
        ],
        answer: "a",
        explanation:
          "Dalam Model Air Terjun, setiap fasa distrukturkan secara berjujukan di mana satu fasa mesti disiapkan sebelum beralih ke fasa berikutnya dan output fasa semasa menjadi input fasa seterusnya.",
      },
      {
        id: "f4-1.7.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud singkatan **SDLC**?",
        options: [
          { id: "a", text: "Senarai semak ralat dalam kod sumber sistem" },
          { id: "b", text: "Set rutin dan protokol untuk membina aplikasi" },
          { id: "c", text: "Kitaran hayat pembangunan sistem atau aplikasi" },
          { id: "d", text: "Jadual tarikh akhir bagi setiap aktiviti projek sistem" },
        ],
        answer: "c",
        explanation: "SDLC ialah *Software Development Life Cycle*. Ia terdiri daripada kitaran fasa berjujukan yang dilalui semasa membangunkan sistem atau aplikasi.",
      },
      {
        id: "f4-1.7.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara senarai berikut, yang manakah mengandungi proses-proses yang dijelaskan oleh SDLC?",
        options: [
          { id: "a", text: "Merancang, mengiklankan, menjual, menghantar produk" },
          { id: "b", text: "Merancang, mereka bentuk, menguji, mengimplementasi" },
          { id: "c", text: "Membeli, memasang, menggunakan, melupuskan komputer" },
          { id: "d", text: "Menaip, mencetak, menjilid, mengedarkan manual" },
        ],
        answer: "b",
        explanation: "SDLC menerangkan kerja membangunkan perisian, bermula daripada merancang sehingga perisian itu diuji dan diimplementasikan. Menjual atau melupuskan produk bukan sebahagian daripada proses ini.",
      },
      {
        id: "f4-1.7.1-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Antara model berikut, yang manakah **bukan** metodologi umum bagi SDLC?",
        options: [
          { id: "a", text: "Model hubungan (Relational)" },
          { id: "b", text: "Model lelaran (Iterative)" },
          { id: "c", text: "Model lingkaran (Spiral)" },
          { id: "d", text: "Model tangkas (Agile)" },
        ],
        answer: "a",
        explanation: "Metodologi SDLC termasuk model air terjun, RAD, lelaran, lingkaran dan tangkas. Model hubungan berkaitan dengan pangkalan data, bukan pembangunan aplikasi.",
      },
      {
        id: "f4-1.7.1-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Pasukan Aiman menggunakan Model Air Terjun. Semasa pengekodan, mereka sedar satu keperluan tertinggal dalam fasa analisis. Mengapakah hal ini menjadi masalah?",
        options: [
          { id: "a", text: "Model ini tidak mempunyai fasa untuk menganalisis masalah", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "b", text: "Model ini mewajibkan semua fasa dijalankan pada masa yang sama", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "c", text: "Model ini hanya membenarkan seorang ahli dalam satu pasukan" },
          { id: "d", text: "Model ini tidak boleh berpatah balik ke fasa terdahulu" },
        ],
        answer: "d",
        explanation: "Setiap fasa dalam Model Air Terjun mesti disiapkan dahulu kerana projek bergerak ke hadapan sahaja. Oleh itu, keperluan perlu dikenal pasti dengan lengkap semasa analisis.",
      },
      {
        id: "f4-1.7.1-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Soalan manakah yang dijawab dalam fasa Reka Bentuk Penyelesaian?",
        options: [
          { id: "a", text: "Mengapakah program ini perlu dibina?" },
          { id: "b", text: "Bagaimanakah penyelesaian terbaik dapat dibina?" },
          { id: "c", text: "Adakah semua ralat telah dibetulkan?" },
          { id: "d", text: "Siapakah yang menyimpan laporan pengujian?" },
        ],
        answer: "b",
        explanation: "Fasa reka bentuk mencari penyelesaian yang efektif dan efisien, iaitu menjawab soalan \"bagaimana\". Sebab program dibina pula dicari dalam fasa analisis masalah.",
      },
      {
        id: "f4-1.7.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah perbezaan antara pseudokod dengan carta alir?",
        options: [
          { id: "a", text: "Pseudokod dalam bentuk grafik, carta alir dalam bahasa pertuturan" },
          { id: "b", text: "Pseudokod menunjukkan input sahaja, carta alir menunjukkan output sahaja" },
          { id: "c", text: "Pseudokod dalam bahasa pertuturan, carta alir dalam bentuk grafik" },
          { id: "d", text: "Pseudokod ditulis selepas pengujian, carta alir dilukis sebelum analisis" },
        ],
        answer: "c",
        explanation: "Kedua-duanya menunjukkan langkah penyelesaian masalah yang sama. Pseudokod menulis langkah itu dalam bahasa pertuturan, manakala carta alir melukisnya dengan simbol.",
      },
      {
        id: "f4-1.7.1-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun kerja menyelesaikan masalah kiraan yuran kelas tambahan daripada analisis sehingga pengekodan.",
        steps: [
          { id: "s1", text: "Isi carta IPO bagi masalah kiraan yuran" },
          { id: "s2", text: "Bina algoritma untuk mengira yuran" },
          { id: "s3", text: "Tulis pseudokod berdasarkan algoritma" },
          { id: "s4", text: "Lukis carta alir berdasarkan algoritma" },
          { id: "s5", text: "Tulis kod Java berdasarkan reka bentuk" },
        ],
        altOrders: [
          ["s1", "s2", "s4", "s3", "s5"],
        ],
        misconception: "mc-f4-1c-sdlc-phase-order",
        explanation: "Analisis IPO memberi keperluan untuk memulakan reka bentuk. Algoritma ialah langkah awal reka bentuk, diikuti pseudokod dan carta alir, barulah kod ditulis.",
      },
      {
        id: "f4-1.7.1-q18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pasukan membina sistem kehadiran murid. Antara perkara berikut, yang manakah termasuk dalam **reka bentuk fizikal**?",
        options: [
          { id: "a", text: "Penerangan abstrak tentang tugas sistem" },
          { id: "b", text: "Input dan output sistem secara abstrak" },
          { id: "c", text: "Spesifikasi abstrak kawalan keselamatan" },
          { id: "d", text: "Mesin pengimbas kad dan tatacara penggunaannya" },
        ],
        answer: "d",
        explanation: "Reka bentuk fizikal ialah spesifikasi sebenar, iaitu perkakasan, reka bentuk dan tatacara. Input, output, proses dan kawalan keselamatan secara abstrak termasuk dalam reka bentuk logikal.",
      },
      {
        id: "f4-1.7.1-q19",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah tujuan utama fasa Pelaksanaan Penyelesaian?",
        options: [
          { id: "a", text: "Mengubah reka bentuk kepada program" },
          { id: "b", text: "Mengenal pasti sebab sesuatu program dibina", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "c", text: "Mengumpulkan laporan pengujian dan carta IPO", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "d", text: "Memastikan modul berfungsi apabila digabungkan", misconception: "mc-f4-1c-sdlc-phase-order" },
        ],
        answer: "a",
        explanation: "Dalam fasa ini, reka bentuk ditukar kepada program melalui pengekodan supaya masalah dapat diselesaikan. Pilihan lain merujuk fasa analisis, dokumentasi dan pengujian.",
      },
      {
        id: "f4-1.7.1-q20",
        kind: "order",
        skill: "understand",
        prompt: "Susun perubahan yang berlaku daripada spesifikasi program sehingga program dapat dijalankan pada komputer.",
        steps: [
          { id: "s1", text: "Spesifikasi program diserahkan kepada pengatur cara" },
          { id: "s2", text: "Pengekodan dilakukan dalam bahasa Java" },
          { id: "s3", text: "Kod sumber terhasil" },
          { id: "s4", text: "Kod sumber dikompil" },
          { id: "s5", text: "Kod boleh laksana terhasil" },
          { id: "s6", text: "Program dijalankan pada komputer" },
        ],
        explanation: "Pengekodan mengubah spesifikasi program kepada kod sumber. Pengkompilan pula menukar kod sumber kepada kod boleh laksana yang dapat dijalankan.",
      },
      {
        id: "f4-1.7.1-q21",
        kind: "mcq",
        skill: "understand",
        prompt: "Selepas menulis satu modul, Mei Ling meminta rakannya membaca kod itu baris demi baris. Apakah tujuan **semakan kod** ini?",
        options: [
          { id: "a", text: "Mengesan ralat di dalam kod itu" },
          { id: "b", text: "Menukar kod itu kepada kod boleh laksana" },
          { id: "c", text: "Menetapkan tarikh akhir projek" },
          { id: "d", text: "Mengenal pasti input dan output masalah" },
        ],
        answer: "a",
        explanation: "Semakan kod dilakukan untuk mengesan ralat supaya ralat itu dapat dibetulkan. Menukar kod kepada kod boleh laksana ialah tugas pengkompilan.",
      },
      {
        id: "f4-1.7.1-q22",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah nama proses mengutip dan mengumpulkan data, maklumat serta ringkasan projek pada setiap fasa?",
        options: [
          { id: "a", text: "Pengkompilan" },
          { id: "b", text: "Pengekodan" },
          { id: "c", text: "Semakan kod" },
          { id: "d", text: "Dokumentasi" },
        ],
        answer: "d",
        explanation: "Dokumentasi mengumpulkan bahan seperti laporan pengujian, carta alir, kod atur cara dan carta IPO. Bahan ini menjadi rujukan bagi fasa seterusnya.",
      },
      {
        id: "f4-1.7.1-q23",
        kind: "mcq",
        skill: "apply",
        prompt: "Encik Farid baru menjadi pegawai IT di sebuah sekolah. Dia perlu memahami sistem gaji yang dibina dua tahun lalu. Apakah rujukan yang paling sesuai untuknya?",
        options: [
          { id: "a", text: "Fail kod boleh laksana sistem itu sahaja" },
          { id: "b", text: "Senarai model SDLC yang tidak digunakan oleh sekolah" },
          { id: "c", text: "Dokumentasi bagi setiap fasa pembangunan sistem itu" },
          { id: "d", text: "Slip gaji semua staf bagi bulan pertama" },
        ],
        answer: "c",
        explanation: "Dokumen seperti carta alir, carta IPO, kod dan laporan pengujian penting untuk rujukan pengguna sistem, pegawai IT dan kakitangan baharu.",
      },
      {
        id: "f4-1.7.1-q24",
        kind: "order",
        skill: "apply",
        prompt: "Susun pseudokod untuk mengira gaji seorang staf yang dibayar mengikut jam.",
        steps: [
          { id: "s1", text: "Mula" },
          { id: "s2", text: "Baca kadar bayaran sejam, `kadarsj`" },
          { id: "s3", text: "Baca bilangan jam bekerja, `bilJam`" },
          { id: "s4", text: "Hitung `gajistaf = kadarsj * bilJam`" },
          { id: "s5", text: "Paparkan `gajistaf`" },
          { id: "s6", text: "Tamat" },
        ],
        altOrders: [
          ["s1", "s3", "s2", "s4", "s5", "s6"],
        ],
        misconception: "mc-f4-1a-ipo-confused",
        explanation: "Kedua-dua input mesti dibaca sebelum gaji dikira, dan output dipaparkan selepas pengiraan. Dua langkah membaca input boleh ditukar tempat.",
      },
    ],
  },

  // =========================================================================
  // 1.7.2 Mencipta Aplikasi atau Aplet dengan Antara Muka Bergrafik (GUI)
  // =========================================================================
  {
    id: "f4-1.7.2",
    code: "1.7.2",
    title: "Mencipta Aplikasi atau Aplet dengan Antara Muka Bergrafik (GUI)",
    titleMs: "Penciptaan Aplikasi atau Aplet",
    game: "match-up",
    objective:
      "Memadankan komponen Swing Controls Java NetBeans (JFrame, JLabel, JTextField, JButton, JOptionPane) serta penyataan pengendalian peristiwa GUI dengan fungsinya.",
    draw: 8,
    items: [
      {
        id: "f4-1.7.2-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap komponen *Swing Controls* dalam perisian **Java NetBeans** dengan kegunaannya semasa membina antara muka bergrafik (GUI) aplikasi mengira luas objek.",
        pairs: [
          {
            id: "p1",
            left: "JFrame",
            right: "Tetingkap atau borang induk tempat komponen antara muka bergrafik disusun",
          },
          {
            id: "p2",
            left: "JLabel",
            right: "Memaparkan teks label statik atau memaparkan hasil output pengiraan",
          },
          {
            id: "p3",
            left: "JTextField",
            right: "Kotak teks untuk pengguna menaip dan memasukkan data input",
          },
          {
            id: "p4",
            left: "JButton",
            right: "Butang tindakan untuk mencetuskan arahan seperti Kira, Reset atau Keluar",
          },
        ],
        explanation:
          "Rajah 1.75 buku teks menggunakan `JFrame` sebagai borang aplikasi, `JLabel` untuk melabel dan memaparkan output, `JTextField` untuk input pengguna, dan `JButton` untuk pilihan tindakan Kira, Reset dan Keluar.",
      },
      {
        id: "f4-1.7.2-q02",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan setiap butang pada antara muka aplikasi menghitung luas bulatan dengan penyataan kod Java yang dilaksanakan apabila butang tersebut ditekan.",
        pairs: [
          {
            id: "p1",
            left: "Butang Keluar",
            right: "System.exit(0);",
          },
          {
            id: "p2",
            left: "Butang Reset (kosongkan kotakTeks1)",
            right: 'kotakTeks1.setText("");',
          },
          {
            id: "p3",
            left: "Membaca nilai jejari daripada txtJejari",
            right: "float j = Float.parseFloat(txtJejari.getText());",
          },
          {
            id: "p4",
            left: "Memaparkan hasil luas pada lblJawapan",
            right: "lblJawapan.setText(String.valueOf(luas));",
          },
        ],
        explanation:
          "Dalam GUI Java Swing, `.getText()` membaca rentetan input (ditukar ke nombor dengan `Float.parseFloat`), `.setText(...)` mengubah paparan teks atau mengosongkannya (`\"\"`), dan `System.exit(0);` menamatkan aplikasi.",
      },
      {
        id: "f4-1.7.2-q03",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan setiap langkah pembangunan aplikasi GUI **Menghitung Luas Objek** (bulatan, segi tiga, segi empat) dengan fasa SDLC yang sepadan.",
        pairs: [
          {
            id: "p1",
            left: "Analisis Masalah",
            right: "Menentukan pilihan bentuk objek, lebar/tinggi/jejari dan luas dalam jadual IPO",
          },
          {
            id: "p2",
            left: "Reka Bentuk Penyelesaian",
            right: "Menulis pseudokod, melakar carta alir serta melakar kedudukan Label, TextField dan Button",
          },
          {
            id: "p3",
            left: "Pelaksanaan Penyelesaian",
            right: "Membina borang JFrame dalam Java NetBeans dan menaip kod atur cara bagi setiap pilihan",
          },
          {
            id: "p4",
            left: "Uji dan Nyah Ralat",
            right: "Memasukkan sampel input pada borang GUI, menyemak ketepatan output luas dan membaiki ralat",
          },
          {
            id: "p5",
            left: "Dokumentasi",
            right: "Merekodkan aktiviti setiap fasa dan menyediakan bahan persembahan projek lengkap",
          },
        ],
        explanation:
          "Langkah 1 hingga Langkah 5 dalam Subtopik 1.7.2 menerapkan kelima-lima fasa Model Air Terjun secara terus kepada pembinaan aplikasi GUI Java NetBeans.",
      },
      {
        id: "f4-1.7.2-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan kaedah atau kelas Java berikut dengan peranannya ketika memproses input dan output pada aplikasi GUI.",
        pairs: [
          {
            id: "p1",
            left: "getText()",
            right: "Mendapatkan teks yang ditaip pengguna di dalam komponen JTextField sebagai String",
          },
          {
            id: "p2",
            left: "Double.parseDouble(teks)",
            right: "Menukarkan rentetan teks angka kepada nilai nombor perpuluhan jenis double",
          },
          {
            id: "p3",
            left: "Integer.parseInt(teks)",
            right: "Menukarkan rentetan teks angka kepada nilai nombor bulat jenis int",
          },
          {
            id: "p4",
            left: "JOptionPane.showMessageDialog(...)",
            right: "Memaparkan output atau mesej kepada pengguna melalui tetingkap dialog pop-up",
          },
        ],
        explanation:
          "Input daripada `JTextField.getText()` sentiasa berjenis `String`, maka ia perlu ditukar menggunakan `Integer.parseInt` atau `Double.parseDouble`/`Float.parseFloat` sebelum pengiraan matematik dibuat.",
      },
      {
        id: "f4-1.7.2-q05",
        kind: "match",
        skill: "analyse",
        prompt:
          "Bagi aplikasi GUI kedai runcit *Al Rahmat* (Latihan Sumatif Soalan 5) yang mengira jumlah harga barangan, padankan setiap elemen borang dengan komponen atau proses yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Tajuk kedai 'KEDAI RUNCIT AL RAHMAT'",
            right: "Dipaparkan menggunakan komponen JLabel pada bahagian atas JFrame",
          },
          {
            id: "p2",
            left: "Input kuantiti (kg) dan harga sekilogram bagi satu barang",
            right: "Dimasukkan oleh pengguna menerusi dua komponen JTextField berasingan",
          },
          {
            id: "p3",
            left: "Butang 'JUMLAH'",
            right: "Komponen JButton yang mendarab kuantiti dengan harga setiap barang lalu mencampurkan hasilnya",
          },
          {
            id: "p4",
            left: "Butang 'RESET'",
            right: "Komponen JButton yang mengosongkan semua ruang input dan paparan harga",
          },
        ],
        explanation:
          "Reka bentuk GUI memisahkan paparan tajuk/label (`JLabel`), kemasukan data boleh ubah (`JTextField`), dan pencetus pengiraan atau set semula (`JButton`).",
      },
      {
        id: "f4-1.7.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah ciri utama **Antara Muka Bergrafik Pengguna** (*Graphical User Interface*, GUI) pada aplikasi komputer dan telefon pintar?",
        options: [
          {
            id: "a",
            text: "Pengguna berinteraksi secara visual menggunakan penunjuk, ikon, butang dan kotak teks",
          },
          {
            id: "b",
            text: "Memaksa pengguna menghafal dan menaip semua arahan baris perintah tanpa sebarang ikon visual",
          },
          {
            id: "c",
            text: "Menghapuskan keperluan menulis kod atur cara di sebalik butang aplikasi",
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "d",
            text: "Hanya boleh dijalankan tanpa sistem pengoperasian dan tanpa tetikus atau skrin sentuh",
          },
        ],
        answer: "a",
        explanation:
          "GUI memudahkan interaksi pengguna dengan sistem melalui elemen visual seperti penunjuk, ikon grafik, tetingkap `JFrame`, `JButton` dan `JTextField`.",
      },
      {
        id: "f4-1.7.2-q07",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Mengapakah kod `double jejari = txtJejari.getText();` menghasilkan ralat kompilasi apabila membaca input daripada komponen `JTextField`?",
        options: [
          {
            id: "a",
            text: "getText() memulangkan String, jadi ia perlu ditukar dengan Double.parseDouble() dahulu",
          },
          {
            id: "b",
            text: "Komponen JTextField hanya boleh memaparkan imej dan tidak boleh menerima input pengguna",
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "c",
            text: "Pemboleh ubah jejari tidak dibenarkan menggunakan jenis data double dalam Java NetBeans",
          },
          {
            id: "d",
            text: "Kaedah getText() hanya wujud pada komponen System.exit(0)",
            misconception: "mc-f4-1c-gui-component-role",
          },
        ],
        answer: "a",
        explanation:
          "Semua teks yang diambil daripada `JTextField` menggunakan `.getText()` berjenis `String`. Untuk melakukan operasi aritmetik perpuluhan, ia mesti ditukar dahulu, contohnya `Double.parseDouble(txtJejari.getText())`.",
      },
      {
        id: "f4-1.7.2-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara penyataan kod Java berikut, yang manakah betul untuk mengosongkan semula kandungan kotak teks `kotakTeks1` apabila butang **Reset** diklik?",
        options: [
          { id: "a", text: 'kotakTeks1.setText("");' },
          {
            id: "b",
            text: 'kotakTeks1.getText("");',
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "c",
            text: "System.exit(kotakTeks1);",
            misconception: "mc-f4-1c-gui-component-role",
          },
          { id: "d", text: "kotakTeks1 = 0;" },
        ],
        answer: "a",
        explanation:
          "Kaedah `.setText(\"\")` menggantikan kandungan `JTextField` dengan rentetan kosong, sekali gus mengosongkan ruang input untuk kegunaan baharu.",
      },
      {
        id: "f4-1.7.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam pembinaan antara muka aplikasi mengira luas bulatan menggunakan *Swing Controls* Java NetBeans (Rajah 1.75), komponen manakah yang digunakan khusus untuk menyediakan tiga pilihan tindakan **Kira**, **Reset** dan **Keluar**?",
        options: [
          { id: "a", text: "jButton (Button)" },
          {
            id: "b",
            text: "jLabel (Label)",
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "c",
            text: "jTextField (TextField)",
            misconception: "mc-f4-1c-gui-component-role",
          },
          { id: "d", text: "Border" },
        ],
        answer: "a",
        explanation:
          "Buku teks menyatakan dengan jelas: fungsi `jButton` adalah untuk menyediakan tiga pilihan tindakan iaitu `Kira`, `Reset` dan `Keluar`, `jLabel` untuk melabel/memaparkan output, dan `jTextField` untuk menginput data.",
      },
      {
        id: "f4-1.7.2-q10",
        kind: "mcq",
        skill: "debug",
        prompt:
          "Seorang murid membina aplet mengira luas segi tiga dengan formula luas = ½ × lebar × tinggi, tetapi menulis kod `double luas = (1 / 2) * lebar * tinggi;` sehingga output sentiasa memaparkan `0.0`. Mengapakah ralat logik ini berlaku?",
        options: [
          {
            id: "a",
            text: "Pembahagian integer 1 / 2 menghasilkan 0; ia patut ditulis 1.0 / 2 atau 0.5",
          },
          {
            id: "b",
            text: "Pemboleh ubah lebar dan tinggi tidak boleh didarabkan di dalam acara JButton",
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "c",
            text: "Java NetBeans hanya membenarkan pengiraan luas menggunakan integer tanpa titik perpuluhan",
          },
          {
            id: "d",
            text: "Butang Kira perlu digantikan dengan komponen JLabel untuk menjalankan pendaraban",
            misconception: "mc-f4-1c-gui-component-role",
          },
        ],
        answer: "a",
        explanation:
          "Apabila kedua-dua pengangka `1` dan penyebut `2` ditulis sebagai integer, `1 / 2` dinilai sebagai `0` sebelum didarabkan dengan `lebar * tinggi`, menjadikan hasil akhir sentiasa `0.0` (ralat logik). Tulis `(1.0 / 2) * lebar * tinggi` atau `0.5 * lebar * tinggi`.",
      },
      {
        id: "f4-1.7.2-q11",
        kind: "match",
        skill: "apply",
        prompt: "Alia membina aplikasi menukar ukuran kaki kepada meter dalam Java NetBeans. Padankan setiap bahagian antara muka dengan komponennya.",
        pairs: [
          { id: "p1", left: "Teks \"Panjang (kaki)\" yang tidak boleh ditaip", right: "jLabel", misconception: "mc-f4-1c-gui-component-role" },
          { id: "p2", left: "Kotak untuk menaip nilai panjang", right: "jTextField", misconception: "mc-f4-1c-gui-component-role" },
          { id: "p3", left: "Pilihan \"Tukar\" yang diklik oleh pengguna", right: "jButton", misconception: "mc-f4-1c-gui-component-role" },
          { id: "p4", left: "Bingkai kosong tempat semua komponen disusun", right: "jFrame" },
        ],
        explanation: "`jLabel` melabel dan memaparkan teks, `jTextField` menerima input, dan `jButton` menyediakan pilihan untuk diklik. Semuanya disusun di atas `jFrame`.",
      },
      {
        id: "f4-1.7.2-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Aplikasi mengira luas segi tiga menggunakan formula ½ × lebar × tinggi. Pengguna memilih segi tiga lalu memasukkan lebar 6 dan tinggi 4. Apakah **output** aplikasi ini?",
        options: [
          { id: "a", text: "Luas 24" },
          { id: "b", text: "Luas 12" },
          { id: "c", text: "Lebar 6 dan tinggi 4", misconception: "mc-f4-1a-ipo-confused" },
          { id: "d", text: "Pilihan objek segi tiga", misconception: "mc-f4-1a-ipo-confused" },
        ],
        answer: "b",
        explanation: "Pilihan objek, lebar dan tinggi ialah input. Prosesnya ialah ½ × 6 × 4, jadi output yang dipaparkan ialah luas 12.",
      },
      {
        id: "f4-1.7.2-q13",
        kind: "mcq",
        skill: "debug",
        prompt: "Aplikasi luas bulatan memberikan output yang salah. Kavita telah membaiki formulanya. Apakah yang perlu dibuat **selepas** itu?",
        options: [
          { id: "a", text: "Menyerahkan aplikasi terus kepada pengguna" },
          { id: "b", text: "Menulis semula pseudokod dari mula" },
          { id: "c", text: "Menguji semula aplikasi dengan memasukkan input" },
          { id: "d", text: "Membuang semua komponen `jButton`" },
        ],
        answer: "c",
        explanation: "Selepas ralat dibaiki, sistem perlu diuji semula untuk memastikan atur cara bebas ralat. Pembaikan boleh menimbulkan ralat yang baharu.",
      },
      {
        id: "f4-1.7.2-q14",
        kind: "match",
        skill: "apply",
        prompt: "Siti membina aplikasi mengira markah kuiz. Padankan setiap aktiviti Siti dengan langkah penciptaan aplikasi yang betul.",
        pairs: [
          { id: "p1", left: "Menyenaraikan data markah yang diperlukan", right: "Menganalisis masalah", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "p2", left: "Melakar carta alir selepas menulis pseudokod", right: "Mereka bentuk penyelesaian", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "p3", left: "Membina `jFrame` dan menulis kod dalam NetBeans", right: "Melaksanakan penyelesaian", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "p4", left: "Memasukkan markah contoh dan menyemak hasilnya", right: "Menguji dan menyah ralat", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "p5", left: "Mengumpulkan catatan bagi semua fasa", right: "Mendokumentasi", misconception: "mc-f4-1c-sdlc-phase-order" },
        ],
        explanation: "Penciptaan aplikasi mengikut fasa Model Air Terjun: analisis, reka bentuk, pelaksanaan, pengujian dan dokumentasi. Setiap aktiviti menunjukkan fasa yang sedang dijalankan.",
      },
      {
        id: "f4-1.7.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Antara situasi berikut, yang manakah menunjukkan penggunaan **antara muka bergrafik pengguna (GUI)**?",
        options: [
          { id: "a", text: "Danish menaip satu baris arahan teks untuk membuka fail" },
          { id: "b", text: "Danish menyentuh ikon kamera pada skrin telefonnya untuk mengambil gambar" },
          { id: "c", text: "Danish membaca pseudokod yang dicetak di atas kertas" },
          { id: "d", text: "Danish menulis algoritma di dalam buku nota" },
        ],
        answer: "b",
        explanation: "GUI membolehkan pengguna berinteraksi dengan sistem melalui penunjuk dan ikon yang bersifat visual. Menaip arahan teks tidak menggunakan ikon.",
      },
      {
        id: "f4-1.7.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah yang perlu didokumentasikan setelah aplikasi mencari luas objek siap dibina?",
        options: [
          { id: "a", text: "Setiap fasa penciptaan aplikasi" },
          { id: "b", text: "Fasa pengujian aplikasi sahaja" },
          { id: "c", text: "Kod bagi butang Keluar sahaja" },
          { id: "d", text: "Gambar antara muka yang terakhir sahaja" },
        ],
        answer: "a",
        explanation: "Dokumentasi meliputi semua fasa, bermula daripada analisis masalah sehingga pengujian. Dengan ini, orang lain dapat memahami cara aplikasi dibina.",
      },
      {
        id: "f4-1.7.2-q17",
        kind: "match",
        skill: "analyse",
        prompt: "Padankan setiap baris pseudokod aplikasi luas segi tiga dengan peranannya.",
        pairs: [
          { id: "p1", left: "Jika pilih segi tiga, papar borang segi tiga", right: "Membuat pilihan berdasarkan syarat" },
          { id: "p2", left: "Input lebar dan tinggi", right: "Menerima data daripada pengguna", misconception: "mc-f4-1a-ipo-confused" },
          { id: "p3", left: "Luas = ½ × lebar × tinggi", right: "Mengira hasil dengan formula", misconception: "mc-f4-1a-ipo-confused" },
          { id: "p4", left: "Papar luas", right: "Menunjukkan output kepada pengguna", misconception: "mc-f4-1a-ipo-confused" },
        ],
        explanation: "Pseudokod ini membuat pilihan dahulu, kemudian menerima input, memprosesnya dengan formula dan memaparkan output.",
      },
    ],
  },

  // =========================================================================
  // 1.7 Boss: Cabaran Penguasaan 1.7 — Pembangunan Aplikasi
  // =========================================================================
  {
    id: "f4-1.7",
    code: "1.7",
    title: "Cabaran Penguasaan 1.7: Pembangunan Aplikasi",
    titleMs: "Cabaran Penguasaan 1.7: Pembangunan Aplikasi",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai keseluruhan proses pembangunan aplikasi merangkumi kelima-lima fasa SDLC Model Air Terjun, analisis IPO, pengujian, dokumentasi serta pembinaan aplikasi GUI Java NetBeans.",
    draw: 9,
    items: [
      {
        id: "f4-1.7-b01",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun langkah pseudokod aplikasi antara muka memilih dan mengira luas segi tiga (Langkah 2 Subtopik 1.7.2) mengikut urutan logik yang betul.",
        steps: [
          { id: "s1", text: "Mula" },
          { id: "s2", text: 'Paparkan "Sila buat pilihan anda" serta senarai 3 objek dan baca pilihan pengguna' },
          { id: "s3", text: "Jika pilihan ialah segi tiga, paparkan borang mengira luas segi tiga" },
          { id: "s4", text: "Baca input lebar dan tinggi daripada pengguna" },
          { id: "s5", text: "Kira luas = 0.5 * lebar * tinggi dan paparkan nilai luas" },
          { id: "s6", text: "Tamat" },
        ],
        misconception: "mc-f4-1c-sdlc-phase-order",
        explanation:
          "Algoritma bermula dengan memaparkan menu pilihan objek, membuka borang objek yang dipilih (segi tiga), membaca input lebar serta tinggi, mengira luas dan memaparkan hasilnya sebelum tamat.",
      },
      {
        id: "f4-1.7-b02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris kod di dalam acara klik butang **Kira** (`btnKiraActionPerformed`) untuk membaca lebar dan tinggi daripada `JTextField`, mengira luas segi empat tepat, dan memaparkan jawapan pada `lblLuas`.",
        steps: [
          { id: "s1", text: "double lebar = Double.parseDouble(txtLebar.getText());\ndouble tinggi = Double.parseDouble(txtTinggi.getText());" },
          { id: "s3", text: "double luas = lebar * tinggi;" },
          { id: "s4", text: 'lblLuas.setText("Luas: " + luas);' },
        ],
        misconception: "mc-f4-1c-gui-component-role",
        explanation:
          "Input teks daripada `txtLebar` dan `txtTinggi` mesti dibaca serta ditukar kepada `double` terlebih dahulu, kemudian didarabkan untuk memperoleh `luas`, dan akhirnya dipaparkan pada `lblLuas`.",
      },
      {
        id: "f4-1.7-b03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap kategori ralat atau semakan dalam Jadual 1.23 (Senarai Semak Pengiraan Gaji Staf) dengan contoh item semakannya.",
        pairs: [
          {
            id: "p1",
            left: "Ralat Sintaks",
            right: "Penggunaan objek atau aksara yang tidak dikenali serta pengisytiharan jenis data",
          },
          {
            id: "p2",
            left: "Ralat Masa Larian",
            right: "Input bilangan jam atau kadar sejam yang menyebabkan program terhenti semasa dijalankan",
          },
          {
            id: "p3",
            left: "Ralat Logik",
            right: "Menyemak sama ada output gaji staf sepadan dengan formula pengiraan sebenar",
          },
          {
            id: "p4",
            left: "Skrip Ujian",
            right: "Ditulis untuk mengautomasikan pengujian modul sistem yang perlu diulang berkali-kali",
          },
        ],
        explanation:
          "Senarai semak fasa Uji dan Nyah Ralat memastikan kod bebas daripada ralat sintaks, ralat masa larian dan ralat logik, manakala skrip ujian mengautomasikan ujian berulang.",
      },
      {
        id: "f4-1.7-b04",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap artefak atau hasil kerja pembangunan aplikasi berikut dengan fasa SDLC Model Air Terjun yang menghasilkannya.",
        pairs: [
          {
            id: "p1",
            left: "Penyataan masalah dan Carta Analisis IPO",
            right: "Fasa Analisis Masalah",
          },
          {
            id: "p2",
            left: "Pseudokod, carta alir dan lakaran antara muka GUI",
            right: "Fasa Reka Bentuk Penyelesaian",
          },
          {
            id: "p3",
            left: "Kod sumber Java dan fail boleh laksana (executable)",
            right: "Fasa Pelaksanaan Penyelesaian",
          },
          {
            id: "p4",
            left: "Log semakan ralat dan keputusan Ujian Penerimaan",
            right: "Fasa Uji dan Nyah Ralat",
          },
        ],
        explanation:
          "Setiap fasa SDLC menghasilkan output khusus yang menjadi rujukan dan input kepada fasa yang berikutnya.",
      },
      {
        id: "f4-1.7-b05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bagi projek aplikasi **Mengira BMI (Indeks Jisim Badan)**, asingkan setiap item berikut ke dalam komponen **Input**, **Proses** atau **Output** dalam Carta Analisis IPO.",
        buckets: [
          { id: "input", label: "Input" },
          { id: "proses", label: "Proses" },
          { id: "output", label: "Output" },
        ],
        cards: [
          { id: "c1", text: "Berat badan pengguna (kg)", bucket: "input" },
          { id: "c2", text: "Tinggi pengguna (m)", bucket: "input" },
          {
            id: "c3",
            text: "Hitung nilai BMI = berat / (tinggi * tinggi)",
            bucket: "proses",
          },
          {
            id: "c4",
            text: "Tentukan kategori BMI menggunakan struktur kawalan pilihan if-else",
            bucket: "proses",
          },
          { id: "c5", text: "Nilai bacaan BMI", bucket: "output" },
          {
            id: "c6",
            text: "Keputusan status kesihatan (Kurang berat / Normal / Lebih berat / Obesiti)",
            bucket: "output",
          },
        ],
        explanation:
          "Carta IPO mengasingkan data mentah yang dimasukkan pengguna (berat dan tinggi), langkah pengiraan/pemilihan (formula BMI dan semakan julat), serta maklumat yang dipaparkan (bacaan dan kategori BMI).",
      },
      {
        id: "f4-1.7-b06",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA tujuan utama pelaksanaan **Fasa Uji dan Nyah Ralat** dalam Kitaran Hayat Pembangunan Sistem (SDLC).",
        options: [
          { id: "a", text: "Memastikan semua keperluan pengguna dipenuhi dan pengekodan berfungsi seperti dikehendaki" },
          { id: "b", text: "Memastikan semua modul boleh berfungsi apabila digabungkan" },
          { id: "c", text: "Mendapatkan maklum balas pengguna untuk pembetulan serta penambahbaikan" },
          { id: "d", text: "Menyimpan keputusan ujian sebagai bukti penyempurnaan pembangunan sistem" },
          {
            id: "e",
            text: "Mengelakkan pasukan projek daripada menyediakan sebarang dokumentasi sistem",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Subtopik 1.7.1.4 menyenaraikan tujuan pengujian: memastikan keperluan & kod berfungsi, menguji gabungan modul, mendapatkan maklum balas pengguna, mengesan ralat tercicir, membantu dokumentasi dan menyimpan bukti penyempurnaan.",
      },
      {
        id: "f4-1.7-b07",
        kind: "multi",
        skill: "recall",
        prompt:
          "Pilih SEMUA item yang tergolong sebagai kandungan penting dalam **Fasa Dokumentasi** bagi projek aplikasi mengira gaji staf dalam buku teks.",
        options: [
          { id: "a", text: "Komen penerangan (//) di dalam baris kod atur cara" },
          { id: "b", text: "Carta Gantt yang menunjukkan senarai aktiviti dan tarikh pembangunan" },
          { id: "c", text: "Jadual kamus pemboleh ubah, laporan pengujian serta carta alir dan carta IPO" },
          { id: "d", text: "Dokumentasi API (input, output dan interaksi komponen)" },
          {
            id: "e",
            text: "Memadamkan semua kod sumber supaya hanya fail boleh laksana disimpan",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Subtopik 1.7.1.5 menunjukkan empat contoh utama dokumentasi aplikasi gaji staf: komen kod atur cara, Carta Gantt, jadual pengujian/pemboleh ubah, dan jadual API bersama carta IPO/carta alir.",
      },
      {
        id: "f4-1.7-b08",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kod pengendalian peristiwa butang **Kira** di bawah sepatutnya menambah dua integer daripada kotak teks `txtNom1` dan `txtNom2` lalu memaparkan hasilnya pada `lblHasil`, tetapi gagal dikompil pada satu baris. Tekan baris yang mengandungi ralat tersebut.",
        lines: [
          "private void btnKiraActionPerformed(java.awt.event.ActionEvent evt) {",
          "    int nom1 = Integer.parseInt(txtNom1.getText());",
          "    int nom2 = Integer.parseInt(txtNom2.getText());",
          "    int jawapan = nom1 + nom2;",
          "    lblHasil.getText(String.valueOf(jawapan));",
          "}",
        ],
        answer: 4,
        lineTraps: {
          "1": "mc-f4-1c-gui-component-role",
          "3": "mc-f4-1c-gui-component-role",
        },
        explanation:
          "Pada baris 5, kaedah `.getText()` digunakan untuk membaca teks tanpa menerima argumen. Untuk memaparkan jawapan pada komponen `JLabel`, kaedah yang betul ialah `lblHasil.setText(String.valueOf(jawapan));`.",
      },
      {
        id: "f4-1.7-b09",
        kind: "input",
        skill: "trace",
        inputMode: "numeric",
        prompt:
          "Rujuk jadual ujian dokumentasi API aplikasi gaji staf: jika pengguna memasukkan `bilJam = 20` dan `kadarsj = 25.0` ke dalam atur cara di bawah, apakah nilai berangka `gajistaf` yang dipaparkan selepas perkataan `RM`?",
        code: "int bilJam = 20;\ndouble kadarsj = 25.0;\ndouble gajistaf = kadarsj * bilJam;\nSystem.out.println(\"Gaji anda ialah RM\" + gajistaf);",
        placeholder: "Taip nilai berangka...",
        accept: ["500.0", "500", "500.00"],
        traps: [
          { answer: "45.0", misconception: "mc-f4-1a-wrong-operator" },
          { answer: "45", misconception: "mc-f4-1a-wrong-operator" },
        ],
        explanation:
          "Kerana `kadarsj` dan `gajistaf` berjenis `double`, pendaraban `25.0 * 20` menghasilkan nilai perpuluhan `500.0`, lalu dipaparkan sebagai `Gaji anda ialah RM500.0`. Jawapan `45` diperoleh jika kedua-dua nilai ditambah dan bukannya didarab.",
      },
      {
        id: "f4-1.7-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam Fasa Pelaksanaan Penyelesaian, apakah maksud proses **pengkompilan** (*compilation*)?",
        options: [
          {
            id: "a",
            text: "Proses menukarkan kod sumber kepada kod boleh laksana (executable)",
          },
          {
            id: "b",
            text: "Proses menemu bual pengguna untuk mengenal pasti penyataan masalah",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Proses melakar kedudukan butang dan kotak teks pada kertas A4",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "d",
            text: "Proses menyusun jadual tarikh akhir projek di dalam Carta Gantt",
          },
        ],
        answer: "a",
        explanation:
          "Pengekodan menukarkan spesifikasi reka bentuk kepada kod sumber (seperti `.java`), manakala pengkompilan menukarkan kod sumber tersebut kepada kod boleh laksana yang dapat dijalankan oleh komputer.",
      },
      {
        id: "f4-1.7-b11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Selain Model Air Terjun, buku teks turut menyenaraikan beberapa metodologi SDLC yang lain. Apakah yang dimaksudkan dengan **Model Hibrid**?",
        options: [
          {
            id: "a",
            text: "Kombinasi yang menggabungkan ciri-ciri daripada beberapa model pembangunan sistem",
          },
          {
            id: "b",
            text: "Model pembangunan yang langsung tidak memerlukan sebarang dokumentasi atau pengujian",
            misconception: "mc-f4-1c-sdlc-phase-order",
          },
          {
            id: "c",
            text: "Komponen Swing Controls khas untuk memaparkan imej latar belakang pada JFrame",
            misconception: "mc-f4-1c-gui-component-role",
          },
          {
            id: "d",
            text: "Sejenis ralat masa larian apabila dua tatasusunan digabungkan dalam satu gelung",
          },
        ],
        answer: "a",
        explanation:
          "Antara metodologi SDLC ialah Model Air Terjun, RAD, Lelaran, Lingkaran dan Tangkas (Agile); Model Hibrid pula ialah kombinasi beberapa model mengikut kesesuaian projek.",
      },
      {
        id: "f4-1.7-b12",
        kind: "multi",
        skill: "recall",
        prompt: "Pilih SEMUA nama yang merupakan metodologi umum bagi SDLC.",
        options: [
          { id: "a", text: "Model air terjun" },
          { id: "b", text: "Model carta alir" },
          { id: "c", text: "Model lingkaran (Spiral)" },
          { id: "d", text: "Model RAD" },
          { id: "e", text: "Model senarai semak" },
          { id: "f", text: "Model tangkas (Agile)" },
        ],
        answer: ["a", "c", "d", "f"],
        explanation: "Metodologi SDLC ialah model air terjun, RAD, lelaran, lingkaran dan tangkas. Carta alir dan senarai semak ialah alat yang digunakan di dalam fasa, bukan model pembangunan.",
      },
      {
        id: "f4-1.7-b13",
        kind: "sort",
        skill: "analyse",
        prompt: "Pelan rahsia sebuah sistem perpustakaan tercampur. Asingkan setiap catatan kepada reka bentuk logikal atau fizikal.",
        buckets: [
          { id: "log", label: "Reka bentuk logikal" },
          { id: "fiz", label: "Reka bentuk fizikal" },
        ],
        cards: [
          { id: "c1", text: "Spesifikasi abstrak sistem", bucket: "log" },
          { id: "c2", text: "Perkara yang akan dilakukan oleh sistem", bucket: "log" },
          { id: "c3", text: "Input, output dan proses", bucket: "log" },
          { id: "c4", text: "Spesifikasi sebenar sistem", bucket: "fiz" },
          { id: "c5", text: "Perkakasan yang akan digunakan", bucket: "fiz" },
          { id: "c6", text: "Tatacara menggunakan sistem", bucket: "fiz" },
        ],
        explanation: "Reka bentuk logikal menerangkan sistem secara abstrak, iaitu apa yang dilakukannya. Reka bentuk fizikal ialah spesifikasi sebenar seperti perkakasan dan tatacara.",
      },
      {
        id: "f4-1.7-b14",
        kind: "match",
        skill: "understand",
        prompt: "Empat hasil kerja projek terjatuh dari fail. Padankan setiap hasil kerja dengan keterangannya.",
        pairs: [
          { id: "p1", left: "Pseudokod", right: "Langkah penyelesaian dalam bahasa pertuturan" },
          { id: "p2", left: "Carta alir", right: "Langkah penyelesaian dalam bentuk grafik" },
          { id: "p3", left: "Kod sumber", right: "Hasil pengekodan dalam bahasa seperti Java" },
          { id: "p4", left: "Kod boleh laksana", right: "Hasil proses pengkompilan" },
        ],
        explanation: "Pseudokod dan carta alir dihasilkan semasa reka bentuk. Pengekodan menghasilkan kod sumber, dan pengkompilan menukarnya kepada kod boleh laksana.",
      },
      {
        id: "f4-1.7-b15",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara gaji staf ini dapat dijalankan tetapi memaparkan RM20.5, sedangkan gaji sebenar ialah RM100. Tekan baris yang mengandungi ralat logik.",
        lines: [
          "int bilJam = 8;",
          "double gajistaf, kadarsj;",
          "kadarsj = 12.5;",
          "gajistaf = kadarsj + bilJam;",
          "System.out.println(\"Gaji anda ialah RM\" + gajistaf);",
        ],
        answer: 3,
        explanation: "Gaji ialah kadar sejam **didarab** dengan bilangan jam, iaitu 12.5 × 8 = 100. Penggunaan `+` tidak menghentikan atur cara, tetapi memberikan output yang salah.",
      },
      {
        id: "f4-1.7-b16",
        kind: "input",
        skill: "apply",
        prompt: "Kadar sejam: RM12.50 untuk 1 hingga 3 tahun bekerja, RM14.00 untuk 4 hingga 6 tahun, dan RM16.00 untuk 7 tahun ke atas. Puan Rosnah telah bekerja 5 tahun dan bekerja 10 jam minggu ini. Berapakah gajinya (RM)?",
        accept: ["140", "140.00", "RM140", "RM140.00"],
        inputMode: "numeric",
        placeholder: "Taip jumlah dalam RM",
        explanation: "Tempoh 5 tahun berada dalam julat 4 hingga 6 tahun, jadi kadarnya RM14.00 sejam. Gaji ialah 14.00 × 10 = RM140.",
      },
      {
        id: "f4-1.7-b17",
        kind: "order",
        skill: "apply",
        prompt: "Alat pengesan ralat berbunyi. Susun tindakan pengatur cara daripada menjalankan ujian sehingga ralat selesai.",
        steps: [
          { id: "s1", text: "Masukkan input ujian ke dalam atur cara" },
          { id: "s2", text: "Semak output dan dapati ralat" },
          { id: "s3", text: "Rujuk log yang dipaparkan" },
          { id: "s4", text: "Betulkan kod yang menyebabkan ralat" },
          { id: "s5", text: "Uji semula atur cara itu" },
        ],
        explanation: "Ralat ditemui dengan membandingkan output, kemudian log membantu pengatur cara mencari dan membetulkannya. Atur cara diuji semula untuk memastikan ralat benar-benar hilang.",
      },
      {
        id: "f4-1.7-b18",
        kind: "mcq",
        skill: "apply",
        prompt: "Pasukan projek sering lewat kerana ahli tidak tahu bila setiap aktiviti mesti siap. Dokumen manakah yang patut mereka rujuk?",
        options: [
          { id: "a", text: "Carta IPO" },
          { id: "b", text: "Carta alir" },
          { id: "c", text: "Skrip ujian" },
          { id: "d", text: "Carta Gantt" },
        ],
        answer: "d",
        explanation: "Carta Gantt menyenaraikan aktiviti dan menetapkan tarikh akhir bagi setiap peringkat. Carta IPO dan carta alir pula menerangkan penyelesaian masalah, bukan jadual masa.",
      },
      {
        id: "f4-1.7-b19",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA ciri yang betul tentang Model Air Terjun.",
        options: [
          { id: "a", text: "Semua fasa dijalankan serentak", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "b", text: "Satu fasa disiapkan sebelum fasa berikutnya" },
          { id: "c", text: "Projek tidak boleh berpatah balik ke fasa terdahulu" },
          { id: "d", text: "Pengujian dibuat sebelum masalah dianalisis", misconception: "mc-f4-1c-sdlc-phase-order" },
          { id: "e", text: "Merupakan model terawal dan mudah difahami" },
        ],
        answer: ["b", "c", "e"],
        explanation: "Model Air Terjun bergerak satu fasa demi satu fasa seperti air yang mengalir ke bawah. Ia model terawal, mudah difahami dan mudah diuruskan.",
      },
    ],
  },
];

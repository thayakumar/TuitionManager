import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f2-32-jujukan": "Tersalah tertib aliran linear dalam struktur kawalan jujukan — Murid melakukan pengiraan atau cetakan output sebelum pemboleh ubah input diterima dan diisytiharkan mengikut aliran atas ke bawah.",
  "mc-f2-32-pilihan": "Tersalah guna sintaks if, elif, else, titik bertindih (:) atau inden blok — Murid menggunakan 'else if' bukannya 'elif', meletakkan syarat pada pernyataan 'else', tertinggal titik bertindih (:), atau gagal menjejak cabang pertama yang bernilai True.",
  "mc-f2-32-bersarang": "Keliru paras inden dan aliran syarat dalam pilihan bersarang Python — Murid tersilap menjajarkan inden blok 'if' dalaman sehingga pernyataan dilaksanakan pada cabang luar yang salah.",
  "mc-f2-32-ulangan": "Tersalah kira batas fungsi range() atau syarat lelaran gelung for/while — Murid menyangka nilai henti kedua dalam range(mula, tamat) turut disertakan, terlupa range(n) bermula daripada 0, atau gagal mengemas kini pembilang dalam gelung while.",
  "mc-f2-32-nyahpepijat": "Gagal mengesan pepijat gelung tak terhingga, inden else atau susunan syarat julat — Murid tidak menyedari ketiadaan kemas kini pembilang menghasilkan gelung tak terhingga, atau menyemak syarat julat rendah (> 500) sebelum syarat julat tinggi (> 800).",
  "mc-f2-32-gabungan": "Tersilap menggabungkan struktur kawalan pilihan di dalam gelung ulangan — Murid meletakkan syarat penamatan atau pengumpukan bendera boolean (seperti teka = False) di luar blok pilihan yang sepatutnya."
};

export const checkpoints: Checkpoint[] = [
  {
    "id": "f2-3.2.1-i",
    "code": "3.2.1(i)",
    "title": "Struktur Kawalan Jujukan Python",
    "titleMs": "Struktur Kawalan Jujukan Python",
    "game": "parsons",
    "objective": "Menghasilkan atur cara Python yang melibatkan struktur kawalan jujukan secara linear dari atas ke bawah.",
    "draw": 8,
    "items": [
      {
        "id": "f2-3.2.1-i-q01",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python berikut mengikut struktur kawalan jujukan untuk mengira luas permukaan bulatan (Luas = π × j²) seperti aktiviti halaman 127 buku teks.",
        "steps": [
          {
            "id": "s1",
            "text": "pi = 3.142"
          },
          {
            "id": "s2",
            "text": "j = float(input(\"Masukkan ukuran jejari bulatan (m): \"))"
          },
          {
            "id": "s3",
            "text": "luas = pi * (j ** 2)"
          },
          {
            "id": "s4",
            "text": "print(\"Luas permukaan bulatan ialah\", round(luas, 2), \"m persegi\")"
          }
        ],
        "altOrders": [["s2", "s1", "s3", "s4"]],
        "misconception": "mc-f2-32-jujukan",
        "explanation": "Secara jujukan: tetapkan pemalar `pi` dan terima input jejari `j` (kedua-dua baris ini boleh ditukar tempat), kira `luas`, dan akhirnya cetak hasil yang dibundarkan."
      },
      {
        "id": "f2-3.2.1-i-q02",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python untuk menukar suhu darjah Celsius kepada Fahrenheit menggunakan rumus F = (C × 1.8) + 32.",
        "steps": [
          {
            "id": "s1",
            "text": "celsius = float(input(\"Masukkan suhu dalam Celsius: \"))"
          },
          {
            "id": "s2",
            "text": "fahrenheit = (celsius * 1.8) + 32"
          },
          {
            "id": "s3",
            "text": "fahrenheit_bundar = round(fahrenheit, 1)"
          },
          {
            "id": "s4",
            "text": "print(\"Suhu dalam Fahrenheit ialah\", fahrenheit_bundar)"
          }
        ],
        "misconception": "mc-f2-32-jujukan",
        "explanation": "Setiap baris dilaksanakan mengikut tertib satu aliran linear: input `celsius` → kira `fahrenheit` → bundar → cetak."
      },
      {
        "id": "f2-3.2.1-i-q03",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python untuk mengira jumlah dan purata markah bagi dua ujian bulanan.",
        "steps": [
          {
            "id": "s1",
            "text": "ujian1 = int(input(\"Masukkan markah Ujian 1: \"))"
          },
          {
            "id": "s2",
            "text": "ujian2 = int(input(\"Masukkan markah Ujian 2: \"))"
          },
          {
            "id": "s3",
            "text": "jumlah = ujian1 + ujian2"
          },
          {
            "id": "s4",
            "text": "purata = jumlah / 2"
          },
          {
            "id": "s5",
            "text": "print(\"Jumlah:\", jumlah, \"Purata:\", purata)"
          }
        ],
        "altOrders": [["s2", "s1", "s3", "s4", "s5"]],
        "misconception": "mc-f2-32-jujukan",
        "explanation": "Kedua-dua markah perlu dibaca terlebih dahulu (dalam mana-mana urutan), diikuti pengiraan `jumlah`, pengiraan `purata`, dan paparan output."
      },
      {
        "id": "f2-3.2.1-i-q04",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python untuk mengira baki wang pelanggan selepas membeli beberapa batang pen berharga RM2.50 sebatang.",
        "steps": [
          {
            "id": "s1",
            "text": "harga_sebatang = 2.50"
          },
          {
            "id": "s2",
            "text": "kuantiti = int(input(\"Masukkan bilangan pen: \"))"
          },
          {
            "id": "s3",
            "text": "wang_tunai = float(input(\"Masukkan wang dibayar: RM \"))"
          },
          {
            "id": "s4",
            "text": "baki = wang_tunai - (harga_sebatang * kuantiti)"
          },
          {
            "id": "s5",
            "text": "print(\"Baki wang anda: RM\", round(baki, 2))"
          }
        ],
        "altOrders": [["s1", "s3", "s2", "s4", "s5"], ["s2", "s1", "s3", "s4", "s5"], ["s2", "s3", "s1", "s4", "s5"], ["s3", "s1", "s2", "s4", "s5"], ["s3", "s2", "s1", "s4", "s5"]],
        "misconception": "mc-f2-32-jujukan",
        "explanation": "Harga seunit, kuantiti dan wang tunai mesti diperoleh (dalam mana-mana urutan) sebelum formula baki dikira dan dicetak."
      },
      {
        "id": "f2-3.2.1-i-q05",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python untuk menukar tempoh masa dalam minit kepada jam penuh dan baki minit.",
        "steps": [
          {
            "id": "s1",
            "text": "jumlah_minit = int(input(\"Masukkan jumlah minit: \"))"
          },
          {
            "id": "s2",
            "text": "jam = jumlah_minit // 60"
          },
          {
            "id": "s3",
            "text": "baki_minit = jumlah_minit % 60"
          },
          {
            "id": "s4",
            "text": "print(jam, \"jam dan\", baki_minit, \"minit\")"
          }
        ],
        "altOrders": [["s1", "s3", "s2", "s4"]],
        "misconception": "mc-f2-32-jujukan",
        "explanation": "Input `jumlah_minit` diterima dahulu, kemudian `// 60` mendapatkan jam penuh dan `% 60` mendapatkan baki minit (kedua-dua pengiraan ini boleh ditukar tempat) sebelum dicetak."
      },
      {
        "id": "f2-3.2.1-i-q06",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bagaimanakah struktur kawalan jujukan melaksanakan pernyataan kod dalam sesebuah atur cara?",
        "options": [
          {
            "id": "a",
            "text": "Melaksanakan arahan baris demi baris dari atas ke bawah"
          },
          {
            "id": "b",
            "text": "Melompat secara rawak antara baris mengikut saiz nombor",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "Mengulang baris terakhir tanpa henti sehingga papan kekunci ditekan",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Melaksanakan baris terakhir terlebih dahulu sebelum baris pertama",
            "misconception": "mc-f2-32-jujukan"
          }
        ],
        "answer": "a",
        "explanation": "Merujuk halaman 122 buku teks, struktur kawalan jujukan melaksanakan arahan baris demi baris mengikut satu aliran linear dari atas ke bawah."
      },
      {
        "id": "f2-3.2.1-i-q07",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah yang berlaku jika baris `luas = panjang * lebar` diletakkan SEBELUM baris input `panjang` dan `lebar`?",
        "options": [
          {
            "id": "a",
            "text": "Ralat masa larian (`NameError`) kerana `panjang` belum ditakrifkan"
          },
          {
            "id": "b",
            "text": "Python melangkau baris itu dan mengira `luas` selepas input dibaca",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "Nilai `luas` ditetapkan kepada 0 secara lalai lalu output menjadi 0",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "d",
            "text": "Tiada kesan kerana Python menyusun semula baris secara automatik",
            "misconception": "mc-f2-32-jujukan"
          }
        ],
        "answer": "a",
        "explanation": "Oleh sebab Python membaca kod dari atas ke bawah, merujuk pemboleh ubah yang belum diisytiharkan pada baris atas mencetuskan `NameError`."
      },
      {
        "id": "f2-3.2.1-i-q08",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output akhir bagi atur cara jujukan berikut?\n\n```python\nx = 10\ny = x + 5\nx = 20\nprint(y)\n```",
        "options": [
          {
            "id": "a",
            "text": "15"
          },
          {
            "id": "b",
            "text": "25",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "20",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "d",
            "text": "35",
            "misconception": "mc-f2-32-jujukan"
          }
        ],
        "answer": "a",
        "explanation": "Semasa baris ke-2 dilaksanakan, nilai `x` ialah 10, maka `y = 15`. Perubahan `x = 20` pada baris ke-3 tidak mengubah nilai `y` yang telah dikira."
      },
      {
        "id": "f2-3.2.1-i-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Antara masalah berikut, yang manakah dapat diselesaikan sepenuhnya menggunakan **struktur kawalan jujukan sahaja** tanpa struktur pilihan atau ulangan?",
        "options": [
          {
            "id": "a",
            "text": "Menentukan gred A, B, C atau Gagal berdasarkan markah peperiksaan",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "b",
            "text": "Mengira isi padu silinder apabila jejari dan tinggi dimasukkan oleh pengguna"
          },
          {
            "id": "c",
            "text": "Meminta kata laluan berulang kali sehingga kata laluan betul dimasukkan",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Memilih kadar diskaun berbeza mengikut kategori ahli atau bukan ahli",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "b",
        "explanation": "Pengiraan terus menggunakan formula matematik tetap (input → proses → output) tidak memerlukan sebarang syarat bercabang atau gelung ulangan."
      },
      {
        "id": "f2-3.2.1-i-q10",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output bagi segmen kod jujukan berikut?\n\n```python\na = 6\nb = 4\na = a + b\nb = a - b\nprint(a, b)\n```",
        "options": [
          {
            "id": "a",
            "text": "10 6"
          },
          {
            "id": "b",
            "text": "10 2",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "6 4",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "d",
            "text": "4 6",
            "misconception": "mc-f2-32-jujukan"
          }
        ],
        "answer": "a",
        "explanation": "Baris ke-3 menjadikan `a = 6 + 4 = 10`. Baris ke-4 menggunakan nilai terkini `a = 10`, maka `b = 10 - 4 = 6`. Output ialah `10 6`."
      },
      {
        id: "f2-3.2.1-i-q11",
        kind: "order",
        skill: "understand",
        prompt: "Contoh 3.24 menyelesaikan masalah luas segi tiga dalam lima langkah. Susun langkah-langkah itu mengikut urutan yang betul.",
        steps: [
          { id: "s1", text: "Menulis pernyataan masalah" },
          { id: "s2", text: "Menulis algoritma" },
          { id: "s3", text: "Melukis carta alir" },
          { id: "s4", text: "Melakukan pengekodan" },
          { id: "s5", text: "Melihat contoh output" },
        ],
        explanation: "Masalah mesti difahami dahulu sebelum algoritma ditulis. Carta alir dilukis berdasarkan algoritma, kod ditulis berdasarkan carta alir, dan output hanya ada selepas kod dilaksanakan.",
      },
      {
        id: "f2-3.2.1-i-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Subtopik 3.2 memperkenalkan empat jenis struktur kawalan. Tiga daripadanya ialah jujukan, pilihan dan ulangan. Apakah yang satu lagi?",
        options: [
          { id: "a", text: "Struktur kawalan pemalar" },
          { id: "b", text: "Struktur kawalan perbandingan" },
          { id: "c", text: "Struktur kawalan input" },
          { id: "d", text: "Struktur kawalan bersarang" },
        ],
        answer: "d",
        explanation: "Empat struktur kawalan ialah jujukan, pilihan, bersarang dan ulangan. Pemalar, perbandingan dan input bukan struktur kawalan.",
      },
      {
        id: "f2-3.2.1-i-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Apakah **tujuan** struktur kod arahan digunakan semasa membangunkan atur cara?",
        options: [
          { id: "a", text: "Menterjemahkan kod sumber kepada bahasa mesin supaya komputer dapat memahaminya" },
          { id: "b", text: "Menyimpan input pengguna supaya data tidak hilang selepas atur cara tamat" },
          { id: "c", text: "Melukis carta alir secara automatik daripada pseudokod" },
          { id: "d", text: "Memberikan penjelasan, meningkatkan kualiti dan menjimatkan masa pembangunan" },
        ],
        answer: "d",
        explanation: "Struktur kod arahan memberikan penjelasan, meningkatkan kualiti dan menjimatkan masa pembangunan atur cara. Penterjemahan kod sumber pula ialah tugas penterjemah bahasa.",
      },
      {
        id: "f2-3.2.1-i-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Struktur kod arahan ialah paradigma pengaturcaraan yang juga bertindak sebagai model. Apakah kegunaan model ini?",
        options: [
          { id: "a", text: "Menjelaskan atur cara yang hendak dibangunkan" },
          { id: "b", text: "Menyimpan data yang dimasukkan oleh pengguna" },
          { id: "c", text: "Memaparkan output atur cara pada skrin komputer" },
          { id: "d", text: "Menukarkan nombor perpuluhan kepada integer" },
        ],
        answer: "a",
        explanation: "Model membantu menjelaskan bagaimana atur cara akan dibina sebelum kod ditulis. Menyimpan data ialah tugas pemboleh ubah, bukan model.",
      },
      {
        id: "f2-3.2.1-i-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Jessica menulis pernyataan masalah bagi atur cara luas segi tiga. Dia mencatat \"panjang tapak dan tinggi dalam sentimeter\". Apakah yang sedang dikenal pasti olehnya?",
        options: [
          { id: "a", text: "Output" },
          { id: "b", text: "Input" },
          { id: "c", text: "Proses" },
          { id: "d", text: "Carta alir" },
        ],
        answer: "b",
        explanation: "Panjang tapak dan tinggi ialah data yang mesti dimasukkan oleh pengguna, maka kedua-duanya input. Outputnya ialah luas segi tiga yang dikira.",
      },
      {
        id: "f2-3.2.1-i-q16",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod Python bagi mengira luas segi tiga. Pengguna memasukkan **panjang tapak dahulu**, kemudian tinggi. Luas dibundarkan sebelum dipaparkan.",
        steps: [
          { id: "s1", text: "tapak = float(input(\"Masukkan ukuran panjang tapak (cm): \"))" },
          { id: "s2", text: "tinggi = float(input(\"Masukkan ukuran tinggi (cm): \"))" },
          { id: "s3", text: "luas = 0.5 * tapak * tinggi" },
          { id: "s4", text: "luas = round(luas, 2)" },
          { id: "s5", text: "print(\"Luas segi tiga:\", luas)" },
        ],
        misconception: "mc-f2-32-jujukan",
        explanation: "Struktur jujukan berjalan dari atas ke bawah. Tapak dan tinggi mesti diterima sebelum luas dikira, dan luas mesti dikira sebelum dibundarkan dan dipaparkan.",
      },
      {
        id: "f2-3.2.1-i-q17",
        kind: "bug",
        skill: "debug",
        prompt: "Kod ini sepatutnya memaparkan luas 24, tetapi ia terhenti dengan ralat. Tekan baris yang salah **kedudukannya**.",
        lines: [
          "panjang = 8",
          "luas = panjang * lebar",
          "lebar = 3",
          "print(luas)",
        ],
        answer: 1,
        explanation: "Kod jujukan berjalan dari atas ke bawah. Pada baris 2, `lebar` belum mempunyai nilai. Kira `luas` selepas `lebar = 3`.",
      },
    ]
  },
  {
    "id": "f2-3.2.1-ii",
    "code": "3.2.1(ii)",
    "title": "Struktur Kawalan Pilihan Python",
    "titleMs": "Struktur Kawalan Pilihan Python",
    "game": "trace-predict",
    "objective": "Menghasilkan dan menjejak atur cara Python yang melibatkan struktur kawalan pilihan tunggal (if), dwipilihan (if-else) dan pelbagai pilihan (if-elif-else).",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.2.1-ii-q01",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output apabila `markah = 72`?\n\n```python\nif markah >= 80:\n    print(\"Cemerlang\")\nelif markah >= 60:\n    print(\"Kepujian\")\nelse:\n    print(\"Lulus\")\n```",
        "accept": [
          "Kepujian"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "Cemerlang",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Lulus",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "`72 >= 80` ialah `False`. Cabang seterusnya `72 >= 60` ialah `True`, maka `Kepujian` dicetak dan cabang `else` dilangkau."
      },
      {
        "id": "f2-3.2.1-ii-q02",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan kata kunci Python bagi cabang kedua struktur kawalan pelbagai pilihan:\n\n```python\nif skor >= 85:\n    gred = 'A'\n____ skor >= 70:\n    gred = 'B'\nelse:\n    gred = 'C'\n```",
        "accept": [
          "elif"
        ],
        "placeholder": "Taip kata kunci...",
        "traps": [
          {
            "answer": "else if",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "elseif",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "else",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "Dalam Python, singkatan rasmi bagi 'else if' untuk struktur kawalan pelbagai pilihan ialah `elif`."
      },
      {
        "id": "f2-3.2.1-ii-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output bagi segmen kod pilihan tunggal berikut apabila `suhu = 35`?\n\n```python\nif suhu > 37:\n    print(\"Demam\")\nprint(\"Selesai\")\n```",
        "accept": [
          "Selesai"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "Demam",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Demam Selesai",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Tiada",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "Syarat `35 > 37` ialah `False`, maka baris berinden `print(\"Demam\")` dilangkau. Baris `print(\"Selesai\")` berada di luar blok `if` (tidak berinden), jadi ia tetap dilaksanakan."
      },
      {
        "id": "f2-3.2.1-ii-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Berdasarkan mesin layan diri minuman RM2 (Contoh 3.17, halaman 100 buku teks), apakah nilai `mesej` jika `wang = 5`?\n\n```python\nif wang == 1:\n    mesej = \"Tidak cukup\"\nelif wang == 2:\n    mesej = \"Terima kasih\"\nelif wang == 5:\n    mesej = \"Ada baki\"\nprint(mesej)\n```",
        "accept": [
          "Ada baki"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "Terima kasih",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Tidak cukup",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "Apabila `wang = 5`, syarat ketiga `elif wang == 5:` bernilai `True` lalu mencetak `Ada baki`."
      },
      {
        "id": "f2-3.2.1-ii-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah nilai yang dicetak apabila `nombor = 18`?\n\n```python\nif nombor % 2 == 0:\n    print(\"Genap\")\nelse:\n    print(\"Ganjil\")\n```",
        "accept": [
          "Genap"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "0",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Ganjil",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "`18 % 2` menghasilkan baki `0`. Oleh sebab `0 == 0` bernilai `True`, cabang `if` mencetak `Genap`."
      },
      {
        "id": "f2-3.2.1-ii-q06",
        "kind": "input",
        "skill": "recall",
        "prompt": "Simbol tanda baca apakah yang WAJIB ditaip pada penghujung baris `if syarat`, `elif syarat` dan `else` dalam Python?",
        "accept": [
          ":",
          "titik bertindih",
          "titik bertindih (:)",
          "colon"
        ],
        "placeholder": "Taip simbol...",
        "traps": [
          {
            "answer": ";",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": ".",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "Setiap kepala pernyataan blok kawalan (`if`, `elif`, `else`, `for`, `while`) dalam Python mesti diakhiri dengan tanda titik bertindih (`:`)."
      },
      {
        "id": "f2-3.2.1-ii-q07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Merujuk Aktiviti 3.8 buku teks, apakah kategori yang dicetak apabila `umur = 16`?\n\n```python\nif umur > 30:\n    print(\"Dewasa\")\nelif umur > 14:\n    print(\"Belia\")\nelif umur > 12:\n    print(\"Remaja\")\nelse:\n    print(\"Kanak-kanak\")\n```",
        "accept": [
          "Belia"
        ],
        "placeholder": "Taip kategori...",
        "traps": [
          {
            "answer": "Remaja",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Dewasa",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "answer": "Kanak-kanak",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "explanation": "`16 > 30` ialah `False`, seterusnya `16 > 14` ialah `True`. Python mencetak `Belia` dan terus keluar daripada struktur `if-elif-else`."
      },
      {
        "id": "f2-3.2.1-ii-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Merujuk Rajah 3.12 buku teks, apakah padanan yang betul antara jenis struktur kawalan pilihan dengan kenyataan Python?",
        "options": [
          {
            "id": "a",
            "text": "Tunggal: `if`, Dwipilihan: `if-else`, Pelbagai pilihan: `if-elif-else`"
          },
          {
            "id": "b",
            "text": "Tunggal: `if-else`, Dwipilihan: `elif`, Pelbagai pilihan: `while`",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "c",
            "text": "Tunggal: `for`, Dwipilihan: `if`, Pelbagai pilihan: `if-else`",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Tunggal: `else`, Dwipilihan: `elif-else`, Pelbagai pilihan: `switch`",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "a",
        "explanation": "Kenyataan `if` mempunyai satu cabang (tunggal), `if-else` mempunyai dua cabang (dwipilihan), dan `if-elif-else` mempunyai lebih daripada dua cabang (pelbagai pilihan)."
      },
      {
        "id": "f2-3.2.1-ii-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Mengapakah baris `else markah < 40:` menghasilkan ralat sintaks dalam Python?",
        "options": [
          {
            "id": "a",
            "text": "Kenyataan `else` tidak boleh menerima ungkapan syarat"
          },
          {
            "id": "b",
            "text": "Tanda `<` tidak dibenarkan dalam struktur pilihan",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "c",
            "text": "Perkataan `else` wajib ditulis dengan huruf besar `ELSE`",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Nombor `40` mesti diapit tanda petikan",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "a",
        "explanation": "Kenyataan `else:` menangkap semua kes selebihnya apabila semua syarat `if` dan `elif` di atasnya bernilai `False`, maka tiada syarat ditulis selepas `else`."
      },
      {
        "id": "f2-3.2.1-ii-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bagaimanakah Python mengenal pasti pernyataan-pernyataan yang tergolong di dalam sesuatu blok `if` atau `else`?",
        "options": [
          {
            "id": "a",
            "text": "Melalui jarak inden (indentation) yang seragam pada awal baris"
          },
          {
            "id": "b",
            "text": "Melalui kurungan kerinting `{ }` seperti bahasa C",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "c",
            "text": "Melalui kata kunci `TAMAT JIKA` pada baris akhir",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Melalui tanda koma bernoktah `;` pada hujung baris",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "a",
        "explanation": "Python menggunakan struktur blok berasaskan inden (lazimnya 4 ruang kosong) untuk menentukan pernyataan di dalam sesuatu cabang kawalan."
      },
      {
        "id": "f2-3.2.1-ii-q11",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah nilai `yuran` selepas kod ini dilaksanakan dengan `ahli = False`?\n\n```python\nyuran = 50\nif ahli == True:\n    yuran = yuran - 15\n```",
        "options": [
          {
            "id": "a",
            "text": "50"
          },
          {
            "id": "b",
            "text": "35",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "c",
            "text": "15",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "0",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "a",
        "explanation": "Oleh sebab `ahli == True` bernilai `False`, penolakan diskaun tidak dilaksanakan dan `yuran` kekal `50`."
      },
      {
        "id": "f2-3.2.1-ii-q12",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam struktur `if-elif-else`, jika syarat `if` pertama dan syarat `elif` kedua KEDUA-DUANYA bernilai `True`, cabang manakah yang dilaksanakan?",
        "options": [
          {
            "id": "a",
            "text": "Hanya cabang `if` yang pertama sahaja dilaksanakan"
          },
          {
            "id": "b",
            "text": "Kedua-dua cabang `if` dan `elif` dilaksanakan serentak",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "c",
            "text": "Hanya cabang `else` dilaksanakan",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Cabang `elif` kedua sahaja dilaksanakan",
            "misconception": "mc-f2-32-pilihan"
          }
        ],
        "answer": "a",
        "explanation": "Dalam rangkaian `if-elif-else`, sebaik sahaja satu cabang bernilai `True` ditemui dan dilaksanakan, semua cabang `elif`/`else` di bawahnya dilangkau."
      },
      {
        id: "f2-3.2.1-ii-q13",
        kind: "input",
        skill: "trace",
        prompt: "Segmen kod ini memaparkan cadangan kalori sehari bagi lelaki, seperti Contoh 3.25. Apakah outputnya?\n\n```python\numur = 17\nif umur >= 60:\n    kalori = 2010\nelif umur >= 30:\n    kalori = 2460\nelif umur >= 19:\n    kalori = 2440\nelif umur >= 16:\n    kalori = 2840\nelif umur >= 13:\n    kalori = 2690\nprint(kalori)\n```",
        accept: ["2840"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "2690", misconception: "mc-f2-32-pilihan" },
        ],
        explanation: "17 bukan 60, 30 atau 19 ke atas, tetapi `17 >= 16` benar. Cabang itu dilaksanakan dan syarat `umur >= 13` tidak disemak lagi.",
      },
      {
        id: "f2-3.2.1-ii-q14",
        kind: "input",
        skill: "trace",
        prompt: "Kad diskaun koperasi memberi diskaun mengikut mata ganjaran. Apakah output bagi segmen kod ini?\n\n```python\nmata = 75\nif mata >= 100:\n    diskaun = 20\nelif mata >= 50:\n    diskaun = 15\nelse:\n    diskaun = 10\nprint(diskaun)\n```",
        accept: ["15"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "10", misconception: "mc-f2-32-pilihan" },
        ],
        explanation: "`75 >= 100` ialah palsu, maka syarat `elif` disemak. `75 >= 50` benar, jadi `diskaun` diberi nilai 15 dan bahagian `else` diabaikan.",
      },
      {
        id: "f2-3.2.1-ii-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara memaparkan `Lulus` jika markah 40 atau lebih, dan memaparkan `Gagal` jika sebaliknya. Jenis struktur kawalan pilihan manakah diperlukan?",
        options: [
          { id: "a", text: "Pilihan tunggal (`if`)" },
          { id: "b", text: "Pelbagai pilihan (`if-elif-else`)" },
          { id: "c", text: "Dwipilihan (`if-else`)" },
          { id: "d", text: "Gelung (`while`)" },
        ],
        answer: "c",
        explanation: "Terdapat satu syarat dengan dua keputusan sahaja, iaitu lulus atau gagal. Dua cabang pilihan bermaksud dwipilihan.",
      },
      {
        id: "f2-3.2.1-ii-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah atur cara yang interaktif, seperti menu pesanan makanan, memerlukan struktur kawalan pilihan?",
        options: [
          { id: "a", text: "Untuk mengulang menu itu tanpa henti" },
          { id: "b", text: "Untuk bertindak mengikut pilihan pengguna" },
          { id: "c", text: "Untuk melaksanakan semua baris kod sekali gus" },
          { id: "d", text: "Untuk menetapkan jawapan yang sama bagi semua" },
        ],
        answer: "b",
        explanation: "Struktur kawalan pilihan menyemak syarat dahulu. Atur cara kemudian memberi tindakan yang berlainan mengikut pilihan pengguna.",
      },
      {
        id: "f2-3.2.1-ii-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Syarat dalam kod ini tersalah susun. Apakah yang dipaparkan?\n\n```python\numur = 35\nif umur > 12:\n    print(\"Remaja\")\nelif umur > 14:\n    print(\"Belia\")\nelif umur > 30:\n    print(\"Dewasa\")\n```",
        options: [
          { id: "a", text: "Remaja" },
          { id: "b", text: "Dewasa", misconception: "mc-f2-32-pilihan" },
          { id: "c", text: "Belia", misconception: "mc-f2-32-pilihan" },
          { id: "d", text: "Remaja, Belia dan Dewasa", misconception: "mc-f2-32-pilihan" },
        ],
        answer: "a",
        explanation: "`35 > 12` sudah benar, maka cabang pertama dilaksanakan dan syarat lain tidak disemak. Syarat dengan nilai terbesar, `umur > 30`, sepatutnya disemak dahulu.",
      },
      {
        id: "f2-3.2.1-ii-q18",
        kind: "input",
        skill: "apply",
        prompt: "Lengkapkan kata kunci Python bagi cabang yang dilaksanakan apabila syarat `if` **tidak benar**:\n\n```python\nif nombor < 0:\n    print(\"Negatif\")\n____:\n    print(\"Bukan negatif\")\n```",
        accept: ["else", "else:"],
        inputMode: "text",
        placeholder: "Taip kata kunci",
        explanation: "`else` ialah cabang kedua bagi dwipilihan. Kod di bawahnya dilaksanakan apabila syarat `if` tidak dipenuhi.",
      },
      {
        id: "f2-3.2.1-ii-q19",
        kind: "input",
        skill: "trace",
        prompt: "Terdapat dua kenyataan `if` yang berasingan. Apakah output bagi segmen kod ini?\n\n```python\nskor = 90\nif skor > 50:\n    skor = skor - 20\nif skor > 75:\n    skor = 0\nprint(skor)\n```",
        accept: ["70"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        explanation: "`if` pertama benar, maka `skor` menjadi 90 - 20 = 70. `if` kedua menyemak nilai baharu itu: `70 > 75` palsu, jadi 70 dipaparkan.",
      },
      {
        id: "f2-3.2.1-ii-q20",
        kind: "mcq",
        skill: "apply",
        prompt: "Tiket bas percuma diberikan kepada penumpang yang berumur **bawah 7 tahun** atau **60 tahun ke atas**. Syarat manakah tepat?",
        options: [
          { id: "a", text: "if umur < 7 and umur >= 60:" },
          { id: "b", text: "if umur <= 7 or umur > 60:" },
          { id: "c", text: "if umur < 7 or umur >= 60:" },
          { id: "d", text: "if umur > 7 or umur <= 60:" },
        ],
        answer: "c",
        explanation: "Bawah 7 ditulis `umur < 7` dan 60 ke atas ditulis `umur >= 60`. `or` digunakan kerana seseorang hanya perlu memenuhi salah satu syarat.",
      },
      {
        id: "f2-3.2.1-ii-q21",
        kind: "order",
        skill: "apply",
        prompt: "Susun kod Python supaya markah 80 dan ke atas memaparkan `Cemerlang`, markah 50 hingga 79 memaparkan `Lulus`, dan markah lain memaparkan `Gagal`.",
        steps: [
          { id: "s1", text: "if markah >= 80:" },
          { id: "s2", text: "    print(\"Cemerlang\")" },
          { id: "s3", text: "elif markah >= 50:" },
          { id: "s4", text: "    print(\"Lulus\")" },
          { id: "s5", text: "else:" },
          { id: "s6", text: "    print(\"Gagal\")" },
        ],
        explanation: "Syarat yang paling tinggi diuji dahulu dengan `if`, diikuti `elif`. `else` berada di akhir untuk semua markah yang lain.",
      },
    ]
  },
  {
    "id": "f2-3.2.1-iii",
    "code": "3.2.1(iii)",
    "title": "Struktur Kawalan Pilihan Bersarang Python",
    "titleMs": "Struktur Kawalan Pilihan Bersarang Python",
    "game": "parsons",
    "objective": "Menghasilkan atur cara Python yang melibatkan struktur kawalan pilihan bersarang dalam penyelesaian masalah.",
    "draw": 8,
    "items": [
      {
        "id": "f2-3.2.1-iii-q01",
        "kind": "order",
        "skill": "apply",
        "prompt": "Merujuk Rajah 3.13 buku teks (membandingkan nombor `a` dan `b`), susun baris kod Python bagi struktur kawalan pilihan bersarang tersebut.",
        "steps": [
          {
            "id": "s1",
            "text": "if a < b:"
          },
          {
            "id": "s2",
            "text": "    print(\"b lebih besar daripada a.\")"
          },
          {
            "id": "s3",
            "text": "else:"
          },
          {
            "id": "s4",
            "text": "    if a > b:"
          },
          {
            "id": "s5",
            "text": "        print(\"a lebih besar daripada b.\")"
          },
          {
            "id": "s6",
            "text": "    else: print(\"a dan b adalah sama.\")"
          }
        ],
        "misconception": "mc-f2-32-bersarang",
        "explanation": "Jika `a < b` palsu, aliran masuk ke blok `else:` luar yang mengandungi `if a > b:` bersarang (inden 4 ruang) dan pernyataan cetakannya (inden 8 ruang)."
      },
      {
        "id": "f2-3.2.1-iii-q02",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun kod pilihan bersarang untuk menyemak kelayakan memohon lesen motosikal: pemohon mesti berumur sekurang-kurangnya 16 tahun, dan seterusnya lulus ujian komputer.",
        "steps": [
          {
            "id": "s1",
            "text": "if umur >= 16:"
          },
          {
            "id": "s2",
            "text": "    if lulus_ujian == \"Ya\":"
          },
          {
            "id": "s3",
            "text": "        print(\"Layak mendapat lesen L\")"
          },
          {
            "id": "s4",
            "text": "    else: print(\"Sila duduki semula ujian komputer\")"
          },
          {
            "id": "s5",
            "text": "else:"
          },
          {
            "id": "s6",
            "text": "    print(\"Belum cukup umur 16 tahun\")"
          }
        ],
        "misconception": "mc-f2-32-bersarang",
        "explanation": "Semakan kedua `lulus_ujian == \"Ya\"` bersarang di dalam cabang benar `umur >= 16`, manakala `else:` paling luar menangani kes umur bawah 16 tahun."
      },
      {
        "id": "f2-3.2.1-iii-q03",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun kod pilihan bersarang untuk menentukan bayaran tiket taman tema: pelawat warganegara mendapat harga RM15 (dewasa) atau RM8 (kanak-kanak < 12 tahun), manakala bukan warganegara RM30.",
        "steps": [
          {
            "id": "s1",
            "text": "if warganegara == \"Ya\":"
          },
          {
            "id": "s2",
            "text": "    if umur < 12:"
          },
          {
            "id": "s3",
            "text": "        tiket = 8"
          },
          {
            "id": "s4",
            "text": "    else: tiket = 15"
          },
          {
            "id": "s5",
            "text": "else:"
          },
          {
            "id": "s6",
            "text": "    tiket = 30"
          },
          {
            "id": "s7",
            "text": "print(\"Harga tiket: RM\", tiket)"
          }
        ],
        "misconception": "mc-f2-32-bersarang",
        "explanation": "Syarat `umur < 12` hanya disemak bagi warganegara sahaja, kemudian harga tiket dicetak pada akhir aliran."
      },
      {
        "id": "f2-3.2.1-iii-q04",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun kod pilihan bersarang untuk menyemak log masuk pengguna: semak ID pengguna dahulu, kemudian semak kata laluan.",
        "steps": [
          {
            "id": "s1",
            "text": "if id_pengguna == \"admin\":"
          },
          {
            "id": "s2",
            "text": "    if kata_laluan == \"ask2026\":"
          },
          {
            "id": "s3",
            "text": "        print(\"Akses dibenarkan\")"
          },
          {
            "id": "s4",
            "text": "    else: print(\"Kata laluan salah\")"
          },
          {
            "id": "s5",
            "text": "else:"
          },
          {
            "id": "s6",
            "text": "    print(\"ID pengguna tidak wujud\")"
          }
        ],
        "misconception": "mc-f2-32-bersarang",
        "explanation": "Kata laluan hanya disemak sekiranya `id_pengguna == \"admin\"` bernilai `True`."
      },
      {
        "id": "f2-3.2.1-iii-q05",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun kod pilihan bersarang untuk menentukan sama ada satu integer `n` ialah sifar, positif genap, atau positif ganjil (andaikan `n >= 0`).",
        "steps": [
          {
            "id": "s1",
            "text": "if n == 0:"
          },
          {
            "id": "s2",
            "text": "    print(\"Sifar\")"
          },
          {
            "id": "s3",
            "text": "else:"
          },
          {
            "id": "s4",
            "text": "    if n % 2 == 0:"
          },
          {
            "id": "s5",
            "text": "        print(\"Positif Genap\")"
          },
          {
            "id": "s6",
            "text": "    else: print(\"Positif Ganjil\")"
          }
        ],
        "misconception": "mc-f2-32-bersarang",
        "explanation": "Kes khas `n == 0` ditapis pada syarat luar; bagi nilai positif selebihnya, `n % 2 == 0` bersarang di dalam `else:`."
      },
      {
        "id": "f2-3.2.1-iii-q06",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah maksud **struktur kawalan pilihan bersarang** mengikut halaman 136 buku teks?",
        "options": [
          {
            "id": "a",
            "text": "Suatu struktur kawalan pilihan berada di dalam suatu struktur kawalan pilihan yang lain"
          },
          {
            "id": "b",
            "text": "Dua struktur kawalan jujukan ditulis bersebelahan tanpa syarat",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "Sebuah gelung `while` yang tidak mempunyai syarat berhenti",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Penggunaan lebih daripada satu fungsi `print()` pada baris yang sama",
            "misconception": "mc-f2-32-bersarang"
          }
        ],
        "answer": "a",
        "explanation": "Pilihan bersarang bermaksud satu blok `if` / `if-else` terbenam (nested) di dalam cabang `if` atau `else` struktur pilihan luar."
      },
      {
        "id": "f2-3.2.1-iii-q07",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output bagi kod berikut apabila `markah = 85` dan `hadir = 75`?\n\n```python\nif markah >= 80:\n    if hadir >= 90:\n        print(\"Anugerah Pengetua\")\n    else:\n        print(\"Cemerlang Akademik\")\nelse:\n    print(\"Cuba Lagi\")\n```",
        "options": [
          {
            "id": "a",
            "text": "Anugerah Pengetua",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "b",
            "text": "Cemerlang Akademik"
          },
          {
            "id": "c",
            "text": "Cuba Lagi",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "d",
            "text": "Tiada output",
            "misconception": "mc-f2-32-bersarang"
          }
        ],
        "answer": "b",
        "explanation": "Syarat luar `85 >= 80` ialah `True`. Syarat dalaman `75 >= 90` ialah `False`, maka cabang `else` dalaman mencetak `Cemerlang Akademik`."
      },
      {
        "id": "f2-3.2.1-iii-q08",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output bagi kod berikut apabila `markah = 68` dan `hadir = 98`?\n\n```python\nif markah >= 80:\n    if hadir >= 90:\n        print(\"Anugerah Pengetua\")\n    else:\n        print(\"Cemerlang Akademik\")\nelse:\n    print(\"Cuba Lagi\")\n```",
        "options": [
          {
            "id": "a",
            "text": "Anugerah Pengetua",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "b",
            "text": "Cemerlang Akademik",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "c",
            "text": "Cuba Lagi"
          },
          {
            "id": "d",
            "text": "Ralat inden",
            "misconception": "mc-f2-32-bersarang"
          }
        ],
        "answer": "c",
        "explanation": "Syarat luar `68 >= 80` bernilai `False`, jadi keseluruhan blok dalaman dilangkau terus ke `else:` luar yang mencetak `Cuba Lagi`."
      },
      {
        id: "f2-3.2.1-iii-q17",
        kind: "input",
        skill: "trace",
        prompt: "Nombor di kiri ialah nombor baris. Baris manakah dilaksanakan hanya apabila KEDUA-DUA syarat `if` benar? Taip nombor barisnya.",
        code: "1  if umur >= 13:\n2      print(\"Remaja\")\n3      if ahli == \"Ya\":\n4          print(\"Dapat diskaun\")\n5  print(\"Tamat\")",
        inputMode: "numeric",
        accept: ["4"],
        explanation: "Baris 4 diinden di bawah `if` kedua, dan `if` kedua pula berada di dalam `if` pertama. Jadi kedua-dua syarat mesti benar. Baris 2 hanya memerlukan syarat pertama.",
      },
      {
        "id": "f2-3.2.1-iii-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Gabungan syarat bersarang `if a > 0:` diikuti `if b > 0:` di dalamnya adalah setara dengan ungkapan tunggal manakah?",
        "options": [
          {
            "id": "a",
            "text": "if a > 0 and b > 0:"
          },
          {
            "id": "b",
            "text": "if a > 0 or b > 0:",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "c",
            "text": "if not (a > 0 and b > 0):",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "id": "d",
            "text": "if a == b:",
            "misconception": "mc-f2-32-bersarang"
          }
        ],
        "answer": "a",
        "explanation": "Pernyataan di dalam `if` kedua hanya tercapai jika `a > 0` benar DAN `b > 0` juga benar, setara dengan `a > 0 and b > 0`."
      },
      {
        id: "f2-3.2.1-iii-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam struktur kawalan pilihan bersarang, apakah yang boleh terkandung dalam cabang bagi pernyataan bersyarat **kedua**?",
        options: [
          { id: "a", text: "Pernyataan bersyarat pertama sahaja" },
          { id: "b", text: "Hanya satu fungsi output sahaja" },
          { id: "c", text: "Tiada sebarang pernyataan lain" },
          { id: "d", text: "Pernyataan bersyarat yang seterusnya" },
        ],
        answer: "d",
        explanation: "Setiap cabang boleh mengandungi syarat yang baharu. Inilah sebabnya struktur bersarang boleh mempunyai lebih daripada dua lapisan.",
      },
      {
        id: "f2-3.2.1-iii-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah output bagi struktur pilihan bersarang tiga lapisan ini?\n\n```python\nnom = -4\nif nom != 0:\n    if nom > 0:\n        if nom % 2 == 0:\n            print(\"Positif genap\")\n        else:\n            print(\"Positif ganjil\")\n    else:\n        print(\"Negatif\")\nelse:\n    print(\"Sifar\")\n```",
        options: [
          { id: "a", text: "Positif genap" },
          { id: "b", text: "Negatif" },
          { id: "c", text: "Positif ganjil" },
          { id: "d", text: "Sifar" },
        ],
        answer: "b",
        explanation: "-4 bukan sifar, maka lapisan kedua disemak. `-4 > 0` palsu, jadi cabang `else` yang sejajar dengan `if nom > 0` memaparkan `Negatif`. Syarat genap tidak disemak.",
      },
      {
        id: "f2-3.2.1-iii-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah struktur kawalan pilihan **bersarang** diberi nama itu?",
        options: [
          { id: "a", text: "Kodnya sentiasa berulang tanpa henti" },
          { id: "b", text: "Setiap syaratnya mesti bernilai benar" },
          { id: "c", text: "Pernyataannya tidak memerlukan inden" },
          { id: "d", text: "Rangkanya berupa satu struktur di dalam struktur lain" },
        ],
        answer: "d",
        explanation: "Satu struktur pilihan berada di dalam struktur pilihan yang lain. Rangkanya kelihatan seperti lapisan yang bersarang.",
      },
      {
        id: "f2-3.2.1-iii-q14",
        kind: "order",
        skill: "apply",
        prompt: "Susun kod pilihan bersarang bagi kad diskaun. Semak kad **sah** dahulu. Jika sah, mata ganjaran 100 atau lebih mendapat diskaun 20%, dan yang lain 10%. Jika kad tidak sah, paparkan mesej.",
        steps: [
          { id: "s1", text: "if kad_sah == True:" },
          { id: "s2", text: "    if mata >= 100:" },
          { id: "s3", text: "        print(\"Diskaun 20%\")" },
          { id: "s4", text: "    else: print(\"Diskaun 10%\")" },
          { id: "s5", text: "else:" },
          { id: "s6", text: "    print(\"Sila perbaharui kad anda\")" },
        ],
        misconception: "mc-f2-32-bersarang",
        explanation: "Syarat luar menyemak kad, dan syarat dalam menyemak mata ganjaran. `else` yang dalam sejajar dengan `if mata >= 100`, manakala `else` yang luar sejajar dengan `if kad_sah`.",
      },
      {
        id: "f2-3.2.1-iii-q15",
        kind: "order",
        skill: "apply",
        prompt: "Harga minuman di mesin layan diri ialah RM2. Susun kod supaya wang yang kurang disemak **dahulu**. Di dalam cabang `else`, semak pula sama ada wang tepat RM2 atau berbaki.",
        steps: [
          { id: "s1", text: "if wang < 2:" },
          { id: "s2", text: "    print(\"Wang tidak mencukupi\")" },
          { id: "s3", text: "else:" },
          { id: "s4", text: "    if wang == 2:" },
          { id: "s5", text: "        print(\"Terima kasih\")" },
          { id: "s6", text: "    else: print(\"Sila tunggu baki\")" },
        ],
        misconception: "mc-f2-32-bersarang",
        explanation: "Syarat pertama mengasingkan wang yang tidak cukup. Syarat kedua berada di dalam cabang `else`, maka barisnya mempunyai inden yang lebih dalam.",
      },
      {
        id: "f2-3.2.1-iii-q16",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah yang dipaparkan oleh segmen kod ini?\n\n```python\nsuhu = 25\nhujan = True\nif suhu > 30:\n    if hujan == True:\n        print(\"Bawa payung\")\n    else:\n        print(\"Pakai topi\")\n```",
        options: [
          { id: "a", text: "Tiada paparan" },
          { id: "b", text: "`Bawa payung`", misconception: "mc-f2-32-bersarang" },
          { id: "c", text: "`Pakai topi`", misconception: "mc-f2-32-bersarang" },
          { id: "d", text: "`Bawa payung` dan `Pakai topi`" },
        ],
        answer: "a",
        explanation: "`25 > 30` palsu, maka seluruh pilihan dalaman tidak dilaksanakan. `else` itu milik `if` yang dalam, bukan `if` yang luar.",
      },
    ]
  },
  {
    "id": "f2-3.2.1-iv",
    "code": "3.2.1(iv)",
    "title": "Struktur Kawalan Ulangan Python",
    "titleMs": "Struktur Kawalan Ulangan Python",
    "game": "trace-predict",
    "objective": "Menghasilkan dan menjejak atur cara Python yang melibatkan gelung for, fungsi range() dan gelung while.",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.2.1-iv-q01",
        "kind": "input",
        "skill": "trace",
        "prompt": "Merujuk Cabar Diri Anda halaman 146 buku teks: apakah nombor TERAKHIR yang dijana oleh fungsi `range(10)`?",
        "accept": [
          "9"
        ],
        "placeholder": "Taip nombor terakhir...",
        "traps": [
          {
            "answer": "1",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "10",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`range(10)` menjana jujukan 10 integer bermula daripada `0` hingga `9` (nilai parameter henti `10` tidak termasuk)."
      },
      {
        "id": "f2-3.2.1-iv-q02",
        "kind": "input",
        "skill": "trace",
        "prompt": "Merujuk Cabar Diri Anda halaman 146: apakah nombor PERTAMA dan nombor TERAKHIR yang dijana oleh `range(5, 16)`? (Pisahkan dengan satu ruang kosong, contoh: `1 9`)",
        "accept": [
          "5 15"
        ],
        "placeholder": "Dua nombor dipisahkan satu ruang...",
        "traps": [
          {
            "answer": "5 16",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "6 15",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`range(5, 16)` bermula pada `5` dan berhenti satu langkah sebelum `16`, iaitu pada `15`."
      },
      {
        "id": "f2-3.2.1-iv-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Berapakah bilangan nombor yang dijana oleh `range(0, 30, 5)` (iaitu `0, 5, 10, ...`)?",
        "accept": [
          "6"
        ],
        "placeholder": "Taip bilangan lelaran...",
        "traps": [
          {
            "answer": "5",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "7",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "Nombor yang dijana ialah `0, 5, 10, 15, 20, 25` (`30` tidak termasuk), iaitu sebanyak `6` nombor."
      },
      {
        "id": "f2-3.2.1-iv-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah nombor TERAKHIR yang dicetak oleh gelung menurun `for i in range(5, -1, -1): print(i)`?",
        "accept": [
          "0"
        ],
        "placeholder": "Taip nombor...",
        "traps": [
          {
            "answer": "1",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "-1",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`range(5, -1, -1)` mengira menurun `5, 4, 3, 2, 1, 0` dan berhenti sebelum nilai henti `-1`."
      },
      {
        "id": "f2-3.2.1-iv-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output akhir bagi segmen kod `for` berikut?\n\n```python\njumlah = 0\nfor n in [2, 4, 6, 8]:\n    jumlah = jumlah + n\nprint(jumlah)\n```",
        "accept": [
          "20"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "8",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "12",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "Gelung `for` menjumlahkan setiap elemen dalam senarai: `2 + 4 + 6 + 8 = 20`."
      },
      {
        "id": "f2-3.2.1-iv-q06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Berapa kalikah perkataan `Tahniah` dicetak oleh gelung `while` berikut?\n\n```python\nkira = 1\nwhile kira <= 5:\n    print(\"Tahniah\")\n    kira = kira + 1\n```",
        "accept": [
          "5"
        ],
        "placeholder": "Taip bilangan...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "6",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`kira` mengambil nilai `1, 2, 3, 4, 5` (5 lelaran). Apabila `kira` menjadi `6`, syarat `6 <= 5` menjadi `False` lalu gelung berhenti."
      },
      {
        "id": "f2-3.2.1-iv-q07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah nilai akhir `x` yang dicetak selepas gelung `while` ini tamat?\n\n```python\nx = 3\nwhile x < 20:\n    x = x * 2\nprint(x)\n```",
        "accept": [
          "24"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "12",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "18",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "20",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "Jejak nilai `x`: `3 → 6 → 12 → 24`. Apabila `x = 24`, syarat `24 < 20` menjadi `False` dan `24` dicetak."
      },
      {
        "id": "f2-3.2.1-iv-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Merujuk Rajah 3.14 buku teks, apakah perbezaan utama antara gelung `for` dengan gelung `while`?",
        "options": [
          {
            "id": "a",
            "text": "Gelung `for` untuk bilangan lelaran tetap, manakala `while` dikawal oleh syarat"
          },
          {
            "id": "b",
            "text": "Gelung `for` hanya boleh mencetak teks, manakala gelung `while` hanya mengira nombor",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "Gelung `while` tidak menggunakan titik bertindih `:` pada hujung syarat",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Gelung `for` sentiasa menghasilkan gelung tak terhingga",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "Struktur `for` sesuai apabila bilangan pusingan (lelaran) ditetapkan, manakala `while` berulang berdasarkan syarat boolean sehingga syarat menjadi palsu."
      },
      {
        "id": "f2-3.2.1-iv-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam pengaturcaraan, apakah istilah bagi **setiap satu pusingan ulangan** yang dilaksanakan di dalam sesuatu gelung?",
        "options": [
          {
            "id": "a",
            "text": "Lelaran (iteration)"
          },
          {
            "id": "b",
            "text": "Pengecam (identifier)",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "Pemalar (constant)",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Pepijat (bug)",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Bahagian kod yang berulang dipanggil gelung (loop), manakala setiap pusingan ulangan yang dilaksanakan disebut lelaran (iteration)."
      },
      {
        "id": "f2-3.2.1-iv-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Untuk menjana sifir darab daripada `1 × n` hingga `12 × n` (Aktiviti 3.10 buku teks), kepala gelung `for` manakah yang paling tepat?",
        "options": [
          {
            "id": "a",
            "text": "for i in range(1, 13):"
          },
          {
            "id": "b",
            "text": "for i in range(1, 12):",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "for i in range(12):",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "for i in range(0, 12):",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "`range(1, 13)` menjana integer `1` hingga `12` dengan tepat kerana nilai parameter henti `13` tidak disertakan."
      },
      {
        "id": "f2-3.2.1-iv-q11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah kekunci pintasan papan kekunci dalam IDLE Python untuk menghentikan **gelung tak terhingga** secara paksa (Amali Komputer 3.3)?",
        "options": [
          {
            "id": "a",
            "text": "Ctrl + C"
          },
          {
            "id": "b",
            "text": "Ctrl + V",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "Ctrl + S",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Alt + Tab",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "Menekan `Ctrl + C` mencetuskan `KeyboardInterrupt` untuk menghentikan pelaksanaan gelung tak terhingga dalam IDLE Python."
      },
      {
        "id": "f2-3.2.1-iv-q12",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Berapa kalikah badan gelung `while` dilaksanakan bagi kod berikut?\n\n```python\nbil = 10\nwhile bil < 5:\n    print(bil)\n    bil = bil + 1\n```",
        "options": [
          {
            "id": "a",
            "text": "0 kali"
          },
          {
            "id": "b",
            "text": "1 kali",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "5 kali",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "Tak terhingga",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "Gelung `while` ialah gelung praujian (pretest): syarat `10 < 5` diuji pada permulaan dan terus bernilai `False`, maka badan gelung langsung tidak dimasuki."
      },
      {
        id: "f2-3.2.1-iv-q13",
        kind: "input",
        skill: "recall",
        prompt: "Apakah istilah bagi bahagian kod yang mengandungi syarat dan langkah-langkah untuk **berulang**?",
        accept: ["gelung", "loop", "gelung (loop)", "gelung loop", "loop (gelung)"],
        inputMode: "text",
        placeholder: "Taip satu istilah",
        explanation: "Bahagian kod yang berulang disebut gelung. Satu pusingan gelung pula disebut lelaran.",
      },
      {
        id: "f2-3.2.1-iv-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam kepala gelung `for i in range(2, 9):`, apakah istilah bagi nombor `2` dan `9`?",
        options: [
          { id: "a", text: "Pengecam" },
          { id: "b", text: "Pepijat" },
          { id: "c", text: "Parameter" },
          { id: "d", text: "Lelaran" },
        ],
        answer: "c",
        explanation: "Nombor yang digunakan dalam fungsi `range()` disebut parameter. Lelaran ialah satu pusingan gelung, bukan nombor dalam kurungan.",
      },
      {
        id: "f2-3.2.1-iv-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Nombor manakah **tidak boleh** digunakan sebagai parameter bagi fungsi `range()`?",
        options: [
          { id: "a", text: "-3" },
          { id: "b", text: "10" },
          { id: "c", text: "25" },
          { id: "d", text: "2.5" },
        ],
        answer: "d",
        explanation: "Parameter `range()` mestilah integer, sama ada positif atau negatif. 2.5 mempunyai titik perpuluhan, maka nombor itu bukan integer.",
      },
      {
        id: "f2-3.2.1-iv-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam kod `for murid in [\"Ali\", \"Siti\"]:`, mengapakah `murid` tidak perlu diisytiharkan terlebih dahulu?",
        options: [
          { id: "a", text: "`murid` ialah pemalar yang nilainya tidak berubah" },
          { id: "b", text: "`murid` terbentuk sebaik sahaja `for` ditaip" },
          { id: "c", text: "`murid` tidak menyimpan sebarang nilai data" },
          { id: "d", text: "`murid` sudah disimpan dalam pustaka sokongan" },
        ],
        answer: "b",
        explanation: "`murid` ialah pemboleh ubah gelung. Pemboleh ubah ini terbentuk secara automatik dan mengambil nilai pertama dalam data.",
      },
      {
        id: "f2-3.2.1-iv-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Daniel menggantikan 50 baris `print(\"Selamat pagi\")` dengan satu gelung `for`. Outputnya tetap sama. Apakah kelebihan perubahan ini?",
        options: [
          { id: "a", text: "Kod tidak lagi perlu diuji" },
          { id: "b", text: "Output menjadi dua kali ganda" },
          { id: "c", text: "Kod menjadi lebih pendek" },
          { id: "d", text: "Kod tidak lagi memerlukan inden" },
        ],
        answer: "c",
        explanation: "Struktur kawalan ulangan membolehkan langkah yang sama dilaksanakan berulang kali tanpa menulisnya berkali-kali. Kod tidak menjadi panjang dan memakan ruang.",
      },
      {
        id: "f2-3.2.1-iv-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu mesej dipaparkan 30 kali menggunakan gelung. Guru meminta mesej itu ditukar. Mengapakah kerja ini lebih mudah berbanding dengan kod tanpa gelung?",
        options: [
          { id: "a", text: "Hanya satu baris `print()` perlu diubah" },
          { id: "b", text: "Mesej itu bertukar sendiri setiap kali berulang" },
          { id: "c", text: "Semua 30 baris `print()` diubah satu demi satu" },
          { id: "d", text: "Gelung tidak membenarkan mesej itu ditukar" },
        ],
        answer: "a",
        explanation: "Dalam gelung, mesej ditulis sekali sahaja walaupun dipaparkan banyak kali. Penambahbaikan kod yang menggunakan gelung lebih mudah.",
      },
      {
        id: "f2-3.2.1-iv-q19",
        kind: "input",
        skill: "trace",
        prompt: "`print()` berada di luar gelung. Apakah output bagi segmen kod ini?\n\n```python\nfor x in [3, 5, 7]:\n    hasil = x * 2\nprint(hasil)\n```",
        accept: ["14"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "6", misconception: "mc-f2-32-ulangan" },
        ],
        explanation: "Setiap lelaran memberi nilai baharu kepada `hasil`: 6, 10, kemudian 14. `print()` dilaksanakan sekali selepas gelung tamat, maka nilai lelaran terakhir dipaparkan.",
      },
      {
        id: "f2-3.2.1-iv-q20",
        kind: "input",
        skill: "trace",
        prompt: "Kavitha membelanjakan RM15 setiap minggu selagi duitnya mencukupi. Apakah output bagi segmen kod ini?\n\n```python\nduit = 50\nminggu = 0\nwhile duit >= 15:\n    duit = duit - 15\n    minggu = minggu + 1\nprint(minggu)\n```",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "4", misconception: "mc-f2-32-ulangan" },
        ],
        explanation: "`duit` berubah daripada 50 kepada 35, 20 dan 5. Apabila `duit` ialah 5, syarat `duit >= 15` palsu dan gelung berhenti selepas 3 lelaran.",
      },
      {
        id: "f2-3.2.1-iv-q21",
        kind: "match",
        skill: "trace",
        prompt: "Padankan setiap `range()` dengan nombor yang dihasilkannya.",
        pairs: [
          { id: "p1", left: "`range(3)`", right: "0, 1, 2" },
          { id: "p2", left: "`range(1, 4)`", right: "1, 2, 3" },
          { id: "p3", left: "`range(2, 9, 2)`", right: "2, 4, 6, 8" },
          { id: "p4", left: "`range(3, 0, -1)`", right: "3, 2, 1" },
        ],
        explanation: "`range(mula, henti, langkah)` berhenti sebelum nilai `henti`. Jika nilai mula tidak diberi, ia bermula dengan 0.",
      },
    ]
  },
  {
    "id": "f2-3.2.2",
    "code": "3.2.2",
    "title": "Menguji & Membaiki Ralat Kod Arahan",
    "titleMs": "Menguji & Membaiki Ralat Kod Arahan",
    "game": "bug-hunt",
    "objective": "Menguji atur cara serta mengesan dan membaiki ralat sintaks, ralat masa larian dan ralat logik pada kod arahan Python.",
    "draw": 9,
    "items": [
      {
        "id": "f2-3.2.2-q01",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Merujuk Contoh 3.28 buku teks (Program Jualan Amal), klik baris yang mencetuskan **ralat masa larian** `ValueError: could not convert string to float`.",
        "lines": [
          "buah = input(float(\"Masukkan jualan buah: RM \"))",
          "minuman = float(input(\"Masukkan jualan minuman: RM \"))",
          "jum_jualan = buah + minuman",
          "print(\"Jumlah jualan: RM\", round(jum_jualan, 2))"
        ],
        "answer": 0,
        "lineTraps": {
          "1": "mc-f2-32-nyahpepijat"
        },
        "explanation": "Pada baris pertama, `float(...)` diletakkan di dalam `input(...)` dan cuba menukar rentetan gesaan kepada nombor perpuluhan. Ia wajib ditulis `float(input(...))` seperti baris ke-2."
      },
      {
        "id": "f2-3.2.2-q02",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Merujuk Contoh 3.28 (komisen 8% untuk jualan > RM800, komisen 5% untuk jualan > RM500), jualan RM900 tersilap mendapat 5% (**ralat logik**). Klik baris syarat yang disemak terlalu awal sehingga menyebabkan ralat ini.",
        "lines": [
          "jum_jualan = 900",
          "if jum_jualan > 500:",
          "    komisen = 0.05",
          "elif jum_jualan > 800:",
          "    komisen = 0.08",
          "else:",
          "    komisen = 0"
        ],
        "answer": 1,
        "lineTraps": {
          "5": "mc-f2-32-pilihan"
        },
        "explanation": "Syarat `jum_jualan > 500` pada baris ke-2 disemak dahulu dan `900 > 500` bernilai `True`, maka syarat `> 800` tidak pernah dicapai. Pembetulannya ialah menyemak `jum_jualan > 800` dahulu, diikuti `elif jum_jualan > 500:`."
      },
      {
        "id": "f2-3.2.2-q03",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mempunyai **ralat sintaks** kerana ketiadaan tanda titik bertindih (`:`).",
        "lines": [
          "markah = 45",
          "if markah >= 40:",
          "    print(\"Lulus\")",
          "else",
          "    print(\"Gagal\")"
        ],
        "answer": 3,
        "lineTraps": {
          "1": "mc-f2-32-pilihan"
        },
        "explanation": "Kenyataan `else` pada baris ke-4 tidak mempunyai tanda titik bertindih (`else:`), menyebabkan ralat sintaks."
      },
      {
        "id": "f2-3.2.2-q04",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang menyebabkan **gelung tak terhingga** kerana pembilang dikemas kini di luar blok gelung `while` (salah inden).",
        "lines": [
          "pembilang = 1",
          "while pembilang <= 5:",
          "    print(\"Pusingan\", pembilang)",
          "pembilang = pembilang + 1"
        ],
        "answer": 3,
        "lineTraps": {
          "1": "mc-f2-32-ulangan"
        },
        "explanation": "Baris ke-4 tidak diinden ke dalam blok `while`, maka `pembilang` kekal `1` selama-lamanya dan menghasilkan gelung tak terhingga."
      },
      {
        "id": "f2-3.2.2-q05",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mempunyai **ralat sintaks** kerana terlupa menutup kurungan `)` pada fungsi `int(input(...))`.",
        "lines": [
          "sifir = int(input(\"Masukkan nombor sifir: \")",
          "for i in range(1, 13):",
          "    hasil = i * sifir",
          "    print(i, \"x\", sifir, \"=\", hasil)"
        ],
        "answer": 0,
        "lineTraps": {
          "1": "mc-f2-32-ulangan"
        },
        "explanation": "Baris pertama membuka dua kurungan `int(input(` tetapi hanya menutup satu kurungan `)`. Kurungan penutup kedua wajib ditambah."
      },
      {
        "id": "f2-3.2.2-q06",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Atur cara ini ingin mencetak integer `1` hingga `5` termasuk `5`, tetapi ia berhenti pada `4` (**ralat logik**). Klik baris yang perlu dibaiki.",
        "lines": [
          "jumlah = 0",
          "for nom in range(1, 5):",
          "    print(nom)",
          "    jumlah = jumlah + nom"
        ],
        "answer": 1,
        "lineTraps": {
          "3": "mc-f2-32-ulangan"
        },
        "explanation": "`range(1, 5)` hanya menjana `1, 2, 3, 4`. Untuk menyertakan `5`, ia perlu ditulis `range(1, 6)`."
      },
      {
        "id": "f2-3.2.2-q07",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mempunyai **ralat sintaks** kerana inden kenyataan `else:` tidak sejajar dengan `if`.",
        "lines": [
          "umur = 15",
          "if umur >= 13:",
          "    print(\"Sekolah Menengah\")",
          "  else:",
          "    print(\"Sekolah Rendah\")"
        ],
        "answer": 3,
        "lineTraps": {
          "2": "mc-f2-32-pilihan"
        },
        "explanation": "Merujuk TIP halaman 150 buku teks, inden kenyataan `else:` yang salah (tidak sejajar pada lajur yang sama dengan `if`) menghasilkan `IndentationError`."
      },
      {
        "id": "f2-3.2.2-q08",
        "kind": "mcq",
        "skill": "debug",
        "prompt": "Merujuk halaman 150 buku teks, apakah istilah bagi ralat dalam atur cara dan proses mencari serta menghapuskannya?",
        "options": [
          {
            "id": "a",
            "text": "Pepijat (bug); proses membaikinya ialah penyahpepijat (debugging)"
          },
          {
            "id": "b",
            "text": "Lelaran (iteration); proses membaikinya ialah pengitlakan (generalisation)",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "c",
            "text": "Pemalar (constant); proses membaikinya ialah umpukan (assignment)",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "d",
            "text": "Pengecam (identifier); proses membaikinya ialah kompilasi (compilation)",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Kesilapan dalam kod atur cara digelar pepijat (bug), manakala proses mencari dan menghapuskannya dipanggil penyahpepijat (debugging), juga ditulis penyahpepijatan."
      },
      {
        "id": "f2-3.2.2-q09",
        "kind": "mcq",
        "skill": "debug",
        "prompt": "Dalam Contoh 3.28 (ketua bersama 5 orang rakan menjalankan jualan amal), mengapakah rumus `ind_komisen = jum_komisen / 5` menghasilkan **ralat logik**?",
        "options": [
          {
            "id": "a",
            "text": "Pasukan ada 6 orang termasuk ketua, maka perlu dibahagi dengan 6"
          },
          {
            "id": "b",
            "text": "Simbol `/` tidak boleh digunakan untuk nombor perpuluhan dalam Python",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "c",
            "text": "Pembahagian dengan 5 mencetuskan `ZeroDivisionError` semasa larian",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "d",
            "text": "Pemboleh ubah tidak boleh mengandungi garis bawah `_`",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Ketua (1 orang) + 5 orang rakan = 6 orang ahli pasukan. Membahagi dengan 5 menghasilkan komisen individu yang salah (ralat logik)."
      },
      {
        "id": "f2-3.2.2-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Gelung `while` di bawah berulang tanpa henti. Apakah perubahan yang menjadikannya gelung terhingga?",
        code: "kira = 1\nwhile kira <= 5:\n    print(kira)",
        "options": [
          {
            "id": "a",
            "text": "Menambah kemas kini pemboleh ubah kawalan di dalam badan gelung"
          },
          {
            "id": "b",
            "text": "Menukar fungsi `print()` di dalam gelung kepada `input()` supaya gelung menunggu",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "c",
            "text": "Memadamkan tanda titik bertindih `:` pada hujung baris `while`",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Menukarkan syarat gelung kepada `while True:` supaya gelung sentiasa diuji",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Gelung `while` memerlukan kemas kini syarat/pembilang di dalam badan gelung supaya syarat `while` akhirnya menjadi `False` dan gelung berhenti."
      },
      {
        "id": "f2-3.2.2-q11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Mengapakah pengujian atur cara wajib dilakukan setiap kali baris kod ditulis, diubah atau dipadamkan?",
        "options": [
          {
            "id": "a",
            "text": "Untuk memastikan perubahan tidak memperkenalkan pepijat baharu"
          },
          {
            "id": "b",
            "text": "Supaya saiz fail `.py` menjadi lebih besar di dalam folder",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "c",
            "text": "Kerana Python memadamkan kod secara automatik jika tidak diuji",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "id": "d",
            "text": "Untuk menukarkan kod Python kepada bahasa mesin secara manual",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Setiap pengubahsuaian kod berisiko memperkenalkan ralat sintaks, masa larian atau logik baharu, maka pengujian berterusan memastikan atur cara masih bebas pepijat dan bertindak seperti yang diharapkan."
      },
      {
        id: "f2-3.2.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Raju berkata menguji atur cara tidak penting jika kod sudah siap ditulis. Pernyataan manakah menunjukkan bahawa dia salah?",
        options: [
          { id: "a", text: "Pengujian ialah sebahagian daripada pembangunan perisian" },
          { id: "b", text: "Pengujian ialah tugas pengguna selepas perisian dibeli" },
          { id: "c", text: "Pengujian hanya perlu bagi kod yang ditulis oleh murid" },
          { id: "d", text: "Pengujian menggantikan langkah menulis kod atur cara" },
        ],
        answer: "a",
        explanation: "Menguji atur cara ialah langkah yang tidak dapat dielakkan dalam pembangunan perisian. Pengujian memastikan atur cara bertindak seperti yang diharapkan.",
      },
      {
        id: "f2-3.2.2-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Dalam Contoh 3.28, sampel data dijejak pada carta alir dengan teknik semakan meja. Alat apakah yang diperlukan untuk teknik ini?",
        options: [
          { id: "a", text: "Pencetak dan pengimbas" },
          { id: "b", text: "Kamera dan mikrofon" },
          { id: "c", text: "Kertas dan pensel" },
          { id: "d", text: "Robot dan sensor" },
        ],
        answer: "c",
        explanation: "Semakan meja dilakukan dengan tangan. Nilai sampel data ditulis pada kertas langkah demi langkah dan hasilnya dibandingkan dengan output yang diingini.",
      },
      {
        id: "f2-3.2.2-q14",
        kind: "mcq",
        skill: "debug",
        prompt: "Semasa kod dilaksanakan dalam IDLE Python, mesej ralat muncul bersama **tanda merah** pada satu baris. Apakah maksudnya?",
        options: [
          { id: "a", text: "Baris itu mempunyai ralat logik sahaja" },
          { id: "b", text: "Baris itu mempunyai ralat sintaks" },
          { id: "c", text: "Baris itu telah lulus proses pengujian" },
          { id: "d", text: "Baris itu ialah dokumentasi atur cara" },
        ],
        answer: "b",
        explanation: "Tanda merah menunjukkan baris kod yang bermasalah sintaksnya, contohnya `else` tanpa titik bertindih. Ralat logik tidak memaparkan sebarang mesej.",
      },
      {
        id: "f2-3.2.2-q15",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara ini sepatutnya mengira turun daripada `5` hingga `1`, tetapi gelungnya **tidak berhenti**. Klik baris yang perlu dibaiki.",
        lines: [
          "kira = 5",
          "while kira > 0:",
          "    print(kira)",
          "    kira = kira + 1",
        ],
        answer: 3,
        lineTraps: { "1": "mc-f2-32-nyahpepijat" },
        explanation: "`kira` bertambah, maka syarat `kira > 0` sentiasa benar. Baris itu sepatutnya `kira = kira - 1` supaya gelung menjadi terhingga.",
      },
      {
        id: "f2-3.2.2-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Jumlah harga sepatutnya RM20, tetapi atur cara ini memaparkan RM10 (**ralat logik**). Klik baris yang diletakkan di tempat yang salah.",
        lines: [
          "for harga in [4, 6, 10]:",
          "    jumlah = 0",
          "    jumlah = jumlah + harga",
          "print(\"Jumlah: RM\", jumlah)",
        ],
        answer: 1,
        explanation: "`jumlah = 0` berada di dalam gelung, maka jumlah kembali kepada 0 pada setiap lelaran. Baris itu perlu diletakkan sebelum gelung `for`.",
      },
      {
        id: "f2-3.2.2-q17",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mempunyai **ralat sintaks** kerana simbol yang salah digunakan untuk membandingkan dua nilai.",
        lines: [
          "yuran = 100",
          "bayar = int(input(\"Bayaran: RM \"))",
          "if bayar = yuran:",
          "    print(\"Selesai\")",
          "else:",
          "    print(\"Belum selesai\")",
        ],
        answer: 2,
        explanation: "Tanda `=` menetapkan nilai kepada pemboleh ubah. Untuk membandingkan dua nilai, gunakan `==`, iaitu `if bayar == yuran:`.",
      },
      {
        id: "f2-3.2.2-q18",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara ini mengira purata markah **lima** orang murid, tetapi jawapannya terlalu besar (**ralat logik**). Klik baris yang perlu dibaiki.",
        lines: [
          "jumlah = 0",
          "for markah in [60, 70, 80, 90, 50]:",
          "    jumlah = jumlah + markah",
          "purata = jumlah / 4",
          "print(\"Purata:\", purata)",
        ],
        answer: 3,
        explanation: "Terdapat lima markah, maka jumlah mesti dibahagi dengan 5. Membahagi dengan bilangan yang salah memberi output yang salah tanpa mesej ralat.",
      },
      {
        id: "f2-3.2.2-q19",
        kind: "sort",
        skill: "analyse",
        prompt: "Asingkan setiap kod Python mengikut jenis ralatnya.",
        buckets: [
          { id: "b1", label: "Ralat sintaks" },
          { id: "b2", label: "Ralat masa larian" },
          { id: "b3", label: "Ralat logik" },
        ],
        cards: [
          { id: "c1", text: "`print(\"Hai\"`", bucket: "b1" },
          { id: "c2", text: "`if x > 5` ditulis tanpa `:`", bucket: "b1" },
          { id: "c3", text: "`print(10 / 0)`", bucket: "b2" },
          { id: "c4", text: "`int(\"abc\")`", bucket: "b2" },
          { id: "c5", text: "Purata dua nombor: `a + b / 2`", bucket: "b3" },
          { id: "c6", text: "Luas segi empat: `panjang + lebar`", bucket: "b3" },
        ],
        explanation: "Ralat sintaks melanggar peraturan bahasa. Ralat masa larian menghentikan atur cara semasa berjalan. Ralat logik memberi jawapan yang salah tanpa mesej ralat.",
      },
    ]
  },
  {
    "id": "f2-3.2.3",
    "code": "3.2.3",
    "title": "Gabungan Pelbagai Struktur Kawalan Python",
    "titleMs": "Gabungan Pelbagai Struktur Kawalan Python",
    "game": "code-complete",
    "objective": "Menghasilkan atur cara Python yang dinamik dan interaktif dengan menggabungkan struktur kawalan jujukan, pilihan, pilihan bersarang dan ulangan.",
    "draw": 9,
    "items": [
      {
        "id": "f2-3.2.3-q01",
        "kind": "input",
        "skill": "apply",
        "prompt": "Merujuk Contoh 3.29 buku teks (permainan meneka nombor Yoke Lian), lengkapkan nilai boolean untuk menghentikan gelung `while teka == True:` sebaik sahaja pengguna meneka nombor rahsia dengan betul:\n\n```python\nif rahsia == nombor:\n    teka = ____\n```",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "0",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "answer": "True",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "explanation": "Menetapkan `teka = False` menyebabkan syarat `while teka == True:` bernilai palsu pada semakan seterusnya lalu menamatkan permainan."
      },
      {
        "id": "f2-3.2.3-q02",
        "kind": "input",
        "skill": "apply",
        "prompt": "Dalam Contoh 3.29, setelah tekaan betul, atur cara memaparkan `\"Syabas!\"` sebanyak 5 kali menggunakan `for i in range(____):`. Apakah integer yang perlu diisi?",
        "accept": [
          "5"
        ],
        "placeholder": "Taip integer...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "6",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`range(5)` menjana `0, 1, 2, 3, 4` iaitu tepat 5 lelaran untuk mencetak `Syabas!` sebanyak lima kali."
      },
      {
        "id": "f2-3.2.3-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Jejak output akhir `bil_genap` bagi gabungan gelung `for` dan pilihan `if` berikut:\n\n```python\nbil_genap = 0\nfor n in range(1, 8):\n    if n % 2 == 0:\n        bil_genap = bil_genap + 1\nprint(bil_genap)\n```",
        "accept": [
          "3"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "7",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "answer": "12",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "explanation": "`range(1, 8)` menguji `1, 2, 3, 4, 5, 6, 7`. Nombor genap di dalamnya ialah `2, 4, 6` iaitu sebanyak `3` nombor."
      },
      {
        "id": "f2-3.2.3-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Jejak nilai `jumlah` yang dicetak oleh kod gabungan berikut:\n\n```python\njumlah = 0\nfor x in [10, -5, 20, -3, 15]:\n    if x > 0:\n        jumlah = jumlah + x\nprint(jumlah)\n```",
        "accept": [
          "45"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "3",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "answer": "37",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "explanation": "Syarat `if x > 0:` hanya memilih nombor positif `10, 20, 15`. Hasil tambahnya ialah `10 + 20 + 15 = 45`."
      },
      {
        "id": "f2-3.2.3-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Dalam atur cara kuiz matematik 5 soalan (halaman 165 buku teks), setiap jawapan betul menambah 20 markah:\n\n```python\nskor = 0\nfor s in range(1, 6):\n    jawapan = int(input(\"Berapakah \" + str(s) + \" x 2? \"))\n    if jawapan == s * 2:\n        skor = skor + 20\nprint(skor)\n```\n\nBerapakah nilai `skor` yang dicetak jika murid menjawab **4 soalan betul** dan **1 salah**?",
        "accept": [
          "80"
        ],
        "placeholder": "Taip markah...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "answer": "100",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "explanation": "Gelung `for` bertanya 5 soalan (`s` = 1 hingga 5). Cabang `if jawapan == s * 2:` menambah 20 markah setiap kali jawapan betul, iaitu sebanyak 4 kali (`4 × 20 = 80`)."
      },
      {
        "id": "f2-3.2.3-q06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output yang dicetak oleh segmen kod berikut?\n\n```python\nkira_a = 0\nfor huruf in \"MALAYSIA\":\n    if huruf == \"A\":\n        kira_a = kira_a + 1\nprint(kira_a)\n```",
        "accept": [
          "3"
        ],
        "placeholder": "Taip bilangan...",
        "traps": [
          {
            "answer": "2",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "answer": "8",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "explanation": "Gelung `for` menyemak setiap aksara dalam `\"MALAYSIA\"` dan mengira aksara `\"A\"`, iaitu sebanyak `3` kali."
      },
      {
        "id": "f2-3.2.3-q07",
        "kind": "mcq",
        "skill": "analyse",
        "prompt": "Merujuk Rajah 3.16 buku teks, apakah tujuan utama menggabungkan pelbagai struktur kawalan dalam sesebuah atur cara?",
        "options": [
          {
            "id": "a",
            "text": "Menghasilkan atur cara yang dinamik dan boleh melakukan pelbagai fungsi"
          },
          {
            "id": "b",
            "text": "Mengelakkan penggunaan sebarang pemboleh ubah dalam ingatan komputer",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "id": "c",
            "text": "Menghadkan atur cara supaya hanya mempunyai satu fungsi stereotaip sahaja",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "id": "d",
            "text": "Menggantikan keperluan menguji atur cara",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "answer": "a",
        "explanation": "Penggabungan jujukan, pilihan, pilihan bersarang dan ulangan menjadikan aplikasi dunia sebenar lebih dinamik, menarik dan pelbagai fungsi."
      },
      {
        "id": "f2-3.2.3-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Satu atur cara permainan meneka nombor menetapkan nombor rahsia, meminta tekaan berulang kali sehingga betul, memberi petunjuk sama ada tekaan terlalu besar atau terlalu kecil, kemudian mencetak \"Syabas!\" sebanyak 5 kali. Struktur kawalan manakah yang digunakan bersama-sama?",
        "options": [
          {
            "id": "a",
            "text": "Jujukan, gelung `while`, pilihan `if-elif` dan gelung `for`"
          },
          {
            "id": "b",
            "text": "Struktur kawalan jujukan semata-mata tanpa sebarang syarat",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "Jujukan dan satu pernyataan `if` tunggal tanpa sebarang gelung",
            "misconception": "mc-f2-32-pilihan"
          },
          {
            "id": "d",
            "text": "Jujukan dan gelung `for` sahaja tanpa struktur pilihan",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "answer": "a",
        "explanation": "Atur cara ini menggabungkan pengisytiharan jujukan, gelung `while` untuk meneka sehingga betul, struktur pilihan untuk memberi petunjuk lebih besar/kecil, dan gelung `for` untuk mencetak 'Syabas!' 5 kali."
      },
      {
        "id": "f2-3.2.3-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam satu permainan meneka nombor, pemain diberi 3 peluang. Mengapakah syarat gelung `while` digabungkan dengan semakan bilangan peluang?",
        "options": [
          {
            "id": "a",
            "text": "Supaya permainan tamat apabila tekaan betul atau peluang habis"
          },
          {
            "id": "b",
            "text": "Supaya pemain terus meneka tanpa had sehingga tekaan betul",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "Supaya gelung berhenti selepas tekaan pertama walaupun tekaan salah",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "id": "d",
            "text": "Supaya fungsi `input()` tidak perlu dipanggil di dalam gelung",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "answer": "a",
        "explanation": "Menggabungkan syarat peluang cubaan dengan `if-else` di dalam `while` membolehkan permainan tamat sama ada apabila tekaan betul atau apabila bilangan cubaan pemain habis, jadi aliran permainan adil dan terhingga."
      },
      {
        "id": "f2-3.2.3-q10",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python bagi permainan ringkas meneka nombor rahsia `49` sehingga pengguna memasukkan tekaan yang tepat.",
        "steps": [
          {
            "id": "s1",
            "text": "rahsia = 49"
          },
          {
            "id": "s2",
            "text": "teka = True"
          },
          {
            "id": "s3",
            "text": "while teka == True:"
          },
          {
            "id": "s4",
            "text": "    nombor = int(input(\"Masukkan tekaan: \"))"
          },
          {
            "id": "s5",
            "text": "    if nombor == rahsia:"
          },
          {
            "id": "s6",
            "text": "        print(\"Syabas! Tekaan tepat.\")"
          },
          {
            "id": "s7",
            "text": "        teka = False"
          },
          {
            "id": "s8",
            "text": "    else:"
          },
          {
            "id": "s9",
            "text": "        print(\"Cuba lagi!\")"
          }
        ],
        "altOrders": [["s2", "s1", "s3", "s4", "s5", "s6", "s7", "s8", "s9"], ["s1", "s2", "s3", "s4", "s5", "s7", "s6", "s8", "s9"], ["s2", "s1", "s3", "s4", "s5", "s7", "s6", "s8", "s9"]],
        "misconception": "mc-f2-32-gabungan",
        "explanation": "Pemalar `rahsia` dan bendera `teka = True` ditetapkan di luar gelung (dalam mana-mana urutan); di dalam `while`, input dibaca dan disemak menggunakan `if-else`. Apabila tekaan tepat, mesej tahniah dicetak dan `teka = False` dikemas kini (kedua-dua baris ini boleh ditukar tempat) supaya gelung berhenti."
      },
      {
        "id": "f2-3.2.3-q11",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python untuk membaca markah 5 orang murid menggunakan gelung `for` dan mengira berapa orang yang lulus (`>= 40`).",
        "steps": [
          {
            "id": "s1",
            "text": "bil_lulus = 0"
          },
          {
            "id": "s2",
            "text": "for i in range(1, 6):"
          },
          {
            "id": "s3",
            "text": "    markah = int(input(\"Masukkan markah murid: \"))"
          },
          {
            "id": "s4",
            "text": "    if markah >= 40:"
          },
          {
            "id": "s5",
            "text": "        bil_lulus = bil_lulus + 1"
          },
          {
            "id": "s6",
            "text": "print(\"Bilangan murid lulus:\", bil_lulus)"
          }
        ],
        "misconception": "mc-f2-32-gabungan",
        "explanation": "`bil_lulus` disifarkan sebelum gelung, `for i in range(1, 6):` mengulang 5 kali dengan semakan `if markah >= 40:` di dalamnya, dan jumlah akhir dicetak di luar gelung."
      },
      {
        id: "f2-3.2.3-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah aplikasi hanya mempunyai satu fungsi yang terhad dan dianggap stereotaip. Apakah kesan yang mungkin berlaku?",
        options: [
          { id: "a", text: "Pengguna perlu menulis kod atur caranya" },
          { id: "b", text: "Komputer tidak dapat melaksanakan kodnya" },
          { id: "c", text: "Aplikasi itu menjadi lebih dinamik" },
          { id: "d", text: "Pengguna tidak berminat menggunakannya" },
        ],
        answer: "d",
        explanation: "Atur cara dengan fungsi terhad kurang menarik. Penggabungan pelbagai struktur kawalan menghasilkan atur cara yang mempunyai pelbagai fungsi dan seronok digunakan.",
      },
      {
        id: "f2-3.2.3-q13",
        kind: "input",
        skill: "recall",
        prompt: "Kumpulan anda menulis dokumentasi dalam kod Python supaya ahli lain mudah memahaminya. Taip **simbol** yang digunakan untuk dokumentasi itu.",
        accept: ["#", "# (hash)", "tag #", "tanda #", "simbol #", "hash", "hashtag", "tanda pagar"],
        inputMode: "text",
        placeholder: "Taip satu simbol",
        explanation: "Tag `#` digunakan untuk dokumentasi. Ahli kumpulan dapat membaca penerangan itu dan memahami atur cara dengan lebih mudah.",
      },
      {
        id: "f2-3.2.3-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam permainan meneka nombor Contoh 3.29, mengapakah `rahsia` dijadikan pemalar tetapi `nombor` ialah pemboleh ubah?",
        options: [
          { id: "a", text: "Nombor rahsia lebih besar daripada tekaan" },
          { id: "b", text: "Tekaan tetap, tetapi nombor rahsia berubah" },
          { id: "c", text: "Kedua-duanya berubah pada setiap lelaran" },
          { id: "d", text: "Nombor rahsia tetap, tetapi tekaan berubah" },
        ],
        answer: "d",
        explanation: "Nilai `rahsia` kekal sama sepanjang permainan. `nombor` pula menerima tekaan baharu daripada pengguna pada setiap lelaran.",
      },
      {
        id: "f2-3.2.3-q15",
        kind: "input",
        skill: "trace",
        prompt: "Mei Ling menyimpan RM3 pada hari ganjil dan RM8 pada hari genap sehingga simpanannya RM20 atau lebih. Apakah output bagi segmen kod ini?\n\n```python\nwang = 0\nhari = 0\nwhile wang < 20:\n    hari = hari + 1\n    if hari % 2 == 0:\n        wang = wang + 8\n    else:\n        wang = wang + 3\nprint(hari)\n```",
        accept: ["4"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "3", misconception: "mc-f2-32-ulangan" },
        ],
        explanation: "`wang` menjadi 3, 11, 14, kemudian 22. Selepas hari ke-4, syarat `wang < 20` palsu dan gelung berhenti, maka `hari` ialah 4.",
      },
      {
        id: "f2-3.2.3-q16",
        kind: "input",
        skill: "trace",
        prompt: "Jejak segmen kod gabungan gelung dan pilihan ini. Apakah outputnya?\n\n```python\ns = 0\nfor n in [12, 45, 30, 38]:\n    if n > s:\n        s = n\nprint(s)\n```",
        accept: ["45"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "38", misconception: "mc-f2-32-gabungan" },
        ],
        explanation: "`s` hanya berubah apabila `n` lebih besar daripada `s`: 0 menjadi 12, kemudian 45. Nilai 30 dan 38 tidak melebihi 45, maka 45 dipaparkan.",
      },
      {
        id: "f2-3.2.3-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun kod log masuk berdasarkan Contoh 3.27. Pengguna memasukkan id **sekali**, dan diminta mencuba lagi selagi id bukan `123`. Selepas berjaya, `Selamat datang` dipaparkan tiga kali.",
        steps: [
          { id: "s1", text: "jawab = int(input(\"Masukkan nombor id anda: \"))" },
          { id: "s2", text: "while jawab != 123:" },
          { id: "s3", text: "    jawab = int(input(\"Id salah. Cuba lagi: \"))" },
          { id: "s4", text: "for i in range(3):" },
          { id: "s5", text: "    print(\"Selamat datang\")" },
        ],
        misconception: "mc-f2-32-gabungan",
        explanation: "`while` menyemak id yang sudah dimasukkan, maka input pertama mesti berada sebelumnya. Gelung `for` hanya dicapai selepas id yang betul diterima.",
      },
      {
        id: "f2-3.2.3-q18",
        kind: "mcq",
        skill: "trace",
        prompt: "Kod ini menyemak satu tekaan dalam permainan meneka nombor. Apakah outputnya?\n\n```python\nrahsia = 49\nnombor = 60\nif rahsia == nombor:\n    print(\"Syabas\")\nif rahsia < nombor:\n    print(\"Terlalu besar\")\nif rahsia > nombor:\n    print(\"Terlalu kecil\")\n```",
        options: [
          { id: "a", text: "Terlalu besar" },
          { id: "b", text: "Syabas" },
          { id: "c", text: "Terlalu kecil" },
          { id: "d", text: "Syabas dan Terlalu besar" },
        ],
        answer: "a",
        explanation: "`rahsia < nombor` bermaksud 49 < 60, iaitu benar. Tekaan 60 lebih besar daripada nombor rahsia, maka `Terlalu besar` dipaparkan.",
      },
    ]
  },
  {
    "id": "f2-3.2",
    "code": "3.2",
    "title": "Cabaran Penguasaan Bab 3: Struktur Kod Arahan",
    "titleMs": "Cabaran Penguasaan Bab 3: Struktur Kod Arahan",
    "boss": true,
    "game": "escape-room",
    "objective": "Menguasai keseluruhan struktur kod arahan Python merangkumi jujukan, pilihan, pilihan bersarang, ulangan, penyahpepijatan dan gabungan pelbagai struktur kawalan.",
    "draw": 9,
    "items": [
      {
        "id": "f2-3.2-b01",
        "kind": "order",
        "skill": "apply",
        "prompt": "Pintu 1: Susun kod Python Program Jualan Amal (Contoh 3.28 yang telah dibaiki) untuk menentukan kadar komisen berdasarkan `jum_jualan`.",
        "steps": [
          {
            "id": "s1",
            "text": "if jum_jualan > 800:"
          },
          {
            "id": "s2",
            "text": "    komisen = 0.08"
          },
          {
            "id": "s3",
            "text": "elif jum_jualan > 500:"
          },
          {
            "id": "s4",
            "text": "    komisen = 0.05"
          },
          {
            "id": "s5",
            "text": "else:"
          },
          {
            "id": "s6",
            "text": "    komisen = 0"
          },
          {
            "id": "s7",
            "text": "jum_komisen = jum_jualan * komisen"
          }
        ],
        "misconception": "mc-f2-32-nyahpepijat",
        "explanation": "Syarat tertinggi `> 800` disemak dahulu, diikuti `elif jum_jualan > 500:`, kemudian `else: komisen = 0`, sebelum `jum_komisen` dikira."
      },
      {
        "id": "f2-3.2-b02",
        "kind": "order",
        "skill": "apply",
        "prompt": "Pintu 2: Susun atur cara gabungan untuk menjumlahkan hanya nombor ganjil daripada `1` hingga `9`.",
        "steps": [
          {
            "id": "s1",
            "text": "hasil_tambah = 0"
          },
          {
            "id": "s2",
            "text": "for n in range(1, 10):"
          },
          {
            "id": "s3",
            "text": "    if n % 2 != 0:"
          },
          {
            "id": "s4",
            "text": "        hasil_tambah = hasil_tambah + n"
          },
          {
            "id": "s5",
            "text": "print(\"Jumlah ganjil:\", hasil_tambah)"
          }
        ],
        "misconception": "mc-f2-32-gabungan",
        "explanation": "`range(1, 10)` menguji 1 hingga 9; `if n % 2 != 0:` memilih nombor ganjil untuk ditambah ke dalam `hasil_tambah`, kemudian mencetaknya selepas gelung tamat."
      },
      {
        "id": "f2-3.2-b03",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Pintu 3: Klik baris yang mengandungi **ralat masa larian** (`NameError`) kerana kesalahan ejaan pemboleh ubah seperti dalam Contoh 3.28 buku teks.",
        "lines": [
          "buah = 300.0",
          "minuman = 250.0",
          "jum_jualan = buah + minuman",
          "print(\"Jumlah jualan: RM\", round(jumjualan, 2))"
        ],
        "answer": 3,
        "lineTraps": {
          "2": "mc-f2-32-nyahpepijat"
        },
        "explanation": "Pemboleh ubah diisytiharkan sebagai `jum_jualan`, tetapi baris ke-4 menulis `jumjualan` tanpa garis bawah lalu mencetuskan `NameError`."
      },
      {
        "id": "f2-3.2-b04",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Pintu 4: Klik baris yang menyebabkan `print(\"Tamat kiraan\")` dicetak berulang kali pada setiap lelaran dan bukannya sekali sahaja pada akhir atur cara (**ralat logik inden**).",
        "lines": [
          "for k in range(1, 4):",
          "    print(\"Langkah\", k)",
          "    print(\"Tamat kiraan\")"
        ],
        "answer": 2,
        "lineTraps": {
          "0": "mc-f2-32-ulangan"
        },
        "explanation": "Baris `print(\"Tamat kiraan\")` terinden di dalam blok `for`, menyebabkannya berulang 3 kali. Ia perlu diletakkan tanpa inden pada permulaan baris."
      },
      {
        "id": "f2-3.2-b05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 5: Apakah nilai akhir `jumlah` bagi kod berikut?\n\n```python\njumlah = 0\nfor i in range(2, 9, 2):\n    jumlah = jumlah + i\nprint(jumlah)\n```",
        "accept": [
          "20"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "12",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "30",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "`range(2, 9, 2)` menjana `2, 4, 6, 8` (`9` tidak termasuk). Hasil tambahnya ialah `2 + 4 + 6 + 8 = 20`."
      },
      {
        "id": "f2-3.2-b06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 6: Apakah output bagi pilihan bersarang ini apabila `a = 12` dan `b = 12`?\n\n```python\nif a < b:\n    print(\"Kecil\")\nelse:\n    if a > b:\n        print(\"Besar\")\n    else:\n        print(\"Sama\")\n```",
        "accept": [
          "Sama"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "Kecil",
            "misconception": "mc-f2-32-bersarang"
          },
          {
            "answer": "Besar",
            "misconception": "mc-f2-32-bersarang"
          }
        ],
        "explanation": "`12 < 12` ialah `False` dan `12 > 12` juga `False`, maka aliran sampai ke `else:` dalaman dan mencetak `Sama`."
      },
      {
        "id": "f2-3.2-b07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 7: Berapa kalikah gelung `while` ini berulang sebelum berhenti?\n\n```python\nn = 16\nwhile n > 1:\n    n = n // 2\n```",
        "accept": [
          "4"
        ],
        "placeholder": "Taip bilangan lelaran...",
        "traps": [
          {
            "answer": "3",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "5",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "answer": "8",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "explanation": "Jejak nilai `n`: `16 → 8` (1), `8 → 4` (2), `4 → 2` (3), `2 → 1` (4). Apabila `n = 1`, syarat `1 > 1` palsu lalu berhenti selepas `4` lelaran."
      },
      {
        "id": "f2-3.2-b08",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 8: Dalam Contoh 3.28 yang telah dibaiki, jika `jum_jualan = 900` (`komisen = 0.08`) dibahagikan sama rata kepada `6` orang ahli pasukan, berapakah komisen individu (RM) bagi setiap ahli?",
        "accept": [
          "12",
          "12.0",
          "12.00",
          "RM12",
          "RM12.0",
          "RM12.00"
        ],
        "placeholder": "Taip nilai RM...",
        "traps": [
          {
            "answer": "9",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "answer": "72",
            "misconception": "mc-f2-32-nyahpepijat"
          },
          {
            "answer": "14.4",
            "misconception": "mc-f2-32-nyahpepijat"
          }
        ],
        "explanation": "`jum_komisen = 900 * 0.08 = 72`. Dibahagikan kepada 6 orang ahli (`72 / 6`), setiap ahli menerima RM `12`."
      },
      {
        "id": "f2-3.2-b09",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Pintu 9: Senarai nombor manakah yang dijana oleh `range(10, 0, -3)`?",
        "options": [
          {
            "id": "a",
            "text": "10, 7, 4, 1"
          },
          {
            "id": "b",
            "text": "10, 7, 4, 1, 0",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "c",
            "text": "10, 9, 8, 7",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "7, 4, 1, -2",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "Bermula pada `10` dengan langkah `-3`: `10, 7, 4, 1`. Langkah seterusnya `-2` tidak disertakan kerana telah melepasi batas henti `0`."
      },
      {
        "id": "f2-3.2-b10",
        "kind": "mcq",
        "skill": "analyse",
        "prompt": "Pintu 10: Struktur kawalan manakah paling sesuai untuk meminta pengguna memasukkan nombor PIN ATM sehingga PIN yang betul dimasukkan?",
        "options": [
          {
            "id": "a",
            "text": "Gabungan gelung `while` dan struktur pilihan `if-else`"
          },
          {
            "id": "b",
            "text": "Struktur kawalan jujukan sahaja",
            "misconception": "mc-f2-32-jujukan"
          },
          {
            "id": "c",
            "text": "Struktur pilihan `if-else` tunggal tanpa sebarang gelung",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "id": "d",
            "text": "Gelung `for` dengan `range(3)` tanpa struktur pilihan",
            "misconception": "mc-f2-32-ulangan"
          }
        ],
        "answer": "a",
        "explanation": "Bilangan cubaan pengguna tidak diketahui lebih awal, maka gelung `while` digabungkan dengan semakan `if-else` pada PIN yang dimasukkan."
      },
      {
        "id": "f2-3.2-b11",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Pintu 11: Apakah output bagi kod gabungan ini?\n\n```python\nteks = \"\"\nfor i in range(1, 5):\n    if i % 2 == 0:\n        teks = teks + \"G\"\n    else:\n        teks = teks + \"J\"\nprint(teks)\n```",
        "options": [
          {
            "id": "a",
            "text": "JGJG"
          },
          {
            "id": "b",
            "text": "GJGJ",
            "misconception": "mc-f2-32-gabungan"
          },
          {
            "id": "c",
            "text": "JGJGJ",
            "misconception": "mc-f2-32-ulangan"
          },
          {
            "id": "d",
            "text": "GGGG",
            "misconception": "mc-f2-32-gabungan"
          }
        ],
        "answer": "a",
        "explanation": "`i` mengambil nilai `1` (ganjil → J), `2` (genap → G), `3` (ganjil → J), dan `4` (genap → G), menghasilkan `JGJG`."
      },
      {
        id: "f2-3.2-b12",
        kind: "match",
        skill: "understand",
        prompt: "Pintu 12: Padankan setiap struktur kawalan dengan cara pelaksanaannya.",
        pairs: [
          { id: "p1", left: "Jujukan", right: "Baris demi baris dalam satu aliran dari atas ke bawah" },
          { id: "p2", left: "Pilihan", right: "Menyemak syarat untuk menentukan cabang yang dilaksanakan" },
          { id: "p3", left: "Pilihan bersarang", right: "Satu struktur pilihan berada di dalam struktur pilihan yang lain" },
          { id: "p4", left: "Ulangan", right: "Langkah tertentu dilaksanakan berulang kali" },
        ],
        explanation: "Empat struktur ini mengawal aliran atur cara dengan cara yang berbeza. Atur cara yang kompleks lazimnya menggabungkan beberapa struktur kawalan.",
      },
      {
        id: "f2-3.2-b13",
        kind: "sort",
        skill: "analyse",
        prompt: "Pintu 13: Asingkan setiap situasi mengikut gelung yang paling sesuai, berdasarkan sama ada bilangan lelaran diketahui.",
        buckets: [
          { id: "for", label: "Gelung `for`" },
          { id: "while", label: "Gelung `while`" },
        ],
        cards: [
          { id: "c1", text: "Memaparkan `Tahniah` sebanyak lima kali", bucket: "for", misconception: "mc-f2-32-ulangan" },
          { id: "c2", text: "Meminta id sehingga id yang betul dimasukkan", bucket: "while", misconception: "mc-f2-32-ulangan" },
          { id: "c3", text: "Membaca markah bagi 25 orang murid", bucket: "for", misconception: "mc-f2-32-ulangan" },
          { id: "c4", text: "Meneka nombor sehingga jawapan tepat", bucket: "while", misconception: "mc-f2-32-ulangan" },
          { id: "c5", text: "Mencetak sifir 7 dari 1 hingga 12", bucket: "for", misconception: "mc-f2-32-ulangan" },
          { id: "c6", text: "Menolak RM5 selagi baki masih mencukupi", bucket: "while", misconception: "mc-f2-32-ulangan" },
        ],
        explanation: "Gelung `for` dikawal dengan bilangan lelaran yang diketahui. Gelung `while` dikawal dengan keadaan, maka bilangan lelarannya tidak diketahui dari awal.",
      },
      {
        id: "f2-3.2-b14",
        kind: "multi",
        skill: "analyse",
        prompt: "Pintu 14: Teliti segmen kod ini. Pilih SEMUA pernyataan yang **benar**.\n\n```python\nfor n in [4, 9, 12]:\n    if n > 5:\n        print(n)\nprint(\"Tamat\")\n```",
        options: [
          { id: "a", text: "Gelung melaksanakan tiga lelaran" },
          { id: "b", text: "Nombor `4` dipaparkan" },
          { id: "c", text: "Nombor `9` dan `12` dipaparkan" },
          { id: "d", text: "`Tamat` dipaparkan tiga kali", misconception: "mc-f2-32-gabungan" },
          { id: "e", text: "Struktur pilihan berada di dalam gelung" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Terdapat tiga nilai dalam data, maka tiga lelaran berlaku, tetapi `if` hanya membenarkan nilai yang melebihi 5 dipaparkan. `print(\"Tamat\")` berada di luar gelung, jadi baris itu dilaksanakan sekali sahaja.",
      },
      {
        id: "f2-3.2-b15",
        kind: "bug",
        skill: "debug",
        prompt: "Pintu 15: Murid lulus jika markahnya **40 atau lebih**. Atur cara ini sepatutnya memaparkan 2, tetapi 1 dipaparkan. Klik baris yang mempunyai **ralat logik**.",
        lines: [
          "lulus = 0",
          "for markah in [40, 75, 38]:",
          "    if markah > 40:",
          "        lulus = lulus + 1",
          "print(\"Bilangan lulus:\", lulus)",
        ],
        answer: 2,
        explanation: "`markah > 40` tidak mengira murid yang mendapat tepat 40. Syarat yang betul ialah `markah >= 40`.",
      },
      {
        id: "f2-3.2-b16",
        kind: "input",
        skill: "trace",
        prompt: "Pintu 16: Jejak pilihan bersarang di dalam gelung ini. Apakah outputnya?\n\n```python\nmata = 0\nfor skor in [3, 8, 5]:\n    if skor > 4:\n        if skor > 7:\n            mata = mata + 2\n        else:\n            mata = mata + 1\nprint(mata)\n```",
        accept: ["3"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "4", misconception: "mc-f2-32-bersarang" },
        ],
        explanation: "Skor 3 tidak melepasi syarat pertama, maka tiada mata. Skor 8 memberi 2 mata dan skor 5 memberi 1 mata, jadi jumlahnya 3.",
      },
      {
        id: "f2-3.2-b17",
        kind: "order",
        skill: "apply",
        prompt: "Pintu 17: Susun kod yang menyemak **setiap** nombor yang dimasukkan sama ada genap atau ganjil. Atur cara berhenti apabila pengguna memasukkan `0`.",
        steps: [
          { id: "s1", text: "nom = int(input(\"Nombor: \"))" },
          { id: "s2", text: "while nom != 0:" },
          { id: "s3", text: "    if nom % 2 == 0:" },
          { id: "s4", text: "        print(\"Genap\")" },
          { id: "s5", text: "    else:" },
          { id: "s6", text: "        print(\"Ganjil\")" },
          { id: "s7", text: "    nom = int(input(\"Nombor seterusnya: \"))" },
        ],
        misconception: "mc-f2-32-gabungan",
        explanation: "Input pertama diperlukan sebelum syarat `while` disemak. Nombor semasa disemak dahulu, kemudian nombor seterusnya diminta di hujung badan gelung.",
      },
      {
        id: "f2-3.2-b18",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pintu 18: Atur cara membaca markah 30 orang murid dan memaparkan `Lulus` atau `Gagal` bagi setiap seorang. Gabungan struktur kawalan manakah paling sesuai?",
        options: [
          { id: "a", text: "Kenyataan `if-else` sahaja tanpa sebarang gelung" },
          { id: "b", text: "Gelung `for` dengan `if-else` di dalamnya" },
          { id: "c", text: "Gelung `for` sahaja tanpa kenyataan pilihan" },
          { id: "d", text: "Struktur kawalan jujukan sahaja dari atas ke bawah" },
        ],
        answer: "b",
        explanation: "Bilangan murid diketahui, maka `for` sesuai. Setiap markah mempunyai dua keputusan, jadi `if-else` diletakkan di dalam gelung.",
      },
    ]
  }
];

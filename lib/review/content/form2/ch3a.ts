import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f2-31-jenis-data": "Mengelirukan jenis data int, float/double, char, str dan bool — Murid menganggap nombor bertitik perpuluhan ialah integer, terlupa bahawa nombor di dalam tanda petikan ialah string, atau tidak mengambil kira ruang kosong sebagai satu aksara dalam string.",
  "mc-f2-31-pengecam": "Melanggar syarat pengecam atau keliru pemboleh ubah dengan pemalar — Murid memulakan nama pemboleh ubah dengan digit atau meletakkan ruang kosong dalam pengecam, atau menyangka nilai pemalar berubah sepanjang pelaksanaan atur cara.",
  "mc-f2-31-io-jenis": "Terlupa menukar jenis data fungsi input() atau meletakkan tanda petikan pada pemboleh ubah print() — Murid menyangka input() memulangkan nombor secara automatik tanpa int()/float(), menyongsangkan susunan seperti input(float(...)), atau meletakkan tanda petikan pada nama pemboleh ubah dalam print().",
  "mc-f2-31-perbandingan": "Mengelirukan operator perbandingan (==, !=, >=, <=) dengan operator umpukan (=) — Murid menggunakan '=' untuk membandingkan dua nilai, atau terkeliru antara '<' dengan '<=' serta '>' dengan '>=' apabila kedua-dua operan mempunyai nilai yang sama.",
  "mc-f2-31-logik": "Tersalah menilai jadual kebenaran operator logik and, or dan not — Murid menyangka 'and' bernilai True apabila salah satu operan True, menyangka 'or' memerlukan kedua-dua operan True, atau gagal menyongsangkan keputusan dengan 'not'.",
  "mc-f2-31-ralat-kod": "Mengelirukan ralat sintaks, ralat masa larian dan ralat logik pada segmen kod — Murid gagal membezakan kesalahan ejaan sintaks (seperti printf atau tertinggal koma), ralat masa larian (pembahagian sifar atau gabung str + int), dan ralat logik (rumus salah tetapi kod berjaya dilaksanakan).",
  "mc-f2-31-operator-math": "Keliru fungsi operator modulus (%), eksponen (**) dan floor division (//) — Murid mengelirukan baki pembahagian (%) dengan hasil bahagi bulat (//), atau mendarab dengan 2 apabila melihat operator kuasa (** 2).",
  "mc-f2-31-nilai-perantaraan": "Melaporkan nilai perantaraan sebagai output akhir: murid berhenti pada langkah pengiraan pertengahan (seperti amaun diskaun) dan tidak menjejak pernyataan seterusnya sehingga nilai yang benar-benar dicetak."
};

export const checkpoints: Checkpoint[] = [
  {
    "id": "f2-3.1.1",
    "code": "3.1.1",
    "title": "Jenis Data dalam Segmen Kod",
    "titleMs": "Jenis Data dalam Segmen Kod",
    "game": "group-sort",
    "objective": "Menggunakan jenis data integer, boolean, double/float, char dan string dalam segmen kod Python.",
    "draw": 8,
    "items": [
      {
        "id": "f2-3.1.1-q01",
        "kind": "sort",
        "skill": "understand",
        "prompt": "Asingkan setiap nilai data berikut mengikut jenis data utamanya dalam pengaturcaraan.",
        "buckets": [
          {
            "id": "int",
            "label": "Integer (int)"
          },
          {
            "id": "float",
            "label": "Double / Float"
          },
          {
            "id": "str",
            "label": "String (str)"
          },
          {
            "id": "bool",
            "label": "Boolean (bool)"
          }
        ],
        "cards": [
          {
            "id": "c1",
            "text": "-25",
            "bucket": "int",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c2",
            "text": "0",
            "bucket": "int",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c3",
            "text": "3.142",
            "bucket": "float",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c4",
            "text": "-1.5",
            "bucket": "float",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c5",
            "text": "\"NEGARAKU\"",
            "bucket": "str",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c6",
            "text": "'123abc'",
            "bucket": "str",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c7",
            "text": "True",
            "bucket": "bool",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c8",
            "text": "False",
            "bucket": "bool",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "Integer ialah nombor bulat tanpa titik perpuluhan (-25, 0), double/float mempunyai titik perpuluhan (3.142, -1.5), string diapit tanda petikan, dan boolean hanya mempunyai nilai True atau False."
      },
      {
        "id": "f2-3.1.1-q02",
        "kind": "sort",
        "skill": "understand",
        "prompt": "Kelaskan contoh penggunaan data berikut kepada tiga pengelasan utama jenis data mengikut Rajah 3.2 buku teks.",
        "buckets": [
          {
            "id": "nombor",
            "label": "Nombor (Integer / Double)"
          },
          {
            "id": "teks",
            "label": "Teks (Char / String)"
          },
          {
            "id": "logik",
            "label": "Nilai Logik (Boolean)"
          }
        ],
        "cards": [
          {
            "id": "c1",
            "text": "Bilangan murid di dalam kelas: 32",
            "bucket": "nombor",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c2",
            "text": "Harga sepinggan nasi lemak: 3.50",
            "bucket": "nombor",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c3",
            "text": "Gred peperiksaan tunggal: 'A'",
            "bucket": "teks",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c4",
            "text": "Nama sekolah: \"SMK Seri Indah\"",
            "bucket": "teks",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c5",
            "text": "Status lulus ujian: True",
            "bucket": "logik",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c6",
            "text": "Keadaan lampu isyarat menyala: False",
            "bucket": "logik",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "Pengelasan jenis data terbahagi kepada tiga cabang utama: Nombor (integer & double), Teks (char & string), dan Nilai Logik (boolean Benar/Palsu)."
      },
      {
        "id": "f2-3.1.1-q03",
        "kind": "sort",
        "skill": "understand",
        "prompt": "Asingkan fungsi terbina dalam Python berikut mengikut tujuan penukaran atau pengolahan datanya.",
        "buckets": [
          {
            "id": "bulat",
            "label": "Nombor Bulat"
          },
          {
            "id": "perpuluhan",
            "label": "Nombor Perpuluhan"
          },
          {
            "id": "rentetan",
            "label": "Rentetan Aksara (String)"
          }
        ],
        "cards": [
          {
            "id": "c1",
            "text": "int(45.8)",
            "bucket": "bulat",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c2",
            "text": "int(\"120\")",
            "bucket": "bulat",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c3",
            "text": "float(45)",
            "bucket": "perpuluhan",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c4",
            "text": "round(12.3456, 2)",
            "bucket": "perpuluhan",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c5",
            "text": "str(2026)",
            "bucket": "rentetan",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c6",
            "text": "\"-\".join(\"ASK\")",
            "bucket": "rentetan",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "int() menukar nilai kepada integer, float() dan round(..., 2) mengolah nombor perpuluhan, manakala str() dan join() menghasilkan rentetan aksara (string)."
      },
      {
        id: "f2-3.1.1-q17",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap aksara (`char`) berikut kepada Huruf, Angka atau Simbol.",
        buckets: [
          { id: "b1", label: "Huruf" },
          { id: "b2", label: "Angka" },
          { id: "b3", label: "Simbol" },
        ],
        cards: [
          { id: "c1", text: "'Q'", bucket: "b1" },
          { id: "c2", text: "'m'", bucket: "b1" },
          { id: "c3", text: "'7'", bucket: "b2" },
          { id: "c4", text: "'0'", bucket: "b2" },
          { id: "c5", text: "'@'", bucket: "b3" },
          { id: "c6", text: "'#'", bucket: "b3" },
        ],
        explanation: "Jenis data `char` menyimpan satu aksara sahaja. Aksara itu boleh jadi huruf, angka atau simbol.",
      },
      {
        "id": "f2-3.1.1-q05",
        "kind": "sort",
        "skill": "understand",
        "prompt": "Asingkan pernyataan pengisytiharan Python berikut mengikut jenis data nilai yang dipegang oleh pemboleh ubah tersebut.",
        "buckets": [
          {
            "id": "int",
            "label": "int"
          },
          {
            "id": "float",
            "label": "float"
          },
          {
            "id": "str",
            "label": "str"
          }
        ],
        "cards": [
          {
            "id": "c1",
            "text": "umur = int(14)",
            "bucket": "int",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c2",
            "text": "suhu = -4",
            "bucket": "int",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c3",
            "text": "berat = float(45)",
            "bucket": "float",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c4",
            "text": "tinggi = 1.62",
            "bucket": "float",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c5",
            "text": "poskod = \"43000\"",
            "bucket": "str",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c6",
            "text": "lagu = str('Negaraku')",
            "bucket": "str",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "berat = float(45) menghasilkan 45.0 (float), manakala \"43000\" diapit tanda petikan maka jenis datanya ialah string (str) walaupun aksaranya terdiri daripada digit."
      },
      {
        "id": "f2-3.1.1-q06",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Berapakah bilangan aksara bagi nilai string `\"SAYA BIJAK\"` dalam Python?",
        "options": [
          {
            "id": "a",
            "text": "9 aksara",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "10 aksara"
          },
          {
            "id": "c",
            "text": "2 aksara",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "12 aksara",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "b",
        "explanation": "\"SAYA\" (4) + ruang kosong (1) + \"BIJAK\" (5) = 10 aksara. Ruang kosong di dalam string turut diambil kira sebagai satu aksara."
      },
      {
        "id": "f2-3.1.1-q07",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output yang dipaparkan oleh segmen kod Python berikut?\n\n```python\nberat = float(45)\nprint(berat)\n```",
        "options": [
          {
            "id": "a",
            "text": "45",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "45.0"
          },
          {
            "id": "c",
            "text": "\"45.0\"",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "float(45)",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "b",
        "explanation": "Fungsi float(45) menukarkan nombor bulat 45 kepada nilai nombor perpuluhan 45.0."
      },
      {
        "id": "f2-3.1.1-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam bahasa pengaturcaraan Python, bagaimanakah dua nilai logik bagi jenis data boolean ditulis dengan betul?",
        "options": [
          {
            "id": "a",
            "text": "true dan false",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "TRUE dan FALSE",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c",
            "text": "True dan False"
          },
          {
            "id": "d",
            "text": "Benar dan Palsu",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "c",
        "explanation": "Python peka huruf besar/kecil (case-sensitive): nilai boolean wajib ditulis dengan huruf pertama besar iaitu True (1) dan False (0)."
      },
      {
        "id": "f2-3.1.1-q09",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output bagi pernyataan Python `print(\"*\".join(\"KOD\"))`?",
        "options": [
          {
            "id": "a",
            "text": "K*O*D"
          },
          {
            "id": "b",
            "text": "*KOD*",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c",
            "text": "KOD*",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "*K*O*D*",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "a",
        "explanation": "Fungsi join() menyisipkan aksara '*' di antara setiap aksara dalam rentetan 'KOD', menghasilkan K*O*D."
      },
      {
        "id": "f2-3.1.1-q10",
        "kind": "mcq",
        "skill": "analyse",
        "prompt": "Jenis data manakah paling sesuai untuk menyimpan ukuran jejari bulatan berunit meter seperti `1.75` dalam pengiraan matematik yang jitu?",
        "options": [
          {
            "id": "a",
            "text": "Integer (int)",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "Double / Float"
          },
          {
            "id": "c",
            "text": "Boolean (bool)",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "Char (aksara)",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "b",
        "explanation": "Double atau float mewakili nombor yang mempunyai bahagian pecahan/titik perpuluhan supaya pengiraan matematik lebih jitu."
      },
      {
        id: "f2-3.1.1-q11",
        kind: "sort",
        skill: "understand",
        prompt: "Menurut buku teks, double dan float mewakili nombor bertitik perpuluhan. Asingkan setiap ciri mengikut jenis data yang betul.",
        buckets: [
          { id: "double", label: "Double" },
          { id: "float", label: "Float" },
        ],
        cards: [
          { id: "c1", text: "Memori 64 bit diperuntukkan", bucket: "double" },
          { id: "c2", text: "Memori 32 bit diperuntukkan", bucket: "float" },
          { id: "c3", text: "Tidak disokong oleh Python", bucket: "double" },
          { id: "c4", text: "Digunakan oleh Python untuk nombor perpuluhan", bucket: "float" },
          { id: "c5", text: "Pecahan bitnya 1, 11 dan 52", bucket: "double" },
          { id: "c6", text: "Pecahan bitnya 1, 8 dan 23", bucket: "float" },
        ],
        explanation: "Perbezaan double dan float ialah penggunaan memori: double 64 bit (1 + 11 + 52) dan float 32 bit (1 + 8 + 23). Python tidak menyokong double, jadi float digunakan untuk nombor bertitik perpuluhan.",
      },
      {
        id: "f2-3.1.1-q12",
        kind: "mcq",
        skill: "recall",
        prompt: "Bahasa pengaturcaraan manakah **tidak** mempunyai jenis data char dan mewakili semua aksara dengan string?",
        options: [
          { id: "a", text: "Java" },
          { id: "b", text: "Python" },
          { id: "c", text: "C++" },
          { id: "d", text: "C" },
        ],
        answer: "b",
        explanation: "C, C++, C# dan Java mengiktiraf jenis data char. Python tidak mempunyai char, jadi satu aksara pun disimpan sebagai string.",
      },
      {
        id: "f2-3.1.1-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah output bagi segmen kod Python ini?\n\n```python\nkata = \"KOMPUTER\"\nprint(kata[4])\n```",
        options: [
          { id: "a", text: "P" },
          { id: "b", text: "T" },
          { id: "c", text: "KOMP" },
          { id: "d", text: "U" },
        ],
        answer: "d",
        explanation: "Nombor dalam tanda `[ ]` ialah nombor indeks. Indeks 4 merujuk kepada aksara kelima, bukan aksara keempat, maka hasilnya `U`.",
      },
      {
        id: "f2-3.1.1-q14",
        kind: "sort",
        skill: "analyse",
        prompt: "Nilai logik boolean sering disebut `0` dan `1`. Diberi `x = 13`. Asingkan setiap ungkapan boolean mengikut nilai logiknya.",
        buckets: [
          { id: "satu", label: "Nilai 1" },
          { id: "sifar", label: "Nilai 0" },
        ],
        cards: [
          { id: "c1", text: "`x > 3`", bucket: "satu" },
          { id: "c2", text: "`x < 0`", bucket: "sifar" },
          { id: "c3", text: "`x == 13`", bucket: "satu" },
          { id: "c4", text: "`1 < x < 3`", bucket: "sifar" },
          { id: "c5", text: "`10 < x < 20`", bucket: "satu" },
          { id: "c6", text: "`x != 13`", bucket: "sifar", misconception: "mc-f2-31-perbandingan" },
        ],
        explanation: "Nilai 1 mewakili Benar dan nilai 0 mewakili Palsu. Gantikan `x` dengan 13, kemudian tentukan sama ada setiap perbandingan itu benar atau palsu.",
      },
      {
        id: "f2-3.1.1-q15",
        kind: "mcq",
        skill: "apply",
        prompt: "Aiman mempunyai `nama = \"Siti Aminah\"`. Pernyataan manakah memaparkan **bilangan aksara** dalam `nama`?",
        options: [
          { id: "a", text: "print(len(nama))" },
          { id: "b", text: "print(\"len(nama)\")", misconception: "mc-f2-31-io-jenis" },
          { id: "c", text: "print(nama[0])" },
          { id: "d", text: "print(nama * 2)" },
        ],
        answer: "a",
        explanation: "Fungsi `len()` menghitung bilangan aksara dalam string. Jika `len(nama)` diletakkan dalam tanda petikan, teks itu sendiri yang dipaparkan.",
      },
      {
        id: "f2-3.1.1-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah jenis data ditetapkan semasa pemboleh ubah diisytiharkan?",
        options: [
          { id: "a", text: "Supaya nilai pemboleh ubah itu tidak boleh diubah langsung" },
          { id: "b", text: "Supaya atur cara dapat berjalan tanpa sebarang ralat logik" },
          { id: "c", text: "Supaya atur cara mengenal pasti kegunaan pemboleh ubah itu" },
          { id: "d", text: "Supaya pengguna dapat melihat nilai pemboleh ubah pada skrin" },
        ],
        answer: "c",
        explanation: "Jenis data memberitahu atur cara kegunaan sesuatu pemboleh ubah dan membolehkannya disimpan dalam ingatan dengan berkesan.",
      },
      {
        id: "f2-3.1.1-q18",
        kind: "match",
        skill: "trace",
        prompt: "Padankan setiap ungkapan Python dengan hasilnya.",
        pairs: [
          { id: "p1", left: "`len(\"BUKU\")`", right: "4" },
          { id: "p2", left: "`int(\"7\") + 1`", right: "8" },
          { id: "p3", left: "`\"BUKU\"[0]`", right: "'B'" },
          { id: "p4", left: "`str(25)`", right: "'25'" },
        ],
        explanation: "`len()` mengira aksara, `int()` menukar teks kepada nombor bulat, `[0]` mengambil aksara pertama, dan `str()` menukar nombor kepada teks.",
      },
    ]
  },
  {
    "id": "f2-3.1.2",
    "code": "3.1.2",
    "title": "Pemboleh Ubah lawan Pemalar",
    "titleMs": "Pemboleh Ubah lawan Pemalar",
    "game": "odd-one-out",
    "objective": "Membezakan antara pemboleh ubah dan pemalar serta mengenal pasti syarat penamaan pengecam yang sah dalam segmen kod.",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.1.2-q01",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA nama pengecam pemboleh ubah yang SAH mengikut syarat penamaan dalam Python. Garis bawah `_` dibenarkan, seperti `jum_buku` dalam kod buku teks.",
        "options": [
          {
            "id": "a",
            "text": "jumlah_markah"
          },
          {
            "id": "b",
            "text": "2murid",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "c",
            "text": "nama penuh",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "purata2"
          }
        ],
        "answer": [
          "a",
          "d"
        ],
        "explanation": "Nama pemboleh ubah boleh mengandungi huruf, digit dan garis bawah (_), tetapi TIDAK boleh dimulakan dengan nombor (2murid) dan TIDAK boleh mempunyai ruang kosong (nama penuh)."
      },
      {
        "id": "f2-3.1.2-q02",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA nilai yang wajar diisytiharkan sebagai PEMALAR (nilai tetap) dalam sesebuah atur cara.",
        "options": [
          {
            "id": "a",
            "text": "Nilai Pi (3.142) dalam pengiraan luas bulatan"
          },
          {
            "id": "b",
            "text": "Markah ujian yang dimasukkan oleh setiap murid",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "c",
            "text": "Bilangan hari dalam seminggu (7)"
          },
          {
            "id": "d",
            "text": "Jumlah harga belian pelanggan yang berubah-ubah",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": [
          "a",
          "c"
        ],
        "explanation": "Pemalar menyimpan nilai tetap yang tidak berubah sepanjang pelaksanaan atur cara seperti Pi = 3.142 dan bilangan hari seminggu = 7."
      },
      {
        "id": "f2-3.1.2-q03",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA nama pengecam yang TIDAK SAH (akan mencetuskan ralat sintaks) dalam Python. Garis bawah `_` dibenarkan, seperti `jum_buku` dalam kod buku teks.",
        "options": [
          {
            "id": "a",
            "text": "kos tetap"
          },
          {
            "id": "b",
            "text": "kos_tetap",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "c",
            "text": "1st_skor"
          },
          {
            "id": "d",
            "text": "skorPertama",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": [
          "a",
          "c"
        ],
        "explanation": "'kos tetap' mengandungi ruang kosong manakala '1st_skor' bermula dengan digit nombor; kedua-duanya melanggar syarat pengecam."
      },
      {
        "id": "f2-3.1.2-q04",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA pernyataan yang BENAR tentang pemboleh ubah dalam pengaturcaraan komputer.",
        "options": [
          {
            "id": "a",
            "text": "Merupakan ruang storan ingatan komputer yang dilabelkan dengan pengecam"
          },
          {
            "id": "b",
            "text": "Nilainya boleh berubah atau dikemas kini semasa pelaksanaan atur cara"
          },
          {
            "id": "c",
            "text": "Nilainya kekal tetap dan dilarang berubah sepanjang atur cara berjalan",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Diisytiharkan dalam Python menggunakan tanda sama dengan (=)"
          }
        ],
        "answer": [
          "a",
          "b",
          "d"
        ],
        "explanation": "Pemboleh ubah ialah storan ingatan berlabel pengecam yang diumpukkan dengan tanda '=' dan nilainya boleh dimanipulasi/diubah oleh atur cara."
      },
      {
        "id": "f2-3.1.2-q05",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA nilai yang sesuai dijadikan PEMBOLEH UBAH dalam aplikasi kaunter bayaran kantin sekolah.",
        "options": [
          {
            "id": "a",
            "text": "Nama makanan yang dipilih oleh murid"
          },
          {
            "id": "b",
            "text": "Kuantiti pinggan yang dibeli"
          },
          {
            "id": "c",
            "text": "Nilai matematik Pi = 3.142",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Jumlah bayaran yang perlu dijelaskan"
          }
        ],
        "answer": [
          "a",
          "b",
          "d"
        ],
        "explanation": "Nama makanan, kuantiti dan jumlah bayaran berbeza mengikut setiap transaksi pengguna, maka ketiga-tiganya ialah pemboleh ubah."
      },
      {
        "id": "f2-3.1.2-q06",
        "kind": "multi",
        "skill": "analyse",
        "prompt": "Pilih SEMUA amalan terbaik semasa menamakan pengecam pemboleh ubah.",
        "options": [
          {
            "id": "a",
            "text": "Menggunakan nama yang menggambarkan nilai yang dipegang (contohnya `luas_bulatan`)"
          },
          {
            "id": "b",
            "text": "Menggunakan garis bawah `_` bagi menggantikan ruang kosong antara perkataan"
          },
          {
            "id": "c",
            "text": "Memulakan setiap pengecam dengan angka supaya mudah disusun",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Meletakkan simbol khas seperti `@` atau `$` di tengah pengecam",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": [
          "a",
          "b"
        ],
        "explanation": "Nama pengecam hendaklah bermakna serta menggunakan garis bawah (_) untuk memisahkan perkataan tanpa ruang kosong atau simbol khas lain. Peraturan pada halaman 91 buku teks hanya menyebut huruf dan digit, tetapi kod buku teks sendiri menggunakan garis bawah, contohnya `jum_buku` (halaman 110)."
      },
      {
        "id": "f2-3.1.2-q07",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam pernyataan Python `nama = str(\"Daniel\")`, apakah peranan perkataan `nama`?",
        "options": [
          {
            "id": "a",
            "text": "Jenis data bagi nilai Daniel",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "b",
            "text": "Pengecam bagi pemboleh ubah"
          },
          {
            "id": "c",
            "text": "Nilai pemalar yang disimpan",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Fungsi penukaran rentetan",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "b",
        "explanation": "Merujuk Rajah 3.9 buku teks, 'nama' ialah pengecam bagi pemboleh ubah, 'str' ialah jenis data, dan 'Daniel' ialah nilai yang disimpan."
      },
      {
        "id": "f2-3.1.2-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah perbezaan utama antara pemboleh ubah dengan pemalar dalam segmen kod?",
        "options": [
          {
            "id": "a",
            "text": "Pemalar tidak disimpan di dalam ingatan komputer manakala pemboleh ubah disimpan",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "b",
            "text": "Nilai pemboleh ubah boleh diubah semasa pelaksanaan atur cara, manakala nilai pemalar kekal tetap"
          },
          {
            "id": "c",
            "text": "Pemalar hanya boleh menyimpan teks, manakala pemboleh ubah hanya menyimpan nombor",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Pemboleh ubah tidak memerlukan pengecam dalam segmen kod",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "b",
        "explanation": "Kedua-duanya disimpan dalam ingatan komputer, tetapi nilai pemboleh ubah boleh berubah manakala nilai pemalar kekal sama sepanjang pelaksanaan atur cara."
      },
      {
        "id": "f2-3.1.2-q09",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output akhir bagi segmen kod Python berikut?\n\n```python\nmarkah = 65\nmarkah = 82\nprint(markah)\n```",
        "options": [
          {
            "id": "a",
            "text": "65",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "b",
            "text": "82"
          },
          {
            "id": "c",
            "text": "147",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "markah",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "answer": "b",
        "explanation": "Apabila pemboleh ubah `markah` diumpukkan nilai baharu 82, nilai asal 65 digantikan dengan 82 di dalam storan ingatan."
      },
      {
        "id": "f2-3.1.2-q10",
        "kind": "mcq",
        "skill": "debug",
        "prompt": "Mengapakah pernyataan `jumlah kos = 25.50` menghasilkan ralat sintaks dalam Python?",
        "options": [
          {
            "id": "a",
            "text": "Nilai 25.50 bukan integer",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "Nama pengecam `jumlah kos` mengandungi ruang kosong"
          },
          {
            "id": "c",
            "text": "Tanda `=` tidak dibenarkan dalam Python",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "d",
            "text": "Huruf kecil tidak dibenarkan pada pengecam",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "b",
        "explanation": "Nama pemboleh ubah tidak boleh mengandungi ruang kosong; ia sepatutnya ditulis seperti `jumlah_kos = 25.50`."
      },
      {
        "id": "f2-3.1.2-q11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Simbol manakah digunakan untuk mengumpukkan (menetapkan) sesuatu nilai kepada pemboleh ubah dalam Python?",
        "options": [
          {
            "id": "a",
            "text": "==",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "b",
            "text": "="
          },
          {
            "id": "c",
            "text": "!=",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "d",
            "text": "->",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "b",
        "explanation": "Tanda sama dengan tunggal (=) ialah operator umpukan untuk menetapkan nilai kepada pengecam pemboleh ubah."
      },
      {
        "id": "f2-3.1.2-q12",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam segmen kod mengira luas bulatan `pi = 3.142` diikuti `luas = pi * jejari * jejari`, pengecam manakah bertindak sebagai pemalar?",
        "options": [
          {
            "id": "a",
            "text": "pi"
          },
          {
            "id": "b",
            "text": "jejari",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "c",
            "text": "luas",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "Tiada pemalar",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "a",
        "explanation": "Nilai pi (3.142) ialah pemalar matematik yang kekal tetap bagi sebarang ukuran jejari yang dimasukkan."
      },
      {
        id: "f2-3.1.2-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Atur cara jualan tiket menggunakan bilangan tiket dalam banyak pengiraan. Mengapakah bilangan itu wajar disimpan dalam pemboleh ubah `bil_tiket`?",
        options: [
          { id: "a", text: "Data itu tidak perlu disimpan dalam ingatan komputer" },
          { id: "b", text: "Data itu akan dipaparkan pada skrin secara automatik" },
          { id: "c", text: "Data itu tidak perlu diberi sebarang pengecam" },
          { id: "d", text: "Data itu perlu digunakan berulang kali oleh atur cara" },
        ],
        answer: "d",
        explanation: "Pemboleh ubah mewakili data yang perlu digunakan berulang kali. Atur cara hanya perlu merujuk pengecam `bil_tiket` setiap kali bilangan itu diperlukan.",
      },
      {
        id: "f2-3.1.2-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Semasa pemboleh ubah diisytiharkan, ruang ingatan komputer ditempah berdasarkan apa?",
        options: [
          { id: "a", text: "Panjang nama pengecamnya" },
          { id: "b", text: "Jenis data pemboleh ubah itu" },
          { id: "c", text: "Bilangan baris dalam kod" },
          { id: "d", text: "Saiz skrin komputer pengguna" },
        ],
        answer: "b",
        explanation: "Ruang ingatan ditempah berdasarkan jenis data yang diberi. Contohnya, double memerlukan 64 bit tetapi float memerlukan 32 bit.",
      },
      {
        id: "f2-3.1.2-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang memperuntukkan tempat dan menetapkan saiz ingatan bagi sesuatu pemboleh ubah?",
        options: [
          { id: "a", text: "Pengguna" },
          { id: "b", text: "Monitor" },
          { id: "c", text: "Pentafsir" },
          { id: "d", text: "Papan kekunci" },
        ],
        answer: "c",
        explanation: "Pentafsir memperuntukkan tempat dan menetapkan saiz ingatan apabila pemboleh ubah diisytiharkan. Pengguna tidak perlu melakukannya sendiri.",
      },
      {
        id: "f2-3.1.2-q16",
        kind: "multi",
        skill: "understand",
        prompt: "Berdasarkan Jadual 3.4, pilih SEMUA ciri **pemalar**.",
        options: [
          { id: "a", text: "Tiada nilai standard", misconception: "mc-f2-31-pengecam" },
          { id: "b", text: "Mempunyai nilai yang standard" },
          { id: "c", text: "Nilainya boleh berubah-ubah", misconception: "mc-f2-31-pengecam" },
          { id: "d", text: "Pengatur cara tidak perlu mengingat label dan nilainya" },
          { id: "e", text: "Nilainya tetap dan tidak berubah" },
        ],
        answer: ["b", "d", "e"],
        explanation: "Pemalar mempunyai nilai standard yang tetap, maka pengatur cara tidak perlu mengingat label dan nilainya. Dua ciri yang lain ialah ciri pemboleh ubah.",
      },
      {
        id: "f2-3.1.2-q17",
        kind: "multi",
        skill: "trace",
        prompt: "Pemboleh ubah `mata` telah diberi nilai `10`. Pilih SEMUA pernyataan Python yang **mengubah** nilai yang disimpan dalam `mata`.",
        options: [
          { id: "a", text: "`mata = mata + 5`" },
          { id: "b", text: "`print(mata + 5)`" },
          { id: "c", text: "`mata == 25`", misconception: "mc-f2-31-perbandingan" },
          { id: "d", text: "`mata = 0`" },
        ],
        answer: ["a", "d"],
        explanation: "Hanya tanda `=` menetapkan nilai baharu kepada pemboleh ubah. `print()` sekadar memaparkan nilai, dan `==` sekadar membandingkan nilai.",
      },
      {
        id: "f2-3.1.2-q18",
        kind: "mcq",
        skill: "recall",
        prompt: "Kebanyakan nilai pemalar untuk pengiraan disimpan dalam pustaka sokongan bahasa pengaturcaraan. Bilakah nilai itu boleh digunakan?",
        options: [
          { id: "a", text: "Setelah pustaka sokongan diaktifkan" },
          { id: "b", text: "Setelah atur cara tamat dilaksanakan" },
          { id: "c", text: "Setelah pengguna menaip nilai itu" },
          { id: "d", text: "Setelah semua pemboleh ubah dipadamkan" },
        ],
        answer: "a",
        explanation: "Nilai pemalar seperti pi sudah tersedia dalam pustaka sokongan. Pustaka itu perlu diaktifkan dahulu sebelum nilainya digunakan.",
      },
      {
        id: "f2-3.1.2-q19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Atur cara perpustakaan menetapkan `nama_sekolah = \"SMK Bukit Jaya\"` yang sentiasa sama. `nama_murid` pula berubah mengikut peminjam. Pernyataan manakah betul?",
        options: [
          { id: "a", text: "`nama_sekolah` pemalar, `nama_murid` pemboleh ubah" },
          { id: "b", text: "`nama_sekolah` pemboleh ubah, `nama_murid` pemalar", misconception: "mc-f2-31-pengecam" },
          { id: "c", text: "Kedua-duanya pemalar kerana jenis datanya string" },
          { id: "d", text: "Kedua-duanya pemboleh ubah kerana jenis datanya string" },
        ],
        answer: "a",
        explanation: "String boleh menjadi pemboleh ubah atau pemalar. Yang menentukannya ialah sama ada nilainya berubah, bukan jenis datanya.",
      },
      {
        id: "f2-3.1.2-q20",
        kind: "mcq",
        skill: "understand",
        prompt: "Biasanya nama pemboleh ubah perlu mudah difahami. Mengapakah adakalanya nama yang **sukar dikenal pasti** digunakan?",
        options: [
          { id: "a", text: "Supaya kod dilaksanakan dengan lebih laju" },
          { id: "b", text: "Supaya nilai pemboleh ubah menjadi tetap" },
          { id: "c", text: "Supaya kod sukar dibaca oleh penggodam" },
          { id: "d", text: "Supaya ralat sintaks tidak akan berlaku" },
        ],
        answer: "c",
        explanation: "Nama yang sukar dikenal pasti menyukarkan penggodam membaca segmen kod. Nama itu tidak mengubah nilai atau kelajuan atur cara.",
      },
      {
        id: "f2-3.1.2-q21",
        kind: "bug",
        skill: "debug",
        prompt: "Kod ini menghasilkan ralat kerana satu nama pemboleh ubah tidak sah. Tekan baris yang mengisytiharkan nama itu.",
        lines: [
          "pi = 3.142",
          "2jejari = 5",
          "jejari = 5",
          "luas = pi * jejari * jejari",
          "print(luas)",
        ],
        answer: 1,
        explanation: "Nama pemboleh ubah tidak boleh bermula dengan angka. Nama seperti `jejari` atau `jejari2` adalah sah.",
      },
    ]
  },
  {
    "id": "f2-3.1.3-i",
    "code": "3.1.3(i)",
    "title": "Fungsi Input dan Fungsi Output",
    "titleMs": "Fungsi Input dan Fungsi Output",
    "game": "code-complete",
    "objective": "Menghasilkan segmen kod Python menggunakan fungsi input() dan fungsi print() dengan penukaran jenis data yang betul.",
    "draw": 9,
    "items": [
      {
        "id": "f2-3.1.3-i-q01",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan nama fungsi Python untuk menerima data papan kekunci daripada pengguna:\n\n`nama = ____(\"Masukkan nama anda: \")`",
        "accept": [
          "input"
        ],
        "placeholder": "Taip nama fungsi...",
        "traps": [
          {
            "answer": "print",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "scanf",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "explanation": "Fungsi `input` digunakan dalam Python untuk membaca input pengguna melalui papan kekunci. Tanda kurung sudah tersedia dalam kod, maka taip nama fungsinya sahaja."
      },
      {
        "id": "f2-3.1.3-i-q02",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan nama fungsi Python untuk memaparkan maklumat ke skrin komputer:\n\n`____(\"Selamat datang,\", nama)`",
        "accept": [
          "print"
        ],
        "placeholder": "Taip nama fungsi...",
        "traps": [
          {
            "answer": "printf",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "answer": "output",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "input",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "explanation": "Fungsi print() ialah fungsi output standard dalam Python 3 untuk memaparkan teks atau nilai pemboleh ubah ke skrin."
      },
      {
        "id": "f2-3.1.3-i-q03",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan fungsi penukaran jenis data supaya umur yang dimasukkan disimpan sebagai nombor bulat (integer):\n\n`umur = ____(input(\"Masukkan umur anda: \"))`",
        "accept": [
          "int"
        ],
        "placeholder": "Taip fungsi jenis data...",
        "traps": [
          {
            "answer": "str",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "integer",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "answer": "float",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "Secara lalai input() memulangkan jenis data string. Fungsi int() menukarkan rentetan digit tersebut kepada integer."
      },
      {
        "id": "f2-3.1.3-i-q04",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan fungsi penukaran jenis data supaya ukuran tinggi dalam meter (contohnya `1.62`) disimpan sebagai nombor perpuluhan:\n\n`tinggi = ____(input(\"Masukkan tinggi (m): \"))`",
        "accept": [
          "float"
        ],
        "placeholder": "Taip fungsi jenis data...",
        "traps": [
          {
            "answer": "double",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "answer": "int",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "str",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "explanation": "Dalam Python, sintaks umum float() digunakan untuk menukar input rentetan kepada nombor perpuluhan."
      },
      {
        "id": "f2-3.1.3-i-q05",
        "kind": "input",
        "skill": "apply",
        "prompt": "Pengguna menaip `5` dan diikuti `3` bagi kod berikut:\n\n```python\na = input(\"Nombor 1: \")\nb = input(\"Nombor 2: \")\nprint(a + b)\n```\nApakah output yang terpapar pada skrin?",
        "accept": [
          "53"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "8",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "5 + 3",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "explanation": "Tanpa fungsi int(), pemboleh ubah a dan b ialah string ('5' dan '3'). Operator '+' menggabungkan kedua-dua rentetan menjadi '53' dan bukannya 8!"
      },
      {
        "id": "f2-3.1.3-i-q06",
        "kind": "input",
        "skill": "apply",
        "prompt": "Apakah output yang dipaparkan oleh segmen kod berikut?\n\n```python\nskor = 95\nprint(\"skor\")\n```",
        "accept": [
          "skor"
        ],
        "placeholder": "Taip output...",
        "traps": [
          {
            "answer": "95",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "answer": "\"skor\"",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "explanation": "Meletakkan tanda petikan berganda pada `\"skor\"` menyebabkan Python mencetak perkataan literal `skor`, bukannya nilai pemboleh ubah `95`. Mencetak pemboleh ubah tidak memerlukan tanda petikan."
      },
      {
        "id": "f2-3.1.3-i-q07",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dalam konteks Interaksi Manusia Komputer (IMK), apakah peranan utama fungsi `input()` dan `print()`?",
        "options": [
          {
            "id": "a",
            "text": "Menjadi perantara komunikasi antara pengguna dengan komputer"
          },
          {
            "id": "b",
            "text": "Menambahkan kelajuan pemprosesan cip ingatan komputer secara fizikal",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "c",
            "text": "Menghapuskan semua ralat logik dalam atur cara secara automatik",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "d",
            "text": "Menukarkan semua pemboleh ubah kepada pemalar",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "a",
        "explanation": "Merujuk Rajah 3.10 buku teks, fungsi input dan output merupakan kaedah interaktif dalam IMK agar mesej yang disampaikan dan diterima difahami oleh manusia serta komputer."
      },
      {
        "id": "f2-3.1.3-i-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Baris kod Python manakah yang BETUL untuk membaca harga makanan bertitik perpuluhan daripada pengguna?",
        "options": [
          {
            "id": "a",
            "text": "harga = input(float(\"Masukkan harga: RM \"))",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "b",
            "text": "harga = float(input(\"Masukkan harga: RM \"))"
          },
          {
            "id": "c",
            "text": "harga = int(input(\"Masukkan harga: RM \"))",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "harga = print(float(\"Masukkan harga: RM \"))",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "answer": "b",
        "explanation": "Fungsi input() mesti dilaksanakan di bahagian dalam terlebih dahulu untuk mendapatkan teks pengguna, kemudian dibalut dengan float(...) di luar."
      },
      {
        "id": "f2-3.1.3-i-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Pernyataan `print()` manakah yang memaparkan teks `Umur saya: 14 tahun` sekiranya `umur = 14`?",
        "options": [
          {
            "id": "a",
            "text": "print(\"Umur saya:\", umur, \"tahun\")"
          },
          {
            "id": "b",
            "text": "print(\"Umur saya:\", \"umur\", \"tahun\")",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "c",
            "text": "print(\"Umur saya:\" umur \"tahun\")",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "d",
            "text": "input(\"Umur saya:\", umur, \"tahun\")",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "answer": "a",
        "explanation": "Dalam fungsi print(), setiap argumen dipisahkan dengan tanda koma (,) dan nama pemboleh ubah `umur` ditulis tanpa tanda petikan."
      },
      {
        "id": "f2-3.1.3-i-q10",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python berikut supaya meminta pengguna memasukkan nama dan tahun lahir, mengira umur pada tahun 2026, dan memaparkan hasilnya.",
        "steps": [
          {
            "id": "s1",
            "text": "nama = input(\"Masukkan nama anda: \")"
          },
          {
            "id": "s2",
            "text": "tahun_lahir = int(input(nama + \", masukkan tahun lahir: \"))"
          },
          {
            "id": "s3",
            "text": "umur = 2026 - tahun_lahir"
          },
          {
            "id": "s4",
            "text": "print(\"Hai\", nama, \"umur anda ialah\", umur)"
          }
        ],
        "misconception": "mc-f2-31-io-jenis",
        "explanation": "`nama` mesti dibaca dahulu kerana gesaan tahun lahir menggunakan pemboleh ubah `nama`. Seterusnya `tahun_lahir` dibaca dan ditukar kepada int, umur dikira, dan akhirnya output dipaparkan menggunakan print()."
      },
      {
        "id": "f2-3.1.3-i-q11",
        "kind": "order",
        "skill": "apply",
        "prompt": "Susun baris kod Python berikut untuk menerima panjang dan lebar segi empat tepat dalam sentimeter (perpuluhan) dan memaparkan luasnya.",
        "steps": [
          {
            "id": "s1",
            "text": "panjang = float(input(\"Masukkan panjang (cm): \"))"
          },
          {
            "id": "s2",
            "text": "lebar = float(input(\"Masukkan lebar (cm): \"))"
          },
          {
            "id": "s3",
            "text": "luas = panjang * lebar"
          },
          {
            "id": "s4",
            "text": "print(\"Luas segi empat tepat ialah\", luas, \"cm persegi\")"
          }
        ],
        "altOrders": [["s2", "s1", "s3", "s4"]],
        "misconception": "mc-f2-31-io-jenis",
        "explanation": "Kedua-dua input panjang dan lebar (dalam mana-mana urutan) perlu diterima dan ditukar kepada float sebelum pendaraban luas dan cetakan output dilakukan."
      },
      {
        id: "f2-3.1.3-i-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Interaksi Manusia Komputer (IMK) melibatkan faktor komputer dan faktor manusia. Antara berikut, yang manakah **faktor komputer**?",
        options: [
          { id: "a", text: "Psikologi kognitif" },
          { id: "b", text: "Sistem pengoperasian" },
          { id: "c", text: "Teori komunikasi" },
          { id: "d", text: "Perasaan manusia" },
        ],
        answer: "b",
        explanation: "Faktor komputer termasuklah teknik grafik komputer, sistem pengoperasian, bahasa pengaturcaraan dan persekitaran pembangunan. Tiga pilihan yang lain berkaitan dengan manusia.",
      },
      {
        id: "f2-3.1.3-i-q13",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebelum membina aplikasi, Puan Laila mengkaji sama ada pengguna berasa puas menggunakan komputer. Aspek IMK manakah yang dikajinya?",
        options: [
          { id: "a", text: "Faktor komputer" },
          { id: "b", text: "Bahasa pengaturcaraan" },
          { id: "c", text: "Fungsi output" },
          { id: "d", text: "Faktor manusia" },
        ],
        answer: "d",
        explanation: "Kepuasan penggunaan komputer ialah perasaan manusia. Oleh itu, perkara ini tergolong dalam faktor manusia.",
      },
      {
        id: "f2-3.1.3-i-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam IMK, antara muka, warna dan reka bentuk grafik yang mesra pengguna ialah contoh bagi apa?",
        options: [
          { id: "a", text: "Pentafsir" },
          { id: "b", text: "Persepsi deria" },
          { id: "c", text: "Pemalar" },
          { id: "d", text: "Perantaraan" },
        ],
        answer: "d",
        explanation: "Perantaraan ialah medium yang membantu komunikasi antara manusia dengan komputer berlaku dengan betul dan tepat.",
      },
      {
        id: "f2-3.1.3-i-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Baris Python manakah yang memaparkan `Nama: ` kepada pengguna dan menyimpan teks yang ditaip dalam pemboleh ubah `nama`?",
        options: [
          { id: "a", text: "`nama = input(\"Nama: \")`" },
          { id: "b", text: "`nama = print(\"Nama: \")`" },
          { id: "c", text: "`print(\"Nama: \", nama)`" },
          { id: "d", text: "`input(nama) = \"Nama: \"`" },
        ],
        answer: "a",
        explanation: "`input()` memaparkan mesej di dalam kurungan dan menerima teks yang ditaip. Tanda `=` menyimpan teks itu dalam `nama`. `print()` hanya memaparkan output.",
      },
      {
        id: "f2-3.1.3-i-q16",
        kind: "input",
        skill: "trace",
        prompt: "Taip output penuh bagi segmen kod ini:\n\n```python\nwang = 50\nbelanja = 38\nbaki = wang - belanja\nprint(\"Baki:\", baki)\n```",
        accept: ["Baki: 12"],
        inputMode: "text",
        placeholder: "Taip output penuh",
        traps: [
          { answer: "Baki: baki", misconception: "mc-f2-31-io-jenis" },
        ],
        explanation: "Teks dalam tanda petikan dipaparkan seperti ditulis. `baki` tidak mempunyai tanda petikan, maka nilainya iaitu 12 dipaparkan.",
      },
      {
        id: "f2-3.1.3-i-q17",
        kind: "order",
        skill: "apply",
        prompt: "Susun baris kod Python supaya atur cara meminta jarak dalam kilometer, menukarkannya kepada meter, membundarkan jawapan dan memaparkannya.",
        steps: [
          { id: "s1", text: "km = float(input(\"Jarak (km): \"))" },
          { id: "s2", text: "meter = km * 1000" },
          { id: "s3", text: "hasil = round(meter, 1)" },
          { id: "s4", text: "print(\"Jarak (m):\", hasil)" },
        ],
        explanation: "Data diterima dengan `input()` dahulu, kemudian ditukar dan dibundarkan. `print()` diletakkan terakhir kerana hasil mesti dikira sebelum dipaparkan.",
      },
      {
        id: "f2-3.1.3-i-q18",
        kind: "mcq",
        skill: "recall",
        prompt: "Selain papan kekunci, melalui apakah pengguna boleh memasukkan maklumat ke dalam atur cara?",
        options: [
          { id: "a", text: "Pencetak" },
          { id: "b", text: "Skrin sentuh" },
          { id: "c", text: "Pembesar suara" },
          { id: "d", text: "Projektor" },
        ],
        answer: "b",
        explanation: "Input boleh diterima melalui papan kekunci, klik tetikus, skrin sentuh, gerakan atau Internet. Tiga pilihan yang lain ialah peranti output.",
      },
    ]
  },
  {
    "id": "f2-3.1.3-ii",
    "code": "3.1.3(ii)",
    "title": "Operator Perbandingan",
    "titleMs": "Operator Perbandingan",
    "game": "trace-predict",
    "objective": "Menghasilkan dan menilai segmen kod menggunakan enam operator perbandingan (==, !=, >, <, >=, <=).",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.1.3-ii-q01",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `a = 5` dan `b = 10` (Jadual 3.7 buku teks). Apakah output bagi `print(a == b)`?",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "5",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "answer": "True",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "5 tidak sama dengan 10, maka ungkapan perbandingan `a == b` memulangkan nilai boolean `False`."
      },
      {
        "id": "f2-3.1.3-ii-q02",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `a = 5` dan `b = 10`. Apakah output bagi `print(a != b)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "Operator `!=` menyemak sama ada nilai dua operan TIDAK sama. Oleh sebab 5 != 10, hasilnya ialah `True`."
      },
      {
        "id": "f2-3.1.3-ii-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `markah = 80`. Apakah output bagi `print(markah >= 80)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "Operator `>=` bermaksud lebih besar daripada ATAU sama dengan. Oleh sebab 80 sama dengan 80, hasilnya ialah `True`."
      },
      {
        "id": "f2-3.1.3-ii-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `umur = 14`. Apakah output bagi `print(umur < 14)`?",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "True",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "14 tidak kurang daripada 14 (ia sama dengan 14), maka `14 < 14` memulangkan `False`."
      },
      {
        "id": "f2-3.1.3-ii-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `x = 12` dan `y = 3 * 4`. Apakah output bagi `print(x <= y)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "12",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "answer": "False",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "Nilai y ialah 12. Ungkapan `12 <= 12` adalah benar (`True`) kerana 12 sama dengan 12."
      },
      {
        "id": "f2-3.1.3-ii-q06",
        "kind": "input",
        "skill": "apply",
        "prompt": "Lengkapkan operator perbandingan untuk menyemak sama ada pemboleh ubah `baki` sama dengan sifar:\n\n`baki ____ 0`",
        "accept": [
          "=="
        ],
        "placeholder": "Taip simbol operator...",
        "traps": [
          {
            "answer": "=",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "answer": "!=",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "Operator `==` digunakan untuk membandingkan kesamaan dua nilai, manakala `=` ialah umpukan nilai."
      },
      {
        "id": "f2-3.1.3-ii-q07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `suhu = -2` dan `takat_beku = 0`. Apakah output bagi `print(suhu > takat_beku)`?",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "True",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "explanation": "Nombor negatif -2 adalah lebih kecil daripada 0, maka `-2 > 0` memulangkan `False`."
      },
      {
        "id": "f2-3.1.3-ii-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah nama lain bagi operator perbandingan dalam pengaturcaraan mengikut buku teks ASK Tingkatan 2?",
        "options": [
          {
            "id": "a",
            "text": "Pengendali perhubungan"
          },
          {
            "id": "b",
            "text": "Pengendali umpukan",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "c",
            "text": "Operator eksponen",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "d",
            "text": "Fungsi rentetan",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "a",
        "explanation": "Operator perbandingan juga dikenali sebagai pengendali perhubungan (relational operators) kerana ia membandingkan hubungan nilai kiri dan kanan."
      },
      {
        "id": "f2-3.1.3-ii-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah jenis data bagi hasil yang dipulangkan oleh setiap ungkapan yang menggunakan operator perbandingan?",
        "options": [
          {
            "id": "a",
            "text": "Integer",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "b",
            "text": "Boolean"
          },
          {
            "id": "c",
            "text": "String",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "Float",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "b",
        "explanation": "Hasil kepada hubungan perbandingan sentiasa merupakan nilai logik boolean iaitu True (Benar) atau False (Palsu)."
      },
      {
        "id": "f2-3.1.3-ii-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Ungkapan perbandingan manakah yang menghasilkan nilai `True` apabila `p = 15` dan `q = 15`?",
        "options": [
          {
            "id": "a",
            "text": "p != q",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "b",
            "text": "p > q",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "c",
            "text": "p < q",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "d",
            "text": "p == q"
          }
        ],
        "answer": "d",
        "explanation": "Apabila kedua-dua operan bernilai 15, hanya `p == q` (serta `>=` dan `<=`) bernilai `True`."
      },
      {
        "id": "f2-3.1.3-ii-q11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Seorang murid menulis `if markah = 100:` untuk menyemak markah penuh. Mengapakah baris ini salah?",
        "options": [
          {
            "id": "a",
            "text": "Beliau menulis operator umpukan `=`, bukannya `==`"
          },
          {
            "id": "b",
            "text": "Nombor 100 wajib diletakkan di dalam tanda petikan",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c",
            "text": "Python tidak menyokong nombor tiga digit dalam syarat",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "d",
            "text": "Tanda titik bertindih tidak dibenarkan selepas syarat",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "answer": "a",
        "explanation": "`=` ialah operator umpukan. Untuk menyemak kesamaan dalam pernyataan bersyarat, operator perbandingan `==` wajib digunakan: `if markah == 100:`."
      },
      {
        "id": "f2-3.1.3-ii-q12",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bagi syarat kelayakan diskaun kanak-kanak berumur **12 tahun dan ke bawah**, ungkapan manakah paling tepat?",
        "options": [
          {
            "id": "a",
            "text": "umur < 12",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "b",
            "text": "umur <= 12"
          },
          {
            "id": "c",
            "text": "umur >= 12",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "id": "d",
            "text": "umur != 12",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "answer": "b",
        "explanation": "Frasa '12 tahun dan ke bawah' merangkumi umur 12 tahun itu sendiri, jadi operator `<=` (kurang daripada atau sama dengan) digunakan."
      },
      {
        id: "f2-3.1.3-ii-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Terdapat enam jenis operator perbandingan. Empat daripadanya ialah `==`, `!=`, `>` dan `<`. Apakah **dua** lagi?",
        options: [
          { id: "a", text: "`and` dan `or`" },
          { id: "b", text: "`+` dan `-`" },
          { id: "c", text: "`>=` dan `<=`" },
          { id: "d", text: "`=` dan `%`", misconception: "mc-f2-31-perbandingan" },
        ],
        answer: "c",
        explanation: "Enam operator perbandingan ialah `==`, `!=`, `>`, `<`, `>=` dan `<=`. Tanda `=` menetapkan nilai, manakala `and` dan `or` ialah operator logik.",
      },
      {
        id: "f2-3.1.3-ii-q21",
        kind: "sort",
        skill: "apply",
        prompt: "Diberi `a = 7` dan `b = 4`. Asingkan setiap ungkapan Python mengikut nilainya.",
        buckets: [
          { id: "b1", label: "True" },
          { id: "b2", label: "False" },
        ],
        cards: [
          { id: "c1", text: "`a != b`", bucket: "b1" },
          { id: "c2", text: "`b <= 4`", bucket: "b1" },
          { id: "c3", text: "`a >= 7`", bucket: "b1" },
          { id: "c4", text: "`a == b`", bucket: "b2" },
          { id: "c5", text: "`a != 7`", bucket: "b2" },
          { id: "c6", text: "`b > a`", bucket: "b2" },
        ],
        explanation: "`!=` bermaksud tidak sama dengan. `7 != 4` ialah `True`, tetapi `7 != 7` ialah `False`. Operator `<=` dan `>=` turut benar apabila kedua-dua nilai sama.",
      },
      {
        id: "f2-3.1.3-ii-q15",
        kind: "input",
        skill: "apply",
        prompt: "Pam air dihidupkan apabila paras air **kurang daripada** 20 cm. Lengkapkan operator perbandingan:\n\n`paras ____ 20`",
        accept: ["<"],
        inputMode: "text",
        placeholder: "Taip operator",
        traps: [
          { answer: "<=", misconception: "mc-f2-31-perbandingan" },
        ],
        explanation: "Operator `<` memberi nilai benar hanya apabila operan kiri kurang daripada operan kanan. `<=` pula turut benar apabila paras tepat 20 cm.",
      },
      {
        id: "f2-3.1.3-ii-q16",
        kind: "input",
        skill: "trace",
        prompt: "Diberi `tinggi = 150`. Apakah output bagi `print(150 > tinggi)`?",
        accept: ["False"],
        inputMode: "text",
        placeholder: "True atau False",
        traps: [
          { answer: "True", misconception: "mc-f2-31-perbandingan" },
        ],
        explanation: "Operator `>` benar hanya apabila operan kiri lebih besar. Di sini kedua-dua operan ialah 150, maka hasilnya `False`.",
      },
      {
        id: "f2-3.1.3-ii-q17",
        kind: "mcq",
        skill: "trace",
        prompt: "Diberi `p = 9` dan `q = 4`. Ungkapan manakah memberi nilai `False`?",
        options: [
          { id: "a", text: "p <= q" },
          { id: "b", text: "p != q" },
          { id: "c", text: "p > q" },
          { id: "d", text: "q < p" },
        ],
        answer: "a",
        explanation: "9 tidak kurang daripada dan tidak sama dengan 4, maka `p <= q` ialah `False`. Tiga ungkapan yang lain benar apabila nilainya digantikan.",
      },
      {
        id: "f2-3.1.3-ii-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Pengunjung taman tema mesti mempunyai ketinggian **sekurang-kurangnya** 120 cm untuk menaiki roda gergasi. Syarat manakah tepat?",
        options: [
          { id: "a", text: "tinggi > 120", misconception: "mc-f2-31-perbandingan" },
          { id: "b", text: "tinggi <= 120" },
          { id: "c", text: "tinggi >= 120" },
          { id: "d", text: "tinggi = 120", misconception: "mc-f2-31-perbandingan" },
        ],
        answer: "c",
        explanation: "Sekurang-kurangnya 120 bermaksud 120 atau lebih, maka `>=` digunakan. `>` akan menolak pengunjung yang tepat 120 cm.",
      },
      {
        id: "f2-3.1.3-ii-q19",
        kind: "input",
        skill: "trace",
        prompt: "Apakah output bagi segmen kod ini?\n\n```python\nbaki = 30 - 12\nprint(baki == 18)\n```",
        accept: ["True"],
        inputMode: "text",
        placeholder: "True atau False",
        explanation: "`baki` menyimpan 30 - 12 = 18. Kedua-dua operan bernilai 18, maka `==` memberi `True`.",
      },
      {
        id: "f2-3.1.3-ii-q20",
        kind: "mcq",
        skill: "debug",
        prompt: "Farid mahu menyemak markah yang **kurang daripada** 60, tetapi dia menulis `60 < markah`. Apakah yang berlaku?",
        options: [
          { id: "a", text: "Ungkapan itu benar bagi markah yang kurang daripada 60" },
          { id: "b", text: "Ungkapan itu menetapkan nilai 60 kepada markah" },
          { id: "c", text: "Ungkapan itu benar hanya apabila markah ialah 60" },
          { id: "d", text: "Ungkapan itu benar bagi markah yang melebihi 60" },
        ],
        answer: "d",
        explanation: "Operator membandingkan operan kiri dengan operan kanan. `60 < markah` bermaksud 60 kurang daripada markah, iaitu markah melebihi 60.",
      },
    ]
  },
  {
    "id": "f2-3.1.3-iii",
    "code": "3.1.3(iii)",
    "title": "Operator Logik",
    "titleMs": "Operator Logik",
    "game": "trace-predict",
    "objective": "Menghasilkan dan menilai segmen kod menggunakan operator logik and (DAN), or (ATAU) dan not (TIDAK).",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.1.3-iii-q01",
        "kind": "input",
        "skill": "trace",
        "prompt": "Berdasarkan Jadual 3.8 buku teks, diberi `a = True` dan `b = False`. Apakah output bagi `print(a and b)`?",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "True",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "Operator `and` (DAN) hanya menjadi `True` jika KEDUA-DUA operan adalah `True`. Oleh sebab `b` ialah `False`, hasilnya `False`."
      },
      {
        "id": "f2-3.1.3-iii-q02",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `a = True` dan `b = False`. Apakah output bagi `print(a or b)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "Operator `or` (ATAU) menjadi `True` jika SALAH SATU atau kedua-dua operan adalah `True`."
      },
      {
        "id": "f2-3.1.3-iii-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `a = True` dan `b = False`. Apakah output bagi `print(not (a and b))`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "Nilai dalam kurungan `(a and b)` ialah `False`. Operator `not` menyongsangkan `False` menjadi `True`."
      },
      {
        "id": "f2-3.1.3-iii-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `x = 8` dan `y = 3`. Apakah output bagi `print(x > 5 and y > 5)`?",
        "accept": [
          "False"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "True",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "`x > 5` ialah `True`, tetapi `y > 5` (3 > 5) ialah `False`. Maka `True and False` menghasilkan `False`."
      },
      {
        "id": "f2-3.1.3-iii-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `x = 8` dan `y = 3`. Apakah output bagi `print(x > 5 or y > 5)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "`x > 5` ialah `True` dan `y > 5` ialah `False`. Bagi operator `or`, `True or False` menghasilkan `True`."
      },
      {
        "id": "f2-3.1.3-iii-q06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `markah = 75`. Apakah output bagi `print(markah >= 70 and markah < 80)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "`75 >= 70` ialah `True` dan `75 < 80` juga `True`. Kedua-dua syarat dipenuhi, maka hasilnya `True`."
      },
      {
        "id": "f2-3.1.3-iii-q07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Diberi `hujan = False`. Apakah output bagi `print(not hujan)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "Operator `not` menyongsangkan keadaan logik operan daripada `False` kepada `True`."
      },
      {
        "id": "f2-3.1.3-iii-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bilakah ungkapan `syarat1 and syarat2` memulangkan nilai `True`?",
        "options": [
          {
            "id": "a",
            "text": "Apabila kedua-dua `syarat1` dan `syarat2` bernilai `True`"
          },
          {
            "id": "b",
            "text": "Apabila salah satu syarat sahaja bernilai `True`",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "c",
            "text": "Apabila kedua-dua syarat bernilai `False`",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "d",
            "text": "Apabila `syarat1` bernilai `False`",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "answer": "a",
        "explanation": "Operator logik DAN (`and`) mewajibkan kedua-dua operan bernilai benar untuk menghasilkan keadaan `True`."
      },
      {
        "id": "f2-3.1.3-iii-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bilakah ungkapan `syarat1 or syarat2` memulangkan nilai `False`?",
        "options": [
          {
            "id": "a",
            "text": "Apabila `syarat1` True dan `syarat2` False",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "b",
            "text": "Apabila kedua-dua `syarat1` dan `syarat2` bernilai `True`",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "c",
            "text": "Hanya apabila kedua-dua `syarat1` dan `syarat2` bernilai `False`"
          },
          {
            "id": "d",
            "text": "Apabila `syarat2` bernilai `True`",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "answer": "c",
        "explanation": "Operator logik ATAU (`or`) bernilai `True` selagi sekurang-kurangnya satu operan `True`; ia hanya `False` apabila kedua-duanya `False`."
      },
      {
        "id": "f2-3.1.3-iii-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Seorang murid layak menyertai pertandingan jika **berumur 14 tahun DAN mendapat kebenaran ibu bapa (`izin == True`)**. Ungkapan Python manakah yang tepat?",
        "options": [
          {
            "id": "a",
            "text": "umur == 14 or izin == True",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "b",
            "text": "umur == 14 and izin == True"
          },
          {
            "id": "c",
            "text": "not (umur == 14 and izin == True)",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "d",
            "text": "umur = 14 and izin = True",
            "misconception": "mc-f2-31-perbandingan"
          }
        ],
        "answer": "b",
        "explanation": "Kedua-dua syarat wajib dipenuhi serentak, maka operator perbandingan `==` digabungkan menggunakan operator logik `and`."
      },
      {
        "id": "f2-3.1.3-iii-q11",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Tiket diskaun diberikan pada hari Sabtu ATAU Ahad. Jika `hari = \"Ahad\"`, apakah nilai bagi `hari == \"Sabtu\" or hari == \"Ahad\"`?",
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "c",
            "text": "\"Ahad\"",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "Ralat masa larian",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "answer": "a",
        "explanation": "`hari == \"Sabtu\"` ialah `False`, manakala `hari == \"Ahad\"` ialah `True`. Hasil `False or True` ialah `True`."
      },
      {
        "id": "f2-3.1.3-iii-q12",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah output bagi `print((10 > 7) and not (4 == 9))`?",
        "options": [
          {
            "id": "a",
            "text": "True"
          },
          {
            "id": "b",
            "text": "False",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "c",
            "text": "10",
            "misconception": "mc-f2-31-logik"
          },
          {
            "id": "d",
            "text": "0",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "a",
        "explanation": "`10 > 7` ialah `True`. `4 == 9` ialah `False`, maka `not (4 == 9)` ialah `True`. Akhirnya `True and True` menghasilkan `True`."
      },
      {
        id: "f2-3.1.3-iii-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Kumpulan manakah menyenaraikan **tiga operator logik**?",
        options: [
          { id: "a", text: "IF, ELIF, ELSE" },
          { id: "b", text: "AND, OR, NOT" },
          { id: "c", text: "AND, OR, ELSE" },
          { id: "d", text: "TRUE, FALSE, NOT" },
        ],
        answer: "b",
        explanation: "Tiga operator logik ialah AND (logik DAN), OR (logik ATAU) dan NOT (logik TIDAK). `if`, `elif` dan `else` pula ialah kenyataan pilihan.",
      },
      {
        id: "f2-3.1.3-iii-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Lampu kecemasan menyala apabila `elektrik` ialah `False`. Operator manakah menyongsangkan nilai `elektrik` supaya syaratnya menjadi `True`?",
        options: [
          { id: "a", text: "`and`" },
          { id: "b", text: "`or`" },
          { id: "c", text: "`==`" },
          { id: "d", text: "`not`" },
        ],
        answer: "d",
        explanation: "`not` menyongsangkan keadaan logik operan. Jika `elektrik` ialah `False`, maka `not elektrik` ialah `True`.",
      },
      {
        id: "f2-3.1.3-iii-q15",
        kind: "input",
        skill: "trace",
        prompt: "Diberi `umur = 13` dan `ahli = True`. Apakah output bagi `print(umur < 12 or ahli)`?",
        accept: ["True"],
        inputMode: "text",
        placeholder: "True atau False",
        traps: [
          { answer: "False", misconception: "mc-f2-31-logik" },
        ],
        explanation: "`umur < 12` ialah `False`, tetapi `ahli` ialah `True`. Operator `or` memberi `True` jika salah satu operan benar.",
      },
      {
        id: "f2-3.1.3-iii-q16",
        kind: "input",
        skill: "trace",
        prompt: "Kumar bermain bola pada hari cuti yang tidak hujan. Apakah output bagi segmen kod ini?\n\n```python\ncuti = True\nhujan = True\nmain_bola = cuti and not hujan\nprint(main_bola)\n```",
        accept: ["False"],
        inputMode: "text",
        placeholder: "True atau False",
        traps: [
          { answer: "True", misconception: "mc-f2-31-logik" },
        ],
        explanation: "`not hujan` menyongsangkan `True` kepada `False`. Kemudian `True and False` memberi `False` kerana `and` memerlukan kedua-dua operan benar.",
      },
      {
        id: "f2-3.1.3-iii-q17",
        kind: "input",
        skill: "apply",
        prompt: "Penggera berbunyi jika pintu terbuka **atau** tingkap terbuka. Lengkapkan operator logik Python:\n\n`if pintu == True ____ tingkap == True:`",
        accept: ["or"],
        inputMode: "text",
        placeholder: "Taip operator logik",
        traps: [
          { answer: "and", misconception: "mc-f2-31-logik" },
        ],
        explanation: "Penggera hanya memerlukan salah satu syarat benar, maka `or` digunakan. Jika `and` digunakan, pintu dan tingkap mesti sama-sama terbuka.",
      },
      {
        id: "f2-3.1.3-iii-q18",
        kind: "mcq",
        skill: "apply",
        prompt: "Inkubator selamat apabila suhu berada **antara 35 hingga 38** darjah Celsius, termasuk kedua-dua nilai itu. Ungkapan manakah tepat?",
        options: [
          { id: "a", text: "suhu >= 35 and suhu <= 38" },
          { id: "b", text: "suhu >= 35 or suhu <= 38", misconception: "mc-f2-31-logik" },
          { id: "c", text: "suhu <= 35 and suhu >= 38" },
          { id: "d", text: "suhu > 35 and suhu < 38", misconception: "mc-f2-31-perbandingan" },
        ],
        answer: "a",
        explanation: "Suhu mesti memenuhi kedua-dua had serentak, maka `and` digunakan. Dengan `or`, semua suhu akan dianggap selamat.",
      },
      {
        id: "f2-3.1.3-iii-q19",
        kind: "mcq",
        skill: "trace",
        prompt: "Diberi `a = False` dan `b = False`. Ungkapan manakah memberi nilai `True`?",
        options: [
          { id: "a", text: "a and not b", misconception: "mc-f2-31-logik" },
          { id: "b", text: "a or b", misconception: "mc-f2-31-logik" },
          { id: "c", text: "not (a or b)" },
          { id: "d", text: "not a and b" },
        ],
        answer: "c",
        explanation: "`a or b` ialah `False` kerana kedua-dua operan palsu. `not` kemudian menyongsangkannya kepada `True`.",
      },
      {
        id: "f2-3.1.3-iii-q20",
        kind: "input",
        skill: "trace",
        prompt: "Apakah output bagi segmen kod ini?\n\n```python\nkad = \"emas\"\nmata = 60\nprint(mata >= 50 and not (kad == \"biasa\"))\n```",
        accept: ["True"],
        inputMode: "text",
        placeholder: "True atau False",
        traps: [
          { answer: "False", misconception: "mc-f2-31-logik" },
        ],
        explanation: "`mata >= 50` ialah `True`. `kad == \"biasa\"` ialah `False`, lalu `not` menukarkannya kepada `True`. Kedua-dua operan `and` benar.",
      },
      {
        id: "f2-3.1.3-iii-q21",
        kind: "sort",
        skill: "apply",
        prompt: "Diberi `x = 10`. Asingkan setiap ungkapan Python mengikut nilainya.",
        buckets: [
          { id: "b1", label: "True" },
          { id: "b2", label: "False" },
        ],
        cards: [
          { id: "c1", text: "`x > 5 and x < 20`", bucket: "b1" },
          { id: "c2", text: "`x < 5 or x == 10`", bucket: "b1" },
          { id: "c3", text: "`not (x == 3)`", bucket: "b1" },
          { id: "c4", text: "`x > 5 and x < 8`", bucket: "b2" },
          { id: "c5", text: "`x < 5 or x > 20`", bucket: "b2" },
          { id: "c6", text: "`not (x == 10)`", bucket: "b2" },
        ],
        explanation: "`and` memerlukan kedua-dua syarat benar, `or` memerlukan sekurang-kurangnya satu syarat benar, dan `not` menterbalikkan nilai.",
      },
    ]
  },
  {
    "id": "f2-3.1.4",
    "code": "3.1.4",
    "title": "Mengesan & Membaiki Ralat Segmen Kod",
    "titleMs": "Mengesan & Membaiki Ralat Segmen Kod",
    "game": "bug-hunt",
    "objective": "Mengesan dan membaiki ralat sintaks, ralat masa larian dan ralat logik pada segmen kod Python.",
    "draw": 9,
    "items": [
      {
        "id": "f2-3.1.4-q01",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Berdasarkan Contoh 3.18 buku teks (mengira purata ketinggian), klik baris yang mempunyai **ralat sintaks** kerana ketiadaan tanda koma `,`.",
        "lines": [
          "t1 = 1.54",
          "t2 = 1.60",
          "purata = (t1 + t2) / 2",
          "print(\"Purata Ketinggian:\" round(purata, 2), \"m\")"
        ],
        "answer": 3,
        "lineTraps": {
          "2": "mc-f2-31-ralat-kod"
        },
        "explanation": "Pada baris ke-4, tanda koma (`,`) tertinggal di antara `\"Purata Ketinggian:\"` dan `round(purata, 2)`, menyebabkan ralat sintaks."
      },
      {
        "id": "f2-3.1.4-q02",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang **gagal dilaksanakan** kerana nama fungsi outputnya datang daripada bahasa pengaturcaraan lain, bukan Python.",
        "lines": [
          "harga = 12.50",
          "kuantiti = 3",
          "jumlah = harga * kuantiti",
          "printf(\"Jumlah bayaran ialah RM\", jumlah)"
        ],
        "answer": 3,
        "lineTraps": {
          "0": "mc-f2-31-jenis-data"
        },
        "explanation": "`printf` ialah nama fungsi output bahasa C, bukannya Python. Mengikut pengelasan buku teks, nama fungsi atau kata kunci yang salah eja atau dipinjam daripada bahasa lain ialah ralat sintaks. Fungsi output Python yang sah ialah `print(...)`."
      },
      {
        "id": "f2-3.1.4-q03",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mencetuskan **ralat masa larian** (`ZeroDivisionError`) apabila dilaksanakan.",
        "lines": [
          "jumlah_guli = 48",
          "bil_bekas = 0",
          "guli_sebekas = jumlah_guli / bil_bekas",
          "print(guli_sebekas)"
        ],
        "answer": 2,
        "lineTraps": {
          "1": "mc-f2-31-ralat-kod"
        },
        "explanation": "Baris ke-3 membahagikan `jumlah_guli` dengan `bil_bekas` yang bernilai `0`. Pembahagian dengan sifar menyebabkan ralat masa larian."
      },
      {
        "id": "f2-3.1.4-q04",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Berdasarkan Contoh 3.19 (kos perkhemahan), klik baris yang mencetuskan **ralat masa larian** (`TypeError`) kerana menjumlahkan `float` dengan `str`.",
        "lines": [
          "kos_tetap = 13.50 + 105.90 + 12.00",
          "kos_berubah = input(\"Masukkan kos memasak: RM \")",
          "jumlah_kos = kos_tetap + kos_berubah",
          "print(\"Jumlah kos: RM\", jumlah_kos)"
        ],
        "answer": 2,
        "lineTraps": {
          "0": "mc-f2-31-jenis-data"
        },
        "explanation": "`kos_berubah` masih berjenis `str` kerana `input()` belum ditukar dengan `float()`. Menambah `float` dan `str` pada baris ke-3 mencetuskan ralat masa larian."
      },
      {
        "id": "f2-3.1.4-q05",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mencetuskan **ralat masa larian** (`NameError`) kerana nama pemboleh ubah dieja salah (belum ditakrifkan).",
        "lines": [
          "panjang = 8",
          "lebar = 5",
          "luas_bilik = panjang * lebar",
          "print(\"Luas bilik ialah\", luasbilik)"
        ],
        "answer": 3,
        "lineTraps": {
          "2": "mc-f2-31-pengecam"
        },
        "explanation": "Pemboleh ubah yang ditakrifkan ialah `luas_bilik` (dengan garis bawah), tetapi baris ke-4 memanggil `luasbilik` yang belum wujud."
      },
      {
        "id": "f2-3.1.4-q06",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Segmen kod ini bertujuan mengira **purata** tiga markah ujian, tetapi jawapannya salah kerana keutamaan operator matematik (**ralat logik**). Klik baris yang bermasalah.",
        "lines": [
          "m1 = 80",
          "m2 = 70",
          "m3 = 90",
          "purata = m1 + m2 + m3 / 3",
          "print(\"Purata:\", purata)"
        ],
        "answer": 3,
        "lineTraps": {
          "4": "mc-f2-31-io-jenis"
        },
        "explanation": "Tanpa tanda kurungan `(m1 + m2 + m3) / 3`, Python membahagikan `m3 / 3` terlebih dahulu (80 + 70 + 30 = 180). Ini ialah ralat logik."
      },
      {
        "id": "f2-3.1.4-q07",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Klik baris yang mempunyai **ralat sintaks** kerana tanda petikan pembuka dan penutup tidak sepadan.",
        "lines": [
          "sekolah = \"SMK Taman Melati'",
          "tingkatan = 2",
          "print(\"Sekolah:\", sekolah)",
          "print(\"Tingkatan:\", tingkatan)"
        ],
        "answer": 0,
        "lineTraps": {
          "2": "mc-f2-31-io-jenis"
        },
        "explanation": "Baris pertama dibuka dengan tanda petikan berganda `\"` tetapi ditutup dengan tanda petikan tunggal `'`, menyebabkan ralat sintaks (`EOL while scanning string literal`)."
      },
      {
        "id": "f2-3.1.4-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Antara situasi berikut, yang manakah merupakan contoh **ralat masa larian (runtime error)** mengikut buku teks?",
        "options": [
          {
            "id": "a",
            "text": "Tertinggal tanda kurungan penutup pada fungsi `print()`",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "b",
            "text": "Membahagikan jumlah dengan pemboleh ubah yang bernilai sifar"
          },
          {
            "id": "c",
            "text": "Menggunakan formula tambah sedangkan soalan meminta operasi tolak",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "d",
            "text": "Tertinggal tanda titik bertindih `:` selepas syarat `if`",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "answer": "b",
        "explanation": "Pembahagian dengan sifar, operasi antara jenis data tidak serasi dan pemboleh ubah yang belum ditakrifkan menghentikan pelaksanaan secara tiba-tiba (ralat masa larian). Tertinggal kurungan penutup atau titik bertindih ialah ralat sintaks, manakala formula yang salah ialah ralat logik."
      },
      {
        id: "f2-3.1.4-q19",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap jenis ralat dengan perkara yang berlaku.",
        pairs: [
          { id: "p1", left: "Ralat sintaks", right: "Kod tidak dapat dijalankan kerana peraturan penulisan bahasa dilanggar" },
          { id: "p2", left: "Ralat masa larian", right: "Kod mula berjalan, kemudian terhenti secara tiba-tiba" },
          { id: "p3", left: "Ralat logik", right: "Kod berjalan hingga tamat tetapi outputnya salah" },
        ],
        explanation: "Ralat logik paling sukar dikesan kerana tiada mesej ralat. Kita perlu membandingkan output dengan jawapan yang sepatutnya.",
      },
      {
        "id": "f2-3.1.4-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Dua teknik semakan kualiti yang boleh digunakan untuk mengesan ralat pada segmen kod ialah:",
        "options": [
          {
            "id": "a",
            "text": "Teknik semakan meja dan teknik langkah demi langkah"
          },
          {
            "id": "b",
            "text": "Teknik mampatan fail dan teknik penyulitan data",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "c",
            "text": "Teknik penukaran asas 8 dan teknik penukaran asas 16",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "d",
            "text": "Teknik cantuman rentetan dan teknik bundaran nombor",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "a",
        "explanation": "Teknik semakan meja (desk check) menggunakan sampel data di atas kertas dan teknik langkah demi langkah (step through) menyemak kod sebaris demi sebaris."
      },
      {
        "id": "f2-3.1.4-q11",
        "kind": "mcq",
        "skill": "debug",
        "prompt": "Bagaimanakah cara membaiki ralat masa larian pada baris `umur = input(\"Umur: \") + 5` supaya ia menambah 5 tahun kepada umur pengguna?",
        "options": [
          {
            "id": "a",
            "text": "umur = int(input(\"Umur: \")) + 5"
          },
          {
            "id": "b",
            "text": "umur = input(int(\"Umur: \")) + 5",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "c",
            "text": "umur = str(input(\"Umur: \")) + 5",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "d",
            "text": "umur = input(\"Umur: \") + \"5\"",
            "misconception": "mc-f2-31-io-jenis"
          }
        ],
        "answer": "a",
        "explanation": "Membungkus `input(\"Umur: \")` dengan `int(...)` menukarkan rentetan input kepada integer supaya operasi tambah `+ 5` dapat dilaksanakan dengan betul."
      },
      {
        id: "f2-3.1.4-q12",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mengandungi **ralat sintaks** kerana perkataan sintaksnya dieja dengan salah.",
        lines: [
          "markah = 55",
          "if markah >= 40:",
          "    print(\"Lulus\")",
          "esle:",
          "    print(\"Gagal\")",
        ],
        answer: 3,
        explanation: "Perkataan sintaks yang betul ialah `else`, bukan `esle`. Ejaan sintaks yang salah menyebabkan ralat sintaks.",
      },
      {
        id: "f2-3.1.4-q13",
        kind: "bug",
        skill: "debug",
        prompt: "Klik baris yang mengandungi **ralat sintaks** kerana sintaks diletakkan di tempat yang salah.",
        lines: [
          "nama = \"Mei Ling\"",
          "nama print",
          "umur = 14",
          "print(umur)",
        ],
        answer: 1,
        explanation: "Sintaks `print` mesti ditulis dahulu, iaitu `print(nama)`. Menulis `nama print` meletakkan sintaks di tempat yang salah.",
      },
      {
        id: "f2-3.1.4-q14",
        kind: "bug",
        skill: "debug",
        prompt: "Fail `markah.txt` belum pernah dicipta. Klik baris yang menyebabkan **ralat masa larian** kerana mengakses fail yang tidak wujud.",
        lines: [
          "kelas = \"2 Bestari\"",
          "print(\"Kelas:\", kelas)",
          "fail = open(\"markah.txt\")",
          "print(\"Fail dibuka\")",
        ],
        answer: 2,
        explanation: "Fungsi `open()` cuba mengakses `markah.txt`, tetapi fail itu tidak wujud. Pelaksanaan kod terhenti secara tiba-tiba di baris ini.",
      },
      {
        id: "f2-3.1.4-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Nilai pi dalam pustaka `math` ditulis `math.pi`. Hana tersilap menulis `math.pie`, iaitu nilai yang tidak wujud dalam pustaka itu. Apakah jenis ralat ini?",
        options: [
          { id: "a", text: "Ralat sintaks", misconception: "mc-f2-31-ralat-kod" },
          { id: "b", text: "Ralat logik", misconception: "mc-f2-31-ralat-kod" },
          { id: "c", text: "Ralat nombor bulat" },
          { id: "d", text: "Ralat masa larian" },
        ],
        answer: "d",
        explanation: "Mengakses nilai pustaka yang tidak wujud menyebabkan ralat masa larian. Atur cara terhenti secara tiba-tiba dan mesej ralat dipaparkan.",
      },
      {
        id: "f2-3.1.4-q16",
        kind: "bug",
        skill: "debug",
        prompt: "Atur cara ini mengira bayaran 4 buah buku dan 5 batang pen. Bayaran pen sepatutnya RM15 tetapi RM60 dipaparkan. Klik baris yang mempunyai **ralat logik**.",
        lines: [
          "harga_buku = 12",
          "harga_pen = 3",
          "bayar_buku = harga_buku * 4",
          "bayar_pen = harga_buku * 5",
          "print(\"Bayaran pen: RM\", bayar_pen)",
        ],
        answer: 3,
        explanation: "Baris itu memanggil pemboleh ubah yang salah, iaitu `harga_buku`. Bayaran pen mesti dikira dengan `harga_pen * 5`.",
      },
      {
        id: "f2-3.1.4-q17",
        kind: "mcq",
        skill: "debug",
        prompt: "Kod `jumlah = 25 + 3` sepatutnya mengira harga 3 helai baju yang berharga RM25 sehelai. Output ialah `28` dan tiada mesej ralat. Apakah puncanya?",
        options: [
          { id: "a", text: "Perkataan sintaks salah dieja", misconception: "mc-f2-31-ralat-kod" },
          { id: "b", text: "Operator yang salah digunakan" },
          { id: "c", text: "Pembahagian dengan sifar", misconception: "mc-f2-31-ralat-kod" },
          { id: "d", text: "Pemboleh ubah belum ditakrifkan" },
        ],
        answer: "b",
        explanation: "Harga tiga helai baju memerlukan operator darab, `25 * 3`. Kod masih berjalan tanpa mesej ralat, maka ini ialah ralat logik.",
      },
      {
        id: "f2-3.1.4-q18",
        kind: "mcq",
        skill: "understand",
        prompt: "Devi membaca segmen kodnya sebaris demi sebaris, dari baris pertama hingga baris terakhir, untuk mencari ralat. Teknik apakah yang digunakannya?",
        options: [
          { id: "a", text: "Teknik gelung tak terhingga" },
          { id: "b", text: "Teknik semakan nombor indeks" },
          { id: "c", text: "Teknik langkah demi langkah" },
          { id: "d", text: "Teknik pengisytiharan automatik" },
        ],
        answer: "c",
        explanation: "Teknik langkah demi langkah (step through) menyemak kod sebaris demi sebaris supaya kod bebas daripada ralat.",
      },
    ]
  },
  {
    "id": "f2-3.1.5",
    "code": "3.1.5",
    "title": "Gabungan Jenis Data, Pemalar & Operator",
    "titleMs": "Gabungan Jenis Data, Pemalar & Operator",
    "game": "trace-predict",
    "objective": "Menyelesaikan masalah yang melibatkan gabungan jenis data, pemboleh ubah, pemalar dan operator matematik (termasuk %, **, //) dalam segmen kod.",
    "draw": 10,
    "items": [
      {
        "id": "f2-3.1.5-q01",
        "kind": "input",
        "skill": "trace",
        "prompt": "Berdasarkan Jadual 3.9 buku teks, apakah output bagi `print(11 % 2)`?",
        "accept": [
          "1"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "0",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "5",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "5.5",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "Operator modulus (`%`) memulangkan BAKI pembahagian: 11 dibahagi 2 ialah 5 dengan baki `1`."
      },
      {
        "id": "f2-3.1.5-q02",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output bagi `print(11 // 2)` dalam Python?",
        "accept": [
          "5"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "1",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "6",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "5.5",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "Operator floor division (`//`) memulangkan hasil bahagi nombor bulat tanpa bahagian perpuluhan: `11 // 2` menghasilkan `5`."
      },
      {
        "id": "f2-3.1.5-q03",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output bagi `print(3 ** 4)` dalam Python?",
        "accept": [
          "81"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "7",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "12",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "64",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "Operator eksponen (`**`) menguasakan operan kiri mengikut operan kanan: 3 kuasa 4 = 3 × 3 × 3 × 3 = `81`."
      },
      {
        "id": "f2-3.1.5-q04",
        "kind": "input",
        "skill": "trace",
        "prompt": "Jejari sebuah bulatan ialah `j = 10` dan pemalar `pi = 3.142`. Apakah output bagi:\n\n```python\nluas = pi * (j ** 2)\nprint(round(luas, 1))\n```",
        "accept": [
          "314.2"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "62.8",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "314.20",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "`j ** 2` ialah 10² = 100. Maka `3.142 * 100 = 314.2`."
      },
      {
        "id": "f2-3.1.5-q05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Seorang juruwang ingin mengira bilangan keping RM10 penuh daripada jumlah `wang = 47`:\n\n```python\nkeping_10 = wang // 10\nbaki_rm = wang % 10\nprint(keping_10, baki_rm)\n```\nApakah dua nombor yang dipaparkan (pisahkan dengan satu ruang kosong)?",
        "accept": [
          "4 7"
        ],
        "placeholder": "Dua nombor dipisahkan satu ruang...",
        "traps": [
          {
            "answer": "4.7 7",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "7 4",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "`47 // 10` memberi `4` keping RM10 penuh, manakala `47 % 10` memberi baki `7` ringgit."
      },
      {
        "id": "f2-3.1.5-q06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah nilai yang dipaparkan oleh segmen kod berikut?\n\n```python\nharga_asal = 80\ndiskaun = 0.25\nbayar = harga_asal - (harga_asal * diskaun)\nprint(int(bayar))\n```",
        "accept": [
          "60"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "20",
            "misconception": "mc-f2-31-nilai-perantaraan"
          },
          {
            "answer": "60.0",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "Potongan diskaun ialah `80 * 0.25 = 20.0`. Jumlah bayar ialah `80 - 20.0 = 60.0`, dan `int(bayar)` memaparkan `60`."
      },
      {
        "id": "f2-3.1.5-q07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Apakah output bagi `print(20 % 5 == 0)`?",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "0",
            "misconception": "mc-f2-31-perbandingan"
          },
          {
            "answer": "4",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "False",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "`20 % 5` menghasilkan baki `0`. Seterusnya perbandingan `0 == 0` menghasilkan nilai boolean `True`."
      },
      {
        "id": "f2-3.1.5-q08",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Ungkapan Python manakah paling sesuai digunakan untuk menyemak sama ada sesuatu nombor bulat `n` ialah **nombor genap**?",
        "options": [
          {
            "id": "a",
            "text": "n % 2 == 0"
          },
          {
            "id": "b",
            "text": "n // 2 == 0",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "c",
            "text": "n ** 2 == 0",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "d",
            "text": "n / 2 == 0",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "answer": "a",
        "explanation": "Nombor genap apabila dibahagi dengan 2 tidak mempunyai baki (baki sama dengan 0), maka `n % 2 == 0` digunakan."
      },
      {
        "id": "f2-3.1.5-q09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Apakah fungsi `round(purata, 2)` dalam segmen kod Python?",
        "options": [
          {
            "id": "a",
            "text": "Mendarab nilai `purata` dengan 2",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "b",
            "text": "Membundarkan nilai `purata` kepada dua tempat perpuluhan"
          },
          {
            "id": "c",
            "text": "Membahagikan nilai `purata` kepada dua bahagian sama rata",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "d",
            "text": "Menukarkan nilai `purata` kepada rentetan teks",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "b",
        "explanation": "Fungsi `round(nilai, n)` membundarkan nombor perpuluhan (float) kepada `n` tempat perpuluhan."
      },
      {
        "id": "f2-3.1.5-q10",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Bagi sebuah **permainan perlumbaan kereta** (contoh aplikasi dalam Jadual 3.10 buku teks), padanan jenis data manakah yang paling tepat?",
        "options": [
          {
            "id": "a",
            "text": "Kedudukan pemenang: Integer, Perkiraan masa: Float/Double, Nama pemain: String"
          },
          {
            "id": "b",
            "text": "Kedudukan pemenang: Boolean, Perkiraan masa: Char, Nama pemain: Integer",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "c",
            "text": "Kedudukan pemenang: Float, Perkiraan masa: Boolean, Nama pemain: Float",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "id": "d",
            "text": "Kedudukan pemenang: Char, Perkiraan masa: Integer, Nama pemain: Boolean",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "answer": "a",
        "explanation": "Kedudukan tempat (1, 2, 3) ialah nombor bulat (integer), masa catatan saat (cth. 54.32s) ialah float/double, dan nama pemain ialah rentetan teks (string)."
      },
      {
        "id": "f2-3.1.5-q11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Formula Indeks Jisim Badan (BMI) ialah berat ÷ tinggi². Baris kod Python manakah yang menulis formula ini dengan betul?",
        "options": [
          {
            "id": "a",
            "text": "bmi = berat / (tinggi ** 2)"
          },
          {
            "id": "b",
            "text": "bmi = berat / (tinggi * 2)",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "c",
            "text": "bmi = berat % (tinggi ** 2)",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "d",
            "text": "bmi = berat // tinggi + 2",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "answer": "a",
        "explanation": "Kuasa dua ditulis menggunakan operator eksponen `** 2`, dan dibahagi menggunakan `/`."
      },
      {
        "id": "f2-3.1.5-q12",
        "kind": "mcq",
        "skill": "trace",
        "prompt": "Apakah hasil bagi ungkapan `17 // 5 + 17 % 5`?",
        "options": [
          {
            "id": "a",
            "text": "5"
          },
          {
            "id": "b",
            "text": "5.4",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "c",
            "text": "6",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "id": "d",
            "text": "34",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "answer": "a",
        "explanation": "`17 // 5` ialah `3` dan `17 % 5` ialah `2`. Hasil tambah `3 + 2` ialah `5`."
      },
      {
        id: "f2-3.1.5-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Pernyataan masalah sudah difahami. Apakah yang patut dilakukan **sebelum** menulis segmen kod supaya aliran penyelesaian jelas?",
        options: [
          { id: "a", text: "Melukis carta alir" },
          { id: "b", text: "Menguji segmen kod" },
          { id: "c", text: "Membaiki ralat sintaks" },
          { id: "d", text: "Memaparkan contoh output" },
        ],
        answer: "a",
        explanation: "Carta alir dilukis dahulu supaya penyelesaian jelas. Segmen kod kemudian ditulis berdasarkan carta alir itu.",
      },
      {
        id: "f2-3.1.5-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Dalam Jadual 3.10, aplikasi simulasi fesyen pakaian menyimpan ukuran badan atau baju. Jenis data manakah digunakan?",
        options: [
          { id: "a", text: "Double atau float" },
          { id: "b", text: "Integer atau char", misconception: "mc-f2-31-jenis-data" },
          { id: "c", text: "Boolean atau char", misconception: "mc-f2-31-jenis-data" },
          { id: "d", text: "String atau integer", misconception: "mc-f2-31-jenis-data" },
        ],
        answer: "a",
        explanation: "Ukuran badan boleh mempunyai titik perpuluhan, contohnya 35.5 inci. Oleh itu, double atau float sesuai digunakan.",
      },
      {
        id: "f2-3.1.5-q15",
        kind: "input",
        skill: "trace",
        prompt: "Apakah output tepat bagi segmen kod ini?\n\n```python\nnom1 = float(2.5)\nnom2 = float(1.5)\nprint(nom1 + nom2)\n```",
        accept: ["4.0"],
        inputMode: "numeric",
        placeholder: "Taip output",
        traps: [
          { answer: "4", misconception: "mc-f2-31-jenis-data" },
        ],
        explanation: "Hasil tambah dua nilai float ialah float. Oleh itu Python memaparkan `4.0`, bukan `4`.",
      },
      {
        id: "f2-3.1.5-q16",
        kind: "input",
        skill: "trace",
        prompt: "Apakah output bagi segmen kod yang mengira isi padu kubus ini?\n\n```python\nsisi = 5\nisi_padu = sisi ** 3\nprint(isi_padu)\n```",
        accept: ["125"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "15", misconception: "mc-f2-31-operator-math" },
        ],
        explanation: "`sisi ** 3` bermaksud 5 dikuasakan dengan 3, iaitu 5 × 5 × 5 = 125.",
      },
      {
        id: "f2-3.1.5-q17",
        kind: "input",
        skill: "trace",
        prompt: "Seramai 45 orang murid dibahagikan kepada kumpulan 6 orang. Apakah output bagi `print(45 // 6)`, iaitu bilangan kumpulan yang penuh?",
        accept: ["7"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "3", misconception: "mc-f2-31-operator-math" },
          { answer: "7.5", misconception: "mc-f2-31-operator-math" },
        ],
        explanation: "`//` memberi hasil pembahagian tanpa baki. 45 dibahagi 6 ialah 7 dengan baki 3, maka 7 kumpulan penuh dibentuk.",
      },
      {
        id: "f2-3.1.5-q18",
        kind: "input",
        skill: "trace",
        prompt: "Apakah output bagi `print(4 + 3 * 5)`?",
        accept: ["19"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "15", misconception: "mc-f2-31-nilai-perantaraan" },
        ],
        explanation: "Operasi darab dilakukan sebelum operasi tambah. 3 * 5 = 15, kemudian 4 + 15 = 19.",
      },
      {
        id: "f2-3.1.5-q19",
        kind: "mcq",
        skill: "apply",
        prompt: "Arif membeli 3 bungkus nasi lemak berharga RM2.50 sebungkus dan membayar dengan wang RM10. Baris kod manakah mengira bakinya dengan betul?",
        options: [
          { id: "a", text: "baki = (10 - 3) * 2.50" },
          { id: "b", text: "baki = 3 * 2.50 - 10" },
          { id: "c", text: "baki = 10 - 3 * 2.50" },
          { id: "d", text: "baki = 10 - 3 + 2.50" },
        ],
        answer: "c",
        explanation: "Darab dilakukan dahulu: 3 * 2.50 = 7.50. Kemudian 10 - 7.50 = 2.50, iaitu baki wang Arif.",
      },
      {
        id: "f2-3.1.5-q20",
        kind: "mcq",
        skill: "trace",
        prompt: "Aplikasi pemilihan saiz pakaian menggunakan kod berikut. Apakah outputnya?\n\n```python\npinggang = 28\nprint(\"Lingkar pinggang\", pinggang < 26)\n```",
        options: [
          { id: "a", text: "Lingkar pinggang True" },
          { id: "b", text: "Lingkar pinggang False" },
          { id: "c", text: "Lingkar pinggang 28" },
          { id: "d", text: "Lingkar pinggang pinggang < 26" },
        ],
        answer: "b",
        explanation: "Ungkapan `pinggang < 26` dinilai dahulu. 28 tidak kurang daripada 26, maka nilai boolean `False` dipaparkan selepas teks.",
      },
      {
        id: "f2-3.1.5-q21",
        kind: "match",
        skill: "apply",
        prompt: "Padankan setiap ungkapan Python dengan hasilnya.",
        pairs: [
          { id: "p1", left: "`17 // 5`", right: "3" },
          { id: "p2", left: "`17 % 5`", right: "2" },
          { id: "p3", left: "`2 ** 4`", right: "16" },
          { id: "p4", left: "`20 / 5`", right: "4.0" },
        ],
        explanation: "17 ÷ 5 = 3 baki 2. `//` memberi hasil bahagi bulat dan `%` memberi baki. `**` ialah kuasa, dan `/` sentiasa memberi nombor perpuluhan.",
      },
    ]
  },
  {
    "id": "f2-3.1",
    "code": "3.1",
    "title": "Cabaran Penguasaan 3.1: Persekitaran Kod Arahan",
    "titleMs": "Cabaran Penguasaan 3.1: Persekitaran Kod Arahan",
    "boss": true,
    "game": "escape-room",
    "objective": "Menguasai jenis data, pemboleh ubah, pemalar, fungsi input/output, operator perbandingan, operator logik, operator matematik tambahan dan pembaikan ralat segmen kod.",
    "draw": 9,
    "items": [
      {
        id: "f2-3.1-b19",
        kind: "sort",
        skill: "understand",
        prompt: "Pintu 1: Asingkan setiap ungkapan Python mengikut jenis data hasilnya.",
        buckets: [
          { id: "b1", label: "int" },
          { id: "b2", label: "float" },
          { id: "b3", label: "bool" },
          { id: "b4", label: "str" },
        ],
        cards: [
          { id: "c1", text: "`25 // 4`", bucket: "b1" },
          { id: "c2", text: "`2 ** 3`", bucket: "b1" },
          { id: "c3", text: "`float(12)`", bucket: "b2" },
          { id: "c4", text: "`round(9.876, 2)`", bucket: "b2" },
          { id: "c5", text: "`15 >= 10`", bucket: "b3" },
          { id: "c6", text: "`not (4 == 5)`", bucket: "b3" },
          { id: "c7", text: "`\"7\" + \"5\"`", bucket: "b4" },
          { id: "c8", text: "`str(2026)`", bucket: "b4" },
        ],
        explanation: "`//` dan `**` dengan nombor bulat memberi `int`. Perbandingan dan `not` memberi `bool`. `\"7\" + \"5\"` menyambung teks menjadi `\"75\"`, jadi hasilnya `str`.",
      },
      {
        "id": "f2-3.1-b02",
        "kind": "order",
        "skill": "apply",
        "prompt": "Pintu 2: Susun baris kod Python untuk mengira luas permukaan bulatan menggunakan pemalar `pi = 3.142` dan jejari input pengguna, dibundarkan kepada 2 tempat perpuluhan.",
        "steps": [
          {
            "id": "s1",
            "text": "pi = 3.142"
          },
          {
            "id": "s2",
            "text": "jejari = float(input(\"Masukkan jejari bulatan (m): \"))"
          },
          {
            "id": "s3",
            "text": "luas = pi * (jejari ** 2)"
          },
          {
            "id": "s4",
            "text": "print(\"Luas bulatan ialah\", round(luas, 2), \"m persegi\")"
          }
        ],
        "altOrders": [["s2", "s1", "s3", "s4"]],
        "misconception": "mc-f2-31-io-jenis",
        "explanation": "Tetapkan pemalar `pi` dan baca `jejari` sebagai `float` (kedua-dua baris ini boleh ditukar tempat), kira `luas = pi * (jejari ** 2)`, kemudian paparkan hasil bundaran `round(luas, 2)`."
      },
      {
        "id": "f2-3.1-b03",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Pintu 3: Klik baris yang menyebabkan **ralat masa larian** sebaik sahaja atur cara dilaksanakan.",
        "lines": [
          "DISKAUN_TETAP = 5.00",
          "harga_barang = input(float(\"Masukkan harga: RM \"))",
          "jumlah_bayar = harga_barang - DISKAUN_TETAP",
          "print(\"Perlu dibayar: RM\", round(jumlah_bayar, 2))"
        ],
        "answer": 1,
        "lineTraps": {
          "2": "mc-f2-31-ralat-kod"
        },
        "explanation": "`float(\"Masukkan harga: RM \")` cuba menukar teks gesaan kepada nombor perpuluhan dan mencetuskan `ValueError` sebelum pengguna sempat menaip apa-apa. Susunan yang betul ialah `float(input(\"Masukkan harga: RM \"))`."
      },
      {
        "id": "f2-3.1-b04",
        "kind": "bug",
        "skill": "debug",
        "prompt": "Pintu 4: Klik baris yang mengandungi **ralat sintaks** pada pengecam pemboleh ubah.",
        "lines": [
          "bil_murid = 30",
          "yuran seorang = 15.50",
          "jumlah_kutipan = bil_murid * yuran_seorang",
          "print(\"Jumlah kutipan: RM\", jumlah_kutipan)"
        ],
        "answer": 1,
        "lineTraps": {
          "0": "mc-f2-31-pengecam"
        },
        "explanation": "Baris ke-2 menulis `yuran seorang` dengan ruang kosong pada nama pemboleh ubah, yang melanggar syarat sintaks pengecam Python."
      },
      {
        "id": "f2-3.1-b05",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 5: Berapakah bilangan aksara dalam nilai string `\"ASK T2\"`?",
        "accept": [
          "6"
        ],
        "placeholder": "Taip bilangan...",
        "traps": [
          {
            "answer": "5",
            "misconception": "mc-f2-31-jenis-data"
          },
          {
            "answer": "8",
            "misconception": "mc-f2-31-jenis-data"
          }
        ],
        "explanation": "\"ASK\" (3 aksara) + ruang kosong (1 aksara) + \"T2\" (2 aksara) = 6 aksara."
      },
      {
        "id": "f2-3.1-b06",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 6: Diberi `m = 29` dan `n = 6`. Apakah nilai bagi `(m // n) + (m % n)`?",
        "accept": [
          "9"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "4",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "5",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "9.83",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "`29 // 6 = 4` (hasil bahagi bulat) dan `29 % 6 = 5` (baki). Maka `4 + 5 = 9`."
      },
      {
        "id": "f2-3.1-b07",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 7: Diberi `skor = 85` dan `hadir_penuh = False`. Apakah output bagi:\n\n`print(skor >= 80 and not hadir_penuh)`",
        "accept": [
          "True"
        ],
        "placeholder": "True atau False",
        "traps": [
          {
            "answer": "False",
            "misconception": "mc-f2-31-logik"
          }
        ],
        "explanation": "`skor >= 80` ialah `True`, dan `not hadir_penuh` (`not False`) juga `True`. Maka `True and True` menghasilkan `True`."
      },
      {
        "id": "f2-3.1-b08",
        "kind": "input",
        "skill": "trace",
        "prompt": "Pintu 8: Apakah output bagi `print(2 ** 5 - 10)`?",
        "accept": [
          "22"
        ],
        "placeholder": "Taip nilai...",
        "traps": [
          {
            "answer": "0",
            "misconception": "mc-f2-31-operator-math"
          },
          {
            "answer": "32",
            "misconception": "mc-f2-31-operator-math"
          }
        ],
        "explanation": "`2 ** 5` dikira dahulu menghasilkan `32`, kemudian `32 - 10 = 22`."
      },
      {
        "id": "f2-3.1-b09",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Pintu 9: Antara pengecam berikut, yang manakah SAH digunakan dalam Python? Garis bawah `_` dibenarkan, seperti `jum_buku` dalam kod buku teks.",
        "options": [
          {
            "id": "a",
            "text": "markah_ujian_1"
          },
          {
            "id": "b",
            "text": "1_markah_ujian",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "c",
            "text": "markah ujian 1",
            "misconception": "mc-f2-31-pengecam"
          },
          {
            "id": "d",
            "text": "markah-ujian-1",
            "misconception": "mc-f2-31-pengecam"
          }
        ],
        "answer": "a",
        "explanation": "`markah_ujian_1` bermula dengan huruf dan hanya mengandungi huruf, digit serta garis bawah `_`."
      },
      {
        "id": "f2-3.1-b10",
        "kind": "mcq",
        "skill": "debug",
        "prompt": "Pintu 10: Apakah jenis ralat sekiranya pengatur cara menulis formula `luas_segi_tiga = tapak * tinggi` (terlupa membahagi dengan 2)?",
        "options": [
          {
            "id": "a",
            "text": "Ralat sintaks",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "b",
            "text": "Ralat masa larian",
            "misconception": "mc-f2-31-ralat-kod"
          },
          {
            "id": "c",
            "text": "Ralat logik"
          },
          {
            "id": "d",
            "text": "Ralat perkakasan",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "answer": "c",
        "explanation": "Sintaksnya sah dan tiada gangguan masa larian, tetapi rumus matematik yang salah menyebabkan output luas tidak tepat — iaitu ralat logik."
      },
      {
        "id": "f2-3.1-b11",
        "kind": "mcq",
        "skill": "understand",
        "prompt": "Pintu 11: Jika pengguna memasukkan `\"7\"` bagi `x = input(\"Nilai: \")`, apakah hasil `print(x * 3)` dalam Python?",
        "options": [
          {
            "id": "a",
            "text": "21",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "b",
            "text": "777"
          },
          {
            "id": "c",
            "text": "10",
            "misconception": "mc-f2-31-io-jenis"
          },
          {
            "id": "d",
            "text": "Ralat masa larian",
            "misconception": "mc-f2-31-ralat-kod"
          }
        ],
        "answer": "b",
        "explanation": "Oleh sebab `x` ialah string `\"7\"` (tanpa `int()`), pendaraban string `\"7\" * 3` mengulang aksara tersebut sebanyak tiga kali menjadi `\"777\"`."
      },
      {
        id: "f2-3.1-b12",
        kind: "match",
        skill: "understand",
        prompt: "Pintu 12: Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Ungkapan boolean", right: "Perbandingan yang menjadi pernyataan bersyarat" },
          { id: "p2", left: "Nombor indeks", right: "Nombor dalam tanda `[ ]` bagi suatu string" },
          { id: "p3", left: "Pengecam", right: "Label yang diberi kepada pemboleh ubah" },
          { id: "p4", left: "Perantaraan", right: "Medium komunikasi antara manusia dengan komputer" },
          { id: "p5", left: "Ralat", right: "Kesilapan dalam proses pembangunan atur cara" },
        ],
        explanation: "Ungkapan boolean menghasilkan Benar atau Palsu, maka ia sesuai menjadi syarat bagi struktur kawalan. Empat istilah yang lain menerangkan string, pemboleh ubah, IMK dan kesilapan kod.",
      },
      {
        id: "f2-3.1-b13",
        kind: "bug",
        skill: "debug",
        prompt: "Pintu 13: Diskaun ialah 15%, tetapi bayaran yang dipaparkan bernilai negatif. Klik baris yang mempunyai **ralat logik** kerana nombor bulat digunakan di tempat nombor perpuluhan.",
        lines: [
          "harga = 40.0",
          "kadar = 15",
          "diskaun = harga * kadar",
          "bayar = harga - diskaun",
          "print(\"Bayaran: RM\", bayar)",
        ],
        answer: 1,
        explanation: "15% mesti ditulis sebagai nombor perpuluhan, iaitu `kadar = 0.15`. Dengan nilai 15, diskaun menjadi 15 kali ganda harga.",
      },
      {
        id: "f2-3.1-b14",
        kind: "multi",
        skill: "analyse",
        prompt: "Pintu 14: Diberi `x = 8` dan `y = 5`. Pilih SEMUA ungkapan yang bernilai `True`.",
        options: [
          { id: "a", text: "`x > y and y > 3`" },
          { id: "b", text: "`not (x > y)`", misconception: "mc-f2-31-logik" },
          { id: "c", text: "`x % y == 3`" },
          { id: "d", text: "`x // y == 3`", misconception: "mc-f2-31-operator-math" },
          { id: "e", text: "`x == y or y < 10`" },
        ],
        answer: ["a", "c", "e"],
        explanation: "8 % 5 memberi baki 3, manakala 8 // 5 memberi 1. `and` memerlukan kedua-dua syarat benar, tetapi `or` hanya memerlukan satu.",
      },
      {
        id: "f2-3.1-b15",
        kind: "input",
        skill: "trace",
        prompt: "Pintu 15: Apakah output bagi segmen kod ini?\n\n```python\nkata = \"PYTHON\"\nbil = len(kata)\nprint(bil * 2)\n```",
        accept: ["12"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "6", misconception: "mc-f2-31-nilai-perantaraan" },
        ],
        explanation: "`len(kata)` memberi 6 kerana `PYTHON` mempunyai enam aksara. Baris terakhir mendarabkannya dengan 2, maka 12 dipaparkan.",
      },
      {
        id: "f2-3.1-b16",
        kind: "sort",
        skill: "analyse",
        prompt: "Pintu 16: Asingkan setiap kesilapan mengikut jenis ralat yang disebabkannya.",
        buckets: [
          { id: "sintaks", label: "Ralat sintaks" },
          { id: "larian", label: "Ralat masa larian" },
          { id: "logik", label: "Ralat logik" },
        ],
        cards: [
          { id: "c1", text: "Tertinggal tanda titik bertindih", bucket: "sintaks", misconception: "mc-f2-31-ralat-kod" },
          { id: "c2", text: "Perkataan `while` dieja `whlie`", bucket: "sintaks", misconception: "mc-f2-31-ralat-kod" },
          { id: "c3", text: "Mengakses fail yang tidak wujud", bucket: "larian", misconception: "mc-f2-31-ralat-kod" },
          { id: "c4", text: "Membahagi nombor dengan sifar", bucket: "larian", misconception: "mc-f2-31-ralat-kod" },
          { id: "c5", text: "Menggunakan `+` sedangkan perlu `-`", bucket: "logik", misconception: "mc-f2-31-ralat-kod" },
          { id: "c6", text: "Memanggil pemboleh ubah lain yang sudah wujud", bucket: "logik", misconception: "mc-f2-31-ralat-kod" },
        ],
        explanation: "Ralat sintaks melanggar peraturan bahasa, ralat masa larian menghentikan atur cara secara tiba-tiba, dan ralat logik memberi output yang salah tanpa mesej ralat.",
      },
      {
        id: "f2-3.1-b17",
        kind: "order",
        skill: "understand",
        prompt: "Pintu 17: Amira menaip segmen kod baharu dalam IDLE Python dan kodnya mengandungi satu ralat sintaks. Susun tindakannya daripada mula menaip hingga output diuji.",
        steps: [
          { id: "s1", text: "Taip segmen kod dalam dokumen baharu" },
          { id: "s2", text: "Simpan fail dengan menu Save As" },
          { id: "s3", text: "Klik Run Module dan baca mesej ralat sintaks yang dipaparkan" },
          { id: "s4", text: "Semak kod baris demi baris untuk mengesan ralat itu" },
          { id: "s5", text: "Baiki ralat dan laksanakan semula kod" },
          { id: "s6", text: "Masukkan sampel data dan semak outputnya" },
        ],
        explanation: "Mesej ralat hanya muncul selepas kod dilaksanakan, dan ralat mesti dibaiki sebelum output boleh diuji. Sampel data digunakan akhir sekali untuk mengesan ralat logik.",
      },
      {
        id: "f2-3.1-b18",
        kind: "input",
        skill: "trace",
        prompt: "Pintu 18: Kod ini ada ralat logik. Lakukan semakan meja dengan sampel data yang diberi. Apakah nilai yang **sebenarnya dipaparkan** oleh kod ini?\n\n```python\njum_pensel = 5\njum_pen = 4\njum_pemadam = 2\njum_pembaris = 6\njum_kos = jum_pensel + jum_pen + jum_pemadam * jum_pembaris\nprint(jum_kos)\n```",
        accept: ["21"],
        inputMode: "numeric",
        placeholder: "Taip nombor",
        traps: [
          { answer: "12", misconception: "mc-f2-31-nilai-perantaraan" },
        ],
        explanation: "Darab dilakukan dahulu: 2 * 6 = 12, kemudian 5 + 4 + 12 = 21. Jumlah kos sebenar ialah 17, maka semakan meja menunjukkan `*` sepatutnya `+`.",
      },
    ]
  }
];

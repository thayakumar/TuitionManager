import type { Chapter, Curriculum } from "../../types";
import * as ch1 from "./ch1";
import * as ch2 from "./ch2";
import * as ch3 from "./ch3";
import * as ch4a from "./ch4a";
import * as ch4b from "./ch4b";

/**
 * Tingkatan 3 Asas Sains Komputer (Buku Teks KSSM "Asas Sains Komputer Tingkatan 3").
 * Setiap bab mewakili satu stesen pulau pada peta pengembaraan.
 */
const chapters: Chapter[] = [
  {
    id: "f3-ch1",
    number: 1,
    title: "Konsep Asas Pemikiran Komputasional",
    titleMs: "Konsep Asas Pemikiran Komputasional",
    theme: "meadow",
    blurb:
      "Lima fasa pembangunan atur cara (analisis masalah, reka bentuk, pengekodan, pengujian & penyahpepijatan, dokumentasi) serta pelaporan teknik pemikiran komputasional.",
    misconceptions: { ...ch1.misconceptions },
    checkpoints: ch1.checkpoints,
  },
  {
    id: "f3-ch2",
    number: 2,
    title: "Perwakilan Data",
    titleMs: "Perwakilan Data",
    theme: "lagoon",
    blurb:
      "Kriptografi dalam keselamatan data merangkumi proses penyulitan dan nyahsulit serta Reverse Cipher, Caesar Cipher, Pigpen Cipher, Columnar Transposition dan Rail Fence Cipher.",
    misconceptions: { ...ch2.misconceptions },
    checkpoints: ch2.checkpoints,
  },
  {
    id: "f3-ch3",
    number: 3,
    title: "Algoritma",
    titleMs: "Algoritma",
    theme: "frost",
    blurb:
      "Pembangunan algoritma Linear Search, Binary Search, Bubble Sort dan Bucket Sort, pengesanan ralat serta gabungan algoritma carian dan isihan.",
    misconceptions: { ...ch3.misconceptions },
    checkpoints: ch3.checkpoints,
  },
  {
    id: "f3-ch4",
    number: 4,
    title: "Kod Arahan",
    titleMs: "Kod Arahan",
    theme: "candy",
    blurb:
      "Pangkalan data hubungan (entiti, atribut, kekunci primer & asing, kekardinalan), penyataan SQL serta struktur function dan procedure dalam Python 3.6.5.",
    misconceptions: { ...ch4a.misconceptions, ...ch4b.misconceptions },
    checkpoints: [...ch4a.checkpoints, ...ch4b.checkpoints],
  },
];

export const form3: Curriculum = {
  form: 3,
  subject: "Asas Sains Komputer",
  version: "f3-v1-bm",
  chapters,
};

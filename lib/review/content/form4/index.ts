import type { Chapter, Curriculum } from "../../types";
import * as ch1a from "./ch1a";
import * as ch1b from "./ch1b";
import * as ch1c from "./ch1c";
import * as ch2a from "./ch2a";
import * as ch2b from "./ch2b";
import * as ch3 from "./ch3";

/**
 * Tingkatan 4 Sains Komputer (Buku Teks KSSM "Sains Komputer Tingkatan 4").
 * Setiap bab mewakili satu stesen pulau pada peta pengembaraan.
 */
const chapters: Chapter[] = [
  {
    id: "f4-ch1",
    number: 1,
    title: "Pengaturcaraan",
    titleMs: "Pengaturcaraan",
    theme: "volcano",
    blurb:
      "Strategi penyelesaian masalah, algoritma, pengaturcaraan Java (pemboleh ubah, jenis data, struktur kawalan, amalan terbaik, tatasusunan, subatur cara) serta pembangunan aplikasi SDLC dan GUI.",
    misconceptions: {
      ...ch1a.misconceptions,
      ...ch1b.misconceptions,
      ...ch1c.misconceptions,
    },
    checkpoints: [
      ...ch1a.checkpoints,
      ...ch1b.checkpoints,
      ...ch1c.checkpoints,
    ],
  },
  {
    id: "f4-ch2",
    number: 2,
    title: "Pangkalan Data",
    titleMs: "Pangkalan Data",
    theme: "lagoon",
    blurb:
      "Pangkalan data hubungan, ERD, skema hubungan, kebergantungan fungsi, penormalan 0NF hingga 3NF, pembangunan jadual/borang/query/laporan/makro/switchboard dalam Microsoft Access serta sistem pangkalan data mengikut SDLC.",
    misconceptions: { ...ch2a.misconceptions, ...ch2b.misconceptions },
    checkpoints: [...ch2a.checkpoints, ...ch2b.checkpoints],
  },
  {
    id: "f4-ch3",
    number: 3,
    title: "Interaksi Manusia dengan Komputer",
    titleMs: "Interaksi Manusia dengan Komputer",
    theme: "desert",
    blurb:
      "Keperluan interaksi manusia dengan komputer, prinsip asas reka bentuk interaktif, proses reka bentuk interaksi, prototaip paparan skrin serta penilaian kuantitatif.",
    misconceptions: { ...ch3.misconceptions },
    checkpoints: ch3.checkpoints,
  },
];

export const form4: Curriculum = {
  form: 4,
  subject: "Sains Komputer",
  version: "f4-v1-bm",
  chapters,
};

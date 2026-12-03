import type { Chapter, Curriculum } from "../../types";
import * as ch1a from "./ch1a";
import * as ch1b from "./ch1b";
import * as ch2 from "./ch2";
import * as ch3a from "./ch3a";
import * as ch3b from "./ch3b";

/**
 * Tingkatan 2 Asas Sains Komputer (Buku Teks KSSM "Asas Sains Komputer Tingkatan 2").
 * Setiap bab mewakili satu stesen pulau pada peta pengembaraan.
 */
const chapters: Chapter[] = [
  {
    id: "f2-ch1",
    number: 1,
    title: "Perwakilan Data",
    titleMs: "Perwakilan Data",
    theme: "lagoon",
    blurb: "Sistem nombor perlapanan, sistem nombor perenambelasan, penukaran antara asas nombor serta pengekodan ASCII.",
    misconceptions: { ...ch1a.misconceptions, ...ch1b.misconceptions },
    checkpoints: [...ch1a.checkpoints, ...ch1b.checkpoints],
  },
  {
    id: "f2-ch2",
    number: 2,
    title: "Algoritma",
    titleMs: "Algoritma",
    theme: "frost",
    blurb: "Pembangunan pseudokod dan carta alir yang melibatkan pilihan bersarang, struktur kawalan ulangan serta pengesanan ralat.",
    misconceptions: { ...ch2.misconceptions },
    checkpoints: ch2.checkpoints,
  },
  {
    id: "f2-ch3",
    number: 3,
    title: "Kod Arahan",
    titleMs: "Kod Arahan",
    theme: "meadow",
    blurb: "Pengaturcaraan Python 3.5.2 merangkumi jenis data, pemboleh ubah, pemalar, operator, struktur kawalan dan penyahpepijatan.",
    misconceptions: { ...ch3a.misconceptions, ...ch3b.misconceptions },
    checkpoints: [...ch3a.checkpoints, ...ch3b.checkpoints],
  },
];

export const form2: Curriculum = {
  form: 2,
  subject: "Asas Sains Komputer",
  version: "f2-v1-bm",
  chapters,
};

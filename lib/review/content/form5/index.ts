import type { Chapter, Curriculum } from "../../types";
import * as ch1a from "./ch1a";
import * as ch1b from "./ch1b";
import * as ch2 from "./ch2";
import * as ch3a from "./ch3a";
import * as ch3b from "./ch3b";
import * as ch3c from "./ch3c";

/**
 * Tingkatan 5 Sains Komputer (Buku Teks KSSM "Sains Komputer Tingkatan 5").
 * Setiap bab mewakili satu stesen pulau pada peta pengembaraan.
 */
const chapters: Chapter[] = [
  {
    id: "f5-ch1",
    number: 1,
    title: "Pengkomputeran",
    titleMs: "Pengkomputeran",
    theme: "volcano",
    blurb:
      "Kesan inovasi, etika dan keselamatan siber, Caesar Cipher, undang-undang siber, seni bina komputer Von Neumann & kitaran FDE serta litar get logik, jadual kebenaran dan ungkapan Boolean.",
    misconceptions: { ...ch1a.misconceptions, ...ch1b.misconceptions },
    checkpoints: [...ch1a.checkpoints, ...ch1b.checkpoints],
  },
  {
    id: "f5-ch2",
    number: 2,
    title: "Pangkalan Data Lanjutan",
    titleMs: "Pangkalan Data Lanjutan",
    theme: "lagoon",
    blurb:
      "Lakaran ERD, penormalan skema hubungan serta pembinaan, manipulasi data, GROUP BY / ORDER BY dan fungsi agregat (AVG, SUM, MAX, MIN, COUNT) menggunakan SQL.",
    misconceptions: { ...ch2.misconceptions },
    checkpoints: ch2.checkpoints,
  },
  {
    id: "f5-ch3",
    number: 3,
    title: "Pengaturcaraan Berasaskan Web",
    titleMs: "Pengaturcaraan Berasaskan Web",
    theme: "candy",
    blurb:
      "Bahasa penskripan klien (JavaScript), bahasa penskripan pelayan (PHP & MySQL) serta pembangunan laman web interaktif menggunakan HTML, CSS, pengesahan data, sesi log masuk dan pangkalan data.",
    misconceptions: {
      ...ch3a.misconceptions,
      ...ch3b.misconceptions,
      ...ch3c.misconceptions,
    },
    checkpoints: [
      ...ch3a.checkpoints,
      ...ch3b.checkpoints,
      ...ch3c.checkpoints,
    ],
  },
];

export const form5: Curriculum = {
  form: 5,
  subject: "Sains Komputer",
  version: "f5-v1-bm",
  chapters,
};

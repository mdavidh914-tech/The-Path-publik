import { expect, test } from "vitest";
import { potonganUntukWaktu, type TerjemahanUcapan } from "../lib/terjemahan-ucapan.ts";

const terjemahan: TerjemahanUcapan = { video: "contoh00000", potongan: [
  { mulai: 3, selesai: 6, teks: "Pertama." },
  { mulai: 6, selesai: 8, teks: "Kedua." },
  { mulai: 9, selesai: 12, teks: "Ketiga." },
] };

test("potongan mengikuti waktu, batas setengah terbuka, diam, dan rentang pelajaran", () => {
  const rentang = { mulai: 4, selesai: 11 };
  for (const [waktu, teks] of [[2, undefined], [3.5, undefined], [4, "Pertama."], [5, "Pertama."], [6, "Kedua."], [8, undefined], [8.5, undefined], [9, "Ketiga."], [10.9, "Ketiga."], [11, undefined], [13, undefined]] as const) {
    expect(potonganUntukWaktu(terjemahan, waktu, rentang)?.teks, `waktu ${waktu}`).toBe(teks);
  }
  expect(potonganUntukWaktu(undefined, 5, rentang)).toBeUndefined();
  expect(potonganUntukWaktu(terjemahan, NaN, rentang)).toBeUndefined();
});

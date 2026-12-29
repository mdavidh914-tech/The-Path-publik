import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export type Tanzil = { ayat: Map<string, string>; kata: Set<string> };

// Teks dibaca apa adanya: jangan normalize(), NFC menukar urutan syaddah dan harakat pada teks Tanzil.
export function bacaTanzil(file = "data/tanzil/uthmani.txt"): Tanzil {
  const ayat = new Map<string, string>();
  for (const baris of readFileSync(resolve(file), "utf8").replaceAll("\r", "").split("\n")) {
    if (!baris || baris.startsWith("#")) continue;
    const [surat, nomor, teks, ...sisa] = baris.split("|");
    if (!surat || !nomor || teks == null || sisa.length) throw new Error(`Format Tanzil tidak valid: ${baris}`);
    ayat.set(`${surat}:${nomor}`, teks);
  }
  if (ayat.size !== 6236) throw new Error(`Tanzil harus 6236 ayat, terbaca ${ayat.size}`);
  return { ayat, kata: new Set([...ayat.values()].flatMap((teks) => teks.split(" "))) };
}

// Benar kalau teks = deretan kata utuh dari ayat yang dirujuk (rentang "2:1-5" digabung dengan spasi).
export function cocokDenganTanzil(teks: string, rujukan: string, tanzil: Tanzil) {
  const [surat, rentang] = rujukan.split(":");
  const [awal, akhir = awal] = rentang.split("-").map(Number);
  const ayat = Array.from({ length: akhir - awal + 1 }, (_, i) => tanzil.ayat.get(`${surat}:${awal + i}`));
  if (ayat.some((x) => x == null)) return false;
  return ` ${ayat.join(" ")} `.includes(` ${teks} `);
}

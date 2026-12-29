import type { Document } from "yaml";

export function tulisYaml(dok: Document): string {
  return dok.toString({ lineWidth: 0 });
}

export function normalArab(teks: string): string {
  return teks.normalize("NFKD").replace(/\p{M}/gu, "").replace(/[أإآٱ]/g, "ا").replace(/[ىی]/g, "ي").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

export function samaHarakat(a: string, b: string): boolean {
  const normal = (teks: string) => teks.normalize("NFC").replace(/[أإآٱ]/g, "ا").replace(/[\p{P}\s]+/gu, " ").trim();
  return normal(a) === normal(b);
}

export function sepakat(whisper: string, gemini: string): { sepakat: boolean; alasan: string } {
  const sama = normalArab(whisper) === normalArab(gemini);
  return { sepakat: sama, alasan: sama ? "Urutan kata sama setelah normalisasi" : "Urutan kata berbeda" };
}

type Masukan = { whisper: string; gemini: string; gemini2: string; pilihan?: string; tanzil?: string; contohSalah?: boolean; tanpaKemenag?: boolean };
export function gabung(input: Masukan): { status: "disepakati" | "konteks" | "tetap"; bacaan?: string; alasan: string } {
  const tetap = (alasan: string) => ({ status: "tetap" as const, bacaan: undefined, alasan });
  if (input.contohSalah || input.tanpaKemenag) return tetap("Contoh salah atau arti Kemenag belum tersedia");
  const sama1 = sepakat(input.whisper, input.gemini).sepakat;
  const sama2 = sepakat(input.whisper, input.gemini2).sepakat;
  const sama = sama1 || sama2;
  if (!sama && !sepakat(input.gemini, input.gemini2).sepakat) return tetap("Dua pendengaran Gemini berbeda");
  const bacaan = sama ? (sama1 ? input.gemini : input.gemini2) : input.pilihan;
  if (bacaan === undefined || (!sama && bacaan !== input.whisper && bacaan !== input.gemini)) return tetap("Tidak ada pilihan sah dari dua bacaan");
  if (input.tanzil !== undefined && normalArab(bacaan) !== normalArab(input.tanzil)) return tetap("Bacaan berbeda dari Tanzil");
  return { status: sama ? "disepakati" : "konteks", bacaan, alasan: sama ? "Kedua pendengar sepakat" : "Penilai memilih salah satu bacaan" };
}

export function harakatTerbukti(teks: string, gemini1: string, gemini2: string): boolean {
  const vokal = teks.match(/(?:(?=\p{Script_Extensions=Arabic})[\p{L}\p{M}])+/gu) || [];
  return !vokal.some(kata => /[ً-ٰٟ]/u.test(kata) && (!gemini1.includes(kata) || !gemini2.includes(kata)));
}

export type Bahasa = "id" | "en";

/** Teks antarmuka ditulis berpasangan di tempatnya: t("Berikutnya", "Next"). */
export const pilih = (bahasa: Bahasa) => <T,>(indonesia: T, inggris: T) => (bahasa === "en" ? inggris : indonesia);

/** Alamat halaman yang sama di bahasa itu; Indonesia tanpa awalan. */
export const alamat = (bahasa: Bahasa, jalan: string) => (bahasa === "en" ? `/en${jalan === "/" ? "" : jalan}` : jalan);

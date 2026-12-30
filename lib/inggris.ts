import { existsSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { istilahDalam } from "./istilah.ts";

// File Inggris hanya berisi kalimatnya, dengan alamat tiap teks sebagai kunci (`poin.1.teks`). Teks Arab, rujukan, dan menit tetap dari file Indonesia.
const TETAP = new Set(["jalur", "id", "jenis", "arab", "huruf", "rujukan", "menit_awal", "menit_akhir", "berkas", "video", "url", "perlu_dicek", "verifikasi"]);

/** Teks yang perlu versi Inggris: semua teks berhuruf Latin, kecuali data yang sama di kedua bahasa. */
export function teksDi(isi: unknown, jalur: string[] = []): [string, string][] {
  if (typeof isi === "string") return /[A-Za-z]/.test(isi) ? [[jalur.join("."), isi]] : [];
  if (!isi || typeof isi !== "object") return [];
  // `poin.1.sumber` adalah daftar id, bukan teks.
  if (Array.isArray(isi)) return jalur.at(-1) === "sumber" && typeof isi[0] === "string" ? [] : isi.flatMap((x, i) => teksDi(x, [...jalur, String(i + 1)]));
  return Object.entries(isi).flatMap(([k, x]) => (TETAP.has(k) ? [] : teksDi(x, [...jalur, k])));
}

type FileInggris = { asal: string; teks: Record<string, string> };

const baca = (file: string): FileInggris | undefined => (existsSync(file) ? parse(readFileSync(file, "utf8")) : undefined);
export const bacaInggris = (jalur: string, id: string) => baca(`inggris/pelajaran/${jalur}/${id}.yaml`);
export const bacaUcapanInggris = (video: string) => baca(`inggris/ucapan/${video}.yaml`);
const bacaIstilah = (): Record<string, [string, string]> => JSON.parse(readFileSync("inggris/istilah-tajwid.json", "utf8"));

/** Arti istilah dicari di kalimat Indonesia, supaya jumlah slide kedua bahasa sama. */
export function istilahInggris(teks: string): [string, string][] {
  const daftar = bacaIstilah();
  return istilahDalam(teks).map(([kata]) => {
    if (!daftar[kata]) throw new Error(`istilah ${kata} belum ada di inggris/istilah-tajwid.json`);
    return daftar[kata];
  });
}

const urlInggris = (url: string) => url
  .replace("https://hadeethenc.com/id/", "https://hadeethenc.com/en/")
  .replace(/^https:\/\/quran\.kemenag\.go\.id\/quran\/per-ayat\/surah\/(\d+)\?from=(\d+).*$/, "https://quranenc.com/en/browse/english_saheeh/$1/$2");

// Gambar yang memuat tulisan punya kembaran `-en.webp`.
const gambarInggris = (berkas: string) => {
  const inggris = berkas.replace(/\.webp$/, "-en.webp");
  return existsSync(`public${inggris}`) ? inggris : berkas;
};

/** Salinan isi dengan teks Inggris terpasang. */
export function keInggris<T>(isi: T, { teks }: FileInggris): T {
  const pasang = (x: any, jalur: string[]): any => {
    if (Array.isArray(x)) return x.map((y, i) => pasang(y, [...jalur, String(i + 1)]));
    if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, k === "url" ? urlInggris(y as string) : k === "berkas" ? gambarInggris(y as string) : pasang(y, [...jalur, k])]));
    return teks[jalur.join(".")] ?? x;
  };
  return pasang(isi, []);
}

// Dinormalkan karena urutan kode syaddah dan harakat boleh berbeda, tampilannya sama. ﷺ (U+FDFA) di luar rentang ini: sumber Inggris kadang menuliskannya sebagai kalimat.
const penggalanArab = (teks: string) => (teks.normalize("NFC").match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g) ?? []).join(" ");

export function periksaInggris(asli: { versi: string; isi: unknown }, inggris: FileInggris) {
  const salah: string[] = [];
  const teks = inggris?.teks ?? {};
  if (inggris?.asal !== asli.versi) salah.push(`versi Indonesia berubah; periksa lagi teks Inggrisnya, lalu isi asal: ${asli.versi}`);
  const wajib = new Map(teksDi(asli.isi));
  for (const [kunci, indonesia] of wajib) {
    if (typeof teks[kunci] !== "string" || !teks[kunci].trim()) salah.push(`${kunci} belum ada versi Inggrisnya`);
    // Tiap baris catatan menjadi paragraf sendiri, dan jumlah slide harus sama.
    else if (teks[kunci].split("\n").length !== indonesia.split("\n").length) salah.push(`${kunci}: jumlah baris tidak sama dengan versi Indonesia`);
    else if (penggalanArab(teks[kunci]) !== penggalanArab(indonesia)) salah.push(`${kunci}: tulisan Arab tidak sama dengan versi Indonesia`);
  }
  for (const kunci of Object.keys(teks)) if (!wajib.has(kunci)) salah.push(`${kunci} tidak ada di versi Indonesia`);
  return salah;
}

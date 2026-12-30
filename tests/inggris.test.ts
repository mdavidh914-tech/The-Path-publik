import { expect, test } from "vitest";
import { alamat } from "../lib/bahasa.ts";
import { keInggris, periksaInggris } from "../lib/inggris.ts";
import { pelajaranTerbit } from "../lib/terbit.ts";

const asli = { versi: "v1", isi: { id: "ain", judul: "Huruf ع", poin: [{ teks: "Latih أَعْ", sumber: ["utama"] }], latihan: [{ arab: "عَ" }] } };
const inggris = { asal: "v1", teks: { judul: "The letter ع", "poin.1.teks": "Practise أَعْ" } };

test("teks Inggris yang lengkap lolos dan terpasang tanpa mengubah teks Arab", () => {
  expect(periksaInggris(asli, inggris)).toEqual([]);
  expect(keInggris(asli.isi, inggris)).toEqual({ ...asli.isi, judul: "The letter ع", poin: [{ teks: "Practise أَعْ", sumber: ["utama"] }] });
});

test.each([
  ["versi Indonesia berubah", { ...inggris, asal: "v0" }, "versi Indonesia berubah"],
  ["teks yang belum ada", { ...inggris, teks: { judul: "The letter ع" } }, "poin.1.teks belum ada"],
  ["harakat berbeda", { ...inggris, teks: { ...inggris.teks, "poin.1.teks": "Practise أَعَ" } }, "tulisan Arab tidak sama"],
  ["kunci asing", { ...inggris, teks: { ...inggris.teks, lain: "x" } }, "lain tidak ada"],
])("%s ditolak", (_, file, pesan) => {
  expect(periksaInggris(asli, file as typeof inggris).join()).toContain(pesan);
});

test("urutan contoh bacaan yang tertukar ditolak", () => {
  const dua = { versi: "v1", isi: { teks: "Baca نَعْبُدُ, دَعًّا" } };
  expect(periksaInggris(dua, { asal: "v1", teks: { teks: "Read دَعًّا, نَعْبُدُ" } }).join()).toContain("tulisan Arab tidak sama");
});

test("alamat Inggris memakai /en, alamat Indonesia tetap", () => {
  expect([alamat("en", "/"), alamat("en", "/pelajaran"), alamat("id", "/pelajaran")]).toEqual(["/en", "/en/pelajaran", "/pelajaran"]);
});

test("pelajaran Inggris yang terbit memakai teks Arab yang sama dengan versi Indonesia", () => {
  const arab = (x: any): string[] => (x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (k === "arab" ? [v as string] : arab(v))) : []);
  const indonesia = new Map(pelajaranTerbit().map((p) => [p.id, p.isi]));
  const terbit = pelajaranTerbit("en");
  expect(terbit.map((p) => p.id)).toEqual(expect.arrayContaining(["ain", "wudu"]));
  for (const p of terbit) expect(arab(p.isi)).toEqual(arab(indonesia.get(p.id)));
});

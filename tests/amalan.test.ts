import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { parse, stringify } from "yaml";
import { pelajaranTerbit } from "../lib/terbit.ts";

const wudu = () => parse(readFileSync("pelajaran/salat/wudu.yaml", "utf8"));
const beriCatatan = (p: any) => { p.langkah[5].dalil[1].perlu_dicek = "Arti belum disetujui Peninjau."; };
function diFolder<T>(ubah: (p: any) => void, jalankan: (folder: string) => T) {
  const folder = mkdtempSync(join(tmpdir(), "amalan-"));
  try {
    mkdirSync(join(folder, "salat"));
    const p = wudu(); ubah(p);
    writeFileSync(join(folder, "salat", "wudu.yaml"), stringify(p));
    return jalankan(folder);
  } finally { rmSync(folder, { recursive: true, force: true }); }
}
const periksa = (ubah: (p: any) => void) => diFolder(ubah, (folder) =>
  spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", folder, "tests/fixtures/terjemahan"], { encoding: "utf8" }));

test("amalan lengkap diterima dan catatan dalil memberi peringatan", () => {
  const r = periksa(beriCatatan);
  expect(r.status).toBe(0);
  expect(r.stderr).toContain("salat/wudu.yaml: Langkah 6 dalil 2 perlu_dicek");
});

test.each([
  ["urutan", (p: any) => p.urutan = 0, "bilangan bulat positif"],
  ["id", (p: any) => p.id = "lain", "nama file dan folder"],
  ["langkah", (p: any) => p.langkah = [], "minimal 2 item"],
  ["kunci", (p: any) => p.langkah[0].salah = true, "kunci salah tidak dikenal"],
  ["sumber", (p: any) => delete p.sumber[0].halaman, "halaman belum diisi"],
  ["keterangan", (p: any) => p.sumber[0].keterangan = 2, "keterangan harus"],
  ["jenis dalil", (p: any) => p.pembuka.dalil[0].jenis = "lain", "jenis harus ayat atau hadis"],
  ["arab", (p: any) => p.pembuka.dalil[1].arab = "abc", "harus mengandung huruf Arab"],
  ["ayat", (p: any) => p.pembuka.dalil[0].rujukan = "5:7", "tidak sama persis dengan Tanzil"],
  ["hadis rujukan", (p: any) => p.pembuka.dalil[1].rujukan = "1:1", "hadis tidak boleh memiliki rujukan"],
  ["url", (p: any) => p.pembuka.dalil[1].url = "http://example.com", "tautan https"],
  ["peringatan kosong", (p: any) => p.pembuka.dalil[1].perlu_dicek = " ", "perlu_dicek harus catatan"],
  ["mazhab", (p: any) => p.mazhab.baris[0].hanbali = "", "hanbali harus"],
  ["sunah", (p: any) => p.sunah[0].url = "http://example.com", "tautan https"],
  ["pilihan", (p: any) => p.latihan[0].pilihan[1] = p.latihan[0].pilihan[0], "pilihan harus berbeda"],
  ["pilihan beda spasi", (p: any) => p.latihan[0].pilihan[1] = p.latihan[0].pilihan[0] + " ", "pilihan harus berbeda"],
  ["arab bercampur Latin", (p: any) => p.pembuka.dalil[1].arab += " abc", "tidak boleh berisi huruf Latin"],
  ["url kitab", (p: any) => p.sumber[0].url = "javascript:alert(1)", "tautan https"],
  ["video bukan YouTube", (p: any) => p.sumber[1].url = "https://example.org/?v=CO5O3JBjgGI", "tautan YouTube"],
  ["video tanpa id", (p: any) => p.sumber[1].url = "https://example.org/video", "tautan YouTube"],
  ["video id pendek", (p: any) => p.sumber[1].url = "https://youtu.be/abc", "tautan YouTube"],
  ["video http", (p: any) => p.sumber[1].url = "http://www.youtube.com/watch?v=CO5O3JBjgGI", "tautan YouTube"],
  ["jawaban", (p: any) => p.latihan[0].jawaban = 4, "jawaban harus nomor"],
  ["jenis", (p: any) => p.jenis = "lain", "jenis tidak dikenal"],
  ["gambar hilang", (p: any) => p.langkah[1].gambar[0].berkas = "/gambar/wudu/tidak-ada.webp", "berkas harus WebP"],
  ["gambar tanpa alt", (p: any) => delete p.langkah[1].gambar[0].alt, "alt wajib diisi"],
  ["html", (p: any) => p.langkah[0].teks = "<b>teks</b>", "hapus tag HTML"],
])("amalan dengan %s ditolak", (_, ubah, pesan) => {
  const r = periksa(ubah);
  expect(r.status).toBe(1);
  expect(r.stderr).toContain(pesan);
});

test("wudu terbit tanpa catatan dan seluruh teks Arab tetap sama", () => {
  const asli = wudu();
  const terbit = diFolder(beriCatatan, (folder) => pelajaranTerbit("id", folder))[0].isi;
  const arab = (x: any): string[] => x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => k === "arab" ? [v as string] : arab(v)) : [];
  expect(arab(asli).length).toBeGreaterThan(0);
  expect(arab(terbit)).toEqual(arab(asli));
  expect(JSON.stringify(terbit)).not.toContain("perlu_dicek");
});

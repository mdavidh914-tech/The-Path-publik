import { readdirSync } from "node:fs";
import { expect, test } from "vitest";
import config from "../next.config.ts";
import { bacaPelajaran } from "../lib/pelajaran.ts";
import { pelajaranTerbit } from "../lib/terbit.ts";

test("semua Pelajaran terbit sesuai urutan, isinya sama dengan file tanpa catatan pemeriksaan", () => {
  const terbit = pelajaranTerbit();
  expect(terbit).toHaveLength(bacaPelajaran("pelajaran").length);
  const huruf = terbit.filter((p) => p.jalur === "membaca-al-quran");
  expect(huruf.map((p) => p.isi.urutan)).toEqual(huruf.map((p) => p.isi.urutan).sort((a, b) => a - b));
  for (const { pelajaran } of bacaPelajaran("pelajaran").filter(({ pelajaran }) => pelajaran.jalur === "membaca-al-quran")) {
    const { isi } = terbit.find((p) => p.jalur === pelajaran.jalur && p.id === pelajaran.id)!;
    expect(isi.poin.map((x: any) => x.teks)).toEqual(pelajaran.poin.map((x: any) => x.teks));
    expect(isi.latihan.map((x: any) => [x.arab, x.arti, x.rujukan])).toEqual(pelajaran.latihan.map((x: any) => [x.arab, x.arti, x.rujukan]));
    expect(isi.sumber).toEqual(pelajaran.sumber);
  }
  expect(JSON.stringify(terbit)).not.toMatch(/perlu_dicek|verifikasi|terjemahan_ai|belum_dicek/);
});

test("situs hanya berisi halaman belajar yang terbuka untuk semua orang", () => {
  const halaman = readdirSync("app", { recursive: true, encoding: "utf8" }).map((f) => f.replaceAll("\\", "/")).filter((f) => /(^|\/)(page|route)\.[jt]sx?$/.test(f)).sort();
  expect(halaman).toEqual(["page.tsx", "pelajaran/[jalur]/[id]/page.tsx", "pelajaran/page.tsx", "pelajaran/salat/page.tsx"].map((h) => `[bahasa]/${h}`));
});

test("alamat lama diarahkan, termasuk /api yang diperiksa deploy.sh", async () => {
  const lama = (await config.redirects!()).map((r) => r.source);
  expect(lama).toEqual(expect.arrayContaining(["/masuk", "/majelis", "/murid", "/murid/:id", "/api/:path*"]));
});

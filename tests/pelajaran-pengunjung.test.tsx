import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { parse } from "yaml";

const pelajaranTerbit = vi.hoisted(() => vi.fn());
vi.mock("../lib/terbit.ts", () => ({ pelajaranTerbit }));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
vi.mock("../app/pemutar/pemutar.tsx", async (importOriginal) => {
  const { Pemutar } = await importOriginal<typeof import("../app/pemutar/pemutar.tsx")>();
  return { Pemutar: (props: Parameters<typeof Pemutar>[0]) => <><Pemutar {...props} />{props.akhir}</> };
});
vi.mock("../app/pemutar/pemutar-amalan.tsx", async (importOriginal) => {
  const { PemutarAmalan } = await importOriginal<typeof import("../app/pemutar/pemutar-amalan.tsx")>();
  return { PemutarAmalan: (props: Parameters<typeof PemutarAmalan>[0]) => <><PemutarAmalan {...props} />{props.akhir}</> };
});
import HalamanPelajaran from "../app/[bahasa]/pelajaran/[jalur]/[id]/page.tsx";
import DaftarPelajaran from "../app/[bahasa]/pelajaran/page.tsx";
import DaftarSalat from "../app/[bahasa]/pelajaran/salat/page.tsx";

const buka = async (jalur: string, id: string) =>
  renderToStaticMarkup(await HalamanPelajaran({ params: Promise.resolve({ bahasa: "id", jalur, id }) }));

test("Pengunjung membuka pelajaran langsung, dengan atribusi Kemenag", async () => {
  const isi = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  pelajaranTerbit.mockReturnValue([{ jalur: isi.jalur, id: isi.id, versi: "uji", isi }]);
  const html = await buka(isi.jalur, isi.id);
  expect(html).toMatch(/<h1>Belajar membaca Al-Quran<\/h1>/);
  expect(html.match(/<h1[ >]/g)).toHaveLength(1);
  expect(html.match(/<h[12][^>]*>Huruf /g)).toHaveLength(1);
  expect(html).toContain('href="https://quran.kemenag.go.id"');
  expect(html).toContain('lang="ar"');
  expect(html).toContain('href="#konten"');
});

test("daftar Huruf hanya menampilkan jalur membaca-al-quran sesuai urutan", async () => {
  pelajaranTerbit.mockReturnValue([
    { jalur: "salat", id: "wudu", isi: { jenis: "amalan", judul: "Wudu", ringkasan: "Cara wudu", langkah: [{}], urutan: 1 } },
    { jalur: "membaca-al-quran", id: "ba", isi: { huruf: "ب", nama_huruf: "Ba", urutan: 26 } },
    { jalur: "membaca-al-quran", id: "mim", isi: { huruf: "م", nama_huruf: "Mim", urutan: 27 } },
  ]);
  const html = renderToStaticMarkup(await DaftarPelajaran({ params: Promise.resolve({ bahasa: "id" as const }) }));
  expect(html).toContain('href="/pelajaran/membaca-al-quran/ba"');
  expect(html).toContain('href="/pelajaran/membaca-al-quran/mim"');
  expect(html).not.toContain('href="/pelajaran/salat/wudu"');
  expect(html.indexOf("Ba")).toBeLessThan(html.indexOf("Mim"));
  expect(html.match(/class="ubin-huruf"/g)).toHaveLength(1);
});

test("daftar Salat menampilkan pelajaran salat dan keadaan kosong bila belum ada", async () => {
  const wudu = parse(readFileSync("pelajaran/salat/wudu.yaml", "utf8"));
  pelajaranTerbit.mockReturnValue([{ jalur: wudu.jalur, id: wudu.id, isi: wudu }]);
  const html = renderToStaticMarkup(await DaftarSalat({ params: Promise.resolve({ bahasa: "id" as const }) }));
  expect(html).toContain('src="/gambar/salat.webp"');
  expect(html).toContain('href="/pelajaran/salat/wudu"');
  expect(html).toContain(wudu.judul);
  expect(html).toContain(wudu.ringkasan);
  expect(html).toContain(`${wudu.langkah.length} langkah`);

  pelajaranTerbit.mockReturnValue([]);
  const kosong = renderToStaticMarkup(await DaftarSalat({ params: Promise.resolve({ bahasa: "id" as const }) }));
  expect(kosong).toContain("Pelajaran sedang disiapkan. Silakan kembali lagi nanti.");
});

test("halaman pelajaran amalan memakai PemutarAmalan dengan judul dan tautan kembali yang sesuai", async () => {
  const wudu = parse(readFileSync("pelajaran/salat/wudu.yaml", "utf8"));
  pelajaranTerbit.mockReturnValue([{ jalur: wudu.jalur, id: wudu.id, isi: wudu }]);
  const html = await buka(wudu.jalur, wudu.id);
  expect(html).toMatch(/<h1>Wudu<\/h1>/);
  expect(html).toContain(wudu.ringkasan);
  expect(html).toContain('href="/pelajaran/salat"');
  expect(html).toContain(wudu.pembuka.teks);
});

test("akhir pelajaran menuju Pelajaran berikutnya di jalur yang sama, bukan jalur lain", async () => {
  const isi = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  pelajaranTerbit.mockReturnValue([
    { jalur: isi.jalur, id: isi.id, isi },
    { jalur: isi.jalur, id: "mim", isi: { ...isi, judul: "Huruf mim" } },
    { jalur: "tajwid", id: "awal", isi },
  ]);
  const html = await buka(isi.jalur, isi.id);
  expect(html).toContain('href="/pelajaran/membaca-al-quran/mim"');
  expect(html).toContain("Pelajaran berikutnya:");
  expect(html).toContain("Huruf mim");
  const terakhir = await buka(isi.jalur, "mim");
  expect(terakhir).not.toContain("Pelajaran berikutnya:");
  expect(terakhir).not.toContain('href="/pelajaran/tajwid/awal"');
});

test("alamat Pelajaran yang tidak ada memberi 404", async () => {
  pelajaranTerbit.mockReturnValue([]);
  await expect(buka("membaca-al-quran", "ain")).rejects.toThrow("404");
});

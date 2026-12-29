import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

const pelajaranTerbit = vi.hoisted(() => vi.fn());
vi.mock("../lib/terbit.ts", () => ({ pelajaranTerbit }));
import Beranda from "../app/page.tsx";

test("Beranda menawarkan Huruf, Tajwid, dan Salat; hanya yang sudah ada isinya bisa dibuka", () => {
  pelajaranTerbit.mockReturnValue([
    { jalur: "bersuci", id: "wudu", isi: {} },
    { jalur: "membaca-al-quran", id: "hamzah", isi: {} },
    { jalur: "membaca-al-quran", id: "ha", isi: {} },
  ]);
  const html = renderToStaticMarkup(Beranda());
  expect(html).toMatch(/<h2><a[^>]*href="\/pelajaran"[^>]*>Huruf<\/a><\/h2>/);
  expect(html).toContain("2 pelajaran");
  expect(html).toContain("<h2>Tajwid</h2>");
  expect(html).toContain("<h2>Salat</h2>");
  expect(html).not.toContain('href="/pelajaran/salat"');
  expect(html).toContain('href="#konten"');
});

test("Beranda dan menu menampilkan Salat saat pelajaran salat sudah ada", () => {
  pelajaranTerbit.mockReturnValue([
    { jalur: "membaca-al-quran", id: "hamzah", isi: {} },
    { jalur: "salat", id: "wudu", isi: {} },
  ]);
  const html = renderToStaticMarkup(Beranda());
  expect(html).toMatch(/<h2><a[^>]*href="\/pelajaran\/salat"[^>]*>Salat<\/a><\/h2>/);
  expect(html).toContain("1 pelajaran");
  expect(html).toMatch(/<nav[^>]*>[\s\S]*href="\/pelajaran\/salat"[\s\S]*<\/nav>/);
});

test("Beranda tanpa pelajaran tidak memberi tautan yang kosong", () => {
  pelajaranTerbit.mockReturnValue([]);
  const html = renderToStaticMarkup(Beranda());
  expect(html).toContain("<h2>Huruf</h2>");
  expect(html).toContain("<h2>Salat</h2>");
  expect(html).not.toContain("0 pelajaran");
});

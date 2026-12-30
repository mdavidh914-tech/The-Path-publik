import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

vi.mock("next/font/google", () => ({ Atkinson_Hyperlegible_Next: () => ({}), Scheherazade_New: () => ({}) }));
import TidakDitemukan from "../app/global-not-found.tsx";

test("halaman 404 menjelaskan alamat tidak ditemukan dan memberi jalan pulang", () => {
  const html = renderToStaticMarkup(TidakDitemukan());
  expect(html).toContain("Halaman ini belum ditemukan");
  expect(html).toContain('href="/">Kembali ke beranda</a>');
  expect(html).toContain('href="/pelajaran">Lihat pelajaran</a>');
  expect(html).toContain('href="/en"');
});

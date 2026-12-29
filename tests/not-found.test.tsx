import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import TidakDitemukan from "../app/not-found.tsx";

test("halaman 404 menjelaskan alamat tidak ditemukan dan memberi jalan pulang", () => {
  const html = renderToStaticMarkup(TidakDitemukan());
  expect(html).toContain("Halaman ini belum ditemukan");
  expect(html).toContain('href="/">Kembali ke beranda</a>');
  expect(html).toContain('href="/pelajaran">Lihat pelajaran</a>');
});

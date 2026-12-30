import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { parse } from "yaml";

const { pelajaranTerbit, baca, pemutar } = vi.hoisted(() => ({ pelajaranTerbit: vi.fn(), baca: vi.fn(), pemutar: vi.fn() }));
vi.mock("../lib/terbit.ts", () => ({ pelajaranTerbit }));
vi.mock("../lib/baca-terjemahan-ucapan.ts", () => ({ bacaTerjemahanUcapan: baca }));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
vi.mock("../app/pemutar/pemutar.tsx", () => ({ Pemutar: (props: unknown) => { pemutar(props); return null; } }));
import HalamanPelajaran from "../app/[bahasa]/pelajaran/[jalur]/[id]/page.tsx";

test("hanya potongan terjemahan yang pasti yang dikirim ke browser", async () => {
  const isi = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  const pasti = { mulai: 15, selesai: 20, teks: "Sudah pasti" };
  const ragu = { mulai: 20, selesai: 25, teks: "Ucapan belum pasti", ayat: { arab: "نص", rujukan: "1:1" }, perlu_dicek: "Catatan internal" };
  const kosong = { mulai: 25, selesai: 26, teks: "Belum pasti juga", perlu_dicek: "" };
  const terjemahan = { video: isi.video.id, potongan: [pasti, ragu, kosong] };
  baca.mockReturnValue(terjemahan);
  pelajaranTerbit.mockReturnValue([{ jalur: isi.jalur, id: isi.id, isi }]);
  const buka = async () => renderToStaticMarkup(await HalamanPelajaran({ params: Promise.resolve({ bahasa: "id", jalur: isi.jalur, id: isi.id }) }));

  await buka();
  expect(pemutar.mock.lastCall![0].terjemahan).toEqual({ video: isi.video.id, potongan: [pasti] });
  expect(JSON.stringify(pemutar.mock.lastCall![0].terjemahan)).not.toContain("Catatan internal");
});

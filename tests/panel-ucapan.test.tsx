import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { PanelUcapan } from "../app/pemutar/video.tsx";

test("panel mengikuti waktu, mengosongkan celah, dan menandai bahasa serta contoh salah", () => {
  const terjemahan = { video: "2LRv-JVSQzQ", potongan: [{ mulai: 10, selesai: 12, teks: "Ucapkan «عَ».", contoh_salah: true }] };
  const panel = (waktu: number) => renderToStaticMarkup(<PanelUcapan terjemahan={terjemahan} waktu={waktu} rentang={{ mulai: 10, selesai: 20 }} />);
  expect(panel(11)).toContain('aria-live="polite"');
  expect(panel(11)).toContain('lang="ar" dir="rtl"');
  expect(panel(11)).toContain("contoh salah");
  expect(panel(12)).not.toContain("Ucapkan");
  expect(panel(9)).not.toContain("Ucapkan");
});

test("panel menampilkan ayat Arab bersama teks terjemahan", () => {
  const terjemahan = { video: "2LRv-JVSQzQ", potongan: [{ mulai: 10, selesai: 12, teks: "Hanya kepada-Mu kami menyembah.", ayat: { arab: "إِيَّاكَ نَعْبُدُ", rujukan: "1:5" } }] };
  const html = renderToStaticMarkup(<PanelUcapan terjemahan={terjemahan} waktu={11} rentang={{ mulai: 10, selesai: 20 }} />);
  expect(html).toContain('<bdi lang="ar" dir="rtl">إِيَّاكَ نَعْبُدُ</bdi>');
  expect(html).toContain("Hanya kepada-Mu kami menyembah.");
});

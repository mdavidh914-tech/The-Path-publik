// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { parse } from "yaml";
import { Pemutar } from "../app/pemutar/pemutar.tsx";

test("pemutar menawarkan layar penuh tanpa paragraf petunjuk navigasi", () => {
  const isi = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  const html = renderToStaticMarkup(<Pemutar isi={isi} />);
  expect(html).toContain("Layar penuh");
  expect(html).toContain("Sebelumnya");
  expect(html).toContain("Berikutnya");
  expect(html).not.toMatch(/Gunakan tombol|tekan panah|geser isi|Panah kiri/);
});

test("tiap istilah dijelaskan sekali, tepat setelah poin yang pertama memakainya", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const { video: _, ...dasar } = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  const isi = { ...dasar, poin: [{ teks: "Sifatnya jahr." }, { teks: "Tanpa istilah." }, { teks: "Ada jahr dan syiddah." }] };
  const wadah = document.createElement("div");
  const root = createRoot(wadah);
  await act(async () => root.render(<Pemutar isi={isi} />));
  const maju = [...wadah.querySelectorAll("button")].find((b) => b.textContent === "Berikutnya")!;
  const urutan: string[] = [];
  while (!maju.disabled) {
    urutan.push(...[...wadah.querySelectorAll(".isi p.poin, .arti-istilah strong")].map((e) => e.textContent!));
    await act(async () => maju.click());
  }
  expect(urutan).toEqual(["Sifatnya jahr.", "jahr", "Tanpa istilah.", "Ada jahr dan syiddah.", "syiddah"]);
  await act(async () => root.unmount());
});

test("tiap poin dan Latihan tampil tepat sekali dari awal sampai selesai", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const { video: _, ...isi } = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  const wadah = document.createElement("div");
  const root = createRoot(wadah);
  await act(async () => root.render(<Pemutar isi={isi} />));
  const maju = [...wadah.querySelectorAll("button")].find((b) => b.textContent === "Berikutnya")!;
  const poin: (string | null)[] = [], latihan: (string | null)[] = [];
  for (;;) {
    const p = wadah.querySelector("p.poin"), l = wadah.querySelector(".hitung + .bacaan");
    if (p) poin.push(p.textContent);
    if (l) latihan.push(l.textContent);
    if (maju.disabled) break;
    await act(async () => maju.click());
  }
  expect(poin).toEqual(isi.poin.map((p: { teks: string }) => p.teks));
  expect(latihan).toEqual(isi.latihan.map((l: { arab: string }) => l.arab));
  await act(async () => root.unmount());
});

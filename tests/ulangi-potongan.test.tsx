// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { expect, test, vi } from "vitest";
import { parse } from "yaml";
import { Pemutar } from "../app/pemutar/pemutar.tsx";
import { PemutarAmalan } from "../app/pemutar/pemutar-amalan.tsx";

const baca = (berkas: string) => parse(readFileSync(berkas, "utf8"));

test.each<[string, () => ReactNode]>([
  ["huruf", () => <Pemutar isi={baca("tests/fixtures/lolos/membaca-al-quran/ain.yaml")} />],
  ["amalan", () => <PemutarAmalan isi={baca("pelajaran/salat/wudu.yaml")} />],
])("video %s berputar saat Ulangi ditekan, tetapi tidak saat slidenya dibuka lagi", async (_, pemutar) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const wadah = document.createElement("div");
  const root = createRoot(wadah);
  await act(async () => root.render(pemutar()));
  const tekan = (teks: string) => act(async () => [...wadah.querySelectorAll("button")].find((b) => b.textContent === teks)!.click());
  const alamat = () => wadah.querySelector("iframe")?.getAttribute("src");
  for (let i = 0; i < 100 && !alamat(); i++) await tekan("Berikutnya");
  expect(alamat()).not.toContain("autoplay=1");
  await tekan("Ulangi potongan");
  expect(alamat()).toContain("autoplay=1");
  await tekan("Berikutnya");
  await tekan("Sebelumnya");
  expect(alamat()).toBeTruthy();
  expect(alamat()).not.toContain("autoplay=1");
  await act(async () => root.unmount());
});

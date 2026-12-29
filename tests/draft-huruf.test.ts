import { expect, test } from "vitest";
import { bacaPelajaran } from "../lib/pelajaran.ts";

const daftar = bacaPelajaran("pelajaran/membaca-al-quran");
test.each(["dad", "ghain", "hamzah", "jim", "kaf", "kha", "lam", "nun", "qaf", "syin", "ya"])("Draft %s memutar potongan video utamanya", (id) => {
  const p = daftar.find((x) => x.pelajaran.id === id)!.pelajaran;
  const utama = p.sumber.find((x: any) => x.id === "utama");
  expect(p.video).toEqual({ id: new URL(utama.url).searchParams.get("v"), menit_awal: utama.menit_awal, menit_akhir: utama.menit_akhir });
});

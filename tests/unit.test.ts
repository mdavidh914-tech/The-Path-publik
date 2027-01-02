import { expect, test } from "vitest";
import { bacaPelajaran } from "../lib/pelajaran.ts";
import { perUnit } from "../lib/unit.ts";

test("Pelajaran membaca terbagi habis ke Unit tanpa ganda", () => {
  const unit = perUnit(bacaPelajaran("pelajaran").map((p) => p.pelajaran).filter((p) => p.jalur === "membaca-al-quran"), (p) => p.urutan);
  expect(unit.map((u) => u.isi.map((p) => p.id).sort())).toEqual([
    ["ain", "ghain", "ha", "ha-tengah", "hamzah", "kha"],
    ["jim", "kaf", "qaf", "syin", "ya"],
    ["dad", "lam", "nun", "ra"],
    ["dal", "dzal", "sad", "sin", "ta", "tha", "tsa", "zai", "zha"],
    ["ba", "fa", "mim", "wau"],
    expect.arrayContaining(["harakat-pendek"]),
  ]);
});

test("harakat pendek sampai tanwin (urutan 29-33) berada di satu Unit", () => {
  const unit = perUnit([29, 30, 31, 32, 33], (n) => n);
  expect(unit).toEqual([{ nomor: 6, nama: "Menyambung dan membaca", inggris: "Joining and reading", isi: [29, 30, 31, 32, 33] }]);
});

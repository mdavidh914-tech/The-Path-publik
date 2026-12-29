import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { parseDocument } from "yaml";
import { sepakat, gabung, samaHarakat, tulisYaml, harakatTerbukti } from "../lib/cek-silang.ts";

it("mempertahankan byte seluruh 26 berkas Terjemahan Ucapan tanpa perubahan", () => {
  const files = readdirSync("terjemahan-ucapan").filter(f => f.endsWith(".yaml"));
  expect(files).toHaveLength(26);
  for (const file of files) {
    const sumber = readFileSync(`terjemahan-ucapan/${file}`, "utf8");
    expect(tulisYaml(parseDocument(sumber)), file).toBe(sumber);
  }
});

describe("aturan sepakat", () => {
  it.each([
    ["قَالَ رَبِّي", "قال ربي", true],
    ["ليش", "ليه", false],
    ["", "", true],
    ["قال ربي", "ربي قال", false],
  ])("%s / %s", (whisper, gemini, hasil) => expect(sepakat(whisper, gemini).sepakat).toBe(hasil));
});

describe("harakat dua pendengaran", () => {
  it.each([
    ["أَقْ أَقْ أَقْ قَا قُو قِي أَقْ", "اَقْ\nاَقْ\nاَقْ\nقَا\nقُو\nقِي\nاَقْ", true],
    ["قَا", "قَ", false],
    ["قُ", "قَ", false],
    ["أَ، قُ", "اَ قُ", true],
  ])("%s / %s", (a, b, hasil) => expect(samaHarakat(a, b)).toBe(hasil));
});

describe("penggabung hasil", () => {
  it.each([
    ["one", "two", "one", undefined, "disepakati", "one"],
    ["one", "two", "two", "two", "konteks", "two"],
    ["one", "two", "three", "two", "tetap", undefined],
  ])("dua pendengaran %s / %s / %s", (whisper, gemini, gemini2, pilihan, status, bacaan) => {
    expect(gabung({ whisper, gemini, gemini2, pilihan })).toMatchObject({ status, bacaan });
  });
  it.each([
    [{ whisper: "قال", gemini: "قال", contohSalah: true }, "tetap"],
    [{ whisper: "قال", gemini: "قال", tanpaKemenag: true }, "tetap"],
    [{ whisper: "إِلَى", gemini: "الى" }, "disepakati"],
  ] as const)("pengecualian %o", (input, status) => expect(gabung({ ...input, gemini2: input.gemini }).status).toBe(status));
  it.each([
    ["قال", "قَالَ", undefined, undefined, "disepakati", "قَالَ"],
    ["ليش", "ليه", "ليه", undefined, "konteks", "ليه"],
    ["ليش", "ليه", undefined, undefined, "tetap", undefined],
    ["ليش", "ليه", "لماذا", undefined, "tetap", undefined],
    ["قال", "قَالَ", undefined, "قل", "tetap", undefined],
  ])("%s / %s / %s", (whisper, gemini, pilihan, tanzil, status, bacaan) => {
    expect(gabung({ whisper, gemini, gemini2: gemini, pilihan, tanzil })).toMatchObject({ status, bacaan });
  });
});

it("mengabaikan tanda baca Arab tanpa mengabaikan perbedaan harakat", () => {
  expect(harakatTerbukti("أَنْ، أَنْ، نَا", "أَنْ أَنْ نَا", "أَنْ أَنْ نَا")).toBe(true);
  expect(harakatTerbukti("أَنْ، نَا", "أَنْ نَا", "أَنْ نُو")).toBe(false);
});

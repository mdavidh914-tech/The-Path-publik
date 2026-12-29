import { detik } from "../lib/detik.ts";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { expect, test } from "vitest";
import { parse, stringify } from "yaml";

function periksa(folder: string) {
  const { status, stdout, stderr } = spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", folder, "tests/fixtures/terjemahan"], { encoding: "utf8" });
  return { status, stdout, stderr };
}

// Salinan fixture lolos yang diubah sedikit, supaya tiap kasus baru tidak butuh folder fixture sendiri.
function periksaIsi(ubah: (pelajaran: any) => void) {
  const pelajaran = parse(readFileSync("tests/fixtures/lolos/membaca-al-quran/ain.yaml", "utf8"));
  ubah(pelajaran);
  const folder = mkdtempSync("periksa-");
  try {
    writeFileSync(`${folder}/ain.yaml`, stringify(pelajaran));
    const hasil = periksa(folder);
    return { ...hasil, stderr: hasil.stderr.replaceAll(`${folder}/`, "") };
  } finally {
    rmSync(folder, { recursive: true });
  }
}
const ditolak = (pesan: string) => ({ status: 1, stdout: "", stderr: `ain.yaml: ${pesan}\n` });

test("Pelajaran yang memenuhi semua aturan lolos", () => {
  expect(periksa("tests/fixtures/lolos")).toEqual({ status: 0, stdout: "3 file Pelajaran lolos pemeriksaan\n", stderr: "" });
});

test.each([
  ["sumber-hilang", "tests/fixtures/sumber-hilang/ain.yaml: Sumber wajib ada (ADR 0001)"],
  ["sumber-tidak-lengkap", "tests/fixtures/sumber-tidak-lengkap/ain.yaml: Sumber ke-1 belum lengkap: url, menit_akhir belum diisi"],
  ["sumber-jenis-salah", "tests/fixtures/sumber-jenis-salah/ain.yaml: Sumber ke-1: jenis harus video atau kitab (ADR 0001)"],
  ["poin-kurang", "tests/fixtures/poin-kurang/ain.yaml: Jumlah poin harus 3–5, sekarang 2"],
  ["poin-lebih", "tests/fixtures/poin-lebih/ain.yaml: Jumlah poin harus 3–5, sekarang 6"],
  ["poin-tanpa-tanda", "tests/fixtures/poin-tanpa-tanda/ain.yaml: Poin ke-1: tulis terjemahan_ai: true kalau poin ini hasil terjemahan AI, false kalau bukan (ADR 0001)"],
  ["video-menit-sama", "tests/fixtures/video-menit-sama/ain.yaml: Video: menit_awal harus lebih kecil dari menit_akhir (format m:ss)"],
  ["sumber-menit-terbalik", "tests/fixtures/sumber-menit-terbalik/ain.yaml: Sumber ke-1: menit_awal harus lebih kecil dari menit_akhir (format m:ss)"],
  [
    "tulisan-latin",
    "tests/fixtures/tulisan-latin/ain.yaml: huruf mengandung huruf latin, harus huruf Arab saja (ADR 0002)\n" +
      "tests/fixtures/tulisan-latin/ain.yaml: Latihan ke-2 mengandung huruf latin, harus huruf Arab saja (ADR 0002)",
  ],
  ["ayat-tanpa-rujukan-arti", "tests/fixtures/ayat-tanpa-rujukan-arti/ain.yaml: Latihan ke-3 belum lengkap: rujukan, arti belum diisi"],
  ["rujukan-salah", "tests/fixtures/rujukan-salah/ain.yaml: Latihan ke-3: rujukan harus surat:ayat, misalnya 1:5 atau 2:1-5"],
  ["latihan-jenis-salah", "tests/fixtures/latihan-jenis-salah/ain.yaml: Latihan ke-3: jenis harus huruf, kata, atau ayat"],
  ["latihan-bukan-daftar", "tests/fixtures/latihan-bukan-daftar/ain.yaml: Latihan harus berupa daftar, minimal satu item"],
  ["id-ganda", "tests/fixtures/id-ganda/b.yaml: Jalur membaca-al-quran sudah punya Pelajaran dengan id ain di tests/fixtures/id-ganda/a.yaml"],
  [
    "pelajaran-tidak-lengkap",
    "tests/fixtures/pelajaran-tidak-lengkap/ain.yaml: Pelajaran belum lengkap: judul belum diisi\n" +
      "tests/fixtures/pelajaran-tidak-lengkap/ain.yaml: Poin ke-1 belum lengkap: teks belum diisi\n" +
      "tests/fixtures/pelajaran-tidak-lengkap/ain.yaml: Latihan ke-1 belum lengkap: arab belum diisi",
  ],
])("Pelajaran %s ditolak", (fixture, pesan) => {
  expect(periksa(`tests/fixtures/${fixture}`)).toEqual({ status: 1, stdout: "", stderr: `${pesan}\n` });
});

test("judul berupa daftar ditolak", () => {
  expect(periksaIsi((p) => { p.judul = ["Ain"]; }).status).toBe(1);
});

test("detik 4:99 ditolak", () => {
  expect(periksaIsi((p) => { p.video.menit_awal = "4:99"; }).status).toBe(1);
  expect(detik("4:99")).toBeNaN();
  expect(detik("4:30")).toBe(270);
});

test("YAML yang rusak ditolak dengan menyebut nama filenya", () => {
  expect(periksa("tests/fixtures/yaml-rusak")).toMatchObject({
    status: 1,
    stdout: "",
    stderr: expect.stringMatching(/^tests\/fixtures\/yaml-rusak\/ain\.yaml: YAML tidak bisa dibaca: /),
  });
});

const kitab = { id: "tuhfah", jenis: "kitab", ustadz: "Sulaiman al-Jamzuri", judul: "Tuhfatul Athfal", halaman: "3" };
const ayat = (p: any) => p.latihan.find((x: any) => x.jenis === "ayat");

test("Sumber boleh lebih dari satu, dan poin boleh menunjuk id Sumber", () => {
  expect(
    periksaIsi((p) => {
      p.sumber.push(kitab);
      p.poin[0].sumber = ["utama", "tuhfah"];
    }),
  ).toMatchObject({ status: 0, stderr: "" });
});

test.each([
  ["sumber format lama (bukan daftar)", (p: any) => (p.sumber = p.sumber[0]), "Sumber harus berupa daftar, minimal satu item"],
  ["id Sumber ganda", (p: any) => p.sumber.push({ ...kitab, id: "utama" }), "Sumber ke-2: id utama sudah dipakai sumber lain"],
  ["Sumber tanpa id", (p: any) => delete p.sumber[0].id, "Sumber ke-1 belum lengkap: id belum diisi"],
  ["poin menunjuk Sumber yang tidak ada", (p: any) => (p.poin[0].sumber = ["entah"]), "Poin ke-1: sumber entah tidak ada di daftar Sumber"],
  ["sumber poin bukan daftar", (p: any) => (p.poin[0].sumber = "utama"), "Poin ke-1: sumber harus berupa daftar id, misalnya [utama]"],
  ["status verifikasi tidak dikenal", (p: any) => (p.poin[0].verifikasi = { status: "ragu", catatan: "x" }), "Poin ke-1: verifikasi.status harus belum_didengar atau transkrip_tidak_sepakat"],
  ["verifikasi tanpa catatan", (p: any) => (p.poin[0].verifikasi = { status: "belum_didengar" }), "Poin ke-1 verifikasi belum lengkap: catatan belum diisi"],
  ["arti ayat tanpa tanda AI", (p: any) => delete ayat(p).arti_terjemahan_ai, "Latihan ke-3: tulis arti_terjemahan_ai: true kalau arti ini hasil terjemahan AI, false kalau bukan (ADR 0001)"],
  ["ayat yang ditambah kata", (p: any) => (ayat(p).arab += " خَالِدًا"), "Latihan ke-3: teks ayat tidak sama persis dengan Tanzil 1:5"],
  ["ayat dengan rujukan keliru", (p: any) => (ayat(p).rujukan = "1:6"), "Latihan ke-3: teks ayat tidak sama persis dengan Tanzil 1:6"],
  ["rujukan ayat yang tidak ada", (p: any) => (ayat(p).rujukan = "1:8"), "Latihan ke-3: teks ayat tidak sama persis dengan Tanzil 1:8"],
  ["potongan kata, bukan kata utuh", (p: any) => (ayat(p).arab = "يَّاكَ"), "Latihan ke-3: teks ayat tidak sama persis dengan Tanzil 1:5"],
  // NFC menaruh fathah sebelum syaddah, Tanzil sebaliknya: teks hasil normalisasi harus ketahuan.
  ["ayat yang dinormalisasi NFC", (p: any) => (ayat(p).arab = ayat(p).arab.normalize("NFC")), "Latihan ke-3: teks ayat tidak sama persis dengan Tanzil 1:5"],
  ["kata yang tidak ada di Tanzil", (p: any) => (p.latihan[1].arab = "عِلْمُونَ"), "Latihan ke-2: kata عِلْمُونَ tidak ada persis di teks Tanzil"],
])("Pelajaran dengan %s ditolak", (_, ubah, pesan) => {
  expect(periksaIsi(ubah)).toEqual(ditolak(pesan));
});

test("Ayat boleh potongan kata utuh atau rentang beberapa ayat", () => {
  // Diambil dari file Tanzil, bukan diketik: harakat ketikan tangan sering beda urutan.
  const tanzil = readFileSync("data/tanzil/uthmani.txt", "utf8").split("\n");
  const [a5, a6] = ["1|5|", "1|6|"].map((awal) => tanzil.find((b) => b.startsWith(awal))!.slice(4).split(" "));
  expect(periksaIsi((p) => (ayat(p).arab = a5.slice(2).join(" ")))).toMatchObject({ status: 0, stderr: "" });
  expect(
    periksaIsi((p) => {
      ayat(p).arab = [a5.at(-1), a6[0]].join(" ");
      ayat(p).rujukan = "1:5-6";
    }),
  ).toMatchObject({ status: 0, stderr: "" });
});

test("Poin yang belum didengar tetap lolos, dengan peringatan untuk Peninjau", () => {
  expect(periksaIsi((p) => (p.poin[1].verifikasi = { status: "belum_didengar", catatan: "Menit 0:25 belum didengar" }))).toEqual({
    status: 0,
    stdout: "1 file Pelajaran lolos pemeriksaan\n",
    stderr: "Peringatan: ain.yaml: Poin ke-2 belum_didengar: Menit 0:25 belum didengar\n",
  });
});

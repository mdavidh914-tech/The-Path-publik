import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { parse, stringify } from "yaml";

function periksa(ubah: (isi: any) => void) {
  const folder = mkdtempSync(join(tmpdir(), "ucapan-"));
  cpSync("terjemahan-ucapan", folder, { recursive: true });
  const isi = { video: "2LRv-JVSQzQ", potongan: [{ mulai: 4, selesai: 67, teks: "Huruf ع keluar dari pertengahan tenggorokan." }] };
  ubah(isi);
  writeFileSync(join(folder, "2LRv-JVSQzQ.yaml"), stringify(isi));
  try {
    return spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", "pelajaran", folder], { encoding: "utf8" });
  } finally {
    rmSync(folder, { recursive: true });
  }
}

test("pemeriksa menolak celah cakupan, termasuk awal dan akhir rentang pelajaran", () => {
  for (const potongan of [
    [{ mulai: 6, selesai: 67, teks: "Awal hilang." }],
    [{ mulai: 4, selesai: 65, teks: "Akhir hilang." }],
    [{ mulai: 4, selesai: 20, teks: "Awal." }, { mulai: 22, selesai: 67, teks: "Akhir." }],
  ]) {
    const hasil = periksa((isi) => isi.potongan = potongan);
    expect(hasil.status).toBe(1);
    expect(hasil.stderr).toContain("celah cakupan");
  }
});

test("pemeriksa menolak ayat yang bukan teks Tanzil, termasuk normalisasi Unicode", () => {
  const benar = parse(readFileSync("pelajaran/membaca-al-quran/ain.yaml", "utf8")).latihan.find((x: any) => x.rujukan === "1:5").arab;
  for (const arab of ["إياك نعبد", benar.normalize("NFC")]) {
    const hasil = periksa((isi) => isi.potongan[0].ayat = { arab, rujukan: "1:5" });
    expect(hasil.status).toBe(1);
    expect(hasil.stderr).toContain("tidak sama persis dengan Tanzil");
  }
});

test("tanda perlu_dicek menjadi peringatan, bukan penghalang; diam sampai satu detik diterima", () => {
  const hasil = periksa((isi) => {
    isi.potongan = [{ mulai: 4.5, selesai: 30, teks: "Awal.", perlu_dicek: "Cocokkan bunyi dengan audio." }, { mulai: 31, selesai: 66.5, teks: "Akhir.", contoh_salah: true }];
  });
  expect(hasil.status).toBe(0);
  expect(hasil.stderr).toContain("perlu_dicek: Cocokkan bunyi dengan audio.");
});

test.each([
  ["waktu bukan angka", (p: any) => p.mulai = "4", "waktu harus angka"],
  ["durasi nol", (p: any) => p.selesai = 4, "waktu harus angka"],
  ["mulai negatif", (p: any) => p.mulai = -1, "waktu harus angka"],
  ["teks kosong", (p: any) => p.teks = " ", "teks Indonesia wajib"],
  ["contoh salah bukan boolean", (p: any) => p.contoh_salah = "ya", "contoh_salah harus boolean"],
  ["catatan kosong", (p: any) => p.perlu_dicek = " ", "perlu_dicek harus catatan"],
  ["ayat tanpa rujukan", (p: any) => p.ayat = { arab: "ع" }, "ayat wajib"],
])("format %s ditolak", (_, ubah, pesan) => {
  const hasil = periksa((isi) => ubah(isi.potongan[0]));
  expect(hasil.status).toBe(1);
  expect(hasil.stderr).toContain(pesan);
});

test.each([
  ["video tidak cocok dengan nama file", (isi: any) => isi.video = "contoh00000", "sama dengan nama file"],
  ["potongan kosong", (isi: any) => isi.potongan = [], "potongan harus berupa daftar"],
  ["potongan bukan daftar", (isi: any) => isi.potongan = {}, "potongan harus berupa daftar"],
  ["potongan null", (isi: any) => isi.potongan = [null], "waktu harus angka"],
])("file dengan %s ditolak", (_, ubah, pesan) => {
  const hasil = periksa(ubah);
  expect(hasil.status).toBe(1);
  expect(hasil.stderr).toContain(pesan);
});

test("data video ع lolos perintah pemeriksa dan mempertahankan arti Kemenag dari latihan", () => {
  const hasil = spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", "pelajaran/membaca-al-quran"], { encoding: "utf8" });
  expect(hasil.status).toBe(0);
  expect(hasil.stdout).toContain("28 file Pelajaran lolos pemeriksaan");
  expect(hasil.stderr).not.toContain("perlu_dicek"); // semua tanda sudah diperiksa guru
  const data = parse(readFileSync("terjemahan-ucapan/2LRv-JVSQzQ.yaml", "utf8"));
  const latihan = parse(readFileSync("pelajaran/membaca-al-quran/ain.yaml", "utf8")).latihan;
  for (const p of data.potongan.filter((p: any) => p.ayat)) {
    const sumber = latihan.find((l: any) => l.rujukan === p.ayat.rujukan);
    expect(sumber.arab).toContain(p.ayat.arab);
    expect(sumber.arti).toContain(p.teks);
  }
});

test("pemeriksa pelajaran menolak file terjemahan dengan potongan tumpang tindih", () => {
  const hasil = periksa((isi) => isi.potongan.push({ mulai: 60, selesai: 68, teks: "Penutup." }));
  expect(hasil.status).toBe(1);
  expect(hasil.stderr).toContain("tumpang tindih");
});

test("pemeriksa menolak file .yml meskipun file .yaml tersedia", () => {
  const folder = mkdtempSync(join(tmpdir(), "ucapan-yml-"));
  try {
    cpSync("tests/fixtures/terjemahan/contoh00000.yaml", join(folder, "contoh00000.yml"));
    cpSync("tests/fixtures/terjemahan/contoh00000.yaml", join(folder, "contoh00000.yaml"));
    const hasil = spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", "tests/fixtures/lolos", folder], { encoding: "utf8" });
    expect(hasil.status).toBe(1);
    expect(hasil.stderr).toContain(".yml");
  } finally { rmSync(folder, { recursive: true }); }
});

test("pemeriksa menolak video pelajaran tanpa file terjemahan", () => {
  const folder = mkdtempSync(join(tmpdir(), "ucapan-hilang-"));
  try {
    const hasil = spawnSync(process.execPath, ["scripts/periksa-pelajaran.ts", "pelajaran", folder], { encoding: "utf8" });
    expect(hasil.status).toBe(1);
    expect(hasil.stderr).toContain("2LRv-JVSQzQ");
    expect(hasil.stderr).toContain("tidak ada");
  } finally { rmSync(folder, { recursive: true }); }
});

import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { bacaPelajaran } from "../lib/pelajaran.ts";

// File CRLF tidak bisa jadi fixture di repo (.gitattributes mengubahnya ke LF), jadi ditulis ke folder sementara.
function versiDari(isi: string) {
  const folder = mkdtempSync(join(tmpdir(), "pelajaran-"));
  try {
    writeFileSync(join(folder, "ain.yaml"), isi);
    return bacaPelajaran(folder)[0]?.versi;
  } finally {
    rmSync(folder, { recursive: true });
  }
}

const VERSI_ID_AIN = "77ccdd9688914f339e0efed19208728a418c8c6a8be65fd24d92b5c5ede5a440"; // sha256 dari "id: ain\n"

test("versi Pelajaran adalah hash SHA-256 isi filenya", () => {
  expect(versiDari("id: ain\n")).toBe(VERSI_ID_AIN);
});

test("akhir baris CRLF dari checkout Windows tidak mengubah versi", () => {
  expect(versiDari("id: ain\r\n")).toBe(VERSI_ID_AIN);
});

test("isi yang berubah satu huruf menghasilkan versi lain", () => {
  expect(versiDari("id: aim\n")).not.toBe(VERSI_ID_AIN);
});

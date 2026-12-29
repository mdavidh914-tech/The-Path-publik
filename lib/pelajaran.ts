import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { parse } from "yaml";

export function bacaPelajaran(folder: string) {
  return readdirSync(folder, { recursive: true, encoding: "utf8" })
    .map((nama) => join(folder, nama).replaceAll(sep, "/")) // pemisah "/" sebelum sort, supaya urutan sama di semua OS
    .filter((file) => /\.ya?ml$/.test(file))
    .sort()
    .map((file) => {
      const isi = readFileSync(file, "utf8").replaceAll("\r\n", "\n"); // checkout Windows (CRLF) tidak boleh mengubah versi
      const versi = createHash("sha256").update(isi).digest("hex");
      try {
        return { file, versi, pelajaran: parse(isi) };
      } catch (e) {
        throw new Error(`${file}: YAML tidak bisa dibaca: ${(e as Error).message}`);
      }
    });
}

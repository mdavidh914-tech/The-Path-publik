import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

function berkas(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const path = join(folder, item.name);
    return item.isDirectory() ? berkas(path) : /\.(css|tsx)$/.test(path) ? [path] : [];
  });
}

test("warna dan keluarga huruf aplikasi hanya didefinisikan di tokens.css", () => {
  const pelanggaran = berkas("app").filter((path) => !path.endsWith("tokens.css")).flatMap((path) => {
    const teks = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(?:font-family|fontFamily)\s*:\s*["']?var\([^)]*\)["']?/g, "");
    const literal = teks.match(/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\s*\(|(?:font-family|fontFamily)\s*:\s*(?!var\(|["']?var\()[^;}\n]+|["'](?:Vollkorn|Hanken Grotesk|Atkinson[^"']*|Inter|Scheherazade New|Georgia)["']|\b(?:system-ui|sans-serif|serif)\b/gi);
    return literal ? [`${path}: ${literal.join(", ")}`] : [];
  });
  expect(pelanggaran).toEqual([]);
});

test("setiap kelas di CSS dipakai di halaman", () => {
  const kode = berkas("app").filter((path) => path.endsWith(".tsx")).map((path) => readFileSync(path, "utf8")).join();
  const css = berkas("app").filter((path) => path.endsWith(".css")).map((path) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")).join();
  const kelas = new Set([...css.matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1]));
  expect([...kelas].filter((k) => !new RegExp(`(?<![\\w-])${k}(?![\\w-])`).test(kode))).toEqual([]);
});

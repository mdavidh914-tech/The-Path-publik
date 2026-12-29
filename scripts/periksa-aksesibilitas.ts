// Memeriksa situs hasil build dengan axe-core di Chrome. Jalankan `npm run build` dulu.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const port = "3178";
const situs = `http://127.0.0.1:${port}`;
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port], { stdio: ["ignore", "ignore", "inherit"] });
// CHROME: alamat Chrome atau Chromium di komputer yang tidak memasang Google Chrome.
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" });
const masalah = new Set<string>();
let layar = 0;

try {
  for (let i = 0; !(await fetch(situs).catch(() => null))?.ok; i++) {
    if (i === 60 || server.exitCode !== null) throw new Error("Server tidak menyala. Sudah `npm run build`?");
    await new Promise((r) => setTimeout(r, 500));
  }
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route(/youtube|ytimg/, (r) => r.abort());
    const periksa = async (nama: string) => {
      layar++;
      const temuan = await page.evaluate(async () => {
        const { violations } = await (window as unknown as { axe: typeof import("axe-core") }).axe.run();
        return violations.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(" ")} (${v.help})`));
      });
      for (const t of temuan) masalah.add(`${width}px ${nama} ${t}`);
    };
    for (const alamat of ["/", "/pelajaran", "/pelajaran/salat", "/tidak-ada", "/pelajaran/membaca-al-quran/ain", "/pelajaran/salat/wudu"]) {
      await page.goto(situs + alamat);
      await page.addScriptTag({ path: axe });
      await periksa(alamat);
      // Halaman pemutar: periksa setiap langkahnya sampai selesai.
      const maju = page.getByRole("button", { name: "Berikutnya", exact: true });
      while (await maju.count() && await maju.isEnabled()) {
        await maju.click();
        // Pilih satu jawaban supaya layar umpan baliknya ikut diperiksa.
        const pilihan = page.getByRole("radio").first();
        if (await pilihan.count()) await pilihan.check();
        await periksa(`${alamat} pemutar`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}

for (const m of masalah) console.error(m);
console.log(`${layar} layar diperiksa, ${masalah.size} masalah aksesibilitas`);
process.exitCode = masalah.size ? 1 : 0;

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import type { Bahasa } from "./bahasa.ts";
import { bacaUcapanInggris, keInggris } from "./inggris.ts";
import type { TerjemahanUcapan } from "./terjemahan-ucapan.ts";

export function bacaTerjemahanUcapan(video: string | undefined, bahasa: Bahasa = "id"): TerjemahanUcapan | undefined {
  if (!video || !/^[\w-]{11}$/.test(video)) return undefined;
  try {
    const isi = parse(readFileSync(join("terjemahan-ucapan", `${video}.yaml`), "utf8"));
    if (bahasa === "id") return isi;
    const inggris = bacaUcapanInggris(video);
    return inggris && keInggris(isi, inggris);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw e;
  }
}

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import type { TerjemahanUcapan } from "./terjemahan-ucapan.ts";

export function bacaTerjemahanUcapan(video: string | undefined): TerjemahanUcapan | undefined {
  if (!video || !/^[\w-]{11}$/.test(video)) return undefined;
  try {
    return parse(readFileSync(join("terjemahan-ucapan", `${video}.yaml`), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw e;
  }
}

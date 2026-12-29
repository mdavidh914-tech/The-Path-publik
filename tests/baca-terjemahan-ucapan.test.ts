import { expect, test } from "vitest";
import { bacaTerjemahanUcapan } from "../lib/baca-terjemahan-ucapan.ts";

test("membaca terjemahan per video dan mengabaikan video tanpa berkas", () => {
  expect(bacaTerjemahanUcapan("2LRv-JVSQzQ")?.video).toBe("2LRv-JVSQzQ");
  expect(bacaTerjemahanUcapan("00000000000")).toBeUndefined();
  expect(bacaTerjemahanUcapan(undefined)).toBeUndefined();
  expect(bacaTerjemahanUcapan("../package")).toBeUndefined();
});

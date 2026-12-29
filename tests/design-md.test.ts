import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { parse } from "yaml";

const css = readFileSync("app/tokens.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const token = (awalan: string) => Object.fromEntries([...css.matchAll(new RegExp(`--${awalan}-([\\w-]+):\\s*([^;]+);`, "g"))].map((m) => [m[1], m[2]]));

test("nilai di DESIGN.md sama dengan tokens.css", () => {
  const desain = parse(readFileSync("DESIGN.md", "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)![1]);
  const { primary, ...warna } = desain.colors;
  const { transparent: _, ...warnaCss } = token("color");
  expect(warna).toEqual(warnaCss);
  expect(primary).toBe(warna.accent);
  expect(desain.spacing).toEqual(token("space"));
  expect(desain.rounded).toEqual(token("radius"));
});

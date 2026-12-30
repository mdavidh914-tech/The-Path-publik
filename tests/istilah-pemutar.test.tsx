import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { PenjelasanIstilah } from "../app/istilah.tsx";
import { istilahDalam } from "../lib/istilah.ts";

test("Arti sifat tajwid dijelaskan dengan bahasa Indonesia sederhana", () => {
  const html = renderToStaticMarkup(<PenjelasanIstilah istilah={istilahDalam("Huruf ini memiliki jahr dan syiddah.")} />);
  expect(html).toContain("Tertahannya aliran napas");
  expect(html).toContain("tidak berarti membesarkan suara");
  expect(html).toContain("Tertahannya aliran suara ketika makhraj tertutup");
});

test("Istilah berimbuhan dikenali tanpa mencocokkan bagian kata lain", () => {
  const html = renderToStaticMarkup(<PenjelasanIstilah istilah={istilahDalam("Bertasydid dan berqalqalah.")} />);
  expect(html).toContain("Tanda penggandaan huruf");
  expect(html).toContain("Pantulan bunyi");
  expect(istilahDalam("Makhrajnya dan infitahnya").map(([kata]) => kata)).toEqual(["makhraj", "infitah"]);
  expect(istilahDalam("dimad termad pemadaman madrasah bertasydidnya").map(([kata]) => kata)).toEqual(["mad"]);
});

test("Istilah dikenali sebagai kata utuh, tanpa mengulang definisi varian apostrof", () => {
  expect(istilahDalam("Isti’la dan isti'la").length).toBe(1);
  expect(istilahDalam("pemadaman")).toEqual([]);
  expect(istilahDalam("Jahr").map(([kata]) => kata)).toEqual(["jahr"]);
});

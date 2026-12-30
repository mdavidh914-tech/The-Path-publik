// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { parse } from "yaml";
import type { IsiAmalan } from "../lib/amalan.ts";
import { pelajaranTerbit } from "../lib/terbit.ts";
import { PemutarAmalan } from "../app/pemutar/pemutar-amalan.tsx";

const wudu = parse(readFileSync("pelajaran/salat/wudu.yaml", "utf8")) as IsiAmalan;

function bagianAktif(wadah: HTMLElement) {
  const pilih = wadah.querySelector("select")!;
  return pilih.options[pilih.selectedIndex].textContent!;
}

async function pasang(isi: IsiAmalan, slide = "") {
  history.replaceState(null, "", `/${slide}`);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const wadah = document.createElement("div");
  const root = createRoot(wadah);
  await act(async () => root.render(<PemutarAmalan isi={isi} akhir={<p>Akhir uji</p>} />));
  const tombol = (teks: string) => [...wadah.querySelectorAll("button")].find((b) => b.textContent === teks)!;
  return { wadah, root, maju: () => tombol("Berikutnya"), mundur: () => tombol("Sebelumnya") };
}

test("urutan layar amalan sesuai data dan semua teks Arab tampil persis seperti di YAML", async () => {
  const { wadah, root, maju } = await pasang(wudu);
  const urutanBagian: string[] = [];
  const arabTampil: string[] = [];

  for (;;) {
    const aktif = bagianAktif(wadah);
    if (aktif !== urutanBagian.at(-1)) urutanBagian.push(aktif);

    for (const p of wadah.querySelectorAll('.dalil p[lang="ar"][dir="rtl"]')) {
      arabTampil.push(p.textContent ?? "");
    }

    if (maju().disabled) break;
    await act(async () => maju().click());
  }

  expect(urutanBagian).toEqual([
    "Pembuka",
    "Langkah",
    "Urutan",
    "Sunah",
    "Mazhab",
    "Latihan",
    "Video",
    "Selesai",
  ]);

  const arabDiharapkan = [
    ...wudu.pembuka.dalil.map((d) => d.arab),
    ...wudu.langkah.flatMap((l) => (l.dalil ?? []).map((d) => d.arab)),
    ...(wudu.urutan_langkah?.dalil.map((d) => d.arab) ?? []),
  ];
  expect(arabTampil).toEqual(arabDiharapkan);

  await act(async () => root.unmount());
});

test("bagian opsional yang kosong dilewati dari urutan layar", async () => {
  const ringkas: IsiAmalan = {
    ...wudu,
    sumber: wudu.sumber.filter((s) => s.jenis !== "video"),
    langkah: wudu.langkah.slice(0, 1),
    urutan_langkah: undefined,
    sunah: undefined,
    mazhab: undefined,
    latihan: [],
  };
  const { wadah, root, maju } = await pasang(ringkas);
  const urutanBagian: string[] = [];
  for (;;) {
    if (bagianAktif(wadah) !== urutanBagian.at(-1)) urutanBagian.push(bagianAktif(wadah));
    if (maju().disabled) break;
    await act(async () => maju().click());
  }
  expect(urutanBagian).toEqual(["Pembuka", "Langkah", "Selesai"]);
  await act(async () => root.unmount());
});

test("latihan menampilkan penjelasan untuk jawaban tepat dan belum tepat, tanpa skor atau tanda seru", async () => {
  const { wadah, root, maju } = await pasang(wudu);
  // Maju sampai layar Latihan pertama.
  while (bagianAktif(wadah) !== "Latihan") {
    await act(async () => maju().click());
  }

  const soal = wudu.latihan[0];
  const opsi = () => [...wadah.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  expect(opsi()).toHaveLength(soal.pilihan.length);

  // Pilih jawaban salah dulu (jawaban dihitung dari 1).
  const indeksSalah = soal.jawaban === 1 ? 1 : 0;
  await act(async () => { opsi()[indeksSalah].click(); });
  const umpanSalah = wadah.querySelector(".umpan-balik");
  expect(umpanSalah?.textContent).toContain("Belum tepat");
  expect(umpanSalah?.textContent).toContain(soal.penjelasan);
  expect(umpanSalah?.querySelector("svg")).not.toBeNull();
  expect(umpanSalah?.textContent).not.toContain("!");

  // Pilih ulang ke jawaban benar.
  await act(async () => { opsi()[soal.jawaban - 1].click(); });
  const umpanBenar = wadah.querySelector(".umpan-balik");
  expect(umpanBenar?.textContent).toContain("Jawaban tepat");
  expect(umpanBenar?.textContent).toContain(soal.penjelasan);
  expect(umpanBenar?.querySelector("svg")).not.toBeNull();
  expect(umpanBenar?.textContent).not.toContain("!");

  // Bisa lanjut ke layar berikutnya tanpa terhalang.
  expect(maju().disabled).toBe(false);
  await act(async () => root.unmount());
});

test("layar mazhab memuat keempat mazhab beserta pengantar, catatan, dan sumber", async () => {
  const { wadah, root, maju } = await pasang(wudu);
  while (bagianAktif(wadah) !== "Mazhab") {
    await act(async () => maju().click());
  }

  let teks = "";
  const isiTabel: (string | null)[][] = [];
  while (bagianAktif(wadah) === "Mazhab") {
    teks += wadah.textContent;
    isiTabel.push(...[...wadah.querySelectorAll(".tabel-mazhab tbody tr")].map((tr) => [...tr.children].map((sel) => sel.textContent)));
    await act(async () => maju().click());
  }
  for (const nama of ["Bagian", "Hanafi", "Maliki", "Syafi'i", "Hanbali", "Halaman"]) {
    expect(teks).toContain(nama);
  }
  expect(teks).toContain(wudu.mazhab!.pengantar);
  expect(teks).toContain(wudu.mazhab!.sumber);
  for (const c of wudu.mazhab!.catatan) {
    expect(teks).toContain(c);
  }
  expect(isiTabel).toEqual(wudu.mazhab!.baris.map((b) => [b.bagian, b.hanafi, b.maliki, b.syafii, b.hanbali, b.halaman]));

  await act(async () => root.unmount());
});

test("pemutar amalan menawarkan layar penuh dan tombol navigasi standar", () => {
  const html = renderToStaticMarkup(<PemutarAmalan isi={wudu} />);
  expect(html).toContain("Layar penuh");
  expect(html).toContain("Sebelumnya");
  expect(html).toContain("Berikutnya");
});

test("semua teks, catatan, dan gambar tampil di salah satu slide", async () => {
  const { wadah, root, maju } = await pasang(wudu);
  let teks = "";
  const gambar: (string | null)[] = [];
  for (;;) {
    teks += wadah.textContent;
    gambar.push(...[...wadah.querySelectorAll("img")].map((g) => g.getAttribute("src")));
    if (maju().disabled) break;
    await act(async () => maju().click());
  }
  for (const l of wudu.langkah) for (const t of [l.judul, l.teks, ...(l.catatan?.split("\n") ?? []), ...(l.gambar ?? []).flatMap((g) => g.keterangan ?? [])]) expect(teks).toContain(t);
  for (const s of wudu.sunah!) for (const t of [s.judul, s.teks, s.sumber]) expect(teks).toContain(t);
  expect(gambar).toEqual(wudu.langkah.flatMap((l) => (l.gambar ?? []).map((g) => g.berkas)));
  await act(async () => root.unmount());
});

test("remote presentasi memindah slide, dan pilihan bagian melompat", async () => {
  const { wadah, root } = await pasang(wudu);
  document.body.append(wadah);
  const nomor = () => wadah.querySelector(".nomor-slide")!.textContent!.split("/")[0];
  const isi = wadah.querySelector<HTMLElement>(".isi")!;
  const tekan = async (key: string, target: HTMLElement = isi) => {
    const e = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    await act(async () => { target.dispatchEvent(e); });
    return e.defaultPrevented;
  };
  await tekan("PageDown"); await tekan("ArrowRight");
  expect(nomor()).toBe("3");
  await tekan("PageUp");
  expect(nomor()).toBe("2");
  // Di luar pemutar, tombolnya tetap milik halaman sampai layar penuh dibuka.
  expect(await tekan("PageDown", document.body)).toBe(false);
  expect(nomor()).toBe("2");
  await act(async () => [...wadah.querySelectorAll("button")].find((b) => b.textContent === "Layar penuh")!.click());
  await tekan("PageDown", document.body);
  expect(nomor()).toBe("3");
  expect(await tekan("F5", document.body)).toBe(true);
  // Slide yang lebih tinggi dari layar digulir dulu.
  Object.defineProperty(isi, "scrollHeight", { value: 900, configurable: true });
  const gulir = vi.spyOn(isi, "scrollBy").mockImplementation(() => {});
  await tekan("PageDown");
  expect(gulir).toHaveBeenCalledOnce();
  expect(nomor()).toBe("3");

  const pilih = wadah.querySelector("select")!;
  await act(async () => { pilih.value = [...pilih.options].find((o) => o.textContent === "Mazhab")!.value; pilih.dispatchEvent(new Event("change", { bubbles: true })); });
  expect(bagianAktif(wadah)).toBe("Mazhab");
  await act(async () => root.unmount());
  wadah.remove();
});

test("nomor slide di alamat membuka slide yang sama, jadi ganti bahasa tidak mengulang dari awal", async () => {
  const { wadah, root, maju } = await pasang(wudu, "#5");
  expect(wadah.querySelector(".nomor-slide")!.textContent).toMatch(/^5\//);
  await act(async () => maju().click());
  expect(location.hash).toBe("#6");
  await act(async () => root.unmount());
});

test("versi Inggris wudu punya jumlah slide yang sama", async () => {
  const jumlah = (html: string) => html.match(/class="nomor-slide">1\/(\d+)/)![1];
  const inggris = pelajaranTerbit("en").find((p) => p.id === "wudu")!.isi;
  const html = renderToStaticMarkup(<PemutarAmalan bahasa="en" isi={inggris} />);
  expect(jumlah(html)).toBe(jumlah(renderToStaticMarkup(<PemutarAmalan isi={wudu} />)));
  expect(html).toContain(">Next<");
  expect(inggris.langkah[4].gambar.map((g: { berkas: string }) => g.berkas)).toEqual(["/gambar/wudu/5a.webp", "/gambar/wudu/5b-en.webp"]);
});

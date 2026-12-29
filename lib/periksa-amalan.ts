import { existsSync } from "node:fs";
import { basename, dirname } from "node:path";
import { cocokDenganTanzil, type Tanzil } from "./tanzil.ts";
import { idYoutube } from "./youtube.ts";

export function periksaAmalan(p: any, file: string, tanzil: Tanzil | undefined, lapor: (pesan: string) => void, peringatkan: (pesan: string) => void) {
  const objek = (o: any, bagian: string, wajib: string[], opsional: string[] = []) => {
    if (!o || typeof o !== "object" || Array.isArray(o)) { lapor(`${bagian}: harus berupa objek`); return false; }
    for (const k of Object.keys(o)) if (![...wajib, ...opsional].includes(k)) lapor(`${bagian}: kunci ${k} tidak dikenal, hapus atau perbaiki`);
    for (const k of wajib) if (!(k in o) || o[k] == null) lapor(`${bagian}: ${k} wajib diisi`);
    return true;
  };
  const teks = (o: any, k: string, bagian: string) => {
    if (typeof o?.[k] !== "string" || !o[k].trim()) lapor(`${bagian}: ${k} harus berupa teks yang tidak kosong`);
  };
  const daftar = (v: any, bagian: string, min: number) => {
    if (!Array.isArray(v) || v.length < min) { lapor(`${bagian}: harus berupa daftar, minimal ${min} item`); return []; }
    return v;
  };
  const url = (o: any, bagian: string) => {
    try { if (typeof o?.url !== "string" || new URL(o.url).protocol !== "https:") throw new Error(); }
    catch { lapor(`${bagian}: url harus berupa tautan https`); }
  };
  const dalil = (v: any, bagian: string) => daftar(v, `${bagian} dalil`, 1).forEach((d: any, i: number) => {
    const b = `${bagian} dalil ${i + 1}`;
    if (!objek(d, b, ["jenis", "arab", "arti", "sumber", "url"], ["rujukan", "perlu_dicek"])) return;
    for (const k of ["jenis", "arab", "arti", "sumber", "url"]) teks(d, k, b);
    url(d, b);
    if (typeof d.arab === "string" && !/\p{Script=Arabic}/u.test(d.arab)) lapor(`${b}: arab harus mengandung huruf Arab`);
    if (typeof d.arab === "string" && /[A-Za-z]/.test(d.arab)) lapor(`${b}: arab tidak boleh berisi huruf Latin`);
    if (d.jenis === "ayat") {
      teks(d, "rujukan", b);
      if (typeof d.rujukan === "string" && !/^\d+:\d+(-\d+)?$/.test(d.rujukan)) lapor(`${b}: rujukan harus surat:ayat`);
      else if (typeof d.rujukan === "string" && d.rujukan.includes("-") && Number(d.rujukan.split(":")[1].split("-")[1]) < Number(d.rujukan.split(":")[1].split("-")[0])) lapor(`${b}: rentang rujukan harus berurutan`);
      else if (tanzil && typeof d.arab === "string" && typeof d.rujukan === "string" && d.rujukan && !cocokDenganTanzil(d.arab, d.rujukan, tanzil)) lapor(`${b}: teks ayat tidak sama persis dengan Tanzil ${d.rujukan}`);
    } else if (d.jenis === "hadis") {
      if ("rujukan" in d) lapor(`${b}: hadis tidak boleh memiliki rujukan`);
    } else lapor(`${b}: jenis harus ayat atau hadis`);
    if ("perlu_dicek" in d) {
      if (typeof d.perlu_dicek !== "string" || !d.perlu_dicek.trim()) lapor(`${b}: perlu_dicek harus catatan yang tidak kosong`);
      else peringatkan(`${b} perlu_dicek: ${d.perlu_dicek}`);
    }
  });
  const bebasHtml = (v: any, lokasi: string) => {
    if (typeof v === "string" && /<\/?[a-zA-Z][^>]*>/.test(v)) lapor(`${lokasi}: hapus tag HTML`);
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) bebasHtml(x, `${lokasi} ${k}`);
  };
  if (!objek(p, "Pelajaran", ["jenis", "jalur", "urutan", "id", "judul", "ringkasan", "sumber", "pembuka", "langkah", "latihan"], ["urutan_langkah", "sunah", "mazhab"])) return;
  bebasHtml(p, "Pelajaran");
  for (const k of ["jalur", "id", "judul", "ringkasan"]) teks(p, k, "Pelajaran");
  if (!Number.isInteger(p.urutan) || p.urutan < 1) lapor("Pelajaran: urutan harus bilangan bulat positif");
  if (basename(file).replace(/\.ya?ml$/, "") !== p.id || basename(dirname(file)) !== p.jalur) lapor("Pelajaran: nama file dan folder harus sesuai id dan jalur");
  for (const [i, s] of (Array.isArray(p.sumber) ? p.sumber : []).entries()) {
    const b = `Sumber ke-${i + 1}`;
    if (objek(s, b, ["id", "jenis", "ustadz", "judul"], ["halaman", "url", "menit_awal", "menit_akhir", "keterangan"]) && s.keterangan !== undefined) teks(s, "keterangan", b);
    if (s?.jenis === "video") { if (!idYoutube(s.url)) lapor(`${b}: url video harus tautan YouTube https yang sah`); }
    else if (s?.url !== undefined) url(s, b);
  }
  const bagianDalil = (o: any, b: string) => {
    if (objek(o, b, ["teks", "dalil"])) { teks(o, "teks", b); dalil(o.dalil, b); }
  };
  bagianDalil(p.pembuka, "Pembuka");
  if (p.urutan_langkah !== undefined) bagianDalil(p.urutan_langkah, "Urutan langkah");
  daftar(p.langkah, "Langkah", 2).forEach((x: any, i: number) => {
    const b = `Langkah ${i + 1}`;
    if (!objek(x, b, ["judul", "teks"], ["gambar", "catatan", "dalil"])) return;
    for (const k of ["judul", "teks"]) teks(x, k, b);
    if (x.catatan !== undefined) teks(x, "catatan", b);
    if (x.gambar !== undefined) daftar(x.gambar, `${b} gambar`, 1).forEach((g: any, j: number) => {
      const bg = `${b} gambar ${j + 1}`;
      if (!objek(g, bg, ["berkas", "alt"], ["keterangan"])) return;
      for (const k of ["berkas", "alt"]) teks(g, k, bg);
      if (g.keterangan !== undefined) teks(g, "keterangan", bg);
      if (!/^\/gambar\/[a-z0-9/-]+\.webp$/.test(g.berkas) || !existsSync(`public${g.berkas}`)) lapor(`${bg}: berkas harus WebP yang ada di public/gambar/`);
    });
    if (x.dalil !== undefined) dalil(x.dalil, b);
  });
  if (p.sunah !== undefined) daftar(p.sunah, "Sunah", 0).forEach((x: any, i: number) => {
    const b = `Sunah ${i + 1}`;
    if (!objek(x, b, ["judul", "teks", "sumber", "url"])) return;
    for (const k of ["judul", "teks", "sumber", "url"]) teks(x, k, b);
    url(x, b);
  });
  if (p.mazhab !== undefined && objek(p.mazhab, "Mazhab", ["pengantar", "sumber", "catatan", "baris"])) {
    for (const k of ["pengantar", "sumber"]) teks(p.mazhab, k, "Mazhab");
    daftar(p.mazhab.catatan, "Mazhab catatan", 0).forEach((x: any, i: number) => teks({ catatan: x }, "catatan", `Mazhab catatan ${i + 1}`));
    daftar(p.mazhab.baris, "Mazhab baris", 1).forEach((x: any, i: number) => {
      const b = `Mazhab baris ${i + 1}`, keys = ["bagian", "hanafi", "maliki", "syafii", "hanbali", "halaman"];
      if (objek(x, b, keys)) for (const k of keys) teks(x, k, b);
    });
  }
  daftar(p.latihan, "Latihan", 1).forEach((x: any, i: number) => {
    const b = `Latihan ${i + 1}`;
    if (!objek(x, b, ["tanya", "pilihan", "jawaban", "penjelasan"])) return;
    for (const k of ["tanya", "penjelasan"]) teks(x, k, b);
    const pilihan = daftar(x.pilihan, `${b} pilihan`, 2);
    if (pilihan.length > 4) lapor(`${b}: pilihan maksimal 4`);
    pilihan.forEach((v: any, j: number) => teks({ pilihan: v }, "pilihan", `${b} pilihan ${j + 1}`));
    if (new Set(pilihan.map((v: any) => String(v).trim())).size !== pilihan.length) lapor(`${b}: pilihan harus berbeda`);
    if (!Number.isInteger(x.jawaban) || x.jawaban < 1 || x.jawaban > pilihan.length) lapor(`${b}: jawaban harus nomor pilihan yang tersedia`);
  });
}

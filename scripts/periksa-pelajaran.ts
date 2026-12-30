import { existsSync } from "node:fs";
import { periksaAmalan } from "../lib/periksa-amalan.ts";
import { periksaTerjemahanUcapan } from "../lib/periksa-terjemahan-ucapan.ts";
import { bacaInggris, bacaUcapanInggris, istilahInggris, periksaInggris } from "../lib/inggris.ts";
import { bacaPelajaran } from "../lib/pelajaran.ts";
import { detik } from "../lib/detik.ts";
import { bacaTanzil, cocokDenganTanzil, type Tanzil } from "../lib/tanzil.ts";

const salah: string[] = [];
const peringatan: string[] = [];
let daftar: ReturnType<typeof bacaPelajaran> = [];
let tanzil: Tanzil | undefined;
try {
  daftar = bacaPelajaran(process.argv[2] ?? "pelajaran");
  tanzil = bacaTanzil();
} catch (e) {
  salah.push((e as Error).message); // YAML rusak, folder tidak ada, atau file Tanzil hilang/rusak
}
const dipakai = new Map<string, string>(); // "jalur/id" → file yang pertama memakainya
const latin = /[A-Za-z]/; // ADR 0002: contoh bacaan dan Latihan hanya huruf Arab
const statusVerifikasi = new Set(["belum_didengar", "transkrip_tidak_sepakat"]);

for (const { file, pelajaran } of daftar) {
  const p = pelajaran ?? {};
  const lapor = (pesan: string) => salah.push(`${file}: ${pesan}`);
  const lengkap = (bagian: string, o: any, kunci: string[]) => {
    const kurang = kunci.filter((k) => String(o?.[k] ?? "").trim() === "");
    if (kurang.length) lapor(`${bagian} belum lengkap: ${kurang.join(", ")} belum diisi`);
    for (const k of kunci) if (o?.[k] != null && !kurang.includes(k) && (k === "urutan" ? !Number.isFinite(o[k]) : k === "halaman" ? typeof o[k] !== "string" && !Number.isFinite(o[k]) : typeof o[k] !== "string")) lapor(`${bagian}: ${k} harus berupa ${k === "urutan" ? "angka" : "teks"}`);
    return !kurang.length;
  };
  const tipeOpsional = (bagian: string, o: any, kunci: string[]) => {
    for (const k of kunci) if (o?.[k] != null && typeof o[k] !== "string") lapor(`${bagian}: ${k} harus berupa teks`);
  };
  const urutMenit = (bagian: string, o: any) => {
    if (!(detik(o.menit_awal) < detik(o.menit_akhir))) lapor(`${bagian}: menit_awal harus lebih kecil dari menit_akhir (format m:ss)`);
  };

  if (p.jenis !== undefined && p.jenis !== "amalan") { lapor("jenis tidak dikenal; gunakan amalan atau hapus jenis untuk Pelajaran huruf"); continue; }
  if (p.jenis === "amalan") periksaAmalan(p, file, tanzil, lapor, (pesan) => peringatan.push(`${file}: ${pesan}`));
  else lengkap("Pelajaran", p, ["jalur", "urutan", "id", "judul", "huruf", "nama_huruf"]);
  const kunci = `${p.jalur}/${p.id}`;
  // jalur/id kosong sudah dilaporkan di atas, jadi tidak ikut dicek ganda
  if (p.jalur != null && p.id != null) {
    if (dipakai.has(kunci)) lapor(`Jalur ${p.jalur} sudah punya Pelajaran dengan id ${p.id} di ${dipakai.get(kunci)}`);
    else dipakai.set(kunci, file);
  }

  if (p.sumber == null) lapor("Sumber wajib ada (ADR 0001)");
  else if (!Array.isArray(p.sumber) || !p.sumber.length) lapor("Sumber harus berupa daftar, minimal satu item");
  const sumberIds = new Set<unknown>();
  (Array.isArray(p.sumber) ? p.sumber : []).forEach((s: any, i: number) => {
    const bagian = `Sumber ke-${i + 1}`;
    if (!lengkap(bagian, s, ["id"])) return;
    tipeOpsional(bagian, s, ["url", "menit_awal", "menit_akhir"].filter((k) => s.jenis !== "video"));
    if (sumberIds.has(s.id)) lapor(`${bagian}: id ${s.id} sudah dipakai sumber lain`);
    sumberIds.add(s.id);
    if (s.jenis !== "video" && s.jenis !== "kitab") lapor(`${bagian}: jenis harus video atau kitab (ADR 0001)`);
    else if (s.jenis === "kitab") lengkap(bagian, s, ["ustadz", "judul", "halaman"]);
    else if (lengkap(bagian, s, ["ustadz", "judul", "url", "menit_awal", "menit_akhir"])) urutMenit(bagian, s);
  });

  if (p.jenis === "amalan") continue;
  if (p.video && lengkap("Video", p.video, ["id", "menit_awal", "menit_akhir"])) urutMenit("Video", p.video);

  const poin = Array.isArray(p.poin) ? p.poin : [];
  if (poin.length < 3 || poin.length > 5) lapor(`Jumlah poin harus 3–5, sekarang ${poin.length}`);
  poin.forEach((x: any, i: number) => {
    lengkap(`Poin ke-${i + 1}`, x, ["teks"]);
    if (typeof x?.terjemahan_ai !== "boolean") lapor(`Poin ke-${i + 1}: tulis terjemahan_ai: true kalau poin ini hasil terjemahan AI, false kalau bukan (ADR 0001)`);
    // sumber per poin opsional: tanpa daftar ini poin bersandar pada semua Sumber Pelajaran
    if (x?.sumber != null && !Array.isArray(x.sumber)) lapor(`Poin ke-${i + 1}: sumber harus berupa daftar id, misalnya [utama]`);
    for (const id of Array.isArray(x?.sumber) ? x.sumber : []) if (!sumberIds.has(id)) lapor(`Poin ke-${i + 1}: sumber ${id} tidak ada di daftar Sumber`);
    if (x?.verifikasi != null) {
      if (!statusVerifikasi.has(x.verifikasi?.status)) lapor(`Poin ke-${i + 1}: verifikasi.status harus ${[...statusVerifikasi].join(" atau ")}`);
      // lolos dengan peringatan: Peninjau yang memutuskan saat meninjau
      else if (lengkap(`Poin ke-${i + 1} verifikasi`, x.verifikasi, ["catatan"])) peringatan.push(`${file}: Poin ke-${i + 1} ${x.verifikasi.status}: ${x.verifikasi.catatan}`);
    }
  });

  if (latin.test(String(p.huruf ?? ""))) lapor("huruf mengandung huruf latin, harus huruf Arab saja (ADR 0002)");
  const latihan = Array.isArray(p.latihan) ? p.latihan : [];
  if (!latihan.length) lapor("Latihan harus berupa daftar, minimal satu item"); // teks biasa akan lolos dari pemeriksaan huruf latin
  latihan.forEach((x: any, i: number) => {
    const bagian = `Latihan ke-${i + 1}`;
    if (!["huruf", "kata", "ayat"].includes(x?.jenis)) lapor(`${bagian}: jenis harus huruf, kata, atau ayat`);
    lengkap(bagian, x, ["arab", ...(x?.jenis === "ayat" ? ["rujukan", "arti"] : [])]);
    if (x?.jenis !== "ayat") tipeOpsional(bagian, x, ["rujukan", "arti"]);
    for (const k of ["arti_terjemahan_ai", "sumber_arti_belum_dicek"]) if (x?.[k] != null && typeof x[k] !== "boolean") lapor(`${bagian}: ${k} harus boolean`);
    if (x?.jenis === "ayat") {
      if (typeof x.arti_terjemahan_ai !== "boolean") lapor(`${bagian}: tulis arti_terjemahan_ai: true kalau arti ini hasil terjemahan AI, false kalau bukan (ADR 0001)`);
      if (x.rujukan != null && !/^\d+:\d+(-\d+)?$/.test(String(x.rujukan))) lapor(`${bagian}: rujukan harus surat:ayat, misalnya 1:5 atau 2:1-5`);
      else if (tanzil && x.rujukan && x.arab && !cocokDenganTanzil(String(x.arab), String(x.rujukan), tanzil)) lapor(`${bagian}: teks ayat tidak sama persis dengan Tanzil ${x.rujukan}`);
    }
    if (latin.test(String(x?.arab ?? ""))) lapor(`${bagian} mengandung huruf latin, harus huruf Arab saja (ADR 0002)`);
    else if (x?.jenis === "kata" && tanzil && x.arab && !tanzil.kata.has(String(x.arab))) lapor(`${bagian}: kata ${x.arab} tidak ada persis di teks Tanzil`);
  });
}

const folderTerjemahan = process.argv[3] ?? "terjemahan-ucapan";
try {
  if (tanzil) {
    const hasil = periksaTerjemahanUcapan(folderTerjemahan, daftar, tanzil);
    salah.push(...hasil.salah);
    peringatan.push(...hasil.peringatan);
  }
} catch (e) {
  salah.push(`${folderTerjemahan}: ${(e as Error).message}`);
}

// Versi Inggris hanya untuk isi situs yang sebenarnya, bukan folder uji.
if (!process.argv[2] && !salah.length) {
  let belum = 0;
  const bandingkan = (file: string, inggris: ReturnType<typeof bacaInggris>, asli: Parameters<typeof periksaInggris>[0]) => {
    if (inggris === undefined) belum++;
    else salah.push(...periksaInggris(asli, inggris).map((pesan) => `inggris, ${file}: ${pesan}`));
    return !!inggris;
  };
  for (const { file, versi, pelajaran } of daftar) {
    if (!bandingkan(file, bacaInggris(pelajaran.jalur, pelajaran.id), { versi, isi: pelajaran })) continue;
    const video = pelajaran.video?.id;
    if (video && existsSync(`${folderTerjemahan}/${video}.yaml`) && !bacaUcapanInggris(video)) salah.push(`inggris, ${file}: inggris/ucapan/${video}.yaml belum ada`);
    for (const p of pelajaran.poin ?? []) try { istilahInggris(p.teks); } catch (e) { salah.push(`inggris, ${file}: ${(e as Error).message}`); }
  }
  for (const { file, versi, pelajaran } of bacaPelajaran(folderTerjemahan)) bandingkan(file, bacaUcapanInggris(pelajaran.video), { versi, isi: pelajaran });
  if (belum) peringatan.push(`${belum} file belum punya versi Inggris`);
}

if (peringatan.length) console.error(peringatan.map((x) => `Peringatan: ${x}`).join("\n"));
if (salah.length) {
  console.error(salah.join("\n"));
  process.exitCode = 1;
} else console.log(`${daftar.length} file Pelajaran lolos pemeriksaan`);

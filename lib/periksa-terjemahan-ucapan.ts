import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { detik } from "./detik.ts";
import { parse } from "yaml";
import { cocokDenganTanzil, type Tanzil } from "./tanzil.ts";

export function periksaTerjemahanUcapan(folder: string, daftar: { pelajaran: any }[], tanzil: Tanzil) {
  const salah: string[] = [];
  const peringatan: string[] = [];
  const semuaFile = readdirSync(folder);
  for (const nama of semuaFile.filter((nama) => nama.endsWith(".yml"))) salah.push(`${join(folder, nama)}: gunakan ekstensi .yaml, bukan .yml`);
  const namaFile = semuaFile.filter((nama) => nama.endsWith(".yaml"));
  for (const { pelajaran: p } of daftar) {
    if (p?.video?.id && !namaFile.includes(`${p.video.id}.yaml`)) salah.push(`${p.jalur}/${p.id}: file terjemahan video ${p.video.id} tidak ada`);
  }
  for (const nama of namaFile) {
    const file = join(folder, nama);
    const lapor = (pesan: string) => salah.push(`${file}: ${pesan}`);
    let isi;
    try {
      isi = parse(readFileSync(file, "utf8"));
    } catch (e) {
      lapor(`YAML tidak bisa dibaca: ${(e as Error).message}`);
      continue;
    }
    if (!/^[\w-]{11}$/.test(isi?.video) || basename(nama).replace(/\.ya?ml$/, "") !== isi.video) lapor("video harus id YouTube 11 karakter yang sama dengan nama file");
    if (!Array.isArray(isi?.potongan) || !isi.potongan.length) {
      lapor("potongan harus berupa daftar, minimal satu item");
      continue;
    }
    let akhir = 0;
    for (const [i, p] of isi.potongan.entries()) {
      const bagian = `Potongan ke-${i + 1}`;
      if (!Number.isFinite(p?.mulai) || !Number.isFinite(p?.selesai) || p.mulai < 0 || p.mulai >= p.selesai) lapor(`${bagian}: waktu harus angka detik, 0 <= mulai < selesai`);
      else {
        if (p.mulai < akhir) lapor(`${bagian}: waktu tidak berurutan atau tumpang tindih`);
        akhir = p.selesai;
      }
      if (typeof p?.teks !== "string" || !p.teks.trim()) lapor(`${bagian}: teks Indonesia wajib diisi`);
      if (p?.contoh_salah !== undefined && typeof p.contoh_salah !== "boolean") lapor(`${bagian}: contoh_salah harus boolean`);
      if (p?.perlu_dicek !== undefined) {
        if (typeof p.perlu_dicek !== "string" || !p.perlu_dicek.trim()) lapor(`${bagian}: perlu_dicek harus catatan yang tidak kosong`);
        else if (daftar.some(({ pelajaran }) => pelajaran?.video?.id === isi.video)) peringatan.push(`${file}: ${bagian} (${p.mulai}–${p.selesai}) perlu_dicek: ${p.perlu_dicek}`);
      }
      if (p?.ayat != null) {
        const a = p.ayat;
        if (typeof a.arab !== "string" || !a.arab.trim() || typeof a.rujukan !== "string" || !/^\d+:\d+(-\d+)?$/.test(a.rujukan)) lapor(`${bagian}: ayat wajib berisi arab dan rujukan surat:ayat`);
        else if (!cocokDenganTanzil(a.arab, a.rujukan, tanzil)) lapor(`${bagian}: teks ayat tidak sama persis dengan Tanzil ${a.rujukan}`);
      }
    }
    for (const { pelajaran: p } of daftar) {
      if (p?.video?.id !== isi.video) continue;
      let tertutup = detik(p.video.menit_awal);
      const selesai = detik(p.video.menit_akhir);
      for (const x of isi.potongan) {
        if (!Number.isFinite(x?.mulai) || !Number.isFinite(x?.selesai) || x.selesai <= tertutup || x.mulai >= selesai) continue;
        if (x.mulai - tertutup > 1) lapor(`${p.jalur}/${p.id}: celah cakupan ${tertutup}–${x.mulai} detik`);
        tertutup = Math.max(tertutup, x.selesai);
      }
      if (selesai - tertutup > 1) lapor(`${p.jalur}/${p.id}: celah cakupan ${tertutup}–${selesai} detik`);
    }
  }
  return { salah, peringatan };
}

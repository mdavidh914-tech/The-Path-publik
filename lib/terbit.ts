import type { Bahasa } from "./bahasa.ts";
import { bacaInggris, istilahInggris, keInggris } from "./inggris.ts";
import { bacaPelajaran } from "./pelajaran.ts";

const catatanInternal = new Set(["perlu_dicek", "verifikasi", "terjemahan_ai", "arti_terjemahan_ai", "sumber_arti_belum_dicek"]);

/** Isi yang tampil di situs: semua file di `pelajaran/`, tanpa catatan pemeriksaan (ADR 0008). Dibaca saat build. */
export const pelajaranTerbit = (bahasa: Bahasa = "id", folder = "pelajaran") =>
  bacaPelajaran(folder)
    .flatMap(({ pelajaran }) => {
      const isi = JSON.parse(JSON.stringify(pelajaran), (k, v) => (catatanInternal.has(k) ? undefined : v));
      const inggris = bahasa === "en" ? bacaInggris(isi.jalur, isi.id) : undefined;
      if (bahasa === "en" && !inggris) return [];
      const tampil = inggris ? keInggris(isi, inggris) : isi;
      if (inggris) tampil.poin?.forEach((p: any, i: number) => { p.istilah = istilahInggris(isi.poin[i].teks); });
      return [{ jalur: isi.jalur as string, id: isi.id as string, isi: tampil }];
    })
    .sort((a, b) => a.jalur.localeCompare(b.jalur) || a.isi.urutan - b.isi.urutan);

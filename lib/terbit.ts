import { bacaPelajaran } from "./pelajaran.ts";

const catatanInternal = new Set(["perlu_dicek", "verifikasi", "terjemahan_ai", "arti_terjemahan_ai", "sumber_arti_belum_dicek"]);

/** Isi yang tampil di situs: semua file di `pelajaran/`, tanpa catatan pemeriksaan (ADR 0008). Dibaca saat build. */
export const pelajaranTerbit = (folder = "pelajaran") =>
  bacaPelajaran(folder)
    .map(({ pelajaran }) => {
      const isi = JSON.parse(JSON.stringify(pelajaran), (k, v) => (catatanInternal.has(k) ? undefined : v));
      return { jalur: isi.jalur as string, id: isi.id as string, isi };
    })
    .sort((a, b) => a.jalur.localeCompare(b.jalur) || a.isi.urutan - b.isi.urutan);

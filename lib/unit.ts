// Pembagian mengikuti tempat keluar huruf di poin tiap Pelajaran; `sampai` adalah urutan huruf terakhirnya.
export const unitHuruf = [
  { nama: "Tenggorokan", sampai: 6 },
  { nama: "Pangkal dan tengah lidah", sampai: 11 },
  { nama: "Tepi dan ujung lidah", sampai: 15 },
  { nama: "Ujung lidah dan gigi seri", sampai: 24 },
  { nama: "Bibir", sampai: 28 },
];

/** Unit yang belum punya Pelajaran tidak ikut; nomornya tetap. */
export function perUnit<T>(daftar: T[], urutan: (p: T) => number) {
  return unitHuruf.map((u, i) => ({
    nomor: i + 1,
    nama: u.nama,
    isi: daftar.filter((p) => urutan(p) <= u.sampai && urutan(p) > (unitHuruf[i - 1]?.sampai ?? 0)),
  })).filter((u) => u.isi.length);
}

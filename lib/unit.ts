export const JUMLAH_HURUF = 28;

// Unit 1 sampai 5 mengikuti tempat keluar huruf di poin tiap Pelajaran, Unit sesudahnya mengikuti tahap membaca; `sampai` adalah urutan Pelajaran terakhirnya.
export const unitHuruf = [
  { nama: "Tenggorokan", inggris: "Throat", sampai: 6 },
  { nama: "Pangkal dan tengah lidah", inggris: "Back and middle of the tongue", sampai: 11 },
  { nama: "Tepi dan ujung lidah", inggris: "Sides and tip of the tongue", sampai: 15 },
  { nama: "Ujung lidah dan gigi seri", inggris: "Tip of the tongue and front teeth", sampai: 24 },
  { nama: "Bibir", inggris: "Lips", sampai: 28 },
  { nama: "Menyambung dan membaca", inggris: "Joining and reading", sampai: 33 },
];

/** Unit yang belum punya Pelajaran tidak ikut; nomornya tetap. */
export function perUnit<T>(daftar: T[], urutan: (p: T) => number) {
  return unitHuruf.map((u, i) => ({
    nomor: i + 1,
    nama: u.nama,
    inggris: u.inggris,
    isi: daftar.filter((p) => urutan(p) <= u.sampai && urutan(p) > (unitHuruf[i - 1]?.sampai ?? 0)),
  })).filter((u) => u.isi.length);
}

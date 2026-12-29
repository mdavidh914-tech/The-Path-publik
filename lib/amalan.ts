/** Pelajaran berlangkah seperti wudu (`jenis: amalan`). Pelajaran tanpa `jenis` adalah Pelajaran huruf. Aturan isinya di pelajaran/README.md. */
export type Dalil = {
  jenis: "ayat" | "hadis";
  arab: string;
  arti: string;
  sumber: string;
  url: string;
  rujukan?: string; // surat:ayat, hanya untuk ayat
};

export type GambarLangkah = { berkas: string; alt: string; keterangan?: string }; // berkas di public/, 1080 x 720

export type IsiAmalan = {
  jenis: "amalan";
  jalur: string;
  urutan: number;
  id: string;
  judul: string;
  ringkasan: string;
  sumber: { id: string; jenis: "video" | "kitab"; ustadz: string; judul: string; halaman?: string; url?: string; menit_awal?: string; menit_akhir?: string; keterangan?: string }[];
  pembuka: { teks: string; dalil: Dalil[] };
  langkah: { judul: string; teks: string; gambar?: GambarLangkah[]; catatan?: string; dalil?: Dalil[] }[];
  urutan_langkah?: { teks: string; dalil: Dalil[] };
  sunah?: { judul: string; teks: string; sumber: string; url: string }[];
  mazhab?: {
    pengantar: string;
    baris: { bagian: string; hanafi: string; maliki: string; syafii: string; hanbali: string; halaman: string }[];
    catatan: string[];
    sumber: string;
  };
  latihan: { tanya: string; pilihan: string[]; jawaban: number; penjelasan: string }[]; // jawaban dihitung dari 1
};

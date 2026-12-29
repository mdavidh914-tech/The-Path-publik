export type PotonganUcapan = {
  mulai: number;
  selesai: number;
  teks: string;
  contoh_salah?: boolean;
  perlu_dicek?: string;
  ayat?: { arab: string; rujukan: string };
};

export type TerjemahanUcapan = { video: string; potongan: PotonganUcapan[] };
export type RentangVideo = { mulai: number; selesai: number };

export function potonganUntukWaktu(terjemahan: TerjemahanUcapan | undefined, waktu: number, rentang: RentangVideo): PotonganUcapan | undefined {
  if (!(waktu >= rentang.mulai && waktu < rentang.selesai)) return undefined;
  return terjemahan?.potongan.find((p) => waktu >= p.mulai && waktu < p.selesai);
}

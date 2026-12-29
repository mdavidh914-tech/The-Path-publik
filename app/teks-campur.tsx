// Penggalan Arab di kalimat Indonesia diisolasi arahnya, supaya tanda baca di sekitarnya tidak ikut terbalik.
const A = "\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF";
const PENGGALAN_ARAB = new RegExp(`([${A}]+(?:\\s+[${A}]+)*)`);

export function TeksCampur({ teks }: { teks: string }) {
  return teks.split(PENGGALAN_ARAB).map((bagian, i) => (i % 2 ? <bdi key={i} lang="ar" dir="rtl">{bagian}</bdi> : bagian));
}

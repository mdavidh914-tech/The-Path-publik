import Link from "next/link";
import { alamat, pilih, type Bahasa } from "../../lib/bahasa.ts";
import { pelajaranTerbit } from "../../lib/terbit.ts";
import { Bingkai } from "../bingkai.tsx";

export default async function Beranda({ params }: { params: Promise<{ bahasa: Bahasa }> }) {
  const { bahasa } = await params;
  const t = pilih(bahasa);
  const disusun = t("Sedang disusun", "In progress");
  const jumlah = (n: number) => (n ? `${n} ${t("pelajaran", n === 1 ? "lesson" : "lessons")}` : disusun);
  const semua = pelajaranTerbit(bahasa);
  const jumlahHuruf = semua.filter((p) => p.jalur === "membaca-al-quran").length;
  const jumlahSalat = semua.filter((p) => p.jalur === "salat").length;
  return <Bingkai bahasa={bahasa} jalan="/"><main className="halaman-isi beranda">
    <h1>{t("Mau belajar apa hari ini?", "What would you like to learn today?")}</h1>
    <p>{t("Pilih satu, lalu belajar sedikit demi sedikit. Tidak perlu mendaftar.", "Pick one and learn a little at a time. No account needed.")}</p>
    <ul className="pilihan">
      <li><img src="/gambar/huruf.webp" width={1000} height={708} alt={t("Lembar mushaf abad ke-9 bertulisan Kufi", "Page from a 9th-century Qur'an in Kufic script")} fetchPriority="high" /><div>
        <h2>{jumlahHuruf ? <Link href={alamat(bahasa, "/pelajaran")}>{t("Huruf", "Letters")}</Link> : t("Huruf", "Letters")}</h2>
        <p>{t("Kenali huruf hijaiyah, tempat keluarnya, dan cara membacanya.", "Get to know the Arabic letters, where each one is pronounced and how to read it.")}</p>
        <p className="status">{jumlah(jumlahHuruf)}</p>
      </div></li>
      <li><img src="/gambar/tajwid.webp" width={400} height={379} alt={t("Lembar mushaf dari Spanyol selatan dengan tanda baca berwarna", "Page from a Qur'an from southern Spain with coloured reading marks")} /><div>
        <h2>Tajwid</h2>
        <p>{t("Aturan membaca, dipelajari satu per satu setelah mengenal huruf.", "The rules of recitation, one by one, once you know the letters.")}</p>
        <p className="status">{disusun}</p>
      </div></li>
      <li><img src="/gambar/salat.webp" width={400} height={470} alt={t("Mihrab berlapis ubin biru dari Isfahan", "Mihrab covered in blue tiles, from Isfahan")} /><div>
        <h2>{jumlahSalat ? <Link href={alamat(bahasa, "/pelajaran/salat")}>{t("Salat", "Prayer")}</Link> : t("Salat", "Prayer")}</h2>
        <p>{t("Mulai dari bersuci, lalu tata cara salat lima waktu.", "Start with wudu, then learn how to pray the five daily prayers.")}</p>
        <p className="status">{jumlah(jumlahSalat)}</p>
      </div></li>
    </ul>
  </main></Bingkai>;
}

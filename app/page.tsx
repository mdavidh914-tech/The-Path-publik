import Link from "next/link";
import { Bingkai } from "./bingkai.tsx";
import { pelajaranTerbit } from "../lib/terbit.ts";

export default function Beranda() {
  const semua = pelajaranTerbit();
  const jumlahHuruf = semua.filter((p) => p.jalur === "membaca-al-quran").length;
  const jumlahSalat = semua.filter((p) => p.jalur === "salat").length;
  return <Bingkai><main className="halaman-isi beranda">
    <h1>Mau belajar apa hari ini?</h1>
    <p>Pilih satu, lalu belajar sedikit demi sedikit. Tidak perlu mendaftar.</p>
    <ul className="pilihan">
      <li><img src="/gambar/huruf.webp" width={1000} height={708} alt="Lembar mushaf abad ke-9 bertulisan Kufi" fetchPriority="high" /><div>
        <h2>{jumlahHuruf ? <Link href="/pelajaran">Huruf</Link> : "Huruf"}</h2>
        <p>Kenali huruf hijaiyah, tempat keluarnya, dan cara membacanya.</p>
        <p className="status">{jumlahHuruf ? `${jumlahHuruf} pelajaran` : "Sedang disusun"}</p>
      </div></li>
      <li><img src="/gambar/tajwid.webp" width={400} height={379} alt="Lembar mushaf dari Spanyol selatan dengan tanda baca berwarna" /><div>
        <h2>Tajwid</h2>
        <p>Aturan membaca, dipelajari satu per satu setelah mengenal huruf.</p>
        <p className="status">Sedang disusun</p>
      </div></li>
      <li><img src="/gambar/salat.webp" width={400} height={470} alt="Mihrab berlapis ubin biru dari Isfahan" /><div>
        <h2>{jumlahSalat ? <Link href="/pelajaran/salat">Salat</Link> : "Salat"}</h2>
        <p>Mulai dari bersuci, lalu tata cara salat lima waktu.</p>
        <p className="status">{jumlahSalat ? `${jumlahSalat} pelajaran` : "Sedang disusun"}</p>
      </div></li>
    </ul>
  </main></Bingkai>;
}

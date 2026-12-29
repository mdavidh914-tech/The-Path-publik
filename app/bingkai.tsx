import Link from "next/link";
import type { ReactNode } from "react";
import { pelajaranTerbit } from "../lib/terbit.ts";

const Merek = () => <Link className="merek" href="/" prefetch={false}><span className="lambang" aria-hidden="true">ط</span><span>The Path</span></Link>;

export function Bingkai({ aktif, children }: { aktif?: "huruf" | "salat"; children: ReactNode }) {
  const adaSalat = pelajaranTerbit().some((p) => p.jalur === "salat");
  // prefetch={false}: tanpa ini, setiap halaman ikut mengunduh beranda beserta gambarnya.
  return <>
    <a className="lewati" href="#konten">Langsung ke isi halaman</a>
    <header className="kepala-situs">
      <Merek />
      <nav aria-label="Navigasi utama">
        <Link href="/pelajaran" prefetch={false} aria-current={aktif === "huruf" ? "page" : undefined}>Huruf</Link>
        {adaSalat && <Link href="/pelajaran/salat" prefetch={false} aria-current={aktif === "salat" ? "page" : undefined}>Salat</Link>}
      </nav>
    </header>
    <div id="konten" tabIndex={-1}>{children}</div>
    <footer className="kaki-situs">
      <div><Merek /><p>Belajar membaca Al-Quran dan salat, sedikit demi sedikit. Terbuka untuk siapa saja, tanpa mendaftar.</p><p>{adaSalat ? "Tajwid sedang disusun." : "Tajwid dan Salat sedang disusun."}</p></div>
      <div><h2>Sumber</h2>
        <p>Contoh bacaan: video Syaikh Dr. Aiman Rusydi Suwaid di YouTube.</p>
        <p>Teks ayat: <a href="https://tanzil.net">Tanzil Project</a>. Terjemahan ayat: Kementerian Agama RI.</p>
        <p>Foto beranda: The Cleveland Museum of Art (<a href="https://clevelandart.org/art/1933.493">mushaf Kufi</a>, <a href="https://clevelandart.org/art/1933.440">mushaf Spanyol</a>, <a href="https://clevelandart.org/art/1962.23">mihrab Isfahan</a>).</p>
      </div>
    </footer>
  </>;
}

import Link from "next/link";
import { Bingkai } from "./bingkai.tsx";

export default function NotFound() {
  return <Bingkai><main className="halaman-isi"><section className="panel">
    <header className="judul-halaman"><p>404</p><h1>Halaman ini belum ditemukan</h1><p>Periksa kembali alamatnya, atau pilih pelajaran yang ingin kamu buka.</p></header>
    <Link className="tombol" href="/">Kembali ke beranda</Link>
    <p><Link href="/pelajaran">Lihat pelajaran</Link></p>
  </section></main></Bingkai>;
}

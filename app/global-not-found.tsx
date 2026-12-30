import Link from "next/link";
import { Bingkai } from "./bingkai.tsx";
import { Dokumen } from "./dokumen.tsx";

export const metadata = { title: "The Path" };

export default function NotFound() {
  return <Dokumen bahasa="id"><Bingkai bahasa="id" jalan="/"><main className="halaman-isi"><section className="panel">
    <header className="judul-halaman"><p>404</p><h1>Halaman ini belum ditemukan</h1><p>Periksa kembali alamatnya, atau pilih pelajaran yang ingin kamu buka.</p></header>
    <Link className="tombol" href="/">Kembali ke beranda</Link>
    <p><Link href="/pelajaran">Lihat pelajaran</Link></p>
    {/* Alamat yang salah tidak punya bahasa, jadi keduanya ditulis. */}
    <p lang="en">This page could not be found. <a href="/en">Go to the English home page</a>.</p>
  </section></main></Bingkai></Dokumen>;
}

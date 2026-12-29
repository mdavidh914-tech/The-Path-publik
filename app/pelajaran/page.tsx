import Link from "next/link";
import { Bingkai } from "../bingkai.tsx";
import { pelajaranTerbit } from "../../lib/terbit.ts";
import { perUnit } from "../../lib/unit.ts";

export default function HalamanPelajaran() {
  const daftar = pelajaranTerbit().filter((p) => p.jalur === "membaca-al-quran");
  return (
    <Bingkai aktif="huruf"><main className="halaman-isi">
      <header className="judul-halaman">
        <h1>Huruf</h1>
        <p>Urutannya mengikuti tempat keluarnya suara, dari tenggorokan sampai bibir. Kamu boleh mulai dari huruf mana saja.</p>
      </header>
      {!daftar.length && <section className="panel"><p>Pelajaran sedang disiapkan. Silakan kembali lagi nanti.</p></section>}
      {perUnit(daftar, (p) => p.isi.urutan).map((u) => (
        <section className="unit" id={`unit-${u.nomor}`} key={u.nomor} aria-labelledby={`judul-unit-${u.nomor}`}>
          <div className="kepala-unit"><h2 id={`judul-unit-${u.nomor}`}><span className="nomor-unit">Unit {u.nomor}</span> {u.nama}</h2><p>{u.isi.length} huruf</p></div>
          <Ubin isi={u.isi} />
        </section>
      ))}
    </main></Bingkai>
  );
}

type Baris = { jalur: string; id: string; isi: { huruf: string; nama_huruf: string } };

// prefetch={false}: tanpa ini, membuka daftar ikut mengunduh isi semua Pelajaran.
function Ubin({ isi }: { isi: Baris[] }) {
  return <ol className="ubin-huruf">{isi.map((p) => (
    <li key={p.id}><Link href={`/pelajaran/${p.jalur}/${p.id}`} prefetch={false}>
      <span className="glif" lang="ar" dir="rtl">{p.isi.huruf}</span>
      <strong>{p.isi.nama_huruf}</strong>
    </Link></li>
  ))}</ol>;
}

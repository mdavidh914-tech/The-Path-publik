import Link from "next/link";
import type { IsiAmalan } from "../../../lib/amalan.ts";
import { pelajaranTerbit } from "../../../lib/terbit.ts";
import { Bingkai } from "../../bingkai.tsx";
import { TeksCampur } from "../../teks-campur.tsx";

export default function HalamanSalat() {
  const daftar = pelajaranTerbit().filter((p) => p.jalur === "salat") as { jalur: string; id: string; isi: IsiAmalan }[];
  return (
    <Bingkai aktif="salat"><main className="halaman-isi">
      <header className="judul-halaman pengantar-jalur">
        <img src="/gambar/salat.webp" width={400} height={470} alt="Mihrab berlapis ubin biru dari Isfahan" />
        <div>
          <h1>Salat</h1>
          <p>Dimulai dari wudu, langkah demi langkah beserta dalilnya. Pelajaran tata cara salat menyusul.</p>
        </div>
      </header>
      {!daftar.length ? (
        <section className="panel"><p>Pelajaran sedang disiapkan. Silakan kembali lagi nanti.</p></section>
      ) : (
        <section className="unit" aria-labelledby="judul-daftar-salat">
          <div className="kepala-unit">
            <h2 id="judul-daftar-salat">Daftar pelajaran</h2>
            <p>{daftar.length} pelajaran</p>
          </div>
          <ol className="daftar-amalan">
            {daftar.map((p) => (
              <li key={p.id}>
                <Link href={`/pelajaran/${p.jalur}/${p.id}`} prefetch={false}>
                  <strong><TeksCampur teks={p.isi.judul} /></strong>
                  <p><TeksCampur teks={p.isi.ringkasan} /></p>
                  <p className="jumlah-langkah">{p.isi.langkah.length} langkah</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main></Bingkai>
  );
}

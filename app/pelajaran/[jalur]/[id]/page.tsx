import Link from "next/link";
import { notFound } from "next/navigation";
import { bacaTerjemahanUcapan } from "../../../../lib/baca-terjemahan-ucapan.ts";
import { pelajaranTerbit } from "../../../../lib/terbit.ts";
import { Bingkai } from "../../../bingkai.tsx";
import { Pemutar } from "../../../pemutar/pemutar.tsx";
import { PemutarAmalan } from "../../../pemutar/pemutar-amalan.tsx";
import { TeksCampur } from "../../../teks-campur.tsx";

export const dynamicParams = false; // semua halaman dibuat saat build; alamat lain langsung 404

export const generateStaticParams = () => pelajaranTerbit().map(({ jalur, id }) => ({ jalur, id }));

export default async function HalamanPelajaran({ params }: { params: Promise<{ jalur: string; id: string }> }) {
  const { jalur, id } = await params;
  const daftar = pelajaranTerbit().filter((p) => p.jalur === jalur);
  const posisi = daftar.findIndex((p) => p.id === id);
  const p = daftar[posisi];
  if (!p) notFound();
  const berikutnya = daftar[posisi + 1];

  if (p.isi.jenis === "amalan") {
    const tujuanKembali = jalur === "salat" ? "/pelajaran/salat" : "/pelajaran";
    const teksKembali = jalur === "salat" ? "Kembali ke daftar pelajaran salat" : "Kembali ke daftar pelajaran";
    return (
      <Bingkai aktif={jalur === "salat" ? "salat" : undefined}><main className="halaman-isi">
        <header className="judul-halaman">
          <p><Link href={tujuanKembali}>{teksKembali}</Link></p>
          <h1><TeksCampur teks={p.isi.judul} /></h1>
          <p><TeksCampur teks={p.isi.ringkasan} /></p>
        </header>
        <PemutarAmalan isi={p.isi} akhir={<>
          <p>Alhamdulillah, pelajaran ini selesai. Ulangi langkah yang masih perlu diingat sebelum lanjut.</p>
          {berikutnya && <Link className="tombol" href={`/pelajaran/${berikutnya.jalur}/${berikutnya.id}`}>Pelajaran berikutnya: <TeksCampur teks={berikutnya.isi.judul} /></Link>}
        </>} />
      </main></Bingkai>
    );
  }

  const terjemahan = bacaTerjemahanUcapan(p.isi.video?.id);
  // Potongan yang belum pasti tidak dikirim ke browser (ADR 0007).
  const pasti = terjemahan && { ...terjemahan, potongan: terjemahan.potongan.filter((potongan) => !("perlu_dicek" in potongan)) };
  return (
    <Bingkai aktif="huruf"><main className="halaman-isi">
      <header className="judul-halaman">
        <p><Link href="/pelajaran">Kembali ke daftar pelajaran</Link></p>
        <h1>Belajar membaca Al-Quran</h1>
        <p>Amati bentuk huruf, dengarkan contohnya, lalu ulangi bacaannya.</p>
      </header>
      <Pemutar isi={p.isi} terjemahan={pasti} akhir={<>
        <p>Alhamdulillah, pelajaran ini selesai. Ulangi bacaan yang masih terasa berat sebelum lanjut.</p>
        {berikutnya && <Link className="tombol" href={`/pelajaran/${berikutnya.jalur}/${berikutnya.id}`}>Pelajaran berikutnya: <TeksCampur teks={berikutnya.isi.judul} /></Link>}
      </>} />
    </main></Bingkai>
  );
}

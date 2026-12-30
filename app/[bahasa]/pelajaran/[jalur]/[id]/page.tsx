import Link from "next/link";
import { notFound } from "next/navigation";
import { alamat, pilih, type Bahasa } from "../../../../../lib/bahasa.ts";
import { bacaTerjemahanUcapan } from "../../../../../lib/baca-terjemahan-ucapan.ts";
import { pelajaranTerbit } from "../../../../../lib/terbit.ts";
import { Bingkai } from "../../../../bingkai.tsx";
import { Pemutar } from "../../../../pemutar/pemutar.tsx";
import { PemutarAmalan } from "../../../../pemutar/pemutar-amalan.tsx";
import { TeksCampur } from "../../../../teks-campur.tsx";

export const dynamicParams = false; // semua halaman dibuat saat build; alamat lain langsung 404

export const generateStaticParams = ({ params }: { params: { bahasa: string } }) => pelajaranTerbit(params.bahasa as Bahasa).map(({ jalur, id }) => ({ jalur, id }));

export default async function HalamanPelajaran({ params }: { params: Promise<{ bahasa: Bahasa; jalur: string; id: string }> }) {
  const { bahasa, jalur, id } = await params;
  const t = pilih(bahasa);
  const daftar = pelajaranTerbit(bahasa).filter((p) => p.jalur === jalur);
  const posisi = daftar.findIndex((p) => p.id === id);
  const p = daftar[posisi];
  if (!p) notFound();
  const berikutnya = daftar[posisi + 1];
  // Pelajaran yang belum ada di bahasa lain: tautan bahasanya ke daftar, supaya tidak buntu.
  const adaDiBahasaLain = pelajaranTerbit(bahasa === "en" ? "id" : "en").some((x) => x.jalur === jalur && x.id === id);
  const jalan = adaDiBahasaLain ? `/pelajaran/${jalur}/${id}` : jalur === "salat" ? "/pelajaran/salat" : "/pelajaran";
  const lanjut = berikutnya && <Link className="tombol" href={alamat(bahasa, `/pelajaran/${berikutnya.jalur}/${berikutnya.id}`)}>{t("Pelajaran berikutnya", "Next lesson")}: <TeksCampur teks={berikutnya.isi.judul} /></Link>;

  if (p.isi.jenis === "amalan") {
    const tujuanKembali = jalur === "salat" ? "/pelajaran/salat" : "/pelajaran";
    const teksKembali = jalur === "salat" ? t("Kembali ke daftar pelajaran salat", "Back to the prayer lessons") : t("Kembali ke daftar pelajaran", "Back to the lessons");
    return (
      <Bingkai bahasa={bahasa} jalan={jalan} aktif={jalur === "salat" ? "salat" : undefined}><main className="halaman-isi">
        <header className="judul-halaman">
          <p><Link href={alamat(bahasa, tujuanKembali)}>{teksKembali}</Link></p>
          <h1><TeksCampur teks={p.isi.judul} /></h1>
          <p><TeksCampur teks={p.isi.ringkasan} /></p>
        </header>
        <PemutarAmalan bahasa={bahasa} isi={p.isi} akhir={<>
          <p>{t("Alhamdulillah, pelajaran ini selesai. Ulangi langkah yang masih perlu diingat sebelum lanjut.", "Alhamdulillah, you have finished this lesson. Go back over any step you are not sure of yet before moving on.")}</p>
          {lanjut}
        </>} />
      </main></Bingkai>
    );
  }

  const terjemahan = bacaTerjemahanUcapan(p.isi.video?.id, bahasa);
  // Potongan yang belum pasti tidak dikirim ke browser (ADR 0007).
  const pasti = terjemahan && { ...terjemahan, potongan: terjemahan.potongan.filter((potongan) => !("perlu_dicek" in potongan)) };
  return (
    <Bingkai bahasa={bahasa} jalan={jalan} aktif="huruf"><main className="halaman-isi">
      <header className="judul-halaman">
        <p><Link href={alamat(bahasa, "/pelajaran")}>{t("Kembali ke daftar pelajaran", "Back to the lessons")}</Link></p>
        <h1>{t("Belajar membaca Al-Quran", "Learn to read the Qur'an")}</h1>
        <p>{t("Amati bentuk huruf, dengarkan contohnya, lalu ulangi bacaannya.", "Look at the letter, listen to the example, then repeat it.")}</p>
      </header>
      <Pemutar bahasa={bahasa} isi={p.isi} terjemahan={pasti} akhir={<>
        <p>{t("Alhamdulillah, pelajaran ini selesai. Ulangi bacaan yang masih terasa berat sebelum lanjut.", "Alhamdulillah, you have finished this lesson. Repeat any reading that still feels hard before moving on.")}</p>
        {lanjut}
      </>} />
    </main></Bingkai>
  );
}

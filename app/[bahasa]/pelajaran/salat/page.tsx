import Link from "next/link";
import type { IsiAmalan } from "../../../../lib/amalan.ts";
import { alamat, pilih, type Bahasa } from "../../../../lib/bahasa.ts";
import { pelajaranTerbit } from "../../../../lib/terbit.ts";
import { Bingkai } from "../../../bingkai.tsx";
import { TeksCampur } from "../../../teks-campur.tsx";

export default async function HalamanSalat({ params }: { params: Promise<{ bahasa: Bahasa }> }) {
  const { bahasa } = await params;
  const t = pilih(bahasa);
  const daftar = pelajaranTerbit(bahasa).filter((p) => p.jalur === "salat") as { jalur: string; id: string; isi: IsiAmalan }[];
  return (
    <Bingkai bahasa={bahasa} jalan="/pelajaran/salat" aktif="salat"><main className="halaman-isi">
      <header className="judul-halaman pengantar-jalur">
        <img src="/gambar/salat.webp" width={400} height={470} alt={t("Mihrab berlapis ubin biru dari Isfahan", "Mihrab covered in blue tiles, from Isfahan")} />
        <div>
          <h1>{t("Salat", "Prayer")}</h1>
          <p>{t("Dimulai dari wudu, langkah demi langkah beserta dalilnya. Pelajaran tata cara salat menyusul.", "Start with wudu, step by step with the evidence. Lessons on how to pray will follow.")}</p>
        </div>
      </header>
      {!daftar.length ? (
        <section className="panel"><p>{t("Pelajaran sedang disiapkan. Silakan kembali lagi nanti.", "These lessons are being prepared. Please check back later.")}</p></section>
      ) : (
        <section className="unit" aria-labelledby="judul-daftar-salat">
          <div className="kepala-unit">
            <h2 id="judul-daftar-salat">{t("Daftar pelajaran", "Lessons")}</h2>
            <p>{daftar.length} {t("pelajaran", daftar.length === 1 ? "lesson" : "lessons")}</p>
          </div>
          <ol className="daftar-amalan">
            {daftar.map((p) => (
              <li key={p.id}>
                <Link href={alamat(bahasa, `/pelajaran/${p.jalur}/${p.id}`)} prefetch={false}>
                  <strong><TeksCampur teks={p.isi.judul} /></strong>
                  <p><TeksCampur teks={p.isi.ringkasan} /></p>
                  <p className="jumlah-langkah">{p.isi.langkah.length} {t("langkah", "steps")}</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main></Bingkai>
  );
}

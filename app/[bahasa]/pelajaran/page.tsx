import Link from "next/link";
import { alamat, pilih, type Bahasa } from "../../../lib/bahasa.ts";
import { pelajaranTerbit } from "../../../lib/terbit.ts";
import { JUMLAH_HURUF, perUnit } from "../../../lib/unit.ts";
import { Bingkai } from "../../bingkai.tsx";

export default async function HalamanPelajaran({ params }: { params: Promise<{ bahasa: Bahasa }> }) {
  const { bahasa } = await params;
  const t = pilih(bahasa);
  const daftar = pelajaranTerbit(bahasa).filter((p) => p.jalur === "membaca-al-quran");
  return (
    <Bingkai bahasa={bahasa} jalan="/pelajaran" aktif="huruf"><main className="halaman-isi">
      <header className="judul-halaman">
        <h1>{t("Huruf", "Letters")}</h1>
        <p>{t("Urutan huruf mengikuti tempat keluarnya suara, dari tenggorokan sampai bibir. Kamu boleh mulai dari huruf mana saja. Sesudah itu, lanjut ke harakat.", "The letters are ordered by where each sound is made, from the throat to the lips. You can start with any letter. After that, move on to the vowel marks.")}</p>
        {bahasa === "en" && daftar.length < pelajaranTerbit().filter((p) => p.jalur !== "salat").length && <p>More letters are being translated.</p>}
      </header>
      {!daftar.length && <section className="panel"><p>{t("Pelajaran sedang disiapkan. Silakan kembali lagi nanti.", "These lessons are being prepared. Please check back later.")}</p></section>}
      {perUnit(daftar, (p) => p.isi.urutan).map((u) => (
        <section className="unit" id={`unit-${u.nomor}`} key={u.nomor} aria-labelledby={`judul-unit-${u.nomor}`}>
          <div className="kepala-unit"><h2 id={`judul-unit-${u.nomor}`}><span className="nomor-unit">Unit {u.nomor}</span> {t(u.nama, u.inggris)}</h2><p>{u.isi.length} {u.isi[0].isi.urutan > JUMLAH_HURUF ? t("pelajaran", u.isi.length === 1 ? "lesson" : "lessons") : t("huruf", u.isi.length === 1 ? "letter" : "letters")}</p></div>
          <Ubin bahasa={bahasa} isi={u.isi} />
        </section>
      ))}
    </main></Bingkai>
  );
}

type Baris = { jalur: string; id: string; isi: { urutan: number; huruf: string; nama_huruf: string } };

// prefetch={false}: tanpa ini, membuka daftar ikut mengunduh isi semua Pelajaran.
function Ubin({ bahasa, isi }: { bahasa: Bahasa; isi: Baris[] }) {
  return <ol className={isi[0].isi.urutan > JUMLAH_HURUF ? "ubin-huruf ubin-tahap" : "ubin-huruf"}>{isi.map((p) => (
    <li key={p.id}><Link href={alamat(bahasa, `/pelajaran/${p.jalur}/${p.id}`)} prefetch={false}>
      <span className="glif" lang="ar" dir="rtl">{p.isi.huruf}</span>
      <strong>{p.isi.nama_huruf}</strong>
    </Link></li>
  ))}</ol>;
}

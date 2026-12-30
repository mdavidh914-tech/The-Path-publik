import Link from "next/link";
import type { ReactNode } from "react";
import { alamat, pilih, type Bahasa } from "../lib/bahasa.ts";
import { pelajaranTerbit } from "../lib/terbit.ts";
import { AlihBahasa } from "./alih-bahasa.tsx";

const Merek = ({ bahasa }: { bahasa: Bahasa }) => <Link className="merek" href={alamat(bahasa, "/")} prefetch={false}><span className="lambang" aria-hidden="true">ط</span><span>The Path</span></Link>;

/** `jalan`: alamat halaman ini tanpa awalan bahasa, untuk tautan ke bahasa lainnya. */
export function Bingkai({ bahasa, jalan, aktif, children }: { bahasa: Bahasa; jalan: string; aktif?: "huruf" | "salat"; children: ReactNode }) {
  const t = pilih(bahasa);
  const adaSalat = pelajaranTerbit(bahasa).some((p) => p.jalur === "salat");
  // prefetch={false}: tanpa ini, setiap halaman ikut mengunduh beranda beserta gambarnya.
  return <>
    <a className="lewati" href="#konten">{t("Langsung ke isi halaman", "Skip to content")}</a>
    <header className="kepala-situs">
      <Merek bahasa={bahasa} />
      <nav aria-label={t("Navigasi utama", "Main navigation")}>
        <Link href={alamat(bahasa, "/pelajaran")} prefetch={false} aria-current={aktif === "huruf" ? "page" : undefined}>{t("Huruf", "Letters")}</Link>
        {adaSalat && <Link href={alamat(bahasa, "/pelajaran/salat")} prefetch={false} aria-current={aktif === "salat" ? "page" : undefined}>{t("Salat", "Prayer")}</Link>}
      </nav>
      <AlihBahasa bahasa={bahasa} jalan={jalan} />
    </header>
    <div id="konten" tabIndex={-1}>{children}</div>
    <footer className="kaki-situs">
      <div><Merek bahasa={bahasa} /><p>{t("Belajar membaca Al-Quran dan salat, sedikit demi sedikit. Terbuka untuk siapa saja, tanpa mendaftar.", "Learn to read the Qur'an and pray, one small step at a time. Open to everyone, with no account needed.")}</p><p>{adaSalat ? t("Tajwid sedang disusun.", "Tajwid lessons are being prepared.") : t("Tajwid dan Salat sedang disusun.", "Tajwid and prayer lessons are being prepared.")}</p></div>
      <div><h2>{t("Sumber", "Sources")}</h2>
        <p>{t("Contoh bacaan: video Syaikh Dr. Aiman Rusydi Suwaid di YouTube.", "Reading examples: videos by Shaykh Dr. Ayman Rushdi Suwayd on YouTube.")}</p>
        <p>{t("Teks ayat", "Qur'an text")}: <a href="https://tanzil.net">Tanzil Project</a>. {t<ReactNode>("Terjemahan ayat: Kementerian Agama RI.", <>Verse translation: Noor International Center, version 1.1.2, from <a href="https://quranenc.com/en/browse/english_saheeh">QuranEnc.com</a>.</>)}</p>
        <p>{t("Foto beranda", "Home page photos")}: The Cleveland Museum of Art (<a href="https://clevelandart.org/art/1933.493">{t("mushaf Kufi", "Kufic Qur'an")}</a>, <a href="https://clevelandart.org/art/1933.440">{t("mushaf Spanyol", "Qur'an from Spain")}</a>, <a href="https://clevelandart.org/art/1962.23">{t("mihrab Isfahan", "mihrab from Isfahan")}</a>).</p>
      </div>
    </footer>
  </>;
}

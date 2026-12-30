"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { pilih, type Bahasa } from "../../lib/bahasa.ts";
import { TeksCampur } from "../teks-campur.tsx";
import "./pemutar.css";

export type SumberPemutar = {
  id: string;
  judul: string;
  ustadz: string;
  url?: string;
  halaman?: string;
  menit_awal?: string;
  menit_akhir?: string;
  keterangan?: string;
};

type Props = {
  bahasa: Bahasa;
  judul: string;
  bagian: { nama: string; mulai: number }[]; // mulai: nomor slide pertamanya
  posisi: number;
  terakhir: number;
  pindah: (posisi: number) => void;
  sumber: SumberPemutar[];
  children: ReactNode;
};

export const daftarBagian = (slide: { bagian: string }[]) => slide.flatMap((s, mulai) => s.bagian === slide[mulai - 1]?.bagian ? [] : [{ nama: s.bagian, mulai }]);

const ARAH: Record<string, number> = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 };

export function KerangkaPemutar({ bahasa, judul, bagian, posisi, terakhir, pindah, sumber, children }: Props) {
  const t = pilih(bahasa);
  const [penuh, setPenuh] = useState(false);
  const layar = useRef<HTMLDivElement>(null);
  const isi = useRef<HTMLDivElement>(null);
  const posisiLama = useRef(posisi);
  const sentuh = useRef<{ x: number; y: number } | null>(null);
  const aktif = bagian.findLastIndex((b) => b.mulai <= posisi);
  const maju = () => pindah(Math.min(terakhir, posisi + 1));
  const mundur = () => pindah(Math.max(0, posisi - 1));

  // Remote presentasi mengirim Page Up/Page Down atau panah. Slide yang masih panjang digulir dulu supaya tidak ada isi yang terlewat.
  const tekan = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!penuh && !layar.current?.contains(target)) return;
    // Tombol "mulai" di remote mengirim F5; memuat ulang akan mengembalikan pelajaran ke awal.
    if (penuh && e.key === "F5") return e.preventDefault();
    if (penuh && e.key === "Escape" && !document.fullscreenElement) return setPenuh(false);
    const arah = ARAH[e.key];
    if (!arah || e.shiftKey || (e.key.startsWith("Arrow") && target.closest(penuh ? "select" : "input, select, a"))) return;
    e.preventDefault();
    const el = isi.current!;
    const sisa = arah > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop : el.scrollTop;
    if (sisa > 4) el.scrollBy(0, arah * el.clientHeight * 0.8);
    else if (arah > 0) maju();
    else mundur();
  };
  const tekanTerbaru = useRef(tekan);
  tekanTerbaru.current = tekan;

  useEffect(() => {
    const dengar = (e: KeyboardEvent) => tekanTerbaru.current(e);
    const berubah = () => {
      setPenuh(!!document.fullscreenElement);
      layar.current?.focus();
    };
    document.addEventListener("keydown", dengar);
    document.addEventListener("fullscreenchange", berubah);
    return () => {
      document.removeEventListener("keydown", dengar);
      document.removeEventListener("fullscreenchange", berubah);
    };
  }, []);

  // Nomor slide ada di alamat (#5), supaya ganti bahasa tetap di slide yang sama.
  useEffect(() => {
    const nomor = Number(location.hash.slice(1));
    if (Number.isInteger(nomor) && nomor > 1 && nomor <= terakhir + 1) pindah(nomor - 1);
  }, []);

  useEffect(() => {
    if (posisiLama.current === posisi) return;
    posisiLama.current = posisi;
    history.replaceState(history.state, "", `#${posisi + 1}`);
    isi.current!.scrollTop = 0;
    const kotak = layar.current!.getBoundingClientRect();
    if (kotak.top < 0 || kotak.bottom > innerHeight) layar.current!.scrollIntoView();
  }, [posisi]);

  // Teks Arab yang panjang dikecilkan sampai slidenya muat, paling kecil 60%; teks Indonesia ikut mengecil paling jauh 85%. Kalau tetap harus digulir, ukurannya dibiarkan penuh supaya harakatnya jelas.
  useLayoutEffect(() => {
    const el = isi.current!;
    const muatkan = () => {
      for (let skala = 100; skala >= 60; skala -= 5) {
        el.style.setProperty("--muat", String(skala / 100));
        if (el.scrollHeight <= el.clientHeight) return;
      }
      el.style.setProperty("--muat", "1");
    };
    muatkan();
    const pengamat = new ResizeObserver(muatkan);
    pengamat.observe(el);
    document.fonts?.ready.then(muatkan);
    return () => pengamat.disconnect();
  }, [posisi, penuh]);

  function layarPenuh() {
    if (penuh) {
      setPenuh(false);
      if (document.fullscreenElement) document.exitFullscreen();
      return;
    }
    // iPhone tidak menyediakan layar penuh untuk halaman; di sana pemutar cukup menutupi jendela browser.
    setPenuh(true);
    layar.current?.focus();
    layar.current?.requestFullscreen?.().catch(() => {});
  }

  return (
    <>
      <div className={penuh ? "pemutar penuh" : "pemutar"} ref={layar} tabIndex={-1} role="group" aria-label={t("Pemutar pelajaran", "Lesson player")}
        // Setelah video diklik, tombol remote masuk ke YouTube; ambil lagi begitu tetikus keluar dari video.
        onPointerMove={() => { if (document.activeElement?.tagName === "IFRAME") layar.current?.focus(); }}>
        <header className="atas">
          <h2><TeksCampur teks={judul} /></h2>
          <select aria-label={t("Pindah ke bagian", "Go to section")} value={aktif} onChange={(e) => { pindah(bagian[+e.target.value].mulai); if (penuh) layar.current?.focus(); }}>
            {bagian.map((b, i) => <option key={b.nama} value={i}>{b.nama}</option>)}
          </select>
          <button className="sek" onClick={layarPenuh}>{penuh ? t("Keluar", "Exit") : t("Layar penuh", "Full screen")}</button>
        </header>
        <div className="isi" ref={isi} tabIndex={0} role="region" aria-label={t("Isi slide", "Slide content")} aria-live="polite"
          onTouchStart={(e) => { sentuh.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={(e) => {
            if (!sentuh.current || (e.target as HTMLElement).closest("button, a, input, iframe")) return;
            const dx = e.changedTouches[0].clientX - sentuh.current.x;
            const dy = e.changedTouches[0].clientY - sentuh.current.y;
            sentuh.current = null;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) maju(); else mundur(); }
          }}>
          {children}
        </div>
        <footer className="kaki">
          <button className="sek" onClick={mundur} disabled={posisi === 0}>{t("Sebelumnya", "Previous")}</button>
          <p className="nomor-slide">{posisi + 1}/{terakhir + 1}</p>
          <button onClick={maju} disabled={posisi === terakhir}>{t("Berikutnya", "Next")}</button>
        </footer>
      </div>
      <details className="sumber">
        <summary>{t("Sumber pelajaran", "Lesson sources")}</summary>
        <ul>
          {sumber.map((s) => (
            <li key={s.id}>
              {s.url ? <a href={s.url} target="_blank" rel="noreferrer"><TeksCampur teks={s.judul} /></a> : <TeksCampur teks={s.judul} />}
              <p>{s.ustadz}{s.menit_awal && t(`, menit ${s.menit_awal} sampai ${s.menit_akhir}`, `, ${s.menit_awal} to ${s.menit_akhir}`)}{s.halaman && `, ${t("halaman", /^\d+$/.test(String(s.halaman)) ? "page" : "pages")} ${s.halaman}`}{s.keterangan && `, ${s.keterangan}`}</p>
            </li>
          ))}
        </ul>
      </details>
      <p className="atribusi">{t("Teks ayat", "Qur'an text")}: <a href="https://tanzil.net" target="_blank" rel="noreferrer">Tanzil Project</a>, {t("Utsmani", "Uthmani")}, <a href="https://tanzil.net/docs/text_license" target="_blank" rel="noreferrer">CC BY 3.0</a>. {t(
        <>Disalin tanpa perubahan. Arti ayat mengikuti <a href="https://quran.kemenag.go.id" target="_blank" rel="noreferrer">Terjemahan Kemenag</a>.</>,
        <>Copied without changes. Verse translations: Noor International Center, version 1.1.2, from <a href="https://quranenc.com/en/browse/english_saheeh" target="_blank" rel="noreferrer">QuranEnc.com</a>.</>,
      )}</p>
    </>
  );
}

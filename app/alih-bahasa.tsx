"use client";

import { alamat, type Bahasa } from "../lib/bahasa.ts";

// Di HP yang terlihat EN, tetapi pembaca layar tetap membaca "EN English".
/** Tautan biasa, bukan Link: `lang` di <html> ikut berganti. Nomor slide di alamat (#5) dibawa supaya tetap di slide yang sama. */
export function AlihBahasa({ bahasa, jalan }: { bahasa: Bahasa; jalan: string }) {
  const [tujuan, pendek, panjang] = bahasa === "en" ? (["id", "ID", "Indonesia"] as const) : (["en", "EN", "English"] as const);
  const bawaSlide = (e: { currentTarget: HTMLAnchorElement }) => { e.currentTarget.hash = location.hash; };
  // onPointerDown: menu "buka di tab baru" dan "salin tautan" tidak memicu onClick.
  return (
    <a className="alih-bahasa" lang={tujuan} hrefLang={tujuan} href={alamat(tujuan, jalan)}
      onPointerDown={bawaSlide} onClick={bawaSlide}>
      <span className="pendek">{pendek} </span><span className="panjang">{panjang}</span>
    </a>
  );
}

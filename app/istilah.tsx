"use client";

import istilah from "../lib/istilah-tajwid.json";
import { TeksCampur } from "./teks-campur.tsx";

export function istilahDalam(teks: string) {
  const rapikan = (kata: string) => kata.toLocaleLowerCase("id-ID").replace(/[’‘]/g, "'");
  const token = new Set((teks.match(/[\p{L}’'‘]+/gu) ?? []).map(rapikan));
  const arti = new Set<string>();
  return Object.entries(istilah).filter(([kata, penjelasan]) => {
    const dasar = rapikan(kata);
    // shortcut: hanya awalan ber-, di-, ter- dan akhiran -nya; perluas jika bentuk lain muncul di pelajaran.
    if (![dasar, `ber${dasar}`, `di${dasar}`, `ter${dasar}`, `${dasar}nya`].some((bentuk) => token.has(bentuk)) || arti.has(penjelasan)) return false;
    arti.add(penjelasan);
    return true;
  });
}

export function PenjelasanIstilah({ istilah }: { istilah: [string, string][] }) {
  return <>{istilah.map(([kata, arti]) => <p className="arti-istilah" key={kata}><strong>{kata}</strong>: <TeksCampur teks={arti} /></p>)}</>;
}

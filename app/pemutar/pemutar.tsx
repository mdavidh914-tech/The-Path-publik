"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { TeksCampur } from "../teks-campur.tsx";
import { istilahDalam, PenjelasanIstilah } from "../istilah.tsx";
import { detik } from "../../lib/detik.ts";
import { daftarBagian, KerangkaPemutar, type SumberPemutar } from "./kerangka.tsx";
import { Video } from "./video.tsx";
import type { TerjemahanUcapan } from "../../lib/terjemahan-ucapan.ts";

export type IsiPelajaran = {
  judul: string; huruf: string; nama_huruf: string;
  video?: { id: string; menit_awal: string; menit_akhir: string };
  sumber: SumberPemutar[];
  poin: { teks: string }[];
  latihan: { jenis: string; arab: string; rujukan?: string; arti?: string }[];
};

export function Pemutar({ isi, akhir, terjemahan }: { isi: IsiPelajaran; akhir?: ReactNode; terjemahan?: TerjemahanUcapan }) {
  const [posisi, setPosisi] = useState(0);
  const [ulangan, setUlangan] = useState(0);
  // Ulangan kembali ke nol supaya video tidak berputar sendiri saat slidenya dibuka lagi.
  const pindah = (tujuan: number) => { setUlangan(0); setPosisi(tujuan); };
  const slide: { bagian: string; isi: ReactNode }[] = [];
  const tambah = (bagian: string, isi: ReactNode) => slide.push({ bagian, isi });

  // Arti istilah mendapat slide sendiri, sekali saja saat istilahnya pertama muncul, supaya slide penjelasan muat di layar.
  const sudahDijelaskan = new Set<string>();
  const tambahIstilah = (bagian: string, teks: string) => {
    const baru = istilahDalam(teks).filter(([, arti]) => !sudahDijelaskan.has(arti));
    baru.forEach(([, arti]) => sudahDijelaskan.add(arti));
    // Lebih dari empat arti tidak muat di laptop dan HP, jadi dibagi rata ke beberapa slide.
    const perSlide = Math.ceil(baru.length / Math.ceil(baru.length / 4));
    for (let i = 0; i < baru.length; i += perSlide) tambah(bagian, <div className="slide-istilah"><h3>Arti istilah</h3><PenjelasanIstilah istilah={baru.slice(i, i + perSlide)} /></div>);
  };

  // Poin pertama tampil bersama hurufnya, jadi Penjelasan mulai dari poin kedua.
  const [pembuka, ...penjelasan] = isi.poin;
  tambah("Huruf", <div className="huruf"><span className="ar raksasa" lang="ar" dir="rtl">{isi.huruf}</span><div><p className="nama">{isi.nama_huruf}</p>{pembuka && <p className="poin"><TeksCampur teks={pembuka.teks} /></p>}</div></div>);
  if (pembuka) tambahIstilah("Huruf", pembuka.teks);

  tambah("Contoh", isi.video ? <figure className="video">
        <Video key={ulangan} id={isi.video.id} judul={isi.judul} rentang={{ mulai: detik(isi.video.menit_awal), selesai: detik(isi.video.menit_akhir) }} ulangan={ulangan} terjemahan={terjemahan} />
        <figcaption>Menit {isi.video.menit_awal} sampai {isi.video.menit_akhir}</figcaption>
        <button className="sek" onClick={() => setUlangan((n) => n + 1)}>Ulangi potongan</button>
        <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(isi.video.id)}&t=${detik(isi.video.menit_awal)}s`} target="_blank" rel="noreferrer">Buka di YouTube jika video tidak bisa diputar</a>
      </figure> : <div className="tanpa"><p className="tanpa">Belum ada rekaman untuk huruf ini. Lanjutkan ke penjelasannya.</p><p className="ar bacaan" lang="ar" dir="rtl">{isi.latihan.filter((l) => l.jenis === "huruf").slice(0, 3).map((l) => l.arab).join("   ")}</p></div>);

  penjelasan.forEach((poin, i) => {
    tambah("Penjelasan", <>
      <p className="hitung">Penjelasan {i + 1} dari {penjelasan.length}</p>
      <p className="poin"><TeksCampur teks={poin.teks} /></p>
    </>);
    tambahIstilah("Penjelasan", poin.teks);
  });

  isi.latihan.forEach((latihan, i) => tambah("Latihan", <>
    <p className="hitung">Latihan {i + 1} dari {isi.latihan.length}{latihan.rujukan && `, ayat ${latihan.rujukan}`}</p>
    <p className={`ar bacaan ${latihan.jenis === "ayat" ? "ayat" : ""}`} lang="ar" dir="rtl">{latihan.arab}</p>
    {latihan.arti && <p className="arti">{latihan.arti}</p>}
  </>));

  tambah("Selesai", <div className="tanpa"><h3>Pelajaran selesai</h3>{akhir}</div>);

  return (
    <KerangkaPemutar judul={isi.judul} bagian={daftarBagian(slide)} posisi={posisi} terakhir={slide.length - 1} pindah={pindah} sumber={isi.sumber}>
      <Fragment key={posisi}>{slide[posisi].isi}</Fragment>
    </KerangkaPemutar>
  );
}

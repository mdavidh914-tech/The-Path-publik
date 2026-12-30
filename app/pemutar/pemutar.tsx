"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { TeksCampur } from "../teks-campur.tsx";
import { PenjelasanIstilah } from "../istilah.tsx";
import { pilih, type Bahasa } from "../../lib/bahasa.ts";
import { istilahDalam } from "../../lib/istilah.ts";
import { JUMLAH_HURUF } from "../../lib/unit.ts";
import { detik } from "../../lib/detik.ts";
import { daftarBagian, KerangkaPemutar, type SumberPemutar } from "./kerangka.tsx";
import { Video } from "./video.tsx";
import type { TerjemahanUcapan } from "../../lib/terjemahan-ucapan.ts";

export type IsiPelajaran = {
  urutan: number; judul: string; huruf: string; nama_huruf: string;
  video?: { id: string; menit_awal: string; menit_akhir: string };
  sumber: SumberPemutar[];
  poin: { teks: string; istilah?: [string, string][] }[]; // istilah: hanya di versi Inggris;
  latihan: { jenis: string; arab: string; rujukan?: string; arti?: string }[];
};

export function Pemutar({ bahasa = "id", isi, akhir, terjemahan }: { bahasa?: Bahasa; isi: IsiPelajaran; akhir?: ReactNode; terjemahan?: TerjemahanUcapan }) {
  const t = pilih(bahasa);
  const [posisi, setPosisi] = useState(0);
  const [ulangan, setUlangan] = useState(0);
  // Ulangan kembali ke nol supaya video tidak berputar sendiri saat slidenya dibuka lagi.
  const pindah = (tujuan: number) => { setUlangan(0); setPosisi(tujuan); };
  const slide: { bagian: string; isi: ReactNode }[] = [];
  const tambah = (bagian: string, isi: ReactNode) => slide.push({ bagian, isi });

  // Arti istilah mendapat slide sendiri, sekali saja saat istilahnya pertama muncul, supaya slide penjelasan muat di layar.
  const sudahDijelaskan = new Set<string>();
  const tambahIstilah = (bagian: string, poin: IsiPelajaran["poin"][number]) => {
    const baru = (poin.istilah ?? istilahDalam(poin.teks)).filter(([, arti]) => !sudahDijelaskan.has(arti));
    baru.forEach(([, arti]) => sudahDijelaskan.add(arti));
    // Lebih dari empat arti tidak muat di laptop dan HP, jadi dibagi rata ke beberapa slide.
    const perSlide = Math.ceil(baru.length / Math.ceil(baru.length / 4));
    for (let i = 0; i < baru.length; i += perSlide) tambah(bagian, <div className="slide-istilah"><h3>{t("Arti istilah", "What the terms mean")}</h3><PenjelasanIstilah istilah={baru.slice(i, i + perSlide)} /></div>);
  };

  // Poin pertama tampil bersama hurufnya, jadi Penjelasan mulai dari poin kedua.
  const [pembuka, ...penjelasan] = isi.poin;
  const bagianPembuka = isi.urutan > JUMLAH_HURUF ? t("Pembuka", "Opening") : t("Huruf", "Letter");
  tambah(bagianPembuka, <div className="huruf"><span className={isi.urutan > JUMLAH_HURUF ? "ar bacaan" : "ar raksasa"} lang="ar" dir="rtl">{isi.huruf}</span><div><p className="nama">{isi.nama_huruf}</p>{pembuka && <p className="poin"><TeksCampur teks={pembuka.teks} /></p>}</div></div>);
  if (pembuka) tambahIstilah(bagianPembuka, pembuka);

  tambah(t("Contoh", "Example"), isi.video ? <figure className="video">
        <Video bahasa={bahasa} key={ulangan} id={isi.video.id} judul={isi.judul} rentang={{ mulai: detik(isi.video.menit_awal), selesai: detik(isi.video.menit_akhir) }} ulangan={ulangan} terjemahan={terjemahan} />
        <figcaption>{t(`Menit ${isi.video.menit_awal} sampai ${isi.video.menit_akhir}`, `${isi.video.menit_awal} to ${isi.video.menit_akhir}`)}</figcaption>
        <button className="sek" onClick={() => setUlangan((n) => n + 1)}>{t("Ulangi potongan", "Replay clip")}</button>
        <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(isi.video.id)}&t=${detik(isi.video.menit_awal)}s`} target="_blank" rel="noreferrer">{t("Buka di YouTube jika video tidak bisa diputar", "Open on YouTube if the video does not play")}</a>
      </figure> : <div className="tanpa"><p className="tanpa">{t("Belum ada rekaman untuk huruf ini. Lanjutkan ke penjelasannya.", "There is no recording for this letter yet. Go on to the explanation.")}</p><p className="ar bacaan" lang="ar" dir="rtl">{isi.latihan.filter((l) => l.jenis === "huruf").slice(0, 3).map((l) => l.arab).join("   ")}</p></div>);

  penjelasan.forEach((poin, i) => {
    tambah(t("Penjelasan", "Explanation"), <>
      <p className="hitung">{t("Penjelasan", "Explanation")} {i + 1} {t("dari", "of")} {penjelasan.length}</p>
      <p className="poin"><TeksCampur teks={poin.teks} /></p>
    </>);
    tambahIstilah(t("Penjelasan", "Explanation"), poin);
  });

  isi.latihan.forEach((latihan, i) => tambah(t("Latihan", "Practice"), <>
    <p className="hitung">{t("Latihan", "Practice")} {i + 1} {t("dari", "of")} {isi.latihan.length}{latihan.rujukan && `, ${t("ayat", "verse")} ${latihan.rujukan}`}</p>
    <p className={`ar bacaan ${latihan.jenis === "ayat" ? "ayat" : ""}`} lang="ar" dir="rtl">{latihan.arab}</p>
    {latihan.arti && <p className="arti">{latihan.arti}</p>}
  </>));

  tambah(t("Selesai", "Finish"), <div className="tanpa"><h3>{t("Pelajaran selesai", "Lesson finished")}</h3>{akhir}</div>);

  return (
    <KerangkaPemutar bahasa={bahasa} judul={isi.judul} bagian={daftarBagian(slide)} posisi={posisi} terakhir={slide.length - 1} pindah={pindah} sumber={isi.sumber}>
      <Fragment key={posisi}>{slide[posisi].isi}</Fragment>
    </KerangkaPemutar>
  );
}

"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import type { Dalil, IsiAmalan } from "../../lib/amalan.ts";
import { detik } from "../../lib/detik.ts";
import { idYoutube } from "../../lib/youtube.ts";
import { TeksCampur } from "../teks-campur.tsx";
import { daftarBagian, KerangkaPemutar } from "./kerangka.tsx";
import { Video } from "./video.tsx";

function BlokDalil({ dalil }: { dalil: Dalil }) {
  return (
    <div className="dalil">
      <p className="ar bacaan ayat" lang="ar" dir="rtl">{dalil.arab}</p>
      <p className="dalil-arti"><TeksCampur teks={dalil.arti} /></p>
      <p className="dalil-sumber">
        <a href={dalil.url} target="_blank" rel="noreferrer"><TeksCampur teks={dalil.sumber} /></a>
      </p>
    </div>
  );
}

const berdua = <T,>(daftar: T[]) => daftar.flatMap((_, i) => i % 2 ? [] : [daftar.slice(i, i + 2)]);

export function PemutarAmalan({ isi, akhir }: { isi: IsiAmalan; akhir?: ReactNode }) {
  const [posisi, setPosisi] = useState(0);
  const [ulangan, setUlangan] = useState(0);
  // Ulangan kembali ke nol supaya video tidak berputar sendiri saat slidenya dibuka lagi.
  const pindah = (tujuan: number) => { setUlangan(0); setPosisi(tujuan); };
  const [jawaban, setJawaban] = useState<Record<number, number>>({});

  const videoSumber = isi.sumber.find((s) => s.jenis === "video");
  const videoId = idYoutube(videoSumber?.url);

  // Satu gagasan per slide supaya muat di layar tanpa digulir.
  const slide: { bagian: string; isi: ReactNode }[] = [];
  const tambah = (bagian: string, ...daftar: ReactNode[]) => daftar.forEach((d) => slide.push({ bagian, isi: <div className="layar-amalan">{d}</div> }));

  tambah("Pembuka", <p className="poin"><TeksCampur teks={isi.pembuka.teks} /></p>, ...isi.pembuka.dalil.map((d) => <BlokDalil dalil={d} />));

  isi.langkah.forEach((langkah, i) => {
    const hitung = `Langkah ${i + 1} dari ${isi.langkah.length}`;
    const judul = <h3 className="judul-langkah"><TeksCampur teks={langkah.judul} /></h3>;
    const teks = <p className="poin"><TeksCampur teks={langkah.teks} /></p>;
    const catatan = langkah.catatan?.split("\n").map((c) => <p className="catatan-amalan" key={c}><TeksCampur teks={c} /></p>);
    const dalil = langkah.dalil ?? [];
    if (langkah.gambar) {
      langkah.gambar.forEach((g, j) => tambah("Langkah", <div className="slide-gambar">
        <div className="teks-gambar">
          <p className="hitung">{hitung}</p>
          {judul}
          {j === 0 && teks}
          {g.keterangan && <p className="keterangan-gambar"><TeksCampur teks={g.keterangan} /></p>}
        </div>
        <figure>
          <img src={g.berkas} width={1080} height={720} alt={g.alt} />
          <figcaption>Ilustrasi dibuat dengan AI.</figcaption>
        </figure>
      </div>));
      if (catatan) tambah("Langkah", <><p className="hitung">{hitung}, catatan</p>{judul}{catatan}</>);
    } else tambah("Langkah", <><p className="hitung">{hitung}</p>{judul}{teks}{catatan}</>);
    tambah("Langkah", ...dalil.map((d, j) => <>
      <p className="hitung">{hitung}, dalil{dalil.length > 1 && ` ${j + 1} dari ${dalil.length}`}</p>
      {judul}
      <BlokDalil dalil={d} />
    </>));
  });

  if (isi.urutan_langkah) {
    const judul = <h3 className="judul-langkah">Urutan dan jumlah basuhan</h3>;
    tambah("Urutan", <>{judul}<p className="poin"><TeksCampur teks={isi.urutan_langkah.teks} /></p></>, ...isi.urutan_langkah.dalil.map((d) => <>{judul}<BlokDalil dalil={d} /></>));
  }

  tambah("Sunah", ...berdua(isi.sunah ?? []).map((pasangan) => <>
    <h3 className="judul-langkah">Amalan sunah</h3>
    <ul className="daftar-sunah">
      {pasangan.map((s) => (
        <li key={s.judul}>
          <strong><TeksCampur teks={s.judul} /></strong>
          <p><TeksCampur teks={s.teks} /></p>
          <p className="dalil-sumber">
            <a href={s.url} target="_blank" rel="noreferrer"><TeksCampur teks={s.sumber} /></a>
          </p>
        </li>
      ))}
    </ul>
  </>));

  if (isi.mazhab) {
    const judul = <h3 className="judul-langkah">Pendapat empat mazhab</h3>;
    const sumber = <p className="dalil-sumber">Sumber: <TeksCampur teks={isi.mazhab.sumber} /></p>;
    tambah("Mazhab", <>{judul}<p className="poin"><TeksCampur teks={isi.mazhab.pengantar} /></p>{sumber}</>, ...berdua(isi.mazhab.baris).map((baris) => <>
      {judul}
      <table className="tabel-mazhab">
        <thead>
          <tr>
            <th scope="col">Bagian</th>
            <th scope="col">Hanafi</th>
            <th scope="col">Maliki</th>
            <th scope="col">Syafi&apos;i</th>
            <th scope="col">Hanbali</th>
            <th scope="col">Halaman</th>
          </tr>
        </thead>
        <tbody>
          {baris.map((b) => (
            <tr key={b.bagian}>
              <th scope="row"><TeksCampur teks={b.bagian} /></th>
              <td data-kolom="Hanafi"><TeksCampur teks={b.hanafi} /></td>
              <td data-kolom="Maliki"><TeksCampur teks={b.maliki} /></td>
              <td data-kolom="Syafi'i"><TeksCampur teks={b.syafii} /></td>
              <td data-kolom="Hanbali"><TeksCampur teks={b.hanbali} /></td>
              <td data-kolom="Halaman"><TeksCampur teks={b.halaman} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>));
    if (isi.mazhab.catatan.length > 0) tambah("Mazhab", <>
      {judul}
      <ul className="catatan-mazhab">
        {isi.mazhab.catatan.map((c, i) => <li key={i}><TeksCampur teks={c} /></li>)}
      </ul>
    </>);
  }

  isi.latihan?.forEach((soal, indeks) => {
    const dipilih = jawaban[indeks];
    const tepat = dipilih === soal.jawaban;
    tambah("Latihan", <>
        <p className="hitung">Latihan {indeks + 1} dari {isi.latihan.length}</p>
        <fieldset className="pilihan-latihan">
          <legend className="tanya-latihan"><TeksCampur teks={soal.tanya} /></legend>
          <div className="daftar-opsi">
            {soal.pilihan.map((teks, i) => {
              const nomor = i + 1;
              return (
                <label className="opsi-latihan" key={nomor}>
                  <input
                    type="radio"
                    name={`latihan-${indeks}`}
                    value={nomor}
                    checked={dipilih === nomor}
                    onChange={() => setJawaban((j) => ({ ...j, [indeks]: nomor }))}
                  />
                  <span><TeksCampur teks={teks} /></span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {dipilih !== undefined && (
          <div className={tepat ? "umpan-balik" : "umpan-balik belum-tepat"}>
            <p className="status-jawaban">
              {tepat ? (
                <svg className="ikon-status" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg className="ikon-status" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              )}
              <span>{tepat ? "Jawaban tepat" : "Belum tepat"}</span>
            </p>
            <p><TeksCampur teks={soal.penjelasan} /></p>
          </div>
        )}
    </>);
  });

  if (videoSumber && videoId) {
    const mulai = detik(videoSumber.menit_awal);
    const selesai = detik(videoSumber.menit_akhir);
    const rentang = { mulai: Number.isFinite(mulai) ? mulai : 0, selesai: Number.isFinite(selesai) ? selesai : 0 };
    slide.push({ bagian: "Video", isi: (
      <figure className="video">
        <Video key={ulangan} id={videoId} judul={videoSumber.judul} rentang={rentang} ulangan={ulangan} />
        <figcaption>
          <TeksCampur teks={videoSumber.judul} />, {videoSumber.ustadz}
          {videoSumber.menit_awal && videoSumber.menit_akhir ? `, menit ${videoSumber.menit_awal} sampai ${videoSumber.menit_akhir}` : ""}
          {videoSumber.keterangan ? ` (${videoSumber.keterangan})` : ""}
        </figcaption>
        <button className="sek" onClick={() => setUlangan((n) => n + 1)}>Ulangi potongan</button>
        <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}${Number.isFinite(mulai) ? `&t=${mulai}s` : ""}`} target="_blank" rel="noreferrer">Buka di YouTube jika video tidak bisa diputar</a>
      </figure>
    ) });
  }

  slide.push({ bagian: "Selesai", isi: <div className="tanpa"><h3>Pelajaran selesai</h3>{akhir}</div> });

  return (
    <KerangkaPemutar judul={isi.judul} bagian={daftarBagian(slide)} posisi={posisi} terakhir={slide.length - 1} pindah={pindah} sumber={isi.sumber}>
      <Fragment key={posisi}>{slide[posisi].isi}</Fragment>
    </KerangkaPemutar>
  );
}

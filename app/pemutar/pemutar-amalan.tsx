"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import type { Dalil, IsiAmalan } from "../../lib/amalan.ts";
import { pilih, type Bahasa } from "../../lib/bahasa.ts";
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

export function PemutarAmalan({ bahasa = "id", isi, akhir }: { bahasa?: Bahasa; isi: IsiAmalan; akhir?: ReactNode }) {
  const t = pilih(bahasa);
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

  tambah(t("Pembuka", "Introduction"), <p className="poin"><TeksCampur teks={isi.pembuka.teks} /></p>, ...isi.pembuka.dalil.map((d) => <BlokDalil dalil={d} />));

  isi.langkah.forEach((langkah, i) => {
    const hitung = `${t("Langkah", "Step")} ${i + 1} ${t("dari", "of")} ${isi.langkah.length}`;
    const judul = <h3 className="judul-langkah"><TeksCampur teks={langkah.judul} /></h3>;
    const teks = <p className="poin"><TeksCampur teks={langkah.teks} /></p>;
    const catatan = langkah.catatan?.split("\n").map((c) => <p className="catatan-amalan" key={c}><TeksCampur teks={c} /></p>);
    const dalil = langkah.dalil ?? [];
    if (langkah.gambar) {
      langkah.gambar.forEach((g, j) => tambah(t("Langkah", "Step"), <div className="slide-gambar">
        <div className="teks-gambar">
          <p className="hitung">{hitung}</p>
          {judul}
          {j === 0 && teks}
          {g.keterangan && <p className="keterangan-gambar"><TeksCampur teks={g.keterangan} /></p>}
        </div>
        <figure>
          <img src={g.berkas} width={1080} height={720} alt={g.alt} />
          <figcaption>{t("Ilustrasi dibuat dengan AI.", "Illustration made with AI.")}</figcaption>
        </figure>
      </div>));
      if (catatan) tambah(t("Langkah", "Step"), <><p className="hitung">{hitung}, {t("catatan", "notes")}</p>{judul}{catatan}</>);
    } else tambah(t("Langkah", "Step"), <><p className="hitung">{hitung}</p>{judul}{teks}{catatan}</>);
    tambah(t("Langkah", "Step"), ...dalil.map((d, j) => <>
      <p className="hitung">{hitung}, {t("dalil", "evidence")}{dalil.length > 1 && ` ${j + 1} ${t("dari", "of")} ${dalil.length}`}</p>
      {judul}
      <BlokDalil dalil={d} />
    </>));
  });

  if (isi.urutan_langkah) {
    const judul = <h3 className="judul-langkah">{t("Urutan dan jumlah basuhan", "Order and number of washes")}</h3>;
    tambah(t("Urutan", "Order"), <>{judul}<p className="poin"><TeksCampur teks={isi.urutan_langkah.teks} /></p></>, ...isi.urutan_langkah.dalil.map((d) => <>{judul}<BlokDalil dalil={d} /></>));
  }

  tambah(t("Sunah", "Sunnah"), ...berdua(isi.sunah ?? []).map((pasangan) => <>
    <h3 className="judul-langkah">{t("Amalan sunah", "Sunnah acts")}</h3>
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
    const judul = <h3 className="judul-langkah">{t("Pendapat empat mazhab", "Views of the four madhhabs")}</h3>;
    const sumber = <p className="dalil-sumber">{t("Sumber", "Source")}: <TeksCampur teks={isi.mazhab.sumber} /></p>;
    tambah(t("Mazhab", "Madhhabs"), <>{judul}<p className="poin"><TeksCampur teks={isi.mazhab.pengantar} /></p>{sumber}</>, ...berdua(isi.mazhab.baris).map((baris) => <>
      {judul}
      <table className="tabel-mazhab">
        <thead>
          <tr>
            <th scope="col">{t("Bagian", "Part")}</th>
            <th scope="col">Hanafi</th>
            <th scope="col">Maliki</th>
            <th scope="col">{t("Syafi'i", "Shafi'i")}</th>
            <th scope="col">Hanbali</th>
            <th scope="col">{t("Halaman", "Page")}</th>
          </tr>
        </thead>
        <tbody>
          {baris.map((b) => (
            <tr key={b.bagian}>
              <th scope="row"><TeksCampur teks={b.bagian} /></th>
              <td data-kolom="Hanafi"><TeksCampur teks={b.hanafi} /></td>
              <td data-kolom="Maliki"><TeksCampur teks={b.maliki} /></td>
              <td data-kolom={t("Syafi'i", "Shafi'i")}><TeksCampur teks={b.syafii} /></td>
              <td data-kolom="Hanbali"><TeksCampur teks={b.hanbali} /></td>
              <td data-kolom={t("Halaman", "Page")}><TeksCampur teks={b.halaman} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>));
    if (isi.mazhab.catatan.length > 0) tambah(t("Mazhab", "Madhhabs"), <>
      {judul}
      <ul className="catatan-mazhab">
        {isi.mazhab.catatan.map((c, i) => <li key={i}><TeksCampur teks={c} /></li>)}
      </ul>
    </>);
  }

  isi.latihan?.forEach((soal, indeks) => {
    const dipilih = jawaban[indeks];
    const tepat = dipilih === soal.jawaban;
    tambah(t("Latihan", "Practice"), <>
        <p className="hitung">{t("Latihan", "Practice")} {indeks + 1} {t("dari", "of")} {isi.latihan.length}</p>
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
              <span>{tepat ? t("Jawaban tepat", "Correct") : t("Belum tepat", "Not quite")}</span>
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
        <Video bahasa={bahasa} key={ulangan} id={videoId} judul={videoSumber.judul} rentang={rentang} ulangan={ulangan} />
        <figcaption>
          <TeksCampur teks={videoSumber.judul} />, {videoSumber.ustadz}
          {videoSumber.menit_awal && videoSumber.menit_akhir ? t(`, menit ${videoSumber.menit_awal} sampai ${videoSumber.menit_akhir}`, `, ${videoSumber.menit_awal} to ${videoSumber.menit_akhir}`) : ""}
          {videoSumber.keterangan ? ` (${videoSumber.keterangan})` : ""}
        </figcaption>
        <button className="sek" onClick={() => setUlangan((n) => n + 1)}>{t("Ulangi potongan", "Replay clip")}</button>
        <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}${Number.isFinite(mulai) ? `&t=${mulai}s` : ""}`} target="_blank" rel="noreferrer">{t("Buka di YouTube jika video tidak bisa diputar", "Open on YouTube if the video does not play")}</a>
      </figure>
    ) });
  }

  slide.push({ bagian: t("Selesai", "Finish"), isi: <div className="tanpa"><h3>{t("Pelajaran selesai", "Lesson finished")}</h3>{akhir}</div> });

  return (
    <KerangkaPemutar bahasa={bahasa} judul={isi.judul} bagian={daftarBagian(slide)} posisi={posisi} terakhir={slide.length - 1} pindah={pindah} sumber={isi.sumber}>
      <Fragment key={posisi}>{slide[posisi].isi}</Fragment>
    </KerangkaPemutar>
  );
}

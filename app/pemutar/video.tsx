"use client";

import { useEffect, useRef, useState } from "react";
import { potonganUntukWaktu, type TerjemahanUcapan, type RentangVideo } from "../../lib/terjemahan-ucapan.ts";
import { pilih, type Bahasa } from "../../lib/bahasa.ts";
import { TeksCampur } from "../teks-campur.tsx";

type PemutarYouTube = { getIframe(): HTMLIFrameElement; getCurrentTime(): number; getPlayerState(): number; destroy(): void };
type APIYouTube = { Player: new (iframe: HTMLIFrameElement, opsi: { events: { onReady(): void; onStateChange(): void } }) => PemutarYouTube };
declare global { interface Window { YT?: APIYouTube; onYouTubeIframeAPIReady?: () => void } }
let api: Promise<APIYouTube> | undefined;
function muatAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return api ??= new Promise<APIYouTube>((resolve, reject) => {
    const sebelumnya = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { sebelumnya?.(); resolve(window.YT!); };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => { api = undefined; script.remove(); reject(new Error("YouTube API tidak bisa dimuat")); };
    document.head.append(script);
  });
}

export function PanelUcapan({ bahasa = "id", terjemahan, waktu, rentang }: { bahasa?: Bahasa; terjemahan: TerjemahanUcapan; waktu: number; rentang: RentangVideo }) {
  const potongan = potonganUntukWaktu(terjemahan, waktu, rentang);
  return <div className="terjemahan-ucapan" aria-live="polite" aria-atomic="true">
    {potongan && <>{potongan.ayat && <p><bdi lang="ar" dir="rtl">{potongan.ayat.arab}</bdi></p>}<p><TeksCampur teks={potongan.teks} /></p>{potongan.contoh_salah && <mark>{pilih(bahasa)("contoh salah", "wrong example")}</mark>}</>}
  </div>;
}

export function Video({ bahasa, id, judul, rentang, ulangan, terjemahan }: { bahasa: Bahasa; id: string; judul: string; rentang: RentangVideo; ulangan: number; terjemahan?: TerjemahanUcapan }) {
  const iframe = useRef<HTMLIFrameElement>(null);
  const [waktu, setWaktu] = useState(Number.NaN);
  useEffect(() => {
    if (!terjemahan) return;
    let ditutup = false;
    let player: PemutarYouTube | undefined;
    let interval: ReturnType<typeof setInterval> | undefined;
    const baca = () => { if (!ditutup && player) setWaktu(player.getCurrentTime()); };
    const berubah = () => {
      clearInterval(interval);
      baca();
      if (!ditutup && player?.getPlayerState() === 1) interval = setInterval(baca, 250);
    };
    const digeser = (event: MessageEvent) => {
      if (!player || event.source !== player.getIframe().contentWindow || event.origin !== "https://www.youtube.com" || typeof event.data !== "string") return;
      try {
        const pesan = JSON.parse(event.data);
        // Seek saat jeda tidak selalu mengirim onStateChange; gunakan kiriman waktu iframe tanpa polling.
        if (pesan.event === "infoDelivery" && Number.isFinite(pesan.info?.currentTime) && player?.getPlayerState() !== 1) setWaktu(pesan.info.currentTime);
      } catch { /* Pesan lain dari iframe bukan data pemutar. */ }
    };
    window.addEventListener("message", digeser);
    muatAPI().then((YT) => {
      if (!ditutup && iframe.current) player = new YT.Player(iframe.current, { events: { onReady: berubah, onStateChange: berubah } });
    }).catch(() => { if (!ditutup) setWaktu(Number.NaN); }); // Video dan tautan YouTube tetap tersedia jika API diblokir.
    return () => { ditutup = true; window.removeEventListener("message", digeser); clearInterval(interval); player?.destroy(); };
  }, [terjemahan]);
  return <>
    <iframe ref={iframe} title={`Video ${judul}`} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture"
      src={`https://www.youtube.com/embed/${encodeURIComponent(id)}?start=${rentang.mulai}&end=${rentang.selesai}&rel=0&playsinline=1&enablejsapi=1&fs=0${ulangan > 0 ? "&autoplay=1" : ""}`} />
    {terjemahan && <PanelUcapan bahasa={bahasa} terjemahan={terjemahan} waktu={waktu} rentang={rentang} />}
  </>;
}

// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { Video } from "../app/pemutar/video.tsx";

test("terjemahan mengikuti pemutaran dan geser waktu saat jeda", async () => {
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  let waktu = 4;
  let status = 1;
  let peristiwa!: { onReady(): void; onStateChange(): void };
  const destroy = vi.fn();
  window.YT = { Player: class {
    iframe: HTMLIFrameElement;
    constructor(iframe: HTMLIFrameElement, opsi: { events: typeof peristiwa }) {
      this.iframe = iframe;
      Object.defineProperty(iframe, "contentWindow", { value: window });
      peristiwa = opsi.events;
    }
    getIframe() { return this.iframe; }
    getCurrentTime() { return waktu; }
    getPlayerState() { return status; }
    destroy() { destroy(); }
  } };
  const wadah = document.createElement("div");
  const root = createRoot(wadah);
  const terjemahan = { video: "contoh00000", potongan: [
    { mulai: 3, selesai: 6, teks: "Potongan pertama." },
    { mulai: 6, selesai: 9, teks: "Potongan kedua." },
    { mulai: 9, selesai: 12, teks: "Potongan ketiga." },
  ] };
  try {
    await act(async () => { root.render(<Video bahasa="id" id="contoh00000" judul="uji" rentang={{ mulai: 4, selesai: 11 }} ulangan={0} terjemahan={terjemahan} />); });
    const panel = wadah.querySelector('[aria-live="polite"]')!;
    const iframe = wadah.querySelector("iframe")!;
    const pesan = (detik: number, origin = "https://www.youtube.com", source = iframe.contentWindow) => window.dispatchEvent(new MessageEvent("message", { origin, source, data: JSON.stringify({ event: "infoDelivery", info: { currentTime: detik } }) }));
    await act(async () => { peristiwa.onReady(); });
    expect(panel.textContent).toBe("Potongan pertama.");
    waktu = 6;
    await act(async () => { vi.advanceTimersByTime(250); });
    expect(panel.textContent).toBe("Potongan kedua.");
    status = 2;
    await act(async () => { peristiwa.onStateChange(); });
    await act(async () => { pesan(9, "https://contoh.invalid"); });
    expect(panel.textContent).toBe("Potongan kedua.");
    await act(async () => { pesan(9); });
    expect(panel.textContent).toBe("Potongan ketiga.");
    await act(async () => { pesan(11); });
    expect(panel.textContent).toBe("");
    await act(async () => { pesan(3); });
    expect(panel.textContent).toBe("");
  } finally {
    await act(async () => { root.unmount(); });
    expect(destroy).toHaveBeenCalledOnce();
    wadah.remove();
    delete window.YT;
  }
});

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

import { TeksCampur } from "./teks-campur.tsx";

export function PenjelasanIstilah({ istilah }: { istilah: [string, string][] }) {
  return <>{istilah.map(([kata, arti]) => <p className="arti-istilah" key={kata}><strong>{kata}</strong>: <TeksCampur teks={arti} /></p>)}</>;
}

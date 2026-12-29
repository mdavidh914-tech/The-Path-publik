import type { ReactNode } from "react";
import { Atkinson_Hyperlegible_Next, Scheherazade_New } from "next/font/google";
import "./tokens.css";
import "./gaya.css";

// Diunduh saat build lalu disajikan dari situs sendiri; browser pengunjung tidak menghubungi Google Fonts.
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson" });
const scheherazade = Scheherazade_New({ weight: "400", subsets: ["arabic"], variable: "--font-scheherazade" });

export const metadata = { title: "The Path" };

export default function TataLetak({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${atkinson.variable} ${scheherazade.variable}`}>
      <body>{children}</body>
    </html>
  );
}

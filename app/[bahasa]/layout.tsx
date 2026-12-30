import type { ReactNode } from "react";
import { Dokumen } from "../dokumen.tsx";

export const metadata = { title: "The Path" };

export const dynamicParams = false;

export const generateStaticParams = () => [{ bahasa: "id" }, { bahasa: "en" }];

export default async function TataLetak({ children, params }: { children: ReactNode; params: Promise<{ bahasa: string }> }) {
  return <Dokumen bahasa={(await params).bahasa}>{children}</Dokumen>;
}

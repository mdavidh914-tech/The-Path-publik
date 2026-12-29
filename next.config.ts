import type { NextConfig } from "next";

const config: NextConfig = {
  // standalone: image Docker hanya berisi server dan dependensi yang benar-benar dipakai.
  output: "standalone",
  // Alamat login dan halaman guru yang lama (ADR 0008) diarahkan, bukan dibiarkan 404.
  // "/api/:path*" juga dipakai pemeriksaan kesehatan saat pemasangan; kalau 404, versi baru ditolak.
  redirects: async () => ["/masuk", "/majelis", "/murid", "/murid/:id", "/api/:path*"].map((source) => ({ source, destination: "/pelajaran", permanent: false })),
};

export default config;

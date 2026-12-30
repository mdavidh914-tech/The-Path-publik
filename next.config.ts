import type { NextConfig } from "next";

const config: NextConfig = {
  // standalone: image Docker hanya berisi server dan dependensi yang benar-benar dipakai.
  output: "standalone",
  experimental: { globalNotFound: true }, // tata letak ada di [bahasa], jadi 404 punya halaman utuh sendiri
  // Berkas halaman ada di app/[bahasa]; alamat Indonesia tetap tanpa awalan.
  rewrites: async () => [{ source: "/", destination: "/id" }, { source: "/pelajaran/:sisa*", destination: "/id/pelajaran/:sisa*" }],
  // Alamat login dan halaman guru yang lama (ADR 0008) diarahkan, bukan dibiarkan 404.
  // "/api/:path*" juga dipakai pemeriksaan kesehatan saat pemasangan; kalau 404, versi baru ditolak.
  redirects: async () => [
    { source: "/id", destination: "/", permanent: false },
    { source: "/id/:sisa+", destination: "/:sisa+", permanent: false },
    ...["/masuk", "/majelis", "/murid", "/murid/:id", "/api/:path*"].map((source) => ({ source, destination: "/pelajaran", permanent: false })),
  ],
};

export default config;

# The Path

Bahasa Indonesia | [English](README.en.md)

[![Pemeriksaan](https://github.com/mdavidh914-tech/The-Path/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mdavidh914-tech/The-Path/actions/workflows/ci.yml)

Tempat belajar membaca Al-Quran dan salat dalam bahasa Indonesia dan Inggris, sedikit demi sedikit. Bisa dibuka di HP, laptop, atau TV, sendiri maupun bersama-sama. Gratis dan tidak perlu mendaftar.

**[Buka The Path](https://thepath.davidlab.web.id)** · [Laporkan kesalahan](https://github.com/mdavidh914-tech/The-Path/issues/new?template=koreksi.yml) · [Panduan menulis pelajaran](pelajaran/README.md) · [Riwayat versi](CHANGELOG.md)

[![Beranda The Path dengan tiga pilihan: Huruf, Tajwid, dan Salat](docs/gambar/beranda.webp)](https://thepath.davidlab.web.id)

## Yang bisa dipelajari

- **Huruf** (28 pelajaran): tempat keluar tiap huruf hijaiyah, cara membacanya, contoh video, dan latihan.
- **Menyambung dan membaca** (5 pelajaran): harakat pendek, huruf bersambung, sukun, tasydid, dan tanwin.
- **Salat** (1 pelajaran): wudu langkah demi langkah, lengkap dengan dalil dan perbedaan empat mazhab.
- **Tajwid** (sedang disusun): aturan membaca, setelah mengenal huruf.

Setiap pelajaran dibagi menjadi slide pendek. Pindah slide dengan tombol, panah di keyboard, atau geseran jari. Untuk TV dan proyektor ada mode layar penuh.

<p>
  <img src="docs/gambar/wudu.webp" align="top" width="68%" alt="Slide wudu di laptop: basuh telapak tangan, tiga kali">
  <img src="docs/gambar/huruf-hp.webp" align="top" width="27%" alt="Slide pertama pelajaran huruf ع di HP">
</p>

## Dari mana materinya

- Contoh bacaan huruf memakai video Syaikh Dr. Aiman Rusydi Suwaid. Tiap pelajaran mencantumkan sumbernya, dengan menit video atau halaman kitab.
- Teks ayat disalin dari [Tanzil Project](https://tanzil.net) (Utsmani, [CC BY 3.0](https://tanzil.net/docs/text_license)). `npm run periksa` menolak ayat yang berbeda satu harakat pun dari teks itu.
- Arti ayat mengikuti [Terjemahan Kemenag](https://quran.kemenag.go.id). Halaman Inggris memakai terjemahan terbitan Noor International Center versi 1.1.2 dari [QuranEnc.com](https://quranenc.com/en/browse/english_saheeh).
- Sebagian arti hadis berasal dari [HadeethEnc.com](https://hadeethenc.com/id/home) (bahasa Indonesia v1.22.0, bahasa Inggris v1.25.0).
- Setiap perubahan pelajaran ditinjau sebelum terbit.

Menemukan salah harakat, dalil, atau penjelasan? [Buka issue](https://github.com/mdavidh914-tech/The-Path/issues/new?template=koreksi.yml) dan sebutkan pelajaran serta nomor slidenya.

## Menjalankan di komputer

Perlu Node.js 24. Tidak ada database atau kunci rahasia yang harus disiapkan.

```bash
git clone https://github.com/mdavidh914-tech/The-Path.git
cd The-Path
npm ci
npm run dev
```

Lalu buka http://localhost:3000. Situsnya dibuat dengan Next.js, dan tiap pelajaran adalah satu file YAML.

| Folder | Isi |
| --- | --- |
| [`pelajaran/`](pelajaran/README.md) | Isi pelajaran dan aturan penulisannya |
| `app/` | Halaman dan pemutar slide |
| `lib/` | Pembaca dan pemeriksa pelajaran |
| [`docs/adr/`](docs/adr) | Keputusan proyek beserta alasannya |
| [`GLOSSARY.md`](GLOSSARY.md) | Arti istilah yang dipakai di proyek |

Sebelum mengirim perubahan, jalankan `npm run typecheck`, `npm test`, dan `npm run periksa`.

## Ikut membantu

Koreksi dan saran boleh dikirim lewat issue atau pull request. Caranya ada di [CONTRIBUTING.md](CONTRIBUTING.md), dan [aturan perilaku](CODE_OF_CONDUCT.md) berlaku untuk semua. Pertanyaan dan ide boleh dibuka di [forum](https://github.com/mdavidh914-tech/The-Path/discussions). Celah keamanan dilaporkan [secara tertutup](https://github.com/mdavidh914-tech/The-Path/security/advisories/new).

## Lisensi dan kredit

Kodenya berlisensi [MIT](LICENSE). Lisensi itu tidak mencakup isi `pelajaran/`, `inggris/`, `terjemahan-ucapan/`, `data/`, dan `public/gambar/`. Teks ayat, terjemahan, hadis, dan video mengikuti ketentuan pemiliknya masing-masing, jadi periksa izinnya sebelum memakai ulang.

Foto beranda berasal dari koleksi The Cleveland Museum of Art: [mushaf Kufi](https://clevelandart.org/art/1933.493), [mushaf Spanyol](https://clevelandart.org/art/1933.440), dan [mihrab Isfahan](https://clevelandart.org/art/1962.23). Ilustrasi wudu dibuat dengan AI.

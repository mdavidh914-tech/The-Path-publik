# The Path

[![Pemeriksaan](https://github.com/mdavidh914-tech/The-Path-publik/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mdavidh914-tech/The-Path-publik/actions/workflows/ci.yml)

Tempat belajar membaca Al-Quran dan salat dalam bahasa Indonesia, sedikit demi sedikit. Guru bisa menayangkannya di depan kelas, murid bisa membukanya sendiri di HP. Gratis dan tidak perlu mendaftar.

**[Buka The Path](https://thepath.davidlab.web.id)** · [Laporkan kesalahan](https://github.com/mdavidh914-tech/The-Path-publik/issues/new) · [Panduan menulis pelajaran](pelajaran/README.md)

[![Beranda The Path dengan tiga pilihan: Huruf, Tajwid, dan Salat](docs/gambar/beranda.webp)](https://thepath.davidlab.web.id)

## Yang bisa dipelajari

| Materi | Isi | Status |
| --- | --- | --- |
| Huruf | 28 huruf hijaiyah: tempat keluarnya, cara membacanya, contoh video, dan latihan | 28 pelajaran |
| Salat | Wudu langkah demi langkah, lengkap dengan dalil dan perbedaan empat mazhab | 1 pelajaran |
| Tajwid | Aturan membaca, setelah mengenal huruf | Sedang disusun |

Setiap pelajaran dibagi menjadi slide pendek. Pindah slide dengan tombol, panah di keyboard, atau geseran jari. Untuk TV dan proyektor ada mode layar penuh.

<p>
  <img src="docs/gambar/wudu.webp" width="68%" alt="Slide wudu di laptop: basuh telapak tangan, tiga kali">
  <img src="docs/gambar/huruf-hp.webp" width="27%" alt="Slide pertama pelajaran huruf ع di HP">
</p>

## Dari mana materinya

- Contoh bacaan huruf memakai video Syaikh Dr. Aiman Rusydi Suwaid. Tiap pelajaran mencantumkan sumbernya, dengan menit video atau halaman kitab.
- Teks ayat disalin dari [Tanzil Project](https://tanzil.net) (Utsmani, [CC BY 3.0](https://tanzil.net/docs/text_license)). `npm run periksa` menolak ayat yang berbeda satu harakat pun dari teks itu.
- Arti ayat mengikuti [Terjemahan Kemenag](https://quran.kemenag.go.id).
- Guru meninjau setiap perubahan pelajaran sebelum terbit.

Menemukan salah harakat, dalil, atau penjelasan? [Buka issue](https://github.com/mdavidh914-tech/The-Path-publik/issues/new) dan sebutkan pelajaran serta nomor slidenya.

## Menjalankan di komputer

Perlu Node.js 24. Tidak ada database atau kunci rahasia yang harus disiapkan.

```bash
git clone https://github.com/mdavidh914-tech/The-Path-publik.git
cd The-Path-publik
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

[The-Path-publik](https://github.com/mdavidh914-tech/The-Path-publik) adalah salinan terbuka dari repo pengembangan. Pull request dari luar belum dibuka, jadi kirim koreksi dan saran lewat issue. Celah keamanan dilaporkan [secara tertutup](https://github.com/mdavidh914-tech/The-Path-publik/security/advisories/new).

## Lisensi dan kredit

Belum ada lisensi. Kodenya boleh dibaca, tetapi hubungi pemilik repo sebelum memakainya ulang.

Foto beranda berasal dari koleksi The Cleveland Museum of Art: [mushaf Kufi](https://clevelandart.org/art/1933.493), [mushaf Spanyol](https://clevelandart.org/art/1933.440), dan [mihrab Isfahan](https://clevelandart.org/art/1962.23). Ilustrasi wudu dibuat dengan AI.

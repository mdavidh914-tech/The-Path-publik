---
version: alpha
name: The Path
description: Tempat belajar Islam bersesi, tenang dan terbaca dari ponsel sampai TV, dengan huruf Arab sebagai pusat halaman.
colors:
  primary: "#17508a"
  paper: "#e4ecf3"
  screen: "#ffffff"
  ink: "#14263a"
  muted: "#506173"
  rule: "#c2cfdb"
  accent: "#17508a"
  accent-ink: "#ffffff"
  soft: "#eef3f7"
  focus: "#b35c00"
  clay: "#8a4a12"
  clay-soft: "#fbeecb"
  warning: "#fbe3a4"
  danger: "#8b3030"
typography:
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.8
  body-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.4
  h3:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.4
  arab-tile:
    fontFamily: Scheherazade New
    fontSize: 56px
    fontWeight: 400
    lineHeight: 104px
  stage-distance:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.875rem
    fontWeight: 400
    lineHeight: 1.6
  sm:
    hero:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 2.25rem
      fontWeight: 700
      lineHeight: 1.08
      letterSpacing: "-0.025em"
    h1:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 2rem
      fontWeight: 600
      lineHeight: 1.3
    h2:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 1.5rem
      fontWeight: 600
      lineHeight: 1.4
  xl:
    hero:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 4rem
      fontWeight: 700
      lineHeight: 1.08
      letterSpacing: "-0.025em"
    h1:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 3rem
      fontWeight: 600
      lineHeight: 1.3
    h2:
      fontFamily: Atkinson Hyperlegible Next
      fontSize: 1.75rem
      fontWeight: 600
      lineHeight: 1.4
rounded:
  outer: 12px
  inner: 6px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "7": 28px
  "8": 32px
  "9": 36px
  "10": 40px
  "12": 48px
  "14": 56px
  "16": 64px
  "20": 80px
  "24": 96px
omitted:
  - section: motion
    reason: Antarmuka belum memakai transisi atau animasi. Aturannya ada di bagian Motion.
components:
  halaman:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  teks-pendukung:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
  tombol-utama:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.inner}"
    padding: 12px
    height: 44px
  tombol-utama-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.accent-ink}"
  tombol-kedua:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.accent}"
    rounded: "{rounded.inner}"
    height: 44px
  ubin-huruf:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.ink}"
    typography: "{typography.arab-tile}"
    padding: 16px 8px
  ubin-huruf-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
  panel:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.outer}"
    padding: 24px
  tanda-contoh-salah:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.ink}"
  pesan-galat:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.danger}"
    rounded: "{rounded.inner}"
    padding: 16px
---

# The Path

Panduan tampilan untuk siapa pun yang mengubah antarmuka, orang maupun agen. Baca seluruhnya sebelum menyentuh `app/`, termasuk saat perubahan data ikut mengubah tampilan.

Urutan yang menang kalau ada yang bertentangan:

1. Keputusan di `docs/adr/` dan istilah di `GLOSSARY.md`.
2. Nilai di `app/tokens.css`. Bagian YAML di atas adalah salinannya; `tests/design-md.test.ts` gagal kalau warna, jarak, atau radius berbeda.
3. Penjelasan di dokumen ini.

## Overview

The Path mengajarkan huruf hijaiyah, tajwid, dan salat sedikit demi sedikit. Orang membukanya sendirian di ponsel, atau bersama-sama di laptop yang disambungkan ke TV.

**Rasanya:** tenang, jelas, dan bersungguh-sungguh. Seperti buku pelajaran yang dicetak rapi, bukan aplikasi yang berebut perhatian.

**Yang dikerjakan setiap halaman:** membawa orang ke satu langkah belajar berikutnya. Huruf Arab atau pertanyaannya selalu menjadi benda terbesar di layar.

**Asal bentuknya:** biru dari ubin mihrab dan kuning dari medali mushaf. Gambar yang dipakai adalah benda sungguhan dari museum, bukan hiasan "bernuansa Islami".

**Pengguna:**

| Siapa | Perangkat | Kebutuhan |
|---|---|---|
| Sendiri | Ponsel, satu tangan | Langsung belajar tanpa login |
| Bersama-sama | Laptop ke TV atau proyektor | Terbaca dari tiga meter, pindah langkah dengan cepat |

**Bukan:** mushaf digital, dasbor data, atau halaman pemasaran.

## Colors

Putih memberi tempat bagi huruf. Biru berarti "bisa ditekan". Warna lain hanya muncul kalau ada artinya.

| Token | Nilai | Dipakai untuk | Jangan dipakai untuk |
|---|---|---|---|
| `paper` | #e4ecf3 | Latar halaman, supaya panel putih terlihat batasnya | Panel |
| `screen` | #ffffff | Panel dan kepala situs | |
| `ink` | #14263a | Teks utama, latar kaki situs | |
| `muted` | #506173 | Teks pendukung, garis tombol kedua | Isi pelajaran |
| `accent` | #17508a | Tombol, tautan, halaman aktif | Hiasan |
| `accent-ink` | #ffffff | Teks di atas `accent` dan `ink` | |
| `soft` | #eef3f7 | Kepala panel | Latar seluruh halaman |
| `rule` | #c2cfdb | Garis pemisah | Batas kontrol; terlalu pucat |
| `focus` | #b35c00 | Garis fokus keyboard | Teks, status |
| `warning` | #fbe3a4 | Latar tanda "contoh salah" di teks video | Ajakan |
| `danger` | #8b3030 | Pesan galat | Jawaban latihan yang belum tepat |
| `clay`, `clay-soft` | #8a4a12, #fbeecb | Umpan balik jawaban latihan yang belum tepat | Hiasan atau pesan galat sistem |

`primary` di YAML adalah nama lain `accent` untuk alat yang memintanya. Di CSS selalu tulis `--color-accent`.

Kontras yang sudah dihitung (WCAG AA meminta 4,5 untuk teks biasa, 3 untuk batas kontrol dan fokus):

| Pasangan | Rasio |
|---|---|
| `ink` di `paper` / `screen` / `soft` | 12,9 / 15,3 / 13,7 |
| `muted` di `paper` / `screen` / `soft` | 5,3 / 6,4 / 5,7 |
| `accent` di `paper` / `screen` / `soft` | 6,9 / 8,2 / 7,4 |
| `accent-ink` di `ink` | 15,4 |
| `focus` di `paper` / `screen` / `soft` / `ink` | 4,0 / 4,7 / 4,2 / 3,3 |
| `focus` di `accent` | 1,7, jangan dipakai; garis fokus harus jatuh di luar permukaan biru |
| `danger` di `paper` / `screen` | 6,9 / 8,2 |
| `rule` di `screen` | 1,6, hanya untuk pemisah |

Belum ada mode gelap. Jangan menambahkannya per halaman.

## Typography

**Atkinson Hyperlegible Next** untuk semua teks Latin, termasuk judul. Bentuk hurufnya sengaja dibuat sulit tertukar, jadi tetap terbaca di TV. **Scheherazade New** untuk semua teks Arab; harakatnya tidak saling menimpa pada kata seperti يَٰٓأَيُّهَا dan ءَامَنُوٓا۟, yang bertabrakan di Amiri Quran. Keduanya dimuat `next/font` di `app/layout.tsx` dan disajikan dari situs sendiri.

- Tiga ketebalan: 400 untuk isi, 600 untuk judul, 700 untuk tombol dan judul beranda.
- Judul besar memakai `clamp()`: `--text-hero`, `--text-h1`, `--text-h2`. Grup `sm` dan `xl` di YAML adalah batas bawah dan atasnya.
- Penjelasan pelajaran minimal `--text-lg`; arti dan keterangan boleh `--text-base` di ponsel. `--text-xs` hanya untuk keterangan kecil.
- Lebar baca: 30em untuk pengantar beranda, 36em untuk penjelasan pelajaran, dan 46em untuk pengantar halaman.
- Judul halaman memakai `text-wrap: balance` dan huruf kapital biasa. Jangan menambah label kecil di atas judul; nomor Unit boleh karena menunjukkan urutan.

### Teks Arab

Bagian ini tidak boleh ditawar.

- Selalu `lang="ar"` dan `dir="rtl"`. Arab di tengah kalimat Indonesia lewat komponen `TeksCampur`, yang membungkusnya dengan `<bdi>`.
- Harakat ditampilkan persis seperti di file pelajaran. Jangan menormalkan, memotong, memberi jarak antarhuruf, menebalkan, atau memiringkannya.
- Tidak ada tulisan latin untuk bacaan (ADR 0002). Nama huruf seperti "Ain" boleh.
- Beri ruang vertikal. Garis dasar Scheherazade New jatuh 0,32em di bawah tengah barisnya, jadi ubin memakai `translateY(-.28em)`. Setelah mengubah ukuran, periksa titik ب, ي dan ekor ع, ح dengan mata.
- Jangan memakai `overflow: hidden` pada wadah yang memuat harakat. `.unit` memakainya untuk sudut membulat; isinya huruf tanpa harakat, dan ubin harakat pendek (`.ubin-tahap`) yang sudah diperiksa di 390 dan 1440 px.

| Tempat | Token |
|---|---|
| Ubin huruf | `--text-arab-tile` |
| Huruf besar saat belajar | `--text-arab-stage` |
| Kata latihan | `--text-arab-reading` |
| Ayat | `--text-arab-verse` |

## Layout

Rancang di 390px dulu, lalu lebarkan.

- Isi dibatasi `--container` (1360px). Pinggir halaman satu token, `--pinggir`: 16px di ponsel, 28px di tablet, 48px di laptop. Kepala, isi, dan kaki memakainya, jadi selalu sejajar.
- Semua jarak memakai `--space-*`. Dalam satu kelompok 8 sampai 16px, antarkelompok 24 sampai 32px, antarbagian 48 sampai 64px.
- CSS ditulis dari ponsel dan dilebarkan dengan `min-width`. Titik ubah hanya dua: 640px dan 1000px.
- `app/gaya.css` untuk seluruh situs, `app/pemutar/pemutar.css` untuk layar belajar. Kelas yang tidak dipakai lagi dihapus; tes menjaganya.
- Tidak ada gulir mendatar pada lebar berapa pun.

| Bagian | Ponsel | Laptop dan TV |
|---|---|---|
| Pilihan di beranda | Kartu mendatar, bertumpuk | Tiga kolom |
| Unit | Satu panel, baris dibatasi garis | Satu panel, lima kolom dibatasi garis |
| Ubin huruf | Tiga kolom | Mengisi baris, minimal 136px |
| Layar belajar | Slide setinggi jendela, tombol di bawah | Slide setinggi jendela; "Layar penuh" memenuhi layar dengan teks 30px, gambar di kiri dan teks di kanan |

**Slide.** Di laptop, TV, dan HP tegak yang umum, isi satu slide muat tanpa digulir. Isi yang kepanjangan dipecah menjadi slide baru. Arti istilah tajwid mendapat slide sendiri, sekali saja saat istilahnya pertama muncul, paling banyak empat per slide. Teks Arab boleh mengecil sampai 60% dan teks penjelasan sampai 85% supaya muat; kalau tetap tidak muat, misalnya di HP kecil atau HP yang dimiringkan, ukurannya kembali penuh dan isi slide digulir. Di HP, pindah slide dengan tombol atau geser ke samping.

**Remote presentasi.** Page Down dan panah kanan maju, Page Up dan panah kiri mundur. Slide yang masih panjang digulir dulu sebelum pindah. F5 ditahan saat layar penuh supaya pelajaran tidak kembali ke awal.

**Mode jarak jauh.** Layar penuh di laptop dan TV memakai `--text-stage-distance` (30px) untuk isi dan `--text-stage-support` (24px) untuk keterangan. Jangan memakai ukuran yang lebih kecil di sana.

## Elevation & Depth

Datar. Tidak ada bayangan, kaca buram, atau gradasi.

Sekat dibuat bertingkat, dan tiap tingkat punya satu cara:

1. **Zona halaman:** pita putih selebar layar untuk kepala situs dan pita `ink` untuk kaki situs; sisanya di atas `paper`.
2. **Kelompok** (Unit, topik): satu panel `screen` dengan garis `rule`. Kalau punya judul dan daftar, judulnya di `.kepala-unit` berlatar `soft`.
3. **Isi kelompok** (huruf, baris): garis `rule` saja, tanpa kotak atau latar sendiri.

Panel di dalam panel berarti susunannya perlu disederhanakan.

## Shapes

- `outer` (12px) untuk wadah: panel, gambar besar.
- `inner` (6px) untuk kontrol: tombol, gambar kecil.
- Tidak ada bentuk pil dan tidak ada radius ketiga.
- Garis setebal 1px; 2px untuk menu aktif.

## Motion

Tidak ada transisi atau animasi.

Kalau latihan nanti membutuhkannya:

- Hanya untuk menjelaskan perubahan keadaan, paling lama 200ms, dan hanya `transform` atau `opacity`.
- Tidak ada animasi saat menggulir, elemen yang berulang terus, atau konfeti.
- Huruf dan ayat tidak pernah bergerak.
- Selalu sediakan keadaan diam untuk `prefers-reduced-motion`.

## Voice & Content Strategy

Bahasa Indonesia yang wajar, singkat, dan sopan. Pembaca disapa "kamu".

- **Istilah** mengikuti `GLOSSARY.md`: Pelajaran, Unit, Pengunjung. Jangan membagi pembaca menjadi guru dan murid.
- **Kapital** hanya di awal kalimat dan nama. Tidak ada judul yang seluruhnya kapital.
- **Tombol** menyebut hasilnya: "Mulai dari Hamzah", bukan "Mulai sekarang" atau "Kirim".
- **Kosong** menjelaskan apa yang akan ada dan langkah berikutnya.
- **Galat** menyebut apa yang gagal dan cara memperbaikinya.
- **Belum ada** ditulis apa adanya, "Sedang disusun", dan tidak dibuat seolah bisa dibuka.
- **Jawaban belum tepat** dijelaskan alasannya. Tidak memarahi dan tidak memuji berlebihan.
- Hindari kalimat promosi, tanda seru, emoji, dan tanda pisah panjang.
- Sumber ditulis lengkap: surah dan ayat, kitab, atau video beserta menitnya. Agen tidak boleh mengarang atau mengubah ayat, hadis, harakat, maupun hukum.

## Components

Pakai kelas dan komponen yang ada sebelum membuat yang baru.

| Komponen | Kode | Aturan |
|---|---|---|
| Kerangka halaman | `app/bingkai.tsx` | Dipakai semua halaman. Kepala: merek ke beranda dan menu yang hanya memuat pelajaran yang sudah bisa dibuka, satu baris. Kaki: penjelasan singkat dan sumber isi situs |
| Tombol utama | `.tombol`, `button` | Satu per layar, tinggi minimal 44px |
| Tombol kedua | `button.sek` | Transparan, teks `accent`, garis `muted` |
| Alih bahasa | `app/alih-bahasa.tsx` | Satu tautan di kanan atas ke halaman dan slide yang sama. EN/ID di HP, English/Indonesia mulai 768px. Tanpa bendera, tidak ada di layar penuh |
| Panel Unit | `.unit`, `.kepala-unit` | Nomor, nama, dan jumlah huruf di kepala; daftarnya di bawah |
| Ubin huruf | `.ubin-huruf` | Kotak dalam panel Unit yang dibatasi garis. Seluruhnya bisa ditekan, huruf di atas nama |
| Pilihan di beranda | `.pilihan` | Huruf, Tajwid, Salat setara. Kartu yang bisa dibuka bergaris `accent` dan judulnya tautan; sisanya bertulis "Sedang disusun" |
| Panel | `.panel` | Untuk isi yang memang terpisah, bukan pembungkus bawaan |
| Buka tutup | `<details>` | Sumber, terjemahan, dan pendapat tiap mazhab |
| Pesan galat | `[role=alert]` | Garis dan teks `danger` |
| Layar belajar | `app/pemutar/kerangka.tsx`, `app/pemutar/pemutar.tsx` | Berupa slide: satu gagasan per slide, tombol sebelumnya dan berikutnya selalu di tempat yang sama, nomor slide di tengah, bagian dipilih lewat daftar |
| Layar amalan | `app/pemutar/pemutar-amalan.tsx` | Berbagi kerangka slide dengan layar belajar; urutan: pembuka, langkah, urutan, sunah, mazhab, latihan, video, selesai. Tiap gambar dan tiap dalil mendapat slide sendiri |
| Dalil | `.dalil` | Teks Arab dalam gaya ayat (`lang="ar" dir="rtl"`), arti, lalu tautan sumber; Arab rata kanan, teks Latin rata kiri dalam satu kolom 40em; satu dalil per slide |
| Pilihan jawaban | `.pilihan-latihan`, `.opsi-latihan`, `.umpan-balik` | Radio minimal 44px; hasil ditandai kata dan ikon, penjelasan tampil untuk jawaban tepat maupun belum tepat (`clay`/`clay-soft`), boleh pilih ulang atau lanjut |
| Tabel mazhab | `.tabel-mazhab` | Tabel utuh di 640px ke atas (Bagian, Hanafi, Maliki, Syafi'i, Hanbali, Halaman) dan bertumpuk tanpa gulir mendatar di bawah 640px; empat mazhab setara |
| Arti istilah | `app/istilah.tsx` | Slide sendiri tepat setelah penjelasan yang pertama memakai istilahnya |

**Keadaan** yang wajib ada pada setiap kontrol:

| Keadaan | Tampilan |
|---|---|
| Hover | Tombol menjadi `ink`, ubin menjadi `accent`, tautan bergaris bawah |
| Fokus keyboard | Garis 3px `focus`, berjarak 4px dari kontrol, atau di dalam ubin |
| Ditekan | Garis bawah |
| Nonaktif | Opasitas 0,5, dengan alasan yang terbaca di dekatnya |
| Memuat | Teks yang menyebut apa yang sedang diproses |

### Data yang tampil

- Tidak ada login atau database; semua halaman terbuka dan dibuat saat build (ADR 0008).
- Halaman hanya membaca `pelajaranTerbit()`, yaitu isi file pelajaran yang sudah dibersihkan dari catatan pemeriksaan.
- Saring data di server sebelum menjadi props. Menyembunyikannya dengan CSS tetap mengirimnya ke browser.
- Potongan terjemahan yang bertanda perlu dicek tidak dikirim ke browser (ADR 0007).

### Gambar

- Benda, naskah, dan bangunan Islam yang asli. Tidak ada foto orang.
- Gambar buatan AI hanya untuk memperagakan gerakan di Pelajaran amalan, dengan izin Peninjau. Gayanya anime retro, matanya tidak terlihat, dan gerakannya dicocokkan dengan sumber. Halamannya menulis "Ilustrasi dibuat dengan AI." Di tempat lain gambar buatan AI tetap tidak dipakai.
- Lisensi harus jelas. Tulis sumbernya di halaman dan tautkan ke halaman aslinya.
- Simpan sebagai WebP di `public/gambar/`, isi `width`, `height`, dan `alt` yang menjelaskan bendanya. Gambar di bawah layar pertama memakai `loading="lazy"`. Lebar berkas sekitar dua sampai tiga kali ukuran tampil, dan di bawah 100 KB.
- Potongan ayat pada naskah bukan bahan bacaan, jadi jangan jadikan contoh bacaan.
- Diagram makhraj hanya dari rujukan yang izinnya jelas dan sudah diperiksa Peninjau.

### Rencana: sesi dan kartu latihan

Yang berlaku sekarang di `pemutar.tsx`: huruf, video, penjelasan, latihan, lalu selesai. Pilihan jawaban dengan penjelasan sudah dipakai di `pemutar-amalan.tsx` untuk pelajaran amalan; lima sesi untuk pelajaran huruf di bawah ini belum ada di kode dan menjadi arah yang sudah disepakati.

- Satu huruf terdiri dari lima sesi: kenali, pengucapan, latihan kata, latihan ayat, video.
- Materi tertulis cukup untuk belajar sendiri. Video ada di akhir.
- Satu kartu berisi satu pertanyaan dengan dua sampai empat pilihan.
- Penjelasan muncul setelah memilih, baik jawabannya tepat maupun belum. Boleh mengulang atau melewati.
- Hasil ditandai dengan kata dan ikon, bukan warna saja.
- Kemajuan disimpan di perangkat itu, tanpa login. Tidak ada nyawa, peringkat, atau hitungan hari beruntun.
- Tampilan TV memakai sesi yang sama dengan layar penuh.

## Do's and Don'ts

- Do jadikan huruf Arab atau pertanyaan sebagai benda terbesar di layar.
- Do pakai token. `tests/token-desain.test.ts` menangkap kode warna dan nama huruf yang umum di luar `tokens.css`, tetapi tidak semuanya.
- Do periksa halaman dengan isi sungguhan, bukan daftar kosong.
- Do pertahankan alamat pelajaran yang sudah ada.
- Don't memakai deretan tiga kartu dengan ikon, angka pencapaian palsu, atau testimoni.
- Don't memakai gradasi ungu, kaca buram, cahaya, pola arabesk tempelan, bulan sabit, atau siluet masjid.
- Don't menaruh kartu di dalam kartu, atau membungkus semua hal dengan panel.
- Don't menambah login, akun, atau langkah pendaftaran.
- Don't menandai benar atau salah hanya dengan warna.

## Cara mengubah desain

1. Baca bagian yang terkait di sini dan cari komponen yang sudah ada.
2. Kalau perlu nilai baru, tambahkan ke `app/tokens.css` dan ke YAML di atas dalam commit yang sama.
3. Jalankan:

   ```bash
   npx -y @google/design.md lint DESIGN.md
   npm run typecheck && npm test && npm run periksa && npm run build && npm run aksesibilitas
   ```

4. Buka di browser pada 320, 390, 768, 1440, dan 1920px, termasuk layar penuh. Lihat gambarnya, jangan hanya mengukur.

Selesai kalau semuanya benar:

- [ ] Tidak ada gulir mendatar, teks terpotong, atau galat di konsol.
- [ ] Titik, harakat, dan ekor huruf Arab utuh.
- [ ] Semua bisa dipakai dengan keyboard dan fokusnya terlihat.
- [ ] Sasaran sentuh minimal 44px dan kontras teks minimal 4,5.
- [ ] Keadaan kosong, galat, dan isi panjang sudah dilihat.
- [ ] Layar penuh terbaca dari tiga meter.
- [ ] Tangkapan layar ponsel dan laptop dilampirkan di laporan.

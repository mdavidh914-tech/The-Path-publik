# File Pelajaran

Satu Pelajaran = satu file YAML di `pelajaran/<jalur>/<id>.yaml` (ADR 0003). Periksa dengan `npm run periksa`; pemeriksa juga jalan sebelum commit dan di CI.

Versi Pelajaran = hash SHA-256 isi file (akhir baris CRLF dihitung sebagai LF). File di `main` langsung tampil di situs, jadi perubahan isi disetujui Peninjau sebelum masuk `main` (ADR 0008). `id` dipakai alamat halaman, jadi jangan diganti.

```yaml
jalur: membaca-al-quran
urutan: 3
id: ain                        # unik di dalam satu Jalur
judul: Huruf ع
huruf: ع                       # huruf Arab saja (ADR 0002)
nama_huruf: "'Ain"             # nama huruf boleh latin
sumber:                        # wajib, daftar minimal satu (ADR 0001)
  - id: utama                  # unik di dalam file; dirujuk dari poin[].sumber
    jenis: video               # video atau kitab
    ustadz: Nama Ustadz
    judul: Judul video atau kitab
    url: https://www.youtube.com/watch?v=...   # video: url, menit_awal, menit_akhir
    menit_awal: "0:15"                         # m:ss atau h:mm:ss
    menit_akhir: "4:30"
  - id: tuhfah
    jenis: kitab
    ustadz: Nama Penulis
    judul: Judul kitab
    halaman: "3"               # kitab: halaman, sebagai ganti url dan menit
video:                         # opsional; tanpa video, situs menulis "Belum ada rekaman"
  id: ID_YOUTUBE
  menit_awal: "0:15"
  menit_akhir: "4:30"
poin:                          # 3–5 poin berbahasa Indonesia
  - teks: Penjelasan.
    terjemahan_ai: true        # wajib: true kalau hasil terjemahan AI, false kalau bukan
    perlu_dicek: true          # opsional: istilah belum cocok dengan buku tajwid baku
    sumber: [utama, tuhfah]    # opsional; tanpa ini poin bersandar pada semua Sumber di atas
    verifikasi:                # opsional; tetap lolos, tapi pemeriksa menampilkan peringatan untuk Peninjau
      status: belum_didengar   # belum_didengar atau transkrip_tidak_sepakat
      catatan: "Menit 0:25: WhisperX dan caption berbeda."
latihan:                       # huruf Arab saja; urut huruf berharakat, kata, lalu potongan ayat
  - jenis: huruf
    arab: عَ
  - jenis: kata
    arab: عِلْمٌ               # harus ada persis sebagai kata di teks Tanzil
  - jenis: ayat
    arab: إِيَّاكَ نَعْبُدُ     # deretan kata utuh, sama persis dengan Tanzil pada rujukan
    rujukan: "1:5"             # surat:ayat, atau rentang "2:1-5"
    arti: Arti Indonesia.      # pakai Terjemahan Kemenag (quran.kemenag.go.id); potongan ayat = potongan kalimat yang sesuai
    arti_terjemahan_ai: true   # wajib: true kalau arti hasil terjemahan AI, false kalau dari terjemahan baku
    sumber_arti_belum_dicek: true   # opsional
```

Teks `kata` dan `ayat` dicocokkan dengan salinan Tanzil di `data/tanzil/uthmani.txt` tanpa internet. Salin teksnya dari file itu, jangan diketik ulang: urutan syaddah dan harakat yang berbeda (misalnya hasil normalisasi NFC) membuatnya ditolak. Teks yang memuat `: ` (titik dua lalu spasi) harus diberi tanda kutip agar YAML tidak salah baca.

## Pelajaran amalan

Pelajaran berlangkah seperti wudu memakai `jenis: amalan` (ADR 0009). Bentuk lengkapnya di `lib/amalan.ts`, contohnya `pelajaran/salat/wudu.yaml`.

- Wajib: `jalur`, `urutan`, `id`, `judul`, `ringkasan`, `sumber`, `pembuka`, `langkah` (minimal dua), `latihan` (minimal satu). `urutan_langkah`, `sunah`, dan `mazhab` opsional.
- `sumber` sama dengan Pelajaran huruf. Sumber video pertama menjadi peragaan di akhir Pelajaran.
- Dalil: `jenis` (`ayat` atau `hadis`), `arab`, `arti`, `sumber`, `url`. Ayat juga wajib punya `rujukan`, dan teksnya harus sama persis dengan Tanzil. Salin teks hadis dari sumber yang ditautkan, jangan diketik ulang.
- `catatan` di langkah boleh beberapa baris (`|-`); tiap baris tampil sebagai paragraf sendiri.
- `gambar` di langkah (opsional): daftar `berkas` (WebP 1080 x 720 di `public/gambar/`), `alt`, dan `keterangan` (opsional). Aturan gambarnya di `DESIGN.md`.
- `perlu_dicek` pada dalil berisi catatan untuk Peninjau, misalnya arti yang disusun sendiri. Tetap lolos dengan peringatan, dan tidak tampil di situs.
- `mazhab.baris` mengisi keempat mazhab dan `halaman` kitabnya. Jangan menulis baris yang salah satu mazhabnya belum ada sumbernya.
- Latihan: `tanya`, `pilihan` (2–4), `jawaban` (nomor pilihan yang tepat, dihitung dari 1), `penjelasan`.

## Versi Inggris

Kalimat Inggris ada di `inggris/pelajaran/<jalur>/<id>.yaml` dan `inggris/ucapan/<video>.yaml` (ADR 0010). Kuncinya alamat teks di file Indonesia, dihitung dari 1, misalnya `poin.1.teks`. Kata Arab di dalamnya harus sama dengan kalimat Indonesianya. Gambar yang memuat tulisan punya kembaran berakhiran `-en.webp` di folder yang sama. Setelah file Indonesia berubah, periksa lagi teks Inggrisnya, lalu ganti `asal` dengan versi yang disebut `npm run periksa`.

# Situs berbahasa Indonesia dan Inggris, isinya selalu sama

Pembaca The Path tidak semuanya berbahasa Indonesia. Bahasa Indonesia tetap yang utama; versi Inggris memuat pelajaran yang sama untuk semua kalangan.

- Alamat Indonesia tidak berubah. Halaman Inggris memakai `/en` di depan alamat yang sama, dan tautan bahasa membuka slide yang sama. Tidak ada deteksi bahasa otomatis.
- File di `inggris/` hanya berisi kalimat Inggris. Teks Arab, rujukan, dan menit diambil dari file Indonesia, jadi tidak bisa berbeda.
- Tiap file mencatat `asal`, versi file Indonesia yang diterjemahkan. `npm run periksa` gagal kalau file Indonesianya berubah sebelum teks Inggrisnya diperiksa lagi.
- Arti ayat: terjemahan terbitan Noor International Center dari QuranEnc.com (`english_saheeh`). Arti hadis: HadeethEnc.com kalau cocok dengan lafaz yang dikutip. Keduanya disalin tanpa perubahan, dengan sumbernya. Hadis lain diterjemahkan dari teks Arabnya, ditandai "Our translation", dan disetujui David.
- Nama ditulis dengan ejaan Inggris sederhana tanpa tanda khusus. Contoh bacaan tetap tanpa tulisan latin (ADR 0002).

## Considered Options

- Kolom Inggris di dalam file pelajaran yang sama: ditolak, karena file Indonesia menjadi dua kali lebih panjang dan sulit ditinjau.
- Menerjemahkan otomatis di browser: ditolak, karena arti ayat dan hadis tidak bisa diperiksa sebelum tampil.

# The-Path

Platform belajar Islam, dimulai dari membaca Al-Quran (huruf hijaiyah sampai tajwid). The-Path bukan mushaf digital: ia mengajarkan, bukan menyediakan Al-Quran lengkap untuk dibaca.

## Orang

**Pengunjung**:
Siapa pun yang membuka The-Path, untuk belajar maupun mengajar. Semua mendapat halaman yang sama, tanpa login atau peran (ADR 0008).
_Avoid_: Guru, Murid, Tamu, User, Publik

**Peninjau**:
Orang yang memeriksa dan menyetujui isi Pelajaran sebelum terbit. ADR lama menyebutnya Guru.
_Avoid_: Admin, Ustadz (Ustadz dipakai untuk pemilik Sumber)

## Materi

**Jalur**:
Urutan Pelajaran menuju satu tujuan belajar, misalnya Jalur Membaca Al-Quran atau Jalur Fiqh Sholat.
_Avoid_: Kursus, Kurikulum, Kategori, Topik

**Pelajaran**:
Satu satuan materi berisi satu topik (misalnya satu huruf atau satu hukum tajwid) yang hanya tampil setelah disetujui Peninjau.
_Avoid_: Modul, Lesson, Materi

**Pelajaran amalan**:
Pelajaran yang mengajarkan ibadah langkah demi langkah beserta dalilnya, misalnya wudu (ADR 0009).
_Avoid_: Tutorial, Panduan, Tata cara

**Dalil**:
Ayat atau hadis yang mendasari satu langkah, ditulis dengan teks Arab, arti, dan rujukannya.
_Avoid_: Kutipan, Referensi

**Latihan**:
Daftar contoh bacaan dalam huruf Arab di sebuah Pelajaran yang dibaca satu per satu: huruf berharakat, kata, lalu potongan ayat. Di Pelajaran amalan, Latihan berupa pertanyaan pilihan dengan penjelasan.
_Avoid_: Soal, Kuis, Drill

**Sumber**:
Rujukan asli yang mendasari sebuah Pelajaran: video atau kitab, nama ustadznya, dan bagian yang dirujuk (misalnya menit ke berapa). Setiap Pelajaran wajib punya Sumber.
_Avoid_: Referensi, Source

**Terjemahan Ucapan**:
Teks Indonesia yang berganti mengikuti waktu video dan menerjemahkan ucapan ustadz pada potongan video yang diputar di Pelajaran. Disimpan per video, bukan bagian dari versi Pelajaran (ADR 0006).
_Avoid_: Caption, Subtitle, Takarir, Terjemahan AI

**Perlu Dicek**:
Tanda pada potongan Terjemahan Ucapan yang ucapan Arabnya belum disepakati dua pendengar mesin. Potongan bertanda ini tidak tampil di situs (ADR 0007 dan 0008).
_Avoid_: Belum diverifikasi, Draft, Ragu

**Gaya Mushaf**:
Cara penulisan teks Al-Quran yang ditampilkan: Mushaf Madinah atau Mushaf Standar Indonesia. Keduanya berbeda di sebagian tanda baca, bukan di bacaannya.
_Avoid_: Font, Rasm, Tema

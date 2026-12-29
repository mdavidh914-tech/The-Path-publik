# Ucapan Arab dicek silang dua pendengar mesin, bukan oleh orang yang paham bahasa Arab

> Sebagian diganti [ADR 0008](0008-situs-terbuka-tanpa-login.md): tanpa login dan database, persetujuan lewat pull request.

ADR 0001 butir 4 menjanjikan pemeriksaan oleh orang yang paham bahasa Arab sebelum materi dibuka ke publik. Orang itu belum ada: Guru bisa melafalkan Arab tetapi tidak memahami artinya, dan Guru memilih pemeriksaan oleh AI daripada mencari pemeriksa manusia. Tidak satu pun dari 26 video Sumber punya subtitle buatan manusia; yang ada hanya teks otomatis YouTube.

Keputusannya, khusus untuk ucapan Arab di Terjemahan Ucapan:

- Ucapan didengar oleh dua pendengar mesin yang terpisah: WhisperX (dijalankan di komputer Guru) dan Gemini. Gemini mendengar audio tanpa diberi hasil WhisperX.
- Kata-katanya dianggap pasti kalau keduanya sama setelah harakat diabaikan dan batas waktunya cocok. Harakat hanya ditulis kalau dua kali dengar Gemini memberi harakat yang sama, karena WhisperX tidak menulis harakat.
- Kalau keduanya tidak sepakat, penilai teks terpisah memilih salah satu bacaan yang sesuai konteks: kalimat sekitarnya, huruf yang dibahas, dialek syaikh, dan teks Tanzil untuk ayat. Penilai tidak boleh mengarang bacaan ketiga. Kalau penilai tidak bisa memilih, potongan tetap bertanda Perlu Dicek. Potongan itu disembunyikan dari Pengunjung dan hanya tampil, dengan tandanya, di layar Guru. Catatan pemeriksaannya juga tidak dikirim ke browser Pengunjung.
- Penerjemahan Arab ke Indonesia tetap dikerjakan AI dari teks yang sudah disepakati, dengan batas ADR 0002, 0004, dan 0006.

Ini lebih lemah daripada pemeriksaan manusia: dua mesin bisa sama-sama salah dengan cara yang sama. Kalau kelak ada orang yang paham bahasa Arab, potongan yang dicabut tandanya oleh mesin diperiksa ulang lebih dulu.

## Considered Options

- Menampilkan tanda "perlu dicek" kepada Pengunjung: ditolak oleh Guru. Pengunjung lebih baik tidak melihat potongan yang belum pasti sama sekali.
- Guru mendengar sendiri setiap potongan: ditolak. Guru tidak memahami bahasa Arab, jadi pendengarannya tidak menambah kepastian untuk isi ucapan.
- Subtitle otomatis YouTube sebagai pendengar kedua: tidak dipakai sebagai penentu karena satu video tidak punya, dan teksnya berupa blok yang waktunya tumpang-tindih.

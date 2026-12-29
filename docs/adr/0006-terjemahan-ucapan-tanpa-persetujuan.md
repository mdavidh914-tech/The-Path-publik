# Terjemahan Ucapan tampil tanpa menunggu persetujuan Guru

> Sebagian diganti [ADR 0008](0008-situs-terbuka-tanpa-login.md): tanpa login dan database, persetujuan lewat pull request.

Syaikh di video Sumber berbicara bahasa Arab, jadi setiap potongan video yang diputar di Pelajaran diberi Terjemahan Ucapan: teks Indonesia yang berganti mengikuti waktu video. Terjemahan ini langsung tampil kepada Murid dan Pengunjung sesudah deploy, tanpa menunggu Guru menekan Setujui. Kalau Guru menemukan terjemahan yang keliru, Guru melapor dan perbaikannya langsung di-deploy.

Supaya keputusan ini tidak mengganggu persetujuan per versi (ADR 0001 dan ADR 0003), Terjemahan Ucapan disimpan per video, terpisah dari file Pelajaran. Mengubah terjemahan tidak mengubah versi Pelajaran, jadi 28 Pelajaran yang sudah disetujui tidak berubah status menjadi "ada versi baru".

Batas yang tetap berlaku:

- Ayat yang dibaca Syaikh tetap memakai teks Tanzil dan Terjemahan Kemenag apa adanya (ADR 0004).
- Bunyi yang dilatihkan Syaikh ditulis dalam huruf Arab, tanpa tulisan latin (ADR 0002).
- Contoh salah ucap yang sengaja diperagakan diberi tanda "contoh salah".
- Bagian yang transkripnya tidak pasti diberi tanda "perlu dicek". Sejak ADR 0007, potongan itu disembunyikan dari Pengunjung dan hanya tampil, dengan tandanya, di layar Guru.
- Tidak ada label asal penyusunan di tampilan (ADR 0001).

## Considered Options

- Terjemahan menjadi bagian versi Pelajaran dan menunggu Guru menyetujuinya: ditolak oleh Guru. Seluruh 28 Pelajaran akan kembali menjadi draft, padahal Murid butuh terjemahan sekarang. Perbaikan sesudah dilaporkan dinilai cukup.
- Memakai subtitle otomatis YouTube yang diterjemahkan YouTube: ditolak. Tidak semua video punya teks Arab otomatis, dan kualitas terjemahan Arab ke Indonesia dari YouTube tidak bisa diperiksa atau diperbaiki.

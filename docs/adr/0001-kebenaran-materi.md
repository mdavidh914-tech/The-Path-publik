# Kebenaran materi dijaga lewat Sumber wajib dan persetujuan Guru

> Sebagian diganti [ADR 0008](0008-situs-terbuka-tanpa-login.md): tanpa login dan database, persetujuan lewat pull request.

Materi di platform ini adalah ilmu agama, jadi kesalahan berarti mengajarkan bacaan atau hukum yang salah. Draft Pelajaran disusun AI dari video berbahasa Arab, sedangkan Guru pertama bisa melafalkan Arab tetapi belum memahami artinya. Karena itu kebenaran tidak boleh bergantung pada satu pemeriksa saja.

Keputusannya:

- Setiap Pelajaran wajib punya Sumber. Pelajaran tanpa Sumber tidak boleh disetujui.
- AI hanya menyusun draft. Pelajaran baru tampil ke Murid setelah disetujui Guru.
- Persetujuan berlaku per versi. Kalau isi Pelajaran berubah, versi baru kembali menjadi draft, dan versi lama yang sudah disetujui tetap tampil sampai versi baru disetujui.
- Terjemahan diperiksa berlapis:
  1. Bahan terjemahan diambil dari yang paling bisa dipercaya: subtitle buatan manusia lebih dulu, transkrip Arab kalau subtitle itu tidak ada.
  2. Istilah dan hukum dicocokkan dengan buku tajwid berbahasa Indonesia yang baku. Yang tidak cocok ditandai untuk Guru.
  3. Guru menilai contoh pelafalan lewat pendengarannya sendiri.
  4. ~~Sebelum sebuah Pelajaran dibuka ke publik, isinya diperiksa oleh orang yang paham bahasa Arab.~~ Diganti ADR 0007: orang itu belum ada, jadi ucapan Arab dicek silang oleh dua pendengar mesin.
- Metadata asal penyusunan tetap disimpan pada draft (`terjemahan_ai` dan `arti_terjemahan_ai`), tetapi tidak dijadikan label di tampilan. Tampilan menunjukkan catatan yang perlu dicek dan Sumber; ini tidak menggantikan pemeriksaan atau persetujuan Guru.
- Materi mengikuti manhaj salaf. Kalau ada perselisihan mazhab, perbedaannya dijelaskan secara objektif beserta Sumber masing-masing pendapat.

Perubahan keputusan: atas permintaan Guru, label asal penyusunan di layar dihilangkan. Semua aturan Sumber, pemeriksaan berlapis, persetujuan per versi, dan pemeriksaan sebelum publik tetap berlaku.

Perubahan keputusan berikutnya: Terjemahan Ucapan pada video dikecualikan dari persetujuan per versi dan dari pemeriksaan sebelum publik (ADR 0006).

## Considered Options

- Hanya memakai materi yang sudah bersubtitle Indonesia buatan manusia: ditolak, karena video Syaikh Aiman Rusydi Suwaid yang dicek tidak punya subtitle seperti itu.
- Menerbitkan terjemahan AI tanpa pemeriksaan: ditolak, karena tidak ada yang bisa menjamin kebenarannya.

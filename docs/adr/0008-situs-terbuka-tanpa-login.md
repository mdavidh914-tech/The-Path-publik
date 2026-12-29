# 0008: Situs terbuka tanpa login, dibuat statis dari file Pelajaran

Guru meminta login Google dihapus, semua orang bisa membuka semuanya, dan situsnya seringan mungkin.

Keputusannya:

- Tidak ada login, akun, cookie, atau database di aplikasi. Semua halaman dibuat saat `next build` dari `pelajaran/` dan `terjemahan-ucapan/`.
- Halaman Murid, Nilai, dan Majelis dilepas. Tanpa login, nama dan nilai murid akan terbaca dan bisa diubah siapa pun. Mengajar di TV memakai halaman pelajaran biasa dengan tombol "Layar penuh".
- Pengajar dan yang belajar memakai halaman yang sama. Teks situs tidak menyebut peran; cara memakainya terserah pengguna.
- Persetujuan Guru pindah dari tombol "Setujui" ke peninjauan sebelum masuk `main`: file Pelajaran di `main` berarti sudah disetujui dan langsung tampil. Perubahan isi Pelajaran hanya digabung setelah Guru menyetujuinya. Aturan Sumber wajib (ADR 0001) tetap dijaga `npm run periksa`.
- Catatan pemeriksaan (`perlu_dicek`, `verifikasi`, dan sejenisnya) dibuang di `lib/terbit.ts`, dan potongan Terjemahan Ucapan yang belum pasti tidak dikirim ke browser (ADR 0007). Keduanya kini hanya terlihat di file.

Ini mengganti bagian persetujuan lewat database di ADR 0001 dan ADR 0003, layar Guru di ADR 0006 dan ADR 0007, serta bagian database di ADR 0005. Saat diganti, isi 28 Pelajaran di situs sama dengan isi filenya, jadi tidak ada materi yang berubah.

## Considered Options

- Membuka halaman Murid dan Nilai untuk semua orang: ditolak, karena membocorkan data murid.
- Satu kata sandi bersama untuk guru: ditunda. Tetap berupa login, dan tidak dibutuhkan untuk belajar.

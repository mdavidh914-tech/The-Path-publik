# Isi Pelajaran ditulis sebagai file di repo, disalin ke database saat disetujui

> Sebagian diganti [ADR 0008](0008-situs-terbuka-tanpa-login.md): tanpa login dan database, persetujuan lewat pull request.

Draft Pelajaran disusun oleh agen AI, bukan diketik Guru di aplikasi. Karena itu isi Pelajaran ditulis sebagai file di repo, dan aplikasi tidak punya editor. Guru meninjau draft di halaman Guru, lalu menekan "Setujui". Saat itu isi versi tersebut disalin ke database, dan salinan itulah yang tampil ke Murid. Akibatnya, mengubah file tidak mengubah apa yang dilihat Murid sampai versi barunya disetujui (lihat ADR 0001).

## Considered Options

- Editor Pelajaran di dalam aplikasi: ditunda sampai ada Guru lain yang perlu menulis sendiri. Membuat editor itu pekerjaan besar, dan untuk versi pertama yang menyusun draft memang agen AI.

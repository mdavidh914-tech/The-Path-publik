# Pelajaran amalan memakai format sendiri, bukan format huruf

Jalur Salat dimulai dari wudu. Isinya langkah, dalil, perbedaan mazhab, dan pertanyaan, sedangkan format Pelajaran yang ada mewajibkan huruf, 3–5 poin, dan contoh bacaan Arab.

Keputusannya: file dengan `jenis: amalan` mengikuti format kedua (`lib/amalan.ts`, dijelaskan di `pelajaran/README.md`). File tanpa `jenis` tetap Pelajaran huruf, jadi 28 file yang ada tidak berubah.

- Setiap dalil membawa teks Arab, arti, sumber, dan tautannya sendiri. Teks ayat dicocokkan dengan Tanzil.
- Arti yang disusun sendiri ditandai `perlu_dicek`. Pemeriksa menampilkannya sebagai peringatan, dan catatannya tidak ikut ke situs.
- Pendapat empat mazhab ditulis berdampingan dengan halaman kitabnya, tanpa memilihkan satu.
- Latihan amalan berupa pertanyaan pilihan dengan penjelasan, tanpa skor.

## Considered Options

- Melonggarkan format huruf dengan banyak kolom opsional: ditolak, karena pemeriksa tidak bisa lagi menolak Pelajaran huruf yang kurang lengkap.

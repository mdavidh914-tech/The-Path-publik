# Terjemahan Ucapan

Satu file YAML `<id-video>.yaml` per video, dibaca dengan dependency `yaml` yang juga dipakai pelajaran. Jangan letakkan file ini di `pelajaran/`: versi dan persetujuan pelajaran tidak mencakup terjemahan (ADR 0006).

- `video`: id YouTube, sama dengan nama file.
- `potongan`: daftar berurutan dengan `mulai`, `selesai` (detik video asli, boleh pecahan), dan `teks` Indonesia. Waktu memakai batas `[mulai, selesai)`. Di celah diam atau di luar rentang pelajaran, pemilih mengembalikan `undefined`.
- `contoh_salah: true`: bunyi salah yang sengaja dicontohkan, bukan bacaan untuk ditiru.
- `perlu_dicek`: catatan ketidakpastian yang tidak kosong. Dicetak sebagai peringatan, bukan galat.
- `ayat: { arab, rujukan }`: teks bacaan ayat (boleh potongan kata utuh), disalin persis dari Tanzil. `teks` berisi kutipan Terjemahan Kemenag yang sesuai, disalin dari arti Latihan. Panel menampilkan `ayat.arab` bersama `teks`; contoh salah tidak diberi rujukan ayat.

Arab di dalam `teks` ditulis langsung seperti poin pelajaran; pemisahan bahasa/arah mengikuti `TeksCampur`, tanpa pembatas baru atau transliterasi Latin.

Jalankan `node scripts/periksa-pelajaran.ts [folder-pelajaran] [folder-terjemahan]`. Pemeriksa menolak format rusak, waktu tumpang tindih/tidak berurutan, serta ayat yang tidak persis Tanzil. Cakupan diperiksa terhadap semua rentang `video` pelajaran yang memakai file terjemahan itu, bukan rentang Sumber. Diam maksimal 1 detik per celah (termasuk awal/akhir) diizinkan; teks tidak diperpanjang melintasi diam. Video tanpa file terjemahan belum diperiksa cakupannya selama pengerjaan bertahap #52–#55.

## Bahan video ع

`2LRv-JVSQzQ.yaml` mencakup rentang pelajaran 0:04–1:07. Bahan: `2LRv-JVSQzQ.whisperx.json` (utama, waktu kata), `2LRv-JVSQzQ.youtube.ar-orig.vtt` (pembanding), dan `2LRv-JVSQzQ.banding.md` di folder bahan di luar repo. WhisperX menelan latihan 11.4–17.3 sebagai kata `في`; bagian itu memakai waktu YouTube dan diberi catatan. Perbedaan transkrip contoh salah juga ditandai. Tidak ada klaim bahwa audio sudah didengar.

Ayat disalin dari `data/tanzil/uthmani.txt`; arti dari Latihan pelajaran ع, Terjemahan Kemenag (https://quran.kemenag.go.id), sesuai ADR 0004. Untuk 1:5 yang dibaca hanya bagian awal, arti dikutip sampai sebelum kata sambung “dan”.

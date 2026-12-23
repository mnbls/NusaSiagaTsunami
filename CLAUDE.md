# Nusa Siaga: panduan singkat untuk sesi pengembangan

Game edukasi mitigasi tsunami untuk anak kelas 4–6 SD. Tugas mata kuliah Sistem Informasi Manajemen Bencana (SIMB).
Web statis tanpa build, di-host di Vercel: https://nusasiaga.nabilsusena.my.id (repo `mnbls/NusaSiagaTsunami`, setiap push ke `main` langsung tayang).

## Baca ini dulu (hemat token)

1. `docs/PROGRESS.md`: status terakhir, keputusan, dan daftar pekerjaan berikutnya.
2. `docs/ARCHITECTURE.md`: peta file dan bagian `game.js` (cari penanda bagian dengan Grep, jangan baca seluruh file).
3. `docs/LEVELS.md`: katalog semua misi, mesin game, dan mana yang tampil atau disembunyikan.
4. `docs/DESIGN-SYSTEM.md`: warna, huruf, komponen, dan aturan tampilan. Baca sebelum mengubah CSS atau menambah layar.

Struktur: `index.html` di akar, `frontend/css` dan `frontend/js` (kode browser), `backend/` (Firebase), `assets/`, `docs/`, `tools/`.

`frontend/js/game.js` sekitar 6.100 baris. Jangan dibaca utuh. Grep penanda bagian (`/* =====`) atau nama fungsi, lalu baca potongannya saja.

## Aturan kerja (dari pemilik proyek)

- Jangan push ke GitHub kecuali diminta. Commit lokal boleh.
- Commit tanpa atribusi Claude: tanpa trailer `Co-Authored-By` dan tanpa menyebut Claude.
- Jangan menghapus misi. Misi yang tidak dipakai disembunyikan lewat `HIDDEN_LEVELS` di `frontend/js/game.js`.
- Utamakan game interaktif (simulasi, lari, rute, susun, pasangkan). Kuis dibatasi, paling banyak 1 per pulau.
- Bahasa di game: Indonesia yang mudah dipahami anak. Kalimat pendek, tanpa istilah sulit tanpa penjelasan.
- Setelah mengubah alur atau jumlah misi, perbarui `README.md` dan dokumen di `docs/`.
- Sebelum push perubahan css/js, jalankan `node tools/bump-version.js` supaya browser pemain mengambil file terbaru (browser menyimpan cache, tanda `?v=` di index.html memaksa unduh ulang).

## Menjalankan dan menguji

- Server lokal: `node tools/serve.js . 5174` dari akar repo, atau konfigurasi `nusa-siaga` di `.claude/launch.json`.
- Gambar pratinjau link `assets/og-image.png` dibuat dari `tools/og-image.html` (screenshot 1200×630).
- Untuk uji terpisah dari data pemain, buka `http://127.0.0.1:5174` (localStorage berbeda dengan `localhost`).
- Cek sintaks cepat: `node --check frontend/js/game.js`.
- Simpanan pemain: localStorage `siaga-tsunami-v1` (lihat ARCHITECTURE.md).

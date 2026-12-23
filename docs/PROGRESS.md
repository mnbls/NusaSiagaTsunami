# Progres Nusa Siaga

Perbarui berkas ini setiap selesai satu pekerjaan: isi **Status sekarang**, tambah baris di **Riwayat**, dan rapikan **Berikutnya**.

## Status sekarang (23 Desember 2026)

- 8 pulau, masing-masing menampilkan 5 misi (40 misi, 120 bintang). 37 misi lain disembunyikan, tidak dihapus. Lihat `docs/LEVELS.md`.
- Pemain wajib membuat akun **username + kata sandi** sebelum masuk peta dan bermain misi. Login Google dimatikan (kodenya disimpan, `AUTH_GOOGLE = false`). Papan peringkat online realtime aktif lewat Firebase.
- Privasi papan peringkat: kode hanya mengirim dan menampilkan username dan bintang. **Aturan baru di `backend/firestore.rules` harus dipasang di Firebase Console setelah kode ini tayang**, lalu isi papan yang lama dihapus. Langkahnya di `docs/SETUP-FIREBASE.md` bagian 4.
- Suara Tuti memakai MP3 suara AI ceria berbahasa Indonesia: 1.083 kalimat di `assets/audio/voice/` (64 kbps, total sekitar 33 MB), daftarnya di `manifest.js`. Kalimat yang belum punya MP3 (misalnya yang memuat nama pemain) dibacakan suara bawaan browser sebagai cadangan.
- Tampilan seluruh layar dirancang ulang dan tayang 23 Desember 2026. Aturan tampilan: `docs/DESIGN-SYSTEM.md`, alasan dan hasilnya: `docs/LAPORAN-REDESIGN.md`.
- Situs: https://nusasiaga.nabilsusena.my.id (Vercel, deploy otomatis dari `main`).

## Fitur yang sudah jadi

| Bagian | Isi |
|---|---|
| Permainan | Perkenalan pemain baru yang langsung dimainkan, 8 pulau di peta kepulauan, animasi penjelasan di awal tiap pulau, cerita pembuka 3D, 3 nyawa per misi menjadi bintang. |
| Pulau | Ilmu, Simulasi (5 simulasi tampil, penyebab tsunami), Benteng (struktural), Siaga Warga (non-struktural), Tanggap, Pulih (pascabencana), Sejarah, Juara (ujian akhir). |
| Ramah anak | Tuti bicara otomatis, tombol dengarkan, mode santai tanpa batas waktu, mode usia 9–10, petunjuk setelah 2 kesalahan, catatan penenang. Penjelasan jawaban tetap terlihat sampai anak melangkah lagi. Semua sakelar ada di Pengaturan (gambar roda gigi). |
| Tampilan | Satu sistem desain untuk semua layar, susunan khusus HP, Tuti sebagai kapten perahu dan pemandu misi. |
| Sertifikat | Per pulau, Jalur Inti, dan Pahlawan Siaga (semua misi tampil tuntas). |
| Perayaan | Upacara medali dengan nama pemain dan latar sesuai tema pulau setiap kali satu pulau tuntas. Film kartun bersambung (kamera mengikuti tokoh, tanpa slide) setelah misi terakhir, ditutup rekap hasil main pemain. Keduanya bisa diputar ulang dari halaman pulau. |
| Pengolahan informasi (SIMB) | Tes Siaga awal (A) dan akhir (B), Laporan Belajar per siswa, Laporan Kelas dengan unduhan CSV, profil banyak siswa di satu perangkat. |
| Online | Firebase Auth (username + kata sandi; Google disimpan tetapi dimatikan), Firestore `users/{uid}` dan `leaderboard/{uid}`, papan peringkat realtime, aturan keamanan terbit. |
| Suara | Mute mematikan musik, efek, dan suara Tuti. Jalur MP3 per kalimat dengan cadangan suara browser; skrip `tools/make-voice.mjs` mendukung Azure dan Google. |

## Keputusan penting

- **Database**: Firebase (Spark, gratis). Proyek `nusa-siaga-bencanusa-siagana`. ID proyek tidak bisa diganti; nama tampilan boleh diganti di Project settings.
- **Suara AI**: jalur Azure/Google tidak dilanjutkan (tidak punya kartu kredit untuk Google Cloud; pendaftaran Azure for Students tidak dilanjutkan), tetapi MP3 suara Tuti akhirnya dibuat tanpa kedua layanan itu pada 10 Des 2026. Suara browser tetap jadi cadangan.
- **Aplikasi Android**: dibatalkan pemilik. Tidak ada file Android di repo.
- **Tampilan**: yang bisa ditekan punya bibir bawah tebal, yang lain rata. Satu tombol utama (jingga) per layar. Lihat `docs/DESIGN-SYSTEM.md`.
- **Three.js** hanya diunduh saat cerita pembuka dibuka, supaya halaman pertama ringan.
- **Jumlah misi**: 5 per pulau, utamakan game interaktif, kuis dibatasi. Misi lain disembunyikan lewat `HIDDEN_LEVELS`.

## Riwayat

| Tanggal | Perubahan |
|---|---|
| sebelum 18 Nov 2026 | Game dasar, peta pulau, animasi penjelasan, 8 pulau 77 misi, papan peringkat latihan, Pulau Simulasi, profil, laporan, Tes Siaga, sertifikat inti, mode usia 9–10, narasi Tuti. |
| 18 Nov 2026 | Sertifikat per pulau. Login Google/email dan papan peringkat online (Firebase) aktif. Suara Google Bahasa Indonesia dengan nada lebih jelas. |
| 18 Nov 2026 | Tombol mute ikut mematikan suara Tuti. Jalur MP3 suara AI (belum diisi). |
| 24 Nov 2026 | Dokumen progres dan panduan pengembangan dibuat. Tiap pulau menjadi 5 misi; misi lain disembunyikan. Jalur Inti 16 misi. |
| 24 Nov 2026 | Login Google dimatikan (kode disimpan). Akun wajib dengan username + kata sandi sebelum bermain. Daftar pemain tamu di perangkat disembunyikan selama layanan online aktif. |
| 24 Nov 2026 | Tombol **Kembali** dan **Beranda** di bilah atas semua layar (kecuali beranda). Kembali mengikuti riwayat layar (navStack). |
| 27 Nov 2026 | Upacara medali per pulau (nama pemain, medali jatuh ke leher, konfeti) dan film cerita penutup "Kisah [nama], Pahlawan Siaga" setelah misi terakhir. Modul baru `celebrate.js`. |
| 27 Nov 2026 | Perbaikan: memuat ulang halaman saat masuk dengan akun tidak lagi menghapus progres di perangkat (keluar baru dianggap terjadi setelah Firebase selesai memeriksa login). Akun uji `razka` dibuat pemilik, diisi 39 dari 40 misi (sisa misi f10). |
| 27 Nov 2026 | Film diubah menjadi kartun bersambung berdurasi sekitar 80 detik (waktu mengikuti jam, kamera mengikuti tokoh, zoom, langit pagi–senja–mendung, kilat cahaya) dengan rekap pribadi di akhir (`playSummary` di game.js). Medali punya latar tema per pulau (`THEMES` di celebrate.js). |
| 30 Nov 2026 | Folder dikelompokkan: `frontend/` (css, js), `backend/` (Firebase), `assets/` (audio, vendor), `docs/`, `tools/`. `index.html` tetap di akar. |
| 10 Des 2026 | Suara Tuti diisi: 1.083 MP3 kalimat (suara ceria berbahasa Indonesia, 64 kbps mono, total sekitar 33 MB) di `assets/audio/voice/` dan `manifest.js` diperbarui, tanpa Azure/Google. Daftar kalimat di `tools/voice-corpus.json`. Penanda versi di `index.html` dinaikkan supaya browser mengambil manifest terbaru. |
| 16 Des 2026 | Alamat utama situs pindah ke nusasiaga.nabilsusena.my.id (Vercel). |
| 23 Des 2026 | Perancangan ulang tampilan: beranda, perkenalan pemain baru, peta satu layar, halaman pulau, kerangka misi dengan pemandu Tuti, hasil dan hadiah, halaman guru, Pengaturan. `style.css` dipecah menjadi lima berkas, `tuti.js` dan `world.js` baru. Tombol kembali di HP mengikuti tombol Kembali di layar. Isi pelajaran, penilaian, dan format simpanan tidak berubah. |
| 23 Des 2026 | Privasi papan peringkat. Sebelumnya nama yang ditulis anak untuk tes atau sertifikat, beserta kelasnya, ikut terkirim dan bisa dibaca siapa saja. Sekarang yang dikirim hanya username dan bintang, papan hanya dibaca setelah masuk, dan formulir Daftar mengingatkan anak supaya tidak memakai nama lengkap. |
| 23 Des 2026 | Logo baru: Tuti duduk di dalam huruf U yang menjadi perahunya. Dipakai di beranda (bertumpuk di layar lega, mendatar di HP dan layar pendek), ikon tab, ikon HP, dan gambar pratinjau link. Berkasnya di `assets/logo/`, aturannya di `docs/DESIGN-SYSTEM.md` bagian Logo. |

## Berikutnya (usulan)

- Uji daftar dan masuk dengan akun sungguhan setelah tampilan baru tayang (selama ini diuji dengan layanan tiruan).
- Rekam sekitar 100 kalimat pendek yang belum punya MP3. Daftarnya sudah masuk `tools/voice-corpus.json`.
- Laporan Kelas memakai profil di satu perangkat; dengan akun wajib, laporan kelas sebaiknya diambil dari Firestore (perlu akun guru dan aturan baca khusus).
- Di HP 360×640 beberapa misi masih perlu digulung sedikit, terutama m6, m1, p6, dan b4.
- Tambah game interaktif baru untuk pulau yang masih banyak kartu, misalnya simulasi evakuasi berwaktu di Pulau Pulih.
- Bila teks game berubah: buat ulang MP3 kalimat baru dan perbarui `manifest.js`, lalu jalankan `node tools/bump-version.js` sebelum push.
- Uji coba dengan anak kelas 4–6 lalu catat misi yang paling sering gagal (lihat Laporan Kelas).

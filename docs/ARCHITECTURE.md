# Arsitektur Nusa Siaga

Web statis: HTML, CSS, dan JavaScript biasa tanpa build. Semua logika permainan di `frontend/js/game.js` (satu IIFE). Backend memakai Firebase (lihat `backend/README.md`).

Folder: `frontend/` (css, js), `backend/` (aturan Firestore), `assets/` (audio, logo, vendor), `docs/`, `tools/`. `index.html` tetap di akar.

## File

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman. Urutan skrip, dari `frontend/js/`: `icons.js`, `tuti.js`, `world.js`, `intro.js`, `explain.js`, `music.js`, `celebrate.js`, `assets/audio/voice/manifest.js`, `firebase-config.js`, `game.js`, lalu `cloud.js` (module). Semua css/js memakai `?v=` (ganti lewat `tools/bump-version.js`). |
| `frontend/js/game.js` | Data pulau dan misi, mesin game, layar, simpanan, suara, tes, laporan, profil, akun online. |
| `frontend/css/` | `tokens.css` (warna, huruf, bentuk), `ui.css` (komponen), `screens.css` (layar), `mission.css` (misi), `stories.css` (cerita, medali, film). Aturan pakainya di `docs/DESIGN-SYSTEM.md`. |
| `frontend/js/icons.js` | Ikon dan ilustrasi SVG (`window.SiagaIcons`: `svg`, `image`, `art` untuk pulau di peta, `scene` untuk pemandangan halaman pulau). |
| `frontend/js/tuti.js` | Gambar Tuti: ekspresi, gerakan, dan potongan (`window.SiagaTuti.svg`). |
| `frontend/js/world.js` | Perahu, langit, garis rute, bukit, bendera (`window.SiagaWorld`). |
| `frontend/js/intro.js` | Cerita pembuka 3D, 9 adegan (`window.SiagaIntro`). Three.js r128 diunduh dari CDN saat cerita dibuka, dengan salinan lokal `assets/vendor/three.min.js` sebagai cadangan. |
| `frontend/js/explain.js` | Animasi penjelasan di awal tiap pulau (`window.SiagaExplain`, data di `ISLAND_DATA`). |
| `frontend/js/celebrate.js` | Perayaan: `medal()` upacara medali pulau, `medal()` memakai `THEMES` per pulau; `movie()` film kartun bersambung: satu dunia SVG x 0–2900, garis waktu `KID_X`/`MOM_X`/`DAD_X`, `camAt()`, `frame(t)` tiap requestAnimationFrame, waktu dari jam (`base`, `baseWall`), rekap `recapSvg()` mulai `T_RECAP` (SVG, gaya berawalan `.cel-` dan `.cm-` di `frontend/css/stories.css`). `window.SiagaCelebrate`. |
| `frontend/js/music.js` | Musik latar Web Audio (`window.SiagaMusic`: `play`, `stop`, `mood`). |
| `frontend/js/cloud.js` | Firebase Auth + Firestore (`window.SiagaCloud`, event `siaga-cloud`). |
| `frontend/js/firebase-config.js` | Konfigurasi web Firebase (publik, bukan rahasia). |
| `backend/firestore.rules` | Aturan keamanan Firestore (sudah diterbitkan di Console). |
| `assets/audio/voice/manifest.js` | Daftar 1.083 MP3 suara Tuti. Kalimat yang tidak ada di daftar dibacakan suara browser. |
| `tools/make-voice.mjs` | Pembuat MP3 suara AI (Azure atau Google). Butuh kunci API. Daftar kalimatnya `tools/voice-corpus.json`. |

## Peta `game.js`

Cari penanda dengan Grep, misalnya `Grep "Mesin simulasi" frontend/js/game.js`.

| Penanda / nama | Isi |
|---|---|
| `Data pulau & level` | `ISLANDS` (8 pulau) dan `*_LEVELS` per pulau. |
| `ALL_LEVELS`, `HIDDEN_LEVELS`, `LEVELS` | Semua misi, misi yang disembunyikan, dan misi yang tampil. |
| `Materi tambahan`, `Pulau Pulih`, `Pulau Sejarah`, `Pulau Juara` | Data soal dan kartu untuk mesin game. |
| `const PLAY = {` | Peta `type` misi ke fungsi mesin game. |
| `Simpanan & suara` | `store`, `save`, `useProfile`, `persist`, efek bunyi `sfx`. |
| `Navigasi` | `navMark(key, fn)` dipanggil di awal setiap layar utama; `navBack()` untuk tombol Kembali, `showHome()` mengosongkan riwayat. Layar baru wajib memanggil `navMark`. Layar singgah (`PASSING`: misi, tes, perkenalan, pilih pemain) dilupakan begitu ditinggalkan. `guardBack()` membuat tombol kembali di HP dan browser mengikuti tombol Kembali di layar. |
| `Pemandu misi` | `guideTask`, `showFeedback`, `guideNext`, `endMission`: satu tempat untuk petunjuk, umpan balik, dan tombol langkah berikutnya. |
| `Perkenalan pemain baru` | `showWelcome(step)` tiga langkah, `showReady()` setelah nama tersimpan. Hanya latihan, tidak menyimpan bintang. |
| `Perayaan pulau tuntas` | `celebrateIsland(id, fresh)` dan `playMovie()`. Dipicu di `finishLevel` saat pulau baru tuntas; Pulau Juara memutar film dulu lalu medali. `playSummary()` menyiapkan data rekap film. |
| `Layar` | `showHome`, `showBook`, `showMap`, `showIsland`, `showRewards`, `showRank`, `startLevel`, `finishLevel`, `failLevel`, sertifikat (`certInfo`, `showCert`), pengaturan (`SWITCHES`, `openSettings`). |
| `Mesin "pasangkan"` dst. | Mesin game. Lihat daftar di bawah. |
| `Pendukung belajar anak` | `CORE` (Jalur Inti), `GENTLE` (catatan penenang). |
| `Narasi suara Tuti` | `SAY` (kalimat Tuti), `speak`, `autoSay`, antrean MP3 dengan cadangan Web Speech, `voiceCorpus`. |
| `Tes Siaga` | `TEST_A` (tes awal), `TEST_B` (tes akhir), `topicScores`. |
| `Laporan Belajar`, `Laporan Kelas` | Pengolahan data untuk guru, unduhan CSV. |
| `Profil siswa` | Banyak pemain di satu perangkat. |
| `Akun online` | Penghubung ke `cloud.js`: `AUTH_GOOGLE`, `REQUIRE_ACCOUNT`, `USER_DOMAIN`, login username, `pushCloud`, `mergeProgress`, papan peringkat online. |
| `Mulai` | Boot: tombol suara, sentuhan pertama, layar awal. |

## Mesin game

| Fungsi | Cara main | Interaktif |
|---|---|---|
| `playSim` | Atur kontrol (magnitudo, kedalaman, dll.), lihat animasi dan hitungan | tinggi |
| `playLab` | Lab gempa: atur gempa sampai memicu tsunami | tinggi |
| `playRunner` | Lari menghindari rintangan (malam: `night: true`) | tinggi |
| `playRoute` | Jalan di peta grid menuju titik aman | tinggi |
| `playMangrove`, `playBuilder`, `playBag` | Tanam mangrove, susun benteng, isi tas siaga | tinggi |
| `playSequence` | Susun urutan langkah (bisa berwaktu) | sedang |
| `playMatch` | Pasangkan kiri dan kanan | sedang |
| `playSort` | Pilah kartu ke dua pilihan | sedang |
| `playPick` | Ketuk semua kartu yang benar | sedang |
| `playQuiz` | Kuis pilihan ganda (bisa berwaktu) | rendah |

## Menambah atau mengubah misi

1. Tambahkan objek misi di daftar `*_LEVELS` pulau yang sesuai: `id`, `type`, `icon`, `title`, `mission`, `how` (langkah), `recap` (3 poin ingatan).
2. Tambahkan `type` baru ke `PLAY` bila perlu, beserta datanya.
3. Kalau misi tidak ingin ditampilkan, masukkan id-nya ke `HIDDEN_LEVELS`. Jangan hapus objeknya.
4. Perbarui `docs/LEVELS.md` dan, bila jumlah berubah, `README.md`.

Jumlah bintang maksimal, nomor misi, kelengkapan pulau, sertifikat, laporan, dan papan peringkat dihitung dari `LEVELS` (misi yang tampil), jadi otomatis menyesuaikan.

## Simpanan

localStorage `siaga-tsunami-v1`:

```
{ v: 2, current, profiles: { id: { name, cls, stars, explained, stats, tests } },
  settings: { sound, relaxed, introSeen, young, talk, welcomed } }
```

`save` adalah gabungan profil aktif dan pengaturan. Profil berawalan `g_` adalah salinan akun online. Bintang misi yang disembunyikan tetap tersimpan, hanya tidak dihitung.

## Firebase

Proyek `nusa-siaga-bencanusa-siagana` (paket Spark gratis). Auth Email/Password dipakai untuk username: `username@pemain.nusasiaga.id` (alamat buatan, tidak pernah dikirimi email). Google masih aktif di Console tetapi tombolnya disembunyikan (`AUTH_GOOGLE`). Akun wajib diatur `REQUIRE_ACCOUNT`; penjaganya `needAccount()` di `showMap`, `startLevel`, dan tombol Main. Firestore lokasi Jakarta:
`users/{uid}` progres pribadi (termasuk nama asli dan kelas), `leaderboard/{uid}` username, bintang, misi tuntas; hanya dibaca pemain yang sudah masuk, dan `cloud.js` baru mendengarkannya setelah login. Kolom `cls` di papan selalu kosong; kolomnya dipertahankan supaya kode diterima aturan lama dan baru. Domain yang diizinkan: `localhost`, `mnbls.github.io`.

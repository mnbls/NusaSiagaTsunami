# Backend Nusa Siaga

Nusa Siaga tidak punya server sendiri. Bagian backend memakai **Firebase** (paket Spark, gratis), proyek `nusa-siaga-bencanusa-siagana`:

| Layanan | Fungsi |
|---|---|
| Firebase Authentication | Akun pemain dengan username + kata sandi (disimpan sebagai `username@pemain.nusasiaga.id`). Login Google aktif di Console tetapi tombolnya disembunyikan di game. |
| Cloud Firestore (lokasi Jakarta) | `users/{uid}`: progres pribadi (bintang, statistik, tes). `leaderboard/{uid}`: username, bintang, misi tuntas untuk Papan Peringkat Online. Hanya bisa dibaca pemain yang sudah masuk, tanpa nama asli dan kelas. |

## Isi folder

| File | Isi |
|---|---|
| `firestore.rules` | Aturan keamanan database. Salinan dari yang terbit di Firebase Console; kalau diubah, tempel ulang di Console > Firestore Database > Rules lalu Publish. |

## Hubungan dengan frontend

Browser pemain berbicara langsung dengan Firebase lewat `frontend/js/cloud.js` (Firebase JS SDK), memakai konfigurasi di `frontend/js/firebase-config.js`. Konfigurasi itu memang publik; yang menjaga data adalah aturan di `firestore.rules`.

Panduan memasang dari awal: [docs/SETUP-FIREBASE.md](../docs/SETUP-FIREBASE.md).

## Mengelola akun

- Melihat atau menghapus akun, atau mengatur ulang kata sandi pemain yang lupa: Firebase Console > Authentication > Users.
- Melihat data progres dan papan peringkat: Firebase Console > Firestore Database > Data.

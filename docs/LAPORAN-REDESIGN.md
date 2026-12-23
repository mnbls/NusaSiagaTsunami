# Laporan perancangan ulang tampilan Nusa Siaga

23 Desember 2026, branch `redesign-ui`. Daftar masalah lengkap dan cara mengukurnya ada di [AUDIT-UI-UX.md](AUDIT-UI-UX.md), aturan tampilannya di [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

Ringkasnya: 8 pulau, 40 misi, isi pelajaran, penilaian, akun, dan format simpanan tidak berubah. Yang berubah adalah cara pemain masuk, menemukan langkah berikutnya, dan memainkan misi.

## 1. Kondisi awal

Isi dan mesin permainannya sudah kuat: simulasi, lari, rute evakuasi, susun benteng, penjelasan di setiap jawaban, dan narasi suara. Kelemahannya ada pada penyajian. Halaman depan terasa seperti dasbor, pemain baru langsung bertemu formulir, dan area main terdorong ke bawah oleh bilah, judul, dan balon yang bertumpuk.

## 2. Masalah utama yang ditemukan

1. Beranda berisi 11 tombol dengan bobot hampir sama, tanpa tombol "Lanjutkan".
2. Cara main hanya berupa tujuh butir teks yang mudah dilewati.
3. Peta setinggi hampir 3 layar laptop dan lebih dari 4 layar HP, tanpa tanda langkah berikutnya.
4. Di HP, area main baru mulai di tengah layar. Pada 31 dari 40 misi, sebagian tombol berada di luar layar.
5. Penjelasan jawaban hilang sendiri setelah 2,8 detik, padahal itu bagian terpenting untuk belajar.
6. Yang bisa ditekan dan yang tidak bisa ditekan terlihat sama.
7. Keluar dari misi yang sedang dimainkan tidak diberi peringatan.

## 3. Perubahan desain

Gagasannya: pemain adalah kapten, Tuti ikut di perahu sebagai pemandu, dan laut adalah peta. Perahunya mengambil bentuk perahu nelayan Nusantara yang bermata di haluan, dengan hiasan segitiga seperti motif tumpal.

| Bagian | Yang berubah | Alasannya |
|---|---|---|
| Beranda | Pemandangan laut dengan Tuti di perahu, satu tombol utama. Setiap pulau tuntas menyalakan satu bendera di perahu | Anak langsung tahu harus menekan apa, dan kemajuannya terlihat |
| Peta | Delapan pulau dalam satu layar, dengan tanda Tuntas, kemajuan, terkunci, dan "Lanjut di sini" | Langkah berikutnya terlihat tanpa menggulung |
| Pulau | Lima misi menjadi jalan setapak mendaki bukit, dengan pemandangan sendiri di setiap pulau. Jenis permainan ditulis di kartu | Terasa sebagai perjalanan, dan anak tahu akan bermain apa |
| Misi | Satu bilah tipis, area main di tengah, dan satu tempat tetap untuk Tuti: petunjuk, umpan balik, tombol lanjut | Perhatian tertuju pada permainan |
| Hasil | Bintang, tiga hal yang perlu diingat, satu kabar kemajuan, satu tombol lanjut | Rangkuman terbaca dan arah berikutnya jelas |
| Tuti | Digambar ulang dengan enam ekspresi dan lima gerakan. Lambang palang merah di helm diganti ombak | Tokohnya lebih hidup, dan lambang palang merah dilindungi hukum |
| Medali | Latar sinar berputar dihapus. Tanggul di medali Pulau Benteng kini lebih tinggi dari ombaknya | Sinar itu menyerupai lambang militer Jepang |
| Gaya | Yang bisa ditekan punya bibir bawah tebal, yang lain rata. Huruf bacaan Andika, dibuat untuk pembaca awal | Anak tahu mana yang boleh disentuh, dan hurufnya mudah dibedakan |

![Beranda sebelum dan sesudah](redesign/1-beranda-laptop.jpg)

![Peta dan halaman pulau](redesign/2-peta-dan-pulau.jpg)

![Tiga jenis misi di laptop](redesign/3-misi-laptop.jpg)

![Enam layar di HP](redesign/4-layar-hp.jpg)

![Umpan balik, hasil, dan medali](redesign/5-umpan-balik-dan-hasil.jpg)

## 4. Perubahan alur

- **Pemain baru.** Dulu: formulir akun, lalu cerita 3D sembilan adegan, lalu peta. Sekarang: tiga langkah perkenalan yang dimainkan, simpan nama atau buat akun, lalu berlayar. Cerita 3D menjadi pilihan.
- **Pemain lama.** Tombol "Lanjutkan" langsung membuka misi berikutnya.
- **Misi selesai.** Layar tidak lagi pindah sendiri. Anak membaca penjelasan terakhir, lalu menekan "Lihat hasil".
- **Pulau tuntas.** Medali muncul setelah rangkuman dibaca, lewat tombol utama di layar hasil.
- **Keluar dari misi.** Satu tombol, dengan pertanyaan sebelum benar-benar keluar. Tombol kembali di HP mengikuti aturan yang sama.
- **Pengaturan.** Suara, Tuti bicara, mode santai, dan usia 9–10 tahun pindah dari beranda ke satu kotak dialog.
- **Guru.** Halaman "Untuk guru" menjadi pintu ke Laporan Belajar, Laporan Kelas, dan Tes Siaga. Sebelumnya Laporan Kelas tidak bisa ditemukan saat layanan online aktif.

![Perkenalan pemain baru](redesign/6-perkenalan-pemain-baru.jpg)

## 5. Komponen

**Baru:** Tuti (`tuti.js`), perahu dan pemandangan (`world.js`), pemandu misi, kotak dialog, Pengaturan, perkenalan pemain baru, halaman Untuk guru, Hadiahku, Peringkat, serta Cerita dan cara main.

**Diperbaiki:** tombol, kartu pilihan, bilah atas, kemajuan, formulir akun, peta, jalur misi, semua mesin permainan, layar hasil dan gagal, medali, tabel laporan, dan gambar pratinjau link.

## 6. Berkas yang berubah

| Berkas | Perubahan |
|---|---|
| `frontend/css/` | `style.css` dipecah menjadi `tokens`, `ui`, `screens`, `mission`, dan `stories` |
| `frontend/js/tuti.js`, `world.js` | Baru |
| `frontend/js/game.js` | Layar, navigasi, dan tampilan mesin permainan. Isi misi, penilaian, dan simpanan tetap |
| `frontend/js/intro.js`, `explain.js`, `celebrate.js`, `icons.js` | Menyesuaikan gaya baru. Three.js hanya diunduh saat cerita dibuka |
| `index.html` | Huruf, daftar CSS dan skrip |
| `tools/og-image.html`, `assets/og-image.png` | Gambar pratinjau link memakai desain baru |
| `tools/voice-corpus.json` | Tambah 103 kalimat yang diucapkan di dalam misi tetapi belum direkam |
| `README.md`, `CLAUDE.md`, `docs/` | Disesuaikan, ditambah sistem desain, audit, dan laporan ini |

`cloud.js`, `firebase-config.js`, dan aturan Firestore tidak disentuh.

## 7. Yang diuji

Pemain otomatis menjalankan game dari awal sampai akhir di browser Edge, ukuran laptop dan HP. Tidak ada error JavaScript dan tidak ada berkas yang gagal dimuat.

| Yang diuji | Hasil |
|---|---|
| 40 misi dimenangkan di laptop dan di HP | Semua selesai, bintang sesuai sisa nyawa |
| 40 misi dikalahkan lalu dicoba lagi | 278 pemeriksaan lolos |
| Pemain baru dari beranda sampai misi pertama | 47 lolos |
| Akun: daftar, masuk, simpan, pindah perangkat | 15 lolos, dengan layanan tiruan |
| Tes awal dan akhir, laporan, sertifikat, CSV | 36 lolos |
| Pengaturan, waktu, keluar misi, tombol kembali, banyak pemain, cerita 3D, seret kartu, peringkat | 51 lolos |
| Simpanan dari versi lama | Nama, kelas, dan bintang terbaca utuh |
| 37 misi tersembunyi | Semua masih bisa dibuka |

## 8. Yang belum selesai

- Akun baru diuji dengan layanan tiruan, belum dengan Firebase yang sebenarnya.
- Belum dicoba di iPhone (Safari), Firefox, dan HP sungguhan, dan belum dicoba oleh anak.
- Sekitar 100 kalimat pendek belum direkam, jadi masih dibacakan suara browser.
- Di HP 360×640, 9 misi masih perlu digulung sedikit, dan petak peta pada lima misi berukuran 41 px.
- Laporan Kelas hanya memuat pemain di satu perangkat.
- Kalau tombol kembali di HP ditekan dua kali beruntun tanpa menyentuh layar, browser bisa langsung keluar dari game. Kemajuan tetap tersimpan.

## 9. Rekomendasi

1. Coba dengan 3 sampai 5 anak kelas 4 sampai 6. Perhatikan apakah mereka bisa memulai misi pertama tanpa dibantu.
2. Rekam kalimat yang tersisa di `tools/voice-corpus.json`.
3. Buat Laporan Kelas online dengan akun guru. Ini perubahan struktur data, jadi perlu dirancang tersendiri.
4. Simpan berkas huruf di repo supaya tampilannya sama di lab sekolah tanpa internet.

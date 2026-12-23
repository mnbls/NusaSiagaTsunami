# Audit UI/UX Nusa Siaga (sebelum perancangan ulang)

Kondisi yang diaudit: branch `main` commit `d74e341`, Desember 2026.
Cara audit: game dijalankan di komputer lokal, 65 layar difoto di ukuran laptop (1366×768) dan HP (390×844), lalu ke-40 misi diukur otomatis di laptop, HP 390×844, dan HP kecil 360×640.

## 1. Yang sudah baik dan dipertahankan

- **Ikon dan ilustrasi pulau.** Satu gaya, garis tegas, mudah dikenali anak. Tidak diganti.
- **Mesin permainan.** Simulasi, lari, rute evakuasi, susun benteng, sabuk mangrove, dan tas siaga memang permainan, bukan kuis.
- **Isi pembelajaran.** Setiap jawaban punya alasan, setiap misi punya rangkuman tiga poin.
- **Penyangga belajar.** Catatan penenang untuk topik berat, petunjuk Tuti saat nyawa tinggal satu, waktu baca sebelum hitung mundur, mode santai.
- **Narasi suara** per kalimat, animasi penjelasan pulau, cerita 3D, medali, dan film penutup.
- **Teknis.** Tidak ada error JavaScript di semua layar yang dibuka, gerakan dikurangi bila perangkat memintanya, simpanan pemain aman.

## 2. Angka hasil pengukuran

| Ukuran layar | Area main mulai di | Misi dengan tombol di luar layar | Misi dengan target sentuh < 44 px | Huruf terkecil |
|---|---|---|---|---|
| Laptop 1366×768 | 311 px (40% tinggi layar) | 22 dari 40 | 8 dari 40 | 14 px |
| HP 390×844 | 421 px (50%) | 31 dari 40 | 13 dari 40 | 11,5 px |
| HP kecil 360×640 | 461 px (72%) | 40 dari 40 | 13 dari 40 | 11,5 px |

Tinggi halaman dalam satuan layar (laptop / HP): beranda 1,9 / 4,1, peta 2,9 / 4,4, pulau 1,5 / 2, hasil misi 1,4 / 1,6. Beranda berisi 11 tombol.

## 3. Masalah per bagian

Tingkat: **T** tinggi (menghambat bermain atau belajar), **S** sedang, **R** rendah.

### Beranda
| Masalah | Akibat | Tingkat |
|---|---|---|
| 9 sampai 11 tombol dengan bobot hampir sama | Terasa seperti dasbor. Anak tidak tahu harus menekan yang mana | T |
| Pemain baru disambut formulir masuk, bukan dunia game | Kesan pertama adalah mengisi data | T |
| Tidak ada tampilan kemajuan dan tidak pernah tertulis "Lanjutkan" | Pemain lama harus mencari sendiri posisi terakhirnya | T |
| Kartu delapan pulau terlihat bisa ditekan, padahal tidak | Anak menekan dan tidak terjadi apa-apa | S |
| Tombol "Usia 9–10 tahun" tidak mengubah apa pun yang terlihat, karena satu-satunya soal yang disaring ada di misi tersembunyi | Tombol terlihat berfungsi tetapi tidak | S |

### Orientasi pemain baru
| Masalah | Akibat | Tingkat |
|---|---|---|
| Penjelasan cara main berupa tujuh butir teks | Dilewati tanpa dibaca | T |
| Cerita 3D sembilan adegan langsung terbuka setelah mendaftar | Terlalu lama sebelum bermain pertama kali | S |
| Bintang, nyawa, dan simpanan progres baru dijelaskan kalau tombol "Cara main" dicari | Anak tidak tahu bintang berasal dari sisa nyawa | S |
| Adegan terakhir cerita menyebut "4 pulau", padahal ada delapan | Keliru | R |

### Navigasi
| Masalah | Akibat | Tingkat |
|---|---|---|
| Saat bermain misi ada tiga jalan keluar sekaligus: Kembali, Beranda, dan Pulau | Membingungkan dan memakan tempat | S |
| Keluar dari misi yang sedang berjalan tidak diberi peringatan | Hasil main hilang karena salah tekan | T |
| Tombol Beranda dan logo melakukan hal yang sama | Dobel | R |

### Peta
| Masalah | Akibat | Tingkat |
|---|---|---|
| Tidak ada tanda "sedang dikerjakan" atau "mulai di sini" | Pemain tidak tahu langkah berikutnya | T |
| Peta setinggi hampir tiga layar laptop dan lebih dari empat layar HP | Tidak pernah terlihat sebagai satu peta | T |
| Penjelasan pulau hanya muncul saat disorot kursor | Tidak ada di HP | S |
| Papan peringkat dan koleksi sertifikat ditumpuk di bawah peta | Padat, dan jarang ditemukan | S |
| Matahari dan awan menimpa judul | Teks sulit dibaca | R |

### Halaman pulau
| Masalah | Akibat | Tingkat |
|---|---|---|
| Misi berupa kisi kartu seragam | Terasa seperti daftar materi, bukan perjalanan | S |
| Tidak ada kemajuan pulau, dan jenis permainan tidak disebut | Anak tidak tahu akan bermain apa | S |
| Nomor misi berwarna merah | Terbaca sebagai tanda salah | R |

### Misi
| Masalah | Akibat | Tingkat |
|---|---|---|
| Bilah atas, panel judul, dan balon Tuti bertumpuk | Area main terdorong ke bawah, lihat tabel pengukuran | T |
| Susun urutan: kotak urutan memenuhi layar HP, kartunya jauh di bawah | Harus bolak-balik menggulung untuk setiap kartu | T |
| Pasangkan: kolom kanan pindah ke bawah kolom kiri di HP | Dua kartu yang harus dicocokkan tidak terlihat bersamaan | T |
| Simulasi: pengatur dan tombol jalankan berada di bawah layar | Akibat dari pilihan tidak terlihat saat memilih | T |
| Penjelasan jawaban muncul sebagai pesan melayang, menutupi kartu, lalu hilang setelah 2,8 detik | Bagian terpenting untuk belajar justru paling mudah terlewat | T |
| Setelah jawaban terakhir layar pindah sendiri setelah 1,7 detik | Penjelasan terakhir tidak sempat dibaca | S |
| Tulisan pada gambar simulasi mengecil di HP | Tidak terbaca | S |

### Hadiah
| Masalah | Akibat | Tingkat |
|---|---|---|
| Medali muncul otomatis 1,4 detik setelah layar hasil | Memotong rangkuman yang sedang dibaca | S |
| Tombol lanjut berada di bawah layar | Anak tidak tahu harus ke mana | S |
| Kenaikan bintang dan apa yang baru terbuka tidak ditampilkan | Hadiah tidak terasa | S |
| Latar medali berupa sinar berputar yang menyerupai lambang matahari terbit militer | Muatan sejarah yang tidak pantas untuk Indonesia | S |

### Gaya visual
| Masalah | Akibat | Tingkat |
|---|---|---|
| Semua benda memakai garis tepi 3 px dan bayangan keras yang sama | Yang bisa ditekan dan yang tidak terlihat sama | T |
| Kuning dan hijau sama-sama dipakai sebagai tombol utama | Tidak ada satu tindakan utama yang jelas | S |
| Isi hanya selebar 960 px di layar 1366 px | Area main kecil di laptop sekolah | S |
| Tuti kecil, satu ekspresi senyum dan satu sedih, berlambang palang merah | Tokoh utama kurang terasa, dan lambang palang merah dilindungi hukum | S |

### Guru
| Masalah | Akibat | Tingkat |
|---|---|---|
| Laporan Kelas hanya bisa dibuka dari layar pemilih pemain, yang tidak tampil saat layanan online aktif | Guru tidak menemukannya | S |
| Laporan Kelas hanya memuat pemain di satu perangkat | Batasan yang sudah tercatat, bukan kerusakan | R |

### Teknis
| Masalah | Akibat | Tingkat |
|---|---|---|
| Three.js (600 KB) selalu diunduh walaupun cerita 3D tidak dibuka, dan satu permintaan selalu gagal (404) | Memperlambat pembukaan di internet sekolah | S |

## 4. Sasaran perancangan ulang

1. Area main mulai paling jauh 100 px dari atas di laptop dan 120 px di HP.
2. Pengatur dan pilihan terlihat tanpa menggulung di sebagian besar misi.
3. Target sentuh paling kecil 48 px untuk tombol, 44 px untuk petak papan.
4. Teks bacaan paling kecil 16 px, keterangan pendek paling kecil 14 px.
5. Setiap layar punya satu tindakan utama yang jelas.
6. Penjelasan jawaban tetap terlihat sampai anak melakukan langkah berikutnya.
7. Seluruh isi pelajaran, penilaian, dan format simpanan tetap sama.

## 5. Hasil setelah perancangan ulang (23 Desember 2026)

Diukur ulang dengan alat dan layar yang sama, di branch `redesign-ui`.

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Awal area main, laptop | 311 px (40%) | 171 px (22%) |
| Awal area main, HP 390×844 | 421 px (50%) | 84 px (10%) |
| Awal area main, HP 360×640 | 461 px (72%) | 76 px (12%) |
| Misi dengan tombol di luar layar, laptop / HP / HP kecil | 22 / 31 / 40 | 0 / 0 / 9 |
| Misi dengan target sentuh < 44 px, laptop / HP / HP kecil | 8 / 13 / 13 | 0 / 0 / 5 |
| Huruf terkecil di misi, HP | 11,5 px | 14 px |
| Tulisan di gambar simulasi, HP | 7,4 px | 13,9 px |
| Tinggi beranda, laptop / HP | 1,9 / 4,1 layar | 1,1 / 1,1 layar |
| Tinggi peta, laptop / HP | 2,9 / 4,4 layar | 1 / 1 layar |
| Unduhan pertama | 1.283 KB, 1 berkas gagal | 779 KB, tidak ada yang gagal |

### Dibandingkan dengan sasaran

1. **Area main mulai lebih atas.** Tercapai di HP. Di laptop belum sesuai angka 100 px, karena isi misi yang pendek sengaja ditengahkan supaya sejajar dengan Tuti. Semua tombolnya tetap terlihat tanpa menggulung.
2. **Pilihan terlihat tanpa menggulung.** Tercapai di laptop dan HP 390×844 untuk 40 misi. Di HP 360×640 ada 9 misi yang bagian bawahnya masih perlu digulung sedikit.
3. **Target sentuh.** Tercapai, kecuali petak peta di HP selebar 360 px (41 px) pada lima misi. Delapan kolom tidak muat lebih besar, dan tombol arah besar tersedia di empat misi rute.
4. **Ukuran huruf.** Tercapai.
5. **Satu tindakan utama per layar.** Tercapai.
6. **Penjelasan tetap terlihat.** Tercapai. Layar tidak lagi pindah sendiri.
7. **Isi, penilaian, dan simpanan tetap.** Tercapai. Simpanan pemain versi lama terbaca tanpa diubah.

### Yang belum selesai

- Laporan Kelas masih hanya memuat pemain di satu perangkat. Untuk seluruh kelas dibutuhkan akun guru dan aturan baca baru di Firestore.
- Sekitar 100 kalimat pendek belum punya rekaman suara dan masih dibacakan suara browser. Daftarnya sudah masuk `tools/voice-corpus.json`.

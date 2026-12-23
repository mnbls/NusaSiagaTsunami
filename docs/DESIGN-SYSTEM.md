# Sistem desain Nusa Siaga

Baca ini sebelum mengubah tampilan atau menambah layar. Semua nilai ada di `frontend/css/tokens.css`.

## Gagasan

Pemain adalah kapten. Tuti si Penyu ikut di perahu sebagai pemandu, laut adalah peta, dan setiap pulau punya warna lis sendiri seperti cat di bibir perahu nelayan. Bentuk tombol mengikuti lambung perahu: sudut atas kecil, sudut bawah besar.

Tiga aturan pokok:

1. **Yang bisa ditekan punya bibir bawah tebal dan turun saat ditekan. Yang tidak bisa ditekan selalu rata.** Anak langsung tahu mana yang boleh disentuh.
2. **Satu layar, satu tindakan utama.** Tombol jingga (`.btn.go`) hanya satu per layar.
3. **Warna status punya satu arti.** Hijau berarti benar atau selesai, merah berarti keliru atau nyawa, kuning berarti bintang. Jangan dipakai sebagai hiasan.

## Berkas

| Berkas | Isi |
|---|---|
| `css/tokens.css` | Warna, huruf, bentuk, gerak, urutan lapisan, gaya dasar halaman |
| `css/ui.css` | Komponen yang dipakai di semua layar: tombol, kartu, panel, bilah atas, formulir, dialog, cetak |
| `css/screens.css` | Beranda, perkenalan, peta, pulau, hasil misi, hadiah, tes, laporan, akun |
| `css/mission.css` | Kerangka misi dan semua mesin permainan |
| `css/stories.css` | Cerita 3D, animasi pulau, medali, film penutup |
| `js/tuti.js` | Gambar Tuti |
| `js/world.js` | Perahu, langit, garis rute, bukit, bendera |
| `js/icons.js` | Ikon, gambar pulau (`art`), pemandangan pulau (`scene`) |

## Warna

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ink`, `--ink-2` | `#23263a`, `#4b5169` | Teks utama dan teks pendukung |
| `--sea-1` sampai `--sea-5` | `#0b4a70` sampai `#a9e3e4` | Laut, dari paling dalam ke paling dangkal. Latar misi memakai `--sea-2` |
| `--sky`, `--sand`, `--leaf` | `#cdeff2`, `#ffdf9e`, `#6fc65a` | Langit, pantai, daratan |
| `--go`, `--go-lip` | `#ff9229`, `#c25a00` | Tindakan utama. Sama dengan warna rompi Tuti |
| `--star` | `#ffc93c` | Bintang, hadiah, tanda misi Inti |
| `--ok`, `--ok-ink`, `--ok-bg` | `#2b9a48`, `#17652d`, `#dcf5df` | Benar, aman, selesai |
| `--bad`, `--bad-ink`, `--bad-bg` | `#e5484d`, `#a51b23`, `#ffe5e2` | Keliru, bahaya, nyawa |
| `--tip-bg` | `#fff3cd` | Petunjuk dan catatan |

**Lis pulau.** Elemen dengan `data-island="…"` otomatis mendapat `--lv` (warna utama), `--lv-d` (warna tua untuk teks), dan `--lv-bg` (latar muda). Lis hanya penanda pulau, bukan status.

| Pulau | `data-island` | `--lv` |
|---|---|---|
| Ilmu | `basic` | `#f5b72c` |
| Simulasi | `sim` | `#46a6e8` |
| Benteng | `struct` | `#e2714f` |
| Siaga Warga | `nonstruct` | `#9379de` |
| Tanggap | `response` | `#35b267` |
| Pulih | `recovery` | `#1fb3a6` |
| Sejarah | `history` | `#dd6793` |
| Juara | `final` | `#3a5fb8` |

Teks di atas warna harus punya kontras paling rendah 4,5:1. Teks besar (24 px ke atas) boleh 3:1.

## Huruf

- **Lilita One** (`--display`) untuk judul, tombol, dan nama. Hanya punya satu ketebalan, jadi jangan ditebalkan.
- **Andika** (`--body`) untuk bacaan. Huruf ini dibuat untuk orang yang baru belajar membaca: bentuk a, g, l, dan I mudah dibedakan.
- Bacaan paling kecil 16 px (`--t-s`), keterangan pendek paling kecil 14 px (`--t-xs`). Tidak ada teks di bawah 14 px.

## Logo

Satu ide: Tuti duduk di dalam huruf U, dan huruf U itu menjadi perahunya. Semua versi ada di `assets/logo/`, kegunaannya dijelaskan di [README-nya](../assets/logo/README.md).

- Beranda memakai `logo.svg` di layar lega. HP dan layar yang tingginya 740 px ke bawah memakai `logo-mendatar.svg`. Syaratnya ditulis di tiga tempat dan harus sama: `<picture>` di `showHome`, `.home h1` di `screens.css`, dan `preload` di `index.html`.
- Ikon tab (`favicon.svg`, `favicon-32.png`) berasal dari `ikon-tab.svg`, ikon HP (`apple-touch-icon.png`) dari `ikon.svg`. Kalau gambarnya diganti, naikkan `?v=` di `index.html`.
- Warna oranye dan kuning di logo adalah rompi dan helm Tuti, bukan tanda tombol atau bintang.

## Komponen

| Kelas | Kegunaan |
|---|---|
| `.btn` | Tombol. Tambahan: `.go` tindakan utama, `.white` di atas laut, `.danger` menghapus, `.big`, `.small` |
| `.tap` | Kartu yang bisa ditekan: pilihan jawaban, misi, pemain. Keadaan: `.sel` dipilih, `.yes` benar, `.no` keliru |
| `.say-btn` | Tombol dengarkan. Buat lewat `sayBtn(teks)` di `game.js` |
| `.panel`, `.note`, `.tag` | Permukaan datar: isi halaman, catatan, label Inti atau Bonus |
| `.bubble` | Balon ucapan Tuti. Arah ekor: `.to-left`, `.to-right` |
| `.steps` | Daftar bernomor: cara main, rangkuman, petunjuk |
| `.pips`, `.bar`, `.stars` | Kemajuan bersegmen, bilah kemajuan, bintang |
| `.switches`, `.seg` | Sakelar di Pengaturan, pilihan berdampingan |
| `.topbar`, `.modal`, `.field` | Bilah atas, kotak dialog, isian formulir |

## Tuti

`SiagaTuti.svg({ mood, pose, crop })` atau `tuti({ … })` di `game.js`. Satu gambar dipakai di semua tempat, jadi Tuti selalu terlihat sama.

| Saat | `mood` | `pose` |
|---|---|---|
| Menyambut | `happy` | `wave` |
| Menjelaskan aturan atau soal | `talk` | `point` |
| Jawaban benar, misi selesai | `proud` | `cheer` |
| Jawaban keliru | `sad` | `rest` |
| Misi gagal | `sad` | `think` |
| Memberi petunjuk | `think` | `think` |

Tuti tidak pernah menyalahkan. Kalimat setelah jawaban keliru dimulai dengan "Tidak apa-apa", lalu alasannya.

## Kerangka layar

Setiap layar memanggil `navMark(kunci, fungsi)` lalu `render(html, { screen, island })`. Nilai `screen` menentukan kerangka lewat `body[data-screen]`:

| `screen` | Layar | Bilah atas |
|---|---|---|
| `home` | Beranda | Menumpang di atas langit |
| `welcome` | Perkenalan | Tidak ada, diganti kemajuan dan tombol Lewati |
| `map` | Peta Kepulauan | Menempel di atas saat digulung |
| `island` | Halaman pulau | Menempel di atas saat digulung |
| `level` | Misi | Diganti bilah misi: keluar, judul, kemajuan, nyawa, suara |
| `result` | Hasil misi | Tidak ada, tombol langkah berikutnya selalu terlihat |
| `doc` | Halaman bacaan: hadiah, tes, laporan, akun, guru | Menempel di atas, berlis warna pulau |

Tombol **Kembali** naik satu tingkat: misi ke pulau, pulau ke peta, peta ke beranda. Tombol kembali di HP dan browser mengikuti aturan yang sama (`guardBack` di `game.js`), termasuk menanyakan dulu sebelum keluar dari misi yang sedang dimainkan.

## Kerangka misi

1. **Pembuka** (`.brief`): tujuan, cara main, tombol Mulai. Tuti membacakannya.
2. **Area main** (`#stage`): isi mesin permainan. Selalu bagian terbesar di layar.
3. **Pemandu** (`#guide`): satu tempat tetap untuk petunjuk, umpan balik, dan tombol langkah berikutnya. Di laptop ada di kiri bersama Tuti, di HP menempel di bawah layar.

Isi pemandu lewat fungsi berikut, jangan membuat kotak pesan baru:

- `guideTask(lv, teks)` untuk petunjuk singkat di awal. Tombol dengar membacakan kalimat pembuka misi yang sudah punya rekaman.
- `showFeedback({ good, title, text })` untuk jawaban benar atau keliru. Penjelasannya tetap terlihat sampai anak melangkah lagi.
- `endMission(lv, menang)` untuk akhir misi. Layar tidak pindah sendiri, anak menekan "Lihat hasil".

Mesin permainan boleh punya tata letak sendiri, asalkan memakai `.tap`, `.btn`, dan pemandu yang sama. Kemajuan ditulis lewat `setProgress(n, total)`.

## Ukuran layar

| Kondisi | Perubahan |
|---|---|
| Lebar ≤ 980 px | Pemandu pindah ke bawah, jalur misi di pulau menjadi tegak |
| Lebar ≤ 760 px | Susunan HP: kartu dua kolom, d-pad besar, tombol jalankan simulasi menempel |
| Lebar ≤ 760 px dan tinggi ≤ 700 px | Kartu dirapatkan (HP murah dengan bilah alamat browser) |
| Tinggi ≤ 520 px | HP mendatar: dua kolom, pemandu kembali ke kiri |

Target sentuh paling kecil 48 px untuk tombol dan 44 px untuk benda permainan. Petak peta di HP selebar 360 px hanya 41 px karena harus memuat 8 kolom. Di sana d-pad menjadi kendali utama.

## Gerak

- Gerak hanya untuk memberi tahu sesuatu: tombol turun, kartu masuk ke wadah, bintang muncul satu per satu, Tuti mengganti ekspresi.
- Durasi pendek memakai `--fast` dan `--mid` dengan `--ease`.
- Kalau perangkat meminta gerakan dikurangi, animasi berhenti di keadaan akhirnya. Permainan tetap bisa diselesaikan.

## Yang dihindari

- Gradasi, kaca buram, dan bayangan sebagai hiasan. Bayangan halus hanya lewat `--float`, untuk benda yang benar-benar melayang di atas isi halaman: kartu yang sedang diseret dan pesan singkat. Kotak dialog tidak memakainya karena latarnya sudah digelapkan.
- Sinar berputar di belakang tokoh atau medali, karena menyerupai lambang militer Jepang.
- Lambang palang merah pada tokoh, karena dilindungi hukum. Tanda pertolongan pertama di isi pelajaran tetap boleh.
- Emoji sebagai ikon. Pakai `ic(nama)` dari `icons.js`.
- Pesan melayang yang hilang sendiri untuk hal yang perlu dibaca.

## Kalau menambah sesuatu

- **Layar baru:** panggil `navMark` dan `render`, pakai `screen: 'doc'` kecuali memang pemandangan, dan pastikan hanya ada satu `.btn.go`.
- **Pulau baru:** tambah warna `data-island` di `tokens.css`, `LIVERY` di `world.js`, dan gambar di `ART` pada `icons.js`. Pemandangan halaman pulau dibuat otomatis dari gambar itu.
- **Teks baru yang diucapkan Tuti:** tambahkan kalimatnya ke `tools/voice-corpus.json` supaya ikut direkam. Tanpa rekaman, suara browser yang membacakannya.

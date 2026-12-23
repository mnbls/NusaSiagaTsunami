/* Nusa Siaga — game edukasi mitigasi bencana tsunami (8 pulau, 5 misi tampil per pulau). Panduan: CLAUDE.md dan docs/. */
(() => {
  'use strict';

  /* ================= Data pulau & level ================= */

  const ISLANDS = [
    {
      id: 'basic', no: 1, name: 'Pulau Ilmu', theme: 'Mengenal Tsunami', tag: 'basic', art: 'island-basic',
      desc: 'Pengetahuan dasar: pengertian tsunami, proses terjadinya, penyebab, syarat gempa pemicu, dan dampaknya.'
    },
    {
      id: 'sim', no: 2, name: 'Pulau Simulasi', theme: 'Simulasi Penyebab Tsunami', tag: 'sim', art: 'island-sim',
      desc: 'Laboratorium tsunami: coba sendiri gempa, letusan gunung api, longsor bawah laut, dan meteor, lalu hitung kecepatan gelombang dan waktu evakuasi.'
    },
    {
      id: 'struct', no: 3, name: 'Pulau Benteng', theme: 'Mitigasi Struktural', tag: 'struct', art: 'island-struct',
      desc: 'Bangunan dan alam yang melindungi pesisir: tanggul, pemecah gelombang, mangrove, bangunan tahan gempa, dan menara evakuasi.'
    },
    {
      id: 'nonstruct', no: 4, name: 'Pulau Siaga Warga', theme: 'Mitigasi Non-Struktural', tag: 'nonstruct', art: 'island-nonstruct',
      desc: 'Upaya tanpa membangun: peringatan dini, tata ruang pesisir, peta jalur evakuasi, latihan rutin, dan edukasi warga.'
    },
    {
      id: 'response', no: 5, name: 'Pulau Tanggap', theme: 'Sebelum, Saat, dan Sesudah', tag: 'pre', art: 'island-response',
      desc: 'Langkah menyelamatkan diri: kenali tanda alam, siapkan tas siaga, evakuasi, dan tetap waspada setelah gelombang.'
    },
    {
      id: 'recovery', no: 6, name: 'Pulau Pulih', theme: 'Pascabencana dan Pemulihan', tag: 'post', art: 'island-recovery',
      desc: 'Bangkit setelah tsunami: posko pengungsian, pertolongan pertama, kesehatan, pemulihan hati, rehabilitasi, dan rekonstruksi.'
    },
    {
      id: 'history', no: 7, name: 'Pulau Sejarah', theme: 'Jejak Tsunami Indonesia', tag: 'hist', art: 'island-history',
      desc: 'Belajar dari peristiwa nyata: Krakatau 1883, Flores 1992, Aceh 2004, Pangandaran 2006, Mentawai 2010, Palu dan Selat Sunda 2018.'
    },
    {
      id: 'final', no: 8, name: 'Pulau Juara', theme: 'Ujian Akhir', tag: 'final', art: 'island-final',
      desc: 'Tantangan penutup yang menggabungkan semua materi sebelum kamu meraih sertifikat Pahlawan Siaga.'
    }
  ];

  const BASIC_LEVELS = [
    {
      id: 'b1', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'book', type: 'truefalse',
      title: 'Apa Itu Tsunami?',
      mission: 'Baca setiap pernyataan tentang tsunami, lalu tentukan benar atau salah.',
      how: ['Baca pernyataan di kartu.', 'Pilih Benar atau Salah. Pilihan yang keliru mengurangi 1 nyawa.', 'Nilai semua pernyataan untuk menang!'],
      recap: [
        'Tsunami adalah gelombang besar yang menyapu kawasan pantai.',
        'Tsunami terjadi karena dasar laut terangkat atau turun mendadak sehingga air laut terganggu.',
        'Ombak biasa disebabkan angin, sedangkan tsunami disebabkan gangguan di dasar laut.'
      ]
    },
    {
      id: 'b2', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'uplift', type: 'formation',
      title: 'Proses Terjadinya Tsunami',
      mission: 'Susun tahapan terjadinya tsunami, dari dasar laut sampai gelombang menyapu pantai.',
      how: ['Ketuk kartu tahapan sesuai urutan, mulai dari yang pertama.', 'Urutan yang salah mengurangi 1 nyawa.', 'Susun keenam tahapan untuk menang!'],
      recap: [
        'Lempeng di dasar laut bergeser tiba-tiba dan memicu gempa bawah laut.',
        'Dasar laut yang terangkat atau turun mendorong massa air dan membentuk gelombang.',
        'Di laut dalam gelombang melaju sangat cepat, lalu melambat dan meninggi saat mendekati pantai yang dangkal.'
      ]
    },
    {
      id: 'b3', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'magnifier', type: 'causes',
      title: 'Detektif Penyebab',
      mission: 'Pasangkan setiap penyebab tsunami dengan penjelasannya.',
      how: ['Ketuk satu penyebab, lalu ketuk penjelasan yang cocok.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan keempat penyebab untuk menang!'],
      recap: [
        'Penyebab tsunami: gempa tektonik bawah laut, letusan gunung berapi, longsor bawah laut, dan hantaman meteor.',
        'Gempa bawah laut adalah penyebab yang paling sering terjadi.',
        'Semuanya sama-sama memindahkan massa air laut secara tiba-tiba.'
      ]
    },
    {
      id: 'b4', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'tectonic', type: 'lab',
      title: 'Lab Gempa Pemicu',
      mission: 'Atur lokasi, kekuatan, kedalaman, dan gerakan gempa untuk menyelesaikan 3 tantangan.',
      how: ['Atur lokasi, magnitudo, kedalaman, dan gerakan lempeng.', 'Tekan Picu gempa! lalu lihat hasilnya.', 'Percobaan yang tidak sesuai tantangan mengurangi 1 nyawa.'],
      recap: [
        'Gempa pemicu tsunami umumnya terjadi di laut, dangkal (kurang dari 60–70 km), dan kuat (lebih dari 7,0).',
        'Gerakan lempeng naik-turun (vertikal) mendorong massa air dan membentuk tsunami.',
        'Gempa yang dalam atau bergeser mendatar lebih jarang memicu tsunami, tetapi tetap bisa terjadi, seperti di Palu 2018. Gempa kuat di pantai berarti langsung evakuasi.'
      ]
    },
    {
      id: 'b5', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'heart-broken', type: 'quizImpact',
      title: 'Kuis Dampak Tsunami',
      mission: 'Jawab pertanyaan tentang dampak tsunami bagi manusia dan lingkungan.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Tsunami dapat menimbulkan korban jiwa karena waktu evakuasi yang terbatas.',
        'Air laut merusak lahan pertanian, mencemari air, dan merusak ekosistem laut.',
        'Setiap tsunami diteliti agar peringatan dini dan evakuasi menjadi lebih baik.'
      ]
    },
    {
      id: 'b6', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'ripple', type: 'deepshore',
      title: 'Laut Dalam vs Pantai',
      mission: 'Pilah sifat gelombang tsunami: saat masih di laut dalam atau saat mendekati pantai.',
      how: ['Baca kartu sifat gelombang.', 'Pilih Laut dalam atau Dekat pantai. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Di laut dalam, tsunami melaju sangat cepat tetapi tingginya rendah sehingga hampir tidak terasa oleh kapal.',
        'Saat mendekati pantai yang dangkal, gelombang melambat dan meninggi.',
        'Air laut bisa surut dulu sebelum gelombang besar datang.'
      ]
    },
    {
      id: 'b7', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'gull', type: 'wavetype',
      title: 'Ombak Biasa atau Tsunami?',
      mission: 'Bedakan ciri ombak biasa dengan ciri gelombang tsunami.',
      how: ['Baca kartu ciri gelombang.', 'Pilih Ombak biasa atau Tsunami. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Ombak biasa dibangkitkan angin dan hanya menggerakkan permukaan air.',
        'Tsunami menggerakkan seluruh air dari dasar laut sampai permukaan.',
        'Gelombang tsunami datang berjarak beberapa menit dan bisa masuk jauh ke daratan.'
      ]
    },
    {
      id: 'b8', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'book', type: 'terms',
      title: 'Kamus Tsunami',
      mission: 'Pasangkan istilah tentang gempa dan tsunami dengan artinya.',
      how: ['Ketuk satu istilah, lalu ketuk artinya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima istilah untuk menang!'],
      recap: [
        'Hiposentrum adalah pusat gempa di dalam bumi, episentrum adalah titik di permukaan tepat di atasnya.',
        'Magnitudo menunjukkan besarnya kekuatan gempa.',
        'Kata tsunami berasal dari bahasa Jepang: tsu (pelabuhan) dan nami (gelombang).'
      ]
    },
    {
      id: 'b9', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'map', type: 'history',
      title: 'Jejak Tsunami di Indonesia',
      mission: 'Pelajari peristiwa tsunami yang pernah terjadi di Indonesia.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Indonesia rawan tsunami karena berada di pertemuan lempeng tektonik dan memiliki banyak gunung api.',
        'Tsunami Aceh 2004 dipicu gempa besar bawah laut, sedangkan tsunami Selat Sunda 2018 dipicu longsoran Gunung Anak Krakatau.',
        'Kearifan lokal smong di Simeulue membantu banyak warga selamat.'
      ]
    },
    {
      id: 'b10', island: 'basic', phaseKey: 'basic', phase: 'Mengenal tsunami', icon: 'timer', type: 'examBasic',
      title: 'Ujian Ilmu Tsunami',
      mission: 'Jawab pertanyaan seputar pengetahuan tsunami sebelum waktunya habis!',
      how: ['Jawab setiap soal sebelum waktunya habis (20 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Tsunami terjadi karena air laut terganggu oleh pergerakan mendadak di dasar laut.',
        'Penyebabnya bisa gempa bawah laut, gunung berapi, longsor bawah laut, atau meteor.',
        'Kenali tanda alamnya: gempa kuat, air laut surut tiba-tiba, dan suara gemuruh.'
      ]
    }
  ];

  const STRUCT_LEVELS = [
    {
      id: 's1', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'seawall', type: 'match',
      title: 'Kenali Bangunan Pelindung',
      mission: 'Pasangkan setiap bangunan pelindung dengan fungsinya.',
      how: ['Ketuk satu bangunan, lalu ketuk fungsi yang cocok.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima bangunan untuk menang!'],
      recap: [
        'Tanggul pantai memperlambat dan meredam energi gelombang.',
        'Pemecah gelombang lepas pantai memecah kekuatan gelombang sebelum mendekati pantai.',
        'Menara evakuasi vertikal menjadi tempat berlindung di wilayah yang minim dataran tinggi.'
      ]
    },
    {
      id: 's2', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'mangrove', type: 'mangrove',
      title: 'Tanam Sabuk Mangrove',
      mission: 'Tanam bibit mangrove di tempat yang tepat sampai membentuk sabuk hijau di sepanjang pesisir.',
      how: ['Ketuk kotak untuk menanam bibit mangrove.', 'Mangrove tumbuh di pesisir berlumpur yang terkena pasang-surut. Salah tempat mengurangi 1 nyawa.', 'Isi setiap kolom dengan minimal satu mangrove.'],
      recap: [
        'Hutan mangrove adalah benteng alami di wilayah pesisir.',
        'Akar mangrove membantu meredam sebagian energi gelombang.',
        'Mangrove ditanam di pesisir berlumpur yang terkena pasang-surut, bukan di laut dalam atau permukiman.'
      ]
    },
    {
      id: 's3', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'tower', type: 'builder',
      title: 'Susun Benteng Pantai',
      mission: 'Letakkan setiap bangunan pelindung di lokasi yang tepat, lalu uji dengan gelombang.',
      how: ['Pilih bangunan di bawah, lalu ketuk lokasi yang cocok.', 'Lokasi yang salah mengurangi 1 nyawa.', 'Setelah semua terpasang, tekan Uji gelombang!'],
      recap: [
        'Pemecah gelombang dipasang di laut lepas, tanggul di garis pantai.',
        'Mangrove ditanam di pesisir, bangunan tahan gempa dibangun di kawasan rumah dan sekolah.',
        'Menara evakuasi dibangun di desa datar yang jauh dari bukit.'
      ]
    },
    {
      id: 's4', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'building', type: 'quizStruct',
      title: 'Kuis Insinyur Pantai',
      mission: 'Jawab pertanyaan tentang bangunan pelindung tsunami.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Mitigasi struktural adalah upaya fisik berupa pembangunan sarana pelindung.',
        'Bangunan pesisir harus tahan gempa agar tidak roboh sebelum tsunami datang.',
        'Walau ada tanggul, warga tetap harus evakuasi saat ada tanda tsunami.'
      ]
    },
    {
      id: 's5', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'foundation', type: 'safehouse',
      title: 'Rumah Tahan Gempa',
      mission: 'Pilih semua ciri rumah tahan gempa yang membuat bangunan tidak mudah roboh.',
      how: ['Ketuk kartu yang merupakan ciri rumah tahan gempa.', 'Ciri yang salah mengurangi 1 nyawa.', 'Temukan keempat cirinya untuk menang!'],
      recap: [
        'Rumah tahan gempa memiliki fondasi kuat yang menyatu dengan bangunan.',
        'Kolom dan balok beton bertulang saling terikat kuat.',
        'Atap yang ringan mengurangi beban saat bangunan berguncang.'
      ]
    },
    {
      id: 's6', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'stairs', type: 'towerpick',
      title: 'Menara Evakuasi Ideal',
      mission: 'Pilih semua ciri menara evakuasi yang baik untuk menyelamatkan warga.',
      how: ['Ketuk kartu yang merupakan ciri menara evakuasi yang baik.', 'Ciri yang salah mengurangi 1 nyawa.', 'Temukan keempat cirinya untuk menang!'],
      recap: [
        'Menara evakuasi harus lebih tinggi dari perkiraan ketinggian tsunami dan kuat menahan gempa.',
        'Menara harus dekat permukiman, bisa dicapai berjalan kaki, dan selalu terbuka saat darurat.',
        'Tangga atau ramp yang lebar memudahkan anak, lansia, dan penyandang disabilitas.'
      ]
    },
    {
      id: 's7', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'broom', type: 'care',
      title: 'Rawat Benteng Pantai',
      mission: 'Pilah tindakan warga: merawat atau merusak bangunan pelindung pantai.',
      how: ['Baca kartu tindakan.', 'Pilih Merawat atau Merusak. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua tindakan untuk menang!'],
      recap: [
        'Bangunan pelindung harus dirawat agar tetap berfungsi saat dibutuhkan.',
        'Menebang mangrove dan mengambil batu pemecah gelombang merusak pertahanan pantai.',
        'Warga ikut menjaga dengan tidak membuang sampah dan melaporkan kerusakan.'
      ]
    },
    {
      id: 's8', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'tower', type: 'routeTower',
      title: 'Lari ke Menara Evakuasi',
      mission: 'Desamu datar dan jauh dari bukit. Bawa dirimu ke menara evakuasi.',
      how: ['Bergerak dengan tombol panah, keyboard, atau ketuk kotak di sebelahmu.', 'Laut, pantai, sungai, dan rumah satu lantai tidak aman (-1 nyawa).', 'Ikuti rambu hijau jalur evakuasi!'],
      recap: [
        'Di desa datar tanpa bukit, menara evakuasi vertikal menjadi tempat berlindung.',
        'Rumah satu lantai tidak cukup tinggi untuk berlindung dari tsunami.',
        'Ikuti rambu jalur evakuasi agar cepat sampai.'
      ]
    },
    {
      id: 's9', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'timer', type: 'quickStruct',
      title: 'Kuis Kilat Benteng',
      mission: 'Jawab cepat pertanyaan tentang bangunan pelindung pantai!',
      how: ['Jawab setiap soal sebelum waktunya habis (15 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Pemecah gelombang dipasang di laut lepas, tanggul di garis pantai, dan mangrove di pesisir.',
        'Menara evakuasi untuk desa datar, bangunan tahan gempa untuk rumah dan sekolah.',
        'Semua bangunan pelindung saling melengkapi.'
      ]
    },
    {
      id: 's10', island: 'struct', phaseKey: 'struct', phase: 'Mitigasi struktural', icon: 'crane', type: 'solutions',
      title: 'Masalah dan Solusi',
      mission: 'Pasangkan setiap masalah di pesisir dengan solusi struktural yang tepat.',
      how: ['Ketuk satu masalah, lalu ketuk solusinya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima masalah untuk menang!'],
      recap: [
        'Setiap masalah pesisir punya solusi struktural yang sesuai.',
        'Mitigasi struktural paling efektif jika beberapa bangunan pelindung digabungkan.',
        'Bangunan pelindung tetap harus diiringi kesiapan warga untuk evakuasi.'
      ]
    }
  ];

  const NONSTRUCT_LEVELS = [
    {
      id: 'n1', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'siren', type: 'ews',
      title: 'Rantai Peringatan Dini',
      mission: 'Susun urutan sistem peringatan dini tsunami, dari gempa sampai warga mengungsi.',
      how: ['Ketuk kartu sesuai urutan kejadian, mulai dari yang pertama.', 'Urutan yang salah mengurangi 1 nyawa.', 'Susun kelima langkah untuk menang!'],
      recap: [
        'Sistem peringatan dini mendeteksi potensi tsunami.',
        'Peringatan disebarkan lewat sirine, SMS, atau radio.',
        'Saat menerima peringatan, warga harus segera evakuasi.'
      ]
    },
    {
      id: 'n2', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'zoning', type: 'sort',
      title: 'Atur Tata Ruang Pesisir',
      mission: 'Bantu pemerintah desa menempatkan setiap bangunan di zona yang tepat.',
      how: ['Lihat kartu bangunan, lalu pilih Zona rawan atau Zona aman.', 'Pilihan yang salah mengurangi 1 nyawa.', 'Tempatkan semua bangunan untuk menang!'],
      recap: [
        'Permukiman padat dibatasi atau dilarang di zona rawan tsunami.',
        'Sekolah, rumah sakit, dan pusat komando sebaiknya berada di zona aman.',
        'Zona rawan cocok untuk sabuk hijau seperti mangrove dan ruang terbuka.'
      ]
    },
    {
      id: 'n3', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'map', type: 'quizMap',
      title: 'Baca Peta Evakuasi',
      mission: 'Baca peta jalur evakuasi desa, lalu jawab pertanyaannya.',
      how: ['Perhatikan warna zona, panah jalur evakuasi, dan simbol TES di peta.', 'Pilih jawaban terbaik untuk setiap pertanyaan.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Zona merah di peta adalah daerah rawan tsunami.',
        'Ikuti panah jalur evakuasi menuju Tempat Evakuasi Sementara (TES).',
        'Hindari muara dan jembatan sungai saat evakuasi.'
      ]
    },
    {
      id: 'n4', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'runner', type: 'drill',
      title: 'Latihan Evakuasi Rutin',
      mission: 'Sirene latihan berbunyi! Susun langkah evakuasi dengan benar sebelum waktu habis.',
      how: ['Ketuk kartu langkah sesuai urutan yang benar.', 'Waktumu 45 detik. Urutan yang salah mengurangi 1 nyawa.', 'Selesaikan semua langkah sebelum waktu habis!'],
      recap: [
        'Latihan berkala membuat warga siap dan sigap saat darurat sungguhan.',
        'Keluar dengan tertib dan ikuti rambu jalur evakuasi.',
        'Sesampainya di titik kumpul, lapor ke petugas agar semua warga terdata.'
      ]
    },
    {
      id: 'n5', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'megaphone', type: 'quizEdu',
      title: 'Kuis Duta Edukasi',
      mission: 'Jadilah duta siaga yang paham mitigasi non-struktural.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Mitigasi non-struktural berupa aturan, peringatan dini, peta, latihan, dan edukasi.',
        'Edukasi membuat warga paham tanda alam tsunami dan langkah yang harus diambil.',
        'Bagikan pengetahuan siaga kepada keluarga dan teman.'
      ]
    },
    {
      id: 'n6', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'flag', type: 'signsmatch',
      title: 'Kenali Rambu Evakuasi',
      mission: 'Pasangkan setiap rambu dan tanda evakuasi dengan artinya.',
      how: ['Ketuk satu rambu, lalu ketuk artinya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima rambu untuk menang!'],
      recap: [
        'Rambu jalur evakuasi berwarna hijau dan menunjukkan arah ke tempat aman.',
        'Titik kumpul adalah tempat warga berkumpul dan didata setelah evakuasi.',
        'Zona bahaya harus segera ditinggalkan saat ada peringatan.'
      ]
    },
    {
      id: 'n7', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'chat', type: 'hoax',
      title: 'Resmi atau Hoaks?',
      mission: 'Pilah informasi tsunami: berasal dari sumber resmi atau hoaks.',
      how: ['Baca kartu informasi.', 'Pilih Info resmi atau Hoaks. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua informasi untuk menang!'],
      recap: [
        'Informasi resmi tsunami berasal dari BMKG, BNPB, dan BPBD.',
        'Gempa dan tsunami tidak bisa diramal tanggalnya.',
        'Jangan menyebarkan kabar yang belum jelas sumbernya.'
      ]
    },
    {
      id: 'n8', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'family', type: 'familyplan',
      title: 'Rencana Siaga Keluarga',
      mission: 'Pilih semua hal yang perlu ada dalam rencana siaga keluarga.',
      how: ['Ketuk kartu yang termasuk rencana siaga keluarga.', 'Kartu yang salah mengurangi 1 nyawa.', 'Temukan kelima hal penting untuk menang!'],
      recap: [
        'Setiap keluarga perlu titik kumpul yang disepakati bersama.',
        'Simpan nomor darurat dan kontak kerabat di luar daerah.',
        'Tentukan siapa yang membantu anak kecil, lansia, dan anggota keluarga berkebutuhan khusus.'
      ]
    },
    {
      id: 'n9', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'school', type: 'routeSchool',
      title: 'Evakuasi dari Sekolah',
      mission: 'Tanda bahaya berbunyi di sekolah. Ikuti jalur evakuasi menuju titik kumpul di bukit.',
      how: ['Bergerak dengan tombol panah, keyboard, atau ketuk kotak di sebelahmu.', 'Laut, pantai, sungai, dan rumah satu lantai tidak aman (-1 nyawa).', 'Ikuti rambu hijau jalur evakuasi!'],
      recap: [
        'Sekolah perlu punya peta jalur evakuasi yang dipasang di tempat umum.',
        'Ikuti rambu dan arahan guru menuju titik kumpul.',
        'Jauhi sungai dan pantai selama evakuasi.'
      ]
    },
    {
      id: 'n11', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'siren', type: 'warnRead',
      title: 'Baca Peringatan BMKG',
      mission: 'BMKG mengirim peringatan dini tsunami. Baca statusnya, lalu pilih tindakan yang tepat.',
      how: ['Baca pesan peringatan, lalu pilih tindakan terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'BMKG memakai tiga tingkat ancaman tsunami: Awas, Siaga, dan Waspada.',
        'Awas dan Siaga: ikuti arahan untuk evakuasi. Waspada: menjauhi pantai dan tepian sungai.',
        'Jika gempa kuat terasa di pantai, langsung ke tempat tinggi tanpa menunggu pesan.'
      ]
    },
    {
      id: 'n10', island: 'nonstruct', phaseKey: 'nonstruct', phase: 'Mitigasi non-struktural', icon: 'timer', type: 'examNonstruct',
      title: 'Ujian Duta Siaga',
      mission: 'Jawab pertanyaan tentang mitigasi non-struktural sebelum waktunya habis!',
      how: ['Jawab setiap soal sebelum waktunya habis (20 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Peringatan dini resmi di Indonesia dikeluarkan oleh BMKG.',
        'Latihan rutin, peta evakuasi, tata ruang, dan edukasi termasuk mitigasi non-struktural.',
        'Selalu cek kebenaran informasi sebelum membagikannya.'
      ]
    }
  ];

  const RESPONSE_LEVELS = [
    {
      id: 1, phaseKey: 'pre', phase: 'Sebelum', icon: 'eye', type: 'signs',
      title: 'Kenali Tanda Alam',
      mission: 'Temukan 3 tanda alam bahwa tsunami mungkin akan datang!',
      how: ['Ketuk kartu yang menurutmu tanda tsunami.', 'Salah pilih membuatmu kehilangan 1 nyawa.', 'Temukan ketiga tandanya untuk menang!'],
      recap: [
        'Gempa yang kuat atau lama di dekat pantai adalah tanda bahaya.',
        'Air laut yang surut tiba-tiba berarti gelombang besar akan datang.',
        'Suara gemuruh dari arah laut juga tanda untuk segera pergi.'
      ]
    },
    {
      id: 2, phaseKey: 'pre', phase: 'Sebelum', icon: 'bag', type: 'bag',
      title: 'Siapkan Tas Siaga',
      mission: 'Isi tas siaga dengan 7 barang penting untuk mengungsi.',
      how: ['Seret barang ke tas, atau cukup ketuk barangnya.', 'Barang yang tidak penting akan ditolak dan nyawamu berkurang 1.', 'Isi ketujuh slot untuk menang!'],
      recap: [
        'Siapkan tas siaga sebelum bencana dan simpan di tempat yang mudah diambil.',
        'Isi dengan dokumen, obat, air, makanan, senter, radio, dan pakaian ganti.',
        'Tas siaga harus ringan supaya kamu bisa bergerak cepat.'
      ]
    },
    {
      id: 3, phaseKey: 'pre', phase: 'Sebelum', icon: 'map', type: 'route',
      title: 'Cari Jalur Evakuasi',
      mission: 'Bawa dirimu dari rumah ke titik kumpul di atas bukit.',
      how: ['Bergerak dengan tombol panah, keyboard, atau ketuk kotak di sebelahmu.', 'Jauhi laut, pantai, dan sungai. Melangkah ke sana mengurangi 1 nyawa.', 'Ikuti rambu hijau jalur evakuasi!'],
      recap: [
        'Kenali jalur evakuasi dan titik kumpul di sekitar rumah dan sekolahmu.',
        'Pergilah ke tempat tinggi, menjauh dari pantai.',
        'Jauhi sungai, karena gelombang tsunami bisa masuk lewat sungai.'
      ]
    },
    {
      id: 4, phaseKey: 'now', phase: 'Saat', icon: 'timer', type: 'quizQuake',
      title: 'Saat Gempa Terjadi',
      mission: 'Pilih tindakan yang tepat sebelum waktunya habis!',
      how: ['Baca situasinya, lalu pilih tindakan terbaik.', 'Setiap situasi punya batas waktu.', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.'],
      recap: [
        'Saat guncangan: merunduk, berlindung, dan lindungi kepala.',
        'Gempa kuat atau lama di dekat pantai: langsung evakuasi, jangan tunggu sirene.',
        'Jangan kembali untuk mengambil barang.'
      ]
    },
    {
      id: 5, phaseKey: 'now', phase: 'Saat', icon: 'runner', type: 'runner',
      title: 'Lari ke Bukit',
      mission: 'Lari ke titik kumpul di bukit dan lompati rintangan di jalan!',
      how: ['Tekan tombol Lompat, Spasi, atau ketuk layar untuk melompat.', 'Menabrak rintangan membuat gelombang makin dekat dan nyawamu berkurang 1.', 'Sampai di bukit untuk menang!'],
      recap: [
        'Ikuti rambu jalur evakuasi menuju tempat tinggi.',
        'Saat jalan macet, berjalan kaki sering lebih cepat daripada kendaraan.',
        'Tetap tenang dan perhatikan jalan supaya tidak jatuh.'
      ]
    },
    {
      id: 6, phaseKey: 'post', phase: 'Sesudah', icon: 'lifebuoy', type: 'quizAfter',
      title: 'Setelah Gelombang',
      mission: 'Tetap aman setelah gelombang pertama datang.',
      how: ['Baca situasinya, lalu pilih tindakan terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Tetap di tempat tinggi, karena gelombang berikutnya bisa lebih besar.',
        'Percayai informasi resmi dari BMKG atau BPBD, bukan pesan berantai.',
        'Bantu yang terluka dan ikuti arahan petugas.'
      ]
    },
    {
      id: 'r7', island: 'response', phaseKey: 'pre', phase: 'Sebelum', icon: 'bottle', type: 'familybag',
      title: 'Tas Siaga Keluarga',
      mission: 'Keluargamu punya bayi dan nenek. Pilih semua barang tambahan yang perlu masuk tas siaga.',
      how: ['Ketuk barang yang perlu dibawa.', 'Barang yang tidak perlu mengurangi 1 nyawa.', 'Temukan keenam barang penting untuk menang!'],
      recap: [
        'Sesuaikan isi tas siaga dengan kebutuhan anggota keluarga, seperti bayi dan lansia.',
        'Bawa obat rutin, kacamata cadangan, uang tunai, masker, dan power bank.',
        'Tas siaga tetap harus ringan dan mudah dibawa.'
      ]
    },
    {
      id: 'r8', island: 'response', phaseKey: 'now', phase: 'Saat', icon: 'flashlight', type: 'nightRun',
      title: 'Evakuasi Malam Hari',
      mission: 'Peringatan datang di malam hari. Nyalakan senter dan lari ke bukit!',
      how: ['Tekan tombol Lompat, Spasi, atau ketuk layar untuk melompat.', 'Pandangan terbatas, jadi perhatikan rintangan di dalam cahaya senter.', 'Sampai di bukit untuk menang!'],
      recap: [
        'Tsunami bisa datang kapan saja, termasuk di malam hari.',
        'Simpan senter di dekat tempat tidur dan di dalam tas siaga.',
        'Kenali jalur evakuasi dengan baik agar tetap bisa dilalui dalam gelap.'
      ]
    },
    {
      id: 'r9', island: 'response', phaseKey: 'now', phase: 'Saat', icon: 'family', type: 'helpQuiz',
      title: 'Bantu Sesama',
      mission: 'Pilih cara terbaik membantu orang lain selama evakuasi.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Bantu lansia, anak-anak, ibu hamil, dan penyandang disabilitas selama evakuasi.',
        'Tetap terus bergerak ke tempat tinggi sambil membantu.',
        'Laporkan ke petugas jika ada yang terpisah atau belum terlihat.'
      ]
    },
    {
      id: 'r10', island: 'response', phaseKey: 'now', phase: 'Saat', icon: 'timer', type: 'fullDrill',
      title: 'Ujian Tanggap Darurat',
      mission: 'Susun seluruh langkah tanggap darurat tsunami dengan benar sebelum waktu habis!',
      how: ['Ketuk kartu langkah sesuai urutan yang benar.', 'Waktumu 50 detik. Urutan yang salah mengurangi 1 nyawa.', 'Selesaikan ketujuh langkah untuk menang!'],
      recap: [
        'Lindungi diri saat guncangan, lalu segera evakuasi setelah guncangan berhenti.',
        'Ikuti rambu evakuasi dan tetap di tempat tinggi walau gelombang pertama surut.',
        'Pulang hanya setelah ada pernyataan aman dari petugas.'
      ]
    }
  ];

  // Pulau 5: pascabencana. Istilah rehabilitasi dan rekonstruksi mengikuti UU No. 24 Tahun 2007 Pasal 57–59.
  const RECOVERY_LEVELS = [
    {
      id: 'p1', phase: 'Pemulihan', icon: 'crane', type: 'recoverySteps',
      title: 'Tahapan Pemulihan',
      mission: 'Susun tahapan setelah tsunami, dari menyelamatkan korban sampai membangun kembali.',
      how: ['Ketuk kartu tahapan sesuai urutan, mulai dari yang pertama.', 'Urutan yang salah mengurangi 1 nyawa.', 'Susun kelima tahapan untuk menang!'],
      recap: [
        'Setelah bencana, tanggap darurat dulu: selamatkan korban dan penuhi kebutuhan dasar.',
        'Rehabilitasi memperbaiki dan memulihkan lingkungan, rumah, kesehatan, dan layanan umum.',
        'Rekonstruksi membangun kembali dengan cara yang lebih baik dan tahan bencana.'
      ]
    },
    {
      id: 'p2', phase: 'Pemulihan', icon: 'tent', type: 'shelterPick',
      title: 'Kebutuhan Posko Pengungsian',
      mission: 'Posko pengungsian baru didirikan. Pilih semua kebutuhan utama para pengungsi.',
      how: ['Ketuk kebutuhan yang paling penting di posko.', 'Pilihan yang tidak perlu mengurangi 1 nyawa.', 'Temukan keenam kebutuhan utama untuk menang!'],
      recap: [
        'Pengungsi butuh air bersih, makanan, tempat berteduh, dan pakaian atau selimut.',
        'Obat-obatan dan P3K harus tersedia di posko.',
        'Toilet dan tempat sampah menjaga posko tetap sehat.'
      ]
    },
    {
      id: 'p3', phase: 'Pemulihan', icon: 'firstaid', type: 'firstAidQuiz',
      title: 'Pertolongan Pertama',
      mission: 'Pilih cara menolong yang tepat untuk korban luka ringan.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Luka berdarah ditekan dengan kain bersih, luka kotor dibersihkan dengan air bersih.',
        'Korban yang diduga patah tulang jangan dipindahkan sembarangan.',
        'Kalau ragu, segera panggil orang dewasa atau petugas medis.'
      ]
    },
    {
      id: 'p4', phase: 'Pemulihan', icon: 'no-entry', type: 'afterSort',
      title: 'Aman atau Bahaya?',
      mission: 'Setelah air surut, banyak bahaya tersembunyi. Pilah mana tindakan aman dan mana yang berbahaya.',
      how: ['Baca kartu tindakan.', 'Pilih Aman atau Bahaya. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Pulang hanya setelah petugas menyatakan daerahmu aman.',
        'Jauhi kabel listrik, bau gas, dan bangunan yang retak.',
        'Pakai sepatu tertutup dan minum air yang sudah direbus.'
      ]
    },
    {
      id: 'p5', phase: 'Pemulihan', icon: 'water', type: 'healthQuiz',
      title: 'Air Bersih, Badan Sehat',
      mission: 'Jaga kesehatan di pengungsian dengan air bersih dan kebiasaan yang sehat.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Air sumur yang tercemar air laut atau lumpur jangan langsung diminum.',
        'Cuci tangan pakai sabun sebelum makan dan setelah dari toilet.',
        'Sampah dan air kotor yang dibiarkan bisa menimbulkan penyakit seperti diare.'
      ]
    },
    {
      id: 'p6', phase: 'Pemulihan', icon: 'heart', type: 'heartMatch',
      title: 'Pulihkan Hati',
      mission: 'Bencana juga melukai perasaan. Pasangkan setiap situasi dengan cara membantu yang tepat.',
      how: ['Ketuk satu situasi, lalu ketuk cara membantunya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima situasi untuk menang!'],
      recap: [
        'Takut, sedih, dan sulit tidur setelah bencana itu wajar.',
        'Dengarkan, temani, dan ajak teman bermain atau belajar bersama.',
        'Ceritakan perasaanmu kepada orang dewasa yang kamu percaya.'
      ]
    },
    {
      id: 'p7', phase: 'Pemulihan', icon: 'broom', type: 'rehabSort',
      title: 'Rehabilitasi atau Rekonstruksi?',
      mission: 'Pilah kegiatan pemulihan: termasuk rehabilitasi atau rekonstruksi?',
      how: ['Baca kartu kegiatan.', 'Pilih Rehabilitasi atau Rekonstruksi. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Rehabilitasi: memperbaiki lingkungan, membantu perbaikan rumah, memulihkan kesehatan dan perasaan warga.',
        'Rekonstruksi: membangun kembali prasarana dan sarana sosial seperti sekolah.',
        'Rekonstruksi memakai rancang bangun yang lebih baik dan tahan bencana.'
      ]
    },
    {
      id: 'p8', phase: 'Pemulihan', icon: 'gloves', type: 'cleanPick',
      title: 'Bersih-Bersih Aman',
      mission: 'Warga bergotong royong membersihkan puing. Pilih semua cara kerja yang aman.',
      how: ['Ketuk cara kerja yang aman.', 'Pilihan yang berbahaya mengurangi 1 nyawa.', 'Temukan kelima cara aman untuk menang!'],
      recap: [
        'Pakai sarung tangan, sepatu bot, dan masker saat membersihkan puing.',
        'Bekerja berkelompok bersama orang dewasa, jangan sendirian.',
        'Jauhi kabel listrik dan bangunan yang rusak.'
      ]
    },
    {
      id: 'p9', phase: 'Pemulihan', icon: 'foundation', type: 'betterMatch',
      title: 'Bangun Kembali Lebih Aman',
      mission: 'Pasangkan setiap masalah setelah tsunami dengan cara membangun kembali yang lebih aman.',
      how: ['Ketuk satu masalah, lalu ketuk solusinya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima masalah untuk menang!'],
      recap: [
        'Membangun kembali harus lebih aman daripada sebelumnya.',
        'Permukiman dan sekolah ditata di zona aman dengan bangunan tahan gempa.',
        'Mangrove, rambu evakuasi, dan sirene juga dipulihkan.'
      ]
    },
    {
      id: 'p10', phase: 'Pemulihan', icon: 'timer', type: 'examRecovery',
      title: 'Ujian Pemulihan',
      mission: 'Jawab pertanyaan seputar pascabencana sebelum waktunya habis!',
      how: ['Jawab setiap soal sebelum waktunya habis (20 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Pascabencana meliputi rehabilitasi dan rekonstruksi.',
        'Jaga kesehatan, kebersihan, dan perasaan sesama di pengungsian.',
        'Bangun kembali dengan lebih aman agar siap menghadapi bencana berikutnya.'
      ]
    }
  ];

  // Pulau 6: sejarah tsunami di Indonesia.
  const HISTORY_LEVELS = [
    {
      id: 'h1', phase: 'Sejarah', icon: 'calendar', type: 'timeline',
      title: 'Garis Waktu Tsunami',
      mission: 'Urutkan peristiwa tsunami di Indonesia dari yang paling lama sampai yang paling baru.',
      how: ['Ketuk kartu peristiwa mulai dari tahun paling lama.', 'Urutan yang salah mengurangi 1 nyawa.', 'Susun keenam peristiwa untuk menang!'],
      recap: [
        'Tsunami sudah berkali-kali melanda Indonesia, dari 1883 sampai 2018.',
        'Peristiwa terjadi di berbagai pulau: Jawa, Sumatra, Nusa Tenggara, dan Sulawesi.',
        'Karena itu, kesiapsiagaan penting di seluruh pesisir Indonesia.'
      ]
    },
    {
      id: 'h2', phase: 'Sejarah', icon: 'magnifier', type: 'triggerMatch',
      title: 'Peristiwa dan Pemicunya',
      mission: 'Pasangkan setiap peristiwa tsunami dengan pemicunya.',
      how: ['Ketuk satu peristiwa, lalu ketuk pemicunya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima peristiwa untuk menang!'],
      recap: [
        'Tsunami Aceh 2004 dipicu gempa bawah laut yang sangat besar.',
        'Krakatau 1883 dan Selat Sunda 2018 berkaitan dengan gunung api.',
        'Pangandaran 2006 mengajarkan: guncangan lemah pun bisa disusul tsunami besar.'
      ]
    },
    {
      id: 'h3', phase: 'Sejarah', icon: 'megaphone', type: 'smongQuiz',
      title: 'Kisah Smong Simeulue',
      mission: 'Kenali kearifan lokal smong yang menyelamatkan warga Pulau Simeulue.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Smong adalah kata warga Simeulue untuk tsunami, sekaligus pesan untuk lari ke bukit.',
        'Pesan smong diwariskan lewat cerita dan syair sejak tsunami 1907.',
        'Berkat smong, sangat sedikit warga Simeulue yang menjadi korban tsunami 2004.'
      ]
    },
    {
      id: 'h4', phase: 'Sejarah', icon: 'shoal', type: 'pangandaranQuiz',
      title: 'Pelajaran Pangandaran 2006',
      mission: 'Belajar dari tsunami Pangandaran yang datang setelah guncangan yang terasa lemah.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Guncangan yang terasa lemah tidak selalu berarti aman dari tsunami.',
        'Perhatikan juga tanda lain: air laut surut dan peringatan resmi.',
        'Pantai wisata perlu rambu dan jalur evakuasi yang jelas.'
      ]
    },
    {
      id: 'h5', phase: 'Sejarah', icon: 'quake', type: 'paluQuiz',
      title: 'Palu 2018: Gempa, Tsunami, Likuefaksi',
      mission: 'Pelajari bencana berlapis di Palu tahun 2018.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Gempa Palu 2018 diikuti tsunami di Teluk Palu dan likuefaksi di beberapa wilayah.',
        'Tsunami bisa tiba hanya beberapa menit setelah gempa.',
        'Begitu gempa kuat terasa di pantai, langsung evakuasi tanpa menunggu sirene.'
      ]
    },
    {
      id: 'h6', phase: 'Sejarah', icon: 'volcano', type: 'sundaSort',
      title: 'Selat Sunda Tanpa Gempa',
      mission: 'Tentukan benar atau salah pernyataan tentang tsunami Selat Sunda 2018.',
      how: ['Baca pernyataan di kartu.', 'Pilih Benar atau Salah. Pilihan yang keliru mengurangi 1 nyawa.', 'Nilai semua pernyataan untuk menang!'],
      recap: [
        'Tsunami Selat Sunda 2018 dipicu longsoran Gunung Anak Krakatau, bukan gempa kuat.',
        'Tsunami datang di malam hari dan melanda pantai Banten dan Lampung.',
        'Tsunami tidak selalu didahului gempa, jadi tetap waspada di pesisir dekat gunung api.'
      ]
    },
    {
      id: 'h7', phase: 'Sejarah', icon: 'monitor', type: 'inatewsQuiz',
      title: 'Lahirnya Peringatan Dini',
      mission: 'Cari tahu bagaimana tsunami 2004 mendorong Indonesia membangun sistem peringatan dini.',
      how: ['Baca situasinya, lalu pilih jawaban terbaik.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Setelah 2004, Indonesia membangun Sistem Peringatan Dini Tsunami (InaTEWS).',
        'BMKG menyebarkan peringatan dini tsunami, BPBD meneruskannya ke warga.',
        'Peringatan hanya berguna jika warga paham dan rutin berlatih evakuasi.'
      ]
    },
    {
      id: 'h8', phase: 'Sejarah', icon: 'question', type: 'mythSort',
      title: 'Fakta atau Mitos?',
      mission: 'Pilah pernyataan tentang tsunami: fakta atau mitos?',
      how: ['Baca pernyataan di kartu.', 'Pilih Fakta atau Mitos. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Tsunami pernah terjadi di banyak wilayah Indonesia, jadi semua pesisir perlu siaga.',
        'Guncangan lemah dan air laut surut tetap tanda bahaya.',
        'Gelombang bisa datang lebih dari sekali.'
      ]
    },
    {
      id: 'h9', phase: 'Sejarah', icon: 'book', type: 'lessonMatch',
      title: 'Pelajaran Tiap Peristiwa',
      mission: 'Pasangkan setiap peristiwa dengan pelajaran yang kita ambil darinya.',
      how: ['Ketuk satu peristiwa, lalu ketuk pelajarannya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima peristiwa untuk menang!'],
      recap: [
        'Setiap bencana meninggalkan pelajaran agar kita lebih siap.',
        'Pengetahuan lokal, peringatan dini, dan evakuasi cepat saling melengkapi.',
        'Mengingat sejarah membantu kita tidak mengulangi kesalahan yang sama.'
      ]
    },
    {
      id: 'h10', phase: 'Sejarah', icon: 'timer', type: 'examHistory',
      title: 'Ujian Sejarah',
      mission: 'Jawab pertanyaan seputar sejarah tsunami Indonesia sebelum waktunya habis!',
      how: ['Jawab setiap soal sebelum waktunya habis (20 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Aceh 2004, Pangandaran 2006, Palu 2018, dan Selat Sunda 2018 punya pemicu dan pelajaran berbeda.',
        'Kearifan lokal smong dan sistem peringatan dini sama-sama menyelamatkan nyawa.',
        'Sejarah mengingatkan bahwa tsunami bisa terjadi lagi.'
      ]
    }
  ];

  // Pulau 7: ujian akhir yang menggabungkan semua materi.
  const FINAL_LEVELS = [
    {
      id: 'f1', phase: 'Ujian akhir', icon: 'verified', type: 'finalTf',
      title: 'Pemanasan Benar-Salah',
      mission: 'Pemanasan! Nilai pernyataan dari semua pulau: benar atau salah?',
      how: ['Baca pernyataan di kartu.', 'Pilih Benar atau Salah. Pilihan yang keliru mengurangi 1 nyawa.', 'Nilai semua pernyataan untuk menang!'],
      recap: [
        'Tsunami dipicu gangguan di dasar laut, bukan angin.',
        'Mangrove dan menara evakuasi termasuk mitigasi struktural.',
        'Setelah gelombang pertama, tetap di tempat aman sampai ada info resmi.'
      ]
    },
    {
      id: 'f2', phase: 'Ujian akhir', icon: 'seawall', type: 'finalKind',
      title: 'Struktural atau Non-Struktural?',
      mission: 'Pilah upaya mitigasi: termasuk struktural atau non-struktural?',
      how: ['Baca kartu upaya mitigasi.', 'Pilih Struktural atau Non-struktural. Pilihan keliru mengurangi 1 nyawa.', 'Pilah semua kartu untuk menang!'],
      recap: [
        'Struktural: membangun atau menanam sesuatu secara fisik, seperti tanggul dan mangrove.',
        'Non-struktural: pengetahuan, aturan, dan kebiasaan, seperti peringatan dini dan latihan.',
        'Keduanya saling melengkapi.'
      ]
    },
    {
      id: 'f3', phase: 'Ujian akhir', icon: 'calendar', type: 'finalWhen',
      title: 'Kapan Dilakukan?',
      mission: 'Tentukan kapan setiap tindakan dilakukan: sebelum, saat, atau sesudah tsunami.',
      how: ['Baca tindakannya, lalu pilih waktunya.', 'Tidak ada batas waktu, jadi pikirkan baik-baik.', 'Jawaban salah mengurangi 1 nyawa.'],
      recap: [
        'Sebelum: siapkan tas siaga, kenali jalur evakuasi, dan berlatih.',
        'Saat: lindungi diri ketika guncangan, lalu segera lari ke tempat tinggi.',
        'Sesudah: tunggu info resmi, bantu sesama, dan jaga kesehatan.'
      ]
    },
    {
      id: 'f4', phase: 'Ujian akhir', icon: 'runner', type: 'finalSteps',
      title: 'Urutan Selamat',
      mission: 'Susun langkah dari gempa terasa sampai kembali ke rumah dengan aman, sebelum waktu habis!',
      how: ['Ketuk kartu langkah sesuai urutan yang benar.', 'Waktumu 45 detik. Urutan yang salah mengurangi 1 nyawa.', 'Selesaikan keenam langkah untuk menang!'],
      recap: [
        'Lindungi diri saat guncangan, lalu segera evakuasi ke tempat tinggi.',
        'Tetap di sana meski gelombang pertama surut.',
        'Pulang hanya setelah dinyatakan aman, lalu bantu pemulihan.'
      ]
    },
    {
      id: 'f5', phase: 'Ujian akhir', icon: 'book', type: 'finalTerms',
      title: 'Kamus Siaga',
      mission: 'Pasangkan istilah penting dari semua pulau dengan artinya.',
      how: ['Ketuk satu istilah, lalu ketuk artinya.', 'Pasangan yang salah mengurangi 1 nyawa.', 'Pasangkan kelima istilah untuk menang!'],
      recap: [
        'TES adalah Tempat Evakuasi Sementara.',
        'BPBD menangani bencana di daerah, BMKG mengeluarkan peringatan dini.',
        'Rekonstruksi berarti membangun kembali dengan lebih baik.'
      ]
    },
    {
      id: 'f6', phase: 'Ujian akhir', icon: 'mountain', type: 'finalRun',
      title: 'Lari ke Bukit: Final',
      mission: 'Jalurnya lebih panjang dan gelombang lebih cepat. Lari ke bukit!',
      how: ['Tekan tombol Lompat, Spasi, atau ketuk layar untuk melompat.', 'Menabrak rintangan membuat gelombang makin dekat dan nyawamu berkurang 1.', 'Sampai di bukit untuk menang!'],
      recap: [
        'Begitu ada tanda bahaya, langsung lari ke tempat tinggi.',
        'Ikuti rambu jalur evakuasi dan jangan berhenti untuk melihat laut.',
        'Berjalan kaki sering lebih cepat daripada kendaraan saat jalan macet.'
      ]
    },
    {
      id: 'f7', phase: 'Ujian akhir', icon: 'map', type: 'finalRoute',
      title: 'Rute Evakuasi Final',
      mission: 'Bawa dirimu dari rumah ke titik kumpul di bukit. Hati-hati, sungainya lebar!',
      how: ['Bergerak dengan tombol panah, keyboard, atau ketuk kotak di sebelahmu.', 'Jauhi laut, pantai, sungai, dan rumah satu lantai. Melangkah ke sana mengurangi 1 nyawa.', 'Ikuti rambu hijau jalur evakuasi!'],
      recap: [
        'Kenali lebih dari satu jalur evakuasi dari rumahmu.',
        'Seberangi sungai hanya lewat jembatan atau jalan yang jauh dari muara.',
        'Rumah satu lantai bukan tempat berlindung dari tsunami.'
      ]
    },
    {
      id: 'f8', phase: 'Ujian akhir', icon: 'star', type: 'finalPick',
      title: 'Pilih Tindakan Terbaik',
      mission: 'Pilih semua tindakan seorang Pahlawan Siaga.',
      how: ['Ketuk tindakan yang tepat.', 'Tindakan yang keliru mengurangi 1 nyawa.', 'Temukan keenam tindakan tepat untuk menang!'],
      recap: [
        'Pahlawan Siaga bersiap sebelum bencana dan bertindak cepat saat bencana.',
        'Ia percaya info resmi dan tidak menyebar hoaks.',
        'Setelah bencana, ia membantu sesama dan ikut membangun kembali.'
      ]
    },
    {
      id: 'f9', phase: 'Ujian akhir', icon: 'timer', type: 'finalQuick',
      title: 'Kuis Kilat',
      mission: 'Jawab cepat! Waktu tiap soal hanya 12 detik.',
      how: ['Jawab setiap soal sebelum waktunya habis (12 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk menang!'],
      recap: [
        'Tanda alam tsunami: gempa kuat, air laut surut, dan suara gemuruh.',
        'Lari ke tempat tinggi, bukan ke pantai.',
        'Cek informasi dari BMKG dan BPBD.'
      ]
    },
    {
      id: 'f10', phase: 'Ujian akhir', icon: 'trophy', type: 'finalExam',
      title: 'Ujian Pahlawan Siaga',
      mission: 'Ujian terakhir! Jawab soal dari semua pulau sebelum waktunya habis.',
      how: ['Jawab setiap soal sebelum waktunya habis (20 detik).', 'Jawaban salah atau waktu habis mengurangi 1 nyawa.', 'Selesaikan semua soal untuk meraih gelar Pahlawan Siaga!'],
      recap: [
        'Kenali tsunami, mitigasinya, dan langkah sebelum, saat, serta sesudah bencana.',
        'Belajar dari sejarah agar lebih siap.',
        'Bagikan pengetahuanmu kepada keluarga dan teman.'
      ]
    }
  ];

  // Pulau 7: simulasi interaktif setiap penyebab tsunami, perambatan gelombang, dan waktu evakuasi.
  const simHow = run => [`Atur kontrol di bawah gambar, lalu tekan ${run}.`, 'Lihat animasi dan hasil perhitungannya.', 'Hasil yang tidak sesuai tantangan mengurangi 1 nyawa. Selesaikan 3 tantangan!'];
  const SIM_LEVELS = [
    {
      id: 'm1', phase: 'Simulasi', icon: 'tectonic', type: 'simQuake',
      title: 'Simulasi Gempa Tektonik',
      mission: 'Atur gempa bawah laut dan lihat kapan tsunami terbentuk, serta seberapa besar.',
      how: simHow('Picu gempa!'),
      recap: [
        'Gempa memicu tsunami jika terjadi di laut, dangkal (kurang dari 70 km), kuat (lebih dari 7,0), dan menggeser dasar laut naik-turun.',
        'Makin besar magnitudonya, makin banyak air yang terdorong dan makin besar tsunaminya.',
        'Gempa di darat sekuat apa pun tidak mendorong air laut.'
      ]
    },
    {
      id: 'm2', phase: 'Simulasi', icon: 'volcano', type: 'simVolcano',
      title: 'Simulasi Letusan Gunung Api',
      mission: 'Letuskan gunung api di laut dan di daratan. Kapan letusan memicu tsunami?',
      how: simHow('Letuskan gunung!'),
      recap: [
        'Gunung api di laut bisa memicu tsunami lewat letusan dahsyat atau runtuhnya tubuh gunung ke laut.',
        'Krakatau 1883 meletus dahsyat, sedangkan Anak Krakatau 2018 memicu tsunami lewat longsoran.',
        'Gunung api di daratan yang jauh dari laut tidak memicu tsunami.'
      ]
    },
    {
      id: 'm3', phase: 'Simulasi', icon: 'landslide', type: 'simSlide',
      title: 'Simulasi Longsor Bawah Laut',
      mission: 'Atur lereng dasar laut dan pemicunya. Kapan longsoran memicu tsunami?',
      how: simHow('Jalankan simulasi'),
      recap: [
        'Longsor bawah laut terjadi pada lereng yang curam, biasanya dipicu gempa atau letusan.',
        'Makin banyak material yang longsor, makin besar air yang terdorong.',
        'Sumbernya dekat pantai, sehingga gelombang bisa tiba hanya dalam beberapa menit.'
      ]
    },
    {
      id: 'm4', phase: 'Simulasi', icon: 'meteor', type: 'simMeteor',
      title: 'Simulasi Hantaman Meteor',
      mission: 'Jatuhkan meteor dengan ukuran dan tempat jatuh yang berbeda.',
      how: simHow('Jatuhkan meteor!'),
      recap: [
        'Meteor kecil biasanya hancur dan meledak di udara.',
        'Meteor besar yang jatuh di laut bisa memindahkan air seketika dan memicu tsunami.',
        'Tsunami karena meteor sangat jarang. Penyebab paling sering tetap gempa bawah laut.'
      ]
    },
    {
      id: 'm5', phase: 'Simulasi', icon: 'ripple', type: 'simSpeed',
      title: 'Simulasi Perambatan Gelombang',
      mission: 'Ubah kedalaman laut dan hitung kecepatan serta tinggi gelombang tsunami.',
      how: simHow('Lepas gelombang'),
      recap: [
        'Kecepatan tsunami = akar(9,81 × kedalaman laut). Di laut 4.000 m kecepatannya lebih dari 700 km/jam.',
        'Di laut dalam gelombangnya rendah sehingga hampir tidak terasa oleh kapal.',
        'Mendekati pantai yang dangkal, gelombang melambat dan menjulang tinggi.'
      ]
    },
    {
      id: 'm6', phase: 'Simulasi', icon: 'timer', type: 'simArrival',
      title: 'Simulasi Waktu Tiba dan Evakuasi',
      mission: 'Hitung kapan gelombang tiba dan apakah warga sempat sampai ke tempat aman.',
      how: simHow('Hitung dan simulasikan'),
      recap: [
        'Waktu tiba gelombang = jarak sumber ÷ kecepatan gelombang. Sumber yang dekat berarti waktu yang sangat singkat.',
        'Setiap menit menunda bisa menentukan selamat atau tidak.',
        'Berjalan kaki ke tempat aman terdekat sering lebih cepat daripada naik mobil di jalan macet.'
      ]
    }
  ];

  RESPONSE_LEVELS.forEach(lv => { lv.island = 'response'; });
  SIM_LEVELS.forEach(lv => { lv.island = 'sim'; lv.phaseKey = 'sim'; });
  RECOVERY_LEVELS.forEach(lv => { lv.island = 'recovery'; lv.phaseKey = 'post'; });
  HISTORY_LEVELS.forEach(lv => { lv.island = 'history'; lv.phaseKey = 'hist'; });
  FINAL_LEVELS.forEach(lv => { lv.island = 'final'; lv.phaseKey = 'final'; });
  const ALL_LEVELS = [...BASIC_LEVELS, ...STRUCT_LEVELS, ...NONSTRUCT_LEVELS, ...RESPONSE_LEVELS, ...RECOVERY_LEVELS, ...HISTORY_LEVELS, ...SIM_LEVELS, ...FINAL_LEVELS];
  // Setiap pulau menampilkan 5 misi, mengutamakan game interaktif. Misi lain disimpan, tidak dihapus:
  // untuk menampilkannya lagi, hapus id-nya dari daftar ini. Katalog lengkap: docs/LEVELS.md.
  const HIDDEN_LEVELS = new Set([
    'b5', 'b7', 'b8', 'b9', 'b10',
    'm5',
    's4', 's6', 's7', 's9', 's10',
    'n2', 'n3', 'n5', 'n8', 'n11', 'n10',
    '4', '6', 'r7', 'r8', 'r9',
    'p3', 'p5', 'p7', 'p9', 'p10',
    'h4', 'h5', 'h6', 'h7', 'h10',
    'f1', 'f3', 'f5', 'f8', 'f9'
  ]);
  const LEVELS = ALL_LEVELS.filter(lv => !HIDDEN_LEVELS.has(String(lv.id)));
  const LEVEL_BY_ID = Object.fromEntries(LEVELS.map(lv => [String(lv.id), lv]));
  const MAX_STARS = LEVELS.length * 3;
  const islandOf = lv => ISLANDS.find(is => is.id === lv.island);
  const levelsOf = islandId => LEVELS.filter(lv => lv.island === islandId);
  const levelNo = lv => levelsOf(lv.island).indexOf(lv) + 1;
  const tagLabel = lv => (lv.island === 'response' ? `${lv.phase} tsunami` : lv.phase);

  const SIGNS = [
    { ok: true, ic: 'quake', anim: 'anim-shake', label: 'Gempa kuat dan lama', why: 'Kalau gempa terasa kuat sampai sulit berdiri atau berlangsung lama, segera menjauh dari pantai.' },
    { ok: true, ic: 'recede', anim: 'anim-recede', label: 'Air laut surut tiba-tiba', why: 'Air laut yang tiba-tiba surut jauh adalah tanda gelombang besar akan datang. Jangan mendekat!' },
    { ok: true, ic: 'rumble', anim: 'anim-rumble', label: 'Suara gemuruh dari laut', why: 'Suara gemuruh seperti kereta atau pesawat dari arah laut bisa menandakan tsunami.' },
    { ok: false, ic: 'rain', label: 'Hujan gerimis', why: 'Hujan biasa bukan tanda tsunami.' },
    { ok: false, ic: 'gull', label: 'Burung camar terbang', why: 'Burung terbang di pantai adalah pemandangan biasa.' },
    { ok: false, ic: 'rainbow', label: 'Muncul pelangi', why: 'Pelangi muncul setelah hujan dan tidak berhubungan dengan tsunami.' },
    { ok: false, ic: 'sun', label: 'Cuaca cerah dan panas', why: 'Tsunami bisa datang saat cuaca cerah. Cuaca bukan petunjuknya.' },
    { ok: false, ic: 'boat', label: 'Perahu nelayan berlayar', why: 'Perahu yang berlayar adalah pemandangan biasa di laut.' }
  ];

  const ITEMS = [
    { ok: true, ic: 'doc', label: 'Dokumen penting', why: 'Akta, kartu keluarga, dan ijazah. Simpan dalam plastik kedap air.' },
    { ok: true, ic: 'flashlight', label: 'Senter', why: 'Listrik bisa padam. Senter membantumu melihat di malam hari.' },
    { ok: true, ic: 'firstaid', label: 'Obat & P3K', why: 'Untuk merawat luka ringan dan obat rutin keluarga.' },
    { ok: true, ic: 'water', label: 'Air minum', why: 'Air bersih bisa sulit didapat setelah bencana.' },
    { ok: true, ic: 'food', label: 'Makanan tahan lama', why: 'Biskuit atau makanan kaleng yang tidak cepat basi.' },
    { ok: true, ic: 'radio', label: 'Radio & baterai', why: 'Untuk mendengar informasi resmi saat sinyal HP hilang.' },
    { ok: true, ic: 'shirt', label: 'Pakaian ganti', why: 'Pakaian kering membuatmu tetap hangat dan sehat.' },
    { ok: false, ic: 'tv', label: 'Televisi', why: 'Terlalu berat dan tidak berguna saat mengungsi.' },
    { ok: false, ic: 'gamepad', label: 'Konsol game', why: 'Bukan barang penting. Tas siaga harus ringan.' },
    { ok: false, ic: 'teddy', label: 'Boneka besar', why: 'Memakan tempat. Bawa yang benar-benar penting saja.' },
    { ok: false, ic: 'pan', label: 'Wajan', why: 'Berat dan tidak diperlukan di tas siaga.' },
    { ok: false, ic: 'plant', label: 'Tanaman hias', why: 'Tidak membantumu tetap selamat.' }
  ];

  // S laut, B pantai, R sungai, # reruntuhan, . jalan, u/r rambu evakuasi, H bukit, G titik kumpul, P rumah
  const ROUTE_MAP = [
    'SB.r..HG',
    'SBu#..HH',
    'SBu.R..H',
    'SBP.R#.H',
    'SB..R...',
    'SB#.R...'
  ];

  const QUAKE_QS = [
    {
      ic: 'quake', text: 'Lantai bergoyang kuat! Kamu sedang di dalam rumah.',
      options: [
        { ok: true, ic: 'duck-cover', text: 'Merunduk, berlindung di bawah meja yang kuat, dan lindungi kepala', why: 'Tepat! Lindungi diri dulu dari benda yang jatuh sampai guncangan berhenti.' },
        { ic: 'runner', text: 'Langsung lari keluar saat lantai masih bergoyang', why: 'Saat masih bergoyang, kamu bisa jatuh atau tertimpa benda. Lindungi diri dulu.' },
        { ic: 'phone', text: 'Merekam video untuk dibagikan ke media sosial', why: 'Keselamatanmu lebih penting daripada video.' }
      ]
    },
    {
      ic: 'wave', text: 'Guncangan berhenti. Gempanya tadi kuat dan lama, dan rumahmu dekat pantai.',
      options: [
        { ok: true, ic: 'mountain', text: 'Segera pergi ke tempat tinggi tanpa menunggu sirene', why: 'Benar! Gempa kuat atau lama di dekat pantai adalah tanda untuk langsung evakuasi.' },
        { ic: 'tv', text: 'Menunggu pengumuman di TV dulu', why: 'Tsunami bisa datang dalam hitungan menit. Jangan menunggu.' },
        { ic: 'eye', text: 'Pergi ke pantai untuk melihat air laut', why: 'Jangan pernah mendekat ke pantai. Justru menjauhlah ke tempat tinggi.' }
      ]
    },
    {
      ic: 'phone', text: 'Di tengah jalan, kamu sadar HP-mu tertinggal di rumah.',
      options: [
        { ok: true, ic: 'runner', text: 'Tetap lanjut ke tempat tinggi', why: 'Betul! Barang bisa diganti, nyawa tidak.' },
        { ic: 'house', text: 'Kembali sebentar untuk mengambil HP', why: 'Kembali ke rumah membuang waktu berharga dan sangat berbahaya.' },
        { ic: 'person-wait', text: 'Berhenti dan menunggu ada yang mengantar', why: 'Jangan berhenti. Terus bergerak ke tempat tinggi.' }
      ]
    },
    {
      ic: 'car', text: 'Jalan raya macet total oleh kendaraan yang mau mengungsi.',
      options: [
        { ok: true, ic: 'walker', text: 'Berjalan kaki atau berlari lewat jalur evakuasi', why: 'Tepat! Saat jalan macet, berjalan kaki ke tempat tinggi sering lebih cepat.' },
        { ic: 'car', text: 'Tetap menunggu di dalam mobil sampai jalan lancar', why: 'Menunggu di mobil yang terjebak macet sangat berbahaya.' },
        { ic: 'megaphone', text: 'Membunyikan klakson terus-menerus', why: 'Klakson tidak membuat jalan lancar. Lebih baik berjalan kaki lewat jalur evakuasi.' }
      ]
    }
  ];

  const AFTER_QS = [
    {
      ic: 'wave', text: 'Gelombang pertama sudah surut. Pantai terlihat tenang lagi.',
      options: [
        { ok: true, ic: 'mountain', text: 'Tetap di tempat tinggi', why: 'Benar! Tsunami bisa datang berkali-kali, dan gelombang berikutnya bisa lebih besar.' },
        { ic: 'camera', text: 'Turun ke pantai untuk melihat kerusakan', why: 'Bahaya! Gelombang susulan bisa datang kapan saja.' },
        { ic: 'house', text: 'Pulang untuk mengambil barang berharga', why: 'Jangan pulang dulu sampai petugas menyatakan aman.' }
      ]
    },
    {
      ic: 'chat', text: 'Ada pesan berantai di grup chat: "Sudah aman, ayo pulang!"',
      options: [
        { ok: true, ic: 'radio', text: 'Cek dulu informasi resmi dari BMKG atau BPBD', why: 'Tepat! Hanya percayai informasi dari lembaga resmi.' },
        { ic: 'runner', text: 'Langsung percaya dan pulang', why: 'Pesan berantai belum tentu benar. Tunggu informasi resmi.' },
        { ic: 'send', text: 'Sebarkan ke semua grup', why: 'Menyebarkan kabar yang belum pasti bisa membahayakan orang lain.' }
      ]
    },
    {
      ic: 'bandage', text: 'Temanmu di titik kumpul terluka ringan di kakinya.',
      options: [
        { ok: true, ic: 'firstaid', text: 'Beri pertolongan pertama dan lapor ke petugas', why: 'Bagus! Bersihkan dan tutup lukanya, lalu minta bantuan petugas.' },
        { ic: 'eye-off', text: 'Biarkan saja, nanti juga sembuh', why: 'Luka yang dibiarkan bisa infeksi, apalagi kalau terkena air kotor.' },
        { ic: 'walker', text: 'Mengajaknya ke pantai mencari bantuan', why: 'Jangan ke pantai. Cari petugas di titik kumpul.' }
      ]
    },
    {
      ic: 'family', text: 'Kamu sudah aman bersama keluargamu di titik kumpul.',
      options: [
        { ok: true, ic: 'phone-call', text: 'Kabari kerabat bahwa kalian selamat, lalu ikuti arahan petugas', why: 'Hebat! Keluarga jadi tenang, dan petugas tahu langkah selanjutnya.' },
        { ic: 'broom', text: 'Langsung pulang dan membersihkan rumah sendirian', why: 'Tunggu sampai daerahmu dinyatakan aman oleh petugas.' },
        { ic: 'swim', text: 'Bermain di genangan air', why: 'Genangan setelah tsunami bisa berisi puing tajam dan kotoran. Jauhi!' }
      ]
    }
  ];

  /* --- Pulau Ilmu (mengenal tsunami) --- */

  const TF_ITEMS = [
    { ic: 'wave', short: 'Gelombang besar', label: 'Tsunami adalah gelombang besar yang menyapu kawasan pantai.', zone: 'true', why: 'Benar! Tsunami adalah gelombang besar yang menyapu kawasan pantai.' },
    { ic: 'uplift', short: 'Dasar laut bergerak', label: 'Tsunami terjadi karena dasar laut terangkat atau turun secara mendadak.', zone: 'true', why: 'Benar! Pergerakan mendadak di dasar laut mengganggu air laut dan membentuk gelombang besar.' },
    { ic: 'gull', short: 'Karena angin', label: 'Tsunami disebabkan oleh angin kencang di permukaan laut.', zone: 'false', why: 'Salah. Ombak biasa disebabkan angin, sedangkan tsunami disebabkan gangguan di dasar laut.' },
    { ic: 'ripple', short: 'Hanya 1 gelombang', label: 'Tsunami hanya terdiri dari satu gelombang.', zone: 'false', why: 'Salah. Tsunami bisa datang berkali-kali, dan gelombang pertama belum tentu yang terbesar.' },
    { ic: 'tectonic', short: 'Paling sering: gempa', label: 'Gempa bawah laut adalah penyebab tsunami yang paling sering terjadi.', zone: 'true', why: 'Benar! Sebagian besar tsunami dipicu oleh gempa tektonik bawah laut.' },
    { ic: 'rain', short: 'Hanya saat badai', label: 'Tsunami hanya bisa terjadi saat cuaca buruk.', zone: 'false', why: 'Salah. Tsunami tidak bergantung pada cuaca dan bisa datang saat langit cerah.' },
    { ic: 'river', short: 'Lewat muara sungai', label: 'Gelombang tsunami bisa merambat naik lewat muara sungai.', zone: 'true', why: 'Benar! Karena itu, jauhi sungai dan muara saat evakuasi.' }
  ];
  const TF_CFG = {
    left: { key: 'true', label: 'Benar', sub: 'pernyataan tepat', ic: 'verified', cls: 'z-safe' },
    right: { key: 'false', label: 'Salah', sub: 'pernyataan keliru', ic: 'no-entry', cls: 'z-risk' },
    unit: 'Pernyataan', statement: true
  };

  const FORM_STEPS = [
    { ic: 'plates', text: 'Lempeng di dasar laut saling menekan dan menumpuk tekanan', hint: 'Awalnya, tekanan menumpuk di antara lempeng dasar laut.' },
    { ic: 'tectonic', text: 'Lempeng bergeser tiba-tiba sehingga terjadi gempa bawah laut', hint: 'Tekanan yang menumpuk akhirnya lepas sebagai gempa bawah laut.' },
    { ic: 'uplift', text: 'Dasar laut terangkat atau turun dan mendorong air di atasnya', hint: 'Gempa membuat dasar laut bergerak dan mendorong massa air.' },
    { ic: 'ripple', text: 'Gelombang menyebar ke segala arah dengan sangat cepat di laut dalam', hint: 'Air yang terdorong menyebar sebagai gelombang ke segala arah.' },
    { ic: 'shoal', text: 'Di dekat pantai yang dangkal, gelombang melambat dan makin tinggi', hint: 'Saat laut makin dangkal, gelombang melambat dan meninggi.' },
    { ic: 'house', text: 'Gelombang besar menyapu kawasan pantai', hint: 'Terakhir, gelombang tinggi itu menyapu daratan pantai.' }
  ];

  const CAUSE_PAIRS = [
    { ic: 'tectonic', name: 'Gempa tektonik bawah laut', fn: 'Lempeng bergeser vertikal di kedalaman dangkal (kurang dari 60–70 km) dengan magnitudo besar (lebih dari 7,0).' },
    { ic: 'volcano', name: 'Letusan gunung berapi', fn: 'Erupsi atau runtuhnya kaldera gunung api di laut atau dekat pantai mendesak massa air.' },
    { ic: 'landslide', name: 'Longsor bawah laut', fn: 'Sedimen atau lereng dasar laut runtuh mendadak, umumnya dipicu gempa atau erupsi.' },
    { ic: 'meteor', name: 'Hantaman meteor', fn: 'Benda luar angkasa berukuran besar jatuh ke laut dan memindahkan air seketika.' }
  ];

  // Syarat (disederhanakan) gempa pemicu tsunami, sesuai materi: di laut, dangkal, kuat, vertikal.
  const LAB_GOALS = [
    {
      text: 'Buat gempa yang memicu tsunami.',
      check: r => r.tsunami,
      hint: 'Tsunami butuh gempa di laut, dangkal (kurang dari 70 km), kuat (lebih dari 7,0), dan lempeng bergerak naik-turun.'
    },
    {
      text: 'Buat gempa kuat (lebih dari 7,0) di laut yang TIDAK memicu tsunami karena pusatnya terlalu dalam.',
      check: r => !r.tsunami && r.sea && r.mag > 7 && r.vertical && r.depth >= 70,
      hint: 'Tetap di laut, magnitudo di atas 7,0, dan gerakan vertikal. Lalu geser kedalaman menjadi 70 km atau lebih.'
    },
    {
      text: 'Buat gempa kuat dan dangkal di laut yang TIDAK memicu tsunami karena lempengnya bergeser mendatar.',
      check: r => !r.tsunami && r.sea && r.mag > 7 && r.depth < 70 && !r.vertical,
      hint: 'Tetap di laut, magnitudo di atas 7,0, kedalaman kurang dari 70 km, lalu pilih gerakan mendatar.'
    }
  ];

  const IMPACT_QS = [
    {
      ic: 'heart-broken', text: 'Mengapa tsunami bisa menimbulkan banyak korban jiwa?',
      options: [
        { ok: true, ic: 'timer', text: 'Waktu evakuasi terbatas sehingga banyak orang tidak sempat menyelamatkan diri', why: 'Tepat! Korban bisa tenggelam, tertimpa reruntuhan, atau terluka.' },
        { ic: 'sun', text: 'Karena tsunami selalu datang saat cuaca panas', why: 'Tsunami tidak bergantung pada cuaca.' },
        { ic: 'gull', text: 'Karena gelombangnya kecil dan pelan', why: 'Justru gelombangnya besar dan kuat.' }
      ]
    },
    {
      ic: 'crop', text: 'Air laut masuk ke sawah dan kebun setelah tsunami. Apa akibatnya?',
      options: [
        { ok: true, ic: 'crop', text: 'Kadar garam tanah naik sehingga pertanian terganggu', why: 'Benar! Air laut menaikkan kadar garam pada tanah dan sumber air.' },
        { ic: 'sprout', text: 'Tanah jadi lebih subur', why: 'Garam dari air laut justru merusak tanaman.' },
        { ic: 'check', text: 'Tidak ada pengaruhnya', why: 'Air laut berdampak besar pada lahan pertanian.' }
      ]
    },
    {
      ic: 'water', text: 'Mengapa risiko penyakit meningkat setelah tsunami?',
      options: [
        { ok: true, ic: 'water', text: 'Sumber air bersih tercemar', why: 'Tepat! Pencemaran air meningkatkan risiko penyakit.' },
        { ic: 'rain', text: 'Karena cuaca menjadi dingin', why: 'Penyebab utamanya adalah air yang tercemar.' },
        { ic: 'fish', text: 'Karena banyak ikan terdampar', why: 'Penyebab utamanya adalah sumber air bersih yang tercemar.' }
      ]
    },
    {
      ic: 'radiation', text: 'Apa yang terjadi di Fukushima, Jepang, tahun 2011 akibat tsunami?',
      options: [
        { ok: true, ic: 'radiation', text: 'Fasilitas nuklir rusak sehingga terjadi pencemaran radiasi', why: 'Benar! Kerusakan fasilitas nuklir menyebabkan pencemaran radiasi.' },
        { ic: 'mountain', text: 'Terbentuk gunung baru', why: 'Yang terjadi adalah kerusakan fasilitas nuklir dan pencemaran radiasi.' },
        { ic: 'check', text: 'Tidak ada kerusakan apa pun', why: 'Tsunami 2011 menimbulkan kerusakan besar, termasuk di fasilitas nuklir.' }
      ]
    },
    {
      ic: 'fish', text: 'Apa dampak tsunami bagi ekosistem laut?',
      options: [
        { ok: true, ic: 'fish', text: 'Terumbu karang rusak dan laut tercemar limbah serta bahan beracun', why: 'Tepat! Ekosistem laut ikut rusak dan tercemar.' },
        { ic: 'sprout', text: 'Terumbu karang tumbuh lebih cepat', why: 'Tsunami justru merusak terumbu karang.' },
        { ic: 'boat', text: 'Laut menjadi lebih bersih', why: 'Tsunami membawa limbah dan bahan beracun ke laut.' }
      ]
    },
    {
      ic: 'sprout', text: 'Apa yang bisa kita pelajari dari tsunami yang pernah terjadi?',
      options: [
        { ok: true, ic: 'sprout', text: 'Peneliti belajar dari setiap tsunami sehingga mitigasi menjadi lebih baik', why: 'Benar! Setiap peristiwa tsunami diteliti agar peringatan dini dan evakuasi makin baik.' },
        { ic: 'house', text: 'Rumah warga menjadi lebih kuat', why: 'Tsunami merusak bangunan. Dampak positifnya hanya pada kondisi tertentu, misalnya bagi ekosistem.' },
        { ic: 'water', text: 'Air bersih menjadi lebih banyak', why: 'Tsunami justru mencemari sumber air bersih.' }
      ]
    }
  ];

  /* --- Pulau Benteng (struktural) --- */

  const PAIRS = [
    { ic: 'seawall', name: 'Tanggul pantai', fn: 'Memperlambat dan meredam energi gelombang di garis pantai.' },
    { ic: 'building', name: 'Bangunan tahan gempa', fn: 'Dirancang tahan guncangan agar tidak roboh saat gempa awal.' },
    { ic: 'tower', name: 'Menara evakuasi vertikal', fn: 'Tempat berlindung yang tinggi di wilayah yang minim dataran tinggi.' },
    { ic: 'mangrove', name: 'Hutan mangrove', fn: 'Akar vegetasinya membantu meredam sebagian energi gelombang.' },
    { ic: 'breakwater', name: 'Pemecah gelombang lepas pantai', fn: 'Memecah kekuatan gelombang di laut sebelum mendekati garis pantai.' }
  ];

  // Lokasi dari laut (kiri) ke darat (kanan); setiap lokasi cocok untuk satu bangunan.
  const BUILD_SLOTS = [
    { id: 'offshore', label: 'Laut lepas', cls: 'z-deep', piece: 'breakwater' },
    { id: 'shore', label: 'Garis pantai', cls: 'z-shore', piece: 'seawall' },
    { id: 'mud', label: 'Pesisir berlumpur', cls: 'z-mud', piece: 'mangrove' },
    { id: 'town', label: 'Kawasan rumah & sekolah', cls: 'z-town', piece: 'building' },
    { id: 'flat', label: 'Desa datar tanpa bukit', cls: 'z-flat', piece: 'tower' }
  ];
  const BUILD_PIECES = {
    breakwater: { name: 'Pemecah gelombang', hint: 'Pemecah gelombang dipasang di laut lepas, supaya gelombang sudah pecah sebelum mendekati pantai.', test: 'Gelombang pecah di laut lepas.' },
    seawall: { name: 'Tanggul pantai', hint: 'Tanggul dibangun tepat di garis pantai untuk memperlambat gelombang yang datang.', test: 'Tanggul memperlambat gelombang di garis pantai.' },
    mangrove: { name: 'Hutan mangrove', hint: 'Mangrove tumbuh di pesisir berlumpur yang terkena pasang-surut.', test: 'Akar mangrove meredam sisa energi gelombang.' },
    building: { name: 'Bangunan tahan gempa', hint: 'Bangunan tahan gempa dibutuhkan di kawasan rumah dan sekolah agar tidak roboh saat gempa awal.', test: 'Rumah dan sekolah tetap berdiri setelah gempa.' },
    tower: { name: 'Menara evakuasi', hint: 'Menara evakuasi vertikal dibangun di desa datar yang jauh dari bukit, sebagai tempat berlindung yang tinggi.', test: 'Warga desa datar naik ke menara evakuasi.' }
  };

  const STRUCT_QS = [
    {
      ic: 'tower', text: 'Desa nelayanmu datar dan jauh dari bukit. Ke mana warga berlindung saat ada ancaman tsunami?',
      options: [
        { ok: true, ic: 'tower', text: 'Naik ke menara evakuasi vertikal', why: 'Tepat! Menara evakuasi vertikal dibangun untuk wilayah yang minim dataran tinggi.' },
        { ic: 'house', text: 'Bersembunyi di dalam rumah satu lantai', why: 'Rumah satu lantai tidak cukup tinggi untuk berlindung dari gelombang.' },
        { ic: 'boat', text: 'Berlindung di dalam perahu di dermaga', why: 'Dermaga dan perahu justru berada di zona paling berbahaya.' }
      ]
    },
    {
      ic: 'building', text: 'Tsunami biasanya datang setelah gempa. Mengapa bangunan di pesisir harus tahan gempa?',
      options: [
        { ok: true, ic: 'building', text: 'Agar tidak roboh saat gempa awal dan tetap bisa dipakai berlindung', why: 'Benar! Bangunan yang roboh saat gempa membuat warga celaka sebelum tsunami datang.' },
        { ic: 'eye', text: 'Supaya terlihat lebih bagus', why: 'Tujuan utamanya keselamatan, bukan penampilan.' },
        { ic: 'wave', text: 'Supaya air tsunami sama sekali tidak bisa masuk', why: 'Tidak ada bangunan yang bisa menahan tsunami sepenuhnya. Yang penting bangunan tidak roboh saat gempa.' }
      ]
    },
    {
      ic: 'mangrove', text: 'Hutan mangrove di pesisir akan ditebang untuk dijadikan tempat wisata. Apa akibatnya?',
      options: [
        { ok: true, ic: 'wave', text: 'Perlindungan alami berkurang, gelombang lebih mudah mencapai daratan', why: 'Tepat! Akar mangrove membantu meredam sebagian energi gelombang.' },
        { ic: 'check', text: 'Tidak ada pengaruhnya', why: 'Mangrove adalah benteng alami, jadi menebangnya mengurangi perlindungan pesisir.' },
        { ic: 'sun', text: 'Gelombang tsunami jadi berhenti total', why: 'Justru sebaliknya, gelombang jadi lebih mudah masuk ke daratan.' }
      ]
    },
    {
      ic: 'breakwater', text: 'Apa fungsi pemecah gelombang yang dibangun di lepas pantai?',
      options: [
        { ok: true, ic: 'breakwater', text: 'Memecah kekuatan gelombang sebelum mendekati garis pantai', why: 'Benar! Struktur di lepas pantai melemahkan gelombang lebih awal.' },
        { ic: 'pier', text: 'Tempat menambatkan kapal nelayan', why: 'Itu fungsi dermaga, bukan pemecah gelombang.' },
        { ic: 'rumble', text: 'Membuat gelombang menjadi lebih tinggi', why: 'Pemecah gelombang justru melemahkan gelombang.' }
      ]
    },
    {
      ic: 'seawall', text: 'Desamu sudah punya tanggul pantai. Tiba-tiba terasa gempa kuat dan lama. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'runner', text: 'Tetap evakuasi ke tempat tinggi', why: 'Tepat! Tanggul hanya memperlambat dan meredam gelombang, bukan menghentikannya. Tetap evakuasi.' },
        { ic: 'house', text: 'Tetap di rumah karena sudah ada tanggul', why: 'Tanggul tidak menjamin aman 100%. Saat ada tanda tsunami, tetap evakuasi.' },
        { ic: 'eye', text: 'Naik ke atas tanggul untuk melihat laut', why: 'Tanggul berada di garis pantai, tempat yang paling berbahaya.' }
      ]
    },
    {
      ic: 'crane', text: 'Mana yang termasuk mitigasi struktural?',
      options: [
        { ok: true, ic: 'crane', text: 'Membangun tanggul, menara evakuasi, dan menanam mangrove', why: 'Benar! Mitigasi struktural adalah upaya fisik berupa pembangunan sarana pelindung.' },
        { ic: 'megaphone', text: 'Sosialisasi dan latihan evakuasi warga', why: 'Itu termasuk mitigasi non-struktural.' },
        { ic: 'person-wait', text: 'Menunggu bantuan setelah bencana', why: 'Itu bukan mitigasi. Mitigasi dilakukan sebelum bencana untuk mengurangi dampaknya.' }
      ]
    }
  ];

  /* --- Pulau Siaga Warga (non-struktural) --- */

  const EWS_STEPS = [
    { ic: 'tectonic', text: 'Gempa besar terjadi di dasar laut', hint: 'Semuanya berawal dari gempa di dasar laut.' },
    { ic: 'buoy', text: 'Sensor dan alat pemantau mendeteksi potensi tsunami', hint: 'Setelah gempa, alat pemantau mendeteksi tanda-tanda tsunami.' },
    { ic: 'monitor', text: 'BMKG menganalisis data dan mengeluarkan peringatan dini', hint: 'Data dari alat pemantau dianalisis dulu sebelum peringatan dikeluarkan.' },
    { ic: 'siren', text: 'Peringatan disebarkan lewat sirine, SMS, dan radio', hint: 'Peringatan harus disebarkan dulu agar sampai ke warga.' },
    { ic: 'runner', text: 'Warga menerima peringatan dan segera evakuasi', hint: 'Evakuasi adalah langkah terakhir setelah warga menerima peringatan.' }
  ];

  const DRILL_STEPS = [
    { ic: 'siren', text: 'Dengarkan sirene dan arahan petugas', hint: 'Latihan dimulai saat sirene berbunyi.' },
    { ic: 'bag', text: 'Ambil tas siaga yang sudah disiapkan', hint: 'Sebelum keluar, ambil tas siaga yang sudah siap.' },
    { ic: 'walker', text: 'Keluar dengan tertib, tidak berdesakan', hint: 'Keluar dengan tertib dulu sebelum menuju jalur evakuasi.' },
    { ic: 'map', text: 'Ikuti rambu jalur evakuasi', hint: 'Di luar, ikuti rambu jalur evakuasi.' },
    { ic: 'flag', text: 'Berkumpul di titik kumpul', hint: 'Rambu evakuasi membawamu ke titik kumpul.' },
    { ic: 'doc', text: 'Lapor ke petugas agar semua warga terdata', hint: 'Terakhir, lapor ke petugas di titik kumpul.' }
  ];

  const ZONE_ITEMS = [
    { ic: 'house', label: 'Permukiman padat', zone: 'safe', why: 'Kebijakan tata ruang membatasi atau melarang permukiman padat di zona rawan tsunami.' },
    { ic: 'school', label: 'Sekolah', zone: 'safe', why: 'Sekolah berisi banyak anak, jadi sebaiknya dibangun di zona aman.' },
    { ic: 'hospital', label: 'Rumah sakit', zone: 'safe', why: 'Rumah sakit harus tetap berfungsi saat bencana, jadi dibangun di zona aman.' },
    { ic: 'mangrove', label: 'Hutan mangrove', zone: 'risk', why: 'Mangrove ditanam di pesisir sebagai sabuk hijau peredam gelombang.' },
    { ic: 'pier', label: 'Dermaga nelayan', zone: 'risk', why: 'Dermaga memang harus di tepi laut, tapi perlu dilengkapi jalur evakuasi.' },
    { ic: 'park', label: 'Taman dan ruang terbuka hijau', zone: 'risk', why: 'Ruang terbuka di zona rawan mengurangi jumlah bangunan dan orang di dekat pantai.' },
    { ic: 'building', label: 'Kantor posko bencana', zone: 'safe', why: 'Pusat komando bencana harus aman agar bisa mengatur evakuasi dan bantuan.' }
  ];

  const MAP_QS = [
    {
      art: 'evac-map', text: 'Di peta, warna merah di dekat pantai menandakan apa?',
      options: [
        { ok: true, ic: 'no-entry', text: 'Zona bahaya yang rawan terkena tsunami', why: 'Benar! Zona merah adalah daerah yang paling rawan terkena tsunami.' },
        { ic: 'flag', text: 'Tempat berkumpul yang paling aman', why: 'Tempat berkumpul yang aman ditandai TES di zona hijau.' },
        { ic: 'umbrella', text: 'Kawasan wisata pantai', why: 'Warna zona di peta evakuasi menunjukkan tingkat bahaya, bukan tempat wisata.' }
      ]
    },
    {
      art: 'evac-map', text: 'Rumahmu bertanda bintang. Ke mana kamu mengungsi?',
      options: [
        { ok: true, ic: 'mountain', text: 'Ke TES di bukit, mengikuti panah hijau', why: 'Tepat! Ikuti panah jalur evakuasi menuju Tempat Evakuasi Sementara di zona aman.' },
        { ic: 'park', text: 'Ke lapangan di seberang sungai lewat jembatan muara', why: 'Jalur itu melewati muara sungai, tempat gelombang bisa merambat masuk.' },
        { ic: 'boat', text: 'Ke pantai untuk naik perahu', why: 'Pantai adalah zona paling berbahaya. Menjauhlah dari laut.' }
      ]
    },
    {
      art: 'evac-map', text: 'Bagian peta mana yang sebaiknya dihindari saat evakuasi?',
      options: [
        { ok: true, ic: 'no-entry', text: 'Jembatan dan jalan di dekat muara sungai', why: 'Benar! Gelombang tsunami bisa merambat naik lewat muara sungai.' },
        { ic: 'mountain', text: 'Jalan menuju bukit', why: 'Jalan menuju bukit justru jalur evakuasi yang aman.' },
        { ic: 'map', text: 'Jalan yang dilengkapi rambu evakuasi', why: 'Rambu evakuasi menunjukkan jalan yang harus diikuti.' }
      ]
    },
    {
      art: 'evac-map', text: 'Mengapa peta jalur evakuasi perlu dipasang di tempat umum?',
      options: [
        { ok: true, ic: 'family', text: 'Supaya setiap warga pesisir tahu rute dan titik kumpul yang aman', why: 'Tepat! Peta jalur evakuasi harus diketahui setiap warga pesisir.' },
        { ic: 'eye', text: 'Hanya sebagai hiasan desa', why: 'Peta jalur evakuasi adalah alat keselamatan, bukan hiasan.' },
        { ic: 'person-wait', text: 'Supaya warga tidak perlu ikut latihan evakuasi', why: 'Peta dan latihan saling melengkapi. Keduanya tetap penting.' }
      ]
    }
  ];

  const EDU_QS = [
    {
      ic: 'siren', text: 'Lewat apa saja peringatan dini tsunami bisa disebarkan?',
      options: [
        { ok: true, ic: 'radio', text: 'Sirine, SMS, dan radio', why: 'Benar! Peringatan dini disebarkan lewat sirine, SMS, atau radio agar cepat sampai ke warga.' },
        { ic: 'doc', text: 'Hanya lewat koran besok pagi', why: 'Koran terlalu lambat. Peringatan harus sampai dalam hitungan menit.' },
        { ic: 'cross', text: 'Tidak perlu disebarkan', why: 'Peringatan yang tidak disebarkan tidak bisa menyelamatkan warga.' }
      ]
    },
    {
      ic: 'runner', text: 'Mengapa latihan evakuasi perlu dilakukan secara berkala?',
      options: [
        { ok: true, ic: 'check', text: 'Agar warga siap dan sigap saat darurat sungguhan', why: 'Tepat! Latihan rutin membuat warga terbiasa dengan langkah evakuasi.' },
        { ic: 'school', text: 'Supaya sekolah diliburkan', why: 'Latihan evakuasi bertujuan melatih kesiapan, bukan untuk libur.' },
        { ic: 'person-wait', text: 'Cukup sekali seumur hidup', why: 'Latihan perlu diulang supaya warga tidak lupa dan tetap sigap.' }
      ]
    },
    {
      ic: 'chat', text: 'Temanmu belum tahu tanda-tanda alam tsunami. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'megaphone', text: 'Jelaskan tanda alam tsunami dan langkah evakuasinya', why: 'Hebat! Edukasi dan sosialisasi membuat lebih banyak orang siap.' },
        { ic: 'eye-off', text: 'Biarkan saja, itu urusannya', why: 'Pengetahuan siaga sebaiknya dibagikan supaya semua orang selamat.' },
        { ic: 'send', text: 'Kirim kabar menakutkan yang belum pasti benar', why: 'Kabar yang belum pasti benar bisa membuat panik. Bagikan informasi yang benar.' }
      ]
    },
    {
      ic: 'zoning', text: 'Pemerintah melarang permukiman padat dibangun di zona rawan tsunami. Ini termasuk mitigasi apa?',
      options: [
        { ok: true, ic: 'zoning', text: 'Non-struktural: aturan tata ruang dan zonasi pesisir', why: 'Benar! Aturan dan kebijakan termasuk mitigasi non-struktural.' },
        { ic: 'seawall', text: 'Struktural: membangun tanggul', why: 'Aturan tata ruang tidak membangun apa pun secara fisik, jadi bukan struktural.' },
        { ic: 'cross', text: 'Bukan termasuk mitigasi', why: 'Aturan tata ruang termasuk mitigasi karena mengurangi risiko bencana.' }
      ]
    },
    {
      ic: 'megaphone', text: 'Mana contoh mitigasi non-struktural?',
      options: [
        { ok: true, ic: 'map', text: 'Peta jalur evakuasi dan sosialisasi warga', why: 'Tepat! Keduanya tidak membangun sarana fisik pelindung.' },
        { ic: 'breakwater', text: 'Membangun pemecah gelombang', why: 'Itu mitigasi struktural karena berupa bangunan fisik.' },
        { ic: 'tower', text: 'Membangun menara evakuasi', why: 'Itu mitigasi struktural karena berupa bangunan fisik.' }
      ]
    }
  ];

  /* --- Materi tambahan --- */

  const DEEP_ITEMS = [
    { ic: 'boat', short: 'Kapal hampir tak terasa', label: 'Kapal nelayan di tengah laut hampir tidak merasakan gelombangnya.', zone: 'deep', why: 'Di laut dalam, tinggi tsunami biasanya hanya sekitar satu meter atau kurang, jadi kapal hampir tidak merasakannya.' },
    { ic: 'ripple', short: 'Sangat cepat', label: 'Gelombang melaju sangat cepat, hampir secepat pesawat jet.', zone: 'deep', why: 'Di laut dalam, tsunami bisa melaju ratusan kilometer per jam.' },
    { ic: 'wave', short: 'Rendah dan panjang', label: 'Gelombangnya rendah, tetapi jarak antar-puncaknya sangat panjang.', zone: 'deep', why: 'Di laut dalam, gelombang tsunami rendah namun sangat panjang.' },
    { ic: 'shoal', short: 'Melambat dan meninggi', label: 'Gelombang melambat dan makin tinggi.', zone: 'shore', why: 'Saat laut makin dangkal di dekat pantai, gelombang melambat dan meninggi.' },
    { ic: 'recede', short: 'Air surut dulu', label: 'Air laut bisa surut jauh sebelum gelombang besar datang.', zone: 'shore', why: 'Surutnya air laut di pantai terjadi di dekat pantai dan merupakan tanda bahaya.' },
    { ic: 'house', short: 'Menyapu daratan', label: 'Gelombang menghantam dan masuk jauh ke daratan.', zone: 'shore', why: 'Di pantai, tsunami bisa merusak bangunan dan masuk jauh ke daratan.' }
  ];
  const DEEP_CFG = {
    left: { key: 'deep', label: 'Laut dalam', sub: 'jauh dari pantai', ic: 'ripple', cls: 'z-deepsea' },
    right: { key: 'shore', label: 'Dekat pantai', sub: 'laut dangkal', ic: 'shoal', cls: 'z-shoresea' },
    unit: 'Kartu', statement: true
  };

  const WAVE_ITEMS = [
    { ic: 'gull', short: 'Karena angin', label: 'Dibangkitkan oleh angin yang bertiup di permukaan laut.', zone: 'wind', why: 'Ombak biasa dibangkitkan angin. Tsunami tidak bergantung pada angin.' },
    { ic: 'tectonic', short: 'Karena dasar laut', label: 'Dipicu pergerakan mendadak di dasar laut, misalnya gempa.', zone: 'tsunami', why: 'Tsunami dipicu gangguan di dasar laut seperti gempa, longsor, atau letusan gunung api.' },
    { ic: 'ripple', short: 'Hanya permukaan', label: 'Hanya bagian permukaan air yang bergerak.', zone: 'wind', why: 'Pada ombak biasa, hanya permukaan air yang bergerak.' },
    { ic: 'uplift', short: 'Seluruh kolom air', label: 'Seluruh air dari dasar sampai permukaan ikut bergerak.', zone: 'tsunami', why: 'Tsunami menggerakkan seluruh kolom air, karena itu energinya sangat besar.' },
    { ic: 'timer', short: 'Tiap beberapa detik', label: 'Gelombang datang setiap beberapa detik.', zone: 'wind', why: 'Ombak biasa datang berulang setiap beberapa detik.' },
    { ic: 'rumble', short: 'Berjarak bermenit-menit', label: 'Gelombang berikutnya bisa datang beberapa menit kemudian.', zone: 'tsunami', why: 'Jarak antar-gelombang tsunami bisa bermenit-menit, jadi jangan kembali setelah gelombang pertama.' },
    { ic: 'house', short: 'Masuk jauh ke darat', label: 'Bisa masuk jauh ke daratan dan merusak bangunan.', zone: 'tsunami', why: 'Tsunami bisa menerjang jauh ke daratan, tidak seperti ombak biasa.' }
  ];
  const WAVE_CFG = {
    left: { key: 'wind', label: 'Ombak biasa', sub: 'karena angin', ic: 'gull', cls: 'z-deepsea' },
    right: { key: 'tsunami', label: 'Tsunami', sub: 'karena gangguan dasar laut', ic: 'wave', cls: 'z-risk' },
    unit: 'Kartu', statement: true
  };

  const TERM_PAIRS = [
    { ic: 'tectonic', name: 'Hiposentrum', fn: 'Pusat gempa yang berada di dalam bumi.' },
    { ic: 'flag', name: 'Episentrum', fn: 'Titik di permukaan bumi yang tepat berada di atas pusat gempa.' },
    { ic: 'monitor', name: 'Magnitudo', fn: 'Ukuran besarnya kekuatan atau energi gempa.' },
    { ic: 'plates', name: 'Lempeng tektonik', fn: 'Bongkahan besar kerak bumi yang terus bergerak perlahan.' },
    { ic: 'wave', name: 'Tsunami', fn: 'Kata dari bahasa Jepang: tsu berarti pelabuhan dan nami berarti gelombang.' }
  ];

  const HISTORY_QS = [
    {
      ic: 'plates', text: 'Mengapa Indonesia termasuk negara yang rawan tsunami?',
      options: [
        { ok: true, ic: 'tectonic', text: 'Berada di pertemuan beberapa lempeng tektonik dan memiliki banyak gunung api', why: 'Benar! Pertemuan lempeng dan banyaknya gunung api membuat Indonesia sering mengalami gempa dan berpotensi tsunami.' },
        { ic: 'sun', text: 'Karena Indonesia beriklim tropis', why: 'Iklim tidak menyebabkan tsunami.' },
        { ic: 'rain', text: 'Karena sering turun hujan', why: 'Hujan tidak menyebabkan tsunami.' }
      ]
    },
    {
      ic: 'wave', text: 'Tsunami Aceh pada 26 Desember 2004 dipicu oleh apa?',
      options: [
        { ok: true, ic: 'tectonic', text: 'Gempa bawah laut yang sangat besar di Samudra Hindia', why: 'Benar! Gempa sangat kuat di dasar Samudra Hindia memicu tsunami yang melanda banyak negara.' },
        { ic: 'volcano', text: 'Letusan gunung berapi', why: 'Tsunami Aceh 2004 dipicu gempa bawah laut, bukan letusan gunung.' },
        { ic: 'meteor', text: 'Jatuhnya meteor ke laut', why: 'Tsunami Aceh 2004 dipicu gempa bawah laut yang sangat besar.' }
      ]
    },
    {
      ic: 'volcano', text: 'Tsunami Selat Sunda pada Desember 2018 datang tanpa didahului gempa kuat. Apa pemicunya?',
      options: [
        { ok: true, ic: 'volcano', text: 'Longsoran tubuh Gunung Anak Krakatau ke laut', why: 'Benar! Peristiwa ini menunjukkan tsunami tidak selalu didahului gempa kuat, jadi tetap waspada di pesisir.' },
        { ic: 'tectonic', text: 'Gempa tektonik yang sangat besar', why: 'Saat itu tidak ada gempa tektonik besar. Pemicunya adalah longsoran Gunung Anak Krakatau.' },
        { ic: 'gull', text: 'Angin yang sangat kencang', why: 'Angin tidak menyebabkan tsunami. Pemicunya adalah longsoran Gunung Anak Krakatau.' }
      ]
    },
    {
      ic: 'volcano', text: 'Letusan dahsyat Gunung Krakatau pada tahun 1883 juga menimbulkan apa?',
      options: [
        { ok: true, ic: 'wave', text: 'Tsunami besar di sekitar Selat Sunda', why: 'Benar! Letusan gunung api di laut dapat memicu tsunami.' },
        { ic: 'rain', text: 'Banjir akibat hujan deras', why: 'Letusan Krakatau 1883 memicu tsunami besar, bukan banjir hujan.' },
        { ic: 'sun', text: 'Kemarau panjang', why: 'Letusan Krakatau 1883 memicu tsunami besar di sekitar Selat Sunda.' }
      ]
    },
    {
      ic: 'family', text: 'Pada tsunami 2004, banyak warga Pulau Simeulue selamat. Apa sebabnya?',
      options: [
        { ok: true, ic: 'megaphone', text: 'Kearifan lokal smong: saat gempa kuat dan air laut surut, segera lari ke bukit', why: 'Tepat! Cerita smong diwariskan turun-temurun dan menyelamatkan banyak nyawa.' },
        { ic: 'boat', text: 'Mereka berlayar ke tengah laut', why: 'Warga Simeulue selamat karena mengikuti pesan smong untuk lari ke tempat tinggi.' },
        { ic: 'house', text: 'Mereka bersembunyi di dalam rumah', why: 'Rumah tidak aman dari tsunami. Warga selamat karena lari ke bukit.' }
      ]
    },
    {
      ic: 'quake', text: 'Tsunami di Teluk Palu pada September 2018 terjadi setelah peristiwa apa?',
      options: [
        { ok: true, ic: 'tectonic', text: 'Gempa kuat yang mengguncang Sulawesi Tengah', why: 'Benar! Gempa kuat di sekitar Palu diikuti tsunami yang menerjang Teluk Palu.' },
        { ic: 'meteor', text: 'Jatuhnya meteor', why: 'Tsunami Palu terjadi setelah gempa kuat.' },
        { ic: 'rain', text: 'Hujan deras berhari-hari', why: 'Hujan tidak memicu tsunami. Tsunami Palu terjadi setelah gempa kuat.' }
      ]
    }
  ];

  const EXAM_BASIC_QS = [
    {
      ic: 'wave', text: 'Apa itu tsunami?',
      options: [
        { ok: true, ic: 'uplift', text: 'Gelombang besar akibat air laut terganggu oleh pergerakan mendadak di dasar laut', why: 'Benar! Itulah pengertian tsunami.' },
        { ic: 'rain', text: 'Ombak tinggi karena badai', why: 'Ombak badai disebabkan angin, bukan gangguan di dasar laut.' },
        { ic: 'water', text: 'Banjir karena hujan deras', why: 'Banjir hujan berbeda dengan tsunami.' }
      ]
    },
    {
      ic: 'tectonic', text: 'Penyebab tsunami yang paling sering adalah...',
      options: [
        { ok: true, ic: 'tectonic', text: 'Gempa tektonik bawah laut', why: 'Benar! Sebagian besar tsunami dipicu gempa bawah laut.' },
        { ic: 'gull', text: 'Angin kencang', why: 'Angin membangkitkan ombak biasa, bukan tsunami.' },
        { ic: 'ripple', text: 'Pasang air laut biasa', why: 'Pasang surut biasa tidak menyebabkan tsunami.' }
      ]
    },
    {
      ic: 'recede', text: 'Air laut di pantai tiba-tiba surut jauh. Artinya?',
      options: [
        { ok: true, ic: 'runner', text: 'Gelombang besar mungkin akan datang, segera menjauh ke tempat tinggi', why: 'Tepat! Air laut yang surut tiba-tiba adalah tanda bahaya.' },
        { ic: 'fish', text: 'Waktu yang tepat untuk mencari ikan', why: 'Jangan mendekat! Gelombang besar bisa datang sebentar lagi.' },
        { ic: 'sun', text: 'Laut sedang tenang', why: 'Air laut yang surut tiba-tiba justru tanda bahaya.' }
      ]
    },
    {
      ic: 'shoal', text: 'Mengapa tsunami makin tinggi saat mendekati pantai?',
      options: [
        { ok: true, ic: 'shoal', text: 'Laut makin dangkal sehingga gelombang melambat dan meninggi', why: 'Benar! Di perairan dangkal, gelombang tsunami melambat dan meninggi.' },
        { ic: 'gull', text: 'Angin di pantai lebih kencang', why: 'Angin tidak memengaruhi tinggi tsunami. Penyebabnya laut yang makin dangkal.' },
        { ic: 'rain', text: 'Air hujan menambah tinggi gelombang', why: 'Penyebabnya laut yang makin dangkal, bukan hujan.' }
      ]
    },
    {
      ic: 'ripple', text: 'Gelombang pertama tsunami sudah lewat. Apakah sudah aman?',
      options: [
        { ok: true, ic: 'mountain', text: 'Belum, gelombang berikutnya bisa datang dan lebih besar', why: 'Tepat! Tetap di tempat tinggi sampai ada informasi resmi.' },
        { ic: 'house', text: 'Sudah aman, boleh kembali ke rumah', why: 'Gelombang berikutnya bisa datang dan bahkan lebih besar.' },
        { ic: 'sun', text: 'Aman asalkan cuaca cerah', why: 'Cuaca tidak menentukan keamanan dari tsunami.' }
      ]
    },
    {
      ic: 'tectonic', text: 'Gempa seperti apa yang berpotensi memicu tsunami?',
      options: [
        { ok: true, ic: 'uplift', text: 'Di laut, dangkal, kuat, dan lempeng bergerak naik-turun', why: 'Benar! Itulah syarat umum gempa pemicu tsunami.' },
        { ic: 'house', text: 'Gempa kecil di darat', why: 'Gempa kecil di darat umumnya tidak memicu tsunami.' },
        { ic: 'plates', text: 'Gempa sangat dalam yang bergeser mendatar', why: 'Gempa yang sangat dalam atau bergeser mendatar umumnya tidak memicu tsunami.' }
      ]
    }
  ];

  const SAFEHOUSE_ITEMS = [
    { ok: true, ic: 'foundation', label: 'Fondasi kuat yang menyatu dengan bangunan', why: 'Fondasi yang kuat menahan bangunan agar tidak bergeser saat gempa.' },
    { ok: true, ic: 'rebar', label: 'Kolom dan balok beton bertulang yang saling terikat', why: 'Rangka bertulang yang saling terikat membuat bangunan tetap utuh saat berguncang.' },
    { ok: true, ic: 'roof-light', label: 'Atap yang ringan', why: 'Atap ringan mengurangi beban di bagian atas bangunan saat berguncang.' },
    { ok: true, ic: 'building', label: 'Bentuk bangunan sederhana dan simetris', why: 'Bentuk sederhana dan simetris membuat guncangan tersebar merata.' },
    { ok: false, ic: 'crack', label: 'Dinding bata tanpa kolom dan tulangan', why: 'Dinding tanpa tulangan mudah retak dan runtuh saat gempa.' },
    { ok: false, ic: 'house', label: 'Atap beton yang sangat berat', why: 'Atap yang berat menambah beban dan bisa runtuh menimpa penghuni.' },
    { ok: false, ic: 'log', label: 'Rangka kayu yang sudah lapuk', why: 'Kayu lapuk mudah patah saat bangunan berguncang.' },
    { ok: false, ic: 'landslide', label: 'Dibangun di lereng yang mudah longsor', why: 'Lereng rawan longsor membuat bangunan mudah ambruk saat gempa.' }
  ];

  const TOWER_ITEMS = [
    { ok: true, ic: 'tower', label: 'Lebih tinggi dari perkiraan ketinggian tsunami', why: 'Menara harus cukup tinggi agar warga aman dari gelombang.' },
    { ok: true, ic: 'walker', label: 'Dekat permukiman dan bisa dicapai berjalan kaki', why: 'Saat darurat, warga harus bisa mencapainya dengan cepat tanpa kendaraan.' },
    { ok: true, ic: 'stairs', label: 'Tangga atau ramp lebar untuk anak, lansia, dan difabel', why: 'Akses yang lebar membuat semua orang bisa naik dengan cepat.' },
    { ok: true, ic: 'building', label: 'Strukturnya kuat dan tahan gempa', why: 'Menara harus tetap berdiri setelah gempa dan saat diterjang gelombang.' },
    { ok: false, ic: 'car', label: 'Jauh dari permukiman, harus naik kendaraan', why: 'Saat darurat jalan bisa macet. Menara harus bisa dicapai berjalan kaki.' },
    { ok: false, ic: 'lock', label: 'Pintunya dikunci, kuncinya dibawa satu orang', why: 'Menara evakuasi harus bisa dibuka kapan saja saat darurat.' },
    { ok: false, ic: 'log', label: 'Dibangun dari kayu ringan seadanya', why: 'Menara harus kuat menahan gempa dan hantaman gelombang.' },
    { ok: false, ic: 'person-wait', label: 'Hanya muat beberapa orang', why: 'Menara harus mampu menampung banyak warga di sekitarnya.' }
  ];

  const CARE_ITEMS = [
    { ic: 'mangrove', short: 'Tanam ulang mangrove', label: 'Menanam ulang mangrove yang mati.', zone: 'care', why: 'Menanam ulang mangrove menjaga sabuk hijau tetap rapat.' },
    { ic: 'seawall', short: 'Perbaiki tanggul', label: 'Memperbaiki tanggul yang retak.', zone: 'care', why: 'Tanggul yang retak harus segera diperbaiki agar tetap kuat.' },
    { ic: 'broom', short: 'Bersihkan sampah', label: 'Membersihkan sampah di sekitar hutan mangrove.', zone: 'care', why: 'Sampah bisa merusak dan membunuh bibit mangrove.' },
    { ic: 'tower', short: 'Periksa menara', label: 'Memeriksa menara evakuasi secara rutin.', zone: 'care', why: 'Pemeriksaan rutin memastikan menara siap dipakai saat darurat.' },
    { ic: 'log', short: 'Tebang mangrove', label: 'Menebang mangrove untuk kayu bakar.', zone: 'harm', why: 'Menebang mangrove menghilangkan benteng alami pantai.' },
    { ic: 'rock', short: 'Ambil batu', label: 'Mengambil batu pemecah gelombang untuk bahan bangunan.', zone: 'harm', why: 'Batu pemecah gelombang yang hilang membuat pertahanan pantai melemah.' },
    { ic: 'trash', short: 'Buang sampah', label: 'Membuang sampah ke pantai.', zone: 'harm', why: 'Sampah mencemari pantai dan merusak ekosistem mangrove.' },
    { ic: 'crack', short: 'Biarkan retak', label: 'Membiarkan retakan tanggul tanpa diperbaiki.', zone: 'harm', why: 'Retakan kecil yang dibiarkan bisa membuat tanggul jebol saat dibutuhkan.' }
  ];
  const CARE_CFG = {
    left: { key: 'care', label: 'Merawat', sub: 'menjaga pertahanan pantai', ic: 'verified', cls: 'z-safe' },
    right: { key: 'harm', label: 'Merusak', sub: 'melemahkan pertahanan', ic: 'no-entry', cls: 'z-risk' },
    unit: 'Tindakan', statement: true
  };

  // Desa datar tanpa bukit: tujuan T = menara evakuasi, h = rumah satu lantai (tidak aman), d = rambu ke bawah.
  const TOWER_MAP = [
    'SB......',
    'SBh.rrd.',
    'SBPru#d#',
    'SB.h.#T.',
    'SB..#..h',
    'SBh.....'
  ];
  // K = sekolah (titik awal).
  const SCHOOL_MAP = [
    'SB....HG',
    'SB.#.ruH',
    'SBrru#.H',
    'SBK.R...',
    'SB..R#..',
    'SB#.R...'
  ];

  const QUICK_STRUCT_QS = [
    {
      ic: 'breakwater', text: 'Bangunan pelindung yang dipasang di laut lepas adalah...',
      options: [
        { ok: true, ic: 'breakwater', text: 'Pemecah gelombang', why: 'Benar! Pemecah gelombang melemahkan gelombang sebelum mendekati pantai.' },
        { ic: 'tower', text: 'Menara evakuasi', why: 'Menara evakuasi dibangun di permukiman, bukan di laut.' },
        { ic: 'building', text: 'Bangunan tahan gempa', why: 'Bangunan tahan gempa ada di kawasan rumah dan sekolah.' }
      ]
    },
    {
      ic: 'mangrove', text: 'Tanaman pesisir yang akarnya meredam energi gelombang adalah...',
      options: [
        { ok: true, ic: 'mangrove', text: 'Mangrove', why: 'Benar! Akar mangrove membantu meredam energi gelombang.' },
        { ic: 'plant', text: 'Tanaman hias', why: 'Tanaman hias tidak berfungsi sebagai benteng pantai.' },
        { ic: 'crop', text: 'Padi', why: 'Padi tidak tumbuh di pesisir berlumpur dan tidak meredam gelombang.' }
      ]
    },
    {
      ic: 'house', text: 'Di desa datar tanpa bukit, warga berlindung di...',
      options: [
        { ok: true, ic: 'tower', text: 'Menara evakuasi vertikal', why: 'Benar! Menara evakuasi menjadi tempat tinggi pengganti bukit.' },
        { ic: 'house', text: 'Rumah satu lantai', why: 'Rumah satu lantai tidak cukup tinggi.' },
        { ic: 'pier', text: 'Dermaga', why: 'Dermaga berada di tepi laut, tempat paling berbahaya.' }
      ]
    },
    {
      ic: 'roof-light', text: 'Atap seperti apa yang lebih aman saat gempa?',
      options: [
        { ok: true, ic: 'roof-light', text: 'Atap yang ringan', why: 'Benar! Atap ringan mengurangi beban saat bangunan berguncang.' },
        { ic: 'house', text: 'Atap beton yang sangat berat', why: 'Atap berat menambah beban dan bisa runtuh.' },
        { ic: 'crack', text: 'Atap yang sudah retak', why: 'Atap retak mudah runtuh saat gempa.' }
      ]
    },
    {
      ic: 'seawall', text: 'Tanggul pantai berfungsi untuk...',
      options: [
        { ok: true, ic: 'seawall', text: 'Memperlambat dan meredam gelombang', why: 'Benar! Itulah fungsi tanggul pantai.' },
        { ic: 'boat', text: 'Tempat parkir perahu', why: 'Itu fungsi dermaga, bukan tanggul.' },
        { ic: 'eye', text: 'Tempat melihat pemandangan', why: 'Tanggul dibangun untuk melindungi pantai dari gelombang.' }
      ]
    }
  ];

  const SOLUTION_PAIRS = [
    { ic: 'house', name: 'Desa datar dan jauh dari bukit', fn: 'Bangun menara evakuasi vertikal.' },
    { ic: 'ripple', name: 'Gelombang besar datang dari laut lepas', fn: 'Pasang pemecah gelombang lepas pantai.' },
    { ic: 'recede', name: 'Garis pantai langsung berhadapan dengan laut', fn: 'Bangun tanggul pantai.' },
    { ic: 'sprout', name: 'Pesisir berlumpur gundul tanpa pohon', fn: 'Tanam hutan mangrove.' },
    { ic: 'crack', name: 'Rumah dan sekolah retak saat gempa kecil', fn: 'Bangun ulang dengan konstruksi tahan gempa.' }
  ];

  const SIGN_PAIRS = [
    { ic: 'map', name: 'Rambu hijau bergambar orang berlari dan panah', fn: 'Menunjukkan arah jalur evakuasi menuju tempat aman.' },
    { ic: 'flag', name: 'Rambu Titik Kumpul', fn: 'Tempat warga berkumpul dan didata setelah evakuasi.' },
    { ic: 'no-entry', name: 'Rambu Zona Bahaya Tsunami', fn: 'Menandai wilayah rawan yang harus segera ditinggalkan saat ada peringatan.' },
    { ic: 'tower', name: 'Rambu Tempat Evakuasi Sementara (TES)', fn: 'Menunjukkan bangunan tinggi yang aman untuk berlindung.' },
    { ic: 'siren', name: 'Bunyi sirene peringatan', fn: 'Tanda bahaya agar warga segera evakuasi.' }
  ];

  const HOAX_ITEMS = [
    { ic: 'monitor', short: 'Aplikasi BMKG', label: 'Peringatan dini dari aplikasi resmi BMKG.', zone: 'official', why: 'BMKG adalah lembaga resmi yang mengeluarkan peringatan dini tsunami.' },
    { ic: 'siren', short: 'Sirene BPBD', label: 'Sirene dan pengumuman dari BPBD setempat.', zone: 'official', why: 'BPBD adalah lembaga resmi penanggulangan bencana di daerah.' },
    { ic: 'radio', short: 'Radio/TV kutip BMKG', label: 'Siaran radio atau TV yang mengutip BMKG.', zone: 'official', why: 'Siaran yang mengutip lembaga resmi bisa dipercaya.' },
    { ic: 'verified', short: 'Akun resmi BMKG', label: 'Unggahan akun media sosial resmi BMKG.', zone: 'official', why: 'Akun resmi lembaga adalah sumber informasi yang tepercaya.' },
    { ic: 'chat', short: 'Pesan berantai', label: 'Pesan berantai tanpa sumber: "Tsunami 30 meter datang 5 menit lagi!"', zone: 'hoax', why: 'Pesan tanpa sumber jelas bisa membuat panik. Cek dulu ke BMKG atau BPBD.' },
    { ic: 'camera', short: 'Video lama', label: 'Video tsunami lama yang disebar ulang sebagai kejadian hari ini.', zone: 'hoax', why: 'Video lama yang disebar ulang adalah hoaks yang menyesatkan.' },
    { ic: 'question', short: 'Ramalan tanggal', label: 'Ramalan tanggal terjadinya tsunami dari akun tak dikenal.', zone: 'hoax', why: 'Gempa dan tsunami belum bisa diramal tanggalnya. Ramalan seperti ini adalah hoaks.' },
    { ic: 'send', short: 'Katanya dari orang lain', label: 'Kabar dari teman yang katanya mendengar dari orang lain.', zone: 'hoax', why: 'Kabar dari mulut ke mulut belum tentu benar. Cek sumber resminya.' }
  ];
  const HOAX_CFG = {
    left: { key: 'official', label: 'Info resmi', sub: 'boleh dipercaya', ic: 'verified', cls: 'z-safe' },
    right: { key: 'hoax', label: 'Hoaks', sub: 'belum pasti benar', ic: 'no-entry', cls: 'z-risk' },
    unit: 'Informasi', statement: true
  };

  const PLAN_ITEMS = [
    { ok: true, ic: 'flag', label: 'Titik kumpul keluarga yang disepakati', why: 'Titik kumpul memudahkan keluarga bertemu kembali setelah evakuasi.' },
    { ok: true, ic: 'phone-call', label: 'Daftar nomor darurat penting', why: 'Nomor darurat memudahkan meminta bantuan dengan cepat.' },
    { ok: true, ic: 'map', label: 'Jalur evakuasi dari rumah, sekolah, dan tempat kerja', why: 'Setiap anggota keluarga perlu tahu jalur evakuasi dari tempatnya berada.' },
    { ok: true, ic: 'family', label: 'Siapa yang membantu anak kecil dan lansia', why: 'Pembagian tugas membuat evakuasi lebih cepat dan tidak ada yang tertinggal.' },
    { ok: true, ic: 'phone', label: 'Kontak kerabat di luar daerah', why: 'Kerabat di luar daerah bisa menjadi penghubung kabar keluarga.' },
    { ok: false, ic: 'tv', label: 'Daftar film favorit', why: 'Daftar film tidak membantu saat keadaan darurat.' },
    { ok: false, ic: 'umbrella', label: 'Jadwal liburan ke pantai', why: 'Jadwal liburan tidak termasuk rencana siaga bencana.' },
    { ok: false, ic: 'gamepad', label: 'Skor game tertinggi', why: 'Skor game tidak berguna saat bencana.' },
    { ok: false, ic: 'lock', label: 'Kata sandi media sosial', why: 'Kata sandi bersifat rahasia dan tidak termasuk rencana siaga.' }
  ];

  const EXAM_NONSTRUCT_QS = [
    {
      ic: 'monitor', text: 'Lembaga yang mengeluarkan peringatan dini tsunami di Indonesia adalah...',
      options: [
        { ok: true, ic: 'monitor', text: 'BMKG', why: 'Benar! BMKG mengeluarkan peringatan dini tsunami.' },
        { ic: 'chat', text: 'Grup chat keluarga', why: 'Grup chat bukan sumber resmi peringatan dini.' },
        { ic: 'tv', text: 'Iklan televisi', why: 'Peringatan resmi berasal dari BMKG.' }
      ]
    },
    {
      ic: 'school', text: 'Mengapa sekolah perlu rutin mengadakan latihan evakuasi?',
      options: [
        { ok: true, ic: 'runner', text: 'Agar siswa terbiasa dan sigap saat darurat sungguhan', why: 'Tepat! Latihan rutin membangun kebiasaan yang menyelamatkan.' },
        { ic: 'sun', text: 'Supaya pelajaran diliburkan', why: 'Latihan evakuasi bertujuan melatih kesiapan.' },
        { ic: 'person-wait', text: 'Cukup sekali seumur hidup', why: 'Latihan perlu diulang agar siswa tidak lupa.' }
      ]
    },
    {
      ic: 'zoning', text: 'Contoh mitigasi non-struktural adalah...',
      options: [
        { ok: true, ic: 'zoning', text: 'Aturan tata ruang pesisir', why: 'Benar! Aturan dan kebijakan termasuk mitigasi non-struktural.' },
        { ic: 'seawall', text: 'Tanggul pantai', why: 'Tanggul adalah bangunan fisik, jadi termasuk mitigasi struktural.' },
        { ic: 'tower', text: 'Menara evakuasi', why: 'Menara adalah bangunan fisik, jadi termasuk mitigasi struktural.' }
      ]
    },
    {
      ic: 'chat', text: 'Ada pesan berantai tentang tsunami tanpa sumber jelas. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'verified', text: 'Cek kebenarannya ke sumber resmi seperti BMKG', why: 'Tepat! Selalu cek informasi ke sumber resmi.' },
        { ic: 'send', text: 'Langsung sebarkan ke semua grup', why: 'Menyebarkan kabar yang belum pasti bisa membuat panik.' },
        { ic: 'eye-off', text: 'Abaikan semua informasi tentang tsunami', why: 'Jangan abaikan semuanya. Cek ke sumber resmi agar tetap waspada.' }
      ]
    },
    {
      ic: 'map', text: 'Rambu hijau bergambar orang berlari dan panah menunjukkan...',
      options: [
        { ok: true, ic: 'map', text: 'Arah jalur evakuasi', why: 'Benar! Ikuti arah panah menuju tempat aman.' },
        { ic: 'runner', text: 'Jalur lari pagi', why: 'Rambu itu menunjukkan jalur evakuasi.' },
        { ic: 'car', text: 'Tempat parkir', why: 'Rambu itu menunjukkan jalur evakuasi.' }
      ]
    },
    {
      ic: 'family', text: 'Apa isi penting rencana siaga keluarga?',
      options: [
        { ok: true, ic: 'flag', text: 'Titik kumpul keluarga dan nomor darurat', why: 'Tepat! Keduanya membantu keluarga tetap terhubung.' },
        { ic: 'tv', text: 'Daftar acara TV', why: 'Daftar acara TV tidak berguna saat darurat.' },
        { ic: 'gamepad', text: 'Jadwal bermain game', why: 'Jadwal bermain tidak termasuk rencana siaga.' }
      ]
    }
  ];

  const FAMILY_BAG_ITEMS = [
    { ok: true, ic: 'bottle', label: 'Susu dan popok bayi', why: 'Bayi membutuhkan susu dan popok selama mengungsi.' },
    { ok: true, ic: 'firstaid', label: 'Obat rutin nenek', why: 'Lansia sering membutuhkan obat yang harus diminum setiap hari.' },
    { ok: true, ic: 'glasses', label: 'Kacamata cadangan', why: 'Kacamata cadangan berguna jika kacamata utama hilang atau rusak.' },
    { ok: true, ic: 'cash', label: 'Uang tunai secukupnya', why: 'Saat listrik padam, pembayaran nontunai bisa tidak berfungsi.' },
    { ok: true, ic: 'mask', label: 'Masker', why: 'Masker melindungi dari debu dan penyakit di tempat pengungsian.' },
    { ok: true, ic: 'battery', label: 'Power bank terisi penuh', why: 'Power bank menjaga HP tetap menyala untuk menerima informasi.' },
    { ok: false, ic: 'suitcase', label: 'Koper besar berisi semua baju', why: 'Koper besar terlalu berat dan memperlambat evakuasi.' },
    { ok: false, ic: 'tv', label: 'Televisi', why: 'Televisi terlalu berat dan tidak berguna saat mengungsi.' },
    { ok: false, ic: 'fish', label: 'Akuarium ikan hias', why: 'Akuarium berat dan mudah pecah. Fokus pada keselamatan keluarga.' },
    { ok: false, ic: 'gamepad', label: 'Konsol game', why: 'Konsol game bukan barang penting.' }
  ];

  const HELP_QS = [
    {
      ic: 'person-wait', text: 'Saat evakuasi, kamu melihat nenek tetangga berjalan sangat pelan.',
      options: [
        { ok: true, ic: 'walker', text: 'Bantu menuntunnya sambil terus bergerak ke tempat tinggi', why: 'Tepat! Lansia perlu bantuan, dan kalian tetap harus terus bergerak menjauh dari pantai.' },
        { ic: 'house', text: 'Ajak dia kembali ke rumahnya', why: 'Kembali ke rumah sangat berbahaya. Terus bergerak ke tempat tinggi.' },
        { ic: 'eye-off', text: 'Pura-pura tidak melihat', why: 'Jika memungkinkan, bantulah. Saling membantu menyelamatkan lebih banyak nyawa.' }
      ]
    },
    {
      ic: 'kid', text: 'Ada anak kecil yang terpisah dari orang tuanya di jalur evakuasi.',
      options: [
        { ok: true, ic: 'flag', text: 'Ajak dia ke titik kumpul dan laporkan ke petugas', why: 'Benar! Petugas di titik kumpul akan membantu mempertemukannya dengan orang tuanya.' },
        { ic: 'person-wait', text: 'Suruh dia menunggu di tempatnya', why: 'Anak kecil tidak boleh ditinggal di jalur yang berbahaya.' },
        { ic: 'boat', text: 'Ajak mencari orang tuanya ke pantai', why: 'Jangan kembali ke pantai. Bawa ke titik kumpul dan lapor petugas.' }
      ]
    },
    {
      ic: 'family', text: 'Temanmu menggunakan kursi roda.',
      options: [
        { ok: true, ic: 'stairs', text: 'Bantu lewat jalur landai atau ramp menuju tempat tinggi', why: 'Tepat! Jalur landai memudahkan pengguna kursi roda.' },
        { ic: 'house', text: 'Suruh dia menunggu di rumah', why: 'Rumah tidak aman dari tsunami.' },
        { ic: 'runner', text: 'Tinggalkan karena terlalu lambat', why: 'Penyandang disabilitas perlu dibantu agar ikut selamat.' }
      ]
    },
    {
      ic: 'bag', text: 'Ibu hamil di sebelahmu kesulitan membawa banyak barang.',
      options: [
        { ok: true, ic: 'bag', text: 'Bantu bawakan barang yang penting saja dan terus bergerak', why: 'Tepat! Bawa yang penting saja supaya evakuasi tetap cepat.' },
        { ic: 'suitcase', text: 'Bawakan semua barangnya walau jadi lambat', why: 'Membawa terlalu banyak barang memperlambat evakuasi.' },
        { ic: 'eye-off', text: 'Biarkan saja', why: 'Jika memungkinkan, bantulah ibu hamil agar ikut selamat.' }
      ]
    },
    {
      ic: 'flag', text: 'Kamu sudah sampai di titik kumpul.',
      options: [
        { ok: true, ic: 'doc', text: 'Lapor ke petugas dan beri tahu jika ada warga yang belum terlihat', why: 'Benar! Pendataan membantu petugas mencari warga yang belum selamat.' },
        { ic: 'house', text: 'Langsung pulang ke rumah', why: 'Tetap di titik kumpul sampai ada pernyataan aman dari petugas.' },
        { ic: 'boat', text: 'Kembali ke pantai mencari teman', why: 'Jangan kembali ke pantai. Laporkan ke petugas.' }
      ]
    }
  ];

  const FULL_DRILL_STEPS = [
    { ic: 'duck-cover', text: 'Gempa kuat terasa: merunduk dan lindungi kepala', hint: 'Saat guncangan terjadi, lindungi diri dulu.' },
    { ic: 'walker', text: 'Setelah guncangan berhenti, segera keluar dengan tertib', hint: 'Setelah guncangan berhenti, segera keluar.' },
    { ic: 'bag', text: 'Ambil tas siaga yang sudah disiapkan', hint: 'Sambil keluar, ambil tas siaga.' },
    { ic: 'map', text: 'Ikuti rambu evakuasi ke tempat tinggi dengan berjalan kaki', hint: 'Lalu ikuti rambu evakuasi menuju tempat tinggi.' },
    { ic: 'mountain', text: 'Tetap di tempat tinggi walau gelombang pertama surut', hint: 'Di tempat tinggi, jangan turun walau gelombang pertama surut.' },
    { ic: 'radio', text: 'Tunggu informasi resmi dari BMKG atau BPBD', hint: 'Tunggu kabar resmi sebelum mengambil langkah berikutnya.' },
    { ic: 'house', text: 'Pulang hanya setelah dinyatakan aman oleh petugas', hint: 'Langkah terakhir adalah pulang setelah dinyatakan aman.' }
  ];

  const ZONE_CFG = {
    left: { key: 'risk', label: 'Zona rawan', sub: 'dekat pantai', ic: 'wave', cls: 'z-risk' },
    right: { key: 'safe', label: 'Zona aman', sub: 'tinggi / jauh dari pantai', ic: 'mountain', cls: 'z-safe' },
    unit: 'Bangunan'
  };

  /* ----- Peringatan resmi BMKG (Pulau Siaga Warga) ----- */
  // Tingkat ancaman dan tindakannya mengikuti pemberitaan resmi BMKG tentang peringatan dini tsunami:
  // Awas = evakuasi menyeluruh (perkiraan tinggi lebih dari 3 m), Siaga = evakuasi, Waspada = menjauhi pantai dan tepian sungai.
  // TODO perlu verifikasi BMKG: ambang tinggi Siaga (0,5–3 m) dan Waspada (kurang dari 0,5 m) sengaja tidak ditulis di soal
  // sampai dicek ke SOP InaTEWS.
  const WARN_QS = [
    {
      ic: 'siren', text: 'Pesan BMKG: "Peringatan dini tsunami. Status AWAS untuk pantai di daerahmu." Apa yang harus dilakukan?',
      options: [
        { ok: true, ic: 'runner', text: 'Segera evakuasi ke tempat tinggi bersama semua warga', why: 'Benar! Status Awas adalah ancaman tertinggi. Warga diarahkan untuk evakuasi menyeluruh.' },
        { ic: 'umbrella', text: 'Tetap bermain di pantai', why: 'Status Awas berarti bahaya besar. Segera evakuasi ke tempat tinggi.' },
        { ic: 'house', text: 'Menunggu besok pagi', why: 'Tsunami bisa tiba dalam hitungan menit. Segera evakuasi.' }
      ]
    },
    {
      ic: 'megaphone', text: 'Pesan BMKG: status SIAGA untuk daerahmu. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'flag', text: 'Ikuti arahan petugas dan segera evakuasi', why: 'Tepat! Pada status Siaga, pemerintah daerah mengarahkan warga untuk evakuasi.' },
        { ic: 'camera', text: 'Pergi ke pantai untuk melihat gelombang', why: 'Jangan mendekati pantai. Ikuti arahan untuk evakuasi.' },
        { ic: 'send', text: 'Menyebarkan pesan tanpa melakukan apa-apa', why: 'Menyebarkan pesan resmi boleh, tetapi kamu sendiri harus evakuasi.' }
      ]
    },
    {
      ic: 'eye', text: 'Pesan BMKG: status WASPADA untuk daerahmu. Apa yang sebaiknya dilakukan?',
      options: [
        { ok: true, ic: 'no-entry', text: 'Menjauhi pantai dan tepian sungai', why: 'Benar! Pada status Waspada, warga diminta menjauhi pantai dan tepian sungai.' },
        { ic: 'swim', text: 'Berenang di laut', why: 'Status Waspada berarti tetap ada bahaya di pantai. Jauhi pantai dan sungai.' },
        { ic: 'boat', text: 'Berlayar ke tengah laut', why: 'Jauhi laut, pantai, dan tepian sungai.' }
      ]
    },
    {
      ic: 'monitor', text: 'Urutkan tingkat ancaman tsunami dari BMKG, dari yang paling tinggi.',
      options: [
        { ok: true, ic: 'siren', text: 'Awas, lalu Siaga, lalu Waspada', why: 'Tepat! Awas adalah ancaman paling tinggi, Waspada paling rendah.' },
        { ic: 'siren', text: 'Waspada, lalu Siaga, lalu Awas', why: 'Terbalik. Yang paling tinggi adalah Awas.' },
        { ic: 'siren', text: 'Siaga, lalu Awas, lalu Waspada', why: 'Yang paling tinggi adalah Awas, lalu Siaga, lalu Waspada.' }
      ]
    },
    {
      ic: 'quake', text: 'Kamu di pantai dan merasakan gempa sangat kuat, tetapi belum ada pesan apa pun di ponsel. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'runner', text: 'Langsung pergi ke tempat tinggi tanpa menunggu pesan', why: 'Benar! Gempa kuat di pantai adalah peringatan alami. Jangan menunggu pesan atau sirene.' },
        { ic: 'phone', text: 'Menunggu pesan BMKG masuk dulu', why: 'Pesan butuh waktu beberapa menit. Gempa kuat di pantai berarti langsung evakuasi.' },
        { ic: 'tv', text: 'Menyalakan televisi untuk mencari berita', why: 'Jangan membuang waktu. Langsung ke tempat tinggi.' }
      ]
    }
  ];

  /* ----- Pulau Pulih ----- */

  const RECOVERY_STEPS = [
    { ic: 'lifebuoy', text: 'Tanggap darurat: selamatkan korban dan bawa ke tempat aman', hint: 'Pertama, selamatkan nyawa dulu.' },
    { ic: 'doc', text: 'Data korban, pengungsi, dan kerusakan', hint: 'Setelah korban diselamatkan, petugas mendata siapa yang butuh bantuan dan apa yang rusak.' },
    { ic: 'tent', text: 'Penuhi kebutuhan dasar di posko pengungsian', hint: 'Pengungsi perlu air, makanan, tempat berteduh, dan layanan kesehatan.' },
    { ic: 'broom', text: 'Rehabilitasi: perbaiki lingkungan, rumah, dan layanan umum', hint: 'Rehabilitasi memperbaiki dan memulihkan keadaan agar kehidupan berjalan lagi.' },
    { ic: 'crane', text: 'Rekonstruksi: bangun kembali dengan rancang bangun tahan bencana', hint: 'Terakhir, bangun kembali dengan cara yang lebih baik dan lebih aman.' }
  ];

  const SHELTER_ITEMS = [
    { ok: true, ic: 'water', label: 'Air bersih untuk minum dan memasak', why: 'Air bersih adalah kebutuhan paling dasar di pengungsian.' },
    { ok: true, ic: 'food', label: 'Makanan siap santap', why: 'Pengungsi perlu makanan yang mudah disiapkan.' },
    { ok: true, ic: 'firstaid', label: 'Obat-obatan dan P3K', why: 'Banyak korban luka atau sakit setelah bencana.' },
    { ok: true, ic: 'tent', label: 'Tenda atau tempat berteduh', why: 'Pengungsi butuh tempat berteduh dari panas dan hujan.' },
    { ok: true, ic: 'trash', label: 'Toilet dan tempat sampah', why: 'Sanitasi yang baik mencegah penyakit menyebar di posko.' },
    { ok: true, ic: 'shirt', label: 'Selimut dan pakaian ganti', why: 'Banyak pengungsi kehilangan pakaian dan kedinginan di malam hari.' },
    { ok: false, ic: 'tv', label: 'Televisi layar besar', why: 'Televisi bukan kebutuhan utama di posko pengungsian.' },
    { ok: false, ic: 'gamepad', label: 'Konsol game', why: 'Konsol game tidak termasuk kebutuhan utama pengungsi.' },
    { ok: false, ic: 'umbrella', label: 'Payung pantai', why: 'Payung pantai tidak dibutuhkan di posko.' },
    { ok: false, ic: 'glasses', label: 'Kacamata hitam', why: 'Kacamata hitam bukan kebutuhan utama pengungsi.' }
  ];

  const FIRSTAID_QS = [
    {
      ic: 'bandage', text: 'Kaki temanmu tergores dan berdarah. Apa yang pertama kamu lakukan?',
      options: [
        { ok: true, ic: 'bandage', text: 'Tekan lukanya dengan kain bersih', why: 'Benar! Menekan luka dengan kain bersih membantu menghentikan perdarahan.' },
        { ic: 'rock', text: 'Tutup lukanya dengan pasir', why: 'Pasir kotor bisa membuat luka infeksi.' },
        { ic: 'eye-off', text: 'Biarkan saja sampai berhenti sendiri', why: 'Luka berdarah perlu ditekan dengan kain bersih.' }
      ]
    },
    {
      ic: 'water', text: 'Luka di tangan terkena lumpur. Bagaimana merawatnya?',
      options: [
        { ok: true, ic: 'water', text: 'Bersihkan dengan air bersih mengalir, lalu tutup dengan perban', why: 'Tepat! Luka harus dibersihkan dulu agar tidak infeksi.' },
        { ic: 'bandage', text: 'Langsung tutup perban tanpa dibersihkan', why: 'Lumpur yang tertinggal di dalam luka bisa menyebabkan infeksi.' },
        { ic: 'eye-off', text: 'Diamkan saja, nanti sembuh sendiri', why: 'Luka kotor harus dibersihkan dengan air bersih.' }
      ]
    },
    {
      ic: 'hospital', text: 'Seorang warga tidak bisa menggerakkan kakinya dan diduga patah tulang. Apa yang tepat?',
      options: [
        { ok: true, ic: 'phone-call', text: 'Jangan dipindahkan sembarangan dan segera panggil petugas medis', why: 'Benar! Memindahkan korban patah tulang dengan cara salah bisa memperparah cederanya.' },
        { ic: 'runner', text: 'Paksa dia berjalan ke posko', why: 'Berjalan bisa memperparah patah tulang.' },
        { ic: 'family', text: 'Tarik kakinya supaya lurus', why: 'Menarik kaki bisa memperparah cedera. Tunggu petugas medis.' }
      ]
    },
    {
      ic: 'phone-call', text: 'Kamu menemukan orang yang tidak sadar di dekat puing. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'megaphone', text: 'Segera panggil orang dewasa atau petugas', why: 'Tepat! Korban tidak sadar butuh pertolongan dari orang yang terlatih.' },
        { ic: 'water', text: 'Siram wajahnya dengan air sumur', why: 'Itu tidak menolong. Panggil petugas atau orang dewasa.' },
        { ic: 'arrow-left', text: 'Tinggalkan saja', why: 'Jangan ditinggalkan. Panggil bantuan secepatnya.' }
      ]
    },
    {
      ic: 'question', text: 'Kamu tidak yakin cara menolong korban. Apa yang sebaiknya kamu lakukan?',
      options: [
        { ok: true, ic: 'family', text: 'Minta bantuan orang dewasa atau petugas', why: 'Benar! Menolong dengan cara yang salah bisa membahayakan korban.' },
        { ic: 'question', text: 'Mencoba cara apa saja yang terpikir', why: 'Coba-coba bisa membahayakan korban.' },
        { ic: 'eye-off', text: 'Pura-pura tidak melihat', why: 'Kamu tetap bisa membantu dengan memanggil petugas.' }
      ]
    }
  ];

  const AFTER_SORT_ITEMS = [
    { ic: 'verified', short: 'Tunggu dinyatakan aman', label: 'Menunggu petugas menyatakan daerah aman sebelum pulang.', zone: 'safe', why: 'Gelombang susulan masih mungkin datang. Pulang hanya setelah dinyatakan aman.' },
    { ic: 'boots', short: 'Sepatu tertutup', label: 'Memakai sepatu tertutup saat berjalan di atas puing.', zone: 'safe', why: 'Puing penuh paku, kaca, dan benda tajam.' },
    { ic: 'water', short: 'Rebus air', label: 'Merebus air sampai mendidih sebelum diminum.', zone: 'safe', why: 'Air yang direbus lebih aman dari kuman.' },
    { ic: 'doc', short: 'Lapor ke posko', label: 'Melapor ke posko agar terdata dan mendapat bantuan.', zone: 'safe', why: 'Pendataan membantu petugas menyalurkan bantuan dan mencari yang hilang.' },
    { ic: 'battery', short: 'Kabel terendam', label: 'Menyentuh kabel listrik yang terendam air.', zone: 'danger', why: 'Air bisa menghantarkan listrik dan menyebabkan sengatan.' },
    { ic: 'crack', short: 'Rumah retak besar', label: 'Masuk ke rumah yang dindingnya retak besar.', zone: 'danger', why: 'Bangunan yang rusak bisa runtuh sewaktu-waktu.' },
    { ic: 'flashlight', short: 'Bau gas', label: 'Menyalakan api saat tercium bau gas.', zone: 'danger', why: 'Gas yang bocor bisa meledak. Jauhi dan lapor ke petugas.' },
    { ic: 'swim', short: 'Main di genangan', label: 'Bermain di genangan air bercampur puing.', zone: 'danger', why: 'Genangan bisa berisi benda tajam, kuman, dan arus listrik.' }
  ];
  const AFTER_SORT_CFG = {
    left: { key: 'safe', label: 'Aman', sub: 'boleh dilakukan', ic: 'verified', cls: 'z-safe' },
    right: { key: 'danger', label: 'Bahaya', sub: 'jangan dilakukan', ic: 'no-entry', cls: 'z-risk' },
    unit: 'Tindakan', statement: true
  };

  const HEALTH_QS = [
    {
      ic: 'water', text: 'Air sumur di posko menjadi keruh dan asin setelah tsunami. Bagaimana mendapat air minum?',
      options: [
        { ok: true, ic: 'bottle', text: 'Pakai air bersih dari bantuan, atau rebus air bersih sampai mendidih', why: 'Benar! Air sumur yang tercemar air laut dan lumpur tidak aman diminum.' },
        { ic: 'water', text: 'Langsung minum air sumur itu', why: 'Air sumur yang tercemar bisa membuat sakit perut.' },
        { ic: 'rain', text: 'Minum dari genangan air', why: 'Genangan air penuh kuman dan kotoran.' }
      ]
    },
    {
      ic: 'water', text: 'Kapan sebaiknya mencuci tangan pakai sabun di pengungsian?',
      options: [
        { ok: true, ic: 'food', text: 'Sebelum makan dan setelah dari toilet', why: 'Tepat! Cuci tangan pakai sabun mencegah penyakit menular.' },
        { ic: 'sun', text: 'Cukup sekali sehari saat pagi', why: 'Cuci tangan perlu dilakukan sebelum makan dan setelah dari toilet.' },
        { ic: 'eye-off', text: 'Tidak perlu karena airnya terbatas', why: 'Air terbatas tetap harus dipakai untuk cuci tangan karena itu mencegah penyakit.' }
      ]
    },
    {
      ic: 'trash', text: 'Sampah mulai menumpuk di sekitar tenda. Apa yang sebaiknya dilakukan?',
      options: [
        { ok: true, ic: 'trash', text: 'Buang ke tempat sampah dan jaga kebersihan bersama', why: 'Benar! Sampah menumpuk mengundang lalat dan penyakit.' },
        { ic: 'eye-off', text: 'Biarkan saja, nanti petugas yang membersihkan', why: 'Kebersihan posko adalah tanggung jawab bersama.' },
        { ic: 'wave', text: 'Buang ke laut atau sungai', why: 'Membuang sampah ke laut atau sungai mencemari lingkungan.' }
      ]
    },
    {
      ic: 'hospital', text: 'Penyakit apa yang sering muncul jika air dan sanitasi di pengungsian buruk?',
      options: [
        { ok: true, ic: 'hospital', text: 'Diare', why: 'Benar! Air kotor dan sanitasi buruk sering menyebabkan diare.' },
        { ic: 'glasses', text: 'Rabun jauh', why: 'Rabun jauh tidak disebabkan air kotor.' },
        { ic: 'crack', text: 'Patah tulang', why: 'Patah tulang tidak disebabkan air kotor.' }
      ]
    }
  ];

  const HEART_PAIRS = [
    { ic: 'kid', name: 'Adik takut setiap mendengar suara ombak', fn: 'Temani dan katakan dengan lembut bahwa sekarang dia aman.' },
    { ic: 'chat', name: 'Teman ingin bercerita tentang kejadian yang dialaminya', fn: 'Dengarkan dengan sabar tanpa memotong atau mengejek.' },
    { ic: 'gamepad', name: 'Anak-anak bosan dan cemas di pengungsian', fn: 'Ajak bermain, bernyanyi, atau belajar bersama.' },
    { ic: 'family', name: 'Tetangga kehilangan anggota keluarganya', fn: 'Beri dukungan, temani, dan bantu menghubungi petugas pendamping.' },
    { ic: 'teddy', name: 'Kamu sulit tidur karena mimpi buruk', fn: 'Ceritakan perasaanmu kepada orang dewasa yang kamu percaya.' }
  ];

  // Sesuai UU No. 24 Tahun 2007 Pasal 58 (rehabilitasi) dan Pasal 59 (rekonstruksi).
  const REHAB_ITEMS = [
    { ic: 'broom', short: 'Perbaikan lingkungan', label: 'Perbaikan lingkungan daerah bencana.', zone: 'rehab', why: 'Perbaikan lingkungan termasuk kegiatan rehabilitasi.' },
    { ic: 'house', short: 'Bantuan perbaikan rumah', label: 'Pemberian bantuan perbaikan rumah warga.', zone: 'rehab', why: 'Bantuan perbaikan rumah masyarakat termasuk rehabilitasi.' },
    { ic: 'heart', short: 'Pemulihan psikologis', label: 'Pemulihan sosial psikologis warga.', zone: 'rehab', why: 'Memulihkan perasaan dan kehidupan sosial warga termasuk rehabilitasi.' },
    { ic: 'hospital', short: 'Pelayanan kesehatan', label: 'Pelayanan kesehatan bagi korban.', zone: 'rehab', why: 'Pelayanan kesehatan termasuk kegiatan rehabilitasi.' },
    { ic: 'crane', short: 'Bangun prasarana', label: 'Pembangunan kembali prasarana dan sarana, seperti jalan dan jembatan.', zone: 'rekon', why: 'Membangun kembali prasarana dan sarana termasuk rekonstruksi.' },
    { ic: 'school', short: 'Bangun sekolah', label: 'Pembangunan kembali sarana sosial, seperti sekolah dan rumah ibadah.', zone: 'rekon', why: 'Membangun kembali sarana sosial masyarakat termasuk rekonstruksi.' },
    { ic: 'foundation', short: 'Tahan bencana', label: 'Penerapan rancang bangun yang lebih baik dan tahan bencana.', zone: 'rekon', why: 'Rekonstruksi membangun kembali dengan cara yang lebih baik dan tahan bencana.' },
    { ic: 'building', short: 'Layanan publik lebih baik', label: 'Peningkatan fungsi pelayanan publik.', zone: 'rekon', why: 'Meningkatkan fungsi pelayanan publik termasuk rekonstruksi.' }
  ];
  const REHAB_CFG = {
    left: { key: 'rehab', label: 'Rehabilitasi', sub: 'memperbaiki dan memulihkan', ic: 'broom', cls: 'z-safe' },
    right: { key: 'rekon', label: 'Rekonstruksi', sub: 'membangun kembali lebih baik', ic: 'crane', cls: 'z-deepsea' },
    unit: 'Kegiatan', statement: true
  };

  const CLEAN_ITEMS = [
    { ok: true, ic: 'gloves', label: 'Pakai sarung tangan tebal', why: 'Sarung tangan melindungi dari benda tajam dan kotoran.' },
    { ok: true, ic: 'boots', label: 'Pakai sepatu bot', why: 'Sepatu bot melindungi kaki dari paku dan pecahan kaca.' },
    { ok: true, ic: 'mask', label: 'Pakai masker', why: 'Masker melindungi dari debu dan bau lumpur.' },
    { ok: true, ic: 'family', label: 'Bekerja berkelompok bersama orang dewasa', why: 'Bekerja berkelompok lebih aman dan cepat.' },
    { ok: true, ic: 'trash', label: 'Kumpulkan sampah dan puing di tempatnya', why: 'Puing yang terkumpul lebih mudah diangkut dan tidak berserakan.' },
    { ok: false, ic: 'rock', label: 'Berjalan tanpa alas kaki di atas puing', why: 'Kaki bisa tertusuk paku atau pecahan kaca.' },
    { ok: false, ic: 'battery', label: 'Menyentuh kabel listrik yang putus', why: 'Kabel listrik yang putus bisa menyetrum. Laporkan ke petugas.' },
    { ok: false, ic: 'crack', label: 'Masuk sendirian ke bangunan yang rusak', why: 'Bangunan rusak bisa runtuh. Jangan masuk sendirian.' }
  ];

  const BETTER_PAIRS = [
    { ic: 'house', name: 'Rumah dulu berdiri tepat di bibir pantai', fn: 'Tata ulang permukiman di zona yang lebih aman.' },
    { ic: 'school', name: 'Sekolah roboh saat gempa', fn: 'Bangun ulang dengan konstruksi tahan gempa.' },
    { ic: 'mangrove', name: 'Hutan mangrove rusak diterjang gelombang', fn: 'Tanam kembali mangrove bersama warga.' },
    { ic: 'map', name: 'Jalur evakuasi tertutup puing', fn: 'Bersihkan jalurnya dan pasang lagi rambu evakuasi.' },
    { ic: 'siren', name: 'Sirene peringatan rusak', fn: 'Perbaiki dan uji sirene secara rutin.' }
  ];

  const EXAM_RECOVERY_QS = [
    {
      ic: 'doc', text: 'Menurut UU No. 24 Tahun 2007, kegiatan pascabencana meliputi apa?',
      options: [
        { ok: true, ic: 'crane', text: 'Rehabilitasi dan rekonstruksi', why: 'Benar! Pascabencana meliputi rehabilitasi dan rekonstruksi.' },
        { ic: 'siren', text: 'Peringatan dini dan latihan evakuasi', why: 'Itu kegiatan sebelum bencana.' },
        { ic: 'runner', text: 'Lari ke bukit', why: 'Itu tindakan saat bencana.' }
      ]
    },
    {
      ic: 'school', text: 'Membangun kembali sekolah dengan konstruksi tahan gempa termasuk kegiatan apa?',
      options: [
        { ok: true, ic: 'crane', text: 'Rekonstruksi', why: 'Tepat! Rekonstruksi membangun kembali dengan lebih baik dan tahan bencana.' },
        { ic: 'broom', text: 'Tanggap darurat', why: 'Tanggap darurat berfokus menyelamatkan korban dan kebutuhan dasar.' },
        { ic: 'siren', text: 'Peringatan dini', why: 'Peringatan dini dilakukan sebelum bencana.' }
      ]
    },
    {
      ic: 'heart', text: 'Pemulihan sosial psikologis warga termasuk kegiatan apa?',
      options: [
        { ok: true, ic: 'broom', text: 'Rehabilitasi', why: 'Benar! Pemulihan sosial psikologis termasuk rehabilitasi.' },
        { ic: 'crane', text: 'Rekonstruksi', why: 'Rekonstruksi berfokus membangun kembali. Pemulihan psikologis termasuk rehabilitasi.' },
        { ic: 'map', text: 'Mitigasi struktural', why: 'Mitigasi struktural berupa bangunan fisik sebelum bencana.' }
      ]
    },
    {
      ic: 'water', text: 'Air sumur di posko tercemar. Air minum yang paling aman adalah...',
      options: [
        { ok: true, ic: 'bottle', text: 'Air bersih bantuan atau air bersih yang sudah direbus', why: 'Tepat! Air yang tercemar bisa menyebabkan diare.' },
        { ic: 'water', text: 'Air sumur yang tercemar', why: 'Air sumur yang tercemar tidak aman diminum.' },
        { ic: 'rain', text: 'Air genangan', why: 'Air genangan penuh kuman.' }
      ]
    },
    {
      ic: 'battery', text: 'Kamu melihat kabel listrik putus di genangan air. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'megaphone', text: 'Menjauh dan laporkan ke petugas', why: 'Benar! Kabel di genangan air bisa menyetrum.' },
        { ic: 'gloves', text: 'Angkat kabelnya dengan tangan', why: 'Sangat berbahaya! Jangan pernah menyentuh kabel putus.' },
        { ic: 'swim', text: 'Lewati saja genangannya', why: 'Genangan berisi kabel putus sangat berbahaya.' }
      ]
    },
    {
      ic: 'kid', text: 'Temanmu masih sangat takut setelah tsunami. Apa yang bisa kamu lakukan?',
      options: [
        { ok: true, ic: 'chat', text: 'Temani dan dengarkan ceritanya', why: 'Tepat! Ditemani dan didengarkan membantu teman merasa lebih aman.' },
        { ic: 'arrow-left', text: 'Jauhi dia', why: 'Teman yang takut butuh ditemani, bukan dijauhi.' },
        { ic: 'gamepad', text: 'Tertawakan supaya dia berani', why: 'Ditertawakan membuat teman makin sedih.' }
      ]
    }
  ];

  /* ----- Pulau Sejarah ----- */

  const TIMELINE_STEPS = [
    { ic: 'volcano', text: '1883 · Letusan Krakatau memicu tsunami di Selat Sunda', hint: 'Peristiwa paling lama: letusan Krakatau tahun 1883.' },
    { ic: 'tectonic', text: '1992 · Gempa dan tsunami di Flores, Nusa Tenggara Timur', hint: 'Setelah 1883, berikutnya tahun 1992 di Flores.' },
    { ic: 'wave', text: '2004 · Gempa besar dan tsunami Aceh', hint: 'Tsunami Aceh terjadi pada 26 Desember 2004.' },
    { ic: 'shoal', text: '2006 · Tsunami Pangandaran di selatan Jawa', hint: 'Dua tahun setelah Aceh, tsunami melanda Pangandaran pada 2006.' },
    { ic: 'boat', text: '2010 · Tsunami Kepulauan Mentawai, Sumatra Barat', hint: 'Tsunami Mentawai terjadi pada 2010.' },
    { ic: 'quake', text: '2018 · Tsunami Palu (September) dan Selat Sunda (Desember)', hint: 'Paling baru di daftar ini: dua tsunami pada 2018.' }
  ];

  const TRIGGER_PAIRS = [
    { ic: 'volcano', name: 'Krakatau 1883', fn: 'Letusan dahsyat gunung api di tengah laut.' },
    { ic: 'wave', name: 'Aceh 2004', fn: 'Gempa bawah laut sangat besar di Samudra Hindia.' },
    { ic: 'shoal', name: 'Pangandaran 2006', fn: 'Gempa yang guncangannya terasa lemah, tetapi tsunaminya besar.' },
    { ic: 'quake', name: 'Palu 2018', fn: 'Gempa kuat di sekitar Teluk Palu yang sempit.' },
    { ic: 'landslide', name: 'Selat Sunda 2018', fn: 'Longsoran tubuh Gunung Anak Krakatau ke laut, tanpa gempa kuat.' }
  ];

  const SMONG_QS = [
    {
      ic: 'megaphone', text: 'Apa arti smong bagi warga Pulau Simeulue, Aceh?',
      options: [
        { ok: true, ic: 'wave', text: 'Tsunami, sekaligus pesan: jika gempa kuat dan air laut surut, segera lari ke bukit', why: 'Benar! Smong adalah kata lokal untuk tsunami beserta pesan untuk menyelamatkan diri.' },
        { ic: 'fish', text: 'Nama ikan khas Simeulue', why: 'Smong berarti tsunami, bukan nama ikan.' },
        { ic: 'boat', text: 'Lomba perahu tahunan', why: 'Smong berarti tsunami dan pesan untuk lari ke bukit.' }
      ]
    },
    {
      ic: 'book', text: 'Bagaimana pesan smong diwariskan dari generasi ke generasi?',
      options: [
        { ok: true, ic: 'chat', text: 'Lewat cerita dan syair dari orang tua kepada anak', why: 'Tepat! Smong diwariskan lewat cerita dan syair, termasuk nyanyian nandong.' },
        { ic: 'tv', text: 'Lewat siaran televisi', why: 'Smong sudah diwariskan jauh sebelum ada televisi, lewat cerita dan syair.' },
        { ic: 'phone', text: 'Lewat aplikasi di ponsel', why: 'Smong diwariskan secara lisan lewat cerita dan syair.' }
      ]
    },
    {
      ic: 'calendar', text: 'Pesan smong lahir dari pengalaman tsunami di Simeulue pada tahun berapa?',
      options: [
        { ok: true, ic: 'calendar', text: '1907', why: 'Benar! Warga mengingat tsunami 1907 dan mewariskan pesannya lewat smong.' },
        { ic: 'calendar', text: '2004', why: 'Pada 2004 smong justru sudah ada dan menyelamatkan warga. Asalnya dari tsunami 1907.' },
        { ic: 'calendar', text: '2018', why: 'Smong sudah dikenal jauh sebelum 2018, berasal dari tsunami 1907.' }
      ]
    },
    {
      ic: 'family', text: 'Apa pelajaran terpenting dari kisah smong?',
      options: [
        { ok: true, ic: 'family', text: 'Pengetahuan yang terus diceritakan bisa menyelamatkan banyak nyawa', why: 'Tepat! Karena smong, sangat sedikit warga Simeulue yang menjadi korban tsunami 2004.' },
        { ic: 'eye-off', text: 'Cerita orang tua tidak perlu didengarkan', why: 'Justru cerita orang tua tentang smong menyelamatkan warga.' },
        { ic: 'house', text: 'Lebih aman tetap di dalam rumah', why: 'Smong mengajarkan untuk lari ke bukit, bukan tetap di rumah.' }
      ]
    }
  ];

  const PANGANDARAN_QS = [
    {
      ic: 'quake', text: 'Pada 2006 banyak warga pesisir Pangandaran hampir tidak merasakan guncangan, tetapi tsunami tetap datang. Apa pelajarannya?',
      options: [
        { ok: true, ic: 'eye', text: 'Tetap waspada pada tanda lain, seperti air laut surut dan peringatan resmi', why: 'Benar! Guncangan yang lemah tidak selalu berarti aman dari tsunami.' },
        { ic: 'eye-off', text: 'Gempa lemah pasti tidak berbahaya', why: 'Pangandaran 2006 menunjukkan gempa yang terasa lemah pun bisa disusul tsunami besar.' },
        { ic: 'umbrella', text: 'Tetap santai di pantai', why: 'Di pantai, tanda bahaya sekecil apa pun harus ditanggapi dengan evakuasi.' }
      ]
    },
    {
      ic: 'recede', text: 'Kamu berlibur di pantai dan melihat air laut tiba-tiba surut jauh. Apa yang kamu lakukan?',
      options: [
        { ok: true, ic: 'runner', text: 'Segera ajak keluarga lari ke tempat tinggi', why: 'Tepat! Air laut surut tiba-tiba adalah tanda tsunami akan datang.' },
        { ic: 'fish', text: 'Turun ke pantai untuk menangkap ikan', why: 'Berbahaya! Gelombang besar bisa datang beberapa menit kemudian.' },
        { ic: 'camera', text: 'Merekam video dari pinggir pantai', why: 'Jangan berhenti untuk merekam. Segera ke tempat tinggi.' }
      ]
    },
    {
      ic: 'map', text: 'Apa yang perlu ada di pantai wisata agar wisatawan bisa cepat menyelamatkan diri?',
      options: [
        { ok: true, ic: 'map', text: 'Rambu dan jalur evakuasi yang jelas', why: 'Benar! Wisatawan sering tidak mengenal daerah itu, jadi rambu sangat membantu.' },
        { ic: 'umbrella', text: 'Lebih banyak payung pantai', why: 'Payung pantai tidak membantu evakuasi.' },
        { ic: 'tv', text: 'Layar iklan yang besar', why: 'Yang dibutuhkan adalah rambu dan jalur evakuasi.' }
      ]
    }
  ];

  const PALU_QS = [
    {
      ic: 'crack', text: 'Saat gempa Palu 2018, tanah di beberapa wilayah tiba-tiba menjadi seperti bubur dan menelan bangunan. Disebut apa peristiwa ini?',
      options: [
        { ok: true, ic: 'crack', text: 'Likuefaksi', why: 'Benar! Likuefaksi terjadi saat tanah jenuh air kehilangan kekuatannya karena guncangan gempa.' },
        { ic: 'volcano', text: 'Erupsi', why: 'Erupsi adalah letusan gunung api.' },
        { ic: 'rain', text: 'Banjir bandang', why: 'Yang terjadi di Palu adalah likuefaksi.' }
      ]
    },
    {
      ic: 'timer', text: 'Tsunami di Teluk Palu tiba sangat cepat setelah gempa. Mengapa?',
      options: [
        { ok: true, ic: 'quake', text: 'Sumbernya dekat dengan pantai, sehingga waktu evakuasi sangat singkat', why: 'Tepat! Karena sumbernya dekat, gelombang tiba hanya dalam hitungan menit.' },
        { ic: 'gull', text: 'Karena angin bertiup kencang', why: 'Angin tidak menyebabkan tsunami.' },
        { ic: 'sun', text: 'Karena cuaca sedang panas', why: 'Cuaca tidak memengaruhi datangnya tsunami.' }
      ]
    },
    {
      ic: 'siren', text: 'Apa pelajaran dari Palu bagi warga yang tinggal di dekat pantai?',
      options: [
        { ok: true, ic: 'runner', text: 'Begitu gempa kuat terasa, langsung evakuasi tanpa menunggu sirene', why: 'Benar! Gempa kuat di pantai adalah peringatan alami.' },
        { ic: 'tv', text: 'Tunggu berita di televisi dulu', why: 'Menunggu bisa membuang waktu yang sangat berharga.' },
        { ic: 'house', text: 'Kembali ke rumah mengambil barang', why: 'Jangan kembali. Langsung ke tempat tinggi.' }
      ]
    }
  ];

  const SUNDA_ITEMS = [
    { ic: 'volcano', short: 'Longsoran Anak Krakatau', label: 'Tsunami Selat Sunda 2018 dipicu longsoran Gunung Anak Krakatau.', zone: 'true', why: 'Benar! Sebagian tubuh gunung runtuh ke laut dan memicu tsunami.' },
    { ic: 'quake', short: 'Didahului gempa kuat', label: 'Sebelum tsunami, warga merasakan gempa yang sangat kuat.', zone: 'false', why: 'Salah. Tsunami Selat Sunda 2018 datang tanpa didahului gempa kuat.' },
    { ic: 'flashlight', short: 'Malam hari', label: 'Tsunami Selat Sunda 2018 terjadi pada malam hari.', zone: 'true', why: 'Benar! Gelombang datang di malam hari sehingga banyak orang tidak sempat menyadarinya.' },
    { ic: 'map', short: 'Banten dan Lampung', label: 'Pantai di Banten dan Lampung ikut terdampak.', zone: 'true', why: 'Benar! Kedua sisi Selat Sunda terdampak.' },
    { ic: 'no-entry', short: 'Gunung api tidak berbahaya', label: 'Gunung api tidak mungkin memicu tsunami.', zone: 'false', why: 'Salah. Letusan atau longsoran gunung api di laut bisa memicu tsunami.' },
    { ic: 'eye', short: 'Selalu waspada', label: 'Tsunami tidak selalu didahului gempa kuat.', zone: 'true', why: 'Benar! Karena itu, tetap waspada di pesisir dekat gunung api dan ikuti info resmi.' }
  ];

  const INATEWS_QS = [
    {
      ic: 'monitor', text: 'Setelah tsunami Aceh 2004, sistem apa yang dibangun Indonesia?',
      options: [
        { ok: true, ic: 'siren', text: 'Sistem Peringatan Dini Tsunami Indonesia (InaTEWS)', why: 'Benar! InaTEWS dibangun agar peringatan tsunami bisa disebarkan dengan cepat.' },
        { ic: 'tv', text: 'Stasiun televisi baru', why: 'Yang dibangun adalah sistem peringatan dini tsunami.' },
        { ic: 'boat', text: 'Kapal pesiar', why: 'Yang dibangun adalah sistem peringatan dini tsunami.' }
      ]
    },
    {
      ic: 'verified', text: 'Lembaga mana yang mengeluarkan peringatan dini tsunami di Indonesia?',
      options: [
        { ok: true, ic: 'monitor', text: 'BMKG', why: 'Tepat! BMKG memantau gempa dan mengeluarkan peringatan dini tsunami.' },
        { ic: 'chat', text: 'Grup pesan berantai', why: 'Pesan berantai bukan sumber resmi.' },
        { ic: 'question', text: 'Akun tanpa nama di media sosial', why: 'Peringatan resmi datang dari BMKG.' }
      ]
    },
    {
      ic: 'family', text: 'Peringatan dini paling berguna jika...',
      options: [
        { ok: true, ic: 'runner', text: 'Warga paham artinya dan rutin berlatih evakuasi', why: 'Benar! Peringatan secepat apa pun tidak berguna kalau warga tidak tahu harus berbuat apa.' },
        { ic: 'eye-off', text: 'Warga mengabaikannya', why: 'Peringatan yang diabaikan tidak menyelamatkan siapa pun.' },
        { ic: 'send', text: 'Disebar tanpa dicek kebenarannya', why: 'Cek dulu sumbernya. Peringatan resmi datang dari BMKG dan BPBD.' }
      ]
    }
  ];

  const MYTH_ITEMS = [
    { ic: 'calendar', short: 'Jarang, tak perlu siap', label: 'Tsunami sangat jarang, jadi tidak perlu bersiap.', zone: 'myth', why: 'Mitos! Indonesia berkali-kali dilanda tsunami, jadi kesiapsiagaan selalu penting.' },
    { ic: 'map', short: 'Di banyak pulau', label: 'Tsunami pernah terjadi di banyak pulau Indonesia, dari Sumatra sampai Papua.', zone: 'fact', why: 'Fakta! Misalnya Aceh, Pangandaran, Flores, Palu, dan Biak di Papua.' },
    { ic: 'quake', short: 'Guncangan lemah aman', label: 'Kalau gempanya terasa lemah, pasti tidak ada tsunami.', zone: 'myth', why: 'Mitos! Tsunami Pangandaran 2006 datang setelah guncangan yang terasa lemah.' },
    { ic: 'ripple', short: 'Datang berkali-kali', label: 'Gelombang tsunami bisa datang lebih dari satu kali.', zone: 'fact', why: 'Fakta! Gelombang berikutnya bahkan bisa lebih besar.' },
    { ic: 'recede', short: 'Lihat air surut', label: 'Melihat air laut surut dari dekat itu aman.', zone: 'myth', why: 'Mitos! Air surut adalah tanda gelombang besar akan datang.' },
    { ic: 'megaphone', short: 'Kearifan lokal', label: 'Kearifan lokal seperti smong bisa menyelamatkan nyawa.', zone: 'fact', why: 'Fakta! Smong membuat warga Simeulue segera lari ke bukit pada 2004.' }
  ];
  const MYTH_CFG = {
    left: { key: 'fact', label: 'Fakta', sub: 'sesuai kenyataan', ic: 'verified', cls: 'z-safe' },
    right: { key: 'myth', label: 'Mitos', sub: 'anggapan keliru', ic: 'no-entry', cls: 'z-risk' },
    unit: 'Pernyataan', statement: true
  };

  const LESSON_PAIRS = [
    { ic: 'megaphone', name: 'Simeulue 2004', fn: 'Cerita turun-temurun membuat warga langsung lari ke bukit.' },
    { ic: 'shoal', name: 'Pangandaran 2006', fn: 'Guncangan lemah pun tetap harus diwaspadai di pantai.' },
    { ic: 'timer', name: 'Palu 2018', fn: 'Tsunami bisa tiba dalam hitungan menit, jadi evakuasi harus segera.' },
    { ic: 'flashlight', name: 'Selat Sunda 2018', fn: 'Tsunami bisa datang tanpa gempa, bahkan di malam hari.' },
    { ic: 'monitor', name: 'Aceh 2004', fn: 'Mendorong lahirnya sistem peringatan dini tsunami Indonesia.' }
  ];

  const EXAM_HISTORY_QS = [
    {
      ic: 'wave', text: 'Tsunami Aceh terjadi pada tanggal berapa?',
      options: [
        { ok: true, ic: 'calendar', text: '26 Desember 2004', why: 'Benar! Tsunami Aceh terjadi pada 26 Desember 2004.' },
        { ic: 'calendar', text: '17 Agustus 2004', why: 'Tsunami Aceh terjadi pada 26 Desember 2004.' },
        { ic: 'calendar', text: '1 Januari 2005', why: 'Tsunami Aceh terjadi pada 26 Desember 2004.' }
      ]
    },
    {
      ic: 'volcano', text: 'Gunung api mana yang berkaitan dengan tsunami Selat Sunda tahun 1883 dan 2018?',
      options: [
        { ok: true, ic: 'volcano', text: 'Krakatau dan Anak Krakatau', why: 'Tepat! Letusan Krakatau 1883 dan longsoran Anak Krakatau 2018 sama-sama memicu tsunami.' },
        { ic: 'mountain', text: 'Gunung Merapi', why: 'Merapi berada di daratan Jawa. Jawabannya Krakatau dan Anak Krakatau.' },
        { ic: 'mountain', text: 'Gunung Bromo', why: 'Bromo berada di daratan Jawa Timur. Jawabannya Krakatau dan Anak Krakatau.' }
      ]
    },
    {
      ic: 'megaphone', text: 'Kearifan lokal smong berasal dari pulau mana?',
      options: [
        { ok: true, ic: 'map', text: 'Simeulue, Aceh', why: 'Benar! Smong dikenal warga Pulau Simeulue.' },
        { ic: 'map', text: 'Bali', why: 'Smong berasal dari Pulau Simeulue, Aceh.' },
        { ic: 'map', text: 'Lombok', why: 'Smong berasal dari Pulau Simeulue, Aceh.' }
      ]
    },
    {
      ic: 'crack', text: 'Bencana apa yang menyertai gempa dan tsunami Palu 2018?',
      options: [
        { ok: true, ic: 'crack', text: 'Likuefaksi', why: 'Tepat! Tanah di beberapa wilayah Palu berubah seperti bubur.' },
        { ic: 'rain', text: 'Badai salju', why: 'Badai salju tidak terjadi di Indonesia.' },
        { ic: 'volcano', text: 'Letusan gunung api', why: 'Yang menyertai gempa Palu adalah likuefaksi.' }
      ]
    },
    {
      ic: 'shoal', text: 'Apa yang istimewa dari tsunami Pangandaran 2006?',
      options: [
        { ok: true, ic: 'quake', text: 'Guncangannya terasa lemah, tetapi tsunaminya besar', why: 'Benar! Karena itu, jangan hanya mengandalkan kuatnya guncangan.' },
        { ic: 'volcano', text: 'Dipicu letusan gunung api', why: 'Tsunami Pangandaran dipicu gempa yang guncangannya terasa lemah.' },
        { ic: 'meteor', text: 'Dipicu meteor', why: 'Tsunami Pangandaran dipicu gempa bawah laut.' }
      ]
    },
    {
      ic: 'monitor', text: 'Sistem peringatan dini tsunami Indonesia disebut apa?',
      options: [
        { ok: true, ic: 'siren', text: 'InaTEWS', why: 'Tepat! InaTEWS adalah Indonesia Tsunami Early Warning System.' },
        { ic: 'question', text: 'GPS', why: 'GPS adalah sistem penentu posisi.' },
        { ic: 'question', text: 'Wi-Fi', why: 'Wi-Fi adalah jaringan internet nirkabel.' }
      ]
    }
  ];

  /* ----- Pulau Juara ----- */

  const FINAL_TF_ITEMS = [
    { ic: 'gull', short: 'Karena angin', label: 'Tsunami dibangkitkan oleh angin kencang.', zone: 'false', why: 'Salah. Tsunami dipicu gangguan di dasar laut, seperti gempa.' },
    { ic: 'mangrove', short: 'Mangrove struktural', label: 'Menanam hutan mangrove termasuk mitigasi struktural.', zone: 'true', why: 'Benar! Mangrove adalah pelindung pantai secara fisik.' },
    { ic: 'ripple', short: 'Gelombang pertama terbesar', label: 'Gelombang pertama pasti yang terbesar.', zone: 'false', why: 'Salah. Gelombang berikutnya bisa lebih besar.' },
    { ic: 'monitor', short: 'BMKG', label: 'BMKG mengeluarkan peringatan dini tsunami.', zone: 'true', why: 'Benar! BMKG adalah sumber resmi peringatan dini tsunami.' },
    { ic: 'car', short: 'Mobil selalu lebih cepat', label: 'Saat evakuasi, naik mobil selalu lebih cepat daripada berjalan kaki.', zone: 'false', why: 'Salah. Jalan bisa macet, sehingga berjalan kaki sering lebih cepat.' },
    { ic: 'crane', short: 'Rekonstruksi', label: 'Rekonstruksi berarti membangun kembali dengan lebih baik dan tahan bencana.', zone: 'true', why: 'Benar! Itu sesuai UU No. 24 Tahun 2007.' }
  ];

  const FINAL_KIND_ITEMS = [
    { ic: 'seawall', short: 'Tanggul pantai', label: 'Membangun tanggul pantai.', zone: 'struct', why: 'Tanggul adalah bangunan fisik, jadi termasuk mitigasi struktural.' },
    { ic: 'mangrove', short: 'Hutan mangrove', label: 'Menanam hutan mangrove di pesisir.', zone: 'struct', why: 'Mangrove adalah pelindung fisik alami, termasuk mitigasi struktural.' },
    { ic: 'tower', short: 'Menara evakuasi', label: 'Membangun menara evakuasi vertikal.', zone: 'struct', why: 'Menara evakuasi adalah bangunan fisik.' },
    { ic: 'building', short: 'Bangunan tahan gempa', label: 'Membangun gedung tahan gempa.', zone: 'struct', why: 'Bangunan tahan gempa termasuk mitigasi struktural.' },
    { ic: 'siren', short: 'Peringatan dini', label: 'Menyebarkan peringatan dini lewat sirene dan ponsel.', zone: 'nonstruct', why: 'Peringatan dini adalah upaya non-fisik, termasuk non-struktural.' },
    { ic: 'map', short: 'Peta evakuasi', label: 'Membuat peta jalur evakuasi.', zone: 'nonstruct', why: 'Peta evakuasi adalah upaya non-struktural.' },
    { ic: 'runner', short: 'Latihan evakuasi', label: 'Latihan evakuasi rutin di sekolah.', zone: 'nonstruct', why: 'Latihan adalah upaya non-struktural.' },
    { ic: 'zoning', short: 'Tata ruang', label: 'Mengatur tata ruang pesisir.', zone: 'nonstruct', why: 'Aturan tata ruang termasuk mitigasi non-struktural.' }
  ];
  const FINAL_KIND_CFG = {
    left: { key: 'struct', label: 'Struktural', sub: 'membangun secara fisik', ic: 'seawall', cls: 'z-deepsea' },
    right: { key: 'nonstruct', label: 'Non-struktural', sub: 'pengetahuan dan aturan', ic: 'siren', cls: 'z-safe' },
    unit: 'Upaya', statement: true
  };

  // Soal "kapan": tiga pilihan yang sama (sebelum, saat, sesudah) untuk setiap tindakan.
  const whenQ = (ic, text, ok, why) => ({
    ic, text,
    options: [
      { ok: ok === 'pre', ic: 'bag', text: 'Sebelum tsunami', why },
      { ok: ok === 'now', ic: 'runner', text: 'Saat tsunami', why },
      { ok: ok === 'post', ic: 'tent', text: 'Sesudah tsunami', why }
    ]
  });
  const FINAL_WHEN_QS = [
    whenQ('bag', 'Menyiapkan tas siaga dan menyimpannya di dekat pintu.', 'pre', 'Tas siaga disiapkan sebelum bencana.'),
    whenQ('duck-cover', 'Merunduk, berlindung, dan melindungi kepala saat guncangan.', 'now', 'Ini dilakukan saat gempa terjadi.'),
    whenQ('verified', 'Menunggu petugas menyatakan daerah aman sebelum pulang.', 'post', 'Ini dilakukan sesudah gelombang datang.'),
    whenQ('map', 'Mempelajari jalur evakuasi dari rumah ke bukit.', 'pre', 'Jalur evakuasi dipelajari sebelum bencana.'),
    whenQ('runner', 'Berjalan cepat ke tempat tinggi mengikuti rambu.', 'now', 'Evakuasi dilakukan saat ada tanda bahaya.'),
    whenQ('broom', 'Bergotong royong membersihkan puing dengan sarung tangan.', 'post', 'Membersihkan puing dilakukan sesudah daerah dinyatakan aman.')
  ];

  const FINAL_STEPS = [
    { ic: 'duck-cover', text: 'Guncangan terasa: merunduk, berlindung, lindungi kepala', hint: 'Pertama, lindungi diri saat guncangan.' },
    { ic: 'bag', text: 'Guncangan berhenti: ambil tas siaga yang sudah siap', hint: 'Setelah guncangan berhenti, ambil tas siaga tanpa membuang waktu.' },
    { ic: 'runner', text: 'Berjalan cepat ke tempat tinggi mengikuti rambu', hint: 'Lalu segera evakuasi ke tempat tinggi.' },
    { ic: 'flag', text: 'Lapor di titik kumpul dan tetap di sana', hint: 'Sampai di titik kumpul, lapor dan jangan turun.' },
    { ic: 'verified', text: 'Tunggu pernyataan aman dari BMKG atau BPBD', hint: 'Tunggu sampai petugas menyatakan aman.' },
    { ic: 'broom', text: 'Pulang dengan hati-hati dan bantu pemulihan', hint: 'Terakhir, pulang dengan hati-hati dan bantu sesama.' }
  ];

  const FINAL_TERM_PAIRS = [
    { ic: 'tower', name: 'TES', fn: 'Tempat Evakuasi Sementara, bangunan tinggi untuk berlindung.' },
    { ic: 'siren', name: 'BPBD', fn: 'Badan penanggulangan bencana di tingkat daerah.' },
    { ic: 'monitor', name: 'InaTEWS', fn: 'Sistem peringatan dini tsunami Indonesia.' },
    { ic: 'crane', name: 'Rekonstruksi', fn: 'Membangun kembali dengan lebih baik dan tahan bencana.' },
    { ic: 'megaphone', name: 'Smong', fn: 'Kearifan lokal Simeulue: gempa kuat dan air surut, lari ke bukit.' }
  ];

  // P = rumah. Dua jalan aman: lewat atas (lebih pendek) atau memutar lewat bawah sungai.
  const FINAL_MAP = [
    'SB..r.HG',
    'SBu#R#.H',
    'SBu.R.h.',
    'SBP#R...',
    'SB......',
    'SB#h.rru'
  ];

  const FINAL_PICK_ITEMS = [
    { ok: true, ic: 'bag', label: 'Menyiapkan tas siaga bersama keluarga', why: 'Bersiap sebelum bencana membuat evakuasi lebih cepat.' },
    { ok: true, ic: 'runner', label: 'Langsung lari ke tempat tinggi saat air laut surut', why: 'Air surut adalah tanda bahaya.' },
    { ok: true, ic: 'verified', label: 'Mengecek kabar ke BMKG atau BPBD sebelum menyebarkan', why: 'Pahlawan Siaga tidak menyebar hoaks.' },
    { ok: true, ic: 'family', label: 'Membantu lansia dan anak kecil saat evakuasi', why: 'Saling membantu membuat lebih banyak orang selamat.' },
    { ok: true, ic: 'heart', label: 'Menemani teman yang masih takut setelah bencana', why: 'Pemulihan hati juga penting.' },
    { ok: true, ic: 'megaphone', label: 'Menceritakan pelajaran siaga kepada keluarga', why: 'Seperti smong, pengetahuan yang dibagikan bisa menyelamatkan nyawa.' },
    { ok: false, ic: 'camera', label: 'Merekam gelombang dari pinggir pantai', why: 'Berbahaya! Segera ke tempat tinggi.' },
    { ok: false, ic: 'send', label: 'Menyebar pesan berantai tanpa dicek', why: 'Pesan tanpa sumber bisa membuat panik.' },
    { ok: false, ic: 'house', label: 'Pulang setelah gelombang pertama surut', why: 'Gelombang berikutnya bisa lebih besar.' }
  ];

  const FINAL_QUICK_QS = [
    {
      ic: 'recede', text: 'Air laut tiba-tiba surut jauh. Kamu...',
      options: [
        { ok: true, ic: 'runner', text: 'Lari ke tempat tinggi', why: 'Benar! Itu tanda tsunami.' },
        { ic: 'fish', text: 'Mencari ikan', why: 'Berbahaya! Segera ke tempat tinggi.' },
        { ic: 'camera', text: 'Merekam video', why: 'Jangan berhenti. Segera ke tempat tinggi.' }
      ]
    },
    {
      ic: 'chat', text: 'Ada pesan berantai: "Tsunami 30 meter datang!" Kamu...',
      options: [
        { ok: true, ic: 'verified', text: 'Cek ke BMKG atau BPBD', why: 'Tepat! Percayai sumber resmi.' },
        { ic: 'send', text: 'Langsung sebarkan', why: 'Cek dulu sebelum menyebarkan.' },
        { ic: 'eye-off', text: 'Abaikan semua informasi', why: 'Jangan abaikan. Cek ke sumber resmi.' }
      ]
    },
    {
      ic: 'ripple', text: 'Gelombang pertama sudah surut. Kamu...',
      options: [
        { ok: true, ic: 'flag', text: 'Tetap di titik kumpul', why: 'Benar! Gelombang berikutnya bisa lebih besar.' },
        { ic: 'house', text: 'Pulang mengambil barang', why: 'Jangan pulang sebelum dinyatakan aman.' },
        { ic: 'umbrella', text: 'Kembali ke pantai', why: 'Pantai masih berbahaya.' }
      ]
    },
    {
      ic: 'quake', text: 'Gempa kuat mengguncang saat kamu di dalam kelas. Pertama kamu...',
      options: [
        { ok: true, ic: 'duck-cover', text: 'Berlindung di bawah meja dan lindungi kepala', why: 'Tepat! Lindungi diri dulu saat guncangan.' },
        { ic: 'stairs', text: 'Berlari menuruni tangga saat masih berguncang', why: 'Berlari saat berguncang bisa membuat jatuh.' },
        { ic: 'phone', text: 'Menelepon teman', why: 'Lindungi diri dulu.' }
      ]
    },
    {
      ic: 'tent', text: 'Di posko, kamu ingin minum tetapi air sumur keruh. Kamu...',
      options: [
        { ok: true, ic: 'bottle', text: 'Minum air bersih bantuan', why: 'Benar! Air keruh bisa menyebabkan diare.' },
        { ic: 'water', text: 'Minum air sumur', why: 'Air sumur yang keruh tidak aman.' },
        { ic: 'rain', text: 'Minum air genangan', why: 'Genangan penuh kuman.' }
      ]
    },
    {
      ic: 'mountain', text: 'Ke mana tujuan evakuasi tsunami?',
      options: [
        { ok: true, ic: 'mountain', text: 'Bukit atau gedung evakuasi yang tinggi', why: 'Tepat! Tempat tinggi aman dari gelombang.' },
        { ic: 'umbrella', text: 'Pantai', why: 'Pantai adalah tempat paling berbahaya.' },
        { ic: 'pier', text: 'Dermaga', why: 'Dermaga berada di tepi laut.' }
      ]
    }
  ];

  const FINAL_EXAM_QS = [
    {
      ic: 'tectonic', text: 'Syarat gempa yang dapat memicu tsunami adalah...',
      options: [
        { ok: true, ic: 'tectonic', text: 'Di laut, dangkal, kuat (lebih dari 7,0), dan bergeser naik-turun', why: 'Benar! Itu syarat umum gempa pemicu tsunami.' },
        { ic: 'mountain', text: 'Di darat dan sangat dalam', why: 'Gempa pemicu tsunami umumnya di laut dan dangkal.' },
        { ic: 'gull', text: 'Disertai angin kencang', why: 'Angin tidak berpengaruh pada tsunami.' }
      ]
    },
    {
      ic: 'shoal', text: 'Saat mendekati pantai yang dangkal, gelombang tsunami...',
      options: [
        { ok: true, ic: 'shoal', text: 'Melambat dan makin tinggi', why: 'Tepat!' },
        { ic: 'ripple', text: 'Makin cepat dan makin rendah', why: 'Justru melambat dan meninggi.' },
        { ic: 'eye-off', text: 'Menghilang', why: 'Gelombang justru meninggi di dekat pantai.' }
      ]
    },
    {
      ic: 'breakwater', text: 'Pemecah gelombang, mangrove, dan tanggul termasuk mitigasi...',
      options: [
        { ok: true, ic: 'seawall', text: 'Struktural', why: 'Benar! Semuanya pelindung fisik.' },
        { ic: 'siren', text: 'Non-struktural', why: 'Non-struktural berupa pengetahuan dan aturan.' },
        { ic: 'tent', text: 'Pascabencana', why: 'Pelindung pantai dibangun sebelum bencana.' }
      ]
    },
    {
      ic: 'siren', text: 'Peringatan dini, peta evakuasi, dan latihan rutin termasuk mitigasi...',
      options: [
        { ok: true, ic: 'siren', text: 'Non-struktural', why: 'Tepat!' },
        { ic: 'seawall', text: 'Struktural', why: 'Struktural berupa bangunan fisik.' },
        { ic: 'crane', text: 'Rekonstruksi', why: 'Rekonstruksi adalah membangun kembali sesudah bencana.' }
      ]
    },
    {
      ic: 'bag', text: 'Isi tas siaga yang paling tepat adalah...',
      options: [
        { ok: true, ic: 'bag', text: 'Dokumen, air, makanan, senter, P3K, dan radio', why: 'Benar!' },
        { ic: 'gamepad', text: 'Konsol game dan camilan', why: 'Tas siaga berisi barang penting untuk bertahan.' },
        { ic: 'tv', text: 'Televisi kecil', why: 'Televisi tidak praktis dibawa.' }
      ]
    },
    {
      ic: 'volcano', text: 'Tsunami Selat Sunda 2018 mengajarkan bahwa tsunami...',
      options: [
        { ok: true, ic: 'eye', text: 'Tidak selalu didahului gempa kuat', why: 'Tepat! Pemicunya longsoran Gunung Anak Krakatau.' },
        { ic: 'sun', text: 'Hanya terjadi siang hari', why: 'Tsunami Selat Sunda justru terjadi malam hari.' },
        { ic: 'quake', text: 'Selalu didahului gempa sangat kuat', why: 'Tsunami Selat Sunda 2018 datang tanpa gempa kuat.' }
      ]
    },
    {
      ic: 'heart', text: 'Membantu teman yang masih takut setelah bencana termasuk...',
      options: [
        { ok: true, ic: 'heart', text: 'Pemulihan sosial psikologis', why: 'Benar! Pemulihan hati termasuk rehabilitasi.' },
        { ic: 'crane', text: 'Pembangunan prasarana', why: 'Itu termasuk rekonstruksi.' },
        { ic: 'siren', text: 'Peringatan dini', why: 'Peringatan dini dilakukan sebelum bencana.' }
      ]
    },
    {
      ic: 'megaphone', text: 'Apa yang bisa kamu lakukan setelah menyelesaikan Nusa Siaga?',
      options: [
        { ok: true, ic: 'megaphone', text: 'Membagikan pengetahuan siaga kepada keluarga dan teman', why: 'Tepat! Seperti smong, pengetahuan yang dibagikan bisa menyelamatkan nyawa.' },
        { ic: 'lock', text: 'Menyimpannya untuk diri sendiri', why: 'Pengetahuan siaga paling berguna jika dibagikan.' },
        { ic: 'eye-off', text: 'Melupakannya', why: 'Ingat terus dan bagikan kepada orang lain.' }
      ]
    }
  ];

  const PLAY = {
    warnRead: lv => playQuiz(lv, WARN_QS, 0),
    simQuake: lv => playSim(lv, SIM_QUAKE),
    simVolcano: lv => playSim(lv, SIM_VOLCANO),
    simSlide: lv => playSim(lv, SIM_SLIDE),
    simMeteor: lv => playSim(lv, SIM_METEOR),
    simSpeed: lv => playSim(lv, SIM_SPEED),
    simArrival: lv => playSim(lv, SIM_ARRIVAL),
    recoverySteps: lv => playSequence(lv, RECOVERY_STEPS, 0),
    shelterPick: lv => playPick(lv, SHELTER_ITEMS, { hint: 'Ketuk semua kebutuhan utama di posko pengungsian.', count: 'Kebutuhan ditemukan', okTitle: 'Betul, itu kebutuhan utama!', badTitle: 'Bukan kebutuhan utama' }),
    firstAidQuiz: lv => playQuiz(lv, FIRSTAID_QS, 0),
    afterSort: lv => playSort(lv, AFTER_SORT_ITEMS, AFTER_SORT_CFG),
    healthQuiz: lv => playQuiz(lv, HEALTH_QS, 0),
    heartMatch: lv => playMatch(lv, HEART_PAIRS, { hint: 'Ketuk satu situasi di kiri, lalu ketuk cara membantunya di kanan.', wrong: 'Cara membantu' }),
    rehabSort: lv => playSort(lv, REHAB_ITEMS, REHAB_CFG),
    cleanPick: lv => playPick(lv, CLEAN_ITEMS, { hint: 'Ketuk semua cara kerja yang aman.', count: 'Cara aman ditemukan', okTitle: 'Betul, itu aman!', badTitle: 'Itu berbahaya' }),
    betterMatch: lv => playMatch(lv, BETTER_PAIRS, { hint: 'Ketuk satu masalah di kiri, lalu ketuk solusinya di kanan.', wrong: 'Solusi untuk' }),
    examRecovery: lv => playQuiz(lv, EXAM_RECOVERY_QS, 20),
    timeline: lv => playSequence(lv, TIMELINE_STEPS, 0),
    triggerMatch: lv => playMatch(lv, TRIGGER_PAIRS, { hint: 'Ketuk satu peristiwa di kiri, lalu ketuk pemicunya di kanan.', wrong: 'Pemicu' }),
    smongQuiz: lv => playQuiz(lv, SMONG_QS, 0),
    pangandaranQuiz: lv => playQuiz(lv, PANGANDARAN_QS, 0),
    paluQuiz: lv => playQuiz(lv, PALU_QS, 0),
    sundaSort: lv => playSort(lv, SUNDA_ITEMS, TF_CFG),
    inatewsQuiz: lv => playQuiz(lv, INATEWS_QS, 0),
    mythSort: lv => playSort(lv, MYTH_ITEMS, MYTH_CFG),
    lessonMatch: lv => playMatch(lv, LESSON_PAIRS, { hint: 'Ketuk satu peristiwa di kiri, lalu ketuk pelajarannya di kanan.', wrong: 'Pelajaran' }),
    examHistory: lv => playQuiz(lv, EXAM_HISTORY_QS, 20),
    finalTf: lv => playSort(lv, FINAL_TF_ITEMS, TF_CFG),
    finalKind: lv => playSort(lv, FINAL_KIND_ITEMS, FINAL_KIND_CFG),
    finalWhen: lv => playQuiz(lv, FINAL_WHEN_QS, 0),
    finalSteps: lv => playSequence(lv, FINAL_STEPS, 45),
    finalTerms: lv => playMatch(lv, FINAL_TERM_PAIRS, { hint: 'Ketuk satu istilah di kiri, lalu ketuk artinya di kanan.', wrong: 'Arti' }),
    finalRun: lv => playRunner(lv, { total: 7000, speed: 340 }),
    finalRoute: lv => playRoute(lv, { map: FINAL_MAP }),
    finalPick: lv => playPick(lv, FINAL_PICK_ITEMS, { hint: 'Ketuk semua tindakan seorang Pahlawan Siaga.', count: 'Tindakan tepat', okTitle: 'Itu baru Pahlawan Siaga!', badTitle: 'Kurang tepat' }),
    finalQuick: lv => playQuiz(lv, FINAL_QUICK_QS, 12),
    finalExam: lv => playQuiz(lv, FINAL_EXAM_QS, 20),
    deepshore: lv => playSort(lv, DEEP_ITEMS, DEEP_CFG),
    wavetype: lv => playSort(lv, WAVE_ITEMS, WAVE_CFG),
    terms: lv => playMatch(lv, TERM_PAIRS, { hint: 'Ketuk satu istilah di kiri, lalu ketuk artinya di kanan.', wrong: 'Arti' }),
    history: lv => playQuiz(lv, HISTORY_QS, 0),
    examBasic: lv => playQuiz(lv, EXAM_BASIC_QS, 20),
    safehouse: lv => playPick(lv, SAFEHOUSE_ITEMS, { hint: 'Ketuk semua kartu yang merupakan ciri rumah tahan gempa.', count: 'Ciri ditemukan', okTitle: 'Betul, itu ciri rumah tahan gempa!', badTitle: 'Bukan ciri rumah tahan gempa' }),
    towerpick: lv => playPick(lv, TOWER_ITEMS, { hint: 'Ketuk semua kartu yang merupakan ciri menara evakuasi yang baik.', count: 'Ciri ditemukan', okTitle: 'Betul, menara yang baik seperti itu!', badTitle: 'Kurang tepat' }),
    care: lv => playSort(lv, CARE_ITEMS, CARE_CFG),
    routeTower: lv => playRoute(lv, { map: TOWER_MAP }),
    quickStruct: lv => playQuiz(lv, QUICK_STRUCT_QS, 15),
    solutions: lv => playMatch(lv, SOLUTION_PAIRS, { hint: 'Ketuk satu masalah di kiri, lalu ketuk solusinya di kanan.', wrong: 'Solusi untuk' }),
    signsmatch: lv => playMatch(lv, SIGN_PAIRS, { hint: 'Ketuk satu rambu di kiri, lalu ketuk artinya di kanan.', wrong: 'Arti' }),
    hoax: lv => playSort(lv, HOAX_ITEMS, HOAX_CFG),
    familyplan: lv => playPick(lv, PLAN_ITEMS, { hint: 'Ketuk semua hal yang perlu ada dalam rencana siaga keluarga.', count: 'Ditemukan', okTitle: 'Betul, itu penting!', badTitle: 'Tidak termasuk rencana siaga' }),
    routeSchool: lv => playRoute(lv, { map: SCHOOL_MAP }),
    examNonstruct: lv => playQuiz(lv, EXAM_NONSTRUCT_QS, 20),
    familybag: lv => playPick(lv, FAMILY_BAG_ITEMS, { hint: 'Ketuk semua barang tambahan yang perlu dibawa.', count: 'Barang dipilih', okTitle: 'Masuk tas siaga!', badTitle: 'Tidak perlu dibawa' }),
    nightRun: lv => playRunner(lv, { night: true, total: 6200, speed: 310 }),
    helpQuiz: lv => playQuiz(lv, HELP_QS, 0),
    fullDrill: lv => playSequence(lv, FULL_DRILL_STEPS, 50),
    truefalse: lv => playSort(lv, TF_ITEMS, TF_CFG),
    formation: lv => playSequence(lv, FORM_STEPS, 0),
    causes: lv => playMatch(lv, CAUSE_PAIRS, { hint: 'Ketuk satu penyebab di kiri, lalu ketuk penjelasannya di kanan.', wrong: 'Penjelasan' }),
    lab: lv => playSim(lv, SIM_LAB),
    quizImpact: lv => playQuiz(lv, save.young ? IMPACT_QS.filter(q => q.ic !== 'radiation') : IMPACT_QS, 0),
    match: lv => playMatch(lv, PAIRS, { hint: 'Ketuk satu bangunan di kiri, lalu ketuk fungsinya di kanan.', wrong: 'Fungsi' }),
    mangrove: playMangrove,
    builder: playBuilder,
    quizStruct: lv => playQuiz(lv, STRUCT_QS, 0),
    ews: lv => playSequence(lv, EWS_STEPS, 0),
    sort: lv => playSort(lv, ZONE_ITEMS, ZONE_CFG),
    quizMap: lv => playQuiz(lv, MAP_QS, 0),
    drill: lv => playSequence(lv, DRILL_STEPS, 45),
    quizEdu: lv => playQuiz(lv, EDU_QS, 0),
    signs: lv => playPick(lv, SIGNS, { count: 'Tanda ditemukan', okTitle: 'Betul, itu tanda tsunami!', badTitle: 'Bukan tanda tsunami' }),
    bag: playBag,
    route: lv => playRoute(lv, { map: ROUTE_MAP }),
    quizQuake: lv => playQuiz(lv, QUAKE_QS, 15),
    runner: lv => playRunner(lv),
    quizAfter: lv => playQuiz(lv, AFTER_QS, 0)
  };

  /* ================= Simpanan & suara ================= */

  const SAVE_KEY = 'siaga-tsunami-v1';
  // Simpanan versi 2: beberapa profil siswa di satu perangkat dan pengaturan bersama.
  // `save` adalah tampilan profil yang sedang bermain, digabung dengan pengaturan, supaya kode lain tetap memakai save.xxx.
  const PROFILE_KEYS = ['name', 'cls', 'stars', 'explained', 'stats', 'tests'];
  const SETTING_KEYS = ['sound', 'relaxed', 'introSeen', 'young', 'talk', 'welcomed'];
  const store = loadStore();
  const save = {};
  useProfile(store.current);

  function blankProfile(name = '', cls = '') {
    return { name, cls, stars: {}, explained: {}, stats: {}, tests: {} };
  }
  function loadStore() {
    const obj = v => (v && typeof v === 'object' ? v : {});
    const defaults = { sound: true, relaxed: false, introSeen: false, young: false, talk: true, welcomed: false };
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { /* penyimpanan tidak tersedia */ }
    if (raw && raw.v === 2 && raw.profiles && typeof raw.profiles === 'object') {
      Object.values(raw.profiles).forEach(p => {
        p.name = p.name || 'Pemain'; p.cls = p.cls || '';
        p.stars = obj(p.stars); p.explained = obj(p.explained); p.stats = obj(p.stats); p.tests = obj(p.tests);
      });
      raw.settings = Object.assign({}, defaults, obj(raw.settings));
      if (!raw.profiles[raw.current]) raw.current = Object.keys(raw.profiles)[0] || null;
      return raw;
    }
    const st = { v: 2, current: null, profiles: {}, settings: Object.assign({}, defaults) };
    // Migrasi simpanan lama (satu pemain): menjadi profil pertama, bintangnya tetap.
    if (raw && raw.stars && typeof raw.stars === 'object') {
      const id = newProfileId();
      st.profiles[id] = { name: raw.name || 'Pemain 1', cls: raw.cls || '', stars: obj(raw.stars), explained: obj(raw.explained), stats: obj(raw.stats), tests: obj(raw.tests) };
      st.current = id;
      st.settings = Object.assign({}, defaults, { sound: raw.sound !== false, relaxed: !!raw.relaxed, introSeen: !!raw.introSeen });
    }
    return st;
  }
  function newProfileId() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function useProfile(id) {
    Object.keys(save).forEach(k => { delete save[k]; });
    SETTING_KEYS.forEach(k => { save[k] = store.settings[k]; });
    const p = id && store.profiles[id];
    Object.assign(save, p || blankProfile());
    store.current = p ? id : null;
  }
  function persist() {
    SETTING_KEYS.forEach(k => { store.settings[k] = save[k]; });
    const p = store.current && store.profiles[store.current];
    if (p) PROFILE_KEYS.forEach(k => { p[k] = save[k]; });
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(store)); } catch (e) { /* abaikan */ }
    pushCloud();
  }

  let actx = null;
  function tone(freqs, dur = 0.12, type = 'triangle', vol = 0.16) {
    if (!save.sound) return;
    try {
      actx = actx || (window.SiagaMusic && window.SiagaMusic.context()) || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator();
        const g = actx.createGain();
        const t = actx.currentTime + i * dur;
        o.type = type;
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(actx.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
    } catch (e) { /* audio tidak didukung */ }
  }
  const sfx = {
    good: () => tone([660, 880]),
    bad: () => tone([260, 190], 0.16, 'sawtooth', 0.08),
    win: () => tone([523, 659, 784, 1046], 0.13),
    click: () => tone([520], 0.05, 'triangle', 0.08),
    jump: () => tone([380, 600], 0.06, 'square', 0.05)
  };

  /* ================= Utilitas ================= */

  const app = document.getElementById('app');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const INK = '#23263a';
  const ic = (name, cls = '') => (window.SiagaIcons ? window.SiagaIcons.svg(name, cls) : '');
  const art = (name, cls = '') => (window.SiagaIcons ? window.SiagaIcons.art(name, cls) : '');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Semua timer/listener per layar didaftarkan di sini supaya bersih saat pindah layar.
  let cleanups = [];
  function onCleanup(fn) { cleanups.push(fn); }
  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    onCleanup(() => clearTimeout(id));
  }
  function clearScreen() {
    stopSpeech();
    cleanups.forEach(fn => { try { fn(); } catch (e) { /* abaikan */ } });
    cleanups = [];
    hideFeedback();
  }
  const music = window.SiagaMusic || { play() {}, stop() {}, mood() {} };
  /* ----- Navigasi: tombol Kembali dan Beranda di bilah atas ----- */
  // Setiap layar utama mencatat dirinya. Kembali membuka layar sebelumnya, Beranda membuka layar awal.
  // Layar singgah (misi, tes, perkenalan, pilih pemain) dilupakan begitu ditinggalkan, dan layar yang sudah pernah dibuka
  // tidak ditumpuk dua kali. Jadi Kembali dari pulau selalu ke peta, tidak masuk lagi ke misi yang baru ditinggalkan.
  let navStack = [];
  const PASSING = ['level', 'test', 'welcome', 'profiles', 'ready'];
  function navMark(key, fn) {
    const kind = k => k.split(':')[0];
    const top = () => (navStack.length ? kind(navStack[navStack.length - 1].key) : '');
    while (PASSING.includes(top()) && top() !== kind(key)) navStack.pop();
    if (top() === 'level') navStack.pop();
    const seen = navStack.findIndex(x => x.key === key);
    if (seen >= 0) navStack.length = seen;
    // Masuk pulau langsung dari beranda (tombol Lanjutkan): Kembali tetap lewat peta dulu.
    if (kind(key) === 'island' && navStack.length === 1) navStack.push({ key: 'map', fn: showMap });
    navStack.push({ key, fn });
    updateNav();
  }
  function navBack() {
    navStack.pop();
    const prev = navStack.pop();
    if (prev) prev.fn(); else showHome();
  }
  function updateNav() {
    const onHome = navStack.length <= 1 && (!navStack[0] || navStack[0].key === 'home');
    $('#backBtn').hidden = onHome;
    $('#homeBtn').hidden = onHome;
    $('#playerBtn').hidden = !onHome;
    if (!onHome) guardBack();
  }
  // Tombol kembali di HP dan browser mengikuti tombol Kembali di layar. Selama anak di luar beranda, satu langkah
  // cadangan disimpan di riwayat browser, jadi tombol itu tidak menutup game di tengah misi.
  const INSIDE = 'di-dalam-game';
  function guardBack() {
    try { if (history.state !== INSIDE) history.pushState(INSIDE, ''); } catch (e) { /* riwayat tidak tersedia */ }
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => {
    if (history.state === INSIDE) return;
    const layer = $('#modal.open .modal-card') || $('.intro.open, .xp.open, .cel, .cm');
    if (layer) layer.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    else if ($('#backMap')) $('#backMap').click();
    else if ($('#homeBtn').hidden) { history.back(); return; }
    else navBack();
    if (!$('#homeBtn').hidden) guardBack();
  });

  // screen menentukan kerangka halaman (lihat body[data-screen] di CSS): home, welcome, map, island, level, result, doc.
  // island memberi warna lis pulau ke seluruh halaman.
  function render(html, { screen = 'doc', island = '' } = {}) {
    if (window.SiagaCelebrate && window.SiagaCelebrate.open) window.SiagaCelebrate.close(true);
    screenName = '';
    missionLive = false;
    clearScreen();
    music.mood('calm');
    closeModal();
    document.body.dataset.screen = screen;
    document.body.dataset.island = island;
    app.innerHTML = html;
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  // Misi yang sedang berjalan tidak langsung ditinggalkan, karena harus diulang dari awal.
  let missionLive = false;
  function leaveMission(fn) {
    if (!missionLive) { fn(); return; }
    openModal(`<h2>Keluar dari misi?</h2>
      <p>Misi ini belum selesai. Kalau keluar sekarang, nanti mulai lagi dari awal.</p>
      <div class="row"><button class="btn go" id="stayBtn" type="button">Lanjut main</button>
        <button class="btn" id="leaveBtn" type="button">Keluar</button></div>`, { label: 'Keluar dari misi?' });
    $('#stayBtn').onclick = closeModal;
    $('#leaveBtn').onclick = () => { closeModal(); fn(); };
  }
  // Permainan berwaktu berhenti sebentar selama kotak dialog terbuka.
  const paused = () => $('#modal').classList.contains('open');

  /* ================= Komponen ================= */

  // Tuti (lihat tuti.js). mascot() dipakai cerita 3D, animasi pulau, dan film: dengan kelas = kepala saja.
  const tuti = (o = {}) => (window.SiagaTuti ? window.SiagaTuti.svg(o) : '');
  const tutiFace = (mood = 'happy') => `<span class="tuti-face" aria-hidden="true">${tuti({ mood, pose: 'rest', crop: 'bust' })}</span>`;
  const mascot = (mood = 'happy', cls = '') => (cls ? tutiFace(mood) : tuti({ mood, pose: 'wave' }));
  const nest = (svg, x, y, w, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  const world = window.SiagaWorld;

  // Perahu Tuti: bendera menyala untuk tiap pulau yang tuntas, nama pemain tertulis di lambung.
  function boatHtml(mood = 'talk', pose = 'wave') {
    const flags = Object.fromEntries(ISLANDS.map(is => [is.id, islandDone(is.id)]));
    return world.boat({ flags, captain: (save.name || '').split(' ')[0].slice(0, 14), tuti: nest(tuti({ mood, pose }), 276, 166, 236, 275) });
  }
  const boatMini = () => world.boatMini(nest(tuti({ mood: 'happy', pose: 'rest', crop: 'bust' }), 52, 22, 48, 48));
  // Ruas kemajuan: n dari total sudah terisi.
  const pips = (n, total) => `<span class="pips" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

  function starRow(n) {
    return [1, 2, 3].map(i => (i <= n ? ic('star', 'on') : ic('star-empty', 'off'))).join('');
  }
  const starsOf = lv => save.stars[lv.id] || 0;
  function totalStars(list = LEVELS) {
    return list.reduce((sum, lv) => sum + starsOf(lv), 0);
  }
  // Semua pulau terbuka sejak awal; misi di dalam satu pulau terbuka berurutan.
  // Pulau Juara terbuka setelah minimal FINAL_NEED pulau lain tuntas.
  const FINAL_NEED = 4;
  const islandDone = id => levelsOf(id).every(lv => starsOf(lv) > 0);
  const doneIslands = () => ISLANDS.filter(is => is.id !== 'final' && islandDone(is.id)).length;
  const coreCount = () => LEVELS.filter(lv => CORE.has(String(lv.id)) && starsOf(lv) > 0).length;
  const coreDone = () => coreCount() === CORE.size;
  // Terbuka jika semua misi Jalur Inti tuntas ATAU minimal FINAL_NEED pulau lain tuntas.
  const finalOpen = () => coreDone() || doneIslands() >= FINAL_NEED;

  function isUnlocked(lv) {
    if (lv.island === 'final' && !finalOpen()) return false;
    const list = levelsOf(lv.island);
    const i = list.indexOf(lv);
    return i === 0 || starsOf(list[i - 1]) > 0;
  }
  const allDone = () => LEVELS.every(lv => starsOf(lv) > 0);
  function updateHeader() {
    $('#starTotal').textContent = totalStars();
    $('#starMax').textContent = MAX_STARS;
    $('#starBtn').hidden = !store.current;
    $('#starBtn').setAttribute('aria-label', `${totalStars()} dari ${MAX_STARS} bintang. Buka hadiahku`);
    const pb = $('#playerBtn');
    pb.innerHTML = store.current
      ? `<span class="ava" aria-hidden="true">${esc((save.name || '?').charAt(0).toUpperCase())}</span><b>${esc(save.name || 'Pemain')}</b>`
      : `<span class="ava" aria-hidden="true">${ic('kid')}</span><b>Masuk</b>`;
    pb.setAttribute('aria-label', store.current ? `Pemain: ${save.name}. Ganti pemain` : 'Masuk ke akunmu');
    $$('#soundBtn, #hudSound').forEach(sb => {
      sb.innerHTML = ic(save.sound ? 'sound-on' : 'sound-off');
      sb.setAttribute('aria-pressed', String(save.sound));
      sb.setAttribute('aria-label', save.sound ? 'Matikan suara' : 'Nyalakan suara');
    });
  }
  function toggleSound() {
    save.sound = !save.sound;
    persist();
    updateHeader();
    sfx.click();
    if (save.sound) music.play(); else { music.stop(); stopSpeech(); }
  }

  let fbTimer = 0;
  // Umpan balik. Di dalam misi, Tuti menjelaskannya di panel pemandu dan penjelasannya menetap sampai langkah berikutnya.
  // Di layar lain, pesannya muncul sebentar di bawah layar.
  // say = kalimat yang dibacakan, bila perlu berbeda dari yang tertulis.
  function showFeedback({ good = true, title, text, say = text, next = null, nextLabel = 'Lanjut', nextIcon = 'arrow-right', autoHide = 4200, sayPrefix = '' }) {
    autoSay(`${sayPrefix ? sayPrefix + ' ' : ''}${good ? cheer() + ' ' : 'Tidak apa-apa. '}${title}. ${say}`);
    if ($('#guide')) {
      guideSay({ kind: good ? 'good' : 'bad', title, text, say });
      if (next) guideNext(nextLabel, next, nextIcon);
      return;
    }
    const fb = $('#feedback');
    clearTimeout(fbTimer);
    fb.className = 'feedback show ' + (good ? 'good' : 'bad');
    fb.innerHTML = `${tutiFace(good ? 'proud' : 'sad')}<div class="fb-body"><strong>${esc(title)}</strong><p>${esc(text)}</p></div>`;
    fbTimer = setTimeout(hideFeedback, autoHide);
  }

  /* ----- Pemandu misi: satu tempat tetap untuk petunjuk, umpan balik, dan tombol langkah berikutnya ----- */
  const MOOD = { tell: 'talk', good: 'proud', bad: 'sad', hint: 'think' };
  function guideSay({ kind = 'tell', title = '', text = '', say = text }) {
    const g = $('#guide');
    if (!g) return;
    g.className = 'guide ' + kind;
    $('.guide-tuti', g).innerHTML = tuti({ mood: MOOD[kind], pose: kind === 'good' ? 'cheer' : kind === 'hint' ? 'think' : kind === 'bad' ? 'rest' : 'point' });
    $('.guide-face', g).innerHTML = tutiFace(MOOD[kind]);
    $('.guide-text', g).innerHTML = `${title ? `<strong>${kind === 'good' ? ic('check') : kind === 'bad' ? ic('cross') : ''}${esc(title)}</strong>` : ''}<p>${esc(text)}</p>`;
    $('.guide-say', g).innerHTML = sayBtn(title ? `${title}. ${say}` : say);
    $('.guide-next', g).innerHTML = '';
    fx($('.guide-box', g), 'say-in');
  }
  // Petunjuk singkat di area main tidak punya rekaman; tombol dengar membacakan kalimat pembuka misi yang sudah direkam.
  const guideTask = (lv, text) => guideSay({ text, say: `${lv.mission} ${lv.how[0]}` });
  function guideNext(label, fn, icon = 'arrow-right') {
    const box = $('#guide .guide-next');
    if (!box) return;
    box.innerHTML = `<button class="btn go" id="fbNext" type="button">${esc(label)} ${ic(icon)}</button>`;
    const b = $('#fbNext');
    b.onclick = () => { b.disabled = true; sfx.click(); fn(); };
    b.focus({ preventScroll: true });
  }
  // Setelah anak melangkah benar, pesan keliru tadi diganti petunjuk misi supaya tidak terus menempel.
  function guideCalm(lv) {
    if ($('#guide.bad')) guideSay({ text: lv.mission });
  }
  // Akhir misi: penjelasan jawaban terakhir tetap terbaca sampai anak menekan tombolnya sendiri.
  function endMission(lv, won) {
    missionLive = false;
    if (won) guideNext('Lihat hasil', () => finishLevel(lv, lives), 'star');
    else guideNext('Lihat petunjuk', () => failLevel(lv), 'bulb');
  }
  function showTip(text) {
    const t = $('#tip');
    if (!t) return;
    t.hidden = !text;
    t.innerHTML = text ? `${ic('bulb')}<span><b>Petunjuk Tuti:</b> ${esc(text)}</span>` : '';
  }
  // Mainkan animasi singkat; kelasnya dilepas dulu supaya bisa diulang.
  function fx(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }
  // Hitung mundur di bilah atas. Berhenti sebentar selama kotak dialog terbuka. Mengembalikan fungsi untuk menghentikannya.
  function countdown(secs, onEnd, grace = 0) {
    const bar = $('#tbar');
    let left = secs + grace, last = performance.now();
    $('#timer').hidden = false;
    bar.style.width = '100%';
    bar.className = '';
    const id = setInterval(() => {
      const now = performance.now();
      if (!paused()) left -= (now - last) / 1000;
      last = now;
      const part = Math.max(0, Math.min(1, left / secs));
      bar.style.width = part * 100 + '%';
      bar.classList.toggle('low', part < 0.3);
      if (left <= 0) { clearInterval(id); onEnd(); }
    }, 100);
    const stop = () => clearInterval(id);
    onCleanup(stop);
    return stop;
  }
  // Benda yang bisa diseret ke wadah. targets() = daftar wadah; ketukan biasa dan tombol Enter menjalankan onTap.
  function draggable(el, { targets, onDrop, onTap = null }) {
    el.classList.add('drag');
    el.addEventListener('pointerdown', e => {
      if (el.disabled || e.button > 0) return;
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, at = null;
      const find = ev => targets().find(t => {
        const r = t.getBoundingClientRect();
        return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
      }) || null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          ghost = el.cloneNode(true);
          ghost.removeAttribute('id');
          ghost.classList.add('drag-ghost');
          ghost.style.width = el.offsetWidth + 'px';
          document.body.appendChild(ghost);
          el.classList.add('lifting');
        }
        if (!ghost) return;
        ghost.style.left = ev.clientX + 'px';
        ghost.style.top = ev.clientY + 'px';
        const t = find(ev);
        if (t !== at) {
          if (at) at.classList.remove('hover');
          if (t) t.classList.add('hover');
          at = t;
        }
      };
      const stop = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        if (ghost) ghost.remove();
        if (at) at.classList.remove('hover');
        el.classList.remove('lifting');
      };
      const end = ev => {
        const dragged = !!ghost, t = ev.type === 'pointerup' ? find(ev) : null;
        stop();
        if (dragged) { if (t) onDrop(t); } else if (ev.type === 'pointerup' && onTap) onTap();
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
      onCleanup(stop);
    });
    if (onTap) el.addEventListener('click', e => { if (e.detail === 0) onTap(); });
  }
  // Kemajuan misi di bilah atas: n langkah selesai dari total.
  function setProgress(n, total) {
    const el = $('#prog');
    if (!el) return;
    el.innerHTML = total <= 8 ? pips(n, total) : `<span class="bar"><i style="width:${Math.round(n / total * 100)}%"></i></span>`;
    el.setAttribute('aria-label', `Kemajuan: ${n} dari ${total}`);
  }
  function hideFeedback() {
    clearTimeout(fbTimer);
    $('#feedback').classList.remove('show');
  }

  let modalBack = null;
  function openModal(html, { label = '', close = true } = {}) {
    const m = $('#modal');
    if (!m.classList.contains('open')) modalBack = document.activeElement;
    m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" ${label ? `aria-label="${esc(label)}"` : ''}>${html}
      ${close ? `<button class="modal-x" type="button" aria-label="Tutup">${ic('cross')}</button>` : ''}</div>`;
    m.classList.add('open');
    guardBack();
    const x = $('.modal-x', m);
    if (x) x.onclick = closeModal;
    const first = m.querySelector('button, input');
    if (first) first.focus();
  }
  function closeModal() {
    const m = $('#modal');
    if (!m.classList.contains('open')) return;
    m.classList.remove('open');
    m.innerHTML = '';
    if (modalBack && modalBack.isConnected) modalBack.focus({ preventScroll: true });
    modalBack = null;
  }
  // Papan ketik di kotak dialog: Escape menutup, Tab berputar di dalamnya.
  $('#modal').addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('.modal-x')) { e.stopPropagation(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const items = $$('button:not(:disabled), input', $('#modal'));
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = Object.values(world.LIVERY);
    for (let i = 0; i < 44; i++) {
      const p = document.createElement('i');
      p.className = 'confetti';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.8 + Math.random() * 1.6) + 's';
      p.style.animationDelay = (Math.random() * 0.5) + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4400);
    }
  }

  /* ================= Layar ================= */

  // Misi yang disarankan: lanjutkan pulau yang terakhir dibuka, lalu pulau yang sudah dimulai, lalu pulau berikutnya.
  let lastIsland = null, homeNew = true;
  function nextMission() {
    const open = ISLANDS.filter(is => !islandDone(is.id) && (is.id !== 'final' || finalOpen()));
    const is = open.find(x => x.id === lastIsland) || open.find(x => totalStars(levelsOf(x.id)) > 0) || open[0];
    return is ? levelsOf(is.id).find(lv => !starsOf(lv)) : null;
  }

  function showHome() {
    navStack = [{ key: 'home', fn: showHome }];
    const isNew = homeNew = !store.current || needAccount();
    const played = !isNew && totalStars() > 0;
    const next = nextMission();
    const cleared = ISLANDS.filter(is => islandDone(is.id)).length;
    render(`<section class="home">
      ${world.cloud()}${world.cloud()}${world.horizon()}
      <i class="band b1"></i><i class="band b2 rev"></i><i class="band b3"></i>
      <h1><picture><source media="(max-width: 860px), (max-height: 740px)" srcset="assets/logo/logo-mendatar.svg" width="6023" height="1608"><img src="assets/logo/logo.svg" alt="Nusa Siaga" width="3048" height="2404"></picture></h1>
      <div class="home-say bubble to-right"><p>${isNew ? 'Halo, aku <b>Tuti si Penyu</b>! Ikut aku berlayar ke 8 pulau dan belajar cara selamat dari tsunami, yuk.'
        : !played ? `Halo, <b>${esc(save.name)}</b>! Perahu kita sudah siap. Ayo mulai dari Pulau Ilmu.`
        : allDone() ? `Hebat, <b>${esc(save.name)}</b>! Semua pulau sudah tuntas. Mau kumpulkan bintang yang tersisa?`
        : `Halo lagi, <b>${esc(save.name)}</b>! Kita lanjut berlayar ke ${esc(islandOf(next).name)}, ya.`}</p></div>
      <div class="home-boat">${boatHtml()}</div>
      <div class="home-cta">
        <button class="btn big go" id="playBtn" type="button">${ic('play')}${played && next
          ? `<span>Lanjutkan<small>Misi ${levelNo(next)}: ${esc(next.title)}</small></span>` : 'Main sekarang'}</button>
        ${isNew ? '<button class="btn small white" id="loginBtn" type="button">Aku sudah punya akun</button>'
          : `<p class="home-note">${ic('flag')} ${cleared ? `${cleared} dari ${ISLANDS.length} pulau tuntas. Satu pulau, satu bendera!` : 'Tuntaskan satu pulau, satu bendera menyala!'}</p>`}
      </div>
      <i class="band b4 rev"></i><i class="band b5"></i>
      <nav class="dock" aria-label="Menu beranda">
        ${isNew ? '' : `<button class="btn small white" id="mapBtnHome" type="button">${ic('map')} Peta</button>
        <button class="btn small white" id="testBtnHome" type="button">${ic('doc')} Tes Siaga</button>`}
        <button class="btn small white" id="bookBtn" type="button">${ic('book')} Cerita dan cara main</button>
        <button class="btn small white" id="teacherBtn" type="button">${ic('teacher')} Untuk guru</button>
      </nav>
    </section>`, { screen: 'home' });
    screenName = 'home';
    updateHeader();
    updateNav();
    const on = (id, fn) => { const b = $(id); if (b) b.onclick = () => { sfx.click(); fn(); }; };
    on('#playBtn', () => {
      if (isNew) { if (save.welcomed || Object.keys(store.profiles).length) showProfiles(); else showWelcome(0); }
      else if (played && next) startLevel(next.id);
      else showMap();
    });
    on('#loginBtn', () => { emailMode = 'masuk'; showProfiles(); });
    on('#mapBtnHome', showMap);
    on('#testBtnHome', showTestMenu);
    on('#bookBtn', showBook);
    on('#teacherBtn', showTeacher);
    if (greetedFor !== store.current) {
      greetedFor = store.current;
      autoSay(SAY.home(isNew ? '' : save.name, !played));
    }
  }

  /* ----- Pengaturan: semua sakelar di satu tempat ----- */
  const SWITCHES = [
    ['sound', 'sound-on', 'Suara', 'Musik, bunyi, dan suara Tuti.'],
    ['talk', 'megaphone', 'Tuti bicara', 'Tuti membacakan cerita, soal, dan penjelasan.'],
    ['relaxed', 'timer', 'Mode santai', 'Main tanpa batas waktu.'],
    ['young', 'kid', 'Usia 9–10 tahun', 'Petunjuk Tuti muncul lebih cepat, dan materi radiasi nuklir disembunyikan.']
  ];
  function openSettings() {
    openModal(`<h2>Pengaturan</h2>
      <ul class="switches">${SWITCHES.map(([k, icon, name, desc]) => `<li><button class="switch" type="button" role="switch" data-set="${k}" aria-checked="${!!save[k]}">
        ${ic(icon)}<span><b>${name}</b><small>${desc}</small></span><i aria-hidden="true"></i></button></li>`).join('')}</ul>`, { label: 'Pengaturan' });
    $$('.switch').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.set;
      if (k === 'sound') toggleSound();
      else {
        save[k] = !save[k];
        persist();
        sfx.click();
        if (k === 'talk') { if (save.talk) speak(SAY.talkOn); else stopSpeech(); }
      }
      b.setAttribute('aria-checked', String(!!save[k]));
    }));
  }

  /* ----- Perkenalan pemain baru: kenalan, buka pulau, coba satu soal, lalu simpan nama ----- */
  // Hanya latihan: tidak menyimpan bintang dan soalnya tidak ada di Tes Siaga.
  let welcomeReplay = false;
  function showWelcome(step = 0) {
    navMark('welcome:' + step, () => showWelcome(step));
    render(`<section class="welcome ${step === 1 ? 'chart' : ''}">
      ${world.horizon()}<i class="band b1"></i><i class="band b2 rev"></i><i class="band b3"></i><i class="band b4 rev"></i>
      <header class="wl-top">
        <button class="tb-btn" id="wlBack" type="button" aria-label="Kembali">${ic('arrow-left')}</button>
        ${pips(step + 1, 3)}<span class="sr-only">Langkah ${step + 1} dari 3</span>
        <span class="wl-acts"><button class="tb-btn" id="hudSound" type="button"></button>
          <button class="btn small white" id="skipBtn" type="button">Lewati</button></span>
      </header>
      <div class="wl-stage" id="wlStage"></div>
      <div class="wl-talk" id="wlTalk"></div>
    </section>`, { screen: 'welcome' });
    updateHeader();
    $('#hudSound').onclick = toggleSound;
    $('#wlBack').onclick = () => { sfx.click(); navBack(); };
    $('#skipBtn').onclick = () => { sfx.click(); endWelcome(); };
    [welcomeHello, welcomeIsland, welcomeTry][step]();
  }
  function welcomeTalk({ face = '', title = '', text = '', next = null }) {
    $('#wlTalk').className = 'wl-talk' + (face ? '' : ' solo');
    $('#wlTalk').innerHTML = `${face ? tutiFace(face) : ''}<div class="bubble ${face ? 'to-left' : ''}">${title ? `<h1>${title}</h1>` : ''}<p>${text}</p></div>
      ${next ? `<div class="row"><button class="btn big go" id="wlNext" type="button">${next[0]}</button></div>` : ''}`;
    if (next) $('#wlNext').onclick = () => { sfx.click(); next[1](); };
  }
  function endWelcome() {
    const replay = welcomeReplay;
    welcomeReplay = false;
    save.welcomed = true;
    persist();
    if (replay) showBook();
    else if (!store.current || needAccount()) { emailMode = 'daftar'; showProfiles(); }
    else showMap();
  }
  // 1. Siapa Tuti dan apa tujuan petualangannya.
  function welcomeHello() {
    $('#wlStage').innerHTML = `<div class="wl-tuti wave-hi">${tuti({ mood: 'talk', pose: 'wave' })}</div>`;
    welcomeTalk({
      title: 'Aku Tuti si Penyu', text: 'Aku berlayar keliling Nusantara supaya semua anak siaga tsunami. Bantu aku menyelesaikan misi di 8 pulau, lalu kamu jadi Pahlawan Siaga!',
      next: ['Halo, Tuti!', () => showWelcome(1)]
    });
    autoSay('Halo, teman baru! Aku Tuti si Penyu. Ayo jelajahi pulau-pulau, selesaikan misinya, dan jadi Pahlawan Siaga Tsunami!');
  }
  // 2. Peta, pulau, dan misi: anak mengetuk pulau dan perahunya berlayar ke sana.
  function welcomeIsland() {
    const isle = (id, pos, now) => `<li style="${pos}"><button class="isle ${now ? 'now' : 'locked'}" data-island="${id}" type="button" ${now ? '' : 'disabled'}>
      <span class="isle-art" aria-hidden="true">${art('island-' + id)}</span>
      <span class="isle-plate"><b class="isle-name">${esc(ISLANDS.find(x => x.id === id).name)}</b></span>
      ${now ? `<span class="isle-go" aria-hidden="true">${ic('play')} Ketuk di sini</span>` : ''}</button></li>`;
    const home = seaPos([31, 43], [28, 42]);
    $('#wlStage').innerHTML = `<ol class="map-isles">${isle('basic', home, true)}${isle('struct', seaPos([70, 37], [73, 30]), false)}</ol>
      <div class="map-boat" id="wlBoat" style="${seaPos([50, 90], [54, 88], 0, 0)}" aria-hidden="true">${boatMini()}</div>`;
    welcomeTalk({ face: 'talk', text: 'Ini peta kita. Ketuk <b>Pulau Ilmu</b> supaya perahunya berlayar ke sana.' });
    autoSay('Ini Peta Kepulauan. Ketuk pulau yang ingin kamu jelajahi. Mulai dari Pulau Ilmu, ya!');
    $('.isle.now').onclick = e => {
      const b = e.currentTarget;
      b.onclick = null;
      $('.isle-go', b).remove();
      sfx.click();
      $('#wlBoat').style.cssText = home;
      later(() => {
        sfx.good();
        autoSay('Selamat datang di Pulau Ilmu!');
        welcomeTalk({ face: 'proud', title: 'Sampai!', text: 'Setiap pulau punya 5 misi seru. Selesaikan satu misi, misi berikutnya langsung terbuka.', next: ['Coba satu misi', () => showWelcome(2)] });
      }, 750);
    };
  }
  // 3. Nyawa dan bintang: satu soal ringan yang memperlihatkan nyawa berubah menjadi bintang.
  function welcomeTry() {
    let hearts = 3;
    const row = won => `<span class="wl-lives" role="img" aria-label="${won ? `${hearts} bintang` : `${hearts} nyawa`}">${[0, 1, 2].map(i => `<span class="${won ? 'turn' : ''}" style="--i:${i}">${ic(won ? (i < hearts ? 'star' : 'star-empty') : (i < hearts ? 'heart' : 'heart-empty'))}</span>`).join('')}</span>`;
    $('#wlStage').innerHTML = `<div class="wl-quiz"><div id="wlLives">${row(false)}</div>
      <h2>Tuti mau berlayar. Apa yang membuat Tuti aman di laut?</h2>
      <div class="wl-opts"><button class="wl-opt tap" data-ok="1" type="button">${ic('lifebuoy')}Pelampung</button>
        <button class="wl-opt tap" type="button">${ic('umbrella')}Payung</button></div></div>`;
    welcomeTalk({ face: 'talk', text: 'Setiap misi memberimu <b>3 nyawa</b>. Pilihan yang salah mengurangi 1 nyawa.' });
    autoSay('Pilihan yang salah mengurangi 1 nyawa.');
    $$('.wl-opt').forEach(b => b.addEventListener('click', () => {
      if (b.disabled) return;
      if (!b.dataset.ok) {
        hearts--;
        b.disabled = true;
        b.classList.add('no', 'shake');
        sfx.bad();
        $('#wlLives').innerHTML = row(false);
        welcomeTalk({ face: 'sad', text: 'Payung tidak bisa mengapung. Nyawamu tinggal 2, tapi tidak apa-apa. Coba pilih yang satunya!' });
        autoSay('Tidak apa-apa.');
        return;
      }
      $$('.wl-opt').forEach(x => { x.disabled = true; });
      b.classList.add('yes');
      sfx.win();
      $('#wlLives').innerHTML = row(true);
      autoSay(`Hore! Kamu dapat ${hearts} bintang.`);
      const keep = !store.current || needAccount();
      welcomeTalk({
        face: 'proud', title: `Kamu dapat ${hearts} bintang!`,
        text: `Sisa nyawa berubah jadi bintang. ${welcomeReplay || !keep ? 'Kumpulkan sebanyak-banyaknya, ya!' : 'Sekarang buat akunmu, supaya bintang dan misimu selalu tersimpan.'}`,
        next: [welcomeReplay ? 'Selesai' : keep ? 'Simpan namaku' : 'Buka peta', endWelcome]
      });
    }));
  }
  // Setelah punya nama: perahu memakai nama pemain, lalu anak memilih langsung main atau menonton cerita dulu.
  function showReady() {
    navMark('ready', showReady);
    render(`<section class="welcome">
      ${world.horizon()}<i class="band b1"></i><i class="band b2 rev"></i><i class="band b3"></i>
      <div class="wl-stage"><div class="wl-ready">${boatHtml('proud', 'cheer')}</div></div>
      <i class="band b4 rev"></i>
      <div class="wl-talk solo"><div class="bubble"><h1>Perahumu siap, Kapten ${esc((save.name || '').split(' ')[0])}!</h1>
        <p>Mau menonton cerita Tuti tentang tsunami dulu, atau langsung berlayar?</p></div>
        <div class="row"><button class="btn big go" id="sailBtn" type="button">${ic('map')} Berlayar</button>
          <button class="btn big white" id="storyBtn" type="button">${ic('book')} Tonton cerita</button></div></div>
    </section>`, { screen: 'welcome' });
    autoSay('Siap jadi Pahlawan Siaga?');
    $('#sailBtn').onclick = () => { sfx.click(); save.introSeen = true; persist(); showMap(); };
    $('#storyBtn').onclick = () => { sfx.click(); openIntro(); };
  }

  function openIntro() {
    if (!window.SiagaIntro) return;
    const from = document.body.dataset.screen;
    window.SiagaIntro.open({
      mascot,
      young: save.young,
      onClose: reason => {
        save.introSeen = true;
        persist();
        if (reason === 'finish' || from === 'welcome') showMap();
      }
    });
  }

  // Animasi penjelasan di awal tiap pulau; tampil otomatis sekali, lalu bisa diputar ulang dari halaman pulau.
  function openExplain(id) {
    if (!window.SiagaExplain || !window.SiagaExplain.has(id)) return;
    window.SiagaExplain.open({
      island: id,
      mascot,
      click: () => sfx.click(),
      onClose: () => {
        save.explained[id] = true;
        persist();
      }
    });
  }

  /* ----- Cerita dan cara main ----- */
  function showBook() {
    navMark('book', showBook);
    render(`<div class="doc">
      <div class="doc-head"><h1>Cerita dan cara main</h1></div>
      <section class="story-hero"><div><h2>Cerita Tuti tentang tsunami</h2>
          <p>Perjalanan 3D dalam 9 bagian: dari penyebab tsunami, tanda bahaya, sampai cara memulihkan desa.</p>
          <button class="btn go" id="storyBtn" type="button">${ic('play')} Tonton cerita</button></div>
        ${tuti({ mood: 'talk', pose: 'point' })}</section>
      <section><h2>Cara main</h2>
        <ul class="rules">
          <li>${ic('map')}<span><b>Pilih pulau</b><span>Ketuk pulau di Peta Kepulauan. Pulau Juara terbuka setelah semua misi Inti atau ${FINAL_NEED} pulau lain tuntas.</span></span></li>
          <li>${ic('flag')}<span><b>Selesaikan misi</b><span>Misi berikutnya terbuka setelah misi sebelumnya selesai.</span></span></li>
          <li>${ic('heart')}<span><b>Jaga 3 nyawamu</b><span>Pilihan yang salah mengurangi 1 nyawa. Tuti selalu menjelaskan alasannya.</span></span></li>
          <li>${ic('star')}<span><b>Kumpulkan bintang</b><span>Sisa nyawa saat menang menjadi bintang. Misi boleh diulang untuk menambah bintang.</span></span></li>
          <li>${ic('timer')}<span><b>Butuh waktu lebih?</b><span>Nyalakan Mode santai di Pengaturan supaya tidak ada batas waktu.</span></span></li>
          <li>${ic('sound-on')}<span><b>Dengarkan Tuti</b><span>Tekan gambar pengeras suara kalau ingin soal dan penjelasan dibacakan.</span></span></li>
        </ul>
        <div class="row"><button class="btn" id="tryBtn" type="button">${ic('retry')} Ulangi latihan bersama Tuti</button></div></section>
      <section><h2>Animasi tiap pulau</h2><p>Penjelasan singkat bergambar. Boleh ditonton kapan saja.</p>
        <ul class="reels">${ISLANDS.map(is => `<li><button class="reel tap" data-reel="${is.id}" data-island="${is.id}" type="button">${art(is.art)}<b>${ic('play')} ${esc(is.name)}</b></button></li>`).join('')}</ul></section>
    </div>`);
    $('#storyBtn').onclick = () => { sfx.click(); openIntro(); };
    $('#tryBtn').onclick = () => { sfx.click(); welcomeReplay = true; showWelcome(0); };
    $$('.reel').forEach(b => b.addEventListener('click', () => { sfx.click(); openExplain(b.dataset.reel); }));
  }

  // Peta Kepulauan: pulau-pulau di laut yang langsung diklik.
  // Posisi pulau (persen dari lebar/tinggi peta): peta lebar untuk layar besar, peta tinggi untuk HP.
  const ISLAND_SPOT = {
    basic: { wide: [14.5, 24], tall: [27, 11] },
    sim: { wide: [38, 20], tall: [74, 13] },
    struct: { wide: [62, 25], tall: [73, 36.5] },
    nonstruct: { wide: [86, 21], tall: [26, 34.5] },
    response: { wide: [86, 69], tall: [27, 59] },
    recovery: { wide: [62, 73], tall: [74, 61] },
    history: { wide: [38, 68], tall: [73, 84.5] },
    final: { wide: [14.5, 72], tall: [26, 83] }
  };
  // Letak di laut untuk layar lebar (w) dan tegak (t), dalam persen. Perahu merapat di sisi kanan (1) atau kiri (-1) pulau.
  const seaPos = (w, t, sideW = w[0] > 75 ? -1 : 1, sideT = t[0] < 50 ? 1 : -1) => `--wx:${w[0]}%;--wy:${w[1]}%;--tx:${t[0]}%;--ty:${t[1]}%;--sw:${sideW};--st:${sideT}`;

  // Papan peringkat bintang dengan lawan rekaan. Peringkat 1 selalu 3 bintang di atas pemain,
  // jadi selalu ada yang dikejar. Lawan lain punya target tetap yang bisa disalip, tapi tidak pernah melewati peringkat 1.
  const RIVALS = [['Bima', 0.55], ['Sari', 0.35], ['Rafi', 0.2], ['Nadia', 0.08]];
  const LEADER_GAP = 3;

  function leaderRows() {
    const me = totalStars();
    // Setelah semua misi tuntas, pemain merebut peringkat 1 sebagai hadiah.
    const champ = allDone();
    const rows = [
      { name: 'Raka', stars: champ ? Math.max(0, me - 1) : me + LEADER_GAP },
      ...RIVALS.map(([name, share], i) => ({ name, stars: Math.max(0, Math.min(Math.round(share * MAX_STARS), me + LEADER_GAP - 1 - i)) })),
      { name: save.name || 'Kamu', stars: me, me: true }
    ];
    // Kalau seri, pemain ditaruh di atas lawan rekaan.
    return rows.sort((a, b) => b.stars - a.stars || (b.me ? 1 : 0) - (a.me ? 1 : 0));
  }

  function leaderboardHtml() {
    if (cloudOn()) return onlineBoardHtml();
    return `<div class="leader">
      <p>${allDone() ? 'Hebat! Semua misi tuntas, kamu juara satu!' : 'Lawanmu adalah tokoh latihan. Tuntaskan semua misi di semua pulau untuk merebut peringkat 1!'}</p>
      <ol>${leaderRows().map((r, i) => leaderRow(r, i + 1)).join('')}</ol>
    </div>`;
  }
  function leaderRow(r, rank) {
    return `<li class="${r.me ? 'me' : ''}"><span class="lb-rank">${rank}</span>
      <span class="lb-ava" aria-hidden="true">${esc(String(r.name || '?').charAt(0).toUpperCase())}</span>
      <span class="lb-name">${esc(r.name || 'Pemain')}${r.cls ? ` <small>${esc(r.cls)}</small>` : ''}${r.me ? ' <small>(kamu)</small>' : ''}</span>
      <span class="lb-stars">${ic('star')} ${Number(r.stars) || 0}</span></li>`;
  }
  function showRank() {
    if (needAccount()) { askAccount(); return; }
    navMark('rank', showRank);
    render(`<div class="doc narrow"><div class="doc-head"><h1>Papan Peringkat</h1></div>${leaderboardHtml()}</div>`);
    screenName = 'rank';
  }

  // Akun wajib: tanpa akun, pemain diarahkan ke layar masuk atau daftar.
  function askAccount() {
    showProfiles();
    showFeedback({ good: false, title: 'Masuk dulu, ya!', text: 'Buat akun atau masuk dengan username dan kata sandi supaya levelmu tersimpan dan bisa dilanjutkan.' });
  }
  const MAP_HINT = 'Ketuk pulau yang ingin kamu jelajahi. Semua pulau boleh dibuka kapan saja, kecuali Pulau Juara.';
  function showMap() {
    if (needAccount() || !store.current) { askAccount(); return; }
    navMark('map', showMap);
    const next = nextMission(), here = next ? next.island : null;
    const spots = k => ISLANDS.map(is => ISLAND_SPOT[is.id][k]);
    const pos = id => seaPos(ISLAND_SPOT[id].wide, ISLAND_SPOT[id].tall);
    render(`<section class="map">
      <h1>Peta Kepulauan</h1>
      <div class="map-sea">
        ${world.trail(spots('wide'), 'map-route wide')}${world.trail(spots('tall'), 'map-route tall')}
        <ol class="map-isles">${ISLANDS.map(is => {
          const list = levelsOf(is.id);
          const n = list.filter(lv => starsOf(lv) > 0).length;
          const got = totalStars(list), max = list.length * 3;
          const locked = is.id === 'final' && !finalOpen(), done = n === list.length;
          const state = locked ? 'terkunci' : done ? 'tuntas' : n ? 'sedang dijelajahi' : 'belum dimulai';
          return `<li style="${pos(is.id)}"><button class="isle ${locked ? 'locked' : done ? 'done' : ''}" data-island="${is.id}" type="button"
              aria-label="Pulau ${is.no}, ${esc(is.name)}, ${esc(is.theme)}: ${state}, ${locked ? `tuntaskan semua misi Inti atau ${FINAL_NEED} pulau dulu` : `${n} dari ${list.length} misi, ${got} dari ${max} bintang`}">
            <span class="isle-art" aria-hidden="true">${done ? world.flag(world.LIVERY[is.id], 'isle-flag') : ''}${art(is.art)}</span>
            <span class="isle-plate" aria-hidden="true"><b class="isle-name">${esc(is.name)}</b>
              <span class="isle-state">${locked ? `${ic('lock')} Inti ${coreCount()} dari ${CORE.size}` : done ? `${ic('check')} Tuntas ${ic('star')} ${got}/${max}` : `${pips(n, list.length)} ${n}/${list.length}`}</span></span>
            ${is.id === here ? `<span class="isle-go" aria-hidden="true">${ic('play')} ${totalStars() ? 'Lanjut' : 'Mulai'} di sini</span>` : ''}
          </button></li>`;
        }).join('')}</ol>
        <div class="map-boat" id="mapBoat" style="${pos(here || 'final')}" aria-hidden="true">${boatMini()}</div>
      </div>
      <div class="map-bar">${tutiFace('talk')}<p id="mapInfo">${MAP_HINT}</p>
        <button class="btn small white" id="prizeBtn" type="button">${ic('medal')} Hadiahku</button>
        <button class="btn small white" id="rankBtn" type="button">${ic('trophy')} Peringkat</button></div>
    </section>`, { screen: 'map' });
    updateHeader();
    screenName = 'map';
    if (!mapGreeted) {
      mapGreeted = true;
      autoSay(SAY.map);
    }
    const info = $('#mapInfo'), boat = $('#mapBoat');
    let sailing = false;
    $$('.isle').forEach(b => {
      const is = ISLANDS.find(x => x.id === b.dataset.island);
      const show = () => { info.innerHTML = `<b>${esc(is.name)}: ${esc(is.theme)}.</b> ${esc(is.desc)}`; };
      const reset = () => { info.textContent = MAP_HINT; };
      b.addEventListener('mouseenter', () => { show(); autoSay(SAY.islandHover(is)); });
      b.addEventListener('focus', show);
      b.addEventListener('mouseleave', reset);
      b.addEventListener('blur', reset);
      b.addEventListener('click', () => {
        if (is.id === 'final' && !finalOpen()) {
          showFeedback({ good: false, title: 'Pulau Juara masih terkunci', text: `Tuntaskan semua misi Inti (sekarang ${coreCount()} dari ${CORE.size}) atau ${FINAL_NEED} pulau lain (sekarang ${doneIslands()}).` });
          return;
        }
        if (sailing) return;
        sailing = true;
        sfx.click();
        // Perahu berlayar dulu ke pulau yang dipilih.
        const still = is.id === here || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        boat.style.cssText = pos(is.id);
        if (still) showIsland(is.id); else later(() => showIsland(is.id), 520);
      });
    });
    $('#prizeBtn').onclick = () => { sfx.click(); showRewards(); };
    $('#rankBtn').onclick = () => { sfx.click(); showRank(); };
  }

  // Layar satu pulau: daftar misinya.
  // Kata kerja permainan tiap mesin, supaya anak tahu apa yang akan dilakukan tanpa membaca panjang.
  const VERBS = {
    Pilah: ['truefalse', 'deepshore', 'hoax', 'afterSort', 'mythSort', 'finalKind', 'finalTf', 'sort', 'care', 'wavetype', 'sundaSort', 'rehabSort'],
    Susun: ['formation', 'ews', 'drill', 'fullDrill', 'recoverySteps', 'timeline', 'finalSteps'],
    Pasangkan: ['causes', 'match', 'signsmatch', 'heartMatch', 'triggerMatch', 'lessonMatch', 'betterMatch', 'finalTerms', 'terms', 'solutions'],
    Simulasi: ['lab', 'simQuake', 'simVolcano', 'simSlide', 'simMeteor', 'simSpeed', 'simArrival'],
    Pilih: ['safehouse', 'signs', 'shelterPick', 'cleanPick', 'towerpick', 'familyplan', 'familybag', 'finalPick'],
    'Cari jalan': ['route', 'routeTower', 'routeSchool', 'finalRoute'],
    Lari: ['runner', 'finalRun', 'nightRun'], Tanam: ['mangrove'], Bangun: ['builder'], Kemas: ['bag']
  };
  const verbOf = lv => (Object.entries(VERBS).find(([, types]) => types.includes(lv.type)) || ['Kuis'])[0];
  // Letak misi di bukit (persen) untuk layar lebar dan tegak.
  const STOPS = [[12, 85], [31.5, 74], [50.5, 61], [69, 45], [87, 27]];
  const STOPS_TALL = [[30, 90], [70, 72], [30, 54], [70, 36], [30, 18]];

  // Layar satu pulau: misi sebagai perhentian di jalan setapak, dari pantai ke puncak bukit.
  function showIsland(id) {
    navMark('island:' + id, () => showIsland(id));
    lastIsland = id;
    const is = ISLANDS.find(x => x.id === id);
    const list = levelsOf(id);
    const n = list.filter(lv => starsOf(lv) > 0).length;
    const cleared = n === list.length;
    const now = list.find(lv => !starsOf(lv) && isUnlocked(lv));
    const spots = list.map((_, i) => STOPS[Math.min(i, STOPS.length - 1)]);
    render(`<section class="land">
      ${world.cloud()}${world.hill([[3, 92], ...spots, [97, 15]])}
      <header class="land-head">
        <h1>${esc(is.name)}</h1>
        <p class="theme">${esc(is.theme)}</p>
        <p class="desc">${esc(is.desc)}</p>
        <p class="land-prog"><span>${pips(n, list.length)} ${n} dari ${list.length} misi</span><span>${ic('star')} ${totalStars(list)} dari ${list.length * 3}</span></p>
        <div class="land-acts">
          <button class="btn small white" id="explainBtn" type="button">${ic('play')} Animasi pulau</button>
          ${cleared ? `<button class="btn small white" id="islandCertBtn" type="button">${ic('doc')} Sertifikat</button>
          <button class="btn small white" id="islandMedalBtn" type="button">${ic('medal')} Medali</button>${id === 'final' ? `
          <button class="btn small white" id="islandMovieBtn" type="button">${ic('tv')} Tonton film</button>` : ''}` : ''}
        </div>
      </header>
      <div class="path-wrap">${world.hill([[50, 99], ...STOPS_TALL, [50, 3]], true)}${ic('palm', 'land-palm')}${window.SiagaIcons.scene(is.art)}<ol class="path">${list.map((lv, i) => {
        const open = isUnlocked(lv), st = starsOf(lv), isNow = lv === now;
        const core = CORE.has(String(lv.id));
        return `<li style="--x:${spots[i][0]}%;--y:${spots[i][1]}%"><button class="node tap ${open ? '' : 'locked'} ${st ? 'done' : ''} ${isNow ? 'now' : ''}" data-id="${lv.id}" type="button"
            aria-label="Misi ${i + 1}: ${esc(lv.title)}. ${verbOf(lv)}. ${core ? 'Misi Inti' : 'Misi bonus'}. ${!open ? 'Terkunci' : st ? `Selesai, ${st} bintang` : 'Belum dimainkan'}">
          <span class="node-num" aria-hidden="true">${st ? ic('check') : i + 1}</span>
          <span class="node-icon" aria-hidden="true">${ic(open ? lv.icon : 'lock')}</span>
          <span class="node-title">${esc(lv.title)}</span>
          <span class="node-meta">${isNow ? `<b>${ic('play')} Main</b>` : st ? `<span class="stars">${starRow(st)}</span>` : `<span>${verbOf(lv)}</span>`}<span class="tag ${core ? 'core' : ''}">${core ? 'Inti' : 'Bonus'}</span></span>
          ${isNow ? `<span class="node-tuti" aria-hidden="true">${tuti({ mood: 'happy', pose: 'wave' })}</span>` : ''}
        </button></li>`;
      }).join('')}</ol></div>
    </section>`, { screen: 'island', island: id });
    updateHeader();
    $('#explainBtn').onclick = () => { sfx.click(); openExplain(id); };
    if (cleared) {
      $('#islandCertBtn').onclick = () => { sfx.click(); showCert(id); };
      $('#islandMedalBtn').onclick = () => { sfx.click(); celebrateIsland(id); };
      if ($('#islandMovieBtn')) $('#islandMovieBtn').onclick = () => { sfx.click(); playMovie(); };
    }
    $$('.node').forEach(b => b.addEventListener('click', () => {
      const lv = LEVEL_BY_ID[b.dataset.id];
      if (isUnlocked(lv)) { sfx.click(); startLevel(lv.id); }
      else showFeedback({ good: false, title: 'Masih terkunci', text: 'Selesaikan misi sebelumnya di pulau ini dulu, ya!' });
    }));
    // Di HP jalannya dibaca dari bawah ke atas, jadi layar langsung dibuka di misi yang sekarang.
    const at = $('.node.now');
    if (at && at.getBoundingClientRect().bottom > window.innerHeight) at.scrollIntoView({ block: 'center' });
    autoSay(SAY.islandWelcome(is));
    if (!save.explained[id]) openExplain(id);
  }

  let lives = 3;
  function setLives(n) {
    const lost = n < lives;
    lives = Math.max(0, n);
    // Tuti memberi petunjuk dari rangkuman misi setelah dua kesalahan, atau setelah satu kesalahan di mode usia 9–10 tahun.
    if (lost && lives > 0 && lives <= (save.young ? 2 : 1) && currentLv && !hinted) {
      hinted = true;
      const hintLv = currentLv;
      showTip(hintLv.recap[0]);
      setTimeout(() => autoSay(SAY.hint(hintLv), true), 0);
    }
    const el = $('#hearts');
    if (!el) return;
    el.innerHTML = [0, 1, 2].map(i => {
      const alive = i < lives;
      return `<span class="heart${alive ? '' : lost && i === lives ? ' lost just-lost' : ' lost'}">${ic(alive ? 'heart' : 'heart-empty')}</span>`;
    }).join('');
    el.setAttribute('aria-label', `Nyawa: ${lives} dari 3`);
  }

  let hinted = false;
  function startLevel(id) {
    const lv = LEVEL_BY_ID[String(id)];
    if (!lv || !isUnlocked(lv)) return;
    if (needAccount()) { askAccount(); return; }
    navMark('level:' + lv.id, () => startLevel(lv.id));
    lastIsland = lv.island;
    render(`<section class="level" data-engine="${esc(lv.type)}">
      <header class="hud">
        <button class="tb-btn" id="backMap" type="button" aria-label="Keluar ke ${esc(islandOf(lv).name)}">${ic('cross')}</button>
        <h1>${esc(lv.title)}<small>Misi ${levelNo(lv)}, ${esc(islandOf(lv).name)}</small></h1>
        <div class="hud-prog" id="prog" role="img"></div>
        <div class="hearts" id="hearts" role="img"></div>
        <button class="tb-btn" id="hudSound" type="button"></button>
        <span class="timer" id="timer" hidden><i id="tbar"></i></span>
      </header>
      <div class="play">
        <aside class="guide" id="guide" aria-live="polite">
          <div class="guide-box"><div class="guide-face" aria-hidden="true"></div><div class="guide-say"></div><div class="guide-text"></div>
            <p class="guide-tip" id="tip" hidden></p><div class="guide-next"></div></div>
          <div class="guide-tuti" aria-hidden="true"></div>
        </aside>
        <div class="stage" id="stage" tabindex="-1"></div>
      </div>
    </section>`, { screen: 'level', island: lv.island });
    // Tinggi dok Tuti di HP dipakai CSS supaya tombol utama misi selalu terlihat di atasnya.
    if (window.ResizeObserver) {
      const dock = new ResizeObserver(([e]) => $('.play').style.setProperty('--dock', `${e.target.offsetHeight}px`));
      dock.observe($('#guide'));
      onCleanup(() => dock.disconnect());
    }
    currentLv = lv;
    hinted = false;
    lives = 3;
    setLives(3);
    updateHeader();
    $('#hudSound').onclick = toggleSound;
    $('#backMap').onclick = () => { sfx.click(); leaveMission(() => showIsland(lv.island)); };
    $('.level').classList.add('briefing');
    $('#stage').innerHTML = `<div class="brief">
      <div class="brief-tuti" aria-hidden="true">${tuti({ mood: 'talk', pose: 'point' })}</div>
      <div class="brief-body">
        <h2>${esc(lv.mission)}</h2>
        <ol class="steps">${lv.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
        ${GENTLE.has(String(lv.id)) ? `<p class="note gentle">${ic('heart')}<span>Misi ini membahas hal yang menyedihkan. Kalau kamu merasa takut atau sedih, berhenti sebentar dan ceritakan kepada orang dewasa yang kamu percaya. Sekarang kamu aman.</span></p>` : ''}
        <div class="row"><button class="btn big go" id="goBtn" type="button">Ayo mulai! ${ic('play')}</button>${sayBtn(SAY.levelIntro(lv))}</div>
      </div></div>`;
    autoSay(SAY.levelIntro(lv));
    $('#goBtn').focus({ preventScroll: true });
    $('#goBtn').onclick = () => {
      stopSpeech();
      sfx.click();
      music.mood('mission');
      recordPlay(lv, 'start');
      $('.level').classList.remove('briefing');
      $('#stage').innerHTML = '';
      guideSay({ text: lv.mission });
      missionLive = true;
      PLAY[lv.type](lv);
      // Pemain papan ketik: tombol Tab berikutnya langsung masuk ke area main.
      $('#stage').focus({ preventScroll: true });
    };
  }

  function finishLevel(lv, stars) {
    stars = Math.max(1, Math.min(3, stars));
    const wasDone = islandDone(lv.island), coreBefore = coreDone(), before = starsOf(lv);
    recordPlay(lv, 'win', 3 - stars);
    save.stars[lv.id] = Math.max(stars, starsOf(lv));
    persist();
    updateHeader();
    const list = levelsOf(lv.island);
    const nextLv = list[list.indexOf(lv) + 1];
    const is = islandOf(lv);
    const cleared = !wasDone && islandDone(lv.island);
    const msg = SAY.winMsg(stars);
    const gain = Math.max(0, stars - before);
    // Satu kalimat tentang apa yang baru didapat, supaya anak tahu langkah berikutnya.
    const news = cleared ? `${ic('medal')} ${esc(is.name)} tuntas! Medalimu sudah menunggu.`
      : !coreBefore && coreDone() ? `${ic('star')} Semua misi Inti tuntas! Pulau Juara terbuka dan sertifikat Jalur Inti jadi milikmu.`
      : gain && before ? `${ic('star')} Bintangmu bertambah ${gain}.`
      : before > stars ? `${ic('star')} Bintang terbaikmu di misi ini tetap ${before}.`
      : gain && nextLv ? `${ic('flag')} Misi ${levelNo(nextLv)} terbuka: ${esc(nextLv.title)}.` : '';
    render(`<section class="result win">
      <i class="band b1"></i><i class="band b2 rev"></i>
      <div class="res-hero">
        <div class="stars-big" role="img" aria-label="${stars} dari 3 bintang">${[1, 2, 3].map(i => `<span style="animation-delay:${i * .18}s">${ic(i <= stars ? 'star' : 'star-empty')}</span>`).join('')}</div>
        ${tuti({ mood: 'proud', pose: 'cheer' })}
      </div>
      <div class="res-body">
        <h1>${msg}</h1>
        <p class="sub">${esc(lv.title)}, misi ${levelNo(lv)} di ${esc(is.name)}</p>
        ${news ? `<p class="res-gain">${news}</p>` : ''}
        <div class="recap"><h2>${ic('bulb')} Ingat 3 hal ini ${sayBtn(lv.recap.join(' '))}</h2>
          <ol class="steps">${lv.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ol></div>
        <div class="row">
          <button class="btn go" id="nextBtn" type="button">${cleared ? `${ic(lv.island === 'final' ? 'tv' : 'medal')} ${lv.island === 'final' ? 'Tonton filmmu' : 'Buka medali'}`
            : nextLv ? `Misi ${levelNo(nextLv)} ${ic('arrow-right')}` : `${ic('map')} Peta`}</button>
          <button class="btn" id="retryBtn" type="button">${ic('retry')} Ulangi</button>
          <button class="btn" id="mapBtn" type="button">${ic('flag')} ${esc(is.name)}</button>
        </div>
      </div>
    </section>`, { screen: 'result', island: lv.island });
    sfx.win();
    autoSay(SAY.win(lv, stars, msg));
    if (stars === 3 || cleared) confetti();
    const go = fn => () => { sfx.click(); fn(); };
    $('#retryBtn').onclick = go(() => startLevel(lv.id));
    $('#mapBtn').onclick = go(() => showIsland(lv.island));
    $('#nextBtn').onclick = go(() => (cleared ? celebrateIsland(lv.island, true) : nextLv ? startLevel(nextLv.id) : showMap()));
    $('#nextBtn').focus({ preventScroll: true });
  }

  /* ----- Perayaan pulau tuntas: medali dengan nama pemain, dan film penutup setelah misi terakhir (celebrate.js) ----- */
  const celebrateName = () => (save.name || 'Pahlawan Siaga').trim();
  function celebrateIsland(id, fresh = false) {
    const C = window.SiagaCelebrate;
    if (!C) return;
    const is = ISLANDS.find(x => x.id === id);
    const showMedal = () => C.medal({
      name: celebrateName(), island: is, allDone: allDone(),
      sound: () => sfx.win(),
      onCert: () => showCert(id),
      // Setelah medali pertama kali diterima, anak kembali ke peta untuk memilih pulau berikutnya.
      onClose: () => { if (fresh) { lastIsland = null; showMap(); } }
    });
    if (id === 'final' && fresh) playMovie(showMedal);
    else showMedal();
  }
  // Ringkasan hasil main untuk bagian akhir film: medali, bintang per pulau, pulau terbaik, misi tersulit, kenaikan Tes Siaga.
  function playSummary() {
    const islands = ISLANDS.map(is => {
      const list = levelsOf(is.id);
      return { id: is.id, no: is.no, name: is.name, stars: totalStars(list), max: list.length * 3, done: islandDone(is.id) };
    });
    const miss = lv => { const st = save.stats[String(lv.id)]; return st ? (st.mistakes || 0) + (st.fails || 0) * 3 : 0; };
    const ranked = islands.filter(i => i.done).map(i => ({ i, ratio: i.stars / i.max, m: levelsOf(i.id).reduce((a, lv) => a + miss(lv), 0) }))
      .sort((a, b) => b.ratio - a.ratio || a.m - b.m);
    const hardLv = LEVELS.filter(lv => starsOf(lv) > 0 && miss(lv) > 0).sort((a, b) => miss(b) - miss(a))[0];
    const pct = x => x && x.total ? Math.round(x.score / x.total * 100) : null;
    const pre = pct(save.tests.pre), post = pct(save.tests.post);
    return {
      cls: save.cls || '', islands,
      stars: totalStars(), max: MAX_STARS,
      done: LEVELS.filter(lv => starsOf(lv) > 0).length, count: LEVELS.length,
      best: ranked.length ? ranked[0].i.name : '',
      hard: hardLv ? hardLv.title : '',
      testGain: pre != null && post != null ? post - pre : null
    };
  }
  function playMovie(after) {
    const C = window.SiagaCelebrate;
    if (!C) return;
    music.mood('mission');
    C.movie({
      name: celebrateName(), mascot: mascot('happy'), summary: playSummary(),
      sound: () => sfx.win(),
      onClose: () => { music.mood('calm'); if (after) after(); }
    });
  }

  function failLevel(lv, title = 'Belum berhasil, ayo coba lagi!', text = 'Tidak apa-apa, belajar memang butuh mencoba. Baca petunjuk Tuti di bawah, lalu coba sekali lagi. Kamu pasti bisa!') {
    recordPlay(lv, 'fail', 3);
    render(`<section class="result lose">
      <i class="band b1"></i><i class="band b2 rev"></i>
      <div class="res-hero">${tuti({ mood: 'sad', pose: 'think' })}</div>
      <div class="res-body">
        <h1>${esc(title)}</h1>
        <p class="sub">${esc(text)}</p>
        <div class="recap"><h2>${ic('bulb')} Petunjuk Tuti ${sayBtn(lv.recap.join(' '))}</h2>
          <ol class="steps">${lv.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ol></div>
        <div class="row">
          <button class="btn go" id="retryBtn" type="button">${ic('retry')} Coba lagi</button>
          <button class="btn" id="mapBtn" type="button">${ic('flag')} ${esc(islandOf(lv).name)}</button>
        </div>
      </div>
    </section>`, { screen: 'result', island: lv.island });
    $('#retryBtn').onclick = () => { sfx.click(); startLevel(lv.id); };
    $('#mapBtn').onclick = () => { sfx.click(); showIsland(lv.island); };
    autoSay(`${title} ${text}`);
    $('#retryBtn').focus({ preventScroll: true });
  }

  // Sertifikat: 'full' (semua pulau), 'core' (Jalur Inti), atau id pulau (sertifikat per pulau).
  function showFinal(core = false) { showCert(core ? 'core' : 'full'); }

  function certInfo(kind) {
    if (kind === 'full') return { title: 'Pahlawan Siaga Tsunami', kicker: 'Semua pulau tuntas', icon: 'trophy',
      body: `yang telah menjelajahi ${ISLANDS.length} pulau, menyelesaikan ${LEVELS.length} misi mitigasi bencana tsunami, dan meraih <b>${totalStars()}</b> ${ic('star')}`,
      say: 'Kamu sudah menjelajahi semua pulau. Kamu resmi jadi Pahlawan Siaga Tsunami!' };
    if (kind === 'core') return { title: 'Siaga Tsunami: Jalur Inti', kicker: 'Semua misi Jalur Inti tuntas', icon: 'star',
      body: `yang telah menyelesaikan ${CORE.size} misi inti kesiapsiagaan tsunami: tanda alam, evakuasi, mitigasi, dan informasi resmi`,
      say: 'Kamu sudah menyelesaikan semua misi Jalur Inti. Hebat sekali!' };
    const is = ISLANDS.find(x => x.id === kind);
    const list = levelsOf(kind);
    return { title: `Sertifikat ${is.name}`, kicker: `Pulau ${is.no} tuntas`, island: is,
      body: `yang telah menuntaskan ${list.length} misi di <b>${esc(is.name)}</b> (${esc(is.theme)}) dan meraih <b>${totalStars(list)}</b> dari ${list.length * 3} ${ic('star')}`,
      say: `Kamu sudah menuntaskan semua misi di ${is.name}. Kamu dapat sertifikat ${is.name}!` };
  }

  function showCert(kind = 'full') {
    navMark('cert:' + kind, () => showCert(kind));
    const info = certInfo(kind);
    const name = () => save.name || 'Pahlawan Siaga';
    const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    render(`<div class="doc">
      <div class="doc-head"><h1>Selamat, ini sertifikatmu!</h1></div>
      <div class="cert-page">
      <article class="cert" id="cert">
        <div class="cert-art" aria-hidden="true">${info.island ? art(info.island.art) : ic(info.icon)}</div>
        <h2>${esc(info.title)}</h2>
        <p>diberikan kepada</p>
        <p class="cert-name" id="certName">${esc(name())}</p>
        <p class="cert-body">${info.body}</p>
        ${kind === 'full' ? `<div class="cert-badges">${ISLANDS.filter(is => is.id !== 'final').map(is => `<span>${ic('check')} ${esc(is.name)}</span>`).join('')}</div>` : ''}
        <div class="cert-foot"><p>${esc(date)}</p>${tutiFace('proud')}<p>Tuti si Penyu,<br>Pemandu Nusa Siaga</p></div>
      </article>
      <div class="cert-tools">
        <label class="field" for="nameIn">Nama di sertifikat<input id="nameIn" maxlength="40" placeholder="Nama kamu" value="${esc(save.name)}" autocomplete="off"></label>
        <button class="btn go" id="printBtn" type="button">${ic('print')} Cetak</button>
        <button class="btn" id="mapBtn" type="button">${ic('map')} Peta</button>
      </div></div>
    </div>`, { island: info.island ? info.island.id : '' });
    confetti();
    sfx.win();
    autoSay(SAY.cert(name(), info.say));
    const inp = $('#nameIn');
    inp.addEventListener('input', () => {
      save.name = inp.value.trim();
      $('#certName').textContent = name();
      persist();
      updateHeader();
    });
    $('#printBtn').onclick = () => window.print();
    $('#mapBtn').onclick = () => { sfx.click(); showMap(); };
  }

  // Hadiahku: medali dan sertifikat, satu per pulau, ditambah Jalur Inti dan Pahlawan Siaga.
  function showRewards() {
    if (needAccount() || !store.current) { askAccount(); return; }
    navMark('rewards', showRewards);
    const card = (kind, name, picture, got, progress, islandId = '') => `<li><button class="cert-stamp tap ${got ? 'got' : ''}" data-cert="${kind}" ${islandId ? `data-island="${islandId}"` : ''} type="button"
        aria-label="${esc(name)}: ${got ? 'sudah didapat, buka sertifikat' : progress}">
      ${got ? `<span class="cs-medal" aria-hidden="true">${ic('medal')}</span>` : ''}<span class="cs-art" aria-hidden="true">${picture}</span>
      <b>${esc(name)}</b><small>${got ? 'Buka sertifikat' : `${ic('lock')} ${progress}`}</small></button></li>`;
    const items = [
      card('full', 'Pahlawan Siaga', ic('trophy'), allDone(), `${LEVELS.filter(lv => starsOf(lv) > 0).length} dari ${LEVELS.length} misi`),
      card('core', 'Jalur Inti', ic('star'), coreDone(), `${coreCount()} dari ${CORE.size} misi Inti`),
      ...ISLANDS.map(is => {
        const list = levelsOf(is.id);
        return card(is.id, is.name, art(is.art), islandDone(is.id), `${list.filter(lv => starsOf(lv) > 0).length} dari ${list.length} misi`, is.id);
      })
    ];
    const count = ISLANDS.filter(is => islandDone(is.id)).length + (coreDone() ? 1 : 0) + (allDone() ? 1 : 0);
    render(`<div class="doc">
      <div class="doc-head"><h1>Hadiahku</h1>
        <p>${totalStars()} dari ${MAX_STARS} bintang, ${count} dari ${items.length} sertifikat. Tuntaskan semua misi di satu pulau untuk mendapat medali dan sertifikatnya.</p></div>
      <ul class="trophies">${items.join('')}</ul>
    </div>`);
    $$('.cert-stamp').forEach(b => b.addEventListener('click', () => {
      const kind = b.dataset.cert;
      if (certReady(kind)) { sfx.click(); showCert(kind); return; }
      showFeedback({ good: false, title: 'Sertifikat belum didapat', text: kind === 'full' ? 'Tuntaskan semua misi di semua pulau dulu.'
        : kind === 'core' ? `Tuntaskan semua misi Inti dulu. Sekarang ${coreCount()} dari ${CORE.size}.`
        : `Tuntaskan semua misi di ${ISLANDS.find(x => x.id === kind).name} dulu.` });
    }));
  }
  function certReady(kind) {
    return kind === 'full' ? allDone() : kind === 'core' ? coreDone() : islandDone(kind);
  }

  /* ================= Mesin "pasangkan": nama di kiri, penjelasan di kanan ================= */

  function playMatch(lv, pairs, opts) {
    const left = shuffle(pairs.map((p, k) => Object.assign({ k }, p)));
    const right = shuffle(pairs.map((p, k) => Object.assign({ k }, p)));
    const joined = [];
    let selL = null, selR = null, over = false;
    guideTask(lv, opts.hint);
    setProgress(0, pairs.length);
    $('#stage').innerHTML = `
      <div class="match">
        <div class="match-col">${left.map(p => `<button class="match-card m-left tap" data-k="${p.k}" type="button">${ic(p.ic)}<b>${esc(p.name)}</b></button>`).join('')}</div>
        <svg class="ropes" id="ropes" aria-hidden="true"></svg>
        <div class="match-col">${right.map(p => `<button class="match-card m-right tap" data-k="${p.k}" type="button"><span>${esc(p.fn)}</span></button>`).join('')}</div>
      </div>`;

    // Tali yang menyambung dua kartu yang cocok.
    function drawRopes() {
      const box = $('#ropes').getBoundingClientRect(), w = box.width;
      const mid = el => { const r = el.getBoundingClientRect(); return Math.round(r.top + r.height / 2 - box.top); };
      $('#ropes').innerHTML = joined.map(([a, b]) => {
        const d = `M0 ${mid(a)} C${w * .55} ${mid(a)} ${w * .45} ${mid(b)} ${w} ${mid(b)}`;
        return `<path d="${d}"/><path class="twist" d="${d}"/>`;
      }).join('');
    }
    window.addEventListener('resize', drawRopes);
    onCleanup(() => window.removeEventListener('resize', drawRopes));

    function check() {
      if (!selL || !selR) return;
      const a = selL, b = selR;
      selL = selR = null;
      a.classList.remove('sel');
      b.classList.remove('sel');
      const p = pairs[Number(a.dataset.k)];
      if (a.dataset.k === b.dataset.k) {
        joined.push([a, b]);
        [a, b].forEach(el => {
          el.classList.add('yes');
          el.disabled = true;
          el.insertAdjacentHTML('beforeend', `<i class="pair-n" aria-hidden="true">${joined.length}</i>`);
        });
        drawRopes();
        setProgress(joined.length, pairs.length);
        sfx.good();
        showFeedback({ good: true, title: `${p.name}: cocok!`, text: p.fn });
        if (joined.length === pairs.length) { over = true; endMission(lv, true); }
      } else {
        [a, b].forEach(el => fx(el, 'shake'));
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: 'Belum cocok', text: `${opts.wrong} ${p.name.toLowerCase()}: ${p.fn.charAt(0).toLowerCase()}${p.fn.slice(1)}` });
        if (lives <= 0) { over = true; endMission(lv, false); }
      }
    }

    $$('.match-card').forEach(btn => btn.addEventListener('click', () => {
      if (over || btn.disabled) return;
      const isLeft = btn.classList.contains('m-left');
      const cur = isLeft ? selL : selR;
      if (cur) cur.classList.remove('sel');
      const pick = cur === btn ? null : btn;
      if (pick) pick.classList.add('sel');
      if (isLeft) selL = pick; else selR = pick;
      sfx.click();
      if (pick) autoSay(pick.textContent.trim());
      check();
    }));
  }

  /* ================= Pulau Benteng: tanam sabuk mangrove ================= */

  function playMangrove(lv) {
    const COLS = 8;
    const ROWS = ['deep', 'deep', 'mud', 'mud', 'village'];
    const ZONE = {
      deep: { label: 'Laut dalam', why: 'Laut dalam terlalu dalam. Bibit mangrove tidak bisa tumbuh di sini.' },
      mud: { label: 'Pesisir berlumpur' },
      village: { label: 'Permukiman', why: 'Mangrove tumbuh di pesisir berlumpur yang terkena pasang-surut, bukan di permukiman.' }
    };
    const covered = new Array(COLS).fill(false);
    let over = false, planted = 0;
    setProgress(0, COLS);
    $('#stage').innerHTML = `
      <div class="mangrove">
        <div class="board" id="mgrid" style="--cols:${COLS};--rows:${ROWS.length}">
          ${ROWS.map((z, r) => Array.from({ length: COLS }, (_, c) => {
            const deco = z === 'village' && c % 2 === 0 ? ic('house') : z === 'deep' && r === 0 && c % 3 === 1 ? ic('wave') : '';
            return `<button class="tile mtile m-${z}" data-r="${r}" data-c="${c}" type="button" aria-label="${ZONE[z].label}, kolom ${c + 1}">${deco}</button>`;
          }).join('')).join('')}
          <div class="wave-sweep" aria-hidden="true"></div>
        </div>
        <div class="belt" style="--cols:${COLS}" aria-hidden="true">${covered.map((_, c) => `<i class="belt-dot" data-c="${c}"></i>`).join('')}</div>
        <p class="stage-count">Sabuk mangrove: <b id="beltN">0</b> dari ${COLS} kolom</p>
        <ul class="legend"><li><i class="sw m-deep"></i>Laut dalam</li><li><i class="sw m-mud"></i>Pesisir berlumpur (pasang-surut)</li><li><i class="sw m-village"></i>Permukiman</li></ul>
      </div>`;

    $$('.mtile').forEach(t => t.addEventListener('click', () => {
      if (over || t.classList.contains('planted')) return;
      const z = ROWS[Number(t.dataset.r)];
      const c = Number(t.dataset.c);
      if (z !== 'mud') {
        fx(t, 'hit');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: 'Bukan tempat yang tepat', text: ZONE[z].why });
        if (lives <= 0) { over = true; endMission(lv, false); }
        return;
      }
      t.classList.add('planted');
      t.innerHTML = ic('mangrove');
      planted++;
      sfx.good();
      if (!covered[c]) {
        covered[c] = true;
        $(`.belt-dot[data-c="${c}"]`).classList.add('on');
      }
      const n = covered.filter(Boolean).length;
      $('#beltN').textContent = n;
      setProgress(n, COLS);
      if (n === COLS) {
        over = true;
        showFeedback({ good: true, title: 'Sabuk mangrove terbentuk!', text: 'Sekarang kita uji dengan gelombang...' });
        later(() => $('#mgrid').classList.add('testing'), 900);
        later(() => {
          showFeedback({ good: true, title: 'Gelombang melemah!', text: 'Akar mangrove meredam sebagian energi gelombang sebelum mencapai permukiman.' });
          endMission(lv, true);
        }, 2900);
      } else if (planted === 1) {
        showFeedback({ good: true, title: 'Tumbuh dengan baik!', text: 'Mangrove cocok di pesisir berlumpur. Isi setiap kolom supaya sabuknya tidak berlubang.' });
      } else guideCalm(lv);
    }));
  }

  /* ================= Pulau Benteng: susun benteng pantai ================= */

  function playBuilder(lv) {
    const pieces = shuffle(BUILD_SLOTS.map(s => s.piece));
    let selected = null, placed = 0, over = false;
    guideTask(lv, 'Dari kiri ke kanan: laut lepas sampai desa. Pilih bangunan, lalu ketuk lokasinya.');
    setProgress(0, BUILD_SLOTS.length);
    $('#stage').innerHTML = `
      <div class="builder">
        <div class="coast" id="coast">
          ${BUILD_SLOTS.map(s => `<button class="coast-col ${s.cls}" data-slot="${s.id}" type="button" aria-label="Lokasi: ${esc(s.label)}">
            <span class="slot-box" aria-hidden="true">?</span><span class="coast-label">${esc(s.label).replace('berlumpur', 'ber&shy;lumpur')}</span></button>`).join('')}
          <div class="coast-wave" aria-hidden="true">${ic('wave')}</div>
        </div>
        <div class="wave-meter" id="waveMeter" hidden><span>Kekuatan gelombang</span><span class="bar"><i id="wpow"></i></span></div>
        <div class="tray" id="tray">${pieces.map(p => `<button class="piece tap" data-piece="${p}" type="button">${ic(p)}<span>${esc(BUILD_PIECES[p].name)}</span></button>`).join('')}</div>
        <button class="btn big go" id="testBtn" type="button" hidden>${ic('wave')} Uji gelombang</button>
      </div>`;

    const coast = $('#coast');
    function select(b) {
      if (over || (b && b.disabled)) return;
      $$('.piece').forEach(x => x.classList.toggle('sel', x === b));
      selected = b;
      coast.classList.toggle('choosing', !!b);
    }
    function place(col) {
      if (over || col.classList.contains('filled')) return;
      if (!selected) {
        showFeedback({ good: false, title: 'Pilih bangunan dulu', text: 'Ketuk salah satu bangunan di bawah, lalu ketuk lokasinya.' });
        return;
      }
      const p = selected.dataset.piece;
      if (BUILD_SLOTS.find(s => s.id === col.dataset.slot).piece === p) {
        col.classList.add('filled');
        $('.slot-box', col).innerHTML = ic(p);
        selected.disabled = true;
        selected.classList.add('used');
        select(null);
        placed++;
        setProgress(placed, BUILD_SLOTS.length);
        sfx.good();
        showFeedback({ good: true, title: `${BUILD_PIECES[p].name} terpasang!`, text: BUILD_PIECES[p].hint });
        if (placed === BUILD_SLOTS.length) {
          $('#tray').hidden = true;
          $('#testBtn').hidden = false;
          $('#testBtn').focus({ preventScroll: true });
        }
      } else {
        fx(col, 'hit');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: 'Lokasinya kurang tepat', text: BUILD_PIECES[p].hint });
        if (lives <= 0) { over = true; endMission(lv, false); }
      }
    }
    $$('.piece').forEach(b => draggable(b, {
      targets: () => $$('.coast-col:not(.filled)'),
      onTap: () => { sfx.click(); select(selected === b ? null : b); },
      onDrop: col => { select(b); place(col); }
    }));
    $$('.coast-col').forEach(col => col.addEventListener('click', () => place(col)));

    // Simulasi sederhana: gelombang melemah setiap melewati lapisan pertahanan.
    $('#testBtn').addEventListener('click', () => {
      if (over) return;
      over = true;
      $('#testBtn').hidden = true;
      $('#waveMeter').hidden = false;
      const power = [100, 62, 42, 28, 28, 28];
      const cols = $$('.coast-col');
      const pw = $('#wpow');
      pw.style.width = '100%';
      coast.classList.add('testing');
      const STEP = 1700;
      BUILD_SLOTS.forEach((s, i) => later(() => {
        cols.forEach(c => c.classList.toggle('active', c === cols[i]));
        coast.style.setProperty('--wx', i);
        coast.style.setProperty('--ws', (0.45 + 0.55 * power[i + 1] / 100).toFixed(2));
        pw.style.width = power[i + 1] + '%';
        guideSay({ title: BUILD_PIECES[s.piece].name, text: BUILD_PIECES[s.piece].test });
        sfx.click();
      }, 500 + i * STEP));
      later(() => {
        cols.forEach(c => c.classList.remove('active'));
        coast.classList.remove('testing');
        showFeedback({ good: true, title: 'Desa terlindungi!', text: 'Pertahanan berlapis melemahkan gelombang, dan warga punya tempat berlindung yang tinggi.' });
        endMission(lv, true);
      }, 500 + BUILD_SLOTS.length * STEP);
    });
  }

  /* ================= Pulau Siaga Warga: susun urutan ================= */

  function playSequence(lv, steps, seconds) {
    seconds = seconds && !save.relaxed ? seconds + 15 : 0;
    const cards = shuffle(steps.map((s, k) => Object.assign({ k }, s)));
    let next = 0, over = false, stopTimer = () => {};
    guideTask(lv, 'Ketuk kartunya berurutan, mulai dari nomor 1.');
    setProgress(0, steps.length);
    $('#stage').innerHTML = `
      <div class="seq" style="--n:${steps.length}">
        <ol class="seq-slots">${steps.map((_, i) => `<li class="seq-slot ${i ? '' : 'next'}"><span class="seq-n">${i + 1}</span><span class="seq-fill"></span></li>`).join('')}</ol>
        <div class="seq-pool">${cards.map(c => `<button class="seq-card tap" data-k="${c.k}" type="button">${ic(c.ic)}<span>${esc(c.text)}</span></button>`).join('')}</div>
      </div>`;
    const slots = $$('.seq-slot');

    $$('.seq-card').forEach(b => b.addEventListener('click', () => {
      if (over || b.disabled) return;
      const k = Number(b.dataset.k);
      if (k === next) {
        b.disabled = true;
        b.classList.add('used');
        $('.seq-fill', slots[next]).innerHTML = `${ic(steps[k].ic)}<span>${esc(steps[k].text)}</span>`;
        slots[next].className = 'seq-slot filled';
        next++;
        setProgress(next, steps.length);
        sfx.good();
        if (next === steps.length) {
          over = true;
          stopTimer();
          $('.seq').classList.add('done');
          showFeedback({ good: true, title: 'Urutannya tepat!', text: 'Kamu menyusun semua langkah dengan benar.' });
          endMission(lv, true);
        } else {
          slots[next].classList.add('next');
          guideSay({ kind: 'good', title: `Langkah ${next} tepat!`, text: `Sekarang cari langkah nomor ${next + 1}.` });
        }
      } else {
        fx(b, 'shake');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: 'Belum tepat', text: steps[next].hint });
        if (lives <= 0) { over = true; stopTimer(); endMission(lv, false); }
      }
    }));

    if (seconds) stopTimer = countdown(seconds, () => {
      if (over) return;
      over = true;
      sfx.bad();
      failLevel(lv, 'Waktu habis!', 'Saat latihan, langkah evakuasi harus cepat dan tertib. Coba lagi!');
    });
  }

  /* ================= Mesin "pilah": satu kartu, dua pilihan ================= */

  function playSort(lv, list, cfg) {
    const items = shuffle(list);
    let i = 0, over = false;
    guideTask(lv, `Baca kartunya, lalu ketuk atau seret ke ${cfg.left.label} atau ${cfg.right.label}.`);
    setProgress(0, items.length);
    const bin = s => `<button class="bin ${s.cls} sort-btn" data-zone="${s.key}" type="button">
        ${ic(s.ic)}<b>${esc(s.label)}</b><small>${esc(s.sub)}</small><span class="bin-pile" data-pile="${s.key}"></span></button>`;
    $('#stage').innerHTML = `
      <div class="sort">
        ${bin(cfg.left)}
        <div class="sort-mid"><p class="stage-count" id="sortCount"></p>
          <div class="sort-card tap ${cfg.statement ? 'statement' : ''}" id="sortCard" aria-live="polite"></div></div>
        ${bin(cfg.right)}
      </div>`;
    const card = $('#sortCard');
    // Penjelasan kartu Benar/Salah berawalan "Benar!" atau "Salah.", yang membingungkan bila didahului "Tepat!".
    const reason = it => {
      const m = /^(Benar|Salah)[!.] (.+)$/.exec(it.why);
      return m ? { text: `Pernyataan ini ${m[1].toLowerCase()}. ${m[2]}`, say: m[2] } : { text: it.why };
    };

    function showCard() {
      const it = items[i];
      $('#sortCount').textContent = `${cfg.unit} ${i + 1} dari ${items.length}`;
      card.innerHTML = `${ic(it.ic)}<b>${esc(it.label)}</b>`;
      autoSay(it.label, true);
      fx(card, 'deal');
    }
    function choose(key) {
      if (over) return;
      const it = items[i];
      if (key === it.zone) {
        sfx.good();
        $(`[data-pile="${key}"]`).insertAdjacentHTML('beforeend',
          `<span class="pile-item" title="${esc(it.label)}">${ic(it.ic)}<small>${esc(it.short || it.label)}</small></span>`);
        fx($(`.bin[data-zone="${key}"]`), 'gulp');
        showFeedback({ good: true, title: 'Tepat!', ...reason(it) });
        i++;
        setProgress(i, items.length);
        if (i === items.length) { over = true; card.innerHTML = ic('check', 'done'); endMission(lv, true); }
        else showCard();
      } else {
        sfx.bad();
        setLives(lives - 1);
        fx(card, 'shake');
        showFeedback({ good: false, title: 'Kurang tepat', ...reason(it) });
        if (lives <= 0) { over = true; endMission(lv, false); }
      }
    }
    $$('.sort-btn').forEach(b => b.addEventListener('click', () => choose(b.dataset.zone)));
    draggable(card, { targets: () => (over ? [] : $$('.bin')), onDrop: b => choose(b.dataset.zone) });
    const onKey = e => {
      if (paused()) return;
      if (e.code === 'ArrowLeft') { e.preventDefault(); choose(cfg.left.key); }
      if (e.code === 'ArrowRight') { e.preventDefault(); choose(cfg.right.key); }
    };
    window.addEventListener('keydown', onKey);
    onCleanup(() => window.removeEventListener('keydown', onKey));
    showCard();
  }


  /* ================= Mesin simulasi (Pulau Simulasi dan lab gempa di Pulau Ilmu) ================= */

  // Simulasi umum: pemain mengatur kontrol, menjalankan simulasi, lalu melihat animasi, perhitungan, dan alasannya.
  // cfg: scene() → SVG, controls[], init{}, paint(svg, st) untuk pratinjau, compute(st) → hasil, goals[], run [label, ikon].
  // Hasil compute: { tsunami, danger, title, h (tinggi gelombang 0–1,8), cls[], rows: [[ok, label, teks]] }.
  function playSim(lv, cfg) {
    const st = Object.assign({}, cfg.init);
    let goal = 0, busy = false, over = false;
    const ctl = c => c.type === 'seg'
      ? `<div class="lab-ctl"><span class="lab-lbl">${esc(c.label)}</span>
          <div class="seg ${c.options.length > 2 || c.options.some(o => o[1].length > 14) ? 'stack' : ''}" role="group" aria-label="${esc(c.label)}">${c.options.map(([v, t, i]) =>
            `<button type="button" data-k="${c.key}" data-v="${v}">${i ? ic(i) : ''} ${esc(t)}</button>`).join('')}</div></div>`
      : `<label class="lab-ctl"><span class="lab-lbl">${esc(c.label)}: <b data-out="${c.key}"></b></span>
          <input type="range" data-k="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${st[c.key]}">
          <span class="lab-scale" aria-hidden="true"><span>${esc(c.fmt(c.min))}</span><span>${esc(c.fmt(c.max))}</span></span></label>`;
    $('#stage').innerHTML = `
      <div class="sim">
        <div class="sim-scene" id="simScene">${cfg.scene()}<p class="lab-result" id="simResult" aria-live="polite"></p></div>
        <div class="lab-panel n${cfg.controls.length}" id="simPanel">${cfg.controls.map(ctl).join('')}
          <div class="lab-run"><button class="btn big go" id="simBtn" type="button">${ic(cfg.run[1])} ${esc(cfg.run[0])}</button></div></div>
        <ul class="lab-checks" id="simChecks" hidden></ul>
      </div>`;
    const scene = $('#simScene');
    const svgEl = scene.querySelector('svg');

    function sync() {
      cfg.controls.forEach(c => {
        if (c.type === 'seg') return;
        $(`[data-out="${c.key}"]`).textContent = c.fmt(st[c.key]);
      });
      $$('.sim .seg button').forEach(b => b.setAttribute('aria-pressed', String(String(st[b.dataset.k]) === b.dataset.v)));
      if (cfg.paint) cfg.paint(svgEl, st);
    }
    // Tahap mengatur: Tuti menyebutkan tantangan, kontrol terlihat. Tahap membaca hasil: alasannya menggantikan kontrol.
    function setup(hint = '') {
      scene.className = 'sim-scene';
      $('#simResult').className = 'lab-result';
      $('#simChecks').hidden = true;
      $('#simPanel').hidden = false;
      $('#simBtn').disabled = false;
      busy = false;
      guideSay({ title: `Tantangan ${goal + 1} dari ${cfg.goals.length}`, text: cfg.goals[goal].text });
      showTip(hint);
      setProgress(goal, cfg.goals.length);
    }
    $$('.sim .seg button').forEach(b => b.addEventListener('click', () => {
      if (busy || over) return;
      const c = cfg.controls.find(x => x.key === b.dataset.k);
      st[c.key] = c.num ? Number(b.dataset.v) : b.dataset.v;
      sfx.click();
      sync();
    }));
    $$('.sim input[type="range"]').forEach(inp => inp.addEventListener('input', () => {
      if (busy || over) { inp.value = st[inp.dataset.k]; return; }
      st[inp.dataset.k] = Number(inp.value);
      sync();
    }));

    $('#simBtn').addEventListener('click', () => {
      if (busy || over) return;
      busy = true;
      const r = cfg.compute(Object.assign({}, st));
      scene.className = 'sim-scene';
      scene.style.setProperty('--h', String(r.h || 0));
      if (r.vars) Object.entries(r.vars).forEach(([k, v]) => scene.style.setProperty(k, v));
      void scene.offsetWidth;
      scene.classList.add('run', ...(r.cls || []));
      if (r.tsunami) scene.classList.add('tsunami');
      $('#simBtn').disabled = true;
      sfx.click();
      later(() => {
        $('#simResult').textContent = r.title;
        $('#simResult').className = 'lab-result ' + (r.danger ? 'yes' : 'no');
        const rows = r.rows.concat([[null, 'Catatan', 'angka di simulasi ini perkiraan untuk belajar, bukan data peringatan resmi. Peringatan sungguhan datang dari BMKG']]);
        $('#simChecks').innerHTML = rows.map(([ok, label, txt]) =>
          `<li class="${ok === null ? 'info' : ok ? 'ok' : 'no'}">${ic(ok === null ? 'bulb' : ok ? 'check' : 'cross')}<span><b>${esc(label)}:</b> ${esc(txt)}</span></li>`).join('');
        $('#simChecks').hidden = false;
        $('#simPanel').hidden = true;
        showTip('');
        const g = cfg.goals[goal];
        if (g.check(r, st)) {
          sfx.good();
          goal++;
          setProgress(goal, cfg.goals.length);
          if (goal === cfg.goals.length) {
            over = true;
            showFeedback({ good: true, title: 'Semua tantangan selesai!', text: cfg.doneText });
            endMission(lv, true);
          } else {
            showFeedback({ good: true, title: 'Tantangan berhasil!', text: g.why || cfg.why || 'Baca hasil perhitungan di bawah, lalu lanjut ke tantangan berikutnya.', sayPrefix: r.title,
              nextLabel: 'Tantangan berikutnya', next: () => setup() });
          }
        } else {
          setLives(lives - 1);
          showFeedback({ good: false, title: 'Belum sesuai tantangan', text: g.hint, sayPrefix: r.title,
            nextLabel: 'Atur lagi', nextIcon: 'retry', next: () => setup(g.hint) });
          if (lives <= 0) { over = true; endMission(lv, false); }
        }
      }, cfg.wait || 2600);
    });

    sync();
    setup();
  }

  /* ----- Potongan gambar penampang untuk simulasi (600×260, permukaan laut di y = 70) ----- */

  const SIM_SKY = '<rect x="0" y="0" width="600" height="260" fill="#cdeff2"/>';
  const SIM_SEA = '<rect x="0" y="70" width="460" height="200" fill="#2595c2"/>';
  const SIM_SURFACE = '<path d="M0 70 H452" stroke="#fff" stroke-width="3"/>';
  const SIM_COAST = `<path d="M430 280 L452 70 H620 V280 Z" fill="#c9965f" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M452 70 H620 V84 H449 Z" fill="#7cd35a" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="476" y="50" width="22" height="20" fill="#fffaf0" stroke="#23263a" stroke-width="3"/><path d="M472 52 L487 38 L502 52 Z" fill="#ff6b6b" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="536" y="50" width="22" height="20" fill="#fffaf0" stroke="#23263a" stroke-width="3"/><path d="M532 52 L547 38 L562 52 Z" fill="#ffc93c" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>`;
  // Punuk gelombang berpusat di x = 0; CSS menggesernya dari --sx ke pantai dan menskalakan tingginya dengan --h.
  const simWave = sx => `<g class="sim-wave" style="--sx:${sx}px"><path d="M-70 70 C-36 70 -24 34 0 34 C24 34 36 70 70 70 Z" fill="#126b98" stroke="#23263a" stroke-width="3"/>
    <path d="M-14 40 C-6 36 4 36 12 40" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const simLabels = (bed = 'DASAR LAUT', y = 228, x = 24, side = 'start') => `<g font-size="15" font-weight="700" fill="#fff"><text x="24" y="100">LAUT</text><text x="${x}" y="${y}" text-anchor="${side}">${bed}</text></g>
    <text x="530" y="150" font-size="15" font-weight="700" fill="#23263a" text-anchor="middle">DARAT</text>`;
  const sizeName = { kecil: 'kecil', sedang: 'sedang', besar: 'besar' };
  const SIZE_H = { kecil: .55, sedang: .9, besar: 1.35 };
  const fmt1 = n => n.toFixed(1).replace('.', ',');
  const fmtInt = n => Math.round(n).toLocaleString('id-ID');

  /* ----- 1. Gempa tektonik ----- */
  const SIM_QUAKE = {
    run: ['Picu gempa!', 'tectonic'],
    init: { sea: 'sea', move: 'up', mag: 7.2, depth: 30 },
    controls: [
      { type: 'seg', key: 'sea', label: 'Lokasi pusat gempa', options: [['sea', 'Di laut', 'wave'], ['land', 'Di darat', 'house']] },
      { type: 'seg', key: 'move', label: 'Gerakan lempeng', options: [['up', 'Naik-turun', 'arrow-up'], ['side', 'Mendatar', 'arrow-right']] },
      { type: 'range', key: 'mag', label: 'Magnitudo', min: 5, max: 9.5, step: 0.1, fmt: fmt1 },
      { type: 'range', key: 'depth', label: 'Kedalaman pusat gempa', min: 10, max: 300, step: 10, fmt: v => `${v} km` }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Penampang laut dengan dua lempeng dasar laut">
      ${SIM_SKY}${SIM_SEA}${simWave(232)}${SIM_SURFACE}
      <g class="plate-a"><rect x="-20" y="190" width="262" height="90" fill="#b07a4f" stroke="#23263a" stroke-width="3"/></g>
      <g class="plate-b"><path d="M232 190 H436 L430 280 H232 Z" fill="#c9965f" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/></g>
      ${SIM_COAST}
      <g id="simEpi"><circle class="lab-ring" r="14" fill="none" stroke="#ff6b6b" stroke-width="3"/><circle class="lab-ring r2" r="14" fill="none" stroke="#ff6b6b" stroke-width="3"/>
        <path d="M0 -11 L3.2 -3.5 L11 -3.4 L5 1.8 L7 9.6 L0 5.2 L-7 9.6 L-5 1.8 L-11 -3.4 L-3.2 -3.5 Z" fill="#ffc93c" stroke="#23263a" stroke-width="2.5" stroke-linejoin="round"/></g>
      ${simLabels()}</svg>`,
    paint: (svg, st) => {
      const x = st.sea === 'sea' ? 232 : 530;
      const y = st.sea === 'sea' ? 196 + (st.depth - 10) / 290 * 58 : 96 + (st.depth - 10) / 290 * 150;
      svg.querySelector('#simEpi').setAttribute('transform', `translate(${x} ${Math.round(y)})`);
    },
    compute: st => {
      const sea = st.sea === 'sea', up = st.move === 'up';
      const tsunami = sea && up && st.mag > 7 && st.depth < 70;
      const size = !tsunami ? '' : st.mag >= 8.5 ? 'besar' : st.mag >= 7.8 ? 'sedang' : 'kecil';
      return {
        tsunami, danger: tsunami, size, h: SIZE_H[size] || 0, cls: ['shake', up ? 'lift' : 'slide'],
        title: tsunami ? `Tsunami ${sizeName[size]} terbentuk!` : sea && !up && st.mag > 7 && st.depth < 70 ? 'Tsunami kecil kemungkinannya, tetap evakuasi!' : 'Tidak terjadi tsunami.',
        rows: [
          [sea, 'Lokasi', sea ? 'di laut, air laut bisa terdorong' : 'di darat, air laut tidak terdorong'],
          [st.mag > 7, `Magnitudo ${fmt1(st.mag)}`, st.mag > 7 ? 'cukup kuat (lebih dari 7,0)' : 'kurang kuat (7,0 atau kurang)'],
          [st.depth < 70, `Kedalaman ${st.depth} km`, st.depth < 70 ? 'dangkal (kurang dari 70 km)' : 'terlalu dalam (70 km atau lebih)'],
          [up, 'Gerakan', up ? 'naik-turun, mendorong kolom air' : 'mendatar, biasanya air tidak banyak terdorong. Tetapi ingat Palu 2018: gempa geser tetap bisa memicu tsunami lewat longsor bawah laut'],
          [null, 'Perkiraan ukuran', tsunami ? `tsunami ${size}: makin besar magnitudonya, makin banyak air yang terdorong`
            : sea && !up && st.mag > 7 && st.depth < 70 ? 'kemungkinannya kecil, tetapi gempa kuat di pantai tetap berarti langsung evakuasi' : 'tidak ada gelombang tsunami']
        ]
      };
    },
    goals: [
      { text: 'Buat tsunami BESAR seperti Aceh 2004 (magnitudo 8,5 atau lebih).', check: r => r.tsunami && r.size === 'besar',
        hint: 'Pusat gempa di laut, dangkal (kurang dari 70 km), gerakan naik-turun, dan magnitudo 8,5 atau lebih.' },
      { text: 'Buat tsunami KECIL: semua syarat terpenuhi, tetapi magnitudo di bawah 7,8.', check: r => r.tsunami && r.size === 'kecil',
        hint: 'Tetap di laut, dangkal, dan naik-turun. Atur magnitudo di antara 7,1 dan 7,7.' },
      { text: 'Buat gempa sangat kuat (8,5 atau lebih) di darat. Apakah memicu tsunami?', check: (r, st) => st.sea === 'land' && st.mag >= 8.5 && !r.tsunami,
        hint: 'Pilih lokasi di darat dan naikkan magnitudo sampai 8,5 atau lebih.' }
    ],
    doneText: 'Gempa tektonik memicu tsunami jika terjadi di laut, dangkal, kuat, dan menggeser dasar laut naik-turun.'
  };

  // Lab di Pulau Ilmu memakai alat yang sama; tantangannya tentang syarat gempa pemicu tsunami.
  const SIM_LAB = Object.assign({}, SIM_QUAKE, {
    init: { sea: 'sea', move: 'up', mag: 6.5, depth: 120 },
    compute: st => {
      const q = SIM_QUAKE.compute(st);
      return Object.assign(q, {
        sea: st.sea === 'sea', vertical: st.move === 'up', mag: st.mag, depth: st.depth, h: q.tsunami ? 1 : 0,
        title: q.tsunami ? 'Tsunami terbentuk!' : 'Tidak terjadi tsunami.', rows: q.rows.slice(0, 4)
      });
    },
    goals: LAB_GOALS,
    why: 'Lihat daftar di bawah untuk tahu alasannya, lalu lanjut ke tantangan berikutnya.',
    doneText: 'Kamu sudah memahami syarat gempa yang bisa memicu tsunami.'
  });

  /* ----- 2. Letusan gunung api ----- */
  const VOLC_NAMES = ['', 'sangat kecil', 'kecil', 'sedang', 'besar', 'dahsyat'];
  const SIM_VOLCANO = {
    run: ['Letuskan gunung!', 'volcano'],
    init: { loc: 'sea', power: 3, event: 'erupt' },
    controls: [
      { type: 'seg', key: 'loc', label: 'Lokasi gunung api', options: [['sea', 'Di laut', 'wave'], ['land', 'Di daratan', 'mountain']] },
      { type: 'seg', key: 'event', label: 'Yang terjadi', options: [['erupt', 'Hanya meletus', 'volcano'], ['collapse', 'Tubuh gunung longsor ke laut', 'landslide']] },
      { type: 'range', key: 'power', label: 'Kekuatan letusan', min: 1, max: 5, step: 1, fmt: v => VOLC_NAMES[v] }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Penampang laut dengan gunung api di laut dan di daratan">
      ${SIM_SKY}${SIM_SEA}${simWave(200)}
      <rect x="-10" y="210" width="450" height="60" fill="#b07a4f" stroke="#23263a" stroke-width="3"/>
      <g id="volcSea">
        <path d="M110 212 L178 46 H222 L290 212 Z" fill="#8a6a5a" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M178 46 C184 56 192 52 200 60 C208 52 216 56 222 46 Z" fill="#ff8a3d" stroke="#23263a" stroke-width="2.5" stroke-linejoin="round"/>
        <g class="sim-chunk"><path d="M222 46 L290 212 H250 L216 90 Z" fill="#9c7a68" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/></g>
        <g class="sim-plume" style="--px:200px;--py:40px"><circle cx="200" cy="30" r="12" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/><circle cx="186" cy="16" r="10" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/><circle cx="214" cy="12" r="11" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/></g>
      </g>
      ${SIM_SURFACE}${SIM_COAST}
      <g id="volcLand">
        <path d="M486 84 L520 30 H540 L574 84 Z" fill="#8a6a5a" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M520 30 C524 36 528 34 530 40 C532 34 536 36 540 30 Z" fill="#ff8a3d" stroke="#23263a" stroke-width="2.5" stroke-linejoin="round"/>
        <g class="sim-plume" style="--px:530px;--py:24px"><circle cx="530" cy="16" r="9" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/><circle cx="518" cy="6" r="8" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/><circle cx="542" cy="4" r="8" fill="#c9ccd8" stroke="#23263a" stroke-width="2.5"/></g>
      </g>
      ${simLabels('DASAR LAUT', 240)}</svg>`,
    paint: (svg, st) => {
      svg.querySelector('#volcSea').style.display = st.loc === 'sea' ? '' : 'none';
      svg.querySelector('#volcLand').style.display = st.loc === 'land' ? '' : 'none';
      svg.querySelectorAll('.sim-plume').forEach(p => p.style.setProperty('--p', String(.5 + st.power * .25)));
    },
    compute: st => {
      const sea = st.loc === 'sea', big = st.power >= 5, collapse = st.event === 'collapse';
      const tsunami = sea && (big || collapse);
      const size = !tsunami ? '' : big && collapse ? 'besar' : 'sedang';
      return {
        tsunami, danger: tsunami, size, h: SIZE_H[size] || 0, cls: ['erupt', collapse && sea ? 'collapse' : ''].filter(Boolean),
        title: tsunami ? `Tsunami ${size} terbentuk!` : 'Tidak terjadi tsunami.',
        rows: [
          [sea, 'Lokasi', sea ? 'gunung api di laut, letusan dan longsoran bisa mendorong air' : 'gunung api di daratan, material tidak masuk ke laut'],
          [big, `Letusan ${VOLC_NAMES[st.power]}`, big ? 'letusan dahsyat dan runtuhnya kaldera bisa mendesak massa air' : 'letusannya tidak cukup kuat untuk mendesak massa air'],
          [collapse, 'Longsoran', collapse ? 'sebagian tubuh gunung longsor dan menghantam air' : 'tidak ada bagian gunung yang longsor'],
          [null, 'Contoh nyata', 'Krakatau 1883 (letusan dahsyat) dan Anak Krakatau 2018 (longsoran tubuh gunung)']
        ]
      };
    },
    goals: [
      { text: 'Tiru Krakatau 1883: gunung api di laut, letusan dahsyat, dan tubuh gunung runtuh ke laut.', check: (r, st) => r.tsunami && st.power === 5 && st.event === 'collapse',
        hint: 'Pilih Di laut, Tubuh gunung longsor ke laut, dan geser kekuatan letusan sampai dahsyat.' },
      { text: 'Tiru Anak Krakatau 2018: letusannya TIDAK dahsyat, tetapi tubuh gunung longsor ke laut.', check: (r, st) => r.tsunami && st.power < 5 && st.event === 'collapse',
        hint: 'Tetap di laut dan pilih longsor ke laut, lalu turunkan kekuatan letusan di bawah dahsyat.' },
      { text: 'Buat letusan dahsyat yang TIDAK memicu tsunami.', check: (r, st) => st.power === 5 && !r.tsunami,
        hint: 'Letusan dahsyat di laut bisa memicu tsunami. Coba pindahkan gunung api ke daratan.' }
    ],
    doneText: 'Gunung api memicu tsunami jika berada di laut atau tepi pantai dan letusan atau longsorannya mendesak massa air.'
  };

  /* ----- 3. Longsor bawah laut ----- */
  const VOL_NAMES = ['', 'sangat sedikit', 'sedikit', 'sedang', 'banyak', 'sangat banyak'];
  const SIM_SLIDE = {
    run: ['Jalankan simulasi', 'landslide'],
    init: { slope: 12, vol: 3, trig: 'quake' },
    controls: [
      { type: 'range', key: 'slope', label: 'Kemiringan lereng dasar laut', min: 5, max: 40, step: 1, fmt: v => `${v}°` },
      { type: 'range', key: 'vol', label: 'Banyaknya material lereng', min: 1, max: 5, step: 1, fmt: v => VOL_NAMES[v] },
      { type: 'seg', key: 'trig', label: 'Pemicu', options: [['quake', 'Gempa', 'quake'], ['volcano', 'Letusan', 'volcano'], ['none', 'Tidak ada', 'no-entry']] }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Penampang lereng dasar laut dengan material yang bisa longsor">
      ${SIM_SKY}${SIM_SEA}${simWave(330)}${SIM_SURFACE}
      <path id="slopeBed" d="" fill="#b07a4f" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
      <g class="sim-mass"><g id="slideMass"><path d="M-30 0 C-28 -14 -10 -20 4 -16 C16 -22 30 -12 30 0 Z" fill="#d9a46a" stroke="#23263a" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="-12" cy="-8" r="3" fill="#8a5a3a"/><circle cx="10" cy="-9" r="2.5" fill="#8a5a3a"/></g></g>
      ${SIM_COAST}${simLabels('LERENG', 236, 420, 'end')}</svg>`,
    paint: (svg, st) => {
      // Lereng: dari dasar laut dalam (y 240) naik ke tepi pantai (436, 110). Makin miring, makin pendek lerengnya.
      const rad = st.slope * Math.PI / 180;
      const x0 = Math.max(40, 436 - 130 / Math.tan(rad));
      svg.querySelector('#slopeBed').setAttribute('d', `M-10 280 V240 H${Math.round(x0)} L436 110 L430 280 Z`);
      // Material diletakkan di bagian atas lereng, ukurannya mengikuti banyaknya material.
      const t = .22, mx = 436 - (436 - x0) * t, my = 110 + 130 * t;
      const s = .55 + st.vol * .18;
      svg.querySelector('#slideMass').setAttribute('transform', `translate(${Math.round(mx)} ${Math.round(my)}) rotate(${-st.slope}) scale(${s})`);
      // Jarak luncur material saat longsor: menuruni lereng sampai dasar.
      const dx = -(mx - x0) * .8, dy = (240 - my) * .8;
      svg.closest('.sim-scene').style.setProperty('--dx', `${Math.round(dx)}px`);
      svg.closest('.sim-scene').style.setProperty('--dy', `${Math.round(dy)}px`);
    },
    compute: st => {
      const slide = (st.slope >= 20 && st.trig !== 'none') || st.slope >= 35;
      const tsunami = slide && st.vol >= 3;
      const size = !tsunami ? '' : st.vol === 5 ? 'besar' : st.vol === 4 ? 'sedang' : 'kecil';
      return {
        tsunami, danger: tsunami, size, h: SIZE_H[size] || 0, cls: [st.trig === 'quake' ? 'shake' : '', slide ? 'slide-go' : ''].filter(Boolean),
        title: tsunami ? `Longsor! Tsunami ${size} terbentuk.` : slide ? 'Longsor kecil, tidak ada tsunami.' : 'Lereng tetap stabil.',
        rows: [
          [st.slope >= 20, `Kemiringan ${st.slope}°`, st.slope >= 20 ? 'lereng curam, material mudah meluncur' : 'lereng landai, material tertahan'],
          [st.trig !== 'none' || st.slope >= 35, 'Pemicu', st.trig === 'quake' ? 'guncangan gempa melepaskan material' : st.trig === 'volcano' ? 'letusan gunung api mengguncang lereng' : st.slope >= 35 ? 'tanpa pemicu, tetapi lereng sangat curam sehingga runtuh sendiri' : 'tidak ada guncangan yang melepaskan material'],
          [st.vol >= 3, `Material ${VOL_NAMES[st.vol]}`, st.vol >= 3 ? 'cukup banyak untuk mendorong massa air' : 'terlalu sedikit untuk membentuk tsunami'],
          [null, 'Ingat', 'tsunami longsor biasanya dekat pantai, jadi datang sangat cepat']
        ]
      };
    },
    goals: [
      { text: 'Picu longsor bawah laut yang menimbulkan tsunami.', check: r => r.tsunami,
        hint: 'Buat lereng curam (20° atau lebih), pilih pemicu, dan beri material yang cukup banyak (sedang atau lebih).' },
      { text: 'Buat lereng landai (di bawah 20°), lalu picu gempa. Apakah materialnya longsor?', check: (r, st) => st.slope < 20 && st.trig === 'quake' && !r.tsunami,
        hint: 'Geser kemiringan di bawah 20° dan pilih pemicu Gempa.' },
      { text: 'Buat longsor dengan material sedikit (sangat sedikit atau sedikit). Apakah tsunami terbentuk?', check: (r, st) => st.vol <= 2 && st.slope >= 20 && st.trig !== 'none' && !r.tsunami,
        hint: 'Lereng tetap curam dengan pemicu, tetapi turunkan banyaknya material ke sedikit.' }
    ],
    doneText: 'Longsor bawah laut memicu tsunami jika lereng curam, ada pemicu, dan materialnya banyak. Gelombangnya bisa tiba sangat cepat.'
  };

  /* ----- 4. Hantaman meteor ----- */
  const SIM_METEOR = {
    run: ['Jatuhkan meteor!', 'meteor'],
    init: { size: 100, loc: 'sea' },
    controls: [
      { type: 'range', key: 'size', label: 'Ukuran meteor', min: 10, max: 1000, step: 10, fmt: v => `${fmtInt(v)} m` },
      { type: 'seg', key: 'loc', label: 'Tempat jatuh', options: [['sea', 'Laut dalam', 'wave'], ['land', 'Daratan', 'house']] }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Penampang laut dan daratan dengan meteor yang jatuh">
      ${SIM_SKY}${SIM_SEA}${simWave(220)}${SIM_SURFACE}
      <rect x="-10" y="226" width="450" height="44" fill="#b07a4f" stroke="#23263a" stroke-width="3"/>
      ${SIM_COAST}
      <g class="sim-splash" id="meteorHit"><circle cx="-14" cy="-8" r="9" fill="#fff" stroke="#23263a" stroke-width="2.5"/><circle cx="2" cy="-18" r="11" fill="#fff" stroke="#23263a" stroke-width="2.5"/><circle cx="18" cy="-8" r="8" fill="#fff" stroke="#23263a" stroke-width="2.5"/></g>
      <g class="sim-meteor"><g id="meteorBody"><path d="M0 0 L-60 -40" stroke="#ffc93c" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L-46 -30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <circle r="12" fill="#8a6a5a" stroke="#23263a" stroke-width="3"/><circle cx="-3" cy="-3" r="3" fill="#5f4a3e"/></g></g>
      ${simLabels('DASAR LAUT', 250)}</svg>`,
    paint: (svg, st) => {
      const x = st.loc === 'sea' ? 220 : 530, y = st.loc === 'sea' ? 70 : 72;
      const s = .45 + Math.sqrt(st.size / 1000) * 1.2;
      svg.querySelector('#meteorBody').setAttribute('transform', `scale(${s.toFixed(2)})`);
      svg.querySelector('#meteorHit').setAttribute('transform', `translate(${x} ${y}) scale(${s.toFixed(2)})`);
      const sc = svg.closest('.sim-scene');
      sc.style.setProperty('--mx', `${x}px`);
      sc.style.setProperty('--my', `${y}px`);
    },
    compute: st => {
      const burn = st.size < 60, sea = st.loc === 'sea';
      const tsunami = !burn && sea && st.size >= 200;
      const size = !tsunami ? '' : st.size >= 600 ? 'besar' : 'sedang';
      return {
        tsunami, danger: tsunami, size, h: SIZE_H[size] || 0, cls: [burn ? 'burn' : 'impact'],
        title: burn ? 'Meledak di udara.' : tsunami ? `Tsunami ${size} terbentuk!` : sea ? 'Gelombang kecil, cepat melemah.' : 'Terbentuk kawah, tidak ada tsunami.',
        rows: [
          [!burn, `Ukuran ${fmtInt(st.size)} m`, burn ? 'kecil, sehingga hancur dan meledak di udara sebelum menyentuh permukaan' : 'cukup besar untuk mencapai permukaan bumi'],
          [sea, 'Tempat jatuh', sea ? 'di laut, sehingga memindahkan air seketika' : 'di daratan, sehingga hanya membentuk kawah'],
          [st.size >= 200, 'Daya dorong', st.size >= 200 ? 'cukup besar untuk membentuk tsunami' : 'gelombang yang terbentuk kecil dan cepat melemah'],
          [null, 'Ingat', 'tsunami karena meteor sangat jarang terjadi dibanding karena gempa']
        ]
      };
    },
    goals: [
      { text: 'Buat meteor yang memicu tsunami.', check: r => r.tsunami,
        hint: 'Meteor harus jatuh di laut dan cukup besar (200 m atau lebih).' },
      { text: 'Buat meteor kecil yang meledak di udara sebelum menyentuh permukaan.', check: (r, st) => st.size < 60,
        hint: 'Perkecil ukuran meteor sampai di bawah 60 m.' },
      { text: 'Jatuhkan meteor besar (500 m atau lebih) di daratan. Apakah ada tsunami?', check: (r, st) => st.loc === 'land' && st.size >= 500 && !r.tsunami,
        hint: 'Pilih Daratan dan perbesar ukuran meteor sampai 500 m atau lebih.' }
    ],
    doneText: 'Meteor bisa memicu tsunami jika cukup besar dan jatuh di laut, tetapi kejadiannya sangat jarang.'
  };

  /* ----- 5. Perambatan: laut dalam ke pantai ----- */
  // Rumus perairan dangkal: kecepatan = akar(g × kedalaman). Tinggi memakai hukum Green (disederhanakan): naik saat laut makin dangkal.
  const waveSpeed = depth => Math.sqrt(9.81 * depth) * 3.6;
  const waveHeight = depth => .5 * Math.pow(4000 / depth, .25);
  const SIM_SPEED = {
    run: ['Lepas gelombang', 'ripple'],
    init: { depth: 1000 },
    controls: [
      { type: 'range', key: 'depth', label: 'Kedalaman laut', min: 10, max: 7000, step: 10, fmt: v => `${fmtInt(v)} m` }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Penampang laut dengan kedalaman yang bisa diatur">
      ${SIM_SKY}<rect x="0" y="70" width="600" height="200" fill="#2595c2"/>${simWave(40)}<path d="M0 70 H600" stroke="#fff" stroke-width="3"/>
      <path id="speedBed" d="" fill="#b07a4f" stroke="#23263a" stroke-width="3"/>
      <g font-size="15" font-weight="700" fill="#fff"><text x="20" y="100">LAUT</text></g>
      <g id="speedGauge"><rect x="404" y="88" width="182" height="64" rx="12" fill="#fff" stroke="#23263a" stroke-width="3"/>
        <text id="speedTxt" x="495" y="114" font-size="17" font-weight="700" text-anchor="middle" fill="#23263a"></text>
        <text id="heightTxt" x="495" y="138" font-size="14" font-weight="600" text-anchor="middle" fill="#5d6278"></text></g></svg>`,
    paint: (svg, st) => {
      const y = 100 + Math.sqrt(st.depth / 7000) * 150;
      svg.querySelector('#speedBed').setAttribute('d', `M-10 280 V${Math.round(y)} H610 V280 Z`);
      svg.querySelector('#speedTxt').textContent = `±${fmtInt(waveSpeed(st.depth))} km/jam`;
      svg.querySelector('#heightTxt').textContent = `tinggi ±${fmt1(waveHeight(st.depth))} m`;
    },
    compute: st => {
      const kmh = waveSpeed(st.depth), h = waveHeight(st.depth);
      const min100 = 100 / kmh * 60;
      const jet = kmh > 700, car = kmh < 100;
      return {
        tsunami: true, danger: h > 2, h: Math.min(1.8, Math.max(.25, h / 1.4)), cls: [],
        vars: { '--dur': `${Math.min(6, Math.max(1.2, 900 / kmh)).toFixed(2)}s` },
        title: `±${fmtInt(kmh)} km/jam, tinggi ±${fmt1(h)} m`,
        rows: [
          [null, 'Kecepatan', `±${fmtInt(kmh)} km/jam${jet ? ', secepat pesawat jet' : car ? ', selambat mobil di jalan kota' : ''}`],
          [null, 'Waktu tempuh 100 km', `±${fmtInt(min100)} menit`],
          [null, 'Perkiraan tinggi', `±${fmt1(h)} m${h > 2 ? ', sangat berbahaya di pantai' : st.depth > 2000 ? ', hampir tidak terasa oleh kapal' : ''}`],
          [null, 'Rumus', 'kecepatan = akar(9,81 × kedalaman). Makin dalam lautnya, makin cepat gelombangnya']
        ]
      };
    },
    wait: 2000,
    goals: [
      { text: 'Atur kedalaman laut sampai gelombang melaju lebih dari 700 km/jam, secepat pesawat jet.', check: (r, st) => waveSpeed(st.depth) > 700,
        hint: 'Gelombang makin cepat di laut yang makin dalam. Geser kedalaman ke sekitar 4.000 m atau lebih.' },
      { text: 'Atur kedalaman sampai gelombang melambat di bawah 100 km/jam, seperti saat mendekati pantai.', check: (r, st) => waveSpeed(st.depth) < 100,
        hint: 'Gelombang melambat di laut dangkal. Geser kedalaman di bawah 80 m.' },
      { text: 'Cari kedalaman tempat gelombang menjulang lebih dari 2 meter.', check: (r, st) => waveHeight(st.depth) > 2,
        hint: 'Gelombang meninggi di perairan yang sangat dangkal. Geser kedalaman ke paling kecil.' }
    ],
    doneText: 'Di laut dalam tsunami melaju sangat cepat tetapi rendah. Di dekat pantai ia melambat dan menjulang.'
  };

  /* ----- 6. Waktu tiba gelombang vs waktu evakuasi ----- */
  const EVAC_SPEED = { walk: 80, car: 30 }; // meter per menit: jalan cepat ±5 km/jam, mobil di jalan macet ±2 km/jam
  const SIM_ARRIVAL = {
    run: ['Hitung dan simulasikan', 'timer'],
    init: { dist: 60, depth: 1000, home: 1200, mode: 'walk', delay: 0 },
    controls: [
      { type: 'range', key: 'dist', label: 'Jarak sumber gempa ke pantai', min: 10, max: 300, step: 10, fmt: v => `${v} km` },
      { type: 'range', key: 'depth', label: 'Kedalaman laut rata-rata', min: 100, max: 4000, step: 100, fmt: v => `${fmtInt(v)} m` },
      { type: 'range', key: 'home', label: 'Jarak rumah ke tempat aman', min: 200, max: 3000, step: 100, fmt: v => `${fmtInt(v)} m` },
      { type: 'seg', key: 'mode', label: 'Cara evakuasi', options: [['walk', 'Jalan cepat', 'runner'], ['car', 'Mobil, jalan macet', 'car']] },
      { type: 'seg', key: 'delay', label: 'Menunda berangkat', num: true, options: [['0', 'Langsung'], ['5', '5 menit'], ['10', '10 menit']] }
    ],
    scene: () => `<svg class="lab-svg" viewBox="0 0 600 260" role="img" aria-label="Diagram perbandingan waktu tiba gelombang dan waktu evakuasi">
      <rect x="0" y="0" width="600" height="260" fill="#f4fbff"/>
      <g font-size="15" font-weight="700" fill="#23263a">
        <text x="20" y="40">Waktu tiba gelombang di pantai</text><text x="20" y="130">Waktu evakuasi sampai tempat aman</text></g>
      <rect x="20" y="52" width="560" height="34" rx="10" fill="#e3e6ef" stroke="#23263a" stroke-width="2.5"/>
      <rect x="20" y="142" width="560" height="34" rx="10" fill="#e3e6ef" stroke="#23263a" stroke-width="2.5"/>
      <g class="sim-bar"><rect id="barWave" x="20" y="52" width="0" height="34" rx="10" fill="#2595c2" stroke="#23263a" stroke-width="2.5"/></g>
      <g class="sim-bar b2"><rect id="barEvac" x="20" y="142" width="0" height="34" rx="10" fill="#7cd35a" stroke="#23263a" stroke-width="2.5"/></g>
      <text id="txtWave" x="30" y="75" font-size="15" font-weight="700" fill="#fff"></text>
      <text id="txtEvac" x="30" y="165" font-size="15" font-weight="700" fill="#23263a"></text>
      <text id="txtGap" x="300" y="226" font-size="16" font-weight="700" text-anchor="middle" fill="#23263a"></text></svg>`,
    paint: (svg, st) => {
      const r = arrivalCalc(st);
      const max = Math.max(r.arrive, r.evac, 10) * 1.1;
      svg.querySelector('#barWave').setAttribute('width', String(Math.max(40, 560 * r.arrive / max)));
      svg.querySelector('#barEvac').setAttribute('width', String(Math.max(40, 560 * r.evac / max)));
      svg.querySelector('#txtWave').textContent = `${fmt1(r.arrive)} menit`;
      svg.querySelector('#txtEvac').textContent = `${fmt1(r.evac)} menit`;
      svg.querySelector('#txtGap').textContent = r.safe ? `Sempat! Sisa waktu ${fmt1(r.arrive - r.evac)} menit.` : `Tidak sempat! Kurang ${fmt1(r.evac - r.arrive)} menit.`;
    },
    compute: st => {
      const r = arrivalCalc(st);
      return {
        tsunami: false, danger: !r.safe, h: 0, cls: [r.safe ? 'safe' : 'late'],
        title: r.safe ? 'Warga sempat selamat.' : 'Warga tidak sempat!',
        safe: r.safe,
        rows: [
          [null, 'Kecepatan gelombang', `±${fmtInt(r.kmh)} km/jam di laut sedalam ${fmtInt(st.depth)} m`],
          [null, 'Gelombang tiba', `${st.dist} km ÷ ${fmtInt(r.kmh)} km/jam = ±${fmt1(r.arrive)} menit`],
          [st.delay === 0, 'Menunda', st.delay === 0 ? 'langsung berangkat, tidak ada waktu terbuang' : `${st.delay} menit terbuang sebelum berangkat`],
          [r.safe, 'Evakuasi', `${st.delay} menit menunda + ${fmtInt(st.home)} m ÷ ${EVAC_SPEED[st.mode]} m/menit = ±${fmt1(r.evac)} menit`]
        ]
      };
    },
    wait: 1600,
    goals: [
      { text: 'Sumber gempa 50 km atau lebih dekat ke pantai. Atur supaya warga tetap sempat sampai ke tempat aman.', check: (r, st) => st.dist <= 50 && r.safe,
        hint: 'Gelombang dari sumber yang dekat tiba dalam beberapa menit. Pilih tempat aman yang dekat, jalan cepat, dan langsung berangkat.' },
      { text: 'Dengan sumber yang tetap dekat (50 km atau kurang), tunda keberangkatan 10 menit. Apakah masih sempat?', check: (r, st) => st.dist <= 50 && st.delay === 10 && !r.safe,
        hint: 'Pilih menunda 10 menit dan jaga jarak sumber gempa tetap 50 km atau kurang.' },
      { text: 'Bandingkan: evakuasi dengan mobil saat jalan macet ke tempat aman yang jauhnya 1.000 m atau lebih.', check: (r, st) => st.mode === 'car' && st.home >= 1000 && !r.safe,
        hint: 'Pilih Mobil, jalan macet, lalu atur jarak tempat aman 1.000 m atau lebih. Bandingkan waktunya.' }
    ],
    doneText: 'Makin dekat sumbernya, makin cepat gelombang tiba. Langsung berangkat, berjalan kaki, dan kenali tempat aman terdekat.'
  };
  function arrivalCalc(st) {
    const kmh = waveSpeed(st.depth);
    const arrive = st.dist / kmh * 60;
    const evac = st.delay + st.home / EVAC_SPEED[st.mode];
    return { kmh, arrive, evac, safe: evac < arrive };
  }


  /* ================= Mesin "pilih semua yang benar" (dipakai Tanda Alam dll.) ================= */

  function playPick(lv, list, opts) {
    const cards = shuffle(list);
    const need = list.filter(s => s.ok).length;
    let found = 0;
    let over = false;
    if (opts.hint) guideTask(lv, opts.hint);
    setProgress(0, need);
    $('#stage').innerHTML = `
      <div class="pick">
        <p class="stage-count">${esc(opts.count)}: <b id="found">0</b> dari ${need}</p>
        <div class="sign-grid" style="--cols:${Math.ceil(cards.length / 2)}">${cards.map((c, i) => `<button class="sign-card tap" data-i="${i}" type="button">
          <span class="emo ${c.anim || ''}" aria-hidden="true">${ic(c.ic)}</span><span class="lbl">${esc(c.label)}</span></button>`).join('')}</div>
      </div>`;

    $$('.sign-card').forEach(btn => btn.addEventListener('click', () => {
      if (over || btn.disabled) return;
      const c = cards[Number(btn.dataset.i)];
      btn.disabled = true;
      btn.insertAdjacentHTML('beforeend', `<span class="mark" aria-hidden="true">${ic(c.ok ? 'check' : 'cross')}</span>`);
      if (c.ok) {
        found++;
        btn.classList.add('yes');
        $('#found').textContent = found;
        setProgress(found, need);
        sfx.good();
        showFeedback({ good: true, title: opts.okTitle, text: c.why });
        if (found === need) { over = true; endMission(lv, true); }
      } else {
        btn.classList.add('no', 'shake');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: opts.badTitle, text: c.why });
        if (lives <= 0) { over = true; endMission(lv, false); }
      }
    }));
  }

  /* ================= Level 2: Tas siaga ================= */

  function playBag(lv) {
    const items = shuffle(ITEMS);
    const need = ITEMS.filter(it => it.ok).length;
    let got = 0;
    let over = false;
    guideTask(lv, 'Seret barang penting ke tas, atau ketuk saja barangnya.');
    setProgress(0, need);
    $('#stage').innerHTML = `
      <div class="pack">
        <div class="shelf">${items.map((it, i) => `<button class="item tap" data-i="${i}" type="button" aria-label="Masukkan ${esc(it.label)}">
          ${ic(it.ic)}<span class="lbl">${esc(it.label)}</span></button>`).join('')}</div>
        <div class="bag" id="bag">
          <div class="bag-pic" aria-hidden="true">${ic('bag')}</div>
          <p class="stage-count"><b id="got">0</b> dari ${need} barang</p>
          <div class="slots" aria-hidden="true">${Array.from({ length: need }, () => '<span class="slot"></span>').join('')}</div>
        </div>
      </div>`;
    const bag = $('#bag');

    function drop(btn) {
      if (over || btn.disabled) return;
      const it = items[Number(btn.dataset.i)];
      btn.disabled = true;
      if (it.ok) {
        btn.classList.add('used');
        const slot = $$('.slot')[got];
        slot.innerHTML = ic(it.ic);
        slot.classList.add('filled');
        got++;
        $('#got').textContent = got;
        setProgress(got, need);
        fx(bag, 'gulp');
        sfx.good();
        showFeedback({ good: true, title: `${it.label} masuk tas!`, text: it.why });
        if (got === need) { over = true; endMission(lv, true); }
      } else {
        btn.classList.add('no', 'shake');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: `${it.label}? Tidak perlu!`, text: it.why });
        if (lives <= 0) { over = true; endMission(lv, false); }
      }
    }
    $$('.item').forEach(btn => draggable(btn, { targets: () => (over ? [] : [bag]), onDrop: () => drop(btn), onTap: () => drop(btn) }));
  }

  /* ================= Level 3: Jalur evakuasi ================= */

  function playRoute(lv, cfg) {
    const MAP = cfg.map;
    const rows = MAP.length;
    const cols = MAP[0].length;
    const TILES = {
      S: { cls: 'sea', label: 'Laut', ic: 'wave' },
      B: { cls: 'beach', label: 'Pantai', ic: '' },
      R: { cls: 'river', label: 'Sungai', ic: '' },
      '#': { cls: 'block', label: 'Reruntuhan', ic: 'bricks' },
      '.': { cls: 'road', label: 'Jalan', ic: '' },
      u: { cls: 'road', label: 'Rambu evakuasi ke atas', sign: 'arrow-up' },
      r: { cls: 'road', label: 'Rambu evakuasi ke kanan', sign: 'arrow-right' },
      d: { cls: 'road', label: 'Rambu evakuasi ke bawah', sign: 'arrow-down' },
      h: { cls: 'road', label: 'Rumah satu lantai', ic: 'house' },
      T: { cls: 'goal', label: 'Menara evakuasi', ic: 'tower' },
      K: { cls: 'home', label: 'Sekolahmu', ic: 'school' },
      H: { cls: 'hill', label: 'Bukit', ic: '' },
      G: { cls: 'goal', label: 'Titik kumpul', ic: 'flag' },
      P: { cls: 'home', label: 'Rumahmu', ic: 'house' }
    };
    const DANGER = {
      S: { title: 'Itu laut!', text: 'Saat ada ancaman tsunami, menjauhlah dari laut.' },
      B: { title: 'Jangan ke pantai!', text: 'Pantai adalah tempat paling berbahaya. Bergeraklah menjauh dari laut.' },
      R: { title: 'Jauhi sungai!', text: 'Gelombang tsunami bisa masuk jauh ke daratan lewat sungai. Cari jalan lain.' },
      h: { title: 'Rumah satu lantai tidak cukup tinggi', text: 'Rumah biasa tidak aman untuk berlindung dari tsunami. Terus ke menara evakuasi!' }
    };
    const beachDecor = cfg.decor || { 1: 'umbrella', 4: 'palm' };
    const has = re => re.test(MAP.join(''));
    const LEGEND = [
      [/\./, '<i class="sw t-road"></i>Jalan'],
      [/[urd]/, `<i class="sw t-sign">${ic('arrow-up')}</i>Rambu jalur evakuasi`],
      [/H/, '<i class="sw t-hill"></i>Bukit (tempat tinggi)'],
      [/G/, '<i class="sw t-goal"></i>Titik kumpul'],
      [/T/, '<i class="sw t-goal"></i>Menara evakuasi'],
      [/h/, '<i class="sw t-road"></i>Rumah satu lantai (tidak aman)'],
      [/#/, '<i class="sw t-block"></i>Reruntuhan'],
      [/S/, '<i class="sw t-sea"></i>Laut (bahaya)'],
      [/B/, '<i class="sw t-beach"></i>Pantai (bahaya)'],
      [/R/, '<i class="sw t-river"></i>Sungai (bahaya)']
    ].filter(([re]) => has(re)).map(([, html]) => `<li>${html}</li>`).join('');

    let pr = 0, pc = 0;
    MAP.forEach((row, r) => { const c = row.search(/[PK]/); if (c >= 0) { pr = r; pc = c; } });
    let over = false, moves = 0, seenSign = false, seenHill = false;

    $('#stage').innerHTML = `
      <div class="route">
        <div class="board" id="board" style="--cols:${cols};--rows:${rows}">
          ${MAP.map((row, r) => Array.from(row).map((ch, c) => {
            const t = TILES[ch];
            const art = ch === 'B' ? (beachDecor[r] || '') : (t.ic || '');
            return `<button class="tile t-${t.cls}" data-r="${r}" data-c="${c}" type="button" tabindex="-1" aria-label="${t.label}">
              ${t.sign ? `<span class="sign">${ic(t.sign)}</span>` : ''}${art ? ic(art) : ''}</button>`;
          }).join('')).join('')}
        </div>
        <div class="route-side">
          <div class="dpad" role="group" aria-label="Tombol arah">
            <button class="up tap" data-d="-1,0" type="button" aria-label="Atas">${ic('arrow-up')}</button>
            <button class="left tap" data-d="0,-1" type="button" aria-label="Kiri">${ic('arrow-left')}</button>
            <span class="mid" aria-hidden="true">${ic('kid')}</span>
            <button class="right tap" data-d="0,1" type="button" aria-label="Kanan">${ic('arrow-right')}</button>
            <button class="down tap" data-d="1,0" type="button" aria-label="Bawah">${ic('arrow-down')}</button>
          </div>
          <p class="stage-count">Langkah: <b id="moves">0</b></p>
          <ul class="legend">${LEGEND}</ul>
        </div>
      </div>`;

    const board = $('#board');
    const tileAt = (r, c) => board.children[r * cols + c];
    const player = document.createElement('span');
    player.className = 'player';
    player.setAttribute('aria-label', 'Kamu');
    player.innerHTML = ic('kid');
    const place = () => {
      const t = tileAt(pr, pc);
      player.remove();
      void player.offsetWidth;
      t.appendChild(player);
    };
    place();

    // Kemajuan = seberapa dekat ke tujuan dibanding saat berangkat.
    let gr = 0, gc = 0;
    MAP.forEach((row, r) => { const c = row.search(/[GT]/); if (c >= 0) { gr = r; gc = c; } });
    const far = () => Math.abs(gr - pr) + Math.abs(gc - pc);
    const start = far();
    const progress = () => setProgress(Math.max(0, start - far()), start);
    progress();

    function tryMove(dr, dc) {
      if (over) return;
      const nr = pr + dr, nc = pc + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) { fx(tileAt(pr, pc), 'shake'); return; }
      const ch = MAP[nr][nc];
      const el = tileAt(nr, nc);
      if (DANGER[ch]) {
        fx(el, 'hit');
        sfx.bad();
        setLives(lives - 1);
        showFeedback({ good: false, title: DANGER[ch].title, text: DANGER[ch].text });
        if (lives <= 0) { over = true; endMission(lv, false); }
        return;
      }
      if (ch === '#') {
        fx(el, 'shake');
        showFeedback({ good: false, title: 'Jalan tertutup', text: 'Ada reruntuhan di sini. Cari jalan lain, ya!' });
        return;
      }
      tileAt(pr, pc).classList.add('trail');
      pr = nr; pc = nc;
      moves++;
      $('#moves').textContent = moves;
      place();
      progress();
      sfx.click();
      if ('urd'.includes(ch) && !seenSign) {
        seenSign = true;
        showFeedback({ good: true, title: 'Rambu jalur evakuasi!', text: 'Ikuti arah rambu hijau ini menuju tempat tinggi.' });
      } else if (ch === 'H' && !seenHill) {
        seenHill = true;
        showFeedback({ good: true, title: 'Kamu sudah di bukit!', text: 'Tempat tinggi lebih aman. Terus ke bendera titik kumpul.' });
      } else guideCalm(lv);
      if (ch === 'G' || ch === 'T') {
        over = true;
        showFeedback({ good: true, title: ch === 'T' ? 'Sampai di menara evakuasi!' : 'Sampai di titik kumpul!', text: `Kamu tiba dengan ${moves} langkah. Hebat!` });
        endMission(lv, true);
      }
    }

    $$('.dpad button').forEach(b => b.addEventListener('click', () => {
      const [dr, dc] = b.dataset.d.split(',').map(Number);
      tryMove(dr, dc);
    }));
    $$('.tile', board).forEach(t => t.addEventListener('click', () => {
      const dr = Number(t.dataset.r) - pr;
      const dc = Number(t.dataset.c) - pc;
      if (Math.abs(dr) + Math.abs(dc) === 1) tryMove(dr, dc);
    }));
    const KEYS = { ArrowUp: [-1, 0], KeyW: [-1, 0], ArrowDown: [1, 0], KeyS: [1, 0], ArrowLeft: [0, -1], KeyA: [0, -1], ArrowRight: [0, 1], KeyD: [0, 1] };
    const onKey = e => {
      if ($('#modal').classList.contains('open')) return;
      const d = KEYS[e.code];
      if (!d) return;
      e.preventDefault();
      tryMove(d[0], d[1]);
    };
    window.addEventListener('keydown', onKey);
    onCleanup(() => window.removeEventListener('keydown', onKey));
  }

  /* ================= Level 4 & 6: Kuis situasi ================= */

  function playQuiz(lv, questions, seconds) {
    const secs = quizSeconds(seconds);
    let qi = 0;
    let locked = false;
    let stopTimer = () => {};

    function show() {
      const q = questions[qi];
      const opts = shuffle(q.options);
      locked = false;
      guideTask(lv, 'Bacalah situasinya, lalu pilih tindakan yang paling tepat.');
      setProgress(qi, questions.length);
      $('#stage').innerHTML = `
        <div class="quiz">
          <div class="scene ${q.art ? 'map-scene' : ''}">${q.art ? `<div class="map-art">${art(q.art)}</div>` : ic(q.ic)}
            <div><p class="stage-count">Situasi ${qi + 1} dari ${questions.length}</p><p class="q-text">${esc(q.text)}</p></div>${sayBtn(SAY.quizBtn(q, opts))}</div>
          <div class="options">${opts.map((o, i) => `<button class="opt tap" data-i="${i}" type="button">${ic(o.ic)}<span>${esc(o.text)}</span></button>`).join('')}</div>
        </div>`;
      $$('.opt').forEach(b => b.addEventListener('click', () => answer(opts, opts[Number(b.dataset.i)], b)));
      autoSay(SAY.quiz(q, opts));
      // Waktu baca dulu sebelum hitung mundur berjalan.
      if (secs) stopTimer = countdown(secs, () => answer(opts, null, null), READ_GRACE);
    }

    function answer(opts, chosen, btn) {
      if (locked) return;
      locked = true;
      stopTimer();
      const buttons = $$('.opt');
      buttons.forEach(b => { b.disabled = true; });
      const okIdx = opts.findIndex(o => o.ok);
      const okOpt = opts[okIdx];
      const mark = (b, good) => { b.classList.add(good ? 'yes' : 'no'); b.insertAdjacentHTML('beforeend', `<span class="mark" aria-hidden="true">${ic(good ? 'check' : 'cross')}</span>`); };
      mark(buttons[okIdx], true);
      const right = !!(chosen && chosen.ok);
      if (right) {
        sfx.good();
        setProgress(qi + 1, questions.length);
      } else {
        sfx.bad();
        if (btn) { mark(btn, false); btn.classList.add('shake'); }
        setLives(lives - 1);
      }
      const title = right ? 'Tepat sekali!' : chosen ? 'Kurang tepat' : 'Waktu habis!';
      const text = right ? okOpt.why
        : chosen ? `${chosen.why} Jawaban yang tepat: ${okOpt.text}.`
        : `Saat bencana, keputusan harus cepat. Jawaban yang tepat: ${okOpt.text}.`;
      const lastQ = qi === questions.length - 1;
      showFeedback({ good: right, title, text, nextLabel: 'Situasi berikutnya', next: () => { qi++; show(); } });
      if (lives <= 0) endMission(lv, false);
      else if (lastQ) endMission(lv, true);
    }

    show();
  }

  /* ================= Level 5: Lari ke bukit ================= */

  function playRunner(lv, opts = {}) {
    $('#stage').innerHTML = `
      <div class="runner">
        <canvas id="cv" aria-label="Lari ke bukit. Tekan spasi atau ketuk untuk melompat."></canvas>
        <div class="runner-bar">${ic('house')}<div class="bar" role="progressbar" aria-label="Jarak ke bukit" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="dist"></i></div>${ic('mountain')}</div>
        <button class="btn big go" id="jumpBtn" type="button">${ic('arrow-up')} Lompat</button>
        <p class="stage-count keys">Bisa juga tekan tombol Spasi atau ketuk gambarnya.</p>
      </div>`;

    // Warna mengikuti palet game (tokens.css).
    const C = opts.night
      ? { sky: '#24386b', far: '#3f6f63', sun: '#fff2b0' }
      : { sky: '#cdeff2', far: '#a9dc9a', sun: '#ffc93c' };
    const cv = $('#cv');
    const ctx = cv.getContext('2d');
    const meter = $('#dist');
    const meterWrap = meter.parentElement;
    const img = name => window.SiagaIcons.image(name);
    // Gambar ikon dengan dasar ikon (base = posisi y dasar di kanvas 64) tepat di garis y.
    function drawIcon(name, cx, bottomY, size, base = 58) {
      const im = img(name);
      if (!im.complete || !im.naturalWidth) return;
      ctx.drawImage(im, cx - size / 2, bottomY - size * (base / 64), size, size);
    }

    const TOTAL = opts.total || 5200, SPEED = opts.speed || 290, GRAV = 2200, JUMP = 800;
    const OBS = [
      { name: 'rock', w: 34, h: 28, size: 48, base: 56 },
      { name: 'log', w: 40, h: 22, size: 54, base: 51 },
      { name: 'barrier', w: 38, h: 34, size: 50, base: 58 }
    ];

    let W = 0, H = 0, gy = 0, px = 0;
    let dist = 0, py = 0, vy = 0, onGround = true;
    let obstacles = [], nextSpawn = 650;
    let invuln = 0, shake = 0, waveX = 0;
    let state = 'count', count = 3, runT = 0, t = 0;
    let raf = 0, last = 0;

    function resize() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gy = H - 48;
      px = Math.max(120, W * 0.32);
      if (onGround) py = gy;
    }
    const waveTarget = () => (state === 'win' ? 0 : px * [1, 0.72, 0.46, 0.2][lives]);

    resize();
    waveX = waveTarget();
    window.addEventListener('resize', resize);
    onCleanup(() => window.removeEventListener('resize', resize));

    function jump() {
      if (state === 'run' && onGround) {
        vy = -JUMP;
        onGround = false;
        sfx.jump();
      }
    }
    const onKey = e => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', onKey);
    onCleanup(() => window.removeEventListener('keydown', onKey));
    cv.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    const jumpBtn = $('#jumpBtn');
    jumpBtn.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    jumpBtn.addEventListener('click', e => { if (e.detail === 0) jump(); });

    function hit() {
      autoSay('Awas! Gelombang mendekat. Ayo lompat!');
      setLives(lives - 1);
      invuln = 1.1;
      shake = 0.35;
      sfx.bad();
      if (lives <= 0) {
        state = 'caught';
        later(() => failLevel(lv, 'Gelombang menyusul!', 'Kamu tersandung terlalu sering. Lompati rintangan tepat waktu, lalu coba lagi!'), 1300);
      } else {
        showFeedback({ good: false, title: 'Aduh, tersandung!', text: 'Hati-hati melangkah. Jatuh saat evakuasi membuatmu lambat.' });
        later(() => { if (state === 'run' && invuln <= 0) guideCalm(lv); }, 3500);
      }
    }

    function update(dt) {
      t += dt;
      shake = Math.max(0, shake - dt);
      waveX += (waveTarget() - waveX) * Math.min(1, dt * 3);
      if (state === 'count') {
        count -= dt;
        if (count <= 0) state = 'run';
        return;
      }
      if (state !== 'run') return;

      runT += dt;
      dist += SPEED * dt;
      while (nextSpawn < dist + W && nextSpawn < TOTAL - 450) {
        obstacles.push(Object.assign({ x: nextSpawn, hit: false }, OBS[Math.floor(Math.random() * OBS.length)]));
        nextSpawn += 380 + Math.random() * 360;
      }
      obstacles = obstacles.filter(o => o.x - dist > -px - 80);

      vy += GRAV * dt;
      py += vy * dt;
      if (py >= gy) { py = gy; vy = 0; onGround = true; }
      invuln = Math.max(0, invuln - dt);

      for (const o of obstacles) {
        if (o.hit) continue;
        const sx = px + (o.x - dist);
        const overlapX = px + 14 > sx - o.w / 2 + 4 && px - 14 < sx + o.w / 2 - 4;
        const overlapY = py > gy - o.h + 4;
        if (overlapX && overlapY) {
          o.hit = true;
          if (invuln <= 0) hit();
          if (state !== 'run') return;
        }
      }

      if (dist >= TOTAL) {
        dist = TOTAL;
        state = 'win';
        showFeedback({ good: true, title: 'Sampai di titik kumpul!', text: 'Kamu berhasil mengikuti jalur evakuasi ke tempat tinggi.' });
        endMission(lv, true);
      }
      const pct = Math.round(dist / TOTAL * 100);
      meter.style.width = pct + '%';
      meterWrap.setAttribute('aria-valuenow', pct);
    }

    function rrect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function bigText(text, y, size = 52) {
      ctx.font = `400 ${size}px "Lilita One", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 7;
      ctx.strokeStyle = INK;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, W / 2, y);
      ctx.fillStyle = '#fff';
      ctx.fillText(text, W / 2, y);
    }

    // Anak kartun yang berlari ke kanan; kaki di (x, y).
    function limb(x1, y1, x2, y2, color) {
      ctx.lineCap = 'round';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    function drawKid(x, y) {
      const running = state === 'run' && onGround;
      const cheer = state === 'win';
      const ph = running ? t * 16 : 0;
      ctx.save();
      ctx.translate(x, y);
      // kaki
      const legA = running ? Math.sin(ph) * 0.8 : (onGround ? 0.25 : 0.9);
      const legB = running ? -Math.sin(ph) * 0.8 : (onGround ? -0.25 : -0.3);
      limb(0, -22, Math.sin(legB) * 18, -22 + Math.cos(legB) * 20, '#3d5a98');
      limb(0, -22, Math.sin(legA) * 18, -22 + Math.cos(legA) * 20, '#4a6fb5');
      // lengan belakang
      const armA = running ? -Math.sin(ph) * 0.9 : 0.6;
      if (cheer) limb(-2, -40, -14, -62, '#ffd2a1');
      else limb(-2, -40, Math.sin(armA) * 16 - 2, -40 + Math.cos(armA) * 16, '#ffd2a1');
      // badan
      rrect(-11, -48, 22, 30, 8);
      ctx.fillStyle = '#ff8a3d';
      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.fill();
      ctx.stroke();
      // lengan depan
      if (cheer) limb(2, -40, 16, -62, '#ffd2a1');
      else limb(2, -40, Math.sin(-armA) * 16 + 2, -40 + Math.cos(-armA) * 16, '#ffd2a1');
      // kepala
      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.fillStyle = '#ffd2a1';
      ctx.beginPath(); ctx.arc(3, -61, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4a3224';
      ctx.beginPath(); ctx.arc(3, -61, 13, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(9, -61, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(8, -56, 4, 0.2, Math.PI * 0.8); ctx.stroke();
      ctx.restore();
    }

    function drawWave() {
      const top = gy - 130;
      const x = waveX;
      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.fillStyle = '#2595c2';
      ctx.beginPath();
      ctx.moveTo(-20, H + 5);
      ctx.lineTo(-20, top + 20);
      ctx.quadraticCurveTo(x * 0.45, top - 28 + Math.sin(t * 3) * 6, x + 14, top + 22);
      ctx.quadraticCurveTo(x - 20, top + 30, x - 6, top + 58);
      for (let y = top + 58; y <= H + 5; y += 10) ctx.lineTo(x + Math.sin(y * 0.07 + t * 8) * 6, y);
      ctx.lineTo(-20, H + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.fillRect(-20, top + 70, Math.max(0, x - 20), 10);
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 6; i++) {
        const fx = x * 0.12 + i * x * 0.16;
        const fy = top + 4 + Math.sin(t * 4 + i) * 4 - i * 2;
        ctx.beginPath();
        ctx.arc(fx, fy, 7 + (i % 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Malam hari: semua gelap kecuali lingkaran cahaya senter di depan pemain.
    function drawNight() {
      const g = ctx.createRadialGradient(px + 70, py - 40, 40, px + 70, py - 40, Math.max(W, H) * 0.55);
      g.addColorStop(0, 'rgba(10, 14, 38, 0)');
      g.addColorStop(0.45, 'rgba(10, 14, 38, 0.35)');
      g.addColorStop(1, 'rgba(10, 14, 38, 0.82)');
      ctx.fillStyle = g;
      ctx.fillRect(-10, 0, W + 20, H);
      // Bulan tetap bersinar di atas kegelapan.
      ctx.fillStyle = '#fff2b0';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(W - 60, 50, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    function drawSign(x) {
      ctx.fillStyle = '#8a6a4a';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillRect(x - 3, gy - 70, 6, 70);
      ctx.strokeRect(x - 3, gy - 70, 6, 70);
      rrect(x - 66, gy - 106, 132, 38, 9);
      ctx.fillStyle = '#1f9d55';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '700 15px Andika, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EVAKUASI', x - 10, gy - 87);
      // panah ke kanan
      ctx.beginPath();
      ctx.moveTo(x + 38, gy - 95);
      ctx.lineTo(x + 54, gy - 87);
      ctx.lineTo(x + 38, gy - 79);
      ctx.closePath();
      ctx.fill();
    }

    function draw() {
      ctx.save();
      ctx.clearRect(0, 0, W, H);
      if (shake > 0) ctx.translate((Math.random() - 0.5) * 8, 0);

      ctx.fillStyle = C.sky;
      ctx.fillRect(-10, 0, W + 20, H);

      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.fillStyle = C.sun;
      ctx.beginPath();
      ctx.arc(W - 60, 50, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // bukit jauh (parallax)
      const hs = 320, hOff = dist * 0.15;
      ctx.fillStyle = C.far;
      for (let k = Math.floor(hOff / hs) - 1; k * hs - hOff < W + hs; k++) {
        const x = k * hs - hOff;
        ctx.beginPath();
        ctx.ellipse(x + 160, gy, 190, 70, 0, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
      }

      // rumah & pohon (parallax)
      const ps = 210, pOff = dist * 0.5;
      for (let k = Math.floor(pOff / ps) - 1; k * ps - pOff < W + ps; k++) {
        const x = k * ps - pOff + 40;
        if (((k % 2) + 2) % 2) drawIcon('palm', x, gy + 2, 64, 59);
        else drawIcon('house', x, gy + 2, 50, 56);
      }

      // rambu jalur evakuasi
      for (let s = 300; s < TOTAL - 300; s += 900) {
        const x = px + (s - dist);
        if (x > -80 && x < W + 80) drawSign(x);
      }

      // bukit tujuan
      const hx = px + (TOTAL - dist) + 60;
      if (hx < W + 260) {
        ctx.fillStyle = '#6cc24a';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(hx + 150, gy + 4, 230, 150, 0, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawIcon('flag', hx + 150, gy - 143, 56, 58);
        ctx.font = '700 16px Andika, sans-serif';
        ctx.fillStyle = INK;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('TITIK KUMPUL', hx + 150, gy - 110);
      }

      // jalan
      ctx.fillStyle = '#8c8fa3';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillRect(-10, gy, W + 20, H - gy + 10);
      ctx.beginPath();
      ctx.moveTo(-10, gy);
      ctx.lineTo(W + 10, gy);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      const ds = 60;
      for (let k = Math.floor(dist / ds) - 1; k * ds - dist < W + ds; k++) ctx.fillRect(k * ds - dist, gy + 22, 30, 5);

      // rintangan
      for (const o of obstacles) {
        const sx = px + (o.x - dist);
        if (sx < -60 || sx > W + 60) continue;
        ctx.globalAlpha = o.hit ? 0.45 : 1;
        drawIcon(o.name, sx, gy + 3, o.size, o.base);
      }
      ctx.globalAlpha = 1;

      // pemain
      ctx.fillStyle = 'rgba(35,38,58,.2)';
      ctx.beginPath();
      ctx.ellipse(px, gy + 3, 18, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      if (!(invuln > 0 && Math.floor(t * 12) % 2 === 0)) {
        const bob = onGround && state === 'run' ? -Math.abs(Math.sin(t * 14)) * 4 : 0;
        drawKid(px, py + bob);
      }

      drawWave();
      if (opts.night) drawNight();

      if (state === 'count') bigText(String(Math.max(1, Math.ceil(count))), H / 2 - 20, 72);
      else if (state === 'run' && runT < 0.8) bigText('LARI!', H / 2 - 20, 64);
      else if (state === 'win') bigText('Sampai!', H / 2 - 30);
      else if (state === 'caught') bigText('Gelombang menyusul!', H / 2 - 30, 40);
      ctx.restore();
    }

    function frame(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!paused()) update(dt);
      draw();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    onCleanup(() => cancelAnimationFrame(raf));
    jumpBtn.focus({ preventScroll: true });
  }


  /* ================= Pendukung belajar anak ================= */

  // Kuis berwaktu: waktu baca dulu, batas waktu dilonggarkan untuk anak, dan bisa dimatikan lewat Mode santai.
  const READ_GRACE = 5;
  const quizSeconds = s => (!s || save.relaxed ? 0 : s + 10);

  // Jalur inti: misi wajib untuk satu-dua kali pelajaran di kelas. Misi lain bonus.
  const CORE = new Set(['b1', 'b3', 'b6', 'm1', 'm6', 's1', 's2', 'n1', 'n6', 'n7', '1', '2', '3', '5', 'p4', 'h3']);
  // Misi yang membahas korban atau kehilangan diberi catatan penenang sebelum mulai.
  const GENTLE = new Set(['b5', 'b9', 'p6', 'h5', 'h9']);
  let currentLv = null;

  /* ----- Narasi suara Tuti ----- */
  // Jalur utama: file MP3 suara AI Google (Chirp 3 HD) yang dibuat sekali lewat tools/make-voice.mjs.
  //   Setiap kalimat punya file sendiri: assets/audio/voice/<kunci>.mp3, daftarnya di assets/audio/voice/manifest.js.
  // Cadangan: suara bawaan browser (Web Speech API) untuk kalimat yang belum punya MP3, misalnya nama pemain.
  const canSynth = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const canSpeak = canSynth || typeof Audio !== 'undefined';
  const VOICE_PREF = [/google.*indonesia/i, /^google/i, /gadis.*natural/i, /gadis/i, /damayanti/i, /indonesia/i];
  const VOICE_RATE = 0.95, VOICE_PITCH = 1.1;
  const VOICE_DIR = 'assets/audio/voice/';
  let idVoice = null;
  function pickVoice() {
    const vs = window.speechSynthesis.getVoices().filter(v => /^id/i.test(v.lang) || /indonesia/i.test(v.name));
    idVoice = VOICE_PREF.map(re => vs.find(v => re.test(v.name))).find(Boolean) || vs[0] || null;
  }
  if (canSynth) {
    pickVoice();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }
  const CHEERS = ['Hore!', 'Keren!', 'Hebat!', 'Mantap!', 'Wah, pintar!'];
  const cheer = () => CHEERS[Math.floor(Math.random() * CHEERS.length)];

  // Kalimat yang diucapkan Tuti. Dipakai saat bermain dan saat menyusun daftar kalimat untuk dibuat MP3-nya.
  const SAY = {
    home: (n, baru = true) => `Halo${n ? ', ' + n : ''}! Aku Tuti si Penyu. Ayo jelajahi pulau-pulau, selesaikan misinya, dan jadi Pahlawan Siaga Tsunami!${baru ? ' Tekan Main sekarang untuk mulai.' : ''}`,
    talkOn: 'Hore! Tuti akan membacakan cerita, soal, dan penjelasan untukmu.',
    map: 'Ini Peta Kepulauan. Ketuk pulau yang ingin kamu jelajahi. Mulai dari Pulau Ilmu, ya!',
    islandHover: is => `${is.name}. ${is.theme}.`,
    islandWelcome: is => `Selamat datang di ${is.name}! Temanya ${is.theme}. Pilih misi yang sudah terbuka, ya.`,
    hint: lv => `Psst, petunjuk dari Tuti! ${lv.recap[0]}`,
    levelIntro: lv => `Misi ${levelNo(lv)}: ${lv.title}. ${lv.mission} Caranya: ${lv.how.join(' ')} Kalau sudah siap, tekan Ayo mulai!`,
    win: (lv, stars, msg, c = cheer()) => `${c} Misi selesai! Kamu dapat ${stars} bintang. ${msg} Ingat ya: ${lv.recap[0]}`,
    winMsg: stars => (stars === 3 ? 'Sempurna! Kamu benar-benar siaga.'
      : stars === 2 ? 'Bagus sekali! Sedikit lagi sempurna.'
      : 'Kamu berhasil! Main lagi untuk dapat bintang lebih banyak.'),
    cert: (n, say) => `Selamat, ${n}! ${say} Jangan lupa ceritakan ilmumu kepada keluarga, ya.`,
    quiz: (q, opts) => `${q.text} Pilihannya. ${opts.map((o, k) => `${k + 1}, ${o.text}`).join('. ')}.`,
    quizBtn: (q, opts) => `${q.text} Pilihannya. ${opts.map(o => o.text).join('. ')}`,
    account: 'Halo! Masuk dengan username dan kata sandimu untuk melanjutkan level. Belum punya akun? Pilih Daftar, lalu buat username dan kata sandi.',
    profiles: any => (any ? 'Halo! Siapa yang mau bermain? Ketuk namamu. Kalau belum ada, tulis nama dan kelasmu, lalu tekan Tambah dan main.'
      : 'Halo, teman baru! Tulis nama dan kelasmu, lalu tekan Tambah dan main.')
  };

  // Teks dipecah per kalimat. Cara memecah ini sama persis dengan yang dipakai saat menyusun daftar MP3.
  function sentencesOf(text) {
    const clean = String(text).replace(/([!?])\./g, '$1').replace(/\.\./g, '.').replace(/\s+/g, ' ');
    return (clean.match(/[^.!?]+[.!?]*/g) || [clean]).map(s => s.trim()).filter(s => /[0-9A-Za-z]/.test(s));
  }
  // Kunci file: dua hash FNV-1a 32-bit digabung, supaya nama file pendek tetapi hampir tidak mungkin bentrok.
  function voiceKey(s) {
    let a = 0x811c9dc5, b = 0x5bd1e995;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193) >>> 0;
      b = Math.imul(b ^ c, 0x5bd1e995) >>> 0;
    }
    return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
  }
  const voiceFiles = () => (window.SIAGA_VOICE && window.SIAGA_VOICE.files) || {};
  // Kalimat yang belum punya MP3 dicatat (hanya saat dicoba di komputer sendiri) supaya bisa dibuatkan nanti.
  const isDevHost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const voiceMisses = new Set();

  // Antrean bicara: setiap kalimat diputar bergantian, MP3 dulu, suara browser bila MP3 tidak ada.
  let sayQueue = [], sayBusy = false, sayToken = 0, sayAudio = null;
  const sayCache = new Map(); // kunci -> Audio yang sudah dimuat duluan, supaya antar kalimat tidak ada jeda unduh
  function preloadSay(s) {
    if (!s) return;
    const key = voiceKey(s);
    if (!voiceFiles()[key] || sayCache.has(key)) return;
    const a = new Audio();
    a.preload = 'auto';
    a.src = VOICE_DIR + key + '.mp3';
    sayCache.set(key, a);
    if (sayCache.size > 24) sayCache.delete(sayCache.keys().next().value);
  }
  function sayNext() {
    const s = sayQueue.shift();
    if (!s) { sayBusy = false; return; }
    sayBusy = true;
    const token = sayToken;
    const done = () => { if (token === sayToken) sayNext(); };
    const key = voiceKey(s);
    if (voiceFiles()[key]) {
      const a = sayCache.get(key) || new Audio(VOICE_DIR + key + '.mp3');
      sayCache.delete(key);
      sayAudio = a;
      a.onended = done;
      a.onerror = () => { if (token === sayToken) synth(s, done); };
      // Muat kalimat berikutnya selagi yang ini diputar, jadi sambungannya mulus.
      preloadSay(sayQueue[0]); preloadSay(sayQueue[1]);
      a.play().catch(() => { if (token === sayToken) synth(s, done); });
    } else {
      if (isDevHost) voiceMisses.add(s);
      preloadSay(sayQueue[0]);
      synth(s, done);
    }
  }
  function synth(s, done) {
    if (!canSynth) { done(); return; }
    const u = new SpeechSynthesisUtterance(s);
    u.lang = 'id-ID';
    u.rate = VOICE_RATE;
    u.pitch = VOICE_PITCH;
    if (idVoice) u.voice = idVoice;
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
  }
  const isSpeaking = () => sayBusy;

  // Browser baru mengizinkan suara setelah layar disentuh, jadi kalimat pertama disimpan dulu.
  let activated = false, pendingSay = '';

  function sayBtn(textToSay) {
    if (!canSpeak) return '';
    return `<button class="say-btn" type="button" data-say="${esc(textToSay)}" aria-label="Dengarkan" title="Dengarkan">${ic('sound-on')}</button>`;
  }
  function stopSpeech() {
    sayToken++;
    sayQueue = [];
    sayBusy = false;
    if (sayAudio) { sayAudio.onended = sayAudio.onerror = null; sayAudio.pause(); sayAudio = null; }
    if (canSynth) window.speechSynthesis.cancel();
  }
  // queue = true: ucapkan setelah kalimat yang sedang berjalan, tanpa memotongnya.
  function speak(textToSay, queue = false) {
    // Tombol suara di pojok atas mematikan semua bunyi, termasuk suara Tuti.
    if (!canSpeak || !textToSay || !save.sound) return;
    if (!activated) { pendingSay = textToSay; return; }
    if (!queue) stopSpeech();
    sayQueue.push(...sentencesOf(textToSay));
    preloadSay(sayQueue[0]); preloadSay(sayQueue[1]);
    if (!sayBusy) sayNext();
  }
  // Suara otomatis hanya jika pengaturan "Tuti bicara" menyala.
  function autoSay(textToSay, queue = false) { if (save.talk) speak(textToSay, queue); }
  const activate = () => {
    if (activated) return;
    activated = true;
    if (pendingSay && save.talk && save.sound) {
      const t = pendingSay;
      pendingSay = '';
      setTimeout(() => { if (!isSpeaking()) speak(t); }, 80);
    }
  };
  window.addEventListener('pointerdown', activate, true);
  window.addEventListener('keydown', activate, true);
  // Begitu anak mengetuk sesuatu (selain tombol dengarkan), suara yang sedang berjalan berhenti supaya tidak menumpuk.
  window.addEventListener('pointerdown', e => { if (activated && !e.target.closest('[data-say]')) stopSpeech(); }, true);
  // Kartu di permainan pilih dan urutkan dibacakan saat disorot kursor.
  let hoverCard = null;
  document.addEventListener('mouseover', e => {
    const c = e.target.closest('.sign-card, .seq-card');
    if (c === hoverCard) return;
    hoverCard = c;
    if (c && !c.disabled && activated) autoSay(c.textContent.trim());
  });

  // Daftar semua kalimat yang mungkin diucapkan Tuti, untuk dibuatkan MP3-nya (lihat tools/make-voice.mjs).
  async function voiceCorpus() {
    const out = new Set();
    const add = t => { if (t) sentencesOf(t).forEach(s => out.add(s)); };
    const SKIP = new Set(['ic', 'id', 'type', 'art', 'phase', 'phaseKey', 'island', 'color', 'key', 'kind', 'cls', 'shape', 'img']);
    const seen = new Set();
    const walk = (v, k) => {
      if (typeof v === 'string') { if (!SKIP.has(k) && !/^[a-z0-9_-]+$/.test(v)) add(v); return; }
      if (!v || typeof v !== 'object' || seen.has(v)) return;
      seen.add(v);
      if (Array.isArray(v)) { v.forEach(x => walk(x, k)); return; }
      Object.keys(v).forEach(key => walk(v[key], key));
      // Soal pilihan ganda dibacakan bersama nomor pilihannya; urutan pilihan diacak, jadi semua nomor disiapkan.
      if (typeof v.text === 'string' && Array.isArray(v.options)) {
        add(SAY.quizBtn(v, v.options));
        v.options.forEach(o => { for (let k = 1; k <= v.options.length; k++) add(`${k}, ${o.text}.`); });
      }
    };
    walk(ISLANDS); walk(LEVELS); walk(TEST_A); walk(TEST_B);
    CHEERS.forEach(add);
    ['', 'Pahlawan Siaga'].forEach(n => add(SAY.home(n)));
    add(SAY.talkOn); add(SAY.map); add(SAY.account); add(SAY.profiles(true)); add(SAY.profiles(false));
    add('Tidak apa-apa.');
    ISLANDS.forEach(is => { add(SAY.islandHover(is)); add(SAY.islandWelcome(is)); add(certInfo(is.id).say); });
    ['full', 'core'].forEach(k => add(certInfo(k).say));
    add(SAY.cert('Pahlawan Siaga', ''));
    LEVELS.forEach(lv => {
      add(SAY.levelIntro(lv)); add(SAY.hint(lv));
      [1, 2, 3].forEach(st => add(SAY.win(lv, st, SAY.winMsg(st), CHEERS[0])));
    });
    if (window.SiagaExplain && window.SiagaExplain.corpus) window.SiagaExplain.corpus().forEach(add);
    if (window.SiagaIntro && window.SiagaIntro.corpus) window.SiagaIntro.corpus().forEach(add);
    // Teks lain yang tertulis langsung di kode (judul umpan balik, pesan gagal, dan lainnya).
    for (const f of ['frontend/js/game.js', 'frontend/js/explain.js', 'frontend/js/intro.js']) {
      try {
        const src = await (await fetch(f, { cache: 'no-store' })).text();
        const re = /'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\$]|\\.|\$(?!\{))*)`/g;
        let m;
        while ((m = re.exec(src))) {
          const t = (m[1] !== undefined ? m[1] : m[2]).replace(/\\(.)/g, '$1');
          if (t.length > 3 && / [a-z]/.test(t) && !/[<>{}=;|]/.test(t)) add(t);
        }
      } catch (e) { /* abaikan */ }
    }
    voiceMisses.forEach(s => out.add(s));
    return [...out].filter(s => s.length <= 600);
  }
  window.SiagaVoice = {
    auto: t => autoSay(t), stop: stopSpeech,
    key: voiceKey, sentences: sentencesOf, corpus: voiceCorpus, misses: () => [...voiceMisses],
    // Dipakai bersama tools/make-voice.mjs serve: mengirim daftar kalimat beserta kunci file MP3-nya.
    exportCorpus: async () => {
      const list = (await voiceCorpus()).map(t => ({ k: voiceKey(t), s: t }));
      const res = await fetch('/__voice-corpus', { method: 'POST', body: JSON.stringify(list) });
      return res.ok ? list.length + ' kalimat tersimpan' : 'Gagal: jalankan node tools/make-voice.mjs serve';
    }
  };
  let greetedFor = null, mapGreeted = false;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    speak(b.dataset.say);
  }, true);

  /* ----- Statistik belajar per misi (untuk Laporan Belajar) ----- */
  function recordPlay(lv, kind, mistakes = 0) {
    const k = String(lv.id);
    const st = save.stats[k] || (save.stats[k] = { plays: 0, wins: 0, fails: 0, mistakes: 0 });
    if (kind === 'start') st.plays++;
    else if (kind === 'win') { st.wins++; st.mistakes += mistakes; }
    else if (kind === 'fail') { st.fails++; st.mistakes += mistakes; }
    persist();
  }

  /* ----- Tes Siaga: tes awal dan tes akhir untuk mengukur hasil belajar ----- */
  // Paket A untuk Tes Awal, Paket B untuk Tes Akhir: topik dan tingkat kesulitan setara, soal berbeda.
  const TEST_A = [
    { topic: 'Tanda alam', text: 'Kamu di pantai dan merasakan gempa yang lama dan kuat. Apa yang kamu lakukan?',
      options: ['Menunggu bunyi sirene', 'Langsung pergi ke tempat tinggi', 'Melihat laut dulu'], ok: 1 },
    { topic: 'Tanda alam', text: 'Air laut tiba-tiba surut jauh dari pantai. Itu tanda apa?',
      options: ['Waktunya mencari ikan', 'Tsunami mungkin datang', 'Air laut sedang tenang'], ok: 1 },
    { topic: 'Mitigasi', text: 'Mana yang termasuk mitigasi struktural?',
      options: ['Latihan evakuasi', 'Menanam hutan mangrove', 'Membuat peta evakuasi'], ok: 1 },
    { topic: 'Mitigasi', text: 'Mana yang termasuk mitigasi non-struktural?',
      options: ['Membangun tanggul', 'Membangun menara evakuasi', 'Latihan evakuasi rutin di sekolah'], ok: 2 },
    { topic: 'Tindakan', text: 'Gelombang pertama sudah surut. Bolehkah langsung pulang?',
      options: ['Boleh, sudah aman', 'Tunggu kabar resmi dari BMKG atau BPBD', 'Pulang kalau rumahnya dekat'], ok: 1 },
    { topic: 'Informasi', text: 'Ada pesan berantai: "Tsunami 30 meter datang!" Apa yang kamu lakukan?',
      options: ['Langsung menyebarkannya', 'Mengecek ke BMKG atau BPBD', 'Mengabaikan semua informasi'], ok: 1 },
    { topic: 'Tindakan', text: 'Mana isi tas siaga yang paling tepat?',
      options: ['Dokumen, air, makanan, senter, P3K, dan radio', 'Mainan dan camilan', 'Televisi kecil'], ok: 0 },
    { topic: 'Hitung waktu', text: 'Gelombang akan tiba 8 menit lagi dan tempat aman berjarak 1 km. Apa pilihan terbaik?',
      options: ['Naik mobil di jalan yang macet', 'Langsung berjalan cepat ke tempat aman terdekat', 'Bersiap-siap dulu 10 menit'], ok: 1 }
  ];
  const TEST_B = [
    { topic: 'Tanda alam', text: 'Setelah gempa, kamu mendengar suara gemuruh keras dari arah laut. Apa artinya?',
      options: ['Akan turun hujan', 'Tanda bahaya, segera pergi ke tempat tinggi', 'Ada kapal besar lewat'], ok: 1 },
    { topic: 'Tanda alam', text: 'Gempa di dekat pantai terasa sangat kuat sampai kamu sulit berdiri. Apa yang kamu lakukan setelah guncangan berhenti?',
      options: ['Langsung pergi ke tempat tinggi', 'Kembali bermain di pantai', 'Menunggu kabar dari teman'], ok: 0 },
    { topic: 'Mitigasi', text: 'Mana yang termasuk mitigasi struktural?',
      options: ['Membangun menara evakuasi', 'Membuat poster edukasi', 'Latihan evakuasi di sekolah'], ok: 0 },
    { topic: 'Mitigasi', text: 'Mana yang termasuk mitigasi non-struktural?',
      options: ['Membangun pemecah gelombang', 'Membuat peta dan rambu jalur evakuasi', 'Membangun tanggul'], ok: 1 },
    { topic: 'Tindakan', text: 'Kamu sudah sampai di bukit dan gelombang pertama terlihat surut. Apa yang kamu lakukan?',
      options: ['Turun melihat pantai', 'Tetap di bukit sampai ada kabar resmi', 'Pulang mengambil mainan'], ok: 1 },
    { topic: 'Informasi', text: 'Dari mana peringatan dini tsunami yang bisa dipercaya?',
      options: ['BMKG dan BPBD', 'Pesan berantai di grup', 'Akun media sosial tanpa nama'], ok: 0 },
    { topic: 'Tindakan', text: 'Apa yang sebaiknya disiapkan keluarga sebelum bencana?',
      options: ['Tas siaga dan titik kumpul keluarga', 'Daftar film favorit', 'Tiket liburan'], ok: 0 },
    { topic: 'Hitung waktu', text: 'Gelombang akan tiba 10 menit lagi. Berjalan ke bukit butuh 6 menit, tetapi ayah ingin berkemas dulu 8 menit. Apa yang sebaiknya dilakukan?',
      options: ['Berkemas dulu 8 menit, lalu berjalan', 'Langsung berjalan ke bukit sekarang', 'Menunggu di rumah'], ok: 1 }
  ];
  const TEST_TOPICS = ['Tanda alam', 'Mitigasi', 'Tindakan', 'Informasi', 'Hitung waktu'];
  const testSet = kind => (kind === 'post' ? TEST_B : TEST_A);
  // Tes Akhir terbuka setelah Tes Awal dikerjakan dan semua misi Jalur Inti tuntas.
  const postOpen = () => !!save.tests.pre && coreDone();
  // Skor per topik (persen) dari jawaban yang tersimpan.
  function topicScores(t, kind) {
    const qs = testSet(kind);
    const out = {};
    TEST_TOPICS.forEach(tp => {
      const idx = qs.map((q, i) => (q.topic === tp ? i : -1)).filter(i => i >= 0);
      const right = idx.filter(i => t.answers && t.answers[i] === qs[i].ok).length;
      out[tp] = idx.length ? Math.round(right / idx.length * 100) : 0;
    });
    return out;
  }

  function showTestMenu() {
    if (!store.current) { askAccount(); return; }
    navMark('tests', showTestMenu);
    const t = save.tests, open = postOpen();
    const score = x => `Hasilmu: <b>${x.score} dari ${x.total} benar</b> (${esc(x.date)}).`;
    render(`<div class="doc narrow">
      <div class="doc-head"><h1>Tes Siaga</h1>
        <p>${TEST_A.length} soal singkat untuk melihat seberapa siap kamu menghadapi tsunami. Soal di kedua tes berbeda.</p></div>
      <ul class="choices">
        <li class="choice">${ic('flag')}<div><h2>Tes Awal</h2><p>${t.pre ? score(t.pre) : 'Kerjakan sebelum bermain. Tidak apa-apa kalau belum tahu jawabannya.'}</p></div>
          <button class="btn ${t.pre ? '' : 'go'}" id="preBtn" type="button">${t.pre ? 'Ulangi' : 'Kerjakan'}</button></li>
        <li class="choice ${open ? '' : 'off'}">${ic(open ? 'trophy' : 'lock')}<div><h2>Tes Akhir</h2><p>${t.post ? score(t.post)
          : open ? 'Semua misi Inti sudah tuntas. Tunjukkan kemajuanmu!'
          : !t.pre ? 'Terkunci. Kerjakan Tes Awal dulu, lalu tuntaskan semua misi Inti.' : `Terkunci. Tuntaskan semua misi Inti dulu, sekarang ${coreCount()} dari ${CORE.size}.`}</p></div>
          <button class="btn ${open && !t.post ? 'go' : ''}" id="postBtn" type="button" ${open ? '' : 'disabled'}>${t.post ? 'Ulangi' : 'Kerjakan'}</button></li>
      </ul></div>`);
    $('#preBtn').onclick = () => { sfx.click(); showTest('pre'); };
    $('#postBtn').onclick = () => { sfx.click(); showTest('post'); };
  }

  function showTest(kind) {
    navMark('test:' + kind, () => showTest(kind));
    const QS = testSet(kind);
    const label = kind === 'pre' ? 'Tes Awal' : 'Tes Akhir';
    const answers = [];
    const known = save.name && save.cls;
    render(`<div class="doc narrow">
      <div class="doc-head"><h1>${label}</h1></div>
      ${known ? '' : `<div class="panel" id="tWho"><p>Isi nama dan kelasmu supaya hasilnya tercatat di Laporan Belajar.</p>
        <div class="fields"><label class="field">Nama<input id="tName" maxlength="40" value="${esc(save.name)}" autocomplete="off"></label>
          <label class="field">Kelas<input id="tCls" maxlength="20" value="${esc(save.cls)}" autocomplete="off" placeholder="contoh: 5A"></label></div></div>`}
      <div id="tStage"></div></div>`);
    // Anak memilih dulu, lalu menekan Lanjut. Salah ketuk masih bisa diperbaiki sebelum pindah soal.
    const ask = i => {
      const q = QS[i];
      let pick = -1;
      $('#tStage').innerHTML = `<p class="land-prog" style="--lv:var(--sea-2)">${pips(i + 1, QS.length)} Soal ${i + 1} dari ${QS.length}</p>
        <div class="t-ask"><p class="t-q">${esc(q.text)}</p>${sayBtn(q.text + ' Pilihannya: ' + q.options.join('. '))}</div>
        <div class="t-opts">${q.options.map((o, k) => `<button class="t-opt tap" data-k="${k}" type="button" aria-pressed="false"><i>${k + 1}</i><span>${esc(o)}</span></button>`).join('')}</div>
        <div class="row"><button class="btn go" id="tNext" type="button" disabled>${i + 1 < QS.length ? `Lanjut ${ic('arrow-right')}` : `Selesai ${ic('check')}`}</button></div>`;
      $$('#tStage .t-opt').forEach(b => b.addEventListener('click', () => {
        pick = Number(b.dataset.k);
        sfx.click();
        $$('#tStage .t-opt').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        $('#tNext').disabled = false;
      }));
      $('#tNext').onclick = () => {
        answers.push(pick);
        sfx.click();
        window.scrollTo(0, 0);
        if (i + 1 < QS.length) ask(i + 1); else done();
      };
    };
    const done = () => {
      if (!known) {
        save.name = $('#tName').value.trim() || save.name;
        save.cls = $('#tCls').value.trim();
        $('#tWho').remove();
      }
      const score = answers.filter((a, i) => a === QS[i].ok).length;
      save.tests[kind] = { score, total: QS.length, date: new Date().toLocaleDateString('id-ID'), answers, paket: kind === 'post' ? 'B' : 'A' };
      persist();
      updateHeader();
      $('#tStage').innerHTML = `<div class="wl-talk">${tutiFace('proud')}<div class="bubble to-left"><h2>${score} dari ${QS.length} benar</h2>
          <p>${kind === 'pre' ? 'Terima kasih! Sekarang bermainlah, lalu kerjakan Tes Akhir untuk melihat kemajuanmu.'
            : save.tests.pre ? `Di Tes Awal kamu menjawab ${save.tests.pre.score} soal dengan benar. Baca lagi jawabannya di bawah, ya.` : 'Baca lagi jawabannya di bawah, ya.'}</p></div></div>
        ${kind === 'pre' ? '' : `<ol class="test-review">${QS.map((q, i) => `<li class="${answers[i] === q.ok ? 'ok' : 'no'}">${ic(answers[i] === q.ok ? 'check' : 'cross')}<span>${esc(q.text)}<br><b>Jawaban tepat: ${esc(q.options[q.ok])}</b></span></li>`).join('')}</ol>`}
        <div class="row"><button class="btn go" id="tPlay" type="button">${ic('map')} Ke Peta Kepulauan</button>
          <button class="btn" id="tReport" type="button">${ic('monitor')} Laporan Belajar</button></div>`;
      sfx.win();
      $('#tPlay').onclick = () => { sfx.click(); showMap(); };
      $('#tReport').onclick = () => { sfx.click(); showReport(); };
    };
    ask(0);
  }

  /* ----- Untuk guru dan orang tua ----- */
  function showTeacher() {
    navMark('teacher', showTeacher);
    const row = (icon, title, text, btn) => `<li class="choice">${ic(icon)}<div><h2>${title}</h2><p>${text}</p></div>${btn}</li>`;
    render(`<div class="doc">
      <div class="doc-head"><h1>Untuk guru</h1>
        <p>Untuk satu atau dua kali pelajaran, cukup pakai Jalur Inti: ${CORE.size} misi bertanda Inti dari ${LEVELS.length} misi. Misi lain adalah bonus.</p></div>
      <ul class="choices">
        ${store.current ? row('monitor', 'Laporan Belajar', `Bintang, kesalahan, dan hasil tes milik ${esc(save.name || 'pemain ini')}. Bisa dicetak atau diunduh sebagai CSV.`, '<button class="btn" id="reportBtn" type="button">Buka laporan</button>') : ''}
        ${row('family', 'Laporan Kelas', 'Rekap semua siswa yang bermain di perangkat ini, termasuk misi yang paling banyak salah.', '<button class="btn" id="classRepBtn" type="button">Buka rekap</button>')}
        ${store.current ? row('doc', 'Tes Siaga', 'Tes Awal sebelum bermain dan Tes Akhir sesudahnya, untuk melihat kenaikan pemahaman per topik.', '<button class="btn" id="testBtnHome" type="button">Buka tes</button>') : ''}
      </ul>
      <section><h2>Alur di kelas</h2>
        <ol class="steps two">
          <li><span><b>Siswa membuat akun</b>Cukup username, kelas, dan kata sandi. Tidak perlu email. Setelah itu kerjakan Tes Awal.</span></li>
          <li><span><b>Main misi Inti</b>Siswa yang butuh waktu lebih bisa menyalakan Mode santai di Pengaturan.</span></li>
          <li><span><b>Bahas bersama</b>Buka Laporan Kelas, lalu diskusikan misi yang paling banyak salah.</span></li>
          <li><span><b>Tes Akhir</b>Terbuka setelah semua misi Inti tuntas. Unduh CSV untuk disimpan.</span></li>
        </ol></section>
      <section><h2>Isi Jalur Inti</h2><div class="panel table-wrap"><table class="report-table">
        <thead><tr><th>Pulau</th><th>Tema</th><th>Misi Inti</th></tr></thead>
        <tbody>${ISLANDS.map(is => ({ is, core: levelsOf(is.id).filter(lv => CORE.has(String(lv.id))) })).filter(x => x.core.length)
          .map(x => `<tr><td><b>${esc(x.is.name)}</b></td><td>${esc(x.is.theme)}</td><td>${x.core.map(lv => `${levelNo(lv)}. ${esc(lv.title)}`).join('<br>')}</td></tr>`).join('')}</tbody></table></div></section>
    </div>`);
    const on = (id, fn) => { const b = $(id); if (b) b.onclick = () => { sfx.click(); fn(); }; };
    on('#reportBtn', showReport);
    on('#classRepBtn', showClassReport);
    on('#testBtnHome', showTestMenu);
  }

  /* ----- Laporan Belajar: pengolahan data hasil bermain menjadi informasi untuk guru ----- */
  function reportData() {
    const islands = ISLANDS.map(is => {
      const list = levelsOf(is.id);
      const done = list.filter(lv => starsOf(lv) > 0).length;
      const stars = totalStars(list);
      const agg = list.reduce((a, lv) => { const s = save.stats[String(lv.id)] || {}; a.plays += s.plays || 0; a.mistakes += s.mistakes || 0; a.fails += s.fails || 0; return a; }, { plays: 0, mistakes: 0, fails: 0 });
      return { is, total: list.length, done, stars, max: list.length * 3, ...agg };
    });
    const hard = LEVELS.map(lv => ({ lv, s: save.stats[String(lv.id)] }))
      .filter(x => x.s && x.s.mistakes > 0)
      .sort((a, b) => b.s.mistakes - a.s.mistakes || b.s.fails - a.s.fails)
      .slice(0, 3);
    const pre = save.tests.pre, post = save.tests.post;
    return { islands, hard, pre, post };
  }

  function showReport() {
    navMark('report', showReport);
    const d = reportData();
    const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
    const testCell = t => (t ? `${t.score}/${t.total} (${pct(t.score, t.total)}%)` : 'belum');
    const gain = d.pre && d.post ? pct(d.post.score, d.post.total) - pct(d.pre.score, d.pre.total) : null;
    render(`<div class="doc report">
      <div class="doc-head"><h1>Laporan Belajar</h1>
        <p>Ringkasan hasil bermain untuk guru dan orang tua.</p></div>
      <div class="panel">
        <div class="report-who"><span>Nama: <b>${esc(save.name || '-')}</b></span><span>Kelas: <b>${esc(save.cls || '-')}</b></span><span>Bintang: <b>${totalStars()} dari ${MAX_STARS}</b></span></div>
        <h2>Tes Siaga</h2>
        ${reportTests([['Tes Awal', testCell(d.pre)], ['Tes Akhir', testCell(d.post)], ['Kenaikan', points(gain), gain]])}
        ${d.pre && d.post ? `<div class="table-wrap"><table class="report-table">
          <thead><tr><th>Topik</th><th>Tes Awal</th><th>Tes Akhir</th><th>Kenaikan</th></tr></thead>
          <tbody>${TEST_TOPICS.map(tp => { const a = topicScores(d.pre, 'pre')[tp], b = topicScores(d.post, 'post')[tp];
            return `<tr><td>${esc(tp)}</td><td>${a}%</td><td>${b}%</td><td class="${trend(b - a)}">${points(b - a)}</td></tr>`; }).join('')}</tbody>
        </table></div>` : '<p class="muted-note">Kenaikan per topik muncul setelah Tes Awal dan Tes Akhir dikerjakan.</p>'}
        <h2>Penguasaan per pulau</h2>
        <div class="table-wrap"><table class="report-table">
          <thead><tr><th>Pulau</th><th>Misi tuntas</th><th>Bintang</th><th>Dimainkan</th><th>Kesalahan</th></tr></thead>
          <tbody>${d.islands.map(r => `<tr data-island="${r.is.id}"><td>${esc(r.is.name.replace('Pulau ', ''))}</td>
            <td><span class="bar"><i style="width:${pct(r.done, r.total)}%"></i></span>${r.done}/${r.total}</td>
            <td>${r.stars}/${r.max}</td><td>${r.plays} kali</td><td>${r.mistakes}</td></tr>`).join('')}</tbody>
        </table></div>
        <h2>Perlu diulang</h2>
        ${d.hard.length ? `<ol class="report-hard">${d.hard.map(x => `<li><b>${esc(islandOf(x.lv).name)}, misi ${levelNo(x.lv)}: ${esc(x.lv.title)}</b>
            <span>${x.s.mistakes} kesalahan, ${x.s.fails} kali gagal. Ingat: ${esc(x.lv.recap[0])}</span></li>`).join('')}</ol>`
          : '<p>Belum ada data kesalahan. Mainkan beberapa misi dulu.</p>'}
        <div class="row"><button class="btn go" id="csvBtn" type="button">${ic('doc')} Unduh CSV</button>
          <button class="btn" id="printRep" type="button">${ic('print')} Cetak</button>
          <button class="btn" id="classRepBtn" type="button">${ic('family')} Laporan Kelas</button></div>
      </div>
    </div>`);
    $('#csvBtn').onclick = () => downloadCsv(d);
    $('#printRep').onclick = () => window.print();
    $('#classRepBtn').onclick = () => { sfx.click(); showClassReport(); };
  }
  // Selisih nilai tes: naik hijau, turun merah, sama ditulis "tetap".
  const trend = v => (v > 0 ? 'up' : v < 0 ? 'down' : '');
  const points = v => (v === null ? '-' : v ? `${v > 0 ? '+' : ''}${v} poin` : 'tetap');
  // Deretan angka ringkas di atas laporan: [label, nilai, selisih untuk warna].
  const reportTests = rows => `<dl class="report-tests">${rows.map(([k, v, g]) => `<div><dt>${k}</dt><dd class="${trend(g)}">${v}</dd></div>`).join('')}</dl>`;

  function downloadCsv(d) {
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [['Nama', 'Kelas', 'Pulau', 'Misi', 'Judul misi', 'Bintang', 'Dimainkan', 'Menang', 'Gagal', 'Kesalahan']];
    LEVELS.forEach(lv => {
      const s = save.stats[String(lv.id)] || {};
      rows.push([save.name, save.cls, islandOf(lv).name, levelNo(lv), lv.title, starsOf(lv), s.plays || 0, s.wins || 0, s.fails || 0, s.mistakes || 0]);
    });
    rows.push([]);
    rows.push(['Tes Awal', d.pre ? `${d.pre.score}/${d.pre.total}` : '', 'Tes Akhir', d.post ? `${d.post.score}/${d.post.total}` : '']);
    const csv = '﻿' + rows.map(r => r.map(q).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `laporan-nusa-siaga-${(save.name || 'pemain').replace(/\s+/g, '-').toLowerCase()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }


  /* ----- Profil siswa: beberapa pemain di satu perangkat ----- */
  const starsSum = p => LEVELS.reduce((a, lv) => a + (Number(p.stars[lv.id]) || 0), 0);

  function showProfiles() {
    navMark('profiles', showProfiles);
    // Profil akun online tidak ditampilkan di daftar; aksesnya lewat kartu akun.
    const guestOk = !(REQUIRE_ACCOUNT && cloudOn());
    const list = guestOk ? Object.entries(store.profiles).filter(([id]) => !id.startsWith('g_')) : [];
    const c = cloud();
    const title = guestOk ? (list.length ? 'Siapa yang bermain?' : 'Siapa namamu, Kapten?')
      : c.user ? 'Akunmu' : emailMode === 'daftar' ? 'Buat akunmu' : 'Masuk ke akunmu';
    render(`<div class="doc">
      <div class="enter"><div>
        <div class="doc-head"><h1>${title}</h1>
          <p>${guestOk ? 'Setiap siswa punya bintang, tes, dan laporan sendiri.' : c.user ? 'Bintang dan misimu tersimpan online.' : 'Dengan akun, bintang dan misimu tersimpan dan bisa dilanjutkan di perangkat mana saja.'}</p></div>
        ${accountCardHtml()}
        ${guestOk ? `${list.length ? `<ul class="profile-list">${list.map(([id, p]) => `<li class="${id === store.current ? 'active' : ''}">
            <button class="profile-pick tap" data-id="${id}" type="button"><span class="lb-ava" aria-hidden="true">${esc((p.name || '?').charAt(0).toUpperCase())}</span>
              <span class="pf-name"><b>${esc(p.name)}</b><small>${p.cls ? `Kelas ${esc(p.cls)}` : 'Kelas belum diisi'}</small></span>
              <span class="lb-stars">${ic('star')} ${starsSum(p)}</span></button>
            <button class="pf-del" data-id="${id}" type="button" aria-label="Hapus ${esc(p.name)}" title="Hapus">${ic('cross')}</button></li>`).join('')}</ul>` : ''}
        <form class="panel" id="pfForm">${list.length ? '<h2>Pemain baru</h2>' : ''}
          <div class="fields"><label class="field">Nama<input id="pfName" maxlength="40" required autocomplete="off"></label>
            <label class="field">Kelas<input id="pfCls" maxlength="20" autocomplete="off" placeholder="contoh: 5A"></label></div>
          <div class="row"><button class="btn go" type="submit">Tambah dan main</button></div></form>` : ''}
      </div>${tuti({ mood: 'happy', pose: 'wave' })}</div>
    </div>`);
    autoSay(guestOk ? SAY.profiles(list.length > 0) : SAY.account);
    $$('.profile-pick').forEach(b => b.addEventListener('click', () => { sfx.click(); useProfile(b.dataset.id); enterGame(); }));
    $$('.pf-del').forEach(b => b.addEventListener('click', () => {
      const p = store.profiles[b.dataset.id];
      openModal(`<h2>Hapus ${esc(p.name)}?</h2>
        <p>Bintang, hasil tes, dan laporan milik ${esc(p.name)} ikut terhapus dan tidak bisa dikembalikan.</p>
        <div class="row"><button class="btn" id="delNo" type="button">Batal</button>
          <button class="btn danger" id="delYes" type="button">Hapus ${esc(p.name)}</button></div>`, { label: `Hapus ${p.name}?` });
      $('#delNo').onclick = closeModal;
      $('#delYes').onclick = () => {
        delete store.profiles[b.dataset.id];
        if (store.current === b.dataset.id) useProfile(Object.keys(store.profiles)[0] || null);
        persist();
        closeModal();
        updateHeader();
        showProfiles();
      };
    }));
    if ($('#pfForm')) $('#pfForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#pfName').value.trim();
      if (!name) return;
      const id = newProfileId();
      store.profiles[id] = blankProfile(name, $('#pfCls').value.trim());
      useProfile(id);
      sfx.good();
      enterGame();
    });
    bindAccountCard();
    screenName = 'profiles';
  }

  // Setelah memilih pemain atau masuk akun: pemain baru melihat perahunya dulu, pemain lama langsung ke beranda.
  function enterGame() {
    save.welcomed = true;
    persist();
    updateHeader();
    if (!totalStars() && !save.introSeen) showReady(); else showHome();
  }

  /* ----- Laporan Kelas: rekap semua profil di perangkat ini ----- */
  function classData() {
    const pct = t => (t ? Math.round(t.score / t.total * 100) : null);
    const rows = Object.values(store.profiles).map(p => {
      const pre = pct(p.tests.pre), post = pct(p.tests.post);
      return {
        p, pre, post, gain: pre !== null && post !== null ? post - pre : null,
        done: LEVELS.filter(lv => (p.stars[lv.id] || 0) > 0).length, stars: starsSum(p)
      };
    });
    const avg = key => { const v = rows.map(r => r[key]).filter(x => x !== null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
    const mistakes = {};
    Object.values(store.profiles).forEach(p => Object.entries(p.stats).forEach(([id, st]) => { mistakes[id] = (mistakes[id] || 0) + (st.mistakes || 0); }));
    const hard = Object.entries(mistakes).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([id, n]) => ({ lv: LEVEL_BY_ID[id], n })).filter(x => x.lv);
    return { rows, avg: { pre: avg('pre'), post: avg('post'), gain: avg('gain'), stars: avg('stars'), done: avg('done') }, hard };
  }

  function showClassReport() {
    navMark('classReport', showClassReport);
    const d = classData();
    const cell = v => (v === null ? '-' : `${v}%`);
    render(`<div class="doc report">
      <div class="doc-head"><h1>Laporan Kelas</h1>
        <p>Rekap semua siswa yang bermain di perangkat ini. Unduh CSV dari setiap perangkat untuk digabung.</p></div>
      <div class="panel">
        <h2>Rata-rata kelas</h2>
        ${reportTests([['Tes Awal', cell(d.avg.pre)], ['Tes Akhir', cell(d.avg.post)], ['Kenaikan', points(d.avg.gain), d.avg.gain]])}
        <p class="muted-note">Kenaikan hanya menghitung siswa yang sudah mengerjakan kedua tes.</p>
        <h2>Siswa</h2>
        <div class="table-wrap"><table class="report-table">
          <thead><tr><th>Nama</th><th>Kelas</th><th>Tes Awal</th><th>Tes Akhir</th><th>Kenaikan</th><th>Misi tuntas</th><th>Bintang</th></tr></thead>
          <tbody>${d.rows.length ? d.rows.map(r => `<tr><td>${esc(r.p.name)}</td><td>${esc(r.p.cls || '-')}</td><td>${cell(r.pre)}</td><td>${cell(r.post)}</td>
            <td class="${trend(r.gain)}">${points(r.gain)}</td><td>${r.done}/${LEVELS.length}</td><td>${r.stars}</td></tr>`).join('') : '<tr><td colspan="7">Belum ada siswa.</td></tr>'}</tbody>
        </table></div>
        <h2>Misi yang paling banyak salah</h2>
        ${d.hard.length ? `<ol class="report-hard">${d.hard.map(x => `<li><b>${esc(islandOf(x.lv).name)}, misi ${levelNo(x.lv)}: ${esc(x.lv.title)}</b>
            <span>${x.n} kesalahan dari semua siswa. Bahas lagi: ${esc(x.lv.recap[0])}</span></li>`).join('')}</ol>`
          : '<p>Belum ada data kesalahan.</p>'}
        <div class="row"><button class="btn go" id="classCsv" type="button">${ic('doc')} Unduh CSV kelas</button>
          <button class="btn" id="classPrint" type="button">${ic('print')} Cetak</button></div>
      </div>
    </div>`);
    $('#classCsv').onclick = () => downloadClassCsv(d);
    $('#classPrint').onclick = () => window.print();
  }

  function downloadClassCsv(d) {
    const q = v => `"${String(v === null || v === undefined ? '' : v).replace(/"/g, '""')}"`;
    const rows = [['Nama', 'Kelas', 'Tes Awal (%)', 'Tes Akhir (%)', 'Kenaikan (poin)', 'Misi tuntas', 'Jumlah misi', 'Bintang']];
    d.rows.forEach(r => rows.push([r.p.name, r.p.cls, r.pre, r.post, r.gain, r.done, LEVELS.length, r.stars]));
    rows.push([]);
    rows.push(['Rata-rata kelas', '', d.avg.pre, d.avg.post, d.avg.gain, d.avg.done, LEVELS.length, d.avg.stars]);
    const csv = '﻿' + rows.map(r => r.map(q).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `laporan-kelas-nusa-siaga-${new Date().toLocaleDateString('sv-SE')}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }


  /* ----- Akun online: login Google/email, sinkron progres, papan peringkat realtime (lihat cloud.js) ----- */
  const cloud = () => window.SiagaCloud;
  const cloudOn = () => !!(cloud() && cloud().enabled);
  const cloudId = uid => 'g_' + uid;
  let screenName = '';
  let pendingLogin = false, linking = false, emailMode = 'masuk', pendingCls = '';
  // Login Google disimpan tetapi tidak ditampilkan. Ubah ke true untuk menampilkannya lagi.
  const AUTH_GOOGLE = false;
  // Pemain wajib punya akun (username + kata sandi) sebelum masuk peta dan bermain misi.
  // Kalau layanan online tidak tersedia (misalnya tanpa internet), game tetap bisa dimainkan sebagai tamu.
  const REQUIRE_ACCOUNT = true;
  // Firebase memakai akun email; username diubah menjadi alamat buatan ini (tidak pernah dikirimi email).
  const USER_DOMAIN = 'pemain.nusasiaga.id';
  const USERNAME_RE = /^[a-z0-9._]{3,20}$/;
  const usernameOf = email => String(email || '').replace('@' + USER_DOMAIN, '');
  const accountActive = () => !!(cloudOn() && cloud().user && store.current === cloudId(cloud().user.uid));
  // Selama Firebase masih memeriksa login, akun yang tersimpan di perangkat dianggap masih masuk.
  const checkingLogin = () => cloudOn() && !cloud().state.ready && (store.current || '').startsWith('g_');
  const needAccount = () => REQUIRE_ACCOUNT && cloudOn() && !accountActive() && !checkingLogin();

  // Nama di papan peringkat selalu username, bukan nama yang ditulis anak untuk tes atau sertifikat.
  const publicName = name => USERNAME_RE.test(name) ? name : 'pemain';
  const myPublicName = () => publicName(usernameOf(cloudOn() && cloud().user && cloud().user.email));
  function cloudPayload() {
    const p = store.profiles[store.current];
    return {
      name: myPublicName(), stars: starsSum(p),
      done: LEVELS.filter(lv => (p.stars[lv.id] || 0) > 0).length,
      progress: { name: p.name, cls: p.cls, stars: p.stars, explained: p.explained, stats: p.stats, tests: p.tests }
    };
  }
  function pushCloud() {
    const u = cloudOn() && cloud().user;
    if (u && store.current === cloudId(u.uid)) cloud().saveProgress(cloudPayload());
  }
  // Gabungkan progres online ke profil di perangkat: bintang tertinggi yang dipakai, tidak ada yang hilang.
  function mergeProgress(p, d) {
    if (!d) return;
    Object.entries(d.stars || {}).forEach(([k, v]) => { p.stars[k] = Math.max(p.stars[k] || 0, Number(v) || 0); });
    Object.assign(p.explained, d.explained || {});
    ['pre', 'post'].forEach(k => { if (d.tests && d.tests[k] && !p.tests[k]) p.tests[k] = d.tests[k]; });
    Object.entries(d.stats || {}).forEach(([k, st]) => { const cur = p.stats[k]; if (!cur || (st.plays || 0) > (cur.plays || 0)) p.stats[k] = st; });
    if (d.name) p.name = d.name;
    if (d.cls) p.cls = d.cls;
  }
  async function linkCloudUser(u) {
    if (linking) return;
    linking = true;
    try {
      const id = cloudId(u.uid);
      const guestId = store.current && !store.current.startsWith('g_') ? store.current : null;
      if (!store.profiles[id]) store.profiles[id] = blankProfile((u.name || usernameOf(u.email) || 'Pemain').slice(0, 40), pendingCls);
      pendingCls = '';
      let d = null;
      try { d = await cloud().loadProgress(); } catch (e) {
        showFeedback({ good: false, title: 'Progres online belum bisa dimuat', text: cloud().errorText(e) });
      }
      mergeProgress(store.profiles[id], d);
      const guest = guestId && store.profiles[guestId];
      useProfile(id);
      persist();
      updateHeader();
      enterGame();
      // Akun baru dan sebelumnya bermain sebagai tamu: tawarkan membawa bintangnya.
      if (!d && guest && starsSum(guest) > 0) {
        openModal(`<h2>Bawa bintangmu?</h2>
          <p>Sebelumnya kamu bermain sebagai <b>${esc(guest.name)}</b> dengan ${starsSum(guest)} bintang. Bawa bintang itu ke akun ini?</p>
          <div class="row"><button class="btn go" id="carryYes" type="button">Ya, bawa</button>
            <button class="btn" id="carryNo" type="button">Tidak</button></div>`, { label: 'Bawa bintangmu?', close: false });
        $('#carryNo').onclick = closeModal;
        $('#carryYes').onclick = () => {
          mergeProgress(store.profiles[id], { stars: guest.stars, explained: guest.explained, stats: guest.stats, tests: guest.tests, cls: guest.cls });
          useProfile(id);
          persist();
          updateHeader();
          closeModal();
          showHome();
          showFeedback({ good: true, title: 'Progres dibawa!', text: 'Bintangmu sekarang tersimpan online.' });
        };
      }
    } finally {
      linking = false;
    }
  }
  function onCloudEvent(e) {
    const type = e.detail && e.detail.type;
    const c = cloud();
    if (!c) return;
    if (type === 'auth' || type === 'init') {
      const u = c.user;
      if (u && (pendingLogin || store.current === cloudId(u.uid))) {
        const fresh = pendingLogin;
        pendingLogin = false;
        if (fresh || !linking) {
          if (fresh) linkCloudUser(u);
          else {
            // Muat ulang halaman saat sudah login: gabungkan progres online diam-diam tanpa pindah layar.
            c.loadProgress().then(d => {
              const before = totalStars();
              mergeProgress(store.profiles[cloudId(u.uid)], d);
              useProfile(cloudId(u.uid));
              persist();
              updateHeader();
              // Bintang dari perangkat lain ikut tampil di beranda dan peta.
              if (totalStars() !== before) { if (screenName === 'home') showHome(); else if (screenName === 'map') showMap(); }
            }).catch(() => {});
          }
        }
        return;
      }
      // Hanya dianggap keluar setelah Firebase selesai memeriksa login (state.ready). Saat halaman baru dimuat,
      // pengguna sempat terbaca kosong sebelum pemeriksaan selesai; tanpa syarat ini progres di perangkat ikut terhapus.
      if (!u && c.state.ready && store.current && store.current.startsWith('g_')) {
        // Keluar: salinan data akun di perangkat dihapus (datanya tetap aman online).
        delete store.profiles[store.current];
        const first = Object.keys(store.profiles).find(id => !id.startsWith('g_')) || null;
        useProfile(first);
        persist();
        updateHeader();
        showProfiles();
        return;
      }
      if (screenName === 'profiles') showProfiles();
      if (screenName === 'home' && homeNew !== (!store.current || needAccount())) showHome();
      if (screenName === 'map' && needAccount()) askAccount();
      refreshLeader();
    } else if (type === 'board') {
      refreshLeader();
    } else if (type === 'error' && c.user && c.state.error) {
      showFeedback({ good: false, title: 'Masalah koneksi online', text: c.state.error });
    }
  }
  window.addEventListener('siaga-cloud', onCloudEvent);
  function refreshLeader() {
    const el = $('.leader');
    if (el) el.outerHTML = leaderboardHtml();
  }

  function onlineBoardHtml() {
    const c = cloud();
    const me = c.user && c.user.uid;
    // Yang ditampilkan hanya username dan bintang. Baris lama yang masih memuat nama asli tampil sebagai "pemain".
    const rows = (c.board || []).slice(0, 20).map(r => ({ name: publicName(r.name), stars: r.stars, me: r.uid === me }));
    const inBoard = rows.some(r => r.me);
    const mineActive = me && store.current === cloudId(me);
    return `<div class="leader">
      <p>${!c.state.ready ? 'Memeriksa akunmu...'
        : !c.user ? 'Masuk ke akunmu untuk melihat papan peringkat.'
        : !mineActive ? 'Kamu sedang bermain tanpa akun. Masuk ke akunmu supaya bintangmu ikut tercatat.'
        : inBoard ? 'Pemain lain hanya melihat username dan bintangmu.' : 'Kumpulkan bintang untuk masuk 20 besar!'} <span class="live-dot">langsung</span></p>
      ${!c.user ? '' : rows.length ? `<ol>${rows.map((r, i) => leaderRow(r, i + 1)).join('')}</ol>` : `<p class="muted-note">${c.board ? 'Belum ada pemain. Jadilah yang pertama!' : 'Memuat papan peringkat...'}</p>`}
      ${mineActive && !inBoard && starsSum(store.profiles[store.current]) > 0 ? `<ol>${leaderRow({ name: myPublicName(), stars: totalStars(), me: true }, '-')}</ol>` : ''}
    </div>`;
  }

  function accountCardHtml() {
    const c = cloud();
    // Tanpa layanan online, pemain cukup memakai nama di perangkat ini.
    if (!cloudOn()) return c && c.state.error ? `<p class="note lock">${ic('lock')}<span>${esc(c.state.error)}</span></p>` : '';
    if (!c.state.ready) return `<div class="panel"><p>Memeriksa akunmu...</p></div>`;
    if (c.user) {
      const uname = usernameOf(c.user.email);
      return `<div class="panel">
        <div class="acct-who"><span class="lb-ava" aria-hidden="true">${esc((c.user.name || uname || '?').charAt(0).toUpperCase())}</span>
          <div><b>${esc(c.user.name || uname || 'Pemain')}</b><small>${c.user.email.endsWith('@' + USER_DOMAIN) ? `username: ${esc(uname)}` : esc(c.user.email)}</small></div></div>
        <div class="row"><button class="btn go" id="acctPlay" type="button">${ic('play')} Main dengan akun ini</button>
          <button class="btn" id="acctOut" type="button">Keluar dari akun</button></div>
      </div>`;
    }
    const daftar = emailMode === 'daftar';
    return `<div class="panel">
      ${AUTH_GOOGLE ? `<button class="btn white" id="googleBtn" type="button">${googleLogo()} Masuk dengan Google</button><p>atau pakai username</p>` : ''}
      <div class="seg acct-tabs" role="tablist">
        <button type="button" role="tab" data-mode="masuk" aria-selected="${!daftar}">Masuk</button>
        <button type="button" role="tab" data-mode="daftar" aria-selected="${daftar}">Daftar</button>
      </div>
      <form id="emailForm" class="acct-form">
        <label class="field">Username<input id="acUser" maxlength="20" required autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="contoh: penyu_biru7"${daftar ? ' aria-describedby="acSeen"' : ''}></label>
        ${daftar ? '<p class="acct-hint near" id="acSeen">Pemain lain bisa melihat username ini. Jangan pakai nama lengkapmu, ya!</p>' : ''}
        ${daftar ? '<label class="field">Kelas<input id="acCls" maxlength="20" autocomplete="off" placeholder="contoh: 5A"></label>' : ''}
        <label class="field">Kata sandi<input id="acPass" type="password" minlength="6" required autocomplete="${daftar ? 'new-password' : 'current-password'}"></label>
        ${daftar ? '<label class="field">Ulangi kata sandi<input id="acPass2" type="password" minlength="6" required autocomplete="new-password"></label>' : ''}
        <p class="acct-hint">${daftar ? 'Username 3–20 huruf kecil, angka, titik, atau garis bawah. Kata sandi minimal 6 karakter. Catat dan simpan baik-baik, ya!' : 'Lupa kata sandi? Minta guru menghubungi pengelola game untuk mengatur ulang.'}</p>
        <p class="form-err" id="acErr" role="alert"></p>
        <button class="btn go" type="submit">${daftar ? 'Daftar dan main' : 'Masuk'}</button>
      </form>
    </div>`;
  }
  function googleLogo() {
    return '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  }
  function bindAccountCard() {
    const c = cloud();
    if (!cloudOn()) return;
    const err = msg => { const el = $('#acErr'); if (el) el.textContent = msg; };
    const go = async (fn, okText) => {
      pendingLogin = true;
      const send = $('#emailForm [type="submit"]');
      if (send) { send.disabled = true; send.dataset.label = send.textContent; send.textContent = 'Tunggu sebentar...'; }
      try {
        await fn();
        if (okText) sfx.good();
      } catch (e) {
        pendingLogin = false;
        if (send) { send.disabled = false; send.textContent = send.dataset.label; }
        err(c.errorText(e));
        if (!$('#acErr')) showFeedback({ good: false, title: 'Gagal masuk', text: c.errorText(e) });
      }
    };
    const play = $('#acctPlay');
    if (play) {
      play.onclick = () => { sfx.click(); linkCloudUser(c.user); };
      $('#acctOut').onclick = () => { sfx.click(); c.signOut(); };
      return;
    }
    const g = $('#googleBtn');
    if (g) g.onclick = () => go(() => c.signInGoogle(), true);
    $$('.acct-tabs button').forEach(b => b.addEventListener('click', () => { emailMode = b.dataset.mode; sfx.click(); showProfiles(); }));
    const form = $('#emailForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      err('');
      const uname = $('#acUser').value.trim().toLowerCase(), pass = $('#acPass').value;
      if (!USERNAME_RE.test(uname)) { err('Username harus 3–20 karakter: huruf kecil, angka, titik, atau garis bawah. Tanpa spasi.'); return; }
      if (pass.length < 6) { err('Kata sandi minimal 6 karakter.'); return; }
      const email = `${uname}@${USER_DOMAIN}`;
      if (emailMode === 'daftar') {
        if (pass !== $('#acPass2').value) { err('Kedua kata sandi belum sama. Ketik ulang, ya.'); return; }
        pendingCls = $('#acCls').value.trim().slice(0, 20);
        go(() => c.signUpEmail(email, pass, uname), true);
      } else go(() => c.signInEmail(email, pass), true);
    });
  }

  /* ================= Mulai ================= */

  $$('[data-ico]').forEach(el => { el.innerHTML = ic(el.dataset.ico); });
  // Muat gambar ikon kanvas lebih awal supaya level lari langsung siap.
  if (window.SiagaIcons) ['rock', 'log', 'barrier', 'palm', 'house', 'flag'].forEach(n => window.SiagaIcons.image(n));
  $('#homeBtn').addEventListener('click', () => { sfx.click(); showHome(); });
  $('#backBtn').addEventListener('click', () => { sfx.click(); navBack(); });
  $('#playerBtn').addEventListener('click', () => { sfx.click(); emailMode = 'masuk'; showProfiles(); });
  $('#starBtn').addEventListener('click', () => { sfx.click(); showRewards(); });
  $('#soundBtn').addEventListener('click', toggleSound);
  $('#setBtn').addEventListener('click', () => { sfx.click(); openSettings(); });
  // Browser hanya mengizinkan suara setelah pemain menyentuh layar, jadi musik dimulai di sentuhan pertama.
  const firstTouch = () => {
    window.removeEventListener('pointerdown', firstTouch, true);
    window.removeEventListener('keydown', firstTouch, true);
    if (save.sound) music.play();
  };
  window.addEventListener('pointerdown', firstTouch, true);
  window.addEventListener('keydown', firstTouch, true);
  updateHeader();
  // Simpan langsung dalam format baru supaya migrasi dari simpanan lama hanya terjadi sekali.
  persist();
  // Beberapa pemain di satu perangkat: tanya dulu siapa yang main. Selain itu langsung ke beranda.
  if (Object.keys(store.profiles).length > 1 && !(store.current || '').startsWith('g_')) showProfiles(); else showHome();
})();

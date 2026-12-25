(function () {
  const translations = {
    id: {
      metaTitle: 'Breatodox Studio — Desain Web Konversi Tinggi & Aplikasi Interaktif dalam 48 Jam',
      metaDescription: 'Breatodox Studio — Jasa desain web cepat 48 jam, brand kit, dan aplikasi web interaktif untuk klinik, startup, dan founder internasional.',
      'nav.about': 'Etos',
      'nav.skills': 'Kapabilitas',
      'nav.works': 'Karya Pilihan',
      'nav.pricing': 'Paket Harga',
      'nav.contact': 'Kontak',
      'nav.cta': 'Lihat Paket →',
      'hero.avail': 'Tersedia untuk 2 proyek · GMT+7 (Ramah async untuk US/UK/AU)',
      'hero.kicker': 'Breatodox Studio · Presisi Klinis Bertemu Rekayasa Web Cepat',
      'hero.title': 'Website bersih berkonversi tinggi selesai dalam <span class="serif-accent">48 jam.</span>',
      'hero.lead': 'Saya memadukan presisi klinis dengan rekayasa front-end modern untuk merilis landing page cepat, aplikasi web interaktif, dan sistem visual bagi klinik, startup, serta solo founder.',
      'hero.ctaPackages': 'Lihat Paket ($350+) →',
      'hero.ctaWorks': 'Jelajahi Karya Pilihan',
      'hero.ctaReel': 'Tonton Showreel',
      'hero.ctaQr': 'QR Jalan Pintas',
      'm.1.label': 'Konten Edukasi Kesehatan',
      'm.2.label': 'Aplikasi Web Interaktif',
      'm.3.label': 'Karya Visual & Narasi',
      'm.4.label': 'Pengiriman Sprint',
      'about.captionRole': 'Founder & Builder · Breatodox Studio',
      'ethos.kicker': 'ETOS STUDIO',
      'ethos.headline': 'Melampaui Batas Kemarin',
      'ethos.body': 'Saya mendirikan Breatodox Studio dengan satu aturan sederhana: tidak pernah puas dengan hasil biasa saja. Setiap website, antarmuka, dan prototipe yang saya rilis adalah tantangan nyata untuk melampaui karya saya sebelumnya. Saat bekerja sama, Anda tidak menerima template daur ulang—Anda mendapatkan pembangun produk yang terobsesi mendorong ketelitian, kecepatan, dan kualitas lebih jauh di setiap sprint.',
      'about.kicker': 'Keunggulan Klinis + Kode',
      'about.sub': 'Presisi klinis bertemu rekayasa web berkecepatan tinggi.',
      'about.body': 'Latar belakang farmasi klinis melatih saya memeriksa setiap detail layaknya validasi resep—nol toleransi terhadap alur yang membingungkan atau eksekusi setengah matang. Dipadukan dengan prototipe front-end, sistem visual, dan komunikasi konversi langsung, Breatodox Studio merilis situs web tajam dan tepercaya dalam 48 jam.',
      'about.cta': 'Lihat Paket Flat-Rate →',
      'about.ctaWork': 'Tinjau Studi Kasus ↓',
      'hrd.1.k': 'Kecepatan & Zona Waktu',
      'hrd.1.v': 'Rilis Live 48 Jam · Ramah Async GMT+7 untuk US/UK/AU',
      'hrd.2.k': 'Keunggulan Kompetitif',
      'hrd.2.v': 'Ketelitian Klinis · Copy Konversi · Rekayasa Web Interaktif',
      'hrd.3.k': 'Skema Tanpa Risiko',
      'hrd.3.v': 'Paket Flat $350–$650 · Wise / PayPal · 50% Setelah Pratinjau Disetujui',
      'cap.filter.all': 'Semua Stack (12)',
      'cap.filter.pharmacy': 'Ketelitian Klinis',
      'cap.filter.web': 'Web & Aplikasi',
      'cap.filter.creative': 'Merek & Pertumbuhan',
      'cap.filter.reset': 'Reset ✕',
      'cap.filter.toolsLabel': 'Sorot Cepat Keahlian:',
      'cap.1.t': 'Presisi Klinis & Kepercayaan',
      'cap.1.d': 'Ketelitian ruang praktik untuk UX kesehatan: copy tanpa ambiguitas, kejelasan alur pasien, dan hierarki visual yang meyakinkan.',
      'cap.1.b1': 'QA Klinis',
      'cap.1.b2': 'UX Pasien',
      'cap.1.b3': 'Dokumen Patuh',
      'cap.1.f': 'Cocok Klinik & Health',
      'cap.2.t': 'Aplikasi Web Cepat',
      'cap.2.d': 'Landing page custom, demo UI interaktif, dan sistem web responsif yang dirilis bersih dalam 48 jam tanpa template berat.',
      'cap.2.f': '3 Sistem Aktif',
      'cap.3.t': 'Brand Kit & Konten',
      'cap.3.d': '99+ aset sosial berretensi tinggi, template merek modular, dan visual etalase multi-kanal untuk kejelasan instan.',
      'cap.3.b3': 'Operasional Toko',
      'cap.3.f': '15+ Template Merek',
      'cap.4.t': 'Copy Konversi & Arahan',
      'cap.4.d': 'Diasah lewat siaran penjualan real-time, kurasi narasi (31 karya), dan eksekusi sprint langsung bersama founder.',
      'cap.4.b2': 'Pimpinan Sprint',
      'cap.4.f': 'Siap Async US/UK/AU',
      'dark.kicker': 'Kualitas Studio',
      'dark.title': 'Presisi Klinis <span class="serif-accent">di Setiap Piksel</span>',
      'dark.lead': 'Agensi lambat mematok biaya besar untuk halaman penuh beban. Breatodox Studio merilis situs web custom cepat yang dirancang demi kejelasan dan kredibilitas.',
      'dark.pt1': 'Tanpa template usang: tata letak responsif tajam, hierarki visual jelas, dan struktur copy berorientasi konversi.',
      'dark.pt2': 'Fasih menerjemahkan layanan klinik, startup kesehatan, dan produk teknis menjadi pesan yang mudah dipercaya.',
      'dark.pt3': 'Siklus sprint 48 jam hingga tautan pratinjau live dengan komunikasi async rapi lintas zona waktu US, UK & AU.',
      'dark.cta': 'Lihat Paket 48 Jam →',
      'dark.ctaReel': 'Tonton Motion Showreel',
      'dark.stageTag': 'BREATODOX STUDIO · MODEL SPRINT 48 JAM',
      'fc.flipBtn': 'Lihat Cakupan ↻',
      'fc.backBtn': 'Kembali ↺',
      'fc.1.meta': '01 · Disiplin Klinis',
      'fc.1.title': 'Presisi UX Klinik & Kesehatan',
      'fc.1.front': 'Mengubah layanan medis padat menjadi antarmuka tepercaya tanpa keraguan pengguna.',
      'fc.1.p1': 'Pengalaman klinis nyata memastikan istilah akurat dan alur pengguna yang aman bagi pasien.',
      'fc.1.p2': 'Penataan label, kejelasan alur konsultasi, serta penyajian layanan klinik berkepercayaan tinggi.',
      'fc.1.p3': 'Alur booking, WhatsApp, dan formulir prospek terintegrasi rapi di layar pembuka.',
      'fc.1.foot': 'UX Klinis · Tanpa Beban',
      'fc.2.meta': '02 · Sistem Merek',
      'fc.2.title': 'Identitas Visual & Kampanye',
      'fc.2.front': '99+ aset edukasi berretensi tinggi, 15+ template pakai ulang, dan presentasi konversi.',
      'fc.2.p1': '99+ materi visual & video pendek vertikal dengan traksi organik terukur.',
      'fc.2.p2': '15 template media sosial custom yang siap pakai selaras dengan peluncuran website Anda.',
      'fc.2.p3': '31 karya narasi visual dan tipografi editorial di @breatodox_.',
      'fc.2.foot': '99+ Post · 31 Karya',
      'fc.3.meta': '03 · Rekayasa Cepat',
      'fc.3.title': 'Aplikasi Web & Demo Interaktif',
      'fc.3.front': 'Landing page produksi, alat kesehatan interaktif, dan demo produk siap investor.',
      'fc.3.p1': 'Ruang Obat: pemeriksa 6 titik label resmi, studio kemasan 3D, dan kuis interaktif.',
      'fc.3.p2': 'TENSI CARE: pusat literasi modular dengan perbandingan golongan obat & pelacak tensi.',
      'fc.3.p3': 'Kalarma Village: pengalaman web interaktif custom dengan state progres XP dan Web Audio.',
      'fc.3.foot': 'Rilis Live 48 Jam',
      'proj.kicker': 'Karya Pilihan & Bukti Sosial',
      'proj.title': 'Dibangun untuk Kejelasan, Kecepatan <span class="serif-accent">&amp; Kepercayaan</span>',
      'proj.lead': 'Tinjau aplikasi web interaktif, sistem UX, dan bukti kampanye nyata (99+ konten edukasi kesehatan & 31 karya narasi). Klik kartu mana saja untuk melihat detail hasil.',
      'proj.note': 'Bukti eksekusi — Setiap studi kasus di bawah memperlihatkan arsitektur web interaktif yang cepat, UX kesehatan terstruktur, dan penceritaan visual yang siap dipakai klinik maupun startup.',
      'filter.featured': 'Studi Kasus Utama (4)',
      'filter.web': 'Aplikasi Web Interaktif (3)',
      'filter.proofs': 'Konten & Bukti Visual (5)',
      'proj.1.meta': 'Studi Kasus · Arsitektur UX Klinis',
      'proj.1.desc': 'Pemeriksa 6 titik label obat interaktif, studio kemasan 3D, dan lemari digital yang dirancang untuk kejelasan instan.',
      'proj.2.meta': 'Studi Kasus · Platform Kesehatan Digital',
      'proj.2.desc': 'Platform web klinis modular 6 modul yang mengubah pedoman kompleks menjadi alur interaktif mudah dibaca.',
      'proj.3.meta': 'Studi Kasus · Produk Web Interaktif',
      'proj.3.desc': 'Pengalaman web interaktif custom menampilkan mekanika state UI, progres XP, dan keahlian desain dunia visual.',
      'proj.4.meta': 'Bukti · Sistem Konten & Merek',
      'proj.4.desc': 'Visual kampanye kesehatan volume tinggi (@lakufarma) dipadukan dengan 31 karya narasi editorial (@breatodox_).',
      'proof.1.meta': 'Bukti Sosial · @lakufarma',
      'proof.1.desc': 'Template kampanye visual konsisten yang dirancang untuk retensi audiens tinggi.',
      'proof.2.meta': 'Bukti Video Pendek · TikTok',
      'proof.2.desc': '5.2K+ suka di konten edukasi singkat dan operasional toko daring.',
      'proof.3.meta': 'Arsip Studio · @breatodox_',
      'proof.3.desc': '31 karya visual dan tipografi editorial narasi medis original.',
      'proof.4.meta': 'Arahan Visual · @nurabdullahkholiq_',
      'proof.4.desc': 'Jurnal fotografi dan portofolio kontributor Shutterstock.',
      'proof.5.meta': 'Arsip Desain · Kolase',
      'proof.5.desc': 'Papan visual editorial terkurasi dari arsip Breatodox Studio.',
      'card.view': 'Tinjau →',
      'price.kicker': 'Paket Sprint Flat-Rate',
      'price.title': 'Paket Transparan Dirancang <span class="serif-accent">untuk Rilis Cepat</span>',
      'price.lead': 'Harga flat tanpa kejutan untuk klinik, startup, dan founder di US, UK & Australia. Pilih paket untuk mengisi ringkasan proyek di bawah.',
      'price.badgePopular': 'PALING POPULER',
      'price.flat': 'tarif tetap',
      'price.startingAt': 'Mulai dari',
      'price.1.name': '48-Hour Landing Page',
      'price.1.desc': 'Situs satu halaman berkonversi tinggi, mobile-first, struktur copy, dan tayang live dalam 48 jam.',
      'price.1.f1': 'Arsitektur satu halaman berfokus konversi',
      'price.1.f2': 'Desain mobile-first & hierarki visual tajam',
      'price.1.f3': 'Struktur copywriting & alur CTA jelas',
      'price.1.f4': 'Tayang live di domain Anda dalam 48 jam',
      'price.1.cta': 'Pesan Landing Page 48 Jam →',
      'price.2.name': 'Full Brand & Web Kit',
      'price.2.desc': 'Website responsif multi-bagian, 15 template media sosial custom, SEO dasar, serta integrasi booking/kontak.',
      'price.2.f1': 'Website responsif multi-bagian custom',
      'price.2.f2': '15 template media sosial selaras merek',
      'price.2.f3': 'Fondasi SEO, OpenGraph & metadata rapi',
      'price.2.f4': 'Integrasi booking, WhatsApp & tangkap prospek',
      'price.2.cta': 'Pesan Full Web Kit →',
      'price.3.name': 'Custom Interactive App / UI',
      'price.3.desc': 'Prototipe web interaktif sesuai kebutuhan, perombakan UI/UX, atau demo produk siap presentasi investor.',
      'price.3.f1': 'Aplikasi web atau alat interaktif sesuai kebutuhan',
      'price.3.f2': 'Perombakan arsitektur UI/UX menyeluruh',
      'price.3.f3': 'Tautan demo interaktif siap presentasi investor',
      'price.3.f4': 'Kode bersih dengan JS modern yang ringan',
      'price.3.cta': 'Diskusikan App Custom →',
      'price.risk': 'Ketentuan sederhana & minim risiko: 50% di muka via Wise atau PayPal. Sisa 50% hanya dibayar setelah Anda meninjau dan menyetujui pratinjau live.',
      'tl.kicker': 'Fondasi Studio',
      'tl.title': 'Rekam Jejak & Ketelitian Domain',
      'tl.lead': 'Latar belakang klinis, siaran penjualan langsung, dan produksi digital di balik kecepatan serta presisi Breatodox Studio.',
      'tl.1.tag': 'Rekayasa Web & UX Klinis',
      'tl.1.title': 'Breatodox Studio — Aplikasi Kesehatan Interaktif & Situs 48 Jam',
      'tl.1.sub': 'Merilis alat front-end custom, landing page cepat, dan produk web berorientasi pengguna.',
      'tl.1.b1': 'Merancang dan merilis Ruang Obat, TENSI CARE, dan Kalarma Village dengan UX interaktif ringan.',
      'tl.1.b2': 'Membangun alur kerja sprint 48 jam untuk klinik, kreator kesehatan, dan solo founder lintas zona waktu.',
      'tl.2.tag': 'Penjualan Live & Presentasi Konversi',
      'tl.2.title': 'Presenter Live Properti — PT Analis Properti Indonesia (Winfield)',
      'tl.2.sub': 'Menjawab keberatan pembeli secara real-time untuk pemasaran properti bernilai tinggi.',
      'tl.2.b1': 'Menyusun naskah dan membawakan presentasi produk langsung di kawasan BSD City & Park Serpong.',
      'tl.2.b2': 'Insting komunikasi langsung yang kini diterapkan ke dalam copywriting hero landing page.',
      'tl.3.tag': 'Sistem Merek Volume Tinggi · 9 Bulan',
      'tl.3.title': 'Penanggung Jawab Konten Digital & E-Commerce — Apotek LakuFarma',
      'tl.3.sub': 'Merilis 99+ aset visual, video pendek, dan 3 kanal toko daring berkonversi tinggi.',
      'tl.3.b1': 'Mengembangkan @lakufarma (99+ feed) dan TikTok @lakufarmaa (5.2K+ suka) dengan sistem template terukur.',
      'tl.3.b2': 'Mengelola katalog dan promosi toko daring di TikTok Shop, Shopee, serta Tokopedia.',
      'tl.4.tag': 'Fondasi Ketelitian Klinis',
      'tl.4.title': 'Operasional Apotek & Konseling Klinis — LakuFarma & Granada',
      'tl.4.sub': 'Ketelitian klinis nyata, edukasi pasien (PIO), dan disiplin operasional bebas kesalahan.',
      'tl.4.b1': 'Menangani penyiapan resep dan konseling pasien di mana akurasi menjadi syarat mutlak.',
      'tl.4.b2': 'Menjalankan kontrol ketat FIFO/FEFO—pola pikir sistematis yang sama di balik sprint web 48 jam.',
      'tl.5.tag': 'Akar Domain & Kepemimpinan',
      'tl.5.title': 'Jalur Farmasi Klinis (STIKes WDH) · SMK Letris 2 · Orbit Brasserie',
      'tl.5.sub': 'Menyatukan ketelitian farmakologi, koordinasi tim, dan kecepatan layanan pelanggan.',
      'tl.5.b1': 'Fondasi farmasi kejuruan (SMK Letris 2) dan studi Farmasi Klinis & Komunitas (koordinator angkatan STIKes WDH).',
      'tl.5.b2': 'Pengalaman layanan cepat di Orbit Brasserie, melatih eksekusi tenang di bawah tenggat ketat.',
      'cert.kicker': 'Otoritas Domain & Kredensial',
      'cert.title': 'Fondasi Klinis <span class="serif-accent">&amp; Teknis Terverifikasi</span>',
      'cert.sub': 'Kredensial kefarmasian nyata di balik kemampuan Breatodox Studio berkolaborasi fasih dengan klinik, founder health-tech, dan merek kesehatan.',
      'cert.1.issuer': 'SMK Letris 2 · Kompetensi Kefarmasian',
      'cert.1.title': 'Sertifikasi Kefarmasian Kejuruan (ATTK)',
      'cert.1.status': 'Terverifikasi',
      'cert.1.desc': 'Pelatihan kefarmasian resmi mencakup ketelitian racikan, pembacaan resep, farmakologi, dan alur stok terstruktur.',
      'cert.1.scope': 'Otoritas Domain',
      'cert.2.issuer': 'Apotek Granada & Apotek LakuFarma',
      'cert.2.title': 'Operasional Klinis & Apotek Terawasi',
      'cert.2.status': 'Teruji Lapangan',
      'cert.2.desc': 'Alur operasional apotek langsung, Pelayanan Informasi Obat (PIO), dan komunikasi pasien sadar regulasi.',
      'cert.2.scope': 'Komunikasi Klinis',
      'cert.3.issuer': 'Breatodox Studio & @lakufarma',
      'cert.3.title': '99+ Kampanye Edukasi & 31 Karya Studio',
      'cert.3.status': 'Terbit',
      'cert.3.desc': 'Sistem visual terbukti menghasilkan pesan kesehatan jelas, video edukatif singkat, dan 3 etalase marketplace.',
      'cert.3.scope': 'Bukti Merek & Pertumbuhan',
      'cert.3.year': '99+ Aset',
      'cert.4.issuer': 'STIKes Widya Dharma Husada · Farmasi Klinis',
      'cert.4.title': 'Presisi Klinis & Kepemimpinan Health-Tech',
      'cert.4.status': 'Jalur S1 Klinis',
      'cert.4.desc': 'Memadukan pendidikan Farmasi Klinis & Komunitas (koordinator angkatan) dengan kecepatan rilis front-end modern.',
      'cert.4.scope': 'Spesialis Health-Tech',
      'contact.kicker': 'Pesan Sprint 48 Jam Anda',
      'contact.title': 'Siap merilis website yang <span class="serif-accent">benar-benar menghasilkan?</span>',
      'contact.lead': 'Ramah async untuk founder di US, UK & Australia. Komunikasi langsung via email atau WhatsApp—tanpa perantara agensi.',
      'contact.auditKicker': 'MINI-AUDIT GRATIS 24 JAM',
      'contact.auditHook': 'Belum siap berkomitmen? Kirim URL website Anda saat ini—saya akan mengirimkan catatan redesain 3 poin gratis dalam 24 jam.',
      'contact.auditBtn': 'Minta Audit 3 Poin Gratis →',
      'contact.directKicker': 'Saluran Studio Langsung',
      'contact.copy': 'Salin',
      'contact.share': 'Bagikan Tautan',
      'contact.qrBtn': 'QR Jalan Pintas',
      'cv.modalTitle': 'Latar Belakang & Kredensial Founder — A4',
      'cv.modalPrint': 'Cetak / Simpan PDF',
      'hero.ctaCv': 'Unduh PDF ↓',
      'qr.modalTitle': 'QR Jalan Pintas Cepat',
      'qr.genLead': 'Pilih tujuan jalan pintas untuk dipindai langsung dari kamera ponsel atau diunduh sebagai PNG.',
      'qr.p.portfolio': 'Breatodox Studio',
      'qr.p.cv': 'Latar Belakang & Kredensial',
      'qr.p.wa': 'WhatsApp Langsung',
      'qr.p.reel': 'Motion Showreel',
      'qr.p.ruangObat': 'Aplikasi Ruang Obat',
      'qr.p.linkedin': 'Profil LinkedIn',
      'qr.downloadPng': 'Unduh QR (PNG) ↓',
      'qr.copyUrl': 'Salin Tautan',
      'qr.openTarget': 'Buka Tujuan ↗',
      'qr.scanCaption': 'Arahkan kamera ponsel ke QR untuk akses instan',
      'drive.jumpBtn': 'Google Drive Vault ↓',
      'drive.kicker': 'Integrasi Google Drive',
      'drive.title': 'Brankas Dokumen <span class="serif-accent">Google Drive</span>',
      'drive.lead': 'Hubungkan akun Google Anda untuk menelusuri berkas Drive, mengunggah aset atau brief proyek, menyimpan kredensial PDF studio, dan mengelola berkas secara aman.',
      'drive.checking': 'Memeriksa status sesi Google Drive...',
      'drive.connectTitle': 'Hubungkan Google Drive Anda',
      'drive.connectDesc': 'Masuk dengan Google untuk mengakses brankas Google Drive Anda—jelajahi berkas, unggah aset proyek, simpan PDF kredensial ke Drive, serta kelola nama atau pemindahan berkas dengan konfirmasi.',
      'drive.u1': 'Telusuri, cari, dan filter berkas langsung dari Google Drive Anda',
      'drive.u2': 'Simpan PDF kredensial studio atau unggah aset proyek baru ke Drive',
      'drive.u3': 'Ganti nama atau pindahkan berkas ke sampah dengan dialog konfirmasi aman',
      'drive.tokenNote': 'Token akses hanya disimpan sementara di memori sesi browser.',
      'drive.refresh': 'Muat Ulang',
      'drive.signOut': 'Keluar',
      'drive.saveCv': 'Simpan PDF Kredensial ke Drive ↑',
      'drive.upload': 'Unggah Berkas',
      'drive.newFolder': '+ Folder Baru',
      'drive.searchPh': 'Cari nama berkas di Drive...',
      'drive.f.all': 'Semua',
      'drive.f.folders': 'Folder',
      'drive.f.docs': 'Dokumen & PDF',
      'drive.f.media': 'Media',
      'drive.retry': 'Coba Lagi',
      'drive.reauth': 'Masuk Ulang',
      'drive.emptyTitle': 'Tidak ada berkas yang cocok di Google Drive Anda',
      'drive.emptyDesc': 'Unggah berkas baru, buat folder, atau bersihkan kata kunci pencarian.',
      'drive.cancel': 'Batal',
      'contact.formKicker': 'Kirim Brief / Minta Audit Gratis',
      'contact.formName': 'Nama / Perusahaan Anda',
      'contact.formNamePh': 'Contoh: Alex · Klinik Kesehatan',
      'contact.formTopic': 'Paket / Kebutuhan',
      'contact.topic.landing': '48-Hour Landing Page ($350)',
      'contact.topic.brand': 'Full Brand & Web Kit ($650)',
      'contact.topic.app': 'Custom Interactive App / UI ($450+)',
      'contact.topic.audit': 'Audit Website 3 Poin Gratis (24j)',
      'contact.formMsg': 'Ringkasan Proyek atau URL Website',
      'contact.formMsgPh': 'Kirim URL website Anda untuk audit 3 poin gratis, atau ceritakan proyek yang ingin diluncurkan...',
      'contact.sendWa': 'Kirim via WhatsApp →',
      'contact.sendEmail': 'Kirim via Email →',
      'cred.1.tag': 'Waktu Pengerjaan',
      'cred.1.sub': 'Pratinjau live rilis cepat',
      'cred.2.tag': 'Pembayaran',
      'cred.2.sub': '50% di muka, 50% saat disetujui',
      'cred.3.tag': 'Bukti Karya',
      'cred.4.tag': 'Zona Waktu',
      'cred.4.sub': 'Siap untuk klien US, UK & AU',
      'closing.title': 'Luncurkan Situs Baru Anda dalam <span class="serif-accent">48 Jam</span>',
      'closing.sub': 'Paket sprint flat $350–$650 via Wise atau PayPal—50% di muka, 50% setelah pratinjau disetujui.',
      'closing.cta': 'Lihat Paket ($350+) →',
      'closing.wa': 'Chat di WhatsApp ↗',
      'footer.creds': 'Latar Belakang & Kredensial →',
      'modal.open': 'Buka Proyek',
      'modal.artMode': 'UI / Tampilan',
      'modal.proofMode': 'Bukti Sosial',
      'showreel.kicker': 'Remotion Motion Showreel · 48kHz SFX',
      'showreel.title': 'Minimalist Upgrades &amp; QR Outro Showcase (26s)',
      'showreel.desc': 'Sorotan desain minimalis Breatodox Studio: partikel Celestial Disc, animasi mikro, tema Obsidian↔Alabaster, desain suara 48kHz, dan QR penutup.',
      'showreel.download': 'Unduh MP4 ↓',
      'showreel.room': 'Screening Room ↗',
    },
  };

  window.PortfolioI18n = {
    current: 'en',
    origHTML: new Map(),
    origPlaceholder: new Map(),
    defaultMetaTitle: document.title,
    defaultMetaDesc: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',

    init(onLangChange) {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        this.origHTML.set(el, el.innerHTML);
      });
      document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        this.origPlaceholder.set(el, el.getAttribute('placeholder') || '');
      });

      const langBtns = document.querySelectorAll('.lang-toggle button');
      langBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.setLanguage(btn.dataset.lang || 'en', onLangChange);
        });
      });

      let saved = 'en';
      try {
        saved = localStorage.getItem('breatodox-language') || 'en';
      } catch (_) {}

      this.setLanguage(saved === 'id' ? 'id' : 'en', onLangChange);
    },

    setLanguage(lang, onLangChange) {
      const isId = lang === 'id';
      this.current = isId ? 'id' : 'en';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (isId && translations.id[key]) {
          el.innerHTML = translations.id[key];
        } else if (this.origHTML.has(el)) {
          el.innerHTML = this.origHTML.get(el);
        }
      });

      document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        const key = el.dataset.i18nPh;
        if (isId && translations.id[key]) {
          el.setAttribute('placeholder', translations.id[key]);
        } else if (this.origPlaceholder.has(el)) {
          el.setAttribute('placeholder', this.origPlaceholder.get(el));
        }
      });

      document.documentElement.lang = this.current;
      document.title = isId ? translations.id.metaTitle : this.defaultMetaTitle;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', isId ? translations.id.metaDescription : this.defaultMetaDesc);
      }

      document.querySelectorAll('.lang-toggle button').forEach((btn) => {
        const active = btn.dataset.lang === this.current;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      try {
        localStorage.setItem('breatodox-language', this.current);
      } catch (_) {}

      if (typeof onLangChange === 'function') {
        onLangChange(this.current);
      }
    },
  };
})();

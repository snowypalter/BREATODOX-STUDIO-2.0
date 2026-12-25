import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CV_DATA = {
  id: {
    docTitle: 'CV — Nur Abdullah Kholiq',
    role: 'S1 Farmasi Klinis & Komunitas (ATTK)  ·  Kreator Konten Digital  ·  Pengembang Web Kesehatan',
    contacts: [
      'Tangerang Selatan, Indonesia   ·   snowypalter@gmail.com   ·   +62 878-2489-0792',
      'linkedin.com/in/nur-abdullah-kholiq-905199295   ·   IG: @nurabdullahkholiq_ / @breatodox_',
    ],
    summaryTitle: 'RINGKASAN PROFESIONAL',
    summary:
      'Mahasiswa aktif S1 Farmasi Klinis & Komunitas (Ketua Kelas) di STIKes Widya Dharma Husada dengan latar belakang SMK Farmasi Letris 2 dan pengalaman kerja langsung sebagai Asisten Tenaga Teknis Kefarmasian (ATTK) serta Content Creator di Apotek LakuFarma. Menggabungkan ketelitian pelayanan obat berbasis standar BPOM dan Kemenkes RI dengan komunikasi publik (Host Live Streaming) serta pengembangan aplikasi web edukasi kesehatan interaktif.',
    expTitle: 'PENGALAMAN KERJA & KEPEMIMPINAN',
    experiences: [
      {
        title: 'Host Live Streaming Properti',
        date: '2025 — 2026',
        org: 'PT Analis Properti Indonesia (Winfield BSD) · Tangerang',
        bullets: [
          'Menyusun naskah siaran langsung dan mempresentasikan proyek properti kawasan BSD City & Park Serpong secara komunikatif.',
          'Menjawab pertanyaan calon pembeli secara real-time untuk menjaga keterlibatan audiens dan konversi prospek.',
        ],
      },
      {
        title: 'Content Creator & Social Media Manager',
        date: '9 Bulan',
        org: 'Apotek LakuFarma · Tangerang Selatan',
        bullets: [
          'Memproduksi desain edukasi kesehatan (Canva) & video pendek (CapCut) hingga 99+ unggahan IG @lakufarma dan puluhan ribu tayangan TikTok @lakufarmaa.',
          'Mengelola operasional penuh toko daring apotek meliputi katalog produk, promosi, dan layanan pelanggan di TikTok Shop, Shopee, dan Tokopedia.',
        ],
      },
      {
        title: 'Asisten Tenaga Teknis Kefarmasian (ATTK)',
        date: '6 Bulan',
        org: 'Apotek LakuFarma · Tangerang Selatan',
        bullets: [
          'Membantu penyiapan, peracikan sediaan obat sesuai resep dokter, dan Pelayanan Informasi Obat (PIO) di bawah supervisi Apoteker.',
          'Mengelola penerimaan perbekalan farmasi, pencatatan kartu stok (FIFO/FEFO), serta administrasi penjualan langsung dan daring.',
        ],
      },
      {
        title: 'Food & Beverage Server',
        date: '2023',
        org: 'Orbit Brasserie',
        bullets: [
          'Mengasah ketepatan komunikasi pelanggan, hospitality, dan koordinasi tim pada ritme operasional berkecepatan tinggi.',
        ],
      },
      {
        title: 'Praktik Kerja Industri (Prakerin) Farmasi Komunitas',
        date: '2022',
        org: 'Apotek Granada · Tangerang Selatan',
        bullets: [
          'Membantu dispensing sediaan farmasi dasar, penataan obat menurut golongan, dan dokumentasi resep di bawah supervisi Apoteker.',
        ],
      },
    ],
    eduTitle: 'PENDIDIKAN',
    education: [
      {
        title: 'S1 Farmasi Klinis & Komunitas (Jalur Pra-Apoteker)',
        date: '2023 — 2027',
        org: 'STIKes Widya Dharma Husada · Tangerang Selatan · Studi Aktif',
        note: 'Menjabat sebagai Ketua Kelas Angkatan; merancang prototipe edukasi pasien Ruang Obat & TENSI CARE.',
      },
      {
        title: 'SMK Jurusan Farmasi (Uji Kompetensi ATTK)',
        date: '2020 — 2023',
        org: 'SMK Letris 2 Indonesia · Tersertifikasi',
        note: 'Kompetensi peracikan sediaan dasar, pembacaan resep, farmakologi dasar, dan administrasi apotek.',
      },
    ],
    certTitle: 'SERTIFIKASI & KEPATUHAN',
    certs: [
      { label: 'Ijazah & Uji Kompetensi ATTK', sub: 'SMK Letris 2 Indonesia (2023)' },
      { label: 'Sertifikat Prakerin Komunitas', sub: 'Apotek Granada · Supervisi APJ (2022)' },
      { label: 'Pengalaman Klinis ATTK', sub: 'Apotek LakuFarma (6 Bulan Praktik)' },
      { label: 'Standar Kepatuhan Klinis', sub: 'Kemenkes RI · BPOM · DAGUSIBU · FIFO/FEFO' },
    ],
    projTitle: 'PROYEK WEB & KREATIF',
    projects: [
      {
        name: 'Ruang Obat (Kalarma Obat)',
        desc: 'Aplikasi web cek 6 titik label resmi BPOM, Studio 3D kemasan, Lemari Obat digital & kuis DAGUSIBU.',
      },
      {
        name: 'TENSI CARE',
        desc: 'Platform edukasi hipertensi (6 modul, 6+ kelas obat, rujukan Kemenkes/PERHI/WHO) & pemantau tensi.',
      },
      {
        name: 'Kalarma Village',
        desc: 'Game edukasi desa apotek berbasis web dengan pilihan karakter, progres XP, dan audio interaktif.',
      },
      {
        name: '@breatodox_ & Shutterstock',
        desc: '31 karya visual sastra medis, fotografi alam, dan kontributor terverifikasi Shutterstock.',
      },
    ],
    skillTitle: 'KOMPETENSI UTAMA',
    skills: [
      {
        group: 'Kefarmasian Klinis',
        items: 'Dispensing & Peracikan Resep (ATTK), PIO Pasien, DAGUSIBU, Kontrol Stok FIFO/FEFO, Keselamatan Lab.',
      },
      {
        group: 'Media, Siaran & E-Commerce',
        items: 'Canva, CapCut, Manajemen IG & TikTok, TikTok Shop, Shopee, Tokopedia, Live Streaming Host.',
      },
      {
        group: 'Web & AI Prototyping',
        items: 'Aplikasi Web Edukasi Kesehatan (HTML, CSS, JavaScript), UI/UX Edukatif, Prototipe Interaktif.',
      },
    ],
    langTitle: 'BAHASA',
    langs: 'Bahasa Indonesia (Asli)  ·  Bahasa Inggris (Komunikasi Profesional & Literasi Klinis)',
    targetTitle: 'TARGET PERAN & KESIAPAN',
    targetRoles:
      'Siap berkontribusi untuk posisi Asisten Tenaga Teknis Kefarmasian (ATTK), Edukator Kesehatan Digital, Host Live Streaming, serta Pengembang Aplikasi Web Kesehatan di Tangerang Selatan / Jabodetabek.',
    footerNote:
      'Catatan Klinis: Seluruh praktik dispensing & PIO dijalankan sesuai kewenangan ATTK di bawah supervisi Apoteker Penanggung Jawab (APJ).',
  },
  en: {
    docTitle: 'CV — Nur Abdullah Kholiq (English)',
    role: 'B.Pharm Clinical & Community Pharmacy (ATTK)  ·  Digital Content Creator  ·  Health Web App Builder',
    contacts: [
      'South Tangerang, Indonesia   ·   snowypalter@gmail.com   ·   +62 878-2489-0792',
      'linkedin.com/in/nur-abdullah-kholiq-905199295   ·   IG: @nurabdullahkholiq_ / @breatodox_',
    ],
    summaryTitle: 'PROFESSIONAL SUMMARY',
    summary:
      'Clinical & Community Pharmacy undergraduate (Class President) at STIKes Widya Dharma Husada with a vocational pharmacy foundation from SMK Letris 2 and hands-on dispensary experience as a Pharmacy Technical Assistant (ATTK) and Content Creator at Apotek LakuFarma. Combines BPOM/Kemenkes-aligned pharmaceutical rigor with confident live-streaming communication and interactive health web app development.',
    expTitle: 'EXPERIENCE & LEADERSHIP',
    experiences: [
      {
        title: 'Property Live Streaming Host',
        date: '2025 — 2026',
        org: 'PT Analis Properti Indonesia (Winfield BSD) · Tangerang',
        bullets: [
          'Scripted and hosted live property broadcasts showcasing residential developments across BSD City and Park Serpong.',
          'Handled real-time buyer inquiries during broadcasts to sustain engagement and drive qualified leads.',
        ],
      },
      {
        title: 'Content Creator & Social Media Manager',
        date: '9 Months',
        org: 'Apotek LakuFarma · South Tangerang',
        bullets: [
          'Produced Canva health graphics and CapCut short-form videos totaling 99+ Instagram posts (@lakufarma) and tens of thousands of TikTok views (@lakufarmaa).',
          'Managed end-to-end pharmacy online storefronts, product catalogs, and promotions on TikTok Shop, Shopee, and Tokopedia.',
        ],
      },
      {
        title: 'Pharmacy Technical Assistant (ATTK)',
        date: '6 Months',
        org: 'Apotek LakuFarma · South Tangerang',
        bullets: [
          'Prepared and compounded prescriptions accurately while delivering Medicine Information Services (PIO) under Pharmacist supervision.',
          'Managed inventory receiving, FIFO/FEFO stock tracking, and daily walk-in and marketplace sales administration.',
        ],
      },
      {
        title: 'Food & Beverage Server',
        date: '2023',
        org: 'Orbit Brasserie',
        bullets: [
          'Strengthened agile customer communication, hospitality, and team coordination in a fast-paced service environment.',
        ],
      },
      {
        title: 'Community Pharmacy Industrial Intern',
        date: '2022',
        org: 'Apotek Granada · South Tangerang',
        bullets: [
          'Supported prescription fulfillment, drug-class inventory organization, and pharmacy documentation under direct Pharmacist supervision.',
        ],
      },
    ],
    eduTitle: 'EDUCATION',
    education: [
      {
        title: 'B.Pharm Clinical & Community Pharmacy (Pre-Pharmacist)',
        date: '2023 — 2027',
        org: 'STIKes Widya Dharma Husada · South Tangerang · Active',
        note: 'Serving as Cohort Class President; built interactive patient-education web apps Ruang Obat and TENSI CARE.',
      },
      {
        title: 'Vocational Pharmacy High School (ATTK Competency)',
        date: '2020 — 2023',
        org: 'SMK Letris 2 Indonesia · Certified',
        note: 'Trained in foundational compounding, prescription interpretation, basic pharmacology, and dispensary ops.',
      },
    ],
    certTitle: 'CREDENTIALS & COMPLIANCE',
    certs: [
      { label: 'Vocational Pharmacy Diploma & ATTK', sub: 'SMK Letris 2 Indonesia (2023)' },
      { label: 'Community Dispensary Internship', sub: 'Apotek Granada · Pharmacist Supervised (2022)' },
      { label: 'Verified Clinical ATTK Service', sub: 'Apotek LakuFarma (6 Months)' },
      { label: 'Clinical Compliance Standards', sub: 'Kemenkes RI · BPOM · DAGUSIBU · FIFO/FEFO' },
    ],
    projTitle: 'WEB APPS & CREATIVE WORKS',
    projects: [
      {
        name: 'Ruang Obat (Kalarma Obat)',
        desc: '6-point official BPOM medication label checker, 3D packaging studio, digital medicine cabinet & DAGUSIBU quiz.',
      },
      {
        name: 'TENSI CARE',
        desc: 'Hypertension education platform (6 modules, 6+ drug classes, Kemenkes/PERHI/WHO guides) & BP tracker.',
      },
      {
        name: 'Kalarma Village',
        desc: 'Cozy fantasy apothecary web adventure game with character selection, XP progression & ambient audio.',
      },
      {
        name: '@breatodox_ & Shutterstock',
        desc: '31 medical-literature visual works, nature photography, and verified Shutterstock contributor portfolio.',
      },
    ],
    skillTitle: 'CORE COMPETENCIES',
    skills: [
      {
        group: 'Clinical Pharmacy',
        items: 'Prescription Dispensing & Compounding (ATTK), Patient PIO, DAGUSIBU, FIFO/FEFO Stock Control.',
      },
      {
        group: 'Creative, Broadcast & E-Commerce',
        items: 'Canva, CapCut, IG & TikTok Growth, TikTok Shop, Shopee, Tokopedia, Live Streaming Hosting.',
      },
      {
        group: 'Web & AI Prototyping',
        items: 'Interactive Health Education Web Apps (HTML, CSS, JavaScript), Educational UI/UX, AI Prototyping.',
      },
    ],
    langTitle: 'LANGUAGES',
    langs: 'Indonesian (Native)  ·  English (Professional Working & Clinical Literacy)',
    targetTitle: 'TARGET ROLES & READINESS',
    targetRoles:
      'Available for Pharmacy Assistant (ATTK), Digital Health Educator, Live Streaming Host, and Health Web App Builder roles across South Tangerang / Greater Jakarta.',
    footerNote:
      'Clinical Scope Note: All prescription dispensing and PIO services are performed within ATTK authority under Responsible Pharmacist (APJ) supervision.',
  },
};

const FONT_PATHS = {
  sans: '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
  sansBold: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
  serifBold: '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf',
  mono: '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Regular.ttf',
  monoBold: '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf',
};

function resolveFonts(doc) {
  const hasSans = fs.existsSync(FONT_PATHS.sans) && fs.existsSync(FONT_PATHS.sansBold);
  const hasSerif = fs.existsSync(FONT_PATHS.serifBold);
  const hasMono = fs.existsSync(FONT_PATHS.monoBold);

  if (hasSans) {
    doc.registerFont('CVSans', FONT_PATHS.sans);
    doc.registerFont('CVSansBold', FONT_PATHS.sansBold);
  }
  if (hasSerif) {
    doc.registerFont('CVSerifBold', FONT_PATHS.serifBold);
  }
  if (hasMono) {
    doc.registerFont('CVMono', FONT_PATHS.mono);
    doc.registerFont('CVMonoBold', FONT_PATHS.monoBold);
  }

  return {
    sans: hasSans ? 'CVSans' : 'Helvetica',
    sansBold: hasSans ? 'CVSansBold' : 'Helvetica-Bold',
    serifBold: hasSerif ? 'CVSerifBold' : (hasSans ? 'CVSansBold' : 'Helvetica-Bold'),
    mono: hasMono ? 'CVMono' : (hasSans ? 'CVSans' : 'Helvetica'),
    monoBold: hasMono ? 'CVMonoBold' : (hasSans ? 'CVSansBold' : 'Helvetica-Bold'),
  };
}

function drawSectionHeading(doc, fonts, text, x, y, width) {
  doc
    .font(fonts.monoBold)
    .fontSize(8)
    .fillColor('#523687')
    .text(text, x, y, { width, characterSpacing: 0.75 });
  const ruleY = doc.y + 2.5;
  doc
    .moveTo(x, ruleY)
    .lineTo(x + width, ruleY)
    .lineWidth(0.8)
    .strokeColor('#D9D0EA')
    .stroke();
  return ruleY + 7;
}

export function buildCvPdfBuffer(lang = 'id') {
  return new Promise((resolve, reject) => {
    const data = CV_DATA[lang === 'en' ? 'en' : 'id'];
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 24, bottom: 16, left: 34, right: 34 },
      info: {
        Title: data.docTitle,
        Author: 'Nur Abdullah Kholiq',
        Subject: 'Professional Curriculum Vitae — Clinical Pharmacy & Digital Creative',
      },
    });

    const fonts = resolveFonts(doc);

    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageW = doc.page.width;
    const pageH = doc.page.height;
    const leftX = 34;
    const rightMargin = 34;
    const contentW = pageW - leftX - rightMargin; // ~527.28pt

    // Top architectural accent stripe
    doc.rect(0, 0, pageW, 5).fill('#131217');
    doc.rect(0, 5, pageW * 0.38, 2.5).fill('#6D4EA6');

    // Header Section
    const headerTop = 20;
    const photoW = 60;
    const photoH = 78;
    const photoX = pageW - rightMargin - photoW;
    const headerTextW = contentW - photoW - 16;

    doc
      .font(fonts.serifBold)
      .fontSize(21.5)
      .fillColor('#131217')
      .text('Nur Abdullah Kholiq', leftX, headerTop, { width: headerTextW });

    doc
      .font(fonts.sansBold)
      .fontSize(8.9)
      .fillColor('#6D4EA6')
      .text(data.role, leftX, doc.y + 2.5, { width: headerTextW });

    doc
      .font(fonts.sans)
      .fontSize(8.2)
      .fillColor('#484654')
      .text(data.contacts[0], leftX, doc.y + 5, { width: headerTextW });
    doc
      .font(fonts.sans)
      .fontSize(8.2)
      .fillColor('#484654')
      .text(data.contacts[1], leftX, doc.y + 2, { width: headerTextW });

    // Portrait frame on right
    const illustratedPortrait = path.join(ROOT_DIR, 'src/assets/images/timeline_formal_portrait_1798187331046.jpg');
    const portraitPath = fs.existsSync(illustratedPortrait)
      ? illustratedPortrait
      : path.join(ROOT_DIR, 'public/cv/cv-portrait.jpg');
    if (fs.existsSync(portraitPath)) {
      doc.save();
      doc.roundedRect(photoX, headerTop, photoW, photoH, 3).clip();
      doc.image(portraitPath, photoX, headerTop, { width: photoW, height: photoH });
      doc.restore();
      doc
        .roundedRect(photoX, headerTop, photoW, photoH, 3)
        .lineWidth(0.75)
        .strokeColor('#C8BEDF')
        .stroke();
    }

    const headerBottom = Math.max(doc.y, headerTop + photoH) + 9;
    doc
      .moveTo(leftX, headerBottom)
      .lineTo(leftX + contentW, headerBottom)
      .lineWidth(1.4)
      .strokeColor('#131217')
      .stroke();

    // Executive Summary
    let curY = headerBottom + 9;
    doc
      .font(fonts.monoBold)
      .fontSize(7.8)
      .fillColor('#523687')
      .text(data.summaryTitle, leftX, curY, { width: contentW, characterSpacing: 0.75 });

    doc
      .font(fonts.sans)
      .fontSize(8.5)
      .fillColor('#2D2B36')
      .text(data.summary, leftX, doc.y + 3, { width: contentW, lineGap: 1.8 });

    const colsTop = doc.y + 12;
    const leftColW = 318;
    const gapW = 24;
    const rightColX = leftX + leftColW + gapW;
    const rightColW = contentW - leftColW - gapW;

    // Subtle vertical divider between columns
    doc
      .moveTo(leftX + leftColW + gapW / 2, colsTop)
      .lineTo(leftX + leftColW + gapW / 2, pageH - 42)
      .lineWidth(0.5)
      .strokeColor('#E5DFEF')
      .stroke();

    // ---------------- LEFT COLUMN: EXPERIENCE + EDUCATION ----------------
    let ly = drawSectionHeading(doc, fonts, data.expTitle, leftX, colsTop, leftColW);

    for (const exp of data.experiences) {
      doc
        .font(fonts.sansBold)
        .fontSize(9.2)
        .fillColor('#131217')
        .text(exp.title, leftX, ly, { width: leftColW - 68 });
      const titleEndY = doc.y;

      doc
        .font(fonts.monoBold)
        .fontSize(7.4)
        .fillColor('#6D4EA6')
        .text(exp.date, leftX + leftColW - 66, ly + 1, { width: 66, align: 'right' });

      doc
        .font(fonts.sansBold)
        .fontSize(8.2)
        .fillColor('#524F5E')
        .text(exp.org, leftX, Math.max(titleEndY, doc.y) + 1.5, { width: leftColW });

      let by = doc.y + 2.5;
      for (const b of exp.bullets) {
        doc.circle(leftX + 3.5, by + 4, 1.3).fill('#6D4EA6');
        doc
          .font(fonts.sans)
          .fontSize(8.2)
          .fillColor('#2F2D38')
          .text(b, leftX + 10, by, { width: leftColW - 10, lineGap: 1.6 });
        by = doc.y + 2.5;
      }
      ly = by + 6;
    }

    ly += 4;
    ly = drawSectionHeading(doc, fonts, data.eduTitle, leftX, ly, leftColW);

    for (const edu of data.education) {
      doc
        .font(fonts.sansBold)
        .fontSize(9)
        .fillColor('#131217')
        .text(edu.title, leftX, ly, { width: leftColW - 68 });
      const eEndY = doc.y;

      doc
        .font(fonts.monoBold)
        .fontSize(7.4)
        .fillColor('#6D4EA6')
        .text(edu.date, leftX + leftColW - 66, ly + 1, { width: 66, align: 'right' });

      doc
        .font(fonts.sansBold)
        .fontSize(8.1)
        .fillColor('#524F5E')
        .text(edu.org, leftX, Math.max(eEndY, doc.y) + 1.5, { width: leftColW });

      doc
        .font(fonts.sans)
        .fontSize(8.1)
        .fillColor('#3C3A47')
        .text(edu.note, leftX, doc.y + 2, { width: leftColW, lineGap: 1.5 });

      ly = doc.y + 7;
    }

    // ---------------- RIGHT COLUMN: CERTS + PROJECTS + SKILLS + LANG + TARGET ----------------
    let ry = drawSectionHeading(doc, fonts, data.certTitle, rightColX, colsTop, rightColW);

    for (const cert of data.certs) {
      doc
        .font(fonts.sansBold)
        .fontSize(8.3)
        .fillColor('#131217')
        .text(cert.label, rightColX, ry, { width: rightColW });
      doc
        .font(fonts.sans)
        .fontSize(7.8)
        .fillColor('#484654')
        .text(cert.sub, rightColX, doc.y + 1, { width: rightColW, lineGap: 1.2 });
      ry = doc.y + 5.5;
    }

    ry += 4;
    ry = drawSectionHeading(doc, fonts, data.projTitle, rightColX, ry, rightColW);

    for (const proj of data.projects) {
      doc
        .font(fonts.sansBold)
        .fontSize(8.3)
        .fillColor('#131217')
        .text(proj.name, rightColX, ry, { width: rightColW });
      doc
        .font(fonts.sans)
        .fontSize(7.8)
        .fillColor('#3C3A47')
        .text(proj.desc, rightColX, doc.y + 1.2, { width: rightColW, lineGap: 1.3 });
      ry = doc.y + 5.5;
    }

    ry += 4;
    ry = drawSectionHeading(doc, fonts, data.skillTitle, rightColX, ry, rightColW);

    for (const sk of data.skills) {
      doc
        .font(fonts.sansBold)
        .fontSize(8.2)
        .fillColor('#6D4EA6')
        .text(sk.group, rightColX, ry, { width: rightColW });
      doc
        .font(fonts.sans)
        .fontSize(7.8)
        .fillColor('#3C3A47')
        .text(sk.items, rightColX, doc.y + 1.2, { width: rightColW, lineGap: 1.3 });
      ry = doc.y + 5.5;
    }

    ry += 4;
    ry = drawSectionHeading(doc, fonts, data.langTitle, rightColX, ry, rightColW);
    doc
      .font(fonts.sans)
      .fontSize(7.9)
      .fillColor('#2F2D38')
      .text(data.langs, rightColX, ry, { width: rightColW, lineGap: 1.3 });

    ry = doc.y + 7;
    ry = drawSectionHeading(doc, fonts, data.targetTitle, rightColX, ry, rightColW);
    doc
      .font(fonts.sans)
      .fontSize(7.8)
      .fillColor('#2F2D38')
      .text(data.targetRoles, rightColX, ry, { width: rightColW, lineGap: 1.3 });

    // Footer Clinical Scope Rule (explicitly bounded to stay on Page 1)
    const footY = pageH - 31;
    doc
      .moveTo(leftX, footY)
      .lineTo(leftX + contentW, footY)
      .lineWidth(0.5)
      .strokeColor('#D9D0EA')
      .stroke();
    doc
      .font(fonts.sans)
      .fontSize(7.2)
      .fillColor('#6E6C7D')
      .text(data.footerNote, leftX, footY + 4.5, { width: contentW, lineBreak: false });

    doc.end();
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const outDir = path.join(ROOT_DIR, 'public/cv');
  fs.mkdirSync(outDir, { recursive: true });
  Promise.all([buildCvPdfBuffer('id'), buildCvPdfBuffer('en')])
    .then(([idBuf, enBuf]) => {
      fs.writeFileSync(path.join(outDir, 'CV-Nur-Abdullah-Kholiq.pdf'), idBuf);
      fs.writeFileSync(path.join(outDir, 'CV-Nur-Abdullah-Kholiq-EN.pdf'), enBuf);
      console.log(`Generated ID (${idBuf.length} bytes) & EN (${enBuf.length} bytes) CV PDFs.`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

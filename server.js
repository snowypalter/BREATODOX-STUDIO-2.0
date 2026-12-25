import compression from 'compression';
import express from 'express';
import fs from 'fs';
import path from 'path';
import QRCode from 'qrcode';
import { fileURLToPath } from 'url';
import { buildCvPdfBuffer } from './lib/cv-generator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');
app.use(
  compression({
    filter: (req, res) => {
      if (req.path.startsWith('/cv/download') || req.path.endsWith('.pdf')) {
        return false;
      }
      return compression.filter(req, res);
    },
  })
);
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

const staticLongCache = {
  maxAge: '7d',
  etag: true,
  lastModified: true,
};

const staticNoCache = {
  maxAge: 0,
  etag: true,
  lastModified: true,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-cache');
  },
};

app.use('/public', express.static(path.join(__dirname, 'public'), staticNoCache));
app.use('/css', express.static(path.join(__dirname, 'public/css'), staticNoCache));
app.use('/js', express.static(path.join(__dirname, 'public/js'), staticNoCache));
app.use('/media', express.static(path.join(__dirname, 'public/media'), staticLongCache));
app.use('/cv', express.static(path.join(__dirname, 'public/cv'), staticNoCache));
app.use('/assets/aistudio', express.static(path.join(__dirname, 'public/assets/aistudio'), staticLongCache));
app.use('/src/assets/images', express.static(path.join(__dirname, 'src/assets/images'), staticLongCache));
app.use('/assets', express.static(path.join(__dirname, 'assets'), staticLongCache));
app.use('/videos', express.static(path.join(__dirname, 'public/videos'), staticLongCache));
app.use('/videos', express.static(path.join(__dirname, 'video/out'), staticLongCache));

app.get('/videos/download/:file', (req, res) => {
  const allowed = new Set([
    'portfolio-minimal-showcase.mp4',
    'portfolio-opening.mp4',
    'portfolio-film.mp4',
  ]);
  const file = typeof req.params.file === 'string' ? req.params.file.trim() : '';
  if (!allowed.has(file)) {
    return res.status(404).json({ error: 'Video file not found' });
  }
  const pubPath = path.join(__dirname, 'public/videos', file);
  const outPath = path.join(__dirname, 'video/out', file);
  const targetPath = fs.existsSync(pubPath) ? pubPath : fs.existsSync(outPath) ? outPath : null;
  if (!targetPath) {
    return res.status(404).json({ error: 'Video file is not rendered yet' });
  }
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'video/mp4');
  return res.download(targetPath, file);
});

app.get('/api/qr', async (req, res) => {
  try {
    const raw = typeof req.query.text === 'string' ? req.query.text.trim() : '';
    if (!raw || raw.length > 1024) {
      return res.status(400).json({ error: 'Invalid or missing text parameter' });
    }
    const format = req.query.format === 'png' ? 'png' : 'svg';
    const options = {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: format === 'png' ? 512 : undefined,
      color: {
        dark: '#131217',
        light: '#FFFFFF',
      },
    };

    if (format === 'png') {
      const pngBuffer = await QRCode.toBuffer(raw, options);
      res.setHeader('Content-Type', 'image/png');
      if (req.query.download === '1') {
        res.setHeader('Content-Disposition', 'attachment; filename="qr-jalan-pintas-nur-abdullah.png"');
      }
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).send(pngBuffer);
    }

    const svg = await QRCode.toString(raw, { ...options, type: 'svg' });
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(svg);
  } catch (err) {
    console.error('QR generation error:', err);
    return res.status(500).json({ error: 'Unable to generate QR code' });
  }
});

app.get('/api/firebase-config', (_req, res) => {
  try {
    const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) {
      return res.status(404).json({ error: 'Firebase config not found' });
    }
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    res.setHeader('Cache-Control', 'no-cache');
    return res.status(200).json({
      projectId: raw.projectId || '',
      appId: raw.appId || '',
      apiKey: raw.apiKey || '',
      authDomain: raw.authDomain || '',
      storageBucket: raw.storageBucket || '',
      messagingSenderId: raw.messagingSenderId || '',
    });
  } catch (err) {
    console.error('Firebase config error:', err);
    return res.status(500).json({ error: 'Unable to load Firebase config' });
  }
});

app.get(['/', '/index.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(['/showreel', '/showreel.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'showreel.html'));
});

app.get(['/cv/preview', '/cv'], (req, res) => {
  const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  res.redirect(302, `/public/cv/cv-print.html${qs}`);
});

app.get('/cv/download', async (req, res) => {
  try {
    const lang = req.query.lang === 'en' ? 'en' : 'id';
    const filename = lang === 'en' ? 'CV-Nur-Abdullah-Kholiq-EN.pdf' : 'CV-Nur-Abdullah-Kholiq.pdf';
    const pdfPath = path.join(__dirname, 'public/cv', filename);
    const disposition = req.query.inline === '1' ? 'inline' : 'attachment';

    const buf = fs.existsSync(pdfPath) ? fs.readFileSync(pdfPath) : await buildCvPdfBuffer(lang);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${disposition}; filename="${filename}"`);
    res.setHeader('Content-Length', String(buf.length));
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res.status(200).send(buf);
  } catch (err) {
    console.error('CV download error:', err);
    return res.status(500).json({ error: 'Unable to generate CV PDF' });
  }
});

app.use((req, res) => {
  res.status(404);
  const ext = path.extname(req.path);
  if (ext || req.path.startsWith('/api/')) {
    return res.json({ error: 'Not Found', path: req.path });
  }
  return res.type('html').send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 — Halaman Tidak Ditemukan | Nur Abdullah Kholiq</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0C0C10; color: #F5F4F0; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; padding: 1.5rem; }
    .box { max-width: 440px; text-align: center; border: 1px solid rgba(245,244,240,0.14); background: #15141B; padding: 2.25rem; }
    .code { font-family: monospace; color: #B39AE3; font-size: 0.85rem; letter-spacing: 0.16em; text-transform: uppercase; }
    h1 { margin: 0.65rem 0 0.75rem; font-size: 1.55rem; font-weight: 700; }
    p { color: #CBC7D6; font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.65rem; }
    a { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.7rem 1.35rem; background: #6D4EA6; color: #FFFFFF; font-weight: 600; text-decoration: none; font-size: 0.85rem; letter-spacing: 0.08em; text-transform: uppercase; }
    a:hover { background: #593D8E; }
  </style>
</head>
<body>
  <div class="box">
    <div class="code">ERROR 404</div>
    <h1>Halaman tidak ditemukan</h1>
    <p>Tautan yang Anda buka tidak tersedia. Silakan kembali ke beranda portofolio utama.</p>
    <a href="/">Kembali ke Beranda →</a>
  </div>
</body>
</html>`);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});

# Nur Abdullah Kholiq — Portfolio & Motion Showreel

Personal portfolio website built with Express (`server.js`), vanilla HTML/CSS/JS, dynamic A4 PDF CV generation (`pdfkit`), dynamic QR shortcuts (`/api/qr`), and pre-rendered Remotion MP4 motion showreels (`public/videos/`).

## Run Locally

```bash
npm install
npm start
```

Server listens on `http://localhost:3000` (or `process.env.PORT`).

## Deploy Publicly

Because `/cv/download`, `/api/qr`, `/videos/download/:file`, `/showreel`, and `/cv` are handled by `server.js`, deploy this repository as a **Node.js Web Service** (e.g. Google Cloud Run, Render, or Railway) rather than static-only GitHub Pages:

- **Build Command**: `npm install`
- **Start Command**: `npm start`

import fs from 'fs/promises';
import path from 'path';
import puppeteer from 'puppeteer';
import QRCode from 'qrcode';

const uploadsDir = path.join(process.cwd(), 'uploads', 'certificates');

async function ensureUploadsDir() {
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
  } catch (err) {
    // ignore
  }
}

function certificateHtml({ collegeName, title, studentName, projectTitle, facultyName, dateStr, certificateId, signatureUrl, qrDataUrl, collegeLogoUrl }) {
  return `
  <!doctype html>
  <html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
    <style>
      @page { size: A4; margin: 24mm; }
      html,body { height:100%; margin:0; padding:0; }
      body { font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; color: #0f172a; background: #f8fafc; }
      .frame { border: 12px solid #0b1220; padding: 18px; height: calc(100% - 36px); box-sizing: border-box; display:flex; align-items:center; justify-content:center; }
      .card { width:100%; height:100%; background: linear-gradient(180deg,#ffffff 0%, #fbfdff 100%); padding:36px; box-sizing:border-box; position:relative; overflow:hidden; }
      .watermark { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; pointer-events:none; opacity:0.06; font-size:88px; font-family:'Playfair Display', serif; transform:rotate(-25deg); color:#b91c1c; }
      .header { text-align:center; margin-bottom:18px; }
      .logo { height:64px; object-fit:contain; margin-bottom:8px; }
      .college { font-size:18px; letter-spacing:1px; color:#111827; font-weight:600; }
      .cert-title { font-family:'Playfair Display', serif; font-size:34px; margin:10px 0; color:#0b1220; }
      .student { font-family:'Playfair Display', serif; font-size:36px; font-weight:700; margin:16px 0; color:#0b1220; }
      .lead { font-size:16px; color:#374151; margin-bottom:18px; }
      .project { font-style:italic; font-weight:600; color:#111827; }
      .meta { display:flex; justify-content:space-between; align-items:flex-end; margin-top:28px; }
      .left { display:flex; flex-direction:column; gap:6px; }
      .signature { height:56px; object-fit:contain; }
      .sign-name { font-weight:600; color:#0b1220; }
      .right { text-align:right; }
      .date { font-size:14px; color:#374151; }
      .cert-id { font-size:12px; color:#6b7280; margin-top:8px; }
      .seal { position:absolute; left:48px; bottom:48px; width:110px; height:110px; border-radius:9999px; background:radial-gradient(circle at 30% 20%, #ffd966, #c68600); display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(2,6,23,0.2); }
      .seal .text { font-family:'Playfair Display', serif; font-size:12px; font-weight:700; color:#2b1b00; text-align:center; }
      .qr { width:90px; height:90px; border-radius:6px; }
      @media print {
        .frame { border-width:8px; }
        .watermark { opacity:0.04; }
      }
    </style>
  </head>
  <body>
    <div class="frame">
      <div class="card">
        <div class="watermark">${collegeName || ''}</div>
        <div class="header">
          ${collegeLogoUrl ? `<img class="logo" src="${collegeLogoUrl}" alt="logo" />` : ''}
          <div class="college">${collegeName}</div>
          <div class="cert-title">Certificate of Completion</div>
        </div>

        <div style="text-align:center;">
          <div class="lead">This is to certify that</div>
          <div class="student">${studentName}</div>
          <div class="lead">has successfully completed the project</div>
          <div class="project">"${projectTitle}"</div>
        </div>

        <div class="meta">
          <div class="left">
            ${signatureUrl ? `<img src="${signatureUrl}" class="signature" alt="signature"/>` : ''}
            <div class="sign-name">${facultyName}</div>
            <div style="font-size:13px;color:#6b7280;">Faculty</div>
          </div>

          <div class="right">
            <div class="date">${dateStr}</div>
            <div class="cert-id">Certificate ID: ${certificateId}</div>
            ${qrDataUrl ? `<div style="margin-top:8px;"><img src="${qrDataUrl}" class="qr"/></div>` : ''}
          </div>
        </div>

        <div class="seal"><div class="text">${collegeName ? collegeName.split(' ').slice(0,2).join(' ') : 'Certificate'}</div></div>
      </div>
    </div>
  </body>
  </html>
  `;
}

export async function generateCertificatePDF(student, project, certificateId, options = {}) {
  await ensureUploadsDir();

  const collegeName = options.collegeName || process.env.COLLEGE_NAME || 'Your College Name';
  const facultyName = options.facultyName || project.owner?.name || 'Faculty';
  // Use provided signature if given; otherwise generate a simple inline SVG signature using a cursive Google font
  const providedSignature = options.signatureUrl || '';
  let signatureUrl = providedSignature;
  if (!providedSignature) {
    const sigText = facultyName || 'Faculty';
    const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns='http://www.w3.org/2000/svg' width='420' height='120'><style>@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap'); text{font-family:\'Great Vibes\', cursive; font-size:48px; fill:#0b1220;}</style><text x='20' y='80'>${sigText}</text></svg>`;
    signatureUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  const collegeLogoUrl = options.collegeLogoUrl || '';
  const design = options.design || 'modern';
  const dateStr = new Date().toLocaleDateString();

  const qrPayload = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify?certificateId=${certificateId}`;
  const qrDataUrl = await QRCode.toDataURL(qrPayload);

  const html = certificateHtml({
    collegeName,
    title: 'Certificate of Completion',
    studentName: student.name,
    projectTitle: project.title,
    facultyName,
    dateStr,
    certificateId,
    signatureUrl,
    qrDataUrl,
    collegeLogoUrl,
    design
  });

  // Launch puppeteer and render PDF
  const launchOptions = {
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    headless: process.env.PUPPETEER_HEADLESS || 'new'
  };

  // Allow using an external Chrome/Chromium binary via env var
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    launchOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  const browser = await puppeteer.launch(launchOptions);
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const fileName = `certificate_${project._id.toString()}_${student._id.toString()}_${Date.now()}.pdf`;
    const filePath = path.join(uploadsDir, fileName);
    await page.pdf({ path: filePath, format: 'A4', printBackground: true, margin: { top: '20mm', bottom: '20mm', left: '20mm', right: '20mm' } });
    return { filePath, fileName };
  } finally {
    await browser.close();
  }
}

export default generateCertificatePDF;

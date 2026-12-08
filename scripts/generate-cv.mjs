/**
 * Prints the web CV (/resume/ and /de/resume/) to A4 PDFs, so the downloads
 * always match the site's verified content.
 *
 * Needs a running static server of the current build:
 *   npm run build && npm run preview   (in one terminal)
 *   npm run generate:cv                (in another)
 * Then build again so the new PDFs are part of out/.
 * BASE_URL overrides the server address (default http://localhost:4173).
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = path.resolve(import.meta.dirname, '..');
const baseUrl = process.env.BASE_URL ?? 'http://localhost:4173';
const targets = [
  { url: '/resume/', file: 'cv-md-alamgir-hossain-en.pdf', title: 'CV Md Alamgir Hossain' },
  { url: '/de/resume/', file: 'cv-md-alamgir-hossain-de.pdf', title: 'Lebenslauf Md Alamgir Hossain' },
];

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const page = await browser.newPage();
await page.emulateMedia({ colorScheme: 'light', media: 'print' });
for (const target of targets) {
  await page.goto(new URL(target.url, baseUrl).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, tagged: true, outline: true });
  for (const dir of ['public/documents', 'out/documents']) {
    const full = path.join(root, dir);
    if (dir.startsWith('out') && !fs.existsSync(path.join(root, 'out'))) continue;
    fs.mkdirSync(full, { recursive: true });
    fs.writeFileSync(path.join(full, target.file), pdf);
  }
  console.log(`${target.file}: ${(pdf.length / 1024).toFixed(0)} KB`);
}
await browser.close();

/**
 * Renders the Open Graph images (1200x630) for both languages with the site's
 * own fonts and portrait. Output: public/og/og-en.png and public/og/og-de.png
 * Usage: npm run generate:og
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = path.resolve(import.meta.dirname, '..');
const file = (p) => pathToFileURL(path.join(root, p)).href;
const fonts = {
  display: file('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
  body: file('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),
  mono: file('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'),
};
const portrait = file('public/images/portrait/alamgir-720.jpg');

const copy = {
  en: { lines: ['Software QA & Test Automation Engineer', 'Applied AI & Computer Vision Researcher'], place: 'Essen, Germany' },
  de: { lines: ['Software-QA- & Testautomatisierungs-Engineer', 'Forscher für angewandte KI & Computer Vision'], place: 'Essen, Deutschland' },
};

const html = (locale) => `<!DOCTYPE html><html lang="${locale}"><head><meta charset="utf-8"><style>
@font-face{font-family:D;src:url(${fonts.display}) format('woff2');font-weight:300 700}
@font-face{font-family:B;src:url(${fonts.body}) format('woff2');font-weight:100 900}
@font-face{font-family:M;src:url(${fonts.mono}) format('woff2');font-weight:100 800}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#130003;color:#F8FAFC;font-family:B;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,77,90,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,77,90,.08) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(ellipse at 75% 40%,#000 25%,transparent 75%)}
.left{position:absolute;left:72px;top:64px;width:700px}
.logo{display:flex;align-items:center;gap:14px;font:600 22px D}
.name{margin-top:48px;font:600 30px D;letter-spacing:-.01em}
.statement{margin-top:18px;font:600 66px/1.02 D;letter-spacing:-.04em}
.statement b{font-weight:600;color:#FF1928}
.sea{position:absolute;left:0;right:0;bottom:0;height:74px;width:1200px}
.spec{margin-top:30px;font:500 22px/1.5 D;color:#F8FAFC}
.spec span{display:flex;align-items:center;gap:12px}.spec i{width:10px;height:10px;display:inline-block}
.place{position:absolute;left:72px;bottom:92px;font:400 18px B;color:#E2ABB0}
.photo{position:absolute;right:84px;top:92px;width:300px}
.photo img{width:300px;height:400px;object-fit:cover;border-radius:16px;display:block}
.ret{position:absolute;inset:-12px;background:linear-gradient(#FF3D4B,#FF3D4B) top left/28px 3px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) top left/3px 28px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) top right/28px 3px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) top right/3px 28px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) bottom left/28px 3px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) bottom left/3px 28px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) bottom right/28px 3px no-repeat,linear-gradient(#FF3D4B,#FF3D4B) bottom right/3px 28px no-repeat}
.tag{position:absolute;left:-12px;top:-46px;background:#FF3D4B;color:#130003;font:500 15px M;padding:3px 9px;border-radius:4px}
</style></head><body><div class="grid"></div>
<svg class="sea" viewBox="0 0 1200 74" preserveAspectRatio="none"><path fill="#FF1928" d="M0 34C200 2 400 2 600 34S1000 66 1200 34V74H0Z"/><path fill="#8C000E" d="M0 50C150 70 300 70 450 50S900 30 1200 54V74H0Z"/></svg>
<div class="left">
  <div class="logo"><svg viewBox="0 0 40 32" width="40" height="32"><g fill="none" stroke="#F8FAFC" stroke-width="3.4" stroke-linecap="square"><path d="M3 29 L11 3 L19 29"/><path d="M23 3 V29 M34 3 V29"/><path d="M6.1 19 H34"/></g><rect x="36.4" y="25.6" width="3.6" height="3.6" fill="#FF3D4B"/></svg></div>
  <p class="name">Md Alamgir Hossain</p>
  <p class="statement" lang="en">Engineering Reliability.<br><b>Exploring Intelligence.</b></p>
  <p class="spec"><span><i style="background:#FF3D4B"></i>${copy[locale].lines[0]}</span><span><i style="background:#FF858D"></i>${copy[locale].lines[1]}</span></p>
</div>
<p class="place">${copy[locale].place} · techalamgirhossain.github.io</p>
<div class="photo"><img src="${portrait}" alt=""><span class="ret"></span><span class="tag">person 01</span></div>
</body></html>`;

const outDir = path.join(root, 'public', 'og');
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const locale of ['en', 'de']) {
  const tmp = path.join(outDir, `.og-${locale}.html`);
  fs.writeFileSync(tmp, html(locale));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(outDir, `og-${locale}.png`) });
  fs.rmSync(tmp);
  console.log(`public/og/og-${locale}.png`);
}
await browser.close();

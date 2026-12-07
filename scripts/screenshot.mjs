/**
 * Captures screenshots of the built site for review.
 * Usage: node scripts/screenshot.mjs <baseUrl> <outDir> [paths...] [--widths=390,1440] [--theme=dark|light] [--full]
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const [baseUrl = 'http://localhost:4173', outDir = 'reports/screenshots', ...paths] = args.filter((a) => !a.startsWith('--'));
const widths = (flags.widths ?? '1440,390').split(',').map(Number);
const themes = (flags.theme ?? 'dark').split(',');
const full = 'full' in flags;

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
for (const theme of themes) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, deviceScaleFactor: 1, colorScheme: theme === 'dark' ? 'dark' : 'light', reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const p of paths.length ? paths : ['/']) {
      await page.goto(new URL(p, baseUrl).href, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
      const name = `${(p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home')}-${width}-${theme}.png`;
      await page.screenshot({ path: path.join(outDir, name), fullPage: full });
      console.log(name);
    }
    await context.close();
  }
}
await browser.close();

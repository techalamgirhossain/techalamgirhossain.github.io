/**
 * Broken-link check for the static export.
 *
 * Internal: every href/src in every HTML file must resolve to a file in out/
 * (folder URLs to index.html), and every #fragment must exist on its target.
 * External: collected and, with --external, requested once each (HEAD, then
 * GET). Some sites block automated requests (LinkedIn answers 999, IEEE
 * often 418); those codes are reported as warnings, not failures.
 *
 * Usage: node scripts/check-links.mjs [dir=out] [--external]
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = path.resolve(args.find((a) => !a.startsWith('--')) ?? 'out');
const checkExternal = args.includes('--external');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : entry.name.endsWith('.html') ? [full] : [];
  });
}

const htmlFiles = walk(root);
const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = fs.readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}

function resolveTarget(urlPath) {
  let clean = decodeURIComponent(urlPath);
  if (basePath && clean.startsWith(basePath)) clean = clean.slice(basePath.length) || '/';
  const full = path.join(root, clean);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  const index = path.join(full, 'index.html');
  if (fs.existsSync(index)) return index;
  if (fs.existsSync(`${full}.html`)) return `${full}.html`;
  return null;
}

const broken = [];
const external = new Map();
let checked = 0;

for (const file of htmlFiles) {
  if (file.endsWith(`${path.sep}404.html`) || file.includes(`${path.sep}_not-found`)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const pagePath = `/${path.relative(root, file).replace(/index\.html$/, '').split(path.sep).join('/')}`;
  const refs = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  const srcsets = [...html.matchAll(/\ssrcSet="([^"]+)"|\ssrcset="([^"]+)"/g)].flatMap((m) => (m[1] ?? m[2]).split(',').map((s) => s.trim().split(' ')[0]));
  for (const ref of [...refs, ...srcsets]) {
    if (!ref || ref.startsWith('data:') || ref.startsWith('mailto:') || ref.startsWith('tel:') || ref.startsWith('javascript:')) continue;
    checked++;
    if (/^https?:\/\//.test(ref)) {
      if (ref.startsWith('https://techalamgirhossain.github.io')) {
        // Canonical and alternate URLs: check they map to a local page.
        const local = ref.replace('https://techalamgirhossain.github.io', '') || '/';
        if (!resolveTarget(local.split('#')[0])) broken.push(`${pagePath}: ${ref} (no local page)`);
        continue;
      }
      if (!external.has(ref)) external.set(ref, new Set());
      external.get(ref).add(pagePath);
      continue;
    }
    const [target, fragment] = ref.startsWith('#') ? [pagePath, ref.slice(1)] : ref.split('#');
    const urlPath = target.split('?')[0];
    const resolved = urlPath.startsWith('/') ? resolveTarget(urlPath) : resolveTarget(path.posix.join(pagePath, urlPath));
    if (!resolved) {
      broken.push(`${pagePath}: ${ref}`);
      continue;
    }
    if (fragment && resolved.endsWith('.html') && !idsOf(resolved).has(fragment)) broken.push(`${pagePath}: ${ref} (missing #${fragment})`);
  }
}

console.log(`Checked ${checked} references in ${htmlFiles.length} HTML files.`);
console.log(`${external.size} unique external links.`);

const warnings = [];
if (checkExternal) {
  const blockedCodes = new Set([401, 403, 405, 418, 429, 999]);
  for (const [url, pages] of external) {
    try {
      let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (res.status >= 400) res = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (blockedCodes.has(res.status)) warnings.push(`${url} answered ${res.status} (blocks automated checks)`);
      else if (res.status >= 400) broken.push(`${[...pages][0]}: ${url} (HTTP ${res.status})`);
    } catch (error) {
      warnings.push(`${url} could not be reached: ${error.message}`);
    }
  }
} else {
  for (const url of [...external.keys()].sort()) console.log(`  external: ${url}`);
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (broken.length) {
  console.error(`\n${broken.length} broken reference(s):`);
  for (const item of broken) console.error(`  ${item}`);
  process.exit(1);
}
console.log('No broken internal links.');

/**
 * Minimal static file server that behaves like GitHub Pages:
 * /path/ serves /path/index.html, /path redirects to /path/ when that folder
 * exists, unknown paths get 404.html with status 404.
 *
 * Usage: node scripts/serve.mjs [dir=out] [port=4173]
 * Set BASE_PATH to serve the export under a sub-path, e.g. /portfolio-v2.
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(process.argv[2] ?? 'out');
const port = Number(process.argv[3] ?? process.env.PORT ?? 4173);
const basePath = process.env.BASE_PATH ?? '';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
};

function send(res, status, file) {
  const ext = path.extname(file);
  const stat = fs.statSync(file);
  const range = res.req.headers.range;
  const headers = { 'Content-Type': types[ext] ?? 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  if (range && ext === '.mp4') {
    const [startText, endText] = range.replace('bytes=', '').split('-');
    const start = Number(startText);
    const end = endText ? Number(endText) : stat.size - 1;
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
    fs.createReadStream(file, { start, end }).pipe(res);
    return;
  }
  // Compress text like GitHub Pages does, so local measurements are realistic.
  const compressible = /^(text\/|application\/(json|xml|manifest)|image\/svg)/.test(headers['Content-Type']);
  if (compressible && /\bgzip\b/.test(res.req.headers['accept-encoding'] ?? '')) {
    const body = zlib.gzipSync(fs.readFileSync(file));
    res.writeHead(status, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': body.length, Vary: 'Accept-Encoding' });
    return res.end(res.req.method === 'HEAD' ? undefined : body);
  }
  res.writeHead(status, { ...headers, 'Content-Length': stat.size });
  if (res.req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  let url = decodeURIComponent((req.url ?? '/').split('?')[0].split('#')[0]);
  if (basePath) {
    if (!url.startsWith(basePath)) return send(res, 404, path.join(root, '404.html'));
    url = url.slice(basePath.length) || '/';
  }
  const target = path.normalize(path.join(root, url));
  if (!target.startsWith(root)) {
    res.writeHead(400).end();
    return;
  }
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return send(res, 200, target);
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    if (!url.endsWith('/')) {
      res.writeHead(301, { Location: `${basePath}${url}/` }).end();
      return;
    }
    const index = path.join(target, 'index.html');
    if (fs.existsSync(index)) return send(res, 200, index);
  }
  if (fs.existsSync(`${target}.html`)) return send(res, 200, `${target}.html`);
  return send(res, 404, path.join(root, '404.html'));
});

server.listen(port, () => console.log(`Serving ${root} at http://localhost:${port}${basePath}/`));

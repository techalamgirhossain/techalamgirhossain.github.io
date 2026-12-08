/**
 * Builds the responsive images in public/images/ from the originals in
 * assets/source/. Run after replacing a photo: npm run generate:images
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const src = (name) => path.join(root, 'assets', 'source', name);
const out = (...parts) => path.join(root, 'public', 'images', ...parts);

async function portrait() {
  await fs.mkdir(out('portrait'), { recursive: true });
  for (const width of [360, 720]) {
    const base = sharp(src('alamgir.jpg')).resize({ width });
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(out('portrait', `alamgir-${width}.avif`));
    await base.clone().webp({ quality: 78 }).toFile(out('portrait', `alamgir-${width}.webp`));
    await base.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(out('portrait', `alamgir-${width}.jpg`));
  }
}

async function creative() {
  await fs.mkdir(out('creative'), { recursive: true });
  const files = [
    ['the-lonely-guitar-poster.jpg', 'the-lonely-guitar-poster', 1280],
    ['a-journey-by-rickshaw-poster.jpg', 'a-journey-by-rickshaw-poster', 1280],
    ['a-journey-by-rickshaw-front.jpg', 'a-journey-by-rickshaw-front', 1000],
    ['a-journey-by-rickshaw-back.jpg', 'a-journey-by-rickshaw-back', 1000],
  ];
  for (const [input, name, width] of files) {
    const base = sharp(src(input)).resize({ width });
    await base.clone().webp({ quality: 76 }).toFile(out('creative', `${name}.webp`));
    await base.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(out('creative', `${name}.jpg`));
    // Half-width version for phones.
    await sharp(src(input)).resize({ width: Math.round(width / 2) }).webp({ quality: 74 }).toFile(out('creative', `${name}-${Math.round(width / 2)}.webp`));
  }
}

await portrait();
await creative();
console.log('Images written to public/images/');

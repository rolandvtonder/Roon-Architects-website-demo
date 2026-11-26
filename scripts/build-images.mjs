// Builds web-ready masters in src/assets/img/ from the originals in media/.
// Astro then makes the AVIF/WebP srcsets from these at build time.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const index = Object.fromEntries(
  fs.readFileSync(path.join(root, 'scripts/photo-index.tsv'), 'utf8')
    .trim().split(/\r?\n/).map((l) => l.split('\t')),
);
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'scripts/images.json'), 'utf8'));
const out = path.join(root, 'src/assets/img');
fs.mkdirSync(out, { recursive: true });

for (const [key, entry] of Object.entries(catalog)) {
  if (key.startsWith('_')) continue;
  const [ref] = entry;
  const file = index[ref];
  if (!file) throw new Error(`Unknown photo ref ${ref} for ${key}`);
  const src = path.join(root, ref.startsWith('o') ? 'media/old-site' : 'media', file);
  const dest = path.join(out, `${key}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs > fs.statSync(src).mtimeMs) continue;
  await sharp(src)
    .rotate()
    .flatten({ background: '#ffffff' })
    .resize(2400, 2400, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(dest);
  console.log('built', key);
}

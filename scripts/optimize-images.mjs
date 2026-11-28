// Converts PNG/JPG screenshots in public/img to WebP (max 1600px wide).
// Usage: node scripts/optimize-images.mjs [--delete-originals]
// The og:image (hero-showcase.jpg) is left alone: it stays a JPG for social previews.
import { readdir, stat, unlink } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/img';
const KEEP_ORIGINAL = new Set(['hero-showcase.jpg']);
const deleteOriginals = process.argv.includes('--delete-originals');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let before = 0;
let after = 0;
for await (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;
  if (KEEP_ORIGINAL.has(basename(file))) continue; // social preview image stays a JPG as it is
  const out = file.slice(0, -ext.length) + '.webp';
  const img = sharp(file);
  const { width, height } = await img.metadata();
  await img
    .resize({ width: Math.min(width, 1600), withoutEnlargement: true })
    .webp({ quality: ext === '.png' ? 86 : 80, effort: 6 })
    .toFile(out);
  const a = (await stat(file)).size;
  const b = (await stat(out)).size;
  before += a;
  after += b;
  console.log(`${file} ${width}x${height} ${(a / 1024).toFixed(0)}KB -> ${(b / 1024).toFixed(0)}KB`);
  if (deleteOriginals && !KEEP_ORIGINAL.has(basename(file))) await unlink(file);
}
console.log(`Total ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`);

// Small 640px-wide copies (name-640.webp) used for catalog cards and the hero on phones.
for await (const file of walk(ROOT)) {
  if (!file.endsWith('.webp') || file.endsWith('-640.webp')) continue;
  const out = file.replace(/\.webp$/, '-640.webp');
  const { width } = await sharp(file).metadata();
  if (width <= 640) continue;
  await sharp(file).resize({ width: 640 }).webp({ quality: 80, effort: 6 }).toFile(out);
  console.log(`${out} ${((await stat(out)).size / 1024).toFixed(0)}KB`);
}

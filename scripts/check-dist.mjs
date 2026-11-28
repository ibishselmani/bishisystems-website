// Sanity checks for the built site in dist/ — run after `npm run build` (also runs in CI before deploy).
//  1. Every local link, script, stylesheet and image in the HTML pages points to an existing file.
//  2. Every image path in the catalog data exists, including its 640px thumbnail.
//  3. firebase.json header patterns are accepted by Firebase (no regex lookarounds).
//  4. Every inline <script> is allowed by the Content-Security-Policy hash list in firebase.json
//     (otherwise browsers would silently block it on the live site).
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_CATALOG_ITEMS } from '../src/data/catalog.js';

const DIST = 'dist';
const errors = [];

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) htmlFiles.push(full);
  }
})(DIST);

// Resolves a site path the way Firebase Hosting does with cleanUrls.
function existsOnSite(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  if (clean === '' || clean === '/') return true;
  const file = join(DIST, clean);
  return (
    (existsSync(file) && statSync(file).isFile()) ||
    existsSync(join(file, 'index.html')) ||
    existsSync(`${file}.html`)
  );
}

// 1. Local references in HTML
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf-8');
  for (const [, attr, value] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    if (!existsOnSite(value)) errors.push(`${file}: ${attr}="${value}" does not exist`);
  }
}

// 2. Catalog images
for (const item of ALL_CATALOG_ITEMS) {
  const paths = [item.image, item.lightImage, item.darkImage];
  for (const shot of item.screenshots || []) paths.push(shot.src, shot.lightSrc, shot.darkSrc);
  for (const path of paths.filter(Boolean)) {
    if (!existsOnSite(path)) errors.push(`catalog "${item.id}": image ${path} does not exist`);
    const thumb = path.replace(/\.webp$/, '-640.webp');
    if (thumb !== path && !existsOnSite(thumb)) {
      errors.push(`catalog "${item.id}": thumbnail ${thumb} is missing — run npm run optimize-images`);
    }
  }
}

// 3. firebase.json patterns: Firebase uses RE2, which has no lookaheads/lookbehinds.
for (const rule of JSON.parse(readFileSync('firebase.json', 'utf-8')).hosting.headers) {
  if (rule.regex && /\(\?[=!<]/.test(rule.regex)) {
    errors.push(`firebase.json: regex "${rule.regex}" uses a lookaround, which Firebase rejects`);
  }
}

// 4. Inline scripts vs. CSP
const csp = JSON.parse(readFileSync('firebase.json', 'utf-8'))
  .hosting.headers.flatMap((rule) => rule.headers)
  .find((h) => h.key === 'Content-Security-Policy')?.value;
if (!csp) errors.push('firebase.json: Content-Security-Policy header is missing');
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf-8');
  for (const [, body] of html.matchAll(
    /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
    if (csp && !csp.includes(hash)) {
      errors.push(`${file}: inline script is blocked by the CSP — add ${hash} to script-src in firebase.json`);
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in the built site:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ Checked ${htmlFiles.length} pages and ${ALL_CATALOG_ITEMS.length} catalog items — no problems.`);

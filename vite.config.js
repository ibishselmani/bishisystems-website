import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { seoPages } from './scripts/seo-plugin.js';
import { SITE } from './src/data/site.js';

const page = (name) => resolve(import.meta.dirname, name);

// Use the same security headers as Firebase Hosting in `vite preview`, so CSP problems show up locally.
const firebaseHeaders = Object.fromEntries(
  JSON.parse(readFileSync(page('firebase.json'), 'utf-8'))
    .hosting.headers.find((rule) => rule.source === '**')
    .headers.map(({ key, value }) => [key, value]),
);
delete firebaseHeaders['Strict-Transport-Security']; // HTTPS only; meaningless on localhost

export default defineConfig({
  plugins: [seoPages()],
  preview: {
    headers: firebaseHeaders,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: page('index.html'),
        flyer: page('flyer.html'),
        // Legal pages go live only together with the official launch (see src/data/site.js).
        ...(SITE.previewMode
          ? {}
          : { impressum: page('impressum.html'), datenschutz: page('datenschutz.html') }),
      },
    },
  },
});

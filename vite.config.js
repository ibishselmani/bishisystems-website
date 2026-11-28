import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { seoPages } from './scripts/seo-plugin.js';

export default defineConfig({
  plugins: [seoPages()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        impressum: resolve(import.meta.dirname, 'impressum.html'),
        datenschutz: resolve(import.meta.dirname, 'datenschutz.html'),
      },
    },
  },
});

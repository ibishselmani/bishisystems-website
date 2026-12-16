// Vite plugin: pre-renders index.html per language so search engines and link previews
// see real, translated content without running JavaScript.
//   /      English     /de/   German     /sq/   Albanian
// Each page gets translated text, title/description, canonical + hreflang links,
// a static catalog (replaced by the interactive one at runtime) and JSON-LD.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BRAND, BUILT_APPS, ORDER_TEMPLATES } from '../src/data/catalog.js';
import { UI_STRINGS, SUPPORTED_LANGS, localizeItem, langPath } from '../src/data/i18n.js';
import { SITE } from '../src/data/site.js';

const ORIGIN = `https://${BRAND.domain}`;
const OG_LOCALE = { en: 'en_US', de: 'de_DE', sq: 'sq_AL' };

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function lookup(lang, key) {
  const get = (dict) => key.split('.').reduce((v, p) => v?.[p], dict);
  const val = get(UI_STRINGS[lang]);
  return typeof val === 'string' ? val : get(UI_STRINGS.en);
}

const replaceBetween = (html, marker, content) =>
  html.replace(
    new RegExp(`<!--${marker}-->[\\s\\S]*?<!--/${marker}-->`),
    `<!--${marker}-->${content}<!--/${marker}-->`,
  );

function headTags(lang) {
  const url = ORIGIN + langPath(lang);
  const alternates = SUPPORTED_LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN + langPath(l)}">`,
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">`);

  const apps = BUILT_APPS.map((raw) => localizeItem(raw, lang));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${ORIGIN}/#org`,
        name: BRAND.name,
        url: `${ORIGIN}/`,
        email: BRAND.email,
        telephone: `+${BRAND.whatsappNumber}`,
        founder: { '@type': 'Person', name: BRAND.founder },
        knowsLanguage: ['en', 'de', 'sq'],
      },
      {
        '@type': 'WebSite',
        '@id': `${ORIGIN}/#website`,
        url: `${ORIGIN}/`,
        name: BRAND.name,
        inLanguage: lang,
        publisher: { '@id': `${ORIGIN}/#org` },
      },
      ...apps.map((app) => ({
        '@type': 'SoftwareApplication',
        name: app.title,
        description: app.summary,
        applicationCategory: 'BusinessApplication',
        operatingSystem:
          app.category === 'desktop'
            ? 'Windows, Linux'
            : app.category === 'web'
              ? 'Web, Android, iOS, Windows'
              : 'Android',
        image: ORIGIN + (app.lightImage || app.darkImage),
        publisher: { '@id': `${ORIGIN}/#org` },
      })),
    ],
  };

  return [
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n  ');
}

function staticCatalog(lang) {
  const card = (raw) => {
    const item = localizeItem(raw, lang);
    return `<article class="product-card"><div><div class="product-meta"><span class="cat-tag">${esc(item.categoryLabel)}</span><span class="badge badge-${esc(item.badgeTone)}">${esc(item.badge)}</span></div><h3 class="product-title">${esc(item.title)}</h3><p class="product-summary">${esc(item.summary)}</p></div></article>`;
  };
  return [...BUILT_APPS, ...ORDER_TEMPLATES].map(card).join('');
}

/** Keeps <!--preview-only--> or <!--launch-only--> blocks depending on SITE.previewMode. */
export function applySiteMode(html) {
  const drop = SITE.previewMode ? 'launch-only' : 'preview-only';
  const keep = SITE.previewMode ? 'preview-only' : 'launch-only';
  return html
    .replace(new RegExp(`<!--${drop}-->[\\s\\S]*?<!--/${drop}-->`, 'g'), '')
    .replace(new RegExp(`<!--/?${keep}-->`, 'g'), '');
}

export function renderLang(html, lang) {
  const t = (key) => lookup(lang, key);
  const url = ORIGIN + langPath(lang);

  html = html.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(t('meta.title'))}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*/, `$1${esc(t('meta.description'))}`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(t('meta.title'))}`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(t('meta.description'))}`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  html = html.replace(/(<meta property="og:locale" content=")[^"]*/, `$1${OG_LOCALE[lang]}`);

  // Text content of elements with data-i18n (they only hold plain text).
  html = html.replace(
    /(<([a-z][a-z0-9]*)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
    (_, open, _tag, key, _text, close) => `${open}${esc(t(key))}${close}`,
  );

  // Translated attributes.
  for (const [marker, attr] of [
    ['data-i18n-placeholder', 'placeholder'],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-alt', 'alt'],
  ]) {
    html = html.replace(new RegExp(`<[^>]*\\s${marker}="([^"]+)"[^>]*>`, 'g'), (tag, key) =>
      tag.replace(new RegExp(`(\\s${attr}=")[^"]*`), `$1${esc(t(key))}`),
    );
  }

  html = html.replace(
    /(<button[^>]*class="lang-btn"[^>]*data-lang="(\w+)"[^>]*aria-pressed=")[^"]*/g,
    (_, start, btnLang) => `${start}${btnLang === lang}`,
  );

  html = replaceBetween(html, 'seo-head', headTags(lang));
  html = replaceBetween(html, 'seo-catalog', staticCatalog(lang));
  return html;
}

export function seoPages() {
  let outDir = 'dist';
  return {
    name: 'bishisystems-seo-pages',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    // Dev server: serve /de/ and /sq/ with the same index.html (language comes from the path).
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (/^\/(de|sq)\/?(\?.*)?$/.test(req.url || '')) req.url = '/';
        next();
      });
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (/(^|[\\/])index\.html$/.test(ctx.filename)) return renderLang(applySiteMode(html), 'en');
        if (/(^|[\\/])flyer\.html$/.test(ctx.filename)) return applySiteMode(html);
        return html;
      },
    },
    async closeBundle() {
      if (!SITE.previewMode) {
        await writeFile(
          join(outDir, 'robots.txt'),
          `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
        );
      }
      const base = await readFile(join(outDir, 'index.html'), 'utf-8');
      for (const lang of SUPPORTED_LANGS.filter((l) => l !== 'en')) {
        await mkdir(join(outDir, lang), { recursive: true });
        await writeFile(join(outDir, lang, 'index.html'), renderLang(base, lang));
      }
    },
  };
}

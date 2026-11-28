# BishiSystems.com Website

Official storefront and service portal for **BishiSystems** (`bishisystems.com`) — Desktop Apps, Android Apps, Web Pages, Web Applications, and Cloud/Automation Services.

## Official Launch Checklist

The site currently runs in **preview mode** (`src/data/site.js` → `previewMode: true`):
test-site banner, hidden from search engines, no Impressum/Datenschutz pages.

To launch officially:

1. Fill in the highlighted placeholders (address, VAT status) in `impressum.html` and `datenschutz.html`.
2. Set `previewMode: false` in `src/data/site.js`. This removes the banner and `noindex`,
   builds and links the legal pages, and adds the sitemap to `robots.txt`.
3. Review the wording in `src/data/i18n.js` and `src/data/catalog.js` (it currently says
   "test site", "In Testing", "Concept").
4. Optional, in `src/data/catalog.js`:
   - `BRAND.form` — send the contact form via Web3Forms or Formspree.
   - `BRAND.analytics` — cookieless Plausible statistics.
   - `priceFrom: '€499'` on any item — shows a "From" price.
   - `TESTIMONIALS` — real customer quotes (the section appears automatically).
   Whatever you enable, add it to the privacy policy (`datenschutz.html`).

## Pages & Languages

The build pre-renders `/` (English), `/de/` and `/sq/` with translated text, canonical/hreflang links,
a static catalog and JSON-LD (see `scripts/seo-plugin.js`). `impressum.html` and `datenschutz.html`
are served as `/impressum` and `/datenschutz`.

## Checks

`npm run check` (after `npm run build`) verifies links, images, thumbnails and that every
inline script is allowed by the Content-Security-Policy in `firebase.json`. GitHub runs it
before every deploy. If you change the small inline script in the HTML `<head>`, update its
`sha256-…` hash in `firebase.json` — the check prints the new value.

Dependabot opens weekly pull requests for package and GitHub Action updates; each gets a preview link.

## Images

Screenshots are WebP with a small `-640.webp` copy for cards. To convert new PNG/JPG files in `public/img` and create the small copies:

```bash
npm run optimize-images
```

Images in `/img/` are cached for one day, so replaced files show up by the next day.

## Local Development

```bash
npm install
npm run dev
```

Build production files into `dist/`:

```bash
npm run build
npm run preview
```

## Deploy to Firebase Hosting

1. Install the Firebase CLI if you do not have it yet:
   ```bash
   npm install -g firebase-tools
   ```
2. Sign in and select your Firebase project:
   ```bash
   firebase login
   firebase use <your-firebase-project-id>
   ```
   *(Update `.firebaserc` if your Firebase project ID differs from `bishisystems-com`.)*
3. Build and deploy:
   ```bash
   npm run build && firebase deploy --only hosting
   ```

## Automatic Deployment from GitHub

Every push to `main` builds the site and deploys it to Firebase Hosting via
`.github/workflows/firebase-hosting.yml`.

One-time setup (creates the `FIREBASE_SERVICE_ACCOUNT_BISHISYSTEMS_COM` repository secret):

```bash
npx firebase-tools login
npx firebase-tools init hosting:github
```

When asked, choose the repository `ibishselmani/bishisystems-website`, and answer **No** to
overwriting the existing workflow files. Until the secret exists, the workflow only builds
and skips the deploy with a warning.

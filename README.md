# BishiSystems.com Website

Official storefront and service portal for **BishiSystems** (`bishisystems.com`) — Desktop Apps, Android Apps, Web Pages, Web Applications, and Cloud/Automation Services.

## Before Going Live

- **Impressum & Datenschutz:** fill in the highlighted placeholders (address, VAT status) in `impressum.html` and `datenschutz.html`.
- **Contact form delivery (optional):** set `BRAND.form` in `src/data/catalog.js` (Web3Forms or Formspree). Empty = WhatsApp / email-app flow only.
- **Analytics (optional):** set `BRAND.analytics.plausibleDomain` in `src/data/catalog.js`. Empty = no tracking.
- **Prices (optional):** add `priceFrom: '€499'` to any catalog item to show a "From" price.

## Pages & Languages

The build pre-renders `/` (English), `/de/` and `/sq/` with translated text, canonical/hreflang links,
a static catalog and JSON-LD (see `scripts/seo-plugin.js`). `impressum.html` and `datenschutz.html`
are served as `/impressum` and `/datenschutz`.

## Images

Screenshots are WebP. To convert new PNG/JPG files in `public/assets`:

```bash
node scripts/optimize-images.mjs --delete-originals
```

Use a new file name when replacing an image: `/assets/**` is cached for one year.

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

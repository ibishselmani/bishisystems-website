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

## Automatic GitHub Actions Deployment (Optional)

To deploy automatically whenever you push to `main`:
1. Run `firebase init hosting:github` (which creates the GitHub Actions workflow and `FIREBASE_SERVICE_ACCOUNT` secret automatically), **or**
2. Add a `FIREBASE_SERVICE_ACCOUNT` repository secret in GitHub (**Settings -> Secrets and variables -> Actions**) and create `.github/workflows/firebase-hosting.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci && npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: bishisystems-com
```

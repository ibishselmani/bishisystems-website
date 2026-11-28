export const BRAND = {
  name: 'BishiSystems',
  domain: 'bishisystems.com',
  founder: 'Ibish Selmani',
  email: 'contact@bishisystems.com',
  whatsappNumber: '4917662916572',
  whatsappDisplay: '+49 176 6291 6572',

  // Contact form delivery. Leave `endpoint` empty to keep only the WhatsApp / email-app flow.
  //   Web3Forms: endpoint 'https://api.web3forms.com/submit' + accessKey from web3forms.com
  //   Formspree: endpoint 'https://formspree.io/f/<form-id>' and no accessKey
  // When enabling, name the provider in the privacy policy (datenschutz.html, section 5).
  form: {
    endpoint: '',
    accessKey: '',
  },

  // Cookieless analytics (Plausible, or a self-hosted compatible script). Empty = off.
  // When enabling, add it to the privacy policy (datenschutz.html, section 6).
  analytics: {
    plausibleDomain: '',
    scriptSrc: '',
  },
};

// Optional per item: add `priceFrom: '€499'` to show "From €499" on its card and in its details.

export const BUILT_APPS = [
  {
    id: 'storepos',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'In Testing',
    badgeTone: 'brand',
    title: 'StorePOS Retail',
    availability: 'In Development · Testing',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Direct Windows & Linux Installer',
    summary:
      'Complete offline retail POS for shops and supermarkets with fast checkout, stock tracking, employee shifts, and tax reports. Runs natively on Windows and Linux with full Light & Dark themes.',
    detailsText:
      'Built for busy retail counters that cannot depend on the internet. StorePOS runs 100% offline on a fast local SQLite database with barcode scanning, 58mm/80mm thermal receipt printing, low-stock alerts, shift & payroll tracking, and automated signed updates — available in both Light and Dark themes.',
    highlights: [
      'Works 100% offline with fast local SQLite speed and automatic daily backups',
      'Fast checkout till with barcode scanner support & 58mm/80mm thermal receipt printing',
      'Product & stock manager with low-stock alerts, categories & CSV import/export',
      'Daily, monthly, tax & employee payroll reports ready offline',
      'Direct Windows & Linux installer',
    ],
    techStack: ['PySide6', 'SQLite', 'Windows & Linux', 'Offline-First'],
    lightImage: '/img/apps/storepos-dashboard-light.webp',
    darkImage: '/img/apps/storepos-dashboard-dark.webp',
    cardPortrait: false,
    screenshots: [
      {
        lightSrc: '/img/apps/storepos-dashboard-light.webp',
        darkSrc: '/img/apps/storepos-dashboard-dark.webp',
        caption: 'StorePOS Dashboard — live daily sales, inventory alerts, and quick actions',
        portrait: false,
      },
      {
        lightSrc: '/img/apps/storepos-till-light.webp',
        darkSrc: '/img/apps/storepos-till-dark.webp',
        caption: 'Fast Checkout Till — instant barcode scanning, cart totals, and receipt printing',
        portrait: false,
      },
      {
        lightSrc: '/img/apps/storepos-products-light.webp',
        darkSrc: '/img/apps/storepos-products-dark.webp',
        caption: 'Inventory & Products — stock levels, pricing, suppliers, and low-stock flags',
        portrait: false,
      },
    ],
  },
  {
    id: 'scleaning-suite',
    category: 'android',
    categoryLabel: 'Android + Web',
    badge: 'In Testing',
    badgeTone: 'brand',
    title: 'SCleaning Suite',
    availability: 'In Development · Testing',
    delivery: 'Direct Android APK + Web',
    deliveryNote: 'Direct Android APK + Browser Web Manager (Private Distribution)',
    summary:
      'Cleaning operations suite combining a worker Android app with a browser Web Manager for schedules, QR team setup, and proof photos. Generates monthly PDF & XRechnung 3.0 XML invoices automatically.',
    detailsText:
      'Designed for commercial cleaning companies managing multiple buildings and field teams. Workers pair phones in seconds via QR codes, complete checklists with compressed Eco-Photos, and sync automatically — while managers verify reports, track issues, and export KoSIT-validated XRechnung 3.0 XML + PDF invoices from the Light/Dark Web Manager.',
    highlights: [
      'Worker QR team pairing, short worker codes & building checklists on Android',
      'Eco-Photo compression, automatic delta-sync & encrypted backup tools',
      'Browser Web Manager with Light & Dark modes for buildings, staff & report review',
      'Monthly PDF & KoSIT-validated XRechnung 3.0 XML invoicing out of the box',
      'Private direct Android APK delivery ready to install across team phones',
    ],
    techStack: ['Android / Kotlin', 'XRechnung 3.0 XML', 'Web Manager', 'Cloud Sync'],
    lightImage: '/img/apps/scleaning-web-light.webp',
    darkImage: '/img/apps/scleaning-web-dark.webp',
    cardPortrait: false,
    screenshots: [
      {
        lightSrc: '/img/apps/scleaning-web-light.webp',
        darkSrc: '/img/apps/scleaning-web-dark.webp',
        caption: 'SCleaning Web Manager — live overview of buildings, workers, and reports',
        portrait: false,
      },
      {
        lightSrc: '/img/apps/scleaning-web-invoices-light.webp',
        darkSrc: '/img/apps/scleaning-web-invoices-dark.webp',
        caption: 'Monthly Invoices — automated PDF & XRechnung 3.0 XML billing book',
        portrait: false,
      },
      {
        lightSrc: '/img/apps/scleaning-real-team.webp',
        darkSrc: null,
        caption: 'Real Phone Screen — Worker QR Team Setup & Short Worker Codes',
        portrait: true,
      },
      {
        lightSrc: '/img/apps/scleaning-real-sync.webp',
        darkSrc: null,
        caption: 'Real Phone Screen — Eco-Photo Compression, Delta-Sync & Backups',
        portrait: true,
      },
    ],
  },
  {
    id: 'family-doc-assistant',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'In Testing',
    badgeTone: 'cyan',
    title: 'Family Doc Assistant',
    availability: 'In Development · Testing',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · 100% On-Device Storage, No Account Required',
    summary:
      'Private offline Android organizer for family paperwork, official letters, deadlines, and checklists in English, German & Albanian. Scan multi-page documents and build one-tap PDF packs with zero cloud accounts.',
    detailsText:
      'Keep passports, contracts, health records, school forms, and official letters organized completely offline on your own phone. Scan paper letters with automatic edge detection, track upcoming renewals and tasks, and bundle required papers into one compressed "Send Pack" PDF — protected with PIN/fingerprint lock in Light & Dark modes.',
    highlights: [
      '100% on-device private storage with no cloud account or tracking required',
      'Clean Today/Tasks, Scan & Documents workflow with full Light & Dark modes',
      'Multi-page edge-detection camera scanner & on-device letter reading',
      'One-tap compressed "Send Pack" PDF export with cover page and attachments',
      'Full English, Deutsch & Shqip interface protected by PIN or fingerprint lock',
    ],
    techStack: ['Android / Kotlin', 'On-Device OCR', 'PDF Pack Builder', 'EN · DE · SQ'],
    lightImage: '/img/apps/familydoc-docs-light.webp',
    darkImage: '/img/apps/familydoc-docs-dark.webp',
    cardPortrait: true,
    screenshots: [
      {
        lightSrc: '/img/apps/familydoc-docs-light.webp',
        darkSrc: '/img/apps/familydoc-docs-dark.webp',
        caption: 'Documents & Categories — IDs, housing, health, and official letters organized locally',
        portrait: true,
      },
      {
        lightSrc: '/img/apps/familydoc-tasks-light.webp',
        darkSrc: '/img/apps/familydoc-tasks-dark.webp',
        caption: 'Today & Tasks — quick actions, family deadlines, and checklists offline',
        portrait: true,
      },
    ],
  },
  {
    id: 'pantry-order',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'In Testing',
    badgeTone: 'cyan',
    title: 'PantryOrder',
    availability: 'In Development · Testing',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · Private Business Install',
    summary:
      'Offline kitchen & restaurant stock control app with barcode stocktakes, low-stock flags, and supplier restock orders. Includes a ready catalog, delivery check-in, VAT summaries, and PDF/CSV export.',
    detailsText:
      'Built for restaurants, cafés, and commercial kitchens to stop running out of ingredients. Count shelves fast with camera barcode scanning, automatically group low-stock items by supplier, check in incoming deliveries, and export clean PDF or CSV restock lists — working completely offline in Light & Dark modes.',
    highlights: [
      'Real-time kitchen inventory with quick +/- shelf counts & barcode scanner',
      'Built-in food & supply catalog with custom categories, units, and par levels',
      'Automatic low-stock alerts grouped directly by your suppliers',
      'Delivery check-in & one-tap PDF or CSV restock order export with VAT totals',
      'Offline Room SQLite storage with Light & Dark Material 3 themes',
    ],
    techStack: ['Android / Kotlin', 'Jetpack Compose', 'Barcode Scanner', 'Room SQLite'],
    lightImage: '/img/apps/pantryorder-inventory-light.webp',
    darkImage: '/img/apps/pantryorder-inventory-dark.webp',
    cardPortrait: true,
    screenshots: [
      {
        lightSrc: '/img/apps/pantryorder-inventory-light.webp',
        darkSrc: '/img/apps/pantryorder-inventory-dark.webp',
        caption: 'Kitchen Inventory & Stocktake — quick counts, par levels, and barcode scanning',
        portrait: true,
      },
      {
        lightSrc: '/img/apps/pantryorder-orders-light.webp',
        darkSrc: '/img/apps/pantryorder-orders-dark.webp',
        caption: 'Supplier Restock Orders — automatic supplier grouping and delivery check-in',
        portrait: true,
      },
    ],
  },
];

export const ORDER_TEMPLATES = [
  {
    id: 'tpl-web-business',
    category: 'web-page',
    categoryLabel: 'Web Page',
    badge: 'Concept',
    badgeTone: 'emerald',
    title: 'Business Website',
    availability: 'Concept · Not offered yet',
    delivery: 'Responsive Web Page',
    deliveryNote: 'Built custom with your brand, services, photos, and WhatsApp/Email contact',
    summary: 'Fast, mobile-first company site with service cards and direct WhatsApp leads.',
    highlights: [
      'Mobile-first responsive layout with dark & light mode',
      'SEO-ready structure & fast loading',
      'Direct WhatsApp, phone & email inquiry buttons',
    ],
    techStack: ['Responsive Web', 'Dark/Light Mode', 'SEO Ready'],
    image: '/img/templates/web-business.svg',
    screenshots: [
      {
        src: '/img/templates/web-business.svg',
        caption: 'Business Website Template — hero, service cards, and direct WhatsApp CTA',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-webapp-dashboard',
    category: 'web-app',
    categoryLabel: 'Web Application',
    badge: 'Concept',
    badgeTone: 'brand',
    title: 'Web Application',
    availability: 'Concept · Not offered yet',
    delivery: 'Custom Web Application',
    deliveryNote: 'Browser portal for bookings, order tracking, dashboards, and PDF exports',
    summary: 'Interactive browser portal for bookings, dashboards, client orders & PDF reports.',
    highlights: [
      'Sidebar dashboard, live activity, charts & filterable tables',
      'Booking calendars, order tracking & PDF/CSV exports',
      'Role login & clean experience across desktop and mobile browsers',
    ],
    techStack: ['Web App', 'Role Access', 'Live Data', 'PDF Export'],
    image: '/img/templates/webapp-dashboard.svg',
    screenshots: [
      {
        src: '/img/templates/webapp-dashboard.svg',
        caption: 'Web Application Template — dashboard overview, charts, live activity & export',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-desktop',
    category: 'custom-app',
    categoryLabel: 'Desktop App',
    badge: 'Concept',
    badgeTone: 'neutral',
    title: 'Custom Desktop App',
    availability: 'Concept · Not offered yet',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Offline-first Windows, macOS & Linux app with hardware support',
    summary: 'Offline desktop software with barcode scanners, thermal printers & local backups.',
    highlights: [
      'Offline-first local SQLite database with one-click backup',
      'Thermal/label printers, barcode scanners & hardware links',
      'Standalone Windows, macOS, or Linux installer',
    ],
    techStack: ['PySide6 / Electron', 'SQLite', 'Hardware Links'],
    image: '/img/templates/app-desktop.svg',
    screenshots: [
      {
        src: '/img/templates/app-desktop.svg',
        caption: 'Custom Desktop Template — sidebar navigation, barcode search & data grid',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-android',
    category: 'custom-app',
    categoryLabel: 'Android App',
    badge: 'Concept',
    badgeTone: 'cyan',
    title: 'Custom Android App',
    availability: 'Concept · Not offered yet',
    delivery: 'Direct Signed APK',
    deliveryNote: 'Private Kotlin Material 3 Android app delivered directly as a signed APK',
    summary: 'Tailored Material 3 Android app for field teams, checklists & camera scanning.',
    highlights: [
      'Modern Material 3 UI with dark & light theme support',
      'Offline database, camera/barcode scan & PDF export',
      'Delivered privately as a ready-to-install signed APK',
    ],
    techStack: ['Kotlin / Compose', 'Barcode / Camera', 'Direct APK'],
    image: '/img/templates/app-android.svg',
    screenshots: [
      {
        src: '/img/templates/app-android.svg',
        caption: 'Custom Android Template — field checklist & quick camera/barcode scanner',
        portrait: false,
      },
    ],
  },
];

export const ALL_CATALOG_ITEMS = [...BUILT_APPS, ...ORDER_TEMPLATES];

// Real feedback from testers or customers. The section stays hidden while this list is empty.
// Only add quotes people actually gave you, with their permission.
// Example:
//   {
//     name: 'Arben K.',
//     role: { en: 'Shop owner, Munich', de: 'Ladeninhaber, München', sq: 'Pronar dyqani, Mynih' },
//     quote: { en: '…', de: '…', sq: '…' },
//   },
export const TESTIMONIALS = [];

export const BRAND = {
  name: 'BishiSystems',
  domain: 'bishisystems.com',
  founder: 'Ibish Selmani',
  email: 'contact@bishisystems.com',
  whatsappNumber: '4917662916572',
  whatsappDisplay: '+49 176 6291 6572',
  githubUrl: 'https://github.com/ibishselmani',
};

export const BUILT_CATEGORIES = [
  { id: 'all', label: 'All (4)' },
  { id: 'desktop', label: 'Desktop (1)' },
  { id: 'android', label: 'Android (3)' },
];

export const BUILT_APPS = [
  {
    id: 'storepos',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'Built · Desktop App',
    badgeTone: 'brand',
    title: 'StorePOS Retail Suite',
    availability: 'Ready · 30-Day Free Trial',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Direct Windows & Linux Installer · 30-Day Free Trial Included',
    summary:
      'Fast retail point of sale, stock control, supplier tracking, staff payroll, and profit analytics built for shops that need 100% offline reliability.',
    highlights: [
      'Works 100% offline with local SQLite speed',
      'Thermal 58mm/80mm receipt printing & barcode scanners',
      'Multi-currency, tax reports & signed auto-updates',
    ],
    techStack: ['PySide6', 'SQLite', 'Windows & Linux', 'Offline-First'],
    liveUrl: 'https://ibishselmani.github.io/storepos-website/',
    liveLabel: 'Visit StorePOS Site',
    image: '/assets/apps/storepos-dashboard.jpg',
    cardPortrait: false,
    screenshots: [
      {
        src: '/assets/apps/storepos-dashboard.jpg',
        caption: 'StorePOS Dashboard — live daily overview and stock status',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-till.jpg',
        caption: 'Fast Checkout Till — instant barcode scanning and thermal receipts',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-products.jpg',
        caption: 'Inventory & Products — stock levels and low-stock alerts',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-reports.jpg',
        caption: 'Reports — daily, monthly, and payroll summaries offline',
        portrait: false,
      },
    ],
  },
  {
    id: 'scleaning-suite',
    category: 'android',
    categoryLabel: 'Android + Web',
    badge: 'Built · Android + Web',
    badgeTone: 'brand',
    title: 'SCleaning Operations & Invoicing',
    availability: 'Ready · Direct APK',
    delivery: 'Direct Android APK + Web',
    deliveryNote: 'Direct Android APK + Browser Web Manager (Private Distribution)',
    summary:
      'Complete cleaning operations platform combining a native Kotlin Android app with a live browser Web Manager — covering building schedules, worker QR setup, eco-photo sync, and PDF + XRechnung 3.0 invoicing.',
    highlights: [
      'Worker QR team pairing, short worker codes & building checklists',
      'Eco-Photo compression, automatic delta-sync & encrypted backups',
      'Monthly PDF & KoSIT-validated XRechnung 3.0 XML invoicing + live Web Manager',
    ],
    techStack: ['Android / Kotlin', 'XRechnung 3.0 XML', 'Web Manager', 'Cloud Sync'],
    liveUrl: 'https://ibishselmani.github.io/scleaning-web/',
    liveLabel: 'Open Web Manager',
    image: '/assets/apps/scleaning-real-team.jpg',
    cardPortrait: true,
    screenshots: [
      {
        src: '/assets/apps/scleaning-real-team.jpg',
        caption: 'Real Phone Screen — Worker QR Team Setup & Short Worker Codes',
        portrait: true,
      },
      {
        src: '/assets/apps/scleaning-real-sync.jpg',
        caption: 'Real Phone Screen — Eco-Photo Compression, Delta-Sync & Backups',
        portrait: true,
      },
      {
        src: '/assets/apps/scleaning-web.jpg',
        caption: 'SCleaning Web Manager — browser portal for invoices, staff & backups',
        portrait: false,
      },
    ],
  },
  {
    id: 'family-doc-assistant',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'Built · Android App',
    badgeTone: 'cyan',
    title: 'Family Document Assistant',
    availability: 'Ready · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · 100% On-Device Storage, No Account Required',
    summary:
      'Privacy-first Android organizer (Tasks · Scan · Documents) for scanning letters, organizing household papers, translating official mail, and exporting one-tap PDF application packs.',
    highlights: [
      'Calm 3-tab layout (Tasks · Scan · Documents) in English, Deutsch & Shqip',
      'Multi-page edge-detection scanner, letter reading & translation handoff',
      'One-tap compressed "Send Pack" PDF with cover page & PIN/fingerprint lock',
    ],
    techStack: ['Android / Kotlin', 'On-Device OCR', 'PDF Pack Builder', 'EN · DE · SQ'],
    image: '/assets/apps/familydoc-real-1.png',
    cardPortrait: true,
    screenshots: [
      {
        src: '/assets/apps/familydoc-real-1.png',
        caption: 'Real App Screen — Quick Actions: Scan a Letter, Save a Document, Start a Task',
        portrait: true,
      },
      {
        src: '/assets/apps/familydoc-real-3.png',
        caption: 'Real App Screen — Offline Privacy Onboarding & Languages (EN · DE · SQ)',
        portrait: true,
      },
      {
        src: '/assets/apps/familydoc-documents.jpg',
        caption: 'Document Categories View — IDs, payslips, housing, health & letters offline',
        portrait: false,
      },
      {
        src: '/assets/apps/familydoc-sendpack.jpg',
        caption: 'Task Checklists & Send Pack — attach papers and export one clean PDF pack',
        portrait: false,
      },
    ],
  },
  {
    id: 'pantry-order',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'Built · Android App',
    badgeTone: 'cyan',
    title: 'PantryOrder',
    availability: 'Ready · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · Private Business Install',
    summary:
      'Restaurant and kitchen inventory Android app built to track ingredient stock, flag low items automatically, run barcode stocktakes, check in deliveries, and build clean supplier restock orders.',
    highlights: [
      'Real-time kitchen inventory with barcode scanner & stocktake mode',
      'Automatic low-stock flagging grouped directly by supplier',
      'Delivery check-in sheets & one-tap restock order export',
    ],
    techStack: ['Android / Kotlin', 'Jetpack Compose', 'Barcode Scanner', 'Room SQLite'],
    image: '/assets/apps/pantryorder-inventory.jpg',
    cardPortrait: false,
    screenshots: [
      {
        src: '/assets/apps/pantryorder-inventory.jpg',
        caption: 'Kitchen Inventory & Stocktake — instant stock levels and barcode scanning',
        portrait: false,
      },
      {
        src: '/assets/apps/pantryorder-orders.jpg',
        caption: 'Supplier Restock & Delivery Check-In — fast reorders before items run out',
        portrait: false,
      },
    ],
  },
];

export const ORDER_TEMPLATES = [
  {
    id: 'tpl-web-business',
    category: 'web-page',
    categoryLabel: 'Web Page',
    badge: 'Example Template',
    badgeTone: 'emerald',
    title: 'Business Website',
    availability: 'Custom Order',
    delivery: 'Responsive Web Page',
    deliveryNote: 'Built custom with your brand, services, photos, and WhatsApp/Email contact',
    summary:
      'Clean, fast company website or landing page designed for mobile and desktop visitors with direct WhatsApp and email contact.',
    highlights: [
      'Mobile-first responsive layout with dark & light mode',
      'SEO-ready structure & fast loading',
      'Direct WhatsApp, phone & email inquiry buttons',
    ],
    techStack: ['Responsive Web', 'Dark/Light Mode', 'SEO Ready'],
    image: '/assets/templates/web-business.svg',
    screenshots: [
      {
        src: '/assets/templates/web-business.svg',
        caption: 'Business Website Template — hero, service cards, and direct WhatsApp CTA',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-webapp-dashboard',
    category: 'web-app',
    categoryLabel: 'Web Application',
    badge: 'Example Template',
    badgeTone: 'brand',
    title: 'Web Application',
    availability: 'Custom Order',
    delivery: 'Custom Web Application',
    deliveryNote: 'Browser portal for bookings, order tracking, dashboards, and PDF exports',
    summary:
      'Interactive online web application — booking portal, client dashboard, or order management board built around your workflow.',
    highlights: [
      'Sidebar dashboard, live activity, charts & filterable tables',
      'Booking calendars, order tracking & PDF/CSV exports',
      'Role login & clean experience across desktop and mobile browsers',
    ],
    techStack: ['Web App', 'Role Access', 'Live Data', 'PDF Export'],
    image: '/assets/templates/webapp-dashboard.svg',
    screenshots: [
      {
        src: '/assets/templates/webapp-dashboard.svg',
        caption: 'Web Application Template — dashboard overview, charts, live activity & export',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-desktop',
    category: 'custom-app',
    categoryLabel: 'Desktop App',
    badge: 'Example Template',
    badgeTone: 'neutral',
    title: 'Custom Desktop Software',
    availability: 'Custom Order',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Offline-first Windows, macOS & Linux app with hardware support',
    summary:
      'Tailored desktop software for shops, offices, and operations needing local speed, barcode scanners, printers, and backups.',
    highlights: [
      'Offline-first local SQLite database with one-click backup',
      'Thermal/label printers, barcode scanners & hardware links',
      'Standalone Windows, macOS, or Linux installer',
    ],
    techStack: ['PySide6 / Electron', 'SQLite', 'Hardware Links'],
    image: '/assets/templates/app-desktop.svg',
    screenshots: [
      {
        src: '/assets/templates/app-desktop.svg',
        caption: 'Custom Desktop Template — sidebar navigation, barcode search & data grid',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-android',
    category: 'custom-app',
    categoryLabel: 'Android App',
    badge: 'Example Template',
    badgeTone: 'cyan',
    title: 'Custom Android App',
    availability: 'Custom Order',
    delivery: 'Direct Signed APK',
    deliveryNote: 'Private Kotlin Material 3 Android app delivered directly as a signed APK',
    summary:
      'Custom Android app for field teams, daily checklists, barcode or document scanning, and private business tools.',
    highlights: [
      'Modern Material 3 UI with dark & light theme support',
      'Offline database, camera/barcode scan & PDF export',
      'Delivered privately as a ready-to-install signed APK',
    ],
    techStack: ['Kotlin / Compose', 'Barcode / Camera', 'Direct APK'],
    image: '/assets/templates/app-android.svg',
    screenshots: [
      {
        src: '/assets/templates/app-android.svg',
        caption: 'Custom Android Template — field checklist & quick camera/barcode scanner',
        portrait: false,
      },
    ],
  },
];

export const ALL_CATALOG_ITEMS = [...BUILT_APPS, ...ORDER_TEMPLATES];

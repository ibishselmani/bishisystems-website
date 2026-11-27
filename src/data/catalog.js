export const BRAND = {
  name: 'BishiSystems',
  domain: 'bishisystems.com',
  founder: 'Ibish Selmani',
  email: 'contact@bishisystems.com',
  whatsappNumber: '4917662916572',
  whatsappDisplay: '+49 176 6291 6572',
  githubUrl: 'https://github.com/ibishselmani',
};

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'desktop', label: 'Desktop Apps' },
  { id: 'android', label: 'Android Apps' },
  { id: 'web', label: 'Web Pages & Apps' },
];

export const CATALOG_ITEMS = [
  {
    id: 'storepos',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'Built · Desktop App',
    badgeTone: 'brand',
    title: 'StorePOS Retail Suite',
    availability: 'Ready to Order · 30-Day Free Trial',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Direct Windows & Linux Installer · 30-Day Free Trial Included',
    summary:
      'Ultra-fast retail point of sale, stock control, supplier tracking, staff payroll, and profit analytics built for shops that need 100% offline reliability.',
    highlights: [
      'Works 100% offline with local SQLite speed',
      'Thermal 58mm/80mm receipt printing & barcode scanners',
      'Multi-currency, VAT/tax reports & signed auto-updates',
    ],
    techStack: ['PySide6', 'SQLite', 'Windows & Linux', 'Offline-First'],
    liveUrl: 'https://ibishselmani.github.io/storepos-website/',
    liveLabel: 'Visit StorePOS Site',
    image: '/assets/apps/storepos-dashboard.jpg',
    screenshots: [
      {
        src: '/assets/apps/storepos-dashboard.jpg',
        caption: 'StorePOS Dashboard — live daily revenue, margins, and stock overview',
      },
      {
        src: '/assets/apps/storepos-till.jpg',
        caption: 'Fast Checkout Till — instant barcode scanning, shortcuts, and thermal receipts',
      },
      {
        src: '/assets/apps/storepos-products.jpg',
        caption: 'Inventory & Products — stock levels, purchase prices, and low-stock alerts',
      },
      {
        src: '/assets/apps/storepos-reports.jpg',
        caption: 'Profit & Tax Reports — daily, monthly, and payroll summaries offline',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK + Web',
    deliveryNote: 'Direct Android APK + Browser Web Manager (Private Distribution)',
    summary:
      'Complete cleaning operations platform combining a native Kotlin Android app with a live browser Web Manager — covering building schedules, checklists, PDF + XRechnung 3.0 invoicing, and cloud sync.',
    highlights: [
      'Building schedules, worker visit checklists & photo verification',
      'Monthly PDF & KoSIT-validated XRechnung 3.0 XML invoicing (§ 14 UStG)',
      'Live browser Web Manager with encrypted ZIP/JSON backups & cloud sync',
    ],
    techStack: ['Android / Kotlin', 'XRechnung 3.0 XML', 'Web Manager', 'Cloud Sync'],
    liveUrl: 'https://ibishselmani.github.io/scleaning-web/',
    liveLabel: 'Open Web Manager',
    image: '/assets/apps/scleaning-schedule.jpg',
    screenshots: [
      {
        src: '/assets/apps/scleaning-schedule.jpg',
        caption: 'Building Schedules & Checklists — mobile visit tracking and photo verification',
      },
      {
        src: '/assets/apps/scleaning-invoicing.jpg',
        caption: 'PDF & XRechnung 3.0 Invoicing — monthly billing, cancellations & paid status',
      },
      {
        src: '/assets/apps/scleaning-web.jpg',
        caption: 'SCleaning Web Manager — browser portal for invoices, staff & cloud backups',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · 100% On-Device Storage, No Account Required',
    summary:
      'Privacy-first Android organizer built in calm card style (Tasks · Scan · Documents) for scanning papers, organizing household records, translating official letters, and exporting one-tap PDF application packs.',
    highlights: [
      'Calm 3-tab layout (Tasks · Scan · Documents) with customizable categories',
      'Multi-page edge-detection scanner, letter OCR & translation handoff',
      'One-tap compressed "Send Pack" PDF with cover page, reminders & PIN/fingerprint lock',
    ],
    techStack: ['Android / Kotlin', 'On-Device OCR', 'PDF Pack Builder', 'Biometric Lock'],
    image: '/assets/apps/familydoc-documents.jpg',
    screenshots: [
      {
        src: '/assets/apps/familydoc-documents.jpg',
        caption: 'Calm Card Categories — IDs, payslips, housing, health & official letters offline',
      },
      {
        src: '/assets/apps/familydoc-sendpack.jpg',
        caption: 'Task Checklists & Send Pack — attach papers and export one clean PDF pack',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · Private Business Install (No App Store Needed)',
    summary:
      'Restaurant and kitchen inventory Android app built to track ingredient stock, flag low items automatically, run barcode stocktakes, check in deliveries, and build clean supplier restock orders.',
    highlights: [
      'Real-time kitchen inventory with barcode scanner & stocktake mode',
      'Automatic low-stock flagging grouped directly by supplier',
      'Delivery check-in sheets & one-tap restock order export (multilingual)',
    ],
    techStack: ['Android / Kotlin', 'Jetpack Compose', 'Barcode Scanner', 'Room SQLite'],
    image: '/assets/apps/pantryorder-inventory.jpg',
    screenshots: [
      {
        src: '/assets/apps/pantryorder-inventory.jpg',
        caption: 'Kitchen Inventory & Stocktake — instant stock levels and barcode scanning',
      },
      {
        src: '/assets/apps/pantryorder-orders.jpg',
        caption: 'Supplier Restock & Delivery Check-In — fast reorders before items run out',
      },
    ],
  },
  {
    id: 'business-website',
    category: 'web',
    categoryLabel: 'Web Page',
    badge: 'Order Custom',
    badgeTone: 'emerald',
    title: 'Web Pages & Business Websites',
    availability: 'Available to Order',
    delivery: 'Custom Website Build',
    deliveryNote: 'Responsive Multi-Section Business Website with Custom Domain & SSL',
    summary:
      'Clean, fast, mobile-first company websites and product landing pages tailored to your brand, designed to convert visitors into WhatsApp and email inquiries.',
    highlights: [
      'Responsive desktop & mobile layout with dark/light mode',
      'SEO structure, Open Graph previews & fast page loading',
      'Direct WhatsApp, email & inquiry form integration',
    ],
    techStack: ['HTML5 / CSS3', 'Responsive UI', 'SEO Ready', 'Custom Domain'],
    image: '/assets/web-services.jpg',
    screenshots: [
      {
        src: '/assets/web-services.jpg',
        caption: 'Modern Business Websites — responsive design and fast loading on all devices',
      },
    ],
  },
  {
    id: 'custom-web-app',
    category: 'web',
    categoryLabel: 'Web Application',
    badge: 'Order Custom',
    badgeTone: 'brand',
    title: 'Web Applications',
    availability: 'Available to Order',
    delivery: 'Custom Web App Build',
    deliveryNote: 'Custom Customer Portals, Dashboards, Booking Systems & Online Tools',
    summary:
      'Interactive web applications, booking platforms, online order tools, customer portals, and real-time admin dashboards built around your exact business workflow.',
    highlights: [
      'Role-based admin dashboards, login & live data updates',
      'Booking flows, PDF exports, invoicing & automated alerts',
      'Clean architecture built for speed and everyday reliability',
    ],
    techStack: ['TypeScript', 'Modern Web UI', 'Live Database', 'REST APIs'],
    image: '/assets/web-services.jpg',
    screenshots: [
      {
        src: '/assets/web-services.jpg',
        caption: 'Custom Web Applications — interactive portals, booking tools, and dashboards',
      },
    ],
  },
  {
    id: 'custom-desktop',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'Order Custom',
    badgeTone: 'neutral',
    title: 'Custom Desktop App',
    availability: 'Available to Order',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Signed Windows, macOS & Linux Installers Built to Your Workflow',
    summary:
      'Bespoke Windows, macOS, and Linux desktop software built for internal operations, offline databases, receipt/label printers, barcode scanners, and shop tools.',
    highlights: [
      'Offline-first speed with local SQLite or cloud sync',
      'Printer, barcode scanner, scale & hardware support',
      'Clean standalone installers with signed auto-updates',
    ],
    techStack: ['Python / PySide6', 'Electron', '.NET', 'SQLite'],
    image: '/assets/desktop-apps.jpg',
    screenshots: [
      {
        src: '/assets/desktop-apps.jpg',
        caption: 'Custom Desktop Apps — tailored UI, offline speed, and hardware links',
      },
    ],
  },
  {
    id: 'custom-android',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'Order Custom',
    badgeTone: 'neutral',
    title: 'Custom Android App',
    availability: 'Available to Order',
    delivery: 'Direct Signed APK',
    deliveryNote: 'Direct Signed Android APK Delivery — Private & Ready to Install',
    summary:
      'Tailored Android apps built with clean Material 3 UI, offline databases, barcode or document scanning, and direct signed APK delivery for your team or business.',
    highlights: [
      'Modern Kotlin / Jetpack Compose architecture built for speed',
      'Direct signed APK delivery for private business installation',
      'Offline storage, camera scanning & cloud sync options',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Room SQLite', 'Offline-First'],
    image: '/assets/android-apps.jpg',
    screenshots: [
      {
        src: '/assets/android-apps.jpg',
        caption: 'Custom Android Apps — Material 3 interfaces built for real business workflows',
      },
    ],
  },
];

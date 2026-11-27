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
  { id: 'all', label: 'All Built Apps' },
  { id: 'desktop', label: 'Desktop App' },
  { id: 'android', label: 'Android Apps' },
];

export const BUILT_APPS = [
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
    cardPortrait: false,
    screenshots: [
      {
        src: '/assets/apps/storepos-dashboard.jpg',
        caption: 'StorePOS Dashboard — live daily revenue, margins, and stock overview',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-till.jpg',
        caption: 'Fast Checkout Till — instant barcode scanning, shortcuts, and thermal receipts',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-products.jpg',
        caption: 'Inventory & Products — stock levels, purchase numbers, and low-stock alerts',
        portrait: false,
      },
      {
        src: '/assets/apps/storepos-reports.jpg',
        caption: 'Profit & Tax Reports — daily, monthly, and payroll summaries offline',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK + Web',
    deliveryNote: 'Direct Android APK + Browser Web Manager (Private Distribution)',
    summary:
      'Complete cleaning operations platform combining a native Kotlin Android app with a live browser Web Manager — covering building schedules, worker QR onboarding, eco-photo sync, and PDF + XRechnung 3.0 invoicing.',
    highlights: [
      'Worker QR team pairing, short worker codes & building checklists',
      'Eco-Photo compression, automatic delta-sync & encrypted ZIP/JSON backups',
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
        caption: 'Real Phone Screen — Eco-Photo Compression, Delta-Sync & Full Backups',
        portrait: true,
      },
      {
        src: '/assets/apps/scleaning-web.jpg',
        caption: 'SCleaning Web Manager — browser portal for invoices, staff & cloud backups',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · 100% On-Device Storage, No Account Required',
    summary:
      'Privacy-first Android organizer built in calm card style (Tasks · Scan · Documents) for scanning letters, organizing household papers, translating official mail, and exporting one-tap PDF application packs.',
    highlights: [
      'Calm 3-tab layout (Tasks · Scan · Documents) in English, Deutsch & Shqip',
      'Multi-page edge-detection scanner, letter reading & translation handoff',
      'One-tap compressed "Send Pack" PDF with cover page, reminders & PIN/fingerprint lock',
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
        caption: 'Real App Screen — Offline Privacy Onboarding & Multi-Language (EN · DE · SQ)',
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
    availability: 'Ready to Order · Direct APK',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · Private Business Install',
    summary:
      'Restaurant and kitchen inventory Android app built to track ingredient stock, flag low items automatically, run barcode stocktakes, check in deliveries, and build clean supplier restock orders.',
    highlights: [
      'Real-time kitchen inventory with barcode scanner & stocktake mode',
      'Automatic low-stock flagging grouped directly by supplier',
      'Delivery check-in sheets & one-tap restock order export (multilingual)',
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

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All Templates' },
  { id: 'web-page', label: 'Web Pages' },
  { id: 'web-app', label: 'Web Applications' },
  { id: 'custom-app', label: 'Custom Apps' },
];

export const ORDER_TEMPLATES = [
  {
    id: 'tpl-web-business',
    category: 'web-page',
    categoryLabel: 'Web Page Template',
    badge: 'Example Template',
    badgeTone: 'emerald',
    title: 'Company & Local Business Website',
    availability: 'Custom Order · Tailored to Your Brand',
    delivery: 'Responsive Web Page',
    deliveryNote: 'Built custom with your logo, colors, services, photos, and WhatsApp/Email contact',
    summary:
      'Clean modern business landing page or multi-section company website with hero showcase, service cards, trust strip, and instant customer contact.',
    highlights: [
      'Mobile-first responsive layout with dark & light mode',
      'SEO-ready headings, fast loading & Open Graph sharing',
      'Direct WhatsApp, phone & email inquiry buttons',
    ],
    techStack: ['Responsive Web', 'Dark/Light Mode', 'SEO Ready'],
    image: '/assets/templates/web-business.svg',
    screenshots: [
      {
        src: '/assets/templates/web-business.svg',
        caption: 'Company Website Template — hero, analytics preview & 3-card services layout',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-web-restaurant',
    category: 'web-page',
    categoryLabel: 'Web Page Template',
    badge: 'Example Template',
    badgeTone: 'emerald',
    title: 'Restaurant, Café & Hospitality Site',
    availability: 'Custom Order · Tailored to Your Menu',
    delivery: 'Responsive Web Page',
    deliveryNote: 'Custom editorial design with menu highlights, opening hours, map & table inquiry',
    summary:
      'Warm editorial storefront crafted for restaurants, cafés, bakeries, and local hospitality businesses looking to attract guests and direct table bookings.',
    highlights: [
      'Signature dish showcase & categorized menu sections',
      'Opening hours, location details & one-tap WhatsApp booking',
      'Fast photo gallery optimized for mobile guests',
    ],
    techStack: ['Editorial UI', 'Mobile Menu', 'Table Inquiry'],
    image: '/assets/templates/web-restaurant.svg',
    screenshots: [
      {
        src: '/assets/templates/web-restaurant.svg',
        caption: 'Restaurant & Café Template — warm editorial hero & categorized dish cards',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-web-portfolio',
    category: 'web-page',
    categoryLabel: 'Web Page Template',
    badge: 'Example Template',
    badgeTone: 'emerald',
    title: 'Studio, Agency & Portfolio Showcase',
    availability: 'Custom Order · Tailored to Your Work',
    delivery: 'Responsive Web Page',
    deliveryNote: 'High-contrast gallery layout for trades, studios, freelancers, and product showcases',
    summary:
      'Visual showcase website focused on displaying your completed projects, before/after photos, and turning visitors into direct project leads.',
    highlights: [
      'Bold typography & 2×2 visual project gallery grid',
      'Interactive lightbox previews & category filters',
      'Clean contact flow with zero clutter',
    ],
    techStack: ['Visual Grid', 'Lightbox Gallery', 'Fast Static'],
    image: '/assets/templates/web-portfolio.svg',
    screenshots: [
      {
        src: '/assets/templates/web-portfolio.svg',
        caption: 'Studio & Portfolio Template — centered display header & 2×2 project grid',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-webapp-dashboard',
    category: 'web-app',
    categoryLabel: 'Web Application Template',
    badge: 'Example Template',
    badgeTone: 'brand',
    title: 'Business Admin & Operations Dashboard',
    availability: 'Custom Order · Built to Your Workflow',
    delivery: 'Custom Web Application',
    deliveryNote: 'Secure browser portal with role login, live charts, tables, and PDF/CSV exports',
    summary:
      'Centralized web application for managing teams, inventory, daily reports, and business metrics in real time from any browser.',
    highlights: [
      'Sidebar navigation, KPI cards & interactive charts',
      'Filterable data tables, search & CSV/PDF report export',
      'User roles & secure cloud or private server sync',
    ],
    techStack: ['Web App', 'Role Access', 'Live Charts', 'Data Export'],
    image: '/assets/templates/webapp-dashboard.svg',
    screenshots: [
      {
        src: '/assets/templates/webapp-dashboard.svg',
        caption: 'Admin Dashboard Template — sidebar nav, activity feed, chart & data table',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-webapp-booking',
    category: 'web-app',
    categoryLabel: 'Web Application Template',
    badge: 'Example Template',
    badgeTone: 'brand',
    title: 'Online Booking & Appointment Portal',
    availability: 'Custom Order · Built to Your Schedule',
    delivery: 'Custom Web Application',
    deliveryNote: 'Live calendar date picker, time slots, service choice & instant confirmations',
    summary:
      'Self-service scheduling web application for clinics, salons, repair shops, consultants, and service businesses that want effortless online appointments.',
    highlights: [
      'Interactive calendar dates & live available time slots',
      'Automatic WhatsApp / email confirmation summaries',
      'Manager view to block hours or reschedule visits',
    ],
    techStack: ['Calendar UI', 'Time Slots', 'Auto Confirmations'],
    image: '/assets/templates/webapp-booking.svg',
    screenshots: [
      {
        src: '/assets/templates/webapp-booking.svg',
        caption: 'Booking Portal Template — calendar picker paired with instant time-slot booking',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-webapp-orders',
    category: 'web-app',
    categoryLabel: 'Web Application Template',
    badge: 'Example Template',
    badgeTone: 'brand',
    title: 'Client & Order Tracking Web App',
    availability: 'Custom Order · Built to Your Pipeline',
    delivery: 'Custom Web Application',
    deliveryNote: 'Track incoming requests, active jobs, and completed deliveries in one board',
    summary:
      'Live order and job pipeline web application where teams and clients track status across stages from intake to completion.',
    highlights: [
      'Visual New / In Progress / Ready status columns',
      'Client detail drawers, notes & printable receipts',
      'Works smoothly on desktop monitors and tablets',
    ],
    techStack: ['Status Board', 'Client Portal', 'PDF Print'],
    image: '/assets/templates/webapp-orders.svg',
    screenshots: [
      {
        src: '/assets/templates/webapp-orders.svg',
        caption: 'Order Tracking Template — multi-column job pipeline with live status badges',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-desktop',
    category: 'custom-app',
    categoryLabel: 'Custom Desktop Template',
    badge: 'Example Template',
    badgeTone: 'neutral',
    title: 'Custom Desktop Business Software',
    availability: 'Custom Order · Windows, macOS & Linux',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Offline-first native desktop app with hardware support & standalone installer',
    summary:
      'Bespoke desktop software engineered for shops, offices, warehouses, and workflows requiring instant local speed and hardware peripherals.',
    highlights: [
      'Offline-first local SQLite database with backup export',
      'Thermal/label printers, barcode scanners & scales',
      'Clean standalone installer tailored to your business',
    ],
    techStack: ['PySide6 / Electron', 'SQLite', 'Hardware Links'],
    image: '/assets/templates/app-desktop.svg',
    screenshots: [
      {
        src: '/assets/templates/app-desktop.svg',
        caption: 'Custom Desktop Template — native sidebar, fast search & structured data grid',
        portrait: false,
      },
    ],
  },
  {
    id: 'tpl-app-android',
    category: 'custom-app',
    categoryLabel: 'Custom Android Template',
    badge: 'Example Template',
    badgeTone: 'cyan',
    title: 'Custom Business Android App',
    availability: 'Custom Order · Direct Signed APK',
    delivery: 'Direct Signed APK',
    deliveryNote: 'Private Kotlin Material 3 Android app delivered directly as a signed APK',
    summary:
      'Tailored Android application for field teams, inventory staff, checklists, camera/barcode scanning, or private company tools.',
    highlights: [
      'Modern Material 3 UI with dark & light theme support',
      'Offline Room database + optional sync & PDF export',
      'Delivered as a ready-to-install signed APK',
    ],
    techStack: ['Kotlin / Compose', 'Barcode / Camera', 'Direct APK'],
    image: '/assets/templates/app-android.svg',
    screenshots: [
      {
        src: '/assets/templates/app-android.svg',
        caption: 'Custom Android Template — Material 3 checklist & camera scanner screens',
        portrait: false,
      },
    ],
  },
];

export const ALL_CATALOG_ITEMS = [...BUILT_APPS, ...ORDER_TEMPLATES];

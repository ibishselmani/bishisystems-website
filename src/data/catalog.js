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
  { id: 'all', label: 'All Solutions' },
  { id: 'desktop', label: 'Desktop Apps' },
  { id: 'android', label: 'Android Apps' },
  { id: 'web', label: 'Web Services' },
  { id: 'other', label: 'Other Services' },
];

export const CATALOG_ITEMS = [
  {
    id: 'storepos',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'Built · Flagship Desktop App',
    badgeTone: 'brand',
    title: 'StorePOS Retail Suite',
    priceLabel: '€199 / License · 30-Day Free Trial',
    delivery: 'Direct Desktop Installer',
    deliveryNote: 'Direct Windows & Linux Installer · 30-Day Free Trial Included',
    summary:
      'Ultra-fast retail point of sale, stock control, supplier tracking, staff payroll, and profit analytics built for shops that need 100% offline reliability.',
    highlights: [
      'Works 100% offline with local SQLite speed',
      'Thermal 58mm/80mm receipt printing & barcode scanners',
      'Multi-currency, VAT/tax reports & signed auto-updates',
    ],
    techStack: ['PySide6', 'SQLite', 'Windows & Linux', 'Signed Auto-Update'],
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
    priceLabel: 'Custom Business License',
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
    priceLabel: 'Private License / Custom Build',
    delivery: 'Direct Android APK',
    deliveryNote: 'Direct Android APK · 100% On-Device Storage, No Account Required',
    summary:
      'Privacy-first Android organizer built in calm card style (Tasks · Scan · Documents) for scanning papers, organizing household records, translating official letters, and exporting one-tap PDF application packs.',
    highlights: [
      'Calm 3-tab layout (Tasks · Scan · Documents) with customizable categories',
      'Multi-page edge-detection scanner, letter OCR & Google Translate handoff',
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
    priceLabel: 'Custom Business License',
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
    id: 'custom-desktop',
    category: 'desktop',
    categoryLabel: 'Desktop App',
    badge: 'Custom Build',
    badgeTone: 'neutral',
    title: 'Custom Desktop Software',
    priceLabel: 'From €1,200',
    delivery: '3–6 Weeks',
    deliveryNote: 'Signed Windows, macOS & Linux Installers with Full Source Ownership',
    summary:
      'Bespoke Windows, macOS, and Linux applications engineered for internal operations, hardware peripherals, medical/office tools, and offline-first workflows.',
    highlights: [
      'Native desktop performance with local SQLite/Postgres sync',
      'Printer, scanner, scale & serial hardware integrations',
      'Clean installers with automated version updates',
    ],
    techStack: ['Python / PySide6', 'Electron', '.NET', 'SQLite'],
    image: '/assets/desktop-apps.jpg',
    screenshots: [
      {
        src: '/assets/desktop-apps.jpg',
        caption: 'Custom Desktop Engineering — tailored UI, offline speed, and hardware links',
      },
    ],
  },
  {
    id: 'custom-android',
    category: 'android',
    categoryLabel: 'Android App',
    badge: 'Direct APK Delivery',
    badgeTone: 'neutral',
    title: 'Custom Android Application',
    priceLabel: 'From €1,290',
    delivery: '4–8 Weeks',
    deliveryNote: 'Signed Direct APK & Private Auto-Update Delivery — No Play Store Required',
    summary:
      'Tailored Android apps built with crisp Material 3 UI, offline Room/SQLite databases, optional Firebase sync, and direct signed APK distribution for your team or customers.',
    highlights: [
      'Modern Kotlin / Jetpack Compose architecture built for daily speed',
      'Direct signed APK delivery — deploy privately without Play Store hurdles',
      'Offline caching, barcode/document scanning & cloud backup options',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Room SQLite', 'Firebase'],
    image: '/assets/android-apps.jpg',
    screenshots: [
      {
        src: '/assets/android-apps.jpg',
        caption: 'Custom Android Apps — Material 3 interfaces built for real business workflows',
      },
    ],
  },
  {
    id: 'business-website',
    category: 'web',
    categoryLabel: 'Web Service',
    badge: 'Most Popular',
    badgeTone: 'emerald',
    title: 'Business Website & Landing Page',
    priceLabel: 'From €490',
    delivery: '7–14 Days',
    deliveryNote: 'Fast Static Site Deployed to Firebase Hosting with Custom Domain & SSL',
    summary:
      'High-converting, responsive company websites and product landing pages built for speed, SEO visibility, and zero-maintenance Firebase Hosting.',
    highlights: [
      '95+ Core Web Vitals speed & mobile-first craft',
      'SEO structure, Open Graph & WhatsApp/Email lead capture',
      'Deployed on Firebase Hosting with custom domain & SSL',
    ],
    techStack: ['HTML5 / CSS3', 'Vite', 'Firebase Hosting', 'SEO'],
    image: '/assets/web-services.jpg',
    screenshots: [
      {
        src: '/assets/web-services.jpg',
        caption: 'Modern Business Websites — responsive layouts, dark/light mode, and fast CDN',
      },
    ],
  },
  {
    id: 'custom-web-app',
    category: 'web',
    categoryLabel: 'Web Application',
    badge: 'Full-Stack',
    badgeTone: 'brand',
    title: 'Custom Web App & SaaS Portal',
    priceLabel: 'From €1,490',
    delivery: '3–7 Weeks',
    deliveryNote: 'Full-Stack Web Application with Auth, Live Database & Admin Dashboard',
    summary:
      'Interactive customer portals, booking engines, e-commerce storefronts, and real-time admin dashboards engineered with modern web standards and cloud auth.',
    highlights: [
      'Role-based dashboards, auth & live database updates',
      'Payment integration, PDF invoices & email workflows',
      'Scalable cloud architecture on Firebase & Node.js',
    ],
    techStack: ['TypeScript', 'Firebase / Firestore', 'REST / GraphQL', 'Cloud Functions'],
    image: '/assets/web-services.jpg',
    screenshots: [
      {
        src: '/assets/web-services.jpg',
        caption: 'Custom Web Apps & Portals — real-time dashboards and client workflows',
      },
    ],
  },
  {
    id: 'cloud-automation-care',
    category: 'other',
    categoryLabel: 'Other Services',
    badge: 'Retainer / Add-on',
    badgeTone: 'emerald',
    title: 'Firebase, Automation & Care Plan',
    priceLabel: 'From €149 / Month',
    delivery: 'Same-Week Start',
    deliveryNote: 'Hosting, Custom Domain/Email Routing, CI/CD & Ongoing Software Care',
    summary:
      'Firebase Hosting & Firestore configuration, Cloudflare DNS & Email Routing, GitHub CI/CD pipelines, AI workflow automations, and priority monthly software care.',
    highlights: [
      'Firebase Hosting, SSL, CDN caching & custom domain email routing',
      'Automated backups, GitHub CI/CD & API/Zapier workflows',
      'Priority bug fixes, UI updates & performance audits',
    ],
    techStack: ['Firebase', 'Cloudflare DNS', 'GitHub Actions', 'AI Automation'],
    image: '/assets/hero-showcase.jpg',
    screenshots: [
      {
        src: '/assets/hero-showcase.jpg',
        caption: 'Cloud, Automation & Care — end-to-end hosting, DNS, and ongoing support',
      },
    ],
  },
];

export const PRICING_TIERS = [
  {
    id: 'tier-starter-web',
    catalogId: 'business-website',
    name: 'Starter Web Presence',
    price: '€490',
    cadence: 'one-time project',
    description: 'Ideal for businesses launching a sharp, fast website on Firebase Hosting.',
    popular: false,
    features: [
      'Custom responsive multi-section design',
      'Dark & light mode + modern animations',
      'On-page SEO, Open Graph & analytics setup',
      'WhatsApp & contact form lead routing',
      'Firebase Hosting + SSL + GitHub repo handoff',
    ],
    ctaLabel: 'Add Starter Website',
  },
  {
    id: 'tier-app-web-suite',
    catalogId: 'custom-web-app',
    name: 'App & Web Suite',
    price: '€1,490',
    cadence: 'starting investment',
    description: 'For businesses needing a full web application, direct-APK Android app, or desktop tool.',
    popular: true,
    features: [
      'Full UI/UX architecture & interactive prototype',
      'Android APK, Desktop app, or SaaS Web App',
      'Firebase Auth & real-time Firestore or SQLite DB',
      'Admin dashboard, user roles & automated exports',
      '30 days post-launch priority support included',
    ],
    ctaLabel: 'Select App & Web Suite',
  },
  {
    id: 'tier-enterprise',
    catalogId: 'custom-desktop',
    name: 'Custom Ecosystem',
    price: 'Tailored',
    cadence: 'custom quote',
    description: 'Combined Desktop + Android + Web platforms synced under one unified brand.',
    popular: false,
    features: [
      'Multi-platform architecture (Desktop + Mobile + Web)',
      'Custom hardware, POS, or third-party API bridges',
      'Dedicated CI/CD pipelines & private GitHub repos',
      'Team onboarding, training & SLA care options',
      'Direct founder-led engineering & weekly milestones',
    ],
    ctaLabel: 'Request Custom Scope',
  },
];

/**
 * FoodNex Flagship Product Data — Sourced from foodnex-vayunex-media-kit
 */

export const FOODNEX_PRODUCT = {
  name: 'FoodNex',
  fullName: 'FoodNex POS',
  tagline: 'Smart Offline-First Restaurant, Cafe & Hotel POS',
  headline: 'FoodNex — Smart Offline-First Restaurant & Hotel POS',
  subheadline:
    'Built by Vayunex Solution for Indian & global cafes, restaurants, cloud kitchens, and hotels. Bill in seconds even without internet, print instant KOT & GST bills, accept Dynamic UPI QR, and run 4G/5G Table & Room QR ordering.',
  company: 'Vayunex Solution',
  version: '3.14.13',
  platform: 'Windows 10/11 64-bit Desktop App',
  websiteUrl: 'https://foodnex.vayunexsolution.com',
  downloadUrl: 'https://foodnex.vayunexsolution.com/download/',
  supportEmail: 'contact@vayunexsolution.com',
  trialDays: 7,
  logos: {
    brand: '/foodnex/logos/brand-logo.png',
    square: '/foodnex/logos/logo.png',
    icon512: '/foodnex/logos/icon-512.png',
    icon192: '/foodnex/logos/icon-192.png',
    favicon: '/foodnex/logos/favicon.ico',
  },
  heroImages: {
    counterHero: '/foodnex/screenshots/hero-pos.jpg',
    posOverview: '/foodnex/screenshots/pos-overview.webp',
  },
  trustBadges: [
    { id: 'offline', label: '100% Offline-First', icon: 'wifi-off' },
    { id: 'trial', label: '7-Day Free Trial', icon: 'sparkles' },
    { id: 'printing', label: 'ESC/POS Thermal Printing', icon: 'printer' },
    { id: 'qr', label: '4G/5G QR Ordering', icon: 'qr-code' },
    { id: 'whatsapp', label: 'Direct WhatsApp Billing', icon: 'message-circle' },
  ],
};

export const FOODNEX_DEMOS = [
  {
    id: 'pos-checkout',
    tabLabel: 'Counter POS',
    title: 'High-Speed Counter POS',
    description:
      'Fast touch & keyboard billing for Dine-In, Takeaway, Delivery, and Online orders — works 100% offline.',
    poster: '/foodnex/screenshots/showcase/pos-checkout.poster.jpg',
    gif: '/foodnex/screenshots/showcase/pos-checkout.gif',
    video: '/foodnex/screenshots/showcase/pos-checkout.mp4',
    bullets: [
      'Touch & keyboard-friendly billing with instant item search',
      'Dine-In, Takeaway, Delivery & Online aggregator modes',
      'Hold & resume multiple active orders in one tap',
      'Zero internet dependency — powered by local SQLite engine',
    ],
  },
  {
    id: 'kds-kanban',
    tabLabel: 'Kitchen Display KDS',
    title: 'Real-Time Kitchen Display (KDS)',
    description:
      'Digital kitchen ticket board syncing Waiting, Preparing, and Ready orders in real time.',
    poster: '/foodnex/screenshots/showcase/kds-kanban.poster.jpg',
    gif: '/foodnex/screenshots/showcase/kds-kanban.gif',
    video: '/foodnex/screenshots/showcase/kds-kanban.mp4',
    bullets: [
      'Live Kanban board: Waiting -> Preparing -> Ready',
      'Station-wise routing for bar, tandoor, and main kitchen',
      'Color-coded prep timers to prevent delayed orders',
      'Eliminate lost or smudged paper KOT slips',
    ],
  },
  {
    id: 'floorplan-tables',
    tabLabel: 'Floor Plan & Tables',
    title: 'Floor Plan & Table Management',
    description:
      'Visual table layout with live occupancy, guest count, and instant running-bill access.',
    poster: '/foodnex/screenshots/showcase/floorplan-tables.poster.jpg',
    gif: '/foodnex/screenshots/showcase/floorplan-tables.gif',
    video: '/foodnex/screenshots/showcase/floorplan-tables.mp4',
    bullets: [
      'Live table occupancy status across indoor, patio & VIP zones',
      'Track guest count (pax) and active order duration',
      'Seamless table transfer, merge, and running-bill access',
      'Supports hotel room service & QR table mapping',
    ],
  },
  {
    id: 'addon-modifiers',
    tabLabel: 'Custom Modifiers',
    title: 'Custom Modifiers & Add-ons',
    description:
      'Configure sizes, milk choices, extra toppings, and kitchen instructions with one tap.',
    poster: '/foodnex/screenshots/showcase/addon-modifiers.poster.jpg',
    gif: '/foodnex/screenshots/showcase/addon-modifiers.gif',
    video: '/foodnex/screenshots/showcase/addon-modifiers.mp4',
    bullets: [
      'Portion sizes, spice levels, and crust/milk variants',
      'Paid & complimentary add-ons with automatic price calculation',
      'Custom kitchen notes printed directly on KOT tickets',
      'Built for specialty cafes, QSRs, and customizable menus',
    ],
  },
  {
    id: 'server-app',
    tabLabel: 'Waiter Companion App',
    title: 'Waiter / Captain Companion App',
    description:
      'Take orders tableside on any phone or tablet over local Wi-Fi without extra hardware.',
    poster: '/foodnex/screenshots/showcase/server-app.poster.jpg',
    gif: '/foodnex/screenshots/showcase/server-app.gif',
    video: '/foodnex/screenshots/showcase/server-app.mp4',
    bullets: [
      'Works on any Android/iOS phone or tablet browser over LAN',
      'Zero extra hardware cost — instant local Wi-Fi sync',
      'Fire KOTs straight to kitchen from the dining floor',
      'Check live table status and request bill settlement',
    ],
  },
  {
    id: 'split-payments',
    tabLabel: 'Split Payments',
    title: 'Split Payments & Settlement',
    description:
      'Accept Cash, Dynamic UPI QR, and Card in split or combined settlements with shift-close reports.',
    poster: '/foodnex/screenshots/showcase/split-payments.poster.jpg',
    gif: '/foodnex/screenshots/showcase/split-payments.gif',
    video: '/foodnex/screenshots/showcase/split-payments.mp4',
    bullets: [
      'Split bills effortlessly across Cash, UPI, and Card',
      'Auto-generated Dynamic UPI QR for exact bill amounts',
      'End-of-day cash drawer & shift reconciliation reports',
      'Apply percentage/flat discounts and tax exemptions',
    ],
  },
  {
    id: 'thermal-printing',
    tabLabel: 'Thermal Printing & KOT',
    title: '58mm / 80mm Thermal Printing & KOT',
    description:
      'Instant ESC/POS customer bills, GST invoices, and kitchen KOTs with Dynamic UPI QR.',
    poster: '/foodnex/screenshots/showcase/thermal-printing.poster.jpg',
    gif: '/foodnex/screenshots/showcase/thermal-printing.gif',
    video: '/foodnex/screenshots/showcase/thermal-printing.mp4',
    bullets: [
      'Plug-and-play support for 58mm & 80mm USB/LAN printers',
      'Print GST-compliant invoices with custom restaurant logo',
      'Embed Dynamic UPI QR codes right on customer receipts',
      'Send digital bills directly to customer WhatsApp',
    ],
  },
  {
    id: 'recipe-inventory',
    tabLabel: 'Recipe & Inventory',
    title: 'Recipe & Inventory Tracking',
    description:
      'Auto-deduct raw ingredients per order and monitor food cost & low-stock alerts.',
    poster: '/foodnex/screenshots/showcase/recipe-inventory.poster.jpg',
    gif: '/foodnex/screenshots/showcase/recipe-inventory.gif',
    video: '/foodnex/screenshots/showcase/recipe-inventory.mp4',
    bullets: [
      'Map raw ingredient recipes to every menu item',
      'Automatic stock deduction on every completed sale',
      'Real-time low-stock alerts to prevent kitchen stockouts',
      'Track food cost margins and supplier purchase logs',
    ],
  },
];

export const FOODNEX_PLANS = [
  {
    code: 'trial',
    name: '7-Day Free Trial',
    priceMonthly: 0,
    priceLabel: '₹0',
    periodLabel: '7 Days',
    maxTerminals: 1,
    badge: 'Free 7 Days',
    popular: false,
    features: [
      'All Pro & Hotel modules unlocked',
      'Offline SQLite POS',
      'Thermal Printing & KDS',
      'No credit card required',
    ],
    ctaLabel: 'Start 7-Day Free Trial',
  },
  {
    code: 'starter',
    name: 'Starter POS',
    priceMonthly: 499,
    priceLabel: '₹499',
    periodLabel: '/ mo',
    maxTerminals: 1,
    badge: 'For Small Cafes',
    popular: false,
    features: [
      'Offline Counter POS',
      'Kitchen Display (KDS)',
      'Thermal Receipt & KOT',
      'Inventory & AI Menu Import',
    ],
    ctaLabel: 'Start 7-Day Free Trial',
  },
  {
    code: 'pro',
    name: 'Pro Cafe + QR + WhatsApp',
    priceMonthly: 999,
    priceLabel: '₹999',
    periodLabel: '/ mo',
    maxTerminals: 2,
    badge: 'Most Popular',
    popular: true,
    features: [
      'Everything in Starter',
      '4G/5G Table QR Ordering',
      'Direct WhatsApp Billing',
      'Customer Marketing & Loyalty',
    ],
    ctaLabel: 'Start 7-Day Free Trial',
  },
  {
    code: 'enterprise',
    name: 'Enterprise Hotel & Chain',
    priceMonthly: 1999,
    priceLabel: '₹1,999',
    periodLabel: '/ mo',
    maxTerminals: 5,
    badge: 'Hotels & Chains',
    popular: false,
    features: [
      'Everything in Pro',
      'Hotel Room QR Service',
      'Up to 5 POS Terminals',
      'Priority Support',
    ],
    ctaLabel: 'Start 7-Day Free Trial',
  },
];

export const FOODNEX_JOURNEY = [
  {
    step: '01',
    title: 'Download & 2-Minute Setup',
    description:
      'Download the Windows installer, enter your cafe or hotel details, and FoodNex automatically activates a 7-Day Full-Feature Free Trial.',
  },
  {
    step: '02',
    title: 'Bill Offline Without Stopping',
    description:
      'Run counter billing, table management, KOT printing, and Kitchen Display (KDS) on your local PC/LAN even if Wi-Fi or internet goes down.',
  },
  {
    step: '03',
    title: 'Scale with Cloud & Automation',
    description:
      'Enable 4G/5G Table & Room QR Ordering, AI Menu Import (scan paper menu photo to digital catalog), Direct WhatsApp Bills, and multi-terminal sync.',
  },
];

export const FOODNEX_FAQS = [
  {
    question: 'Does FoodNex POS work completely without internet?',
    answer:
      'Yes. FoodNex is engineered with an offline-first local SQLite database. Counter billing, table management, thermal KOT printing, and LAN Kitchen Display (KDS) keep running at full speed even if your Wi-Fi or broadband goes down.',
  },
  {
    question: 'What are the system requirements to run FoodNex?',
    answer:
      'FoodNex v3.14.13 is a lightweight desktop application built for Windows 10 and Windows 11 (64-bit). Your waiters and kitchen staff can also connect via any phone or tablet browser over your local Wi-Fi.',
  },
  {
    question: 'Which thermal printers are supported?',
    answer:
      'FoodNex supports all standard 58mm and 80mm ESC/POS thermal receipt printers connected via USB or LAN, printing customer GST bills, Dynamic UPI QR codes, and kitchen KOTs.',
  },
  {
    question: 'How does the 7-Day Free Trial work?',
    answer:
      'Download the installer from foodnex.vayunexsolution.com/download/, enter your outlet details, and all Pro & Hotel features unlock immediately for 7 days — no credit card required.',
  },
  {
    question: 'How does 4G/5G Table & Hotel Room QR Ordering work?',
    answer:
      'Guests scan the QR code on their restaurant table or hotel room using any mobile network (4G/5G). Their order flows straight into your FoodNex Counter POS and Kitchen Display.',
  },
];

export const FOODNEX_RELEASES = {
  latest: {
    version: 'v3.14.13',
    badge: 'Latest Release',
    title: "What's New in v3.14.13",
    subtitle:
      'Built for safer, faster 4G/5G QR ordering and live license visibility across every POS terminal.',
    highlights: [
      {
        id: 'whatsapp-autofill',
        title: 'QR Guest WhatsApp Auto-Fill',
        description:
          'When a guest scans a Table/Room QR, signs in with Google, and enters their WhatsApp number, their phone and name automatically pre-fill in the POS Checkout WhatsApp Receipt box.',
      },
      {
        id: 'dine-in-pin',
        title: 'Anti-Fake-Order Per-Table Dine-In PIN',
        description:
          'Every table has its own unique 4-digit PIN with auto-rotation options (Manual, After Every Order, Daily, Weekly, or Monthly) to block remote fake orders from old QR photos.',
      },
      {
        id: 'device-blocking',
        title: '1-Click QR Device Blocking & Spam Protection',
        description:
          'Staff can block abusive phones in 1 click from Tables or Order Details (synced to both Local & 4G/5G Cloud QR), backed by per-device pending order rate-limiting.',
      },
      {
        id: 'live-plan-badge',
        title: 'Live Plan Status Badge',
        description:
          'Real-time license plan badge (Trial, Starter, Pro, Enterprise) in the POS sidebar synced every 30 seconds.',
      },
    ],
  },
  previous: {
    version: 'v3.14.12',
    label: 'Previous Release · v3.14.12',
    items: [
      'Google Sign-In on QR Menu',
      'Marketing & Guest Audience Hub',
      'Hotel Rooms QR Ordering with category markup (+₹)',
      'AI Menu Import (Photo/PDF to JSON)',
      'Direct WhatsApp Bills',
    ],
  },
};

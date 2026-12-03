# Vayunex Solution — Official Website (`vayunexsolution.com`)

Production source code for **[vayunexsolution.com](https://www.vayunexsolution.com)**, built with **Next.js 14 (App Router, Static Export)** in `next-app/` and synced to `build/` for cPanel deployment.

---

## Product Ecosystem & Flagship Showcase

- **FoodNex POS (`/foodnex`)** — Flagship offline-first Restaurant, Cafe, Cloud Kitchen & Hotel POS (`v3.14.12` Windows 10/11 64-bit). Includes:
  - Compact Homepage Launch Banner & Discover Our Platforms card (`/foodnex/logos/logo.png`)
  - Dedicated `/foodnex` product showcase with 8-module interactive `.mp4`/`.gif` demo (`Counter POS`, `Kitchen Display KDS`, `Floor Plan & Tables`, `Custom Modifiers`, `Waiter Companion App`, `Split Payments`, `Thermal Printing & KOT`, `Recipe & Inventory`)
  - 4-plan pricing comparison (`7-Day Free Trial ₹0`, `Starter POS ₹499/mo`, `Pro Cafe + QR + WhatsApp ₹999/mo`, `Enterprise Hotel & Chain ₹1,999/mo`)
  - 3-step onboarding journey, FAQ accordion, and Schema.org JSON-LD (`SoftwareApplication` + `FAQPage`)
- **PayNex** (`/products/paynex`) — Automated GST Invoicing & UPI Billing Infrastructure
- **SocialNex** (`/products/socialnex`) — AI Social Media Command Center
- **SchoolDost** (`/products/schooldost`) — Verified Campus & Student Network
- **Jwelnex ERP** (`/products/jwelnex`) — Jewellery Showroom & RFID ERP
- **InventoryNex** (`/products/inventorynex`) — Multi-Warehouse Inventory Telemetry

---

## Project Structure

```text
vayunex-website/
├── next-app/                  # Production Next.js 14 source of truth
│   ├── public/
│   │   └── foodnex/           # FoodNex logos & showcase screenshots/videos
│   ├── scripts/
│   │   └── sync-build.js      # Syncs next-app/out -> ../build
│   └── src/
│       ├── app/               # App Router pages (including /foodnex)
│       ├── components/        # Reusable UI & FoodNex showcase components
│       ├── data/              # Canonical product & leadership data
│       └── pages-source/      # Page view modules
├── build/                     # Generated static export for cPanel (do not edit directly)
├── AGENTS.md                  # AI agent instructions & rules
└── AGENTS_AND_DEV_GUIDE.md    # Developer & SEO/AEO standards
```

---

## Local Development & Build

### 1. Run Development Server
```bash
npm run dev --prefix next-app
```
Open [http://localhost:3000](http://localhost:3000) (and [http://localhost:3000/foodnex/](http://localhost:3000/foodnex/)).

### 2. Build Production Static Export (`build/`)
> **Note:** Stop any running `next dev` server before running `npm run build` so `.next/` is not locked.
```bash
npm run build
```
This runs `next build && node scripts/sync-build.js` inside `next-app/` and updates `build/`.

### 3. Deploy to cPanel
Push changes to `main`, then deploy from cPanel:
```bash
cd /home/vayunexs/repositories/vayu-web && git fetch origin main && git reset --hard origin/main && cp -Rf build/. /home/vayunexs/public_html/ && echo "DEPLOYMENT COMPLETE SUCCESS!"
```

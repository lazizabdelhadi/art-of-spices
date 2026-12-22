# ART OF SPICES — Premium Spice & Herbs E-commerce Website

Production-ready, Arabic RTL e-commerce storefront for **ART OF SPICES**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Google Apps Script / Google Sheets order integration.

---

## Features

- **Cinematic Opening Animation**: Spice smoke, drifting cinnamon, cardamom, star anise, saffron, and golden shimmer logo reveal — runs once per session (`sessionStorage`), respects `prefers-reduced-motion`, and includes a skip button.
- **Special Ramadan Bundle Showcase (`تجميعة التوابل الرمضانية`)**:
  - Uses the two authentic product photographs in `public/images/`.
  - Interactive image switcher, cursor-follow zoom, and fullscreen zoom lightbox.
  - Pricing: ~~2200 DA~~ → **2000 DA** (`وفّر 200 دج`, mathematically accurate without fabricated percentages).
  - Direct `"اطلب التجميعة الآن"` flow preselecting the bundle at `2000 DA`.
- **Centralized Product Catalog & Delivery Config**:
  - Edit products, categories, images, and prices in [`src/data/products.ts`](src/data/products.ts).
  - Configure per-municipality or default delivery fees for all 52 municipalities of Wilaya of Sidi Bel Abbès in [`src/config/delivery.ts`](src/config/delivery.ts).
- **Functional Shopping Cart & Ordering System**:
  - Persistent cart drawer (`localStorage`), live subtotal/delivery/total calculation, Algerian phone validation (`05`/`06`/`07`), honeypot spam protection, and duplicate submission prevention.
- **Google Sheets Backend via Google Apps Script**:
  - Ready-to-deploy [`google-apps-script/Code.gs`](google-apps-script/Code.gs) with exact 15 columns, `LockService` concurrency guard, duplicate `Order ID` protection, and initial status `"طلب جديد"`.
  - Server-side Next.js API route [`src/app/api/orders/route.ts`](src/app/api/orders/route.ts) never simulates a successful submission when `GOOGLE_APPS_SCRIPT_URL` is unconfigured.
- **Interactive Location & Social**:
  - Store location section linked to `https://maps.app.goo.gl/SQHPt1xrYL55tQcx6` (with optional embed URL via `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`).
  - Official TikTok integration linked to `@artofspices147741`.

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from the example template:
   ```bash
   cp .env.local.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Activating Google Sheets Order Sync

1. Create a new Google Sheet in Google Drive.
2. Open **Extensions → Apps Script**.
3. Copy the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) into `Code.gs` and save.
4. *(Recommended)* Open **Project Settings → Script Properties** and add:
   - `APPS_SCRIPT_SECRET`: a strong random secret string.
5. Click **Deploy → New deployment → Select type: Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
6. Copy the generated Web App URL (ending in `/exec`) and paste it into `.env.local`:
   ```env
   GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   APPS_SCRIPT_SECRET=your_matching_secret
   ```
7. Restart the Next.js server. Every submitted order will now append a formatted row to the `Orders` tab with initial status `"طلب جديد"`.

---

## Customizing Store Data & Delivery Fees

- **Product prices & photos**: Edit [`src/data/products.ts`](src/data/products.ts). Set `priceDzd` to a numeric value (e.g. `350`) when ready to publish fixed unit prices for individual spices.
- **Delivery fees**: Edit `defaultFeeDzd` or `municipalityFees` in [`src/config/delivery.ts`](src/config/delivery.ts).
- **Google Maps Embed & Contact details**: Fill `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_WHATSAPP`, and `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local`.

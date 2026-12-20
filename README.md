# Shri Multi-Services – Digital Seva Website

A production-ready, mobile-first, bilingual (**English / ಕನ್ನಡ**), 3D-animated website for **Shri Multi-Services** (also written **Shree Multi-Services**), operated by **DEF Foundation** in **Mandaknalli, Bidar Taluk, Bidar District, Karnataka – 585226**.

Built with **React + Vite + Tailwind CSS v3 + Three.js / React Three Fiber + Framer Motion** and a **Vercel Serverless Function (`/api/inquiry`)** powered by **Nodemailer + Gmail SMTP**.

> **Disclaimer:** We provide assistance with government services. This is **not** an official government portal. Scheme and scholarship entries are clearly marked as **examples** until updated with official portal details.

---

## Folder Structure

```text
shri-multi-services/
├── api/
│   └── inquiry.ts                 # Vercel serverless API (validation, honeypot, rate limit, Gmail SMTP, auto-reply, backup)
├── public/
│   ├── favicon.svg                # Brand monogram favicon
│   ├── icon-192.png / icon-512.png# PWA icons
│   ├── manifest.webmanifest       # PWA manifest
│   ├── og-image.png               # Social share preview image (WhatsApp / Facebook / X)
│   ├── robots.txt                 # SEO robots.txt
│   └── sitemap.xml                # SEO sitemap.xml
├── scripts/
│   ├── optimize-images.mjs        # Auto-resizes & compresses photos to WebP using Sharp
│   └── test-inquiry-e2e.mjs       # End-to-end inquiry API & dual-email test (local mock SMTP)
├── src/
│   ├── assets/gallery/            # Optimized WebP photos (auto-discovered via import.meta.glob)
│   ├── components/                # Hero, Hero3DScene, HeroFallback, About, Services, Schemes, Gallery, HowWeHelp, DefFoundation, InquiryForm, ContactLocation, Footer, FloatingActions
│   ├── config/siteConfig.ts       # Single editable file for placeholders, hours, address, map URL
│   ├── context/LanguageContext.tsx# Persistent EN / ಕನ್ನಡ language toggle
│   ├── data/
│   │   ├── services.ts            # Single editable list of services (used by cards + form dropdown)
│   │   ├── schemes.ts             # Single editable list of schemes & scholarships (with category filters)
│   │   ├── gallery.ts             # Auto-loads src/assets/gallery/* with editable EN/KN captions
│   │   └── translations.ts        # All English & Kannada UI text (marked with `// PROOFREAD`)
│   ├── hooks/useDeviceCapability.ts # Low-end device / Save-Data / reduced-motion detection
│   ├── lib/validation.ts          # Shared client validation helpers
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html                     # SEO metadata, Open Graph, LocalBusiness JSON-LD, fonts
├── vercel.json                    # Vercel build & security/cache headers
└── vite.config.ts
```

---

## Gallery Photos Privacy Note

All **12 photos** from `SHREE_SHOP_IMAGES.zip` plus your storefront entrance photo were inspected and compressed to WebP:
- **12 photos** are live in the **Our Activities** gallery (shop entrance, inauguration ceremony, lamp lighting, team photo, Mandaknalli inauguration meeting, Bidar school student awareness session, Kangankot women's digital literacy sessions, center guidance session, and DEF 25th Anniversary posters). The shop entrance photo is also displayed in the **Contact & Location** section.
- **1 photo (`IMG-20261216-WA0011.jpg`) was intentionally excluded for privacy** because it shows a courier shipping label with two personal mobile numbers and full home/office street addresses. Do not publish raw shipping labels on a public website.
- Note: Three folders inside your zip (`meetings of updates of from related mettings/`, `schools awareness of online services/`, and `services are available/`) were empty. Whenever you add photos for them, see **How to Add Gallery Photos** below!

---

## Local Run Steps

1. **Install dependencies:**
   ```bash
   cd shri-multi-services
   npm install
   ```

2. **Create local environment file:**
   ```bash
   cp .env.example .env
   ```
   Fill in `OWNER_EMAIL`, `GMAIL_USER`, and `GMAIL_APP_PASSWORD` (see Gmail setup below).

3. **Run the frontend locally:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

4. **Test the `/api/inquiry` serverless route locally:**
   - **Recommended:** Use the Vercel CLI (`npm i -g vercel && vercel dev`) so both the Vite frontend and `/api/inquiry` run together on one URL.
   - **Automated End-to-End API Test (no real Gmail needed):**
     ```bash
     npm run test:inquiry
     ```
     This launches an in-process mock SMTP server and verifies: HTTP 405, validation errors, silent honeypot spam blocking, owner notification email + `Reply-To`, visitor auto-reply email with exact welcome text and signature, optional JSONL backup logging, and HTTP 429 rate limiting.

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## How to Set Up Gmail App Password & Environment Variables

Gmail no longer allows regular account passwords for SMTP. Follow these steps:

1. Sign in to the Google Account you will use to send emails (`GMAIL_USER`).
2. Go to **Google Account → Security** and turn **ON** **2-Step Verification**.
3. Open [Google App Passwords](https://myaccount.google.com/apppasswords).
4. Give the app a name (e.g., `Shri Multi-Services Website`) and click **Create**.
5. Copy the **16-character App Password** shown (spaces optional).
6. Add these environment variables to `.env` (locally) **and** in **Vercel Dashboard → Project → Settings → Environment Variables**:

| Variable | Description | Example |
| --- | --- | --- |
| `OWNER_EMAIL` | Gmail inbox that receives every inquiry | `your-shop@gmail.com` |
| `GMAIL_USER` | Sender Gmail account (App Password owner) | `your-sender@gmail.com` |
| `GMAIL_APP_PASSWORD` | 16-char Gmail App Password (never commit!) | `abcd efgh ijkl mnop` |
| `SHOP_ADDRESS` | Optional override for auto-reply email signature | `Mandaknalli, Bidar, Karnataka – 585226` |
| `SHOP_PHONE` | Optional override for auto-reply email signature | `+91 9XXXXXXXXX` |
| `INQUIRY_LOG_FILE` | Optional JSONL log file path (self-hosted Node only) | `./logs/inquiries.jsonl` |
| `BACKUP_WEBHOOK_URL` | Optional Google Apps Script Web App URL for Google Sheets backup | `https://script.google.com/.../exec` |

---

## How to Edit Content

### 1. Services
Edit **`src/data/services.ts`**. Adding, reordering, or removing an item updates both the **Services** section cards and the **Inquiry Form** dropdown automatically.

### 2. Schemes & Scholarships
Edit **`src/data/schemes.ts`**. Update titles, summaries, benefits, and required documents in both English and Kannada. Remove `isExample: true` once verified against official portals (`sevasindhu.karnataka.gov.in`, `ssp.postmatric.karnataka.gov.in`, `scholarships.gov.in`, etc.).

### 3. Gallery Photos (with Auto-Compression)
1. Drop your raw `.jpg` / `.png` / `.webp` photos into `src/assets/gallery/_originals/` (or pass any folder path).
2. Run:
   ```bash
   npm run optimize:images
   # OR for an external folder:
   node scripts/optimize-images.mjs "/path/to/your/photos"
   ```
   This resizes each photo to max 1200px wide and compresses it to WebP in `src/assets/gallery/`.
3. **They appear automatically in the gallery!** To add custom English/Kannada captions or categories, add an entry keyed by the file's slug inside `captionOverrides` in **`src/data/gallery.ts`**.

### 4. English & Kannada Translations
Edit **`src/data/translations.ts`**. Search for `PROOFREAD` across `src/` to quickly find every Kannada string prepared for native speaker review.

### 5. Contact Details, Hours & Map
Edit **`src/config/siteConfig.ts`** — all `[PLACEHOLDER]` values live there in one place!

---

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects **Vite** (`npm run build`, output `dist`) and automatically deploys `api/inquiry.ts` as a serverless function.
4. Before clicking **Deploy**, open **Environment Variables** and add:
   - `OWNER_EMAIL`
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `SHOP_ADDRESS` (optional)
   - `SHOP_PHONE` (optional)
   - `BACKUP_WEBHOOK_URL` (optional, for Google Sheets backup)
5. Deploy! Once live, update the placeholder domain `https://shrimultiservices.vercel.app` inside:
   - `index.html` (JSON-LD `url`)
   - `public/robots.txt`
   - `public/sitemap.xml`
6. Run a quick live test by submitting the Inquiry Form on the deployed URL and checking both `OWNER_EMAIL` and your visitor test email inbox.

---

## Final Placeholder Checklist (Must Complete Before Launch)

- [x] **Owner Name** — Set to `Pooja Sherikar` in `src/config/siteConfig.ts`
- [x] **Phone** — Set to `+91 80889 40788` (`tel:+918088940788`) in `src/config/siteConfig.ts`, `index.html` JSON-LD, and `api/inquiry.ts`
- [x] **WhatsApp** — Set to `+91 80889 40788` (`https://wa.me/918088940788?...`) in `src/config/siteConfig.ts`
- [x] **Owner Email** — Set to `poojasherikar01@gmail.com` in `src/config/siteConfig.ts`, `index.html` JSON-LD, and `.env.example`
- [x] **Google Maps Location Link** — Set to `https://share.google/vbL6Pr4Ubo1IEyhOc` in `src/config/siteConfig.ts` and `index.html` (`hasMap`)
- [x] **Shop Entrance Photo** — Added `shri-multi-services-shop-front.webp` (43 KB) to the Gallery (now 12 live photos) and Contact section
- [ ] **`[SHOP / LANDMARK ADDRESS]`** — Add exact shop number / landmark text in `addressLine1`, `addressFull`, and `addressKn` inside `src/config/siteConfig.ts`
- [ ] **Working Hours** — Confirm Mon–Sat and Sunday hours in `siteConfig.ts` (`[CONFIRM HOURS]`) and `index.html` (`openingHours`)
- [ ] **`[DEF FOUNDATION REGISTRATION DETAILS – OPTIONAL]`** — Replace or set to empty string `''` in `src/config/siteConfig.ts`
- [ ] **Environment Variables** — Set `OWNER_EMAIL`, `GMAIL_USER`, and your real 16-char `GMAIL_APP_PASSWORD` in Vercel (and local `.env`)
- [x] **Official Scheme Verification** — All 10 schemes verified as genuine & active (Dec 2026) with official portal links in `src/data/schemes.ts` (keep checking personal eligibility/seasonal deadlines)
- [ ] **Kannada Proofreading** — Review all lines tagged `PROOFREAD` in `src/data/translations.ts`, `src/data/services.ts`, `src/data/schemes.ts`, `src/data/gallery.ts`, and `src/config/siteConfig.ts`
- [ ] **Live Domain URL** — Update `shrimultiservices.vercel.app` in `public/sitemap.xml`, `public/robots.txt`, and `index.html`
- [ ] **Optional Extra Photos** — Add photos for awareness meetings, school sessions, and available services if desired, then run `npm run optimize:images`

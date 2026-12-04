# Sheeshmahal Jewellers — Frontend

React frontend for the **Sheeshmahal Jewellers** showroom website in Varanasi. Runs as a static SPA with live client-side gold and silver rate feeds—no custom backend required.

## Quick Start

```bash
npm install
npm start
```

Opens at **http://localhost:3000** (or use `yarn install` / `yarn start`).

## Build for Production

```bash
npm run build
```

Outputs the optimized production bundle to `build/`. Ready for Vercel (`vercel.json` configured for SPA routing), Netlify, or any static host.

## Pages

| Route | Page | Highlights |
|-------|------|-----------|
| `/` | Home | Hero, Trust Bar, Live Varanasi Rate Widget, Categories, Featured Quick View, Heritage Showcase, Reviews Marquee, FAQ, CTA |
| `/gallery` | Gallery | Search bar, category filters, piece counter, Quick-View modal with WhatsApp enquiry |
| `/rates` | Live Rates | Live Varanasi 24K/22K/18K/14K Gold & Silver rates, Comparison/Weight/History tables, 30D/6M/1Y Trend Chart, Price Calculator, BIS Hallmark Guide & FAQs |
| `/about` | About | Heritage story, milestones (`50+ Years`, `BIS 916`, `100% Buyback`), core values, promise |
| `/contact` | Contact | Address, clickable phone & WhatsApp, hours, and tabbed **Leave a Review** / **Book Visit** form |
| `/location` | Location | Google Maps embed, landmark tip near Rani Sati Mandir, call & directions actions |

## Data & Live Rate Feeds

- **`public/data/jewellery.json`** — Jewellery catalog shown on Gallery and Home Featured section.
- **`public/data/reviews.json`** — Base customer reviews shown on the Homepage marquee (merged with visitor submissions stored in `localStorage` under `userReviews`).
- **`src/services/bullionRates.js`** — Fetches live `XAU`/`XAG` spot (`api.gold-api.com`), live `USD/INR` (`open.er-api.com`), and dated historical snapshots (`@fawazahmed0/currency-api`) calibrated for Varanasi counter estimates.

## Tech Stack

React 18, CRACO, Tailwind CSS, Radix UI (`Dialog`, `Accordion`, `Sheet`, `Label`), Recharts, Framer Motion, Lucide React, React Helmet, Sonner

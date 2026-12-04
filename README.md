# Sheeshmahal Jewellers — Website

A modern, responsive luxury jewellery showroom website for **Sheeshmahal Jewellers** in Varanasi, India. Built as a static React application with live Varanasi gold and silver bullion rates—no custom backend or database required.

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero banner, trust assurance bar, live Varanasi rate widget, shop by category, featured pieces with Quick View, heritage showcase, customer reviews marquee, FAQ accordion, and CTA |
| Gallery | `/gallery` | Full jewellery catalog with live search, category filter pills (`All`, `Gold`, `Silver`, `Diamond`, `Platinum`), piece counter, and Quick-View modal with WhatsApp enquiry |
| Live Rates | `/rates` | Live Varanasi 24K, 22K, 18K, 14K gold & 999 silver rates, historical comparison & weight tables, 30D/6M/1Y Recharts price trend chart, interactive Gold & Silver calculator, BIS Hallmark/HUID guide, and FAQs |
| About | `/about` | Store heritage story, showroom milestones (`50+ Years`, `BIS 916`, `100% Buyback`), core values, and brand promise |
| Contact | `/contact` | Showroom address, clickable phone & WhatsApp actions, opening hours, and tabbed **Leave a Review** / **Book Visit** (WhatsApp) card |
| Location | `/location` | Interactive Google Maps embed, landmark guidance near Rani Sati Mandir, and direct call/directions actions |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 (Create React App + CRACO) |
| Styling | Tailwind CSS, Radix UI (`Dialog`, `Accordion`, `Sheet`, `Label`), shadcn/ui |
| Charts & Motion | Recharts (`AreaChart`), Framer Motion |
| Icons | Lucide React |
| SEO | React Helmet + JSON-LD `JewelryStore` schema |
| Data & Live Rates | Static JSON (`public/data/`), `localStorage`, and live client-side bullion/FX APIs |

> **No custom backend or database required** — runs completely on static hosting (Vercel, Netlify, GitHub Pages, etc.).

---

## Project Structure

```text
Sheeshmahal-Jewellers/
├── README.md
└── frontend/
    ├── package.json
    ├── jsconfig.json
    ├── tailwind.config.js
    ├── craco.config.js
    ├── vercel.json
    ├── public/
    │   ├── index.html
    │   ├── sitemap.xml
    │   └── data/
    │       ├── jewellery.json             # Product catalog (edit to update gallery & featured pieces)
    │       └── reviews.json               # Base customer reviews shown on homepage marquee
    └── src/
        ├── App.js                         # Lazy-loaded React Router setup & shared layout
        ├── App.css                        # App utilities & WhatsApp pulse animation
        ├── index.css                      # Tailwind base, CSS variables, .font-num tabular numerals
        ├── assets/
        │   ├── logo.png                   # Sheeshmahal Jewellers logo
        │   ├── about.jpeg                 # About page hero image
        │   └── about2.jpeg                # Showroom interior image (Home & About)
        ├── services/
        │   └── bullionRates.js            # Live Varanasi gold/silver spot + historical rate fetcher
        ├── hooks/
        │   └── useVaranasiRates.js        # Auto-refreshing hook (60s polling + manual refresh)
        ├── components/
        │   ├── Navbar.jsx                 # Sticky navbar with active indicator & mobile/tablet drawer
        │   ├── Footer.jsx                 # "Why shop with us", quick links, contact & hours
        │   ├── LiveRatesWidget.jsx        # Docked desktop live rate drawer & mobile live rate card
        │   ├── JewelleryCard.jsx          # Equal-height rounded product card with Quick View trigger
        │   ├── JewelleryModal.jsx         # Quick-View lightbox with WhatsApp, Call & Directions CTAs
        │   ├── ReviewCard.jsx             # Customer testimonial card for marquee
        │   ├── ShowroomFaq.jsx            # Home page showroom FAQ accordion
        │   ├── LiningNumbers.jsx          # Renders digits inside serif headings in tabular sans-serif
        │   ├── WhatsAppWidget.jsx         # Floating WhatsApp chat widget
        │   ├── ScrollToTop.js             # Scrolls to top on route change
        │   ├── Seo.jsx                    # Per-page meta, Open Graph, geo & JSON-LD tags
        │   ├── rates/
        │   │   ├── PriceCalculator.jsx    # Interactive Gold (24K–14K) & Silver estimator + WhatsApp quote
        │   │   ├── PriceTrendChart.jsx    # Interactive 30D / 6M / 1Y Recharts area trend chart
        │   │   ├── RatesTables.jsx        # Comparison (Today/1D/1W/1M), Weight Matrix & Daily History
        │   │   └── BuyingGuideAndFaq.jsx  # Live bill formula, 24K–14K table, BIS HUID guide & FAQs
        │   └── ui/                        # Reusable UI primitives (button, dialog, input, sheet, etc.)
        └── pages/
            ├── HomePage.jsx
            ├── GalleryPage.jsx
            ├── RatesPage.jsx
            ├── AboutPage.jsx
            ├── ContactPage.jsx
            └── LocationPage.jsx
```

---

## Live Varanasi Bullion Rates

The Home Page widget ([`LiveRatesWidget.jsx`](frontend/src/components/LiveRatesWidget.jsx)) and the dedicated rates page ([`RatesPage.jsx`](frontend/src/pages/RatesPage.jsx)) fetch live market data directly in the browser via [`bullionRates.js`](frontend/src/services/bullionRates.js):
- **Live Spot Bullion:** `XAU` (Gold) and `XAG` (Silver) in USD per troy ounce from `api.gold-api.com`
- **Live Currency Conversion:** `USD/INR` exchange rate from `open.er-api.com`
- **Historical Daily & Long-Term Trend Data:** Dated INR bullion snapshots from `@fawazahmed0/currency-api` (via jsDelivr CDN)
- **Varanasi Market Calibration:** Applies India customs/duty & local Sarafa spread to estimate Varanasi counter rates across `24K`, `22K`, `18K`, `14K` Gold and `999` Silver, auto-refreshing every 60 seconds.

---

## Data Management

### Jewellery Items — `frontend/public/data/jewellery.json`

Add, edit, or remove products in `frontend/public/data/jewellery.json`:

```json
{
  "id": "j1",
  "name": "Royal Gold Necklace",
  "category": "Gold",
  "description": "Exquisite 22 karat gold necklace with traditional Varanasi craftsmanship.",
  "imageUrl": "https://example.com/image.jpg",
  "createdAt": "2025-04-12T00:00:00.000Z"
}
```

> Adding a new `category` value automatically adds a matching filter pill on the Gallery page.

### Customer Reviews — `frontend/public/data/reviews.json` & `localStorage`

- Base reviews live in `frontend/public/data/reviews.json`.
- Visitor-submitted reviews from the Contact page form are stored in `localStorage` (`userReviews`) and immediately appear in the homepage reviews marquee.

---

## Installation & Setup

### Prerequisites

- **Node.js 18+**
- **npm** or **Yarn**

### Run Locally

```bash
cd frontend
npm install
npm start
```

Opens at **http://localhost:3000** (you can also use `yarn install` and `yarn start`).

### Build for Production

```bash
cd frontend
npm run build
```

Outputs the optimized static bundle to `frontend/build/`.

---

## Quick Command Reference

| Action | Command |
|--------|---------|
| Install dependencies | `cd frontend && npm install` |
| Start development server | `cd frontend && npm start` |
| Build for production | `cd frontend && npm run build` |
| Run tests | `cd frontend && npm test` |

---

## Deployment

- **Vercel:** Deploy from `frontend/` (`vercel.json` includes SPA fallback rewrites).
- **Netlify / Static Hosts:** Set base directory to `frontend`, build command to `npm run build`, and publish directory to `frontend/build`.

---

## Contact

**Sheeshmahal Jewellers**  
Sheeshmahal Chauraha, Nati Imli, Near Rani Sati Mandir, Varanasi, Uttar Pradesh 221001  
Phone: +91 98395 55066

- [Instagram](https://www.instagram.com/sheeshmahal__jewellers)
- [Facebook](https://www.facebook.com/share/1AzM9fEE9j/)
- [WhatsApp](https://wa.me/919839555066)
- [Google Maps](https://www.google.com/maps/place/Sheeshmahal+Jewellers)

---

## License

Private — Sheeshmahal Jewellers. All rights reserved.

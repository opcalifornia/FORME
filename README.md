# FORME: Athletic Apparel

**MOVE BETTER. LIVE MORE.** Mobile-first storefront in a warm, light lifestyle look (per the FORME homepage design): Next.js (App Router) · TypeScript · Tailwind v4 · GSAP ScrollTrigger · Stripe Checkout · Vercel-ready.

## Run

```bash
npm install
cp .env.example .env.local   # add STRIPE_SECRET_KEY (test key) to enable checkout
npm run dev
```

Deploy: import the repo in Vercel and set `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`.

## Brand / logo

See [`brand/README.md`](brand/README.md). Drop the original logo in `brand/` and run `npm run logo -- brand/<file>.png`.
The nav F mark, footer lockup, favicon and OG image are all traced from that file, so the F is identical to the logo's.
Until then a plain "FORME" text label is shown.

## 360° spin viewer

`src/components/spin/SpinViewer.tsx`: one folder per product, 48 frames:

```
public/spins/<product-slug>/001.webp … 048.webp
```

```tsx
<SpinViewer folder="/spins/cap" frames={48} alt="Cap" mode="scroll" trigger={sectionRef} priority />
<SpinViewer folder="/spins/cap" frames={48} alt="Cap" mode="drag" />
```

- First frame is a server-rendered `<img>`: paints instantly, is the LCP element.
- Remaining frames load coarse-to-fine (every 8th, 4th, 2nd…) four at a time once the viewer is within a screen of the viewport, decoded off-thread with `createImageBitmap`; scrubbing uses the nearest loaded frame so it works from the first few requests.
- Canvas repaints only when the frame changes; DPR capped at 2.
- Floor reflection auto-aligns to the product's lowest pixel, so any render padding works.
- `prefers-reduced-motion`: scroll mode shows the static first frame and fetches nothing else; drag mode stays user-driven with no auto-rotate.

**Current frames are placeholders** (`npm run frames` regenerates them). Replace a folder with real renders (same names; transparent or black background, square, ~720–1000px, WebP q≈75) and nothing else changes. Different frame count? Set `frames` in `products.json`.

## Catalog & commerce

- `src/data/products.json`: name, price (cents), sizes, colors, images, spin folder. Prices are placeholders.
- Cart: React context + localStorage.
- `POST /api/checkout`: re-prices every line from the catalog server-side, creates a Stripe Checkout Session, returns its URL. `/success` (verifies the session, clears the bag) and `/cancel`.

## Site map

| Area | Routes |
| --- | --- |
| Home | `/` |
| New & Featured | `/new`, `/new-arrivals`, `/bestsellers` |
| Men / Women | `/men`, `/women` (landing) · `/men/all`, `/men/tops`, `/women/leggings` … (listing) |
| Accessories | `/accessories`, `/accessories/headwear` · `bags` · `socks` |
| Collections | `/collections`, `/collections/core` · `aero` · `sculpt` · `offduty` |
| Shop all & search | `/shop`, `/search?q=` |
| Product | `/product/<slug>` (`?color=` deep-links a colorway) |
| Bag & saved | `/bag`, `/wishlist`, `/success`, `/cancel` |
| Help | `/help`, `/help/order-status`, `/help/shipping`, `/help/returns`, `/help/size-guide`, `/help/faq`, `/contact`, `/about` |

Navigation (mega menu, mobile drill-down, footer) is generated from `src/lib/nav.ts`; the catalog taxonomy,
collections and sort orders live in `src/lib/products.ts`. Listing pages share one component
(`src/components/plp/ProductListing.tsx`): multi-select filters with live counts, sort, removable chips,
mobile Filter & Sort drawer, all mirrored in the URL and server-rendered.

## Shareable demo (Claude artifact)

`demo/template.html` is a self-contained, clickable copy of the store (hash-routed views, same catalog and
imagery) for sharing as a Claude artifact. Rebuild it with `python3 scripts/build-demo.py` (output: `demo/dist/`).
Checkout in the demo only shows a note; real payments run on the deployed Next.js site.

## Shopper features

Patterns drawn from premium athletic retailers (Lululemon, Gymshark, Alo, Vuori and others), all built in, with no third-party services:

- **Announcement bar**: free-shipping threshold, returns, secure checkout (`src/components/AnnouncementBar.tsx`).
- **Free-shipping progress** in the bag; the threshold is enforced in Stripe Checkout shipping options.
- **Size guide + Find My Size**: measurement charts (in/cm) and a recommendation from one measurement + fit preference; picking it selects the size.
- **Fabric & fit spec sheet** on every product (fabric, feel, weight, stretch, fit, support, squat-proof, activities, composition, care).
- **Complete the look**: the pieces a product is styled with, sizes per piece, one "add all" button.
- **Wishlist** (heart on every card + `/wishlist`) and **recently viewed**, stored on the device.
- **Quick add** from product grids, **color swatches** on cards.
- **Shop by activity** (Train / Run / Yoga / Everyday) filter and home tiles.

## Placeholders to replace

| What | Where |
| --- | --- |
| Logo | `brand/` → `npm run logo` |
| Spin frames | `public/spins/<slug>/` |
| Fabric macro shots | `public/images/detail-mesh.webp`, `detail-knit.webp` |
| Homepage lifestyle photos (hero, 4 category tiles, banner, community strip) | `public/images/lifestyle/*.webp`: currently cut from the homepage design mockup (low resolution, text painted out); replace with full-size originals, same names |
| Newsletter destination | `NEWSLETTER_WEBHOOK_URL` (any endpoint taking JSON `{ email }`; until set, the form says signups open soon) |
| Social links in the footer | `NEXT_PUBLIC_INSTAGRAM_URL`, `…_TIKTOK_URL`, `…_YOUTUBE_URL`, `…_PINTEREST_URL` (icons show only when set) |
| Size charts (measurements) | `src/lib/sizing.ts` |
| Shipping rates / free threshold / return window | `src/lib/products.ts` (`SHIPPING`, `FREE_SHIPPING_THRESHOLD`, `RETURN_DAYS`) |
| Catalog: names, prices, fabric, fit notes, care, pairings | `src/data/products.json` |
| Merchandising: `badges` (Just In / Bestseller), `rank`, `releasedAt`, `featured` | `src/data/products.json` |
| Product photos (front/back per colorway) | `public/products/<slug>/<color>-front.webp`, `-back.webp` (`npm run frames` regenerates placeholders) |
| Policy copy: dispatch cut-off, Canada duties, socks final sale, refund timing | `src/app/help/*` (confirm before launch) |

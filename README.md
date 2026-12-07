# Cognident Clinic — Website Clone (Next.js 14 + TypeScript)

A faithful, audit-driven rebuild of **https://cognident.in/** (Cognident Psychiatry & Dental
Clinic, Madhapur, Hyderabad). Every page, text, image, colour token, link and interaction in
this codebase was captured from the live site and stored in `content.site.json` — the single
source of truth the app renders from. See **AUDIT.md** for the full evidence mapping.

## ⚠️ Authorization note (read before deploying)

All text, images, logos and branding in this repository belong to **Cognident Psychiatry and
Dental Clinic**. This rebuild is provided on the assumption you are rebuilding the site on the
clinic's behalf or with their permission (the user of this code base requested the duplicate).
Before any public deployment you must confirm written permission to reuse the clinic's content
and — specifically — the **patient before/after photographs** (Smile Stories, Gallery, Awards),
which show identifiable patients and require explicit consent for republication. Do not
publish this clone publicly without that consent.

## Run it in VS Code

Requirements: Node.js 18+ (tested on Node 24).

```bash
npm install        # install dependencies
npm run dev        # dev server → http://localhost:3000
```

Production:

```bash
npm run build      # type-checks + prerenders all pages (fully static output)
npm start          # serve the production build
```

Open the folder in VS Code and run the commands from the integrated terminal (or use the
built-in npm script tasks). No environment variables are required.

## What's inside

| Area | Details |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18, TypeScript strict |
| Styling | Plain CSS in `src/app/globals.css` using the original site's exact design tokens (see AUDIT.md) |
| Content | `content.site.json` — 227 scraped pages distilled into structured sections |
| Assets | `public/wp-content/...` mirrors the original upload paths exactly (227 files, 72 MB), plus local webfonts and the clinic tour video |
| Routes | 90 routes: home, about, both service hubs + 32 service sub-pages, 10 treatment pages, smile-stories, gallery, awards, contact, 2 doctor profiles, 2 blog hubs, 4 category pages, 38 blog posts, WooCommerce placeholders (shop/cart/checkout/my-account) |
| APIs | `GET /api/v1/{doctors,services,faqs,blogs}` + `POST /api/v1/appointments` (writes `data/appointments.log`) |
| SEO | Exact per-page titles/descriptions/canonicals from Yoast, `sitemap.xml` (`src/app/sitemap.ts`), `robots.txt` |
| Interactions | FAQ accordion, animated stat counters (15+, 10,000+, 5,000+, 99%), gallery lightbox with keyboard nav, sticky header, mobile hamburger at 1024px, Book Appointment modal (replica of Elementor popup 522: Name / Contact number / Mail ID / Expected Date / Submit), WhatsApp float button (wa.me/919000112181) |

## Project layout

```
cognident-clone/
├── content.site.json        ← audited content DB (single source of truth)
├── public/
│   ├── wp-content/...      ← all images at their original paths
│   ├── fonts/              ← Public Sans, Mulish, Solway (self-hosted woff2)
│   ├── media/              ← clinic tour video (from CloudFront)
│   ├── robots.txt
│   └── favicon.ico
├── src/
│   ├── app/                ← App Router pages (90 route files) + api/v1/* + sitemap
│   ├── components/         ← Header, Footer, BookingModal, PostView, Interactive, ...
│   └── lib/site.ts         ← typed data access over content.site.json
└── AUDIT.md                ← evidence mapping (page → source URL → what was captured)
```

## Behaviour notes (audited, not guessed)

- The original "Book An Appointment" button in the **header/hero/CTA** is a `tel:+919000112181`
  link (dials the phone). The **service-card "Book Appointment / Book Now" buttons** open the
  Elementor popup (form) instead. Both behaviours are replicated.
- Counters animate to 15+, 10,000+, 5,000+, 99% over 2000 ms (Elementor counter widget).
- The homepage section order is: hero → About + counters → Dental services → Psychiatry
  services → FAQs → "Need More Help or Information?" → "Words from Our Patients" → footer.
- Two images referenced by the live site (`Daily-Group-Therapy-image.jpg`,
  `Parental-Counselling-image.jpg`) are 404 on the original server — left as-is, site-accurate.

## Data regeneration (optional)

The audit tooling that produced `content.site.json` lives in `/home/z/my-project/scripts/`
in the build environment (scrape → digest → build-db → generate-routes). It is not needed to
run the app.

## Troubleshooting

- **Port in use** — `next start` defaults to 3000; run `npm start -- -p 3001`.
- **Fonts 404** — ensure `public/fonts/fonts.css` + woff2 files exist; the CSS `@import`s them.
- **Image 404s** — check the path matches `public/wp-content/uploads/<date>/<file>` exactly
  (paths are verbatim from the original site).

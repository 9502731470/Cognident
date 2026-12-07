# AUDIT.md — Evidence mapping for the Cognident clone

Method: every URL below was fetched live (curl, Chrome UA) on the audit date; the HTML was
parsed with BeautifulSoup and distilled into `content.site.json`. **No text, image, colour or
link in the codebase was invented** — each one traces to a captured source below.

## 1. Route inventory

Source: `https://cognident.in/sitemap_index.xml` (Yoast) → post/page/category/tag/author
sub-sitemaps → **227 URLs**, all fetched (0 failures). Implemented routes:

| Route(s) | Count | Source page (captured HTML) |
| --- | --- | --- |
| `/` | 1 | `https://cognident.in/` |
| `/about-us`, `/contact-us`, `/gallery`, `/smile-stories`, `/awards-and-achievements`, `/shop`, `/cart`, `/checkout`, `/my-account` | 9 | same slugs on cognident.in |
| `/dental-services`, `/psychiatry-services` | 2 | hub pages |
| `/dental-services-*` (13), `/psychiatry-services-*` (9) | 22 | service sub-pages |
| `/ceramic-veneers`, `/teeth-whitening`, `/scaling-polishing`, `/gummy-smile-correction`, `/gingival-depigmentation`, `/lanap-…`, `/laser-flap-surgery`, `/lllt-for-oral-ulcers`, `/daily-group-therapy`, `/parental-counselling-guidance` | 10 | treatment pages |
| `/dr-harshitha-garapati`, `/dr-siva-anoop-yella` | 2 | doctor profiles |
| `/lets-talk-mental-health-psychiatry`, `/smile-secrets-by-dr-harshitha` + `/blogs/category/*` (4) | 6 | blog hubs/categories |
| `/blogs/<38 slugs>` | 38 | blog posts |
| **Total** | **90 routes** | |

## 2. Global templates

| Element | Source (captured) | Notes |
| --- | --- | --- |
| Top contact bar | header template on every page | `+91-9000112181`, `info.cognident@gmail.com`, `Madhapur, Hyderabad` → maps link `https://maps.app.goo.gl/ZamWqbyNUbeYnKJ19`; FB/IG/YT icons |
| Nav menu | `ekit-nav-menu` widget | Home / About Us / Services (Dental, Psychiatry) / Smile Stories / Awards & Achievements / Gallery / Blogs (Let's Talk Mental Health – Psychiatry, Smile Secrets By Dr.Harshitha) / Contact Us |
| Footer quick links | footer template | exact 7 links incl. both blog category labels |
| Footer contact | footer template | full address: "Cognident, 5th Floor, Krishna Towers, 100 Feet Rd, beside Cliff Cafe, Madhapur, Hyderabad, Telangana 500081" |
| Copyright | footer template | "© 2026 Cognident-Psychiatry and Dental Clinic. All Rights Reserved." + "Powered By" WhiteCoats logo |
| WhatsApp button | Joinchat plugin div | `data-settings: telephone 919000112181, whatsapp_web, right side` → replicated as wa.me link |

## 3. Design tokens (from `post-7.css`, `.elementor-kit-7`)

| Token | Value | File |
| --- | --- | --- |
| `--e-global-color-primary` | `#14505A` | wp-content/uploads/elementor/css/post-7.css |
| `--e-global-color-secondary` | `#CD864D` | post-7.css |
| `--e-global-color-text` | `#1E1E1E` | post-7.css |
| `--e-global-color-accent` | `#2C626A` | post-7.css |
| Named colors | `#FFFFFF`, `#A3BABE`, `#ADBFD6`, `#F6B06E`, `#EDD0BA` | post-7.css |
| Base typography | Public Sans 16px/400/1.6 | post-7.css |
| Headings | Public Sans 41px/600/1.1 (h1), 30px/600/1.2 (h2) | post-7.css |
| Extra fonts | Mulish, Solway (Google Fonts, self-hosted woff2 in `public/fonts/`) | fonts.googleapis.com CSS captured |

## 4. Key behaviours (corrected vs. the draft prompt's assumptions)

| Behaviour | Evidence | Implementation |
| --- | --- | --- |
| Header/hero "Book An Appointment" dials the phone | `href="tel:+919000112181"` in captured HTML | `tel:` links (Header, hero, CTA) |
| Service card "Book Appointment/Book Now" opens a **form popup**, not tel: | `href="#elementor-action:action:popup:open…"` (popup id **522**); popup markup captured at end of every page: fields **Name, Contact number, Mail ID, Expected Date** + Submit | `BookingModal` component, `BookButton` |
| Counters | `data-to-value="15" / "10000" / "5000" / "99"`, `data-duration="2000"`, delimiter "," | `Counter` (IntersectionObserver + rAF) |
| FAQ accordion | elementskit accordion widget, 5 Q&A pairs, first item open | `Accordion` (first open) |
| Gallery lightbox | `data-elementor-open-lightbox="yes"`, slideshow id 342a5702, 3 cols / 4:3 / gap 35 / 2 cols tablet / 1 col mobile | `GalleryLightbox` + `.gallery-grid` CSS |
| Mobile menu breakpoint | Elementor default 1024px | `@media (max-width: 1024px)` |
| Contact page form | fields Name / Phone Number / Email / Message + Submit (form id in HTML) | `ContactForm` → POST `/api/v1/appointments` |
| Timings | "Mon – Sat: 10:00 AM – 08:00 PM Sun: 10:00 AM – 06:00 PM" (contact page icon list) | rendered from site.json |
| Gallery video | CloudFront mp4 (clinic tour) | downloaded to `public/media/`, `<video controls>` |

## 5. Content sources by page

- **Home** (Elementor post 58): hero title "Advanced Psychiatry & Dental Care", subtitle
  "Expert mental health and dental treatments for healthy, confident living.", About paragraph
  (verbatim, 118 words), stats, 3+3 service cards with verbatim texts + images, 5 FAQs
  (verbatim Q&A), CTA, testimonial text.
- **About Us**: both doctor cards (images + bios + "Know More"), "Foundation of Our Approach"
  (Vision / Mission / Philosophy), counters.
- **Dental/Psychiatry hubs**: all 20 + 12 cards (image/alt, title, blurb, "Book Now" popup
  link, "Know More" href).
- **Service sub-pages** (32): full section sequences (H1s like "Best Dental Implant Clinic in
  Madhapur", procedure steps, FAQ text) — see `content.site.json` → `servicePages` /
  `treatmentPages`.
- **Doctor profiles**: complete CVs parsed from the `html.default` widgets (58 blocks for
  Dr. Siva incl. qualifications, 15 expertise bullets, experience, memberships; 57 blocks for
  Dr. Harshitha incl. MDS/BDS, gold medal, 15 expertise bullets, 5 publications, 4 awards).
- **Smile Stories**: H1 + top image/link cards + 30-slide carousel (image + verbatim caption
  per slide).
- **Gallery**: 8 images, lightbox + clinic tour video.
- **Awards**: H1 + 22 award images + intro paragraph.
- **Blogs**: 38 posts with featured images, "Medically reviewed by Dr. Harshitha Garapati"
  reviewer chips, dates (e.g. "August 25, 2026 12:01 pm"), and full article bodies
  (h2/h3/p/ul/img) — both Elementor-template posts and classic-editor posts.
- **SEO**: per-page `<title>`, meta description, canonical, OG tags captured verbatim from
  Yoast output for all 90 routes; robots.txt mirrors the original allow-all + sitemap line;
  favicon is the original 32×32 logo PNG.

## 6. Known site-accurate gaps

1. `Daily-Group-Therapy-image.jpg` and `Parental-Counselling-image.jpg` return **404 on the
   original server** — the live site itself shows broken images there; the clone reproduces
   the same references.
2. Two psychiatry hub cards ("Sexual Disorder Treatment" has no blurb on the original;
   "ADHD & Behavioral Issues" and "Geriatric Neuropsychiatry" have empty "Know More" hrefs)
   — reproduced exactly as captured.
3. WooCommerce pages (shop/cart/checkout/my-account) exist as routes; the original shop page
   states "coming soon" — placeholder text only, no invented products or prices.
4. No pricing/consultation-fee data exists anywhere on the original site; none was invented.

## 7. Regeneration provenance

`content.site.json` was produced by `scripts/build-db.py` from `audit/pages/*.html`
(227 files). The route files under `src/app/**/page.tsx` were generated by
`scripts/generate-routes.js` + `generate-posts.js` from that JSON, then hand-tuned
(page.tsx for home, PostView, PageRenderer).

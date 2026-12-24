# Avon Food Lab — website

Marketing and lead-generation website for **Avon Food Lab Private Limited** (NABL-accredited
food, water, nutraceutical and cosmetic testing laboratory, Lawrence Road Industrial Area,
New Delhi).

- **Brand line:** Avon Food Lab
- **Tagline:** Testing you can build on.
- **Primary CTA:** Get a Quote in 2 Hours

Built with **Next.js 16 (App Router) + React 19 + TypeScript**, exported as a fully static
site (`output: "export"`) and deployed to **GitHub Pages** by GitHub Actions.

---

## 1. Quick start

Requirements: Node.js 20.9 or newer (built and tested on Node 26) and npm.

```bash
npm install
npm run dev        # http://localhost:3000 — local development
npm run lint       # ESLint
npm run build      # static export into ./out
npm start          # preview the exported site from ./out (no dependencies)
```

`npm start` / `npm run preview` runs `scripts/preview.mjs`, a small static server that mimics
GitHub Pages: it serves `out/` under the same `basePath` the site was built with (detected
from `out/index.html`, or read from `NEXT_PUBLIC_BASE_PATH`) and returns `404.html` for
missing paths. Pass `PORT=4173` to change the port.

### Why `next start` is not used

The site is a static export, so there is no Node server in production. `npm start` maps to
the preview server above instead.

---

## 2. Environment variables

All variables are optional and read at **build time** (they are inlined into the static
files). Put them in `.env.local` for local builds, or in the workflow / repository
**Settings → Secrets and variables → Actions → Variables** for deployments.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Sub-path the site is hosted under. GitHub project Pages needs `/avon.lab.pvt.ltd`. Use empty for a custom domain or user/organisation Pages site. |
| `NEXT_PUBLIC_SITE_URL` | `https://abhanukaushik-ctrlq.github.io/avon.lab.pvt.ltd` | Public origin + base path. Used for canonical URLs, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. No trailing slash. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | *(empty)* | URL that accepts the enquiry as JSON `POST`. When empty, forms fall back to the visitor's email app + WhatsApp (see §3). |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `911145202222` | WhatsApp number in international format, digits only (no `+`). See §7 — verify before launch. |
| `NEXT_PUBLIC_GA_ID` | `G-6L3XG4ZRCS` | GA4 measurement ID. Loads only after the visitor accepts analytics cookies. Set to `off` to disable analytics. |

Example local build that matches the GitHub Pages URL:

```bash
NEXT_PUBLIC_BASE_PATH=/avon.lab.pvt.ltd \
NEXT_PUBLIC_SITE_URL=https://abhanukaushik-ctrlq.github.io/avon.lab.pvt.ltd \
npm run build && npm start
```

> **Moving to a custom domain (e.g. `https://avonfoodlab.com`)** — build with
> `NEXT_PUBLIC_BASE_PATH=""` and `NEXT_PUBLIC_SITE_URL=https://avonfoodlab.com`, add the
> domain in GitHub Pages settings, and update the two values in
> `.github/workflows/deploy.yml`. Nothing else needs to change: every internal link,
> asset, canonical URL and sitemap entry is generated from these two values.

---

## 3. How the quote and enquiry forms work

Both the quote form (`/quote/`) and the short enquiry forms (contact, partner, referral)
call `submitEnquiry()` in `lib/forms.ts`, which has two modes.

### A. With `NEXT_PUBLIC_FORM_ENDPOINT` set (recommended for production)

The form sends a JSON `POST`:

```http
POST <NEXT_PUBLIC_FORM_ENDPOINT>
Content-Type: application/json
Accept: application/json

{ "Full name": "…", "Company name": "…", "Phone / WhatsApp": "…", "Email": "…",
  "…": "…", "_subject": "Quote request — FSSAI Compliance Starter Pack — Acme Foods" }
```

Any `2xx` response is treated as success and the visitor is routed to `/thank-you/`.
Anything else shows an inline error asking them to email or call instead.

The endpoint must be publicly reachable over HTTPS and allow cross-origin requests from
the site's origin (CORS, with `Content-Type: application/json` accepted). Ready-made
options that work without any backend:

- [Formspree](https://formspree.io) — `https://formspree.io/f/<your-form-id>`
- [Web3Forms](https://web3forms.com), [Getform](https://getform.io),
  [Basin](https://usebasin.com) and similar form backends
- Your own CRM / Zapier / Make / Google Apps Script webhook

Test the endpoint from a terminal before wiring it in:

```bash
curl -i -X POST "$NEXT_PUBLIC_FORM_ENDPOINT" \
  -H "Content-Type: application/json" -H "Accept: application/json" \
  -d '{"Full name":"Test","Email":"test@example.com","_subject":"Website form test"}'
```

Set it on GitHub: **Settings → Secrets and variables → Actions → Variables →
New repository variable** named `NEXT_PUBLIC_FORM_ENDPOINT`, then re-run the deploy
workflow (or push to `main`).

### B. Without an endpoint (default — zero-backend fallback)

1. The enquiry is saved in the visitor's `sessionStorage` under `avon:last-lead` (never
   sent to a server by us).
2. The visitor's email app opens with a prefilled message to `marketing@avonfoodlab.com`
   (quote, partner, referral) or `info@avonfoodlab.com` (contact).
3. The visitor lands on `/thank-you/`, where a **One more step** panel offers the same
   message prefilled for WhatsApp or webmail. Nothing is stored on the website's side —
   the visitor must press send in their email app or WhatsApp.

Short enquiry forms show an inline success panel with the same WhatsApp / email buttons
instead of navigating away.

> **Important:** in fallback mode, a submission only reaches you when the visitor
> completes the send in their email app or WhatsApp. Configure `NEXT_PUBLIC_FORM_ENDPOINT`
> to capture leads automatically.

---

## 4. What is on the site

| Route | Page |
| --- | --- |
| `/` | Home — hero, stats, 8 services, why Avon, packs teaser, process, audiences, reviews, FAQ, CTA |
| `/services/` | Services hub |
| `/services/[slug]/` | 8 service pages: food, water, nutraceutical & AYUSH, milk & dairy, cosmetics & herbal, shelf-life studies, export & regulatory, training & technical support |
| `/compliance-packs/` | 6 fixed-scope packs and retainers |
| `/accreditations/` | NABL accreditation card, scope summary, recognitions, quality approach |
| `/about/` | Company story, capabilities, leadership, quality policy |
| `/contact/` | Contact cards, Google Map, enquiry form |
| `/quote/` | Quote / RFQ form (prefills from `?pack=` and `?service=`) |
| `/thank-you/` | Post-submit confirmation (`noindex`) |
| `/partners/` | Consultant partnership programme + enquiry form |
| `/referral/` | Referral programme + referral form |
| `/resources/` | Resources hub with category filter and the Sample Submission Checklist lead magnet |
| `/resources/[slug]/` | 12 practical guides |
| `/resources/faq/` | Full FAQ, grouped by topic |
| `/resources/sample-submission-checklist/` | One-page printable checklist (Print / Save as PDF button) |
| `/privacy-policy/`, `/terms/`, `/refund-cancellation/`, `/disclaimer/` | Legal pages |
| `404.html` | Custom not-found page |
| `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`, `og-image.png` | Generated static files |

Cross-cutting features:

- **SEO:** per-page `title` / `description` / canonical / Open Graph / Twitter tags;
  `Organization`, `WebSite`, `BreadcrumbList`, `Service`, `FAQPage` and `Article` JSON-LD;
  sitemap; `thank-you` excluded from indexing and from the sitemap.
- **Analytics with consent:** GA4 loads only after “Accept” on the cookie banner
  (`localStorage` key `avon-cookie-consent`). Events: `cta_click` (any element with
  `data-cta`), `form_start`, `generate_lead`, `contact_submit`, `partner_submit`,
  `referral_submit`.
- **Mobile:** sticky bottom bar with Call / WhatsApp / Get Quote below 900 px; full-screen
  mobile menu; tap-friendly targets.
- **Print:** the checklist page prints as a clean single-page form (`@media print`).
- **Accessibility:** skip link, landmarks, labelled form fields with inline errors and
  `aria-invalid`, keyboard-accessible menus and accordions, visible focus rings,
  reduced-motion support.
- **No third-party tracking pixels, no stock photos, no invented testimonials or client
  logos.** The Certificate of Analysis on the home page is explicitly marked
  *Illustrative*.

### Where to edit content

| File | Contains |
| --- | --- |
| `lib/site.ts` | Legal name, CIN, GSTIN, address, phone, emails, hours, Google rating, NABL details, navigation, footer links, env defaults |
| `lib/services.ts` | The 8 services: titles, intro, test groups, audience chips, deliverables, turnaround, FAQs, category pack mapping |
| `lib/packs.ts` | The 6 compliance packs / retainers and their FAQs |
| `lib/articles.ts` | The 12 guides (sections, takeaways, category, read time) and their order |
| `lib/faqs.ts` | FAQ hub groups |
| `lib/seo.ts` | Metadata helper and JSON-LD builders |
| `app/styles/*.css` | Design system (imported by `app/globals.css`) |
| `components/` | Header, Footer, forms, ReportCard, CTA band, cookie consent, etc. |
| `app/**/page.tsx` | Page compositions |

All content is plain TypeScript data — no CMS or database. Add a new service by adding an
entry to `SERVICES` in `lib/services.ts` and an icon mapping for its slug in
`SERVICE_ICONS` (`components/Icon.tsx`); its hub card, footer link, mega menu entry,
sitemap entry and detail page are generated automatically from that list.

---

## 5. Project structure

```
app/
  layout.tsx, page.tsx          Root layout, fonts, home page
  globals.css                   Imports app/styles/*
  styles/                       base, chrome, home, pages, resources, forms, responsive, print
  <route>/page.tsx              Static pages (see table above)
  sitemap.ts, robots.ts, manifest.ts
  icon.svg, not-found.tsx
components/                     Header, Footer, QuoteForm, EnquiryForm, ReportCard, …
lib/                            Site data, content, SEO, forms, tracking
public/                         og-image.png / .svg
scripts/preview.mjs             Local preview server for out/
.github/workflows/deploy.yml    Build + deploy to GitHub Pages
next.config.ts                  output: "export", trailingSlash, basePath
```

---

## 6. Deployment (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` builds the site on every push to `main` and
deploys `out/` with GitHub's official Pages actions. It adds `out/.nojekyll` so the
`_next/` folder is served.

One-time setup:

1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Optional: add repository **Variables** (see §2) — at minimum `NEXT_PUBLIC_FORM_ENDPOINT`
   once you have one.
3. Push to `main` (or run the workflow manually from the Actions tab).

The workflow currently builds with:

```yaml
NEXT_PUBLIC_BASE_PATH: /avon.lab.pvt.ltd
NEXT_PUBLIC_SITE_URL: https://abhanukaushik-ctrlq.github.io/avon.lab.pvt.ltd
```

Change those two lines if the repository is renamed or moved to a custom domain.

---

## 7. Verify before publishing (and keep on file)

The content was drafted from the supplied brief and public company data. Everything below
must be confirmed by Avon Food Lab before the site is shared publicly, and reviewed again
whenever it changes. Items marked **⚠ verify** are plausible but unconfirmed, or
time-sensitive.

- [ ] **NABL accreditation** — certificate number **TC-11151**, standard
      **ISO/IEC 17025:2017**, and current validity. Confirm the laboratory name and address
      on the certificate match the website exactly. Link or mention the NABL portal
      (`https://www.nabl-india.org/`) is used instead of hosting a certificate PDF; add a
      PDF only if the current certificate is supplied and approved for publication.
- [ ] **Scope wording** — the site deliberately does not list parameter counts or claim
      that every test on every service page is accredited. It says accreditation applies to
      the scope in the current certificate and scope annexure. Read each service page and
      confirm the “as per current scope” position is how you want it stated.
- [ ] **Other recognitions** (Accreditations page) — FSSAI, EIC, APEDA, AGMARK, BIS and
      AYUSH recognitions. Confirm current approval status for each and keep proof copies on
      file. Remove any that are not current.
- [ ] **“NABL-accredited testing laboratory”** descriptor used site-wide — confirm this is
      acceptable for all categories shown, given the scope wording above.
- [ ] **Google rating** — “4.0★ · 125 reviews · as of December 2026” (home stats, hero,
      proof section). Re-check the profile; ratings change and the “as of” date should be
      refreshed before long.
- [ ] **Directors / leadership** (About page) — Sushil Kumar Saxena (Managing Director),
      Sunil Kumar Kochar, Anil Kumar, Parveen Kumar. Confirm names, spellings and current
      roles against the latest MCA records before publishing.
- [ ] **Corporate details** — CIN `U24100DL2011PTC219942`, incorporation date 27 May 2011,
      ROC Delhi, GSTIN `07AAJCA5637P1Z3`. These appear in the footer, About page and
      Privacy Policy; confirm against the certificate of incorporation and GST certificate.
- [ ] **Quality policy quote** (About page) — attributed to management; confirm the wording
      is the approved policy text.
- [ ] **Turnaround & response promises** — “reply within 2 business hours (Mon–Sat, 9 AM–7
      PM)”, “Get a Quote in 2 Hours”, “2 hrs target quote response”, “4–7 working days”
      (typical reports). Confirm the team can consistently meet these; they are central
      to the site's calls to action.
- [ ] **WhatsApp number** — `NEXT_PUBLIC_WHATSAPP_NUMBER` defaults to `911145202222`,
      which is the published landline. If that number is not active on WhatsApp Business,
      set the real number as a build variable **before launch**, otherwise every
      WhatsApp button will fail.
- [ ] **Email addresses** — `info@avonfoodlab.com` and `marketing@avonfoodlab.com` are
      monitored, and the quote form notifications (endpoint) reach the right inbox.
- [ ] **Form delivery** — set `NEXT_PUBLIC_FORM_ENDPOINT`, submit a live test enquiry from
      the deployed site, and confirm it arrives. Without it, forms rely on the visitor's
      email app / WhatsApp (§3).
- [ ] **GA4** — measurement ID `G-6L3XG4ZRCS` is the property you want. Verify a test
      submission fires `generate_lead` after accepting cookies. Consider marking
      `contact_submit`, `partner_submit`, `referral_submit` and `generate_lead` as key
      events in GA4. Use a consent mode/banner review if your legal adviser requires
      different wording.
- [ ] **Legal pages** — Privacy Policy, Terms, Refund & Cancellation and Disclaimer are
      sensible starting drafts, not legal advice. Have them reviewed by the company's
      counsel; in particular the refund/cancellation terms, liability limits and the
      grievance/contact details, and fill in any registration details your adviser needs.
- [ ] **Sample submission checklist** — confirm the guidance matches your sample
      reception SOP (quantities, cold chain, labelling) before promoting it.
- [ ] **Content accuracy** — have the technical team read the 12 guides, the FAQs and the
      service pages. They are written as general guidance, not regulatory advice, and say
      so; check nothing contradicts your current methods or policies.
- [ ] **Illustrative COA** — the certificate preview on the home page is labelled
      *Illustrative* and uses sample values. Replace it only with a real report if client
      data is fully anonymised and approved; otherwise keep the label.
- [ ] **Old website** — the previous site at the earlier repository is not touched by this
      project. If you are replacing it, decide where the old URLs should redirect or
      whether old pages should be removed from GitHub Pages.

### Truthfulness notes (built into the site)

- No fabricated testimonials, client names, logos, awards, parameter counts or case
  studies. The only third-party rating shown is the Google rating with its date.
- No PDF certificate, scope or brochure downloads are offered because no verified files
  exist in this repository. Buttons either open email/WhatsApp or scroll to on-page
  content (the checklist is printable from the page itself).
- Pack prices are “on request”, with “Final scope, pricing and turnaround are agreed in
  your written proposal” stated on the page.
- Test lists are described as typical starting points, with the written quote confirming
  the exact parameters.

---

## 8. Notes for maintainers

- **Next.js 16 static export:** `useSearchParams()` must be inside a `<Suspense>` boundary
  (see `components/QuoteForm.tsx`); `sitemap.ts`, `robots.ts` and `manifest.ts` export
  `dynamic = "force-static"`.
- **basePath:** use `<Link href="/path/">` as normal — Next.js prefixes the base path.
  Only untouched `<a>`/`<img>` URLs written by hand need `${BASE_PATH}` (e.g. the sitemap
  link in `Footer.tsx` and `manifest.ts`). Trailing slashes are required on every route.
- **Fonts:** Fraunces (display, roman + italic) and Inter (body) via `next/font/google` —
  the build machine needs network access to Google Fonts (GitHub-hosted runners do).
- **Adding analytics events:** put `data-cta="some_name"` on any link or button; the
  global listener in `CookieConsent.tsx` sends `cta_click`.
- **OG image:** `public/og-image.png` (1200×630) is generated from `public/og-image.svg`.
  If you edit the SVG, re-export a PNG with the same name so social previews stay in sync.
- **No dependencies beyond Next.js and React** at runtime; fonts and assets are
  self-hosted after build except the lazy Google Map iframe on `/contact/`.

---

© 2026 Avon Food Lab Private Limited. All rights reserved.

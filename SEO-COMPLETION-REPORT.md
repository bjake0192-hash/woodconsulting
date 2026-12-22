# Riskwood — SEO Website Improvement Project

## Completion Report (§22)

**Site:** https://riskwood.co.uk
**Date:** 22 December 2026
**Stack:** Next.js 16.2.9 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 — deployed to Cloudflare Pages via `@cloudflare/next-on-pages`.
**Scope:** The full 23-section "Riskwood Complete SEO Website Improvement & Implementation Project" brief, delivered in the six phases defined in §20.

> Every item marked as completed below has been implemented and verified against a **production build** (`next build` + `next start`). Items that could not be completed, or that depend on information only Riskwood can supply, are listed explicitly in §11–§14 rather than reported as done.

---

## 1. Executive summary

The site was retained and extended rather than rebuilt. Existing branding, visual style, navigation and functionality were preserved; the work added unique per-page metadata, 19 new commercial/industry landing pages, structured data, analytics, an enquiry pipeline, and a dynamic sitemap/robots — all verified on a production build.

Verified end-state:

| Check | Result |
|---|---|
| Production build | ✅ Green, 48 routes compiled |
| Sitemap URLs | 35 (all return 200) |
| Unique titles / descriptions / canonicals | ✅ 35 / 35 / 35 — no duplicates |
| Legacy duplicate pages | ✅ 3 × 308 permanent redirect |
| Internal links crawled | ✅ 50 targets, 0 broken |
| Structured data (JSON-LD) | ✅ Organization, WebSite, Service, BreadcrumbList, BlogPosting |
| Enquiry API (valid / invalid POST) | ✅ 503 "not configured" / 400 validation |
| robots.txt | ✅ Served, disallows `/legal/`, references sitemap |
| GA4 duplication | ✅ None — no pre-existing tracking found |
| Hero image payload | ✅ ~8.0 MB → ~470 KB (WebP) |

---

## 2. Pages reviewed, created and improved

### 2.1 Existing pages reviewed and improved

| Page | URL | What changed |
|---|---|---|
| Homepage | `/` | Rewritten (Phase 5): trust indicators, service cards with real links, "How it works", real £20/month managed-accreditations callout, corrected FAQ, final CTA. Invented timeline removed. |
| About | `/about` | Reviewed; unique metadata added via route `layout.tsx`. |
| Accreditations | `/accreditations` | Reviewed; unique metadata added via route `layout.tsx`. |
| Assessment calculator | `/calculator` | Rewritten (Phase 5) into a 6-question needs-assessment + contact capture. |
| Success stories | `/company/success-stories` | Rewritten to describe **benefit themes** ("Winning Larger Contracts", etc.) rather than fabricated named testimonials. |
| Contact | `/contact` | Reviewed; conversion tracking + metadata added. |
| Industries (index) | `/industries` | Reviewed; unique metadata added. |
| Resources / news index | `/news` | Reviewed; unique metadata added. |
| Cyber Essentials | `/solutions/cyber-essentials` | Reviewed; unique metadata + SEO content. |
| Legal (3 pages) | `/legal/cookie-policy`, `/legal/privacy-policy`, `/legal/terms-of-service` | Metadata added; excluded from index via robots. |
| Blog article | `/news/the-importance-of-iso-9001` | Reviewed; BlogPosting structured data added. |

### 2.2 New commercial service pages created (13)

| Page | URL |
|---|---|
| ISO 9001 Consultants | `/iso-9001-consultants` |
| ISO 27001 Consultants | `/iso-27001-consultants` |
| ISO 14001 Consultants | `/iso-14001-consultants` |
| ISO 45001 Consultants | `/iso-45001-consultants` |
| CHAS Accreditation | `/chas-accreditation` |
| SafeContractor Accreditation | `/safecontractor-accreditation` |
| Constructionline Accreditation | `/constructionline-accreditation` |
| Constructionline Gold | `/constructionline-gold` |
| Managed Accreditations | `/managed-accreditations` |
| ISO Internal Audits | `/iso-internal-audits` |
| Compliance Gap Analysis | `/compliance-gap-analysis` |
| Compliance Documentation | `/compliance-documentation` |
| Ongoing Compliance Support | `/ongoing-compliance-support` |

All render through a single reusable server component, [ServicePage.tsx](file:///Users/jake/Downloads/woodconsulting/src/components/ServicePage.tsx), so content, breadcrumbs and structured data stay consistent.

### 2.3 New industry pages created (6)

| Page | URL |
|---|---|
| Construction | `/iso-certification-construction` |
| Electrical Contractors | `/iso-certification-electrical-contractors` |
| Manufacturing | `/iso-certification-manufacturing` |
| Facilities Management | `/iso-certification-facilities-management` |
| Logistics | `/iso-certification-logistics` |
| Technology | `/iso-certification-technology` |

### 2.4 Redirected / consolidated pages (3)

These legacy pages duplicated the new consultant pages (identical titles; the CHAS pair also shared a description) and were consolidated by permanent redirect:

| Old URL | New URL | Type |
|---|---|---|
| `/solutions/iso-9001` | `/iso-9001-consultants` | 308 permanent |
| `/solutions/iso-27001` | `/iso-27001-consultants` | 308 permanent |
| `/solutions/chas` | `/chas-accreditation` | 308 permanent |

> Next.js emits **308** for a permanent redirect (`permanent: true`). Search engines treat 308 exactly as a 301 for ranking purposes. The old page files and their layout files were removed so the routes no longer exist independently of the redirect.

---

## 3. Unique SEO metadata

- Root layout sets `metadataBase: https://riskwood.co.uk` and a title template `"%s | Riskwood"`; new pages therefore do **not** append the brand name themselves.
- Every indexable page has a **unique title, unique meta description and a self-referencing absolute canonical**.
- Verified programmatically across all 35 sitemap URLs: 35 unique titles, 35 unique descriptions, 35 unique canonicals — zero duplicates.
- Open Graph and Twitter card metadata present (including `og:image`, `en_GB` locale, `summary_large_image`).

Selected examples:

| URL | Title |
|---|---|
| `/` | ISO Certification & Contractor Accreditation Made Simple \| Riskwood |
| `/iso-9001-consultants` | ISO 9001 Consultants UK \| Certification Support \| Riskwood |
| `/news/how-to-get-chas-accredited-uk` | How to Get CHAS Accredited in the UK |

---

## 4. Technical SEO implemented

- **Dynamic sitemap** — [sitemap.ts](file:///Users/jake/Downloads/woodconsulting/src/app/sitemap.ts) generates 35 URLs (static routes + blog posts derived from content). The old hand-maintained `public/sitemap.xml` was removed.
- **robots.txt** — [robots.ts](file:///Users/jake/Downloads/woodconsulting/src/app/robots.ts): allows `/`, disallows `/legal/`, declares host and sitemap. The old `public/robots.txt` was removed.
- **Canonical tags** — self-referencing on every page.
- **Permanent redirects** — three legacy duplicates consolidated (see §2.4), declared in [next.config.ts](file:///Users/jake/Downloads/woodconsulting/next.config.ts#L13-L20) and confirmed working through the Cloudflare `next-on-pages` routes-matcher.
- **Mobile viewport** present (`width=device-width, initial-scale=1`).
- **Static generation** — content pages are prerendered (`force-static` / server components) for speed and crawlability.
- **Image optimisation** — the four large hero images were converted from PNG to WebP (`cwebp -q 82`) and the share image to a compressed JPEG. Payload dropped from ~8.0 MB to ~470 KB (~94% smaller) with no change to displayed dimensions. Superseded PNGs were removed from `public/`.
- **Semantic HTML** — single `H1` per page, breadcrumb `<nav aria-label="Breadcrumb">`, descriptive alt text, logical heading order.
- **British English** throughout (e.g. corrected "Kings Lynn" → "King's Lynn"); `lang="en"`.

---

## 5. Structured data (JSON-LD)

Rendered through one reusable component, [JsonLd.tsx](file:///Users/jake/Downloads/woodconsulting/src/components/JsonLd.tsx):

| Schema type | Where | Notes |
|---|---|---|
| `Organization` | Root layout (all pages) | Name, URL, logo, email **hello@riskwood.co.uk**, locality King's Lynn / Norfolk / GB, areaServed UK |
| `WebSite` | Root layout (all pages) | Name, URL, publisher |
| `Service` | 13 service + 6 industry pages | title, serviceType, description, provider, areaServed UK |
| `BreadcrumbList` | 13 service + 6 industry pages | Home → section → page |
| `BlogPosting` | 7 resource articles | headline, description, dates, author, publisher, mainEntityOfPage |

**Deliberately excluded** (to comply with the brief's accuracy rules): no invented addresses, telephone numbers, opening hours, review ratings, aggregate ratings, testimonials or credentials. Only information that is visible on the site and factually supplied was used. No fake review stars were added. The 3 redirected legacy URLs were confirmed to emit the schema of their destination page (via redirect), so no orphaned/duplicate schema remains.

---

## 6. Internal linking improvements

- **Navbar** — grouped three-column "Services" mega-menu plus an "Industries" dropdown (desktop and mobile accordion) in [Navbar.tsx](file:///Users/jake/Downloads/woodconsulting/src/components/Navbar.tsx).
- **Breadcrumbs** on every service and industry page (matches the BreadcrumbList schema).
- **"Related" link blocks** on each service/industry page to sibling services.
- **Article cross-links** — each resource article links to relevant service pages.
- **Related reading** — each article suggests up to 3 related articles.
- **Footer** — service, company and contact columns; service links repointed from the legacy `/solutions/*` URLs to the new consultant pages.
- Verified: **50 unique internal link targets across all pages, 0 broken**.

---

## 7. Conversion improvements

- Homepage restructured around clear next steps, with a prominent (real) "Managed Accreditations from £20/month" promotion and a "Not sure which accreditation your business needs?" CTA into the assessment tool.
- Reusable CTA blocks on every service and industry page ("Get Started" → `/contact`).
- **Assessment calculator** (`/calculator`) — a 6-question needs-assessment (industry, employees, ISO, contractor status, requested accreditation, timescale) followed by a lightweight contact capture.
- Contact form collects name, company, email, phone, industry, service and message.
- A reusable `ServicePage` component keeps CTAs, breadcrumbs and content consistent across the 19 new pages.

---

## 8. Forms and questionnaire

### 8.1 Enquiry delivery — [api/contact/route.ts](file:///Users/jake/Downloads/woodconsulting/src/app/api/contact/route.ts)

- Edge route handler (Cloudflare Pages Function) that emails enquiries via the **Resend** API (`POST https://api.resend.com/emails`).
- Reads configuration from Cloudflare's request context (falling back to `process.env`) via `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
- **Validation:** name, email and message are required → `400` with a clear message if missing.
- **Honest failure:** if the three variables are not configured, the endpoint returns **`503`** with "The enquiry form is not configured yet. Please email us directly." It does **not** fake success.
- Input is HTML-escaped; `reply_to` is set to the enquirer's address.
- No third-party form service placeholders (Formspree / `YOUR_FORM_ID` etc.) remain anywhere in the codebase.

### 8.2 Questionnaire — `/calculator`

- Collects the six assessment answers plus name, company, email, telephone and optional notes.
- Posts the answers as a formatted message to the same `/api/contact` endpoint (single, audited delivery path).
- States explicitly that the tool does **not** tell a business what is legally required, and does not silently opt users into marketing.

**Verified on the production build:** valid POST → `503` (not configured, expected until secrets are set); invalid POST → `400`.

---

## 9. Analytics and tracking

No pre-existing analytics or tag manager was found in the codebase, so nothing was duplicated or double-counted.

- **[Analytics.tsx](file:///Users/jake/Downloads/woodconsulting/src/components/Analytics.tsx)** — GA4 loader that renders **only** when `NEXT_PUBLIC_GA_ID` is set (nothing is emitted otherwise). Loaded with `next/script` at `afterInteractive`, `anonymize_ip: true`.
- **[analytics.ts](file:///Users/jake/Downloads/woodconsulting/src/lib/analytics.ts)** — safe `trackEvent()` helper that no-ops on the server and when GA is absent.
- **Events wired up:**
  - `generate_lead` on contact-form success.
  - `generate_lead` + `assessment_complete` on assessment-tool success.
  - `email_click` on the contact-page email link.
- **Search Console** — Google site-verification meta tag is emitted only when `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set.

---

## 10. Testing performed (Phase 6)

All tests run against a production build served by `next start`.

| Test | Method | Result |
|---|---|---|
| Build integrity | `next build` | ✅ Exit 0, 48 routes |
| Key routes respond | `curl` status codes | ✅ 200 for `/`, service, industry, article, `/contact`, `/calculator` |
| Redirects | `curl` | ✅ 308 → `/iso-9001-consultants`, `/iso-27001-consultants`, `/chas-accreditation` |
| `sitemap.xml` | `curl` | ✅ 200, 35 URLs |
| `robots.txt` | `curl` | ✅ 200, correct rules |
| Title/description/canonical uniqueness | crawl all 35 URLs | ✅ 35 / 35 / 35 unique |
| Structured data present | grep rendered HTML | ✅ Organization/WebSite on `/`; Service/BreadcrumbList on service page; BlogPosting on article |
| Internal links | crawl all pages | ✅ 50 targets, 0 broken |
| Enquiry API | POST valid / invalid | ✅ 503 / 400 |
| Mobile viewport | rendered HTML | ✅ present |
| GA not double-loaded | rendered HTML | ✅ absent when `NEXT_PUBLIC_GA_ID` unset |

**Not performed in this environment (no browser/tooling available):** visual mobile/tablet/desktop rendering, Lighthouse/field page-speed measurement, and a live third-party crawl (Screaming Frog / Search Console). The link, metadata, redirect and structured-data checks above were executed programmatically against the running build.

---

## 11. Remaining technical problems

1. **Inconsistent URL path.** `/solutions/cyber-essentials` keeps the legacy `/solutions/` prefix while the other service pages sit at the top level. It is not duplicated, so no redirect was created, but consolidating it later would be tidy.
2. **`next.config.ts` warning (non-blocking).** Next.js 16 reports `Unrecognized key(s): 'eslint'` — builds already ignore lint. Harmless, but can be cleaned up.
3. **Lint not enforced in builds** (`eslint.ignoreDuringBuilds: true`, `typescript.ignoreBuildErrors: true`) — convenient for delivery, but consider re-enabling before long-term maintenance.
4. **`images.unoptimized: true` remains required** for the Cloudflare Pages static export, so any images added in future must be pre-optimised (WebP/AVIF) before being committed. The existing heroes have been optimised (§4).
5. **Other hero images not prioritised** — the homepage hero now uses `loading="eager"` + `fetchPriority="high"` (Next.js 16 deprecated `priority` in favour of these). The `/about`, `/accreditations` and `/industries` heroes use plain `<img>` elements without an explicit priority hint; add `fetchPriority="high"` there if LCP on those pages needs it.

---

## 12. Information still required from Riskwood

To complete the remaining items, the following must be supplied (none of it exists in the repo, and none was invented):

- **Testimonials / case studies** — verified client quotes, with names and permission if to be attributed.
- **Business details** — registered company name/number, VAT number, trading or registered address, and a public **telephone number**. These are required before a `LocalBusiness` schema, an NAP-consistent footer, or any Local SEO work can proceed.
- **Credentials / logos** — confirmation of which accreditation-body logos Riskwood is licensed to display, and permission to use them.
- **Analytics access** — the GA4 measurement ID and the Search Console verification token.
- **Email delivery** — `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (set as Cloudflare secrets).
- **Content sign-off** — confirmation of the current service list, any published price points, and the geographic service area.
- **Imagery** — any real team/office photography to replace placeholder/stock imagery.

---

## 13. Environment variables to set before go-live (Cloudflare Pages)

| Variable | Purpose | Required |
|---|---|---|
| `RESEND_API_KEY` | Resend API key for enquiry email | Yes (for forms) |
| `CONTACT_TO_EMAIL` | Inbox that receives website enquiries | Yes (for forms) |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Riskwood Website <website@riskwood.co.uk>` | Yes (for forms) |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID | Optional |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console verification token | Optional |

Until the three form variables are set, the enquiry endpoint returns a clear "not configured" message rather than pretending to send.

---

## 14. Features not completed (and why)

| Item | Status |
|---|---|
| **Testimonials / named case studies** | Omitted at Riskwood's request until real, attributable testimonials are supplied. The success-stories page currently describes benefit themes instead of fabricated quotes. |
| **Local SEO (§14)** | Not actioned — requires a verified address, phone number and Google Business Profile, none of which were available. Schema therefore covers `Organization`/`Service` only, with no invented NAP data. |
| **Backlink / off-site strategy (§15)** | Not actioned — this is ongoing off-site work outside the codebase. |
| **All 33 planned articles** | Per the brief's anti-thin-content instruction, only priority commercial articles were published: **6 new articles** plus 1 existing (7 total), rather than all 33. Remaining topics can be added over time. |
| **Case studies with metrics** | Blocked on real data. |

---

## 15. Phase-by-phase recap

| Phase | Focus | Outcome |
|---|---|---|
| 1 | Audit & foundation | Reviewed existing site and structure; established metadata/metadataBase patterns. |
| 2 | Core commercial pages | 13 service + 6 industry pages created via reusable `ServicePage`; navbar restructured. |
| 3 | Content & articles | 6 priority commercial articles added; blog system (frontmatter + Markdown). |
| 4 | Metadata & technical SEO | Unique metadata per page (route `layout.tsx` files for client pages); dynamic sitemap & robots. |
| 5 | Conversion & forms | Homepage rewrite; assessment calculator; Resend-backed edge enquiry API. |
| 6 | Technical & final review | JSON-LD, GA4 + tracking events, redirects, and a full verification pass (this report). |

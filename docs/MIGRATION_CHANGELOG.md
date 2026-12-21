# Changelog: React (Vite) → Next.js Migration

Branch: `feature/nextjs-migration` (from `master` @ `be02cb4`). Date: 2026-12-14.

## 1.0.0 — Next.js migration

### Platform
- **Vite 7 SPA → Next.js 16.5.1 (App Router, Turbopack)**, React 19.3.1.
- **Tailwind CSS 4.1 → 4.3.5** using `@tailwindcss/postcss` (`postcss.config.mjs`); `src/index.css` → `src/app/globals.css` (unchanged tokens/theme).
- `HashRouter` + `react-router-dom` → file-based routing. URLs change from `/#/about` to `/about`.
- `src/main.jsx`, `src/App.jsx`, `index.html`, `vite.config.js`, `eslint.config.js`, `ScrollTop.jsx` removed
  (Next.js handles the document, routing and scroll restoration).
- ESLint 10 flat config using `eslint-config-next/core-web-vitals` (`eslint.config.mjs`).
- `components.json` updated for shadcn (`rsc: true`, new CSS path). No shadcn component was restyled;
  `"use client"` was added to the interactive ones.

### Routes (all kept, same paths without the `#`)
`/`, `/tscc`, `/about`, `/course`, `/franchise`, `/stage-franchise`, `/accreditation`, `/downloads`,
`/gallery`, `/contact`, `/hall-ticket`, `/check-result`, `/certificate-verification`,
`/atc-verification`, `/atc-req`, `/events`, `/events/[id]`, `/event-verification/[id]`,
`/event-verification/event/[eventId]`, plus a custom 404.
- New: `/state-franchise` redirects to `/stage-franchise`.
- New: `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`.
- Legacy `/#/…` links and QR codes are redirected client-side to the new paths (`LegacyHashRedirect`).

### Rendering / SEO
- Marketing pages are **statically prerendered** Server Components; interactive parts are client islands.
- `/gallery` (ISR 5 min) and `/events`, `/events/[id]` (ISR 2 min) fetch data **on the server** and hydrate React Query with it (`initialData`).
- Per-page `metadata` (title template, description, keywords, canonical, Open Graph, Twitter); dynamic `generateMetadata` for events.
- JSON-LD structured data: Organization, WebSite, BreadcrumbList, Event.
- Single `<h1>` per page; section headings demoted to `<h2>/<h3>` with **identical classes**.
- Descriptive `alt` text on images, `aria-label`s on icon links; `loading="lazy"` where it can't affect layout.
- Staff-only event verification pages are `noindex` and disallowed in robots.txt.
- `@react-pdf/renderer` (hall ticket, event slip) is loaded only on the client, on demand (`next/dynamic`, `ssr:false`), so it is no longer in the main bundle.
- Razorpay checkout script loads only on paid event pages (`next/script`, `lazyOnload`).

### Folder structure
```
src/app/**            routes only (page.jsx + metadata)
src/components/ui     shadcn/ui (unchanged)
src/components/layout NavMenu, Navbar, NavLink, MobileNav (was SideBar), Footer, PageHeader, NotFoundView
src/components/sections/{home,about,franchise,accreditation,tscc}
src/components/seo    JsonLd
src/features/{atc,contact,events,gallery,hall-ticket,result,verification}
src/providers         QueryProvider, AosInit, LegacyHashRedirect, AppProviders
src/hooks             useReactQuery.js, use-mobile.js
src/lib/api           axios.js, endpoints.js, service.js, server.js
src/lib/constants     site.js, assets.js, navigation.js, states.js
src/lib               seo.js, date.js (was DOBConvertion.js), utils.js
public/images/**      all images (were src/assets), URL-safe names
public/documents/**   all PDFs (were src/assets/pdf), URL-safe names
docs/                 this changelog, report, bug list, security audit
```
Navigation data (header, mobile menu, footer) now lives in one file: `src/lib/constants/navigation.js`.

### Assets renamed (examples)
| Old | New |
| --- | --- |
| `src/assets/Images/01.jpg` | `public/images/hero-bg.jpg` |
| `src/assets/Images/HUMEN RESORSE.jpg` | `public/images/courses/human-resources.jpg` |
| `src/assets/Logos/Logos (N).{jpg,png}` | `public/images/partners/partner-N.{jpg,png}` |
| `src/assets/logo1.svg` | `public/images/brand/logo-full.svg` |
| `src/assets/pdf/FRANCHASE TERMS & CONDETION.pdf` | `public/documents/franchise-terms-and-conditions.pdf` |
| `src/assets/pdf/TSSR COURSES.pdf` | `public/documents/tssr-courses.pdf` |

Full map: `src/lib/constants/assets.js`.

### Environment variables
| Before | After |
| --- | --- |
| `VITE_API_BASE_URL` | `NEXT_PUBLIC_API_BASE_URL` |
| `VITE_APP_URL` | `NEXT_PUBLIC_APP_URL` |
| `VITE_RAZORPAY_KEY_ID` | `NEXT_PUBLIC_RAZORPAY_KEY_ID` |
| — | `NEXT_PUBLIC_SITE_URL` (new, default `https://tssrcouncil.com`) |

### API layer
- `src/API/*` → `src/lib/api/*`; `apiSevice` renamed `apiService` (old name kept as an alias).
- New `verifyEventPayment` service method + `VERIFY_PAYMENT` endpoint (was a raw axios call in the page).
- New server-side fetchers (`server.js`, `server-only`) that never throw.
- axios: `localStorage` access is SSR-safe; network errors return `{ success:false, message }` instead of `undefined`.
- React Query v5: one `QueryClient` per browser session, `staleTime` 60 s, dead v4 options removed.

### Security
- `npm audit`: **22 vulnerabilities (3 critical, 15 high) → 0**. See `SECURITY_AUDIT.md`.
- Security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy), `X-Powered-By` off.
- `rel="noopener noreferrer"` on all `target="_blank"` links.

### Dependencies
- Added: `next`, `server-only`, `@tailwindcss/postcss`, `eslint-config-next`, `typescript` (dev, lint peer only).
- Removed: `react-router-dom`, `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `eslint-plugin-react-refresh`, `@eslint/js`, `globals`, `@types/node`, `@types/react`, `@types/react-dom`.
- Upgraded to latest: `swiper` 11→14, `axios` 1.11→1.22, `lucide-react` 0.525→1.91, `react-day-picker` 9→10, `@react-pdf/renderer` 4.3→4.9, `@tanstack/react-query`, all `@radix-ui/*`, `react-icons`, `sonner`, `date-fns`, `tw-animate-css`, `hugeicons-react` 0.3→0.4.

### Bug fixes
25 functional/a11y bugs fixed. See `BUGS_AND_ISSUES.md` (B1–B25) and SEO fixes SEO1–SEO8.

## Second pass — bug and audit fixes (December 2026)

Fixes for the open items in `BUGS_AND_ISSUES.md` and the Adviciya audit (`WEBSITE_AUDIT_ADVICIYA.md`).
Every existing page still exists; the only URL change is `/stage-franchise` → `/state-franchise`
(old URL redirects permanently).

- **New pages:** `/faqs` (from TSSR's FAQ PDF, `FAQPage` JSON-LD), `/privacy-policy` (draft).
- **Navigation:** Certificate Verification also in Examination; FAQs in Courses menu and footer;
  footer links Privacy Policy, Franchise Terms & Conditions, Refund Policy.
- **Home:** "Get Admission" → `/contact`; new "Get Franchise" hero button; placeholder "Certificate"
  text replaced; course card texts fixed; "Readmore" opens the course list PDF; spelling fixes.
- **Pages:** Courses heading "TSSR Courses" + `Course` JSON-LD; franchise step titles; State Franchise list
  (Delhi, Telangana); About Us explains TSCC; TSCC "Get Admission" → `/contact`.
- **Footer/header:** real Facebook/Instagram links, WhatsApp instead of GitHub, X hidden until it has a
  URL, client-side copyright year.
- **Bugs:** event details grey panel class typo, hall-ticket QR resolved before PDF render,
  certificate badge "Valid/Revoked", MultiSelect ARIA and stray `<h1>`.
- **Security:** Content-Security-Policy header; build warns when `NEXT_PUBLIC_APP_URL` is missing.
- **Dependencies:** `hugeicons-react` → `@hugeicons/react` + `@hugeicons/core-free-icons`; removed
  `react-to-print`, `qrcode.react`, `@radix-ui/react-avatar`, `-dropdown-menu`, `-tooltip`, unused
  shadcn components, `use-mobile`, `public/documents/templates`, `logo-alt.png`.

## Audience-based menu (December 2026)

- Header and mobile menu regrouped by audience (Adviciya audit §4): Home ▾ · About Us · Courses ▾ ·
  Students ▾ · Training Centres ▾ · Gallery & Events ▾ · Contact Us. "Examination" and "Services" are gone;
  all their links moved into the new groups. Footer columns renamed "Students" / "Training Centres";
  the duplicate "Download Result" footer link (same target as "Check Result") was dropped.
- Mobile menu: Home is now a TSSR/TSCC group (TSCC was missing on mobile).
- 1024–1279 px: menu items use `px-1.5` and the logo is `w-32` so seven items fit next to "Study Centre
  Login"; 1280 px and wider look as before.

## Fix: blank hall-ticket PDF (December 2026)

- The Content-Security-Policy blocked WebAssembly and `data:` fetches that `@react-pdf/renderer` needs,
  so `/hall-ticket` (and the event entry slip) showed no PDF. `script-src` now includes
  `'wasm-unsafe-eval'` and `connect-src` includes `data: blob:` (`next.config.mjs`).

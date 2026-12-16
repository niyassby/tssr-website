# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository.

## Project

Public marketing + student-services website for **TSSR Council** (Technical Study and Skill
Research Council) — https://tssrcouncil.com.

- Static/marketing pages: Home, TSCC, About, Courses, Franchise, State Franchise,
  Accreditation, Downloads, Gallery, Contact.
- Student / centre services (talk to the TSSR backend API): Hall Ticket download (PDF),
  Result check, Certificate verification, ATC (study centre) verification, ATC registration.
- Events: list, details + registration (Razorpay payment, PDF entry slip with QR code),
  event-verification pages used by staff when scanning the slip QR code.

The site was originally a Vite + React 19 SPA using `HashRouter` (`/#/about`). It is being
migrated to **Next.js (App Router)** on branch `feature/nextjs-migration`. Never commit to
`master` directly — always work on a feature branch.

## Stack (after migration)

- Next.js 16 (App Router, Turbopack), React 19, JavaScript (`.jsx`) — no TypeScript.
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, `@tailwindcss/postcss`).
- shadcn/ui ("new-york" style, Radix primitives) in `src/components/ui` — **do not restyle**;
  regenerate with the shadcn CLI only if needed (`components.json`, `rsc: true`).
- TanStack Query v5 for client data fetching/mutations; axios instance in `src/lib/api`.
- `@react-pdf/renderer` (event slip, hall ticket PDF), `qrcode`,
  Swiper, AOS, react-parallax-tilt, react-infinite-logo-slider, sonner.
- Icons: lucide-react, @hugeicons/react (via `src/components/icons/hugeicons.jsx`), react-icons.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type/route checks)
npm run start    # serve the production build
npm run lint     # eslint (eslint-config-next, flat config)
npm audit        # security check — keep at 0 high/critical
```

`typescript` is a dev dependency only because `eslint-config-next` needs it (pinned `<6.1`).
The project itself is JavaScript.

## Verifying "no design change"

Any UI refactor must keep the layout pixel-identical to the original. The method used for the
migration (comparing element boxes per route against the `master` build) is described in
`docs/MIGRATION_REPORT.md` §2. Watch out for `loading="lazy"` on images whose natural size
drives a section's width (home gallery/courses/study centres): it changes layout.

## Environment variables (`.env.local`, never committed)

| Name | Used for |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | TSSR backend API base URL (axios + server fetches) |
| `NEXT_PUBLIC_APP_URL` | Study-centre portal URL ("Study Centre Login", hall-ticket QR) |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL of this site (SEO, sitemap, event QR) — default `https://tssrcouncil.com` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay public key for event payments |

Old Vite names (`VITE_*`) are no longer read. See `.env.example`.

## Folder structure

```
public/                  static files served as-is (images, logos, icons, documents/*.pdf)
src/
  app/                   Next.js routes ONLY (page.jsx, layout.jsx, metadata, sitemap, robots)
  components/
    ui/                  shadcn/ui primitives (+ AnimatedCheck/AnimatedX, MultiSelect, DayPicker)
    layout/              site chrome: NavMenu (header), Navbar, NavLink, MobileNav, Footer,
                         PageHeader, NotFoundView
    seo/                 JsonLd
    sections/<page>/     sections of marketing pages (home, about, franchise, accreditation, tscc)
    icons/               hugeicons wrappers (official @hugeicons/react, same names as the old package)
  features/<domain>/     interactive client features + their page views
                         (hall-ticket, result, verification, atc, events, contact, gallery, …)
  providers/             client providers (React Query, AOS, Toaster, legacy hash redirect)
  hooks/                 React Query hooks (useReactQuery.js)
  lib/
    api/                 axios instance, endpoints, apiService, server-side fetchers
    constants/           site config, navigation links, assets map, Indian states list
    seo.js               metadata helpers + JSON-LD builders
    utils.js             cn()
docs/                    MIGRATION_CHANGELOG.md, MIGRATION_REPORT.md, BUGS_AND_ISSUES.md,
                         SECURITY_AUDIT.md
```

## Conventions

- Route files in `src/app/**/page.jsx` are **Server Components**: they export `metadata` /
  `generateMetadata` and render a view. Put `"use client"` only on components that need
  state, effects, browser APIs, or client-only libraries (Swiper, Tilt, AOS, react-pdf, Radix).
- Keep visual output identical to the original React site: same Tailwind classes, same
  markup structure. Plain `<img>` is used on purpose to keep layout pixel-identical
  (`@next/next/no-img-element` is disabled). Static assets live in `public/` and are
  referenced via `src/lib/constants/assets.js`.
- Internal links use `next/link`; navigation in handlers uses `useRouter()` from
  `next/navigation`. Never use `react-router-dom`.
- Data for SEO-relevant lists (events, gallery) is fetched on the server
  (`src/lib/api/server.js`, ISR `revalidate`) and passed to the client hook as `initialData`.
- `@react-pdf/renderer` must only load on the client (`next/dynamic` with `ssr: false`).
- Legacy hash URLs (`/#/events/123`, QR codes on already printed slips) are redirected
  client-side by `src/providers/LegacyHashRedirect.jsx` — keep it.
- Every new page needs: `metadata` (title, description, canonical), an entry in
  `src/app/sitemap.js` if public, and a link in `src/lib/constants/navigation.js` if in menus.
- Record notable changes in `docs/MIGRATION_CHANGELOG.md`; known problems in
  `docs/BUGS_AND_ISSUES.md`.

## Backend API

All endpoints are in `src/lib/api/endpoints.js`; calls go through `apiService`
(`src/lib/api/service.js`). The axios response interceptor returns `error.response` instead
of rejecting (legacy behaviour the UI relies on: callers check `data.success`).

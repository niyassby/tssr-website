# Bugs & Problems Found During the Migration Review

Legend: ✅ fixed on `feature/nextjs-migration` · 🟡 partly fixed · ⚠️ open (needs a decision, content, or backend work)

The first pass (migration) changed no visual design. The second pass (open items below) fixes visible
bugs and content problems on request, so some text, links and buttons now differ (listed per item).

## Functional bugs

| # | Where | Problem | Status |
| --- | --- | --- | --- |
| B1 | Footer → Examination → "Certificate Verification" | Linked to `/` (home) instead of the verification page. | ✅ → `/certificate-verification` |
| B2 | Footer → "Download Result" | Linked to `/download-result`, a route that never existed (404). | ✅ → `/check-result` (result is printed from there) |
| B3 | 404 page | "Search" used `<Link href>` (react-router ignores `href`, so it went nowhere) and pointed to `/search`; "Blog" linked to `/blog`. Neither page exists. | ✅ → "Courses" (`/course`) and "Events" (`/events`) |
| B4 | Home → "Visit Gallery" | Button had no action. | ✅ links to `/gallery` |
| B5 | Franchise → "Download Franchise" | Button had no action. | ✅ opens the franchise application form PDF |
| B6 | `/events` | Crashed to a blank page (`events.data.length` on undefined) when the API was down or returned an unexpected body. | ✅ guarded; error state shows |
| B7 | `/events/:id` | Loading and not-found states rendered empty `<div className="...loading-spinner">` placeholders: blank screen. | ✅ spinner + "Event not found" message (same style as the events list) |
| B8 | Event external registration form | "Study Center Name (Optional)" was `required`; submit handler read `externalDetails.name` while it could be `null`. | ✅ |
| B9 | Event registration, ATC registration, Contact | Submit buttons stayed enabled while the request was running, so double clicks sent duplicate submissions (and duplicate Razorpay orders). | ✅ disabled while pending |
| B10 | ATC registration | No `onError` handler: network failures failed silently. | ✅ |
| B11 | API layer (`axiosConfig`) | Response interceptor returned `error.response`, which is `undefined` on network errors/timeouts, so every `response.data` crashed with a TypeError. | ✅ returns `{ success:false, message }` |
| B12 | React Query hooks | `invalidateQueries("hall-ticket")` (v4 string syntax, a no-op in v5) and `keepPreviousData: true` (removed in v5) were dead options. | ✅ replaced with v5 API |
| B13 | ATC verification | `format(new Date(undefined))` throws `RangeError` and crashed the result card when `renewalDate` was missing. | ✅ shows `-` |
| B14 | Certificate / ATC verification | `useCallback` dependency arrays missed `mutate`. | ✅ |
| B15 | Event staff password page | `onError` never set the error state; state variable misspelt `errro`. | ✅ |
| B16 | Event record (QR scan) page | "Attendance marked" toast showed even when the API answered `success:false`. | ✅ |
| B17 | Event slip QR code | Encoded `https://tssrcouncil.com/#/event-verification/:id` (hash routing). | ✅ new slips use `/event-verification/:id`; **old printed slips still work** via `LegacyHashRedirect` |
| B18 | Razorpay | Checkout script loaded on **every** page (render-blocking third-party JS); no guard if it hadn't loaded yet. | ✅ loaded only on paid event pages; guarded |
| B19 | Contact form | Built a `FormData` object and never used it (dead code); pressing Enter didn't submit. | ✅ real `<form>`; same payload as before |
| B20 | Header social icons | X and WhatsApp had `href=""`, so a click reloaded the page. | ✅ no link until real URLs exist (see O4) |
| B21 | Copy typos | "Verifide", "Not Valied" (×2), "to view verify", "verfy qrcode". | ✅ |
| B22 | Lists | Missing React `key` props (Course, Service, AboutCenter, FranchiseIconSec). | ✅ |
| B23 | Invalid HTML | `<button>` nested inside `<a>` (Downloads, Course "Browse All Categories"). | ✅ `Button asChild`, which renders identically |
| B24 | Google Maps iframe | `allowfullscreen` / `referrerpolicy` lowercase (React warnings, attributes ignored); no `title`. | ✅ |
| B25 | Accessibility | All images had `alt=""`; icon-only links/buttons had no labels; several inputs had no label. | ✅ alt text and `aria-label`s added |

## SEO problems (all fixed by the migration)

| # | Problem | Fix |
| --- | --- | --- |
| SEO1 | `HashRouter`: every page was `/#/…`. Search engines index **one** URL (the home page). | Real URLs per page via the App Router |
| SEO2 | Client-only rendering: crawlers received an empty `<div id="root">`. | Server Components / static prerendering. All content is in the HTML. |
| SEO3 | One `<title>` ("TSSR Council") for all pages; no meta description, Open Graph, Twitter or canonical tags. | Per-page `metadata` with a title template, description, canonical, OG and Twitter tags |
| SEO4 | No `robots.txt`, `sitemap.xml` or web manifest. | `app/robots.js`, `app/sitemap.js` (includes live events), `app/manifest.js` |
| SEO5 | No structured data. | JSON-LD: `EducationalOrganization`, `WebSite`, `BreadcrumbList`, `Event` |
| SEO6 | Many `<h1>`s per page (every section title was an `<h1>`). | One `<h1>` per page; section titles are `<h2>`/`<h3>`. Same classes, so they look the same. |
| SEO7 | Gallery and events loaded only in the browser. | Fetched on the server with ISR (`revalidate` 300s / 120s) |
| SEO8 | Navigation items were `<div onClick>`, so crawlers couldn't follow them. | Real `<a href>` via `next/link` |

## Open items (second pass, December 2026)

The second pass fixed every item that could be fixed in code without inventing facts. Copy written
in this pass is marked **(draft copy)**: TSSR Council should confirm it.

| # | Where | Problem | Status |
| --- | --- | --- | --- |
| O1 | Event details, right panel | Class typo `bg-gr ay-50`, so the panel had no grey background. | ✅ `bg-gray-50` (the panel is now light grey, as intended) |
| O2 | Home → About → "Certificate" card | Placeholder "Distinctively provide acces mutfuncto users…". | ✅ "Every TSSR Council certificate can be verified online, so students and employers can confirm it at any time." **(draft copy)** |
| O3 | Home/TSCC "Get Admission", course "Readmore" | Buttons had no action. | ✅ "Get Admission" → `/contact`; "Readmore" opens the full course list PDF, with a descriptive `aria-label` |
| O4 | Footer / header social icons | Footer linked to `#` and had a GitHub icon; header X/WhatsApp had no URL. | ✅ Footer Facebook/Instagram use the real profiles; GitHub replaced by WhatsApp (`wa.me/919400867461`, the customer-care number). X is hidden until a URL is set in `siteConfig.social.x`. ⚠️ Confirm the number is on WhatsApp and send the X profile if there is one |
| O5 | Downloads | "Franchise Proposal" opens the same PDF as "Franchise Application Form". | ⚠️ Open — needs the proposal PDF from TSSR |
| O6 | Route `/stage-franchise` | Misspelt. | ✅ Page moved to `/state-franchise`; `/stage-franchise` → 308 permanent redirect (old links keep working); menu and sitemap updated |
| O7 | Content consistency | "50k Testing Centres" (home) vs "1000+ Authorised Training Centres" (about/franchise). | ⚠️ Open — TSSR must confirm the real figures |
| O8 | Service / AboutTscc images | Hotlinked from `img.freepik.com`. | ⚠️ Open — self-hosting means downloading the 6+ images, which needs your OK; Freepik's licence (attribution) applies either way |
| O9 | `NEXT_PUBLIC_APP_URL` | If unset, "Study Centre Login" points to `/login`. | ✅ `next build`/`next start` now print a warning when it is missing in production. Still set it on the server |
| O10 | Event details | Past/inactive event URLs show "not found". | ⚠️ Not fixable on the website: the backend has no working get-by-id endpoint (`/api/events/getEventById` answers "This api not listed"). Needs backend work |
| O11 | Hall ticket PDF | `QRCode.toDataURL()` Promise passed to react-pdf `<Image>`. | ✅ The data URL is resolved first (`HTpdf.jsx`); "Download PDF" stays disabled until it is ready |
| O12 | Certificate verification | Badge said "Pass/Fail". | ✅ "Valid/Revoked" |
| O13 | Dead code | Unused files and packages. | ✅ Removed legacy `HallTicket` component, `react-to-print`, `qrcode.react`, `public/documents/templates/*`, `logo-alt.png`, unused shadcn components (sidebar, avatar, breadcrumb, dropdown-menu, tooltip, skeleton), `use-mobile` hook and their Radix packages. `faqs.pdf` is now used by the new `/faqs` page |
| O14 | Dependencies | `hugeicons-react` deprecated; `aos` unmaintained. | ✅ Moved to the official `@hugeicons/react` + `@hugeicons/core-free-icons` (same icon names via `src/components/icons/hugeicons.jsx`). ⚠️ `aos` kept: replacing it would change the animations |
| O15 | Security | No CSP; token in `localStorage`; no CAPTCHA on contact. | 🟡 Content-Security-Policy added (`next.config.mjs`; see O19 for the PDF fix). `localStorage` token and CAPTCHA need backend changes |
| O16 | Lint warnings (2) | MultiSelect ARIA; unused `handlePrint`. | ✅ `npm run lint`: 0 errors, 0 warnings. MultiSelect also rendered a second `<h1>` on `/atc-req`: now a `<span>` (looks the same) |
| O17 | Footer year | Static pages froze the year at build time. | ✅ Year rendered on the client (`CurrentYear.jsx`) |
| O18 | Mobile menu | "Home" was a plain link and the mobile menu had **no TSCC link**. | ✅ Home is a group (TSSR, TSCC) like on desktop |
| O19 | Hall ticket / event slip PDF | Regression from the CSP added for O15: it blocked WebAssembly (react-pdf's layout engine) and `data:` fetches, so the PDF preview stayed blank after the form returned data. | ✅ CSP allows `'wasm-unsafe-eval'` (WebAssembly only, not `eval`) and `data:`/`blob:` in `connect-src`; hall ticket verified rendering with QR code |

### Added in the second pass (from the Adviciya audit)

See [`WEBSITE_AUDIT_ADVICIYA.md`](./WEBSITE_AUDIT_ADVICIYA.md) for the full list. New pages: `/faqs`
(from TSSR's own FAQ PDF, with `FAQPage` structured data) and `/privacy-policy` **(draft copy: describes
only what the site's forms collect; TSSR should review it)**.

# Bugs & Problems Found During the Migration Review

Legend: ✅ fixed on `feature/nextjs-migration` · ⚠️ open (needs a decision, content, or backend work)

None of the fixes changes the visual design. Where a fix would have changed how something looks,
it is listed as **open** instead.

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

## Open items ⚠️

| # | Where | Problem | Suggested action |
| --- | --- | --- | --- |
| O1 | Event details, right panel | Class typo `bg-gr ay-50` (meant `bg-gray-50`), so the panel has no grey background. **Not changed**: fixing it would change the design. | Decide whether the grey background is wanted |
| O2 | Home → About → "Certificate" card | Placeholder text: "Distinctively provide acces mutfuncto users whereas communicate leveraged services". | Provide real copy |
| O3 | Home/TSCC "Get Admission", course "Readmore" | Buttons have no action. | Decide targets (e.g. `/contact`, course PDF) |
| O4 | Footer social icons | Link to `#`; one is a **GitHub** icon. Header X/WhatsApp have no URL. | Provide real profile URLs / WhatsApp number |
| O5 | Downloads | "Franchise Proposal" opens the same PDF as "Franchise Application Form". | Supply the proposal PDF |
| O6 | Route `/stage-franchise` | Misspelt ("stage" instead of "state"). Kept so existing links keep working; `/state-franchise` redirects to it (307). | Later make `/state-franchise` canonical with a 301 |
| O7 | Content consistency | "50k Testing Centres" (home) vs "1000+ Authorised Training Centres" (about/franchise). | Check figures |
| O8 | Service / AboutTscc images | Hotlinked from `img.freepik.com` (external dependency; licensing/attribution). | Download and self-host in `public/images` |
| O9 | `NEXT_PUBLIC_APP_URL` | If unset, "Study Centre Login" points to `/login` (the old site produced `#/undefined/login`). | Always set it in production |
| O10 | Event details | Looks the event up in the *active* events list; a past/inactive event URL shows "not found" even though `GET_EVENT_BY_ID` exists in the API. | Use `getEventById` |
| O11 | Hall ticket PDF | `QRCode.toDataURL()` (a Promise) is passed straight to react-pdf `<Image src>`. It works, but is fragile. | Resolve the data URL before rendering |
| O12 | Certificate verification | Status badge says "Pass/Fail" for certificate issued/revoked. | Use "Valid/Revoked" |
| O13 | Dead code | Legacy HTML `HallTicket` component + `react-to-print` (unused), `public/documents/faqs.pdf`, `templates/*`, `logo-alt.png`, unused shadcn components (sidebar, avatar, breadcrumb, dropdown-menu, tooltip, skeleton). | Remove when confirmed unused |
| O14 | Dependencies | `hugeicons-react` deprecated → `@hugeicons/react`; `aos` unmaintained. | Follow-up PR |
| O15 | Security | No Content-Security-Policy; `localStorage` token read in axios; contact endpoint has no CAPTCHA. | See `SECURITY_AUDIT.md` |
| O16 | Lint warnings (2) | `MultiSelect` combobox missing `aria-controls/aria-expanded`; unused `handlePrint` in `HTpdf.jsx`. | Minor |
| O17 | Footer year | Pages are statically generated, so `© {year}` updates on the next build/revalidation. | Rebuild yearly, or make the footer year client-side |

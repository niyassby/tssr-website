# Migration Report: TSSR Council website → Next.js

Branch: `feature/nextjs-migration` · Base: `master` @ `be02cb4` · Date: 2026-12-14

## 1. Summary

The Vite + React 19 single-page app (HashRouter, client-only rendering) was migrated to
**Next.js 16.5.1 (App Router)** with **Tailwind CSS 4.3.5**, keeping the design and the
shadcn/ui components unchanged. Every page now has its own URL, is pre-rendered on the
server with full metadata, and the dependency tree went from **22 known vulnerabilities to 0**.

| | Before | After |
| --- | --- | --- |
| Framework | Vite 7 + React Router 7 (HashRouter) | Next.js 16.5.1 App Router |
| Rendering | Client-only (empty HTML) | Static prerender + ISR + client islands |
| Indexable URLs | 1 (`/`) | 16 public pages + event pages (in sitemap) |
| Per-page title/description | No | Yes (+ canonical, OG, Twitter, JSON-LD) |
| robots / sitemap / manifest | No | Yes |
| `npm audit` | 22 (3 critical, 15 high) | **0** |
| Security headers | None | HSTS, XFO, nosniff, Referrer-Policy, Permissions-Policy |
| PDF library in main bundle | Yes | No (loaded on demand) |
| Razorpay script | Every page | Paid event pages only |

## 2. How the "no design change" requirement was verified

1. Built the original app from `master` (in a temporary git worktree) and served both apps side by side.
2. At a 1366×850 viewport, loaded every route in both apps, turned off AOS/CSS animations,
   loaded all images, and recorded the on-screen box (top, left, width, height) of every
   heading, paragraph, image, input, label and iframe.
3. Results:

| Route | Page height (old / new) | Element boxes |
| --- | --- | --- |
| `/` | 6750 / 6750 | identical |
| `/about` | 3688 / 3688 | identical |
| `/course` | 2431 / 2431 | identical |
| `/franchise` | 2407 / 2407 | identical |
| `/stage-franchise` | 1575 / 1575 | identical |
| `/accreditation` | 2309 / 2309 | identical |
| `/downloads` | 1991 / 1991 | identical; the only extra boxes are the card titles, now real `<h2>`s at the same position |
| `/gallery` | 1239 / 1239 | identical |
| `/contact` | 1379 / 1379 | identical |
| `/tscc` | 1379 / 1379 | identical |
| `/hall-ticket` | 1381 / 1381 | identical |
| `/check-result` | 1379 / 1379 | identical |
| `/certificate-verification` | 1379 / 1379 | identical |
| `/atc-verification` | 1379 / 1379 | identical except the subtitle, whose typo "to view verify" became "to verify" |
| `/events` | 850 (crashed, blank) / 1379 | old app crashed without an API (bug B6); new app shows its error state |

4. Spot-checked visually: home hero, scrolled header, result-check date picker
   (react-day-picker v10), mobile menu at 375 px (open, expand, navigate, auto-close).
5. Checked that legacy URL `/#/event-verification/abc123` (old QR codes) redirects to `/event-verification/abc123`.
6. No hydration or runtime errors in the browser console.

One regression found and fixed during this check: adding `loading="lazy"` to the home
gallery/course/study-centre images made those sections render narrower until the images
loaded, because their width comes from the images' natural size. Lazy loading was removed there.

## 3. What was **not** verified (needs a real backend)

No `.env` with the backend URL exists in the repository, so the following were tested only
for rendering and error handling, not against live data:

- Hall-ticket download + PDF, result check, certificate and ATC verification responses.
- ATC registration (course list), contact form submission (`sendEmail.php`).
- Events with real data: registration, Razorpay payment, slip PDF + QR, staff password and attendance marking.
- Server-side fetching (ISR) of gallery/events. The code falls back to client fetching if the server fetch fails.

**Before merging:** create `.env.local` from `.env.example` with the production values, run
`npm run build && npm start`, and test each flow above once, including one ₹ test-mode payment
with a Razorpay test key.

## 4. Deployment notes

- Hosting needs a Node.js server (`npm run build` → `npm start`) or a platform that runs Next.js
  (Vercel, Netlify, a VPS with PM2/Docker). It is **no longer** a folder of static files:
  ISR, redirects, headers, sitemap and robots need the Next.js server.
- Set all four `NEXT_PUBLIC_*` variables **at build time** (they are inlined into the bundle).
- The backend must allow CORS from the site origin (unchanged from before). Server-side fetches come from the server's IP.
- If `sendEmail.php` lives on the same domain (`tssrcouncil.com`), it must still be served there once the domain points at the Next.js app (for example via a reverse-proxy rule, or move it to a Next.js Route Handler).
- After go-live, submit `https://tssrcouncil.com/sitemap.xml` in Google Search Console.

## 5. Recommended next steps

1. Run the backend flows in section 3 with real env values (blocking for merge).
2. Fix open content items O1–O7 in `BUGS_AND_ISSUES.md` (product/content decisions).
3. Self-host the freepik images (O8) and switch the event page to `getEventById` (O10).
4. Add a Content-Security-Policy (`SECURITY_AUDIT.md` S11).
5. Optional: migrate `<img>` to `next/image` page by page with visual checks; replace `hugeicons-react` and `aos`.

## 6. Commands

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint                 # 0 errors, 2 minor warnings (see O16)
npm audit                    # 0 vulnerabilities
```

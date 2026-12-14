# Security Audit — Dependencies & Code

Date: 2026-12-14 · Branch: `feature/nextjs-migration`

## 1. `npm audit` summary

| | Before (Vite/React, `master`) | After (Next.js, this branch) |
| --- | --- | --- |
| Critical | **3** | 0 |
| High | **15** | 0 |
| Moderate | 3 | 0 |
| Low | 1 | 0 |
| **Total** | **22** | **0** |

Command: `npm audit` (full tree, dev + prod).

### Findings on `master` and how they were resolved

| Package | Severity | Issue (summary) | Resolution |
| --- | --- | --- | --- |
| `swiper` 11.x | critical | Prototype pollution (6.5.1 – 12.1.1) | Upgraded to **14.5.0** (API used — `swiper/react`, `Autoplay`, `Pagination` — unchanged) |
| `tar` (transitive) | critical | Many path-traversal / symlink / DoS issues | Gone — new dependency tree |
| `cross-spawn` (transitive, dev) | critical | Command/argument injection on Windows | Gone — new dependency tree |
| `axios` 1.11 | high | ~30 advisories: SSRF via NO_PROXY bypass, prototype-pollution gadgets, header/CRLF injection, DoS | Upgraded to **1.22.0** |
| `react-router` / `react-router-dom` 7.7 | high | Open redirects, XSS, DoS, CSRF | **Removed** — routing is now Next.js App Router |
| `vite` 7.0 / `rollup` 4.x | high | Dev-server file read, path traversal, arbitrary file write | **Removed** — build is Next.js/Turbopack |
| `form-data`, `follow-redirects` (via axios) | high / moderate | CRLF injection, auth header leak on redirect | Fixed by axios upgrade |
| `postcss`, `nanoid`, `source-map-js`, `browserslist` | high | XSS in stringify, file disclosure, DoS | Fixed versions pulled by Next 16 / Tailwind 4.3 |
| `brace-expansion`, `minimatch`, `picomatch`, `js-yaml`, `flatted`, `ajv`, `@babel/core`, `@humanfs/node` | low–high (dev tooling) | ReDoS / DoS / prototype pollution | Fixed via new ESLint 10 / eslint-config-next tree |

## 2. Package review

| Package | Version | Status / notes |
| --- | --- | --- |
| next | 16.5.1 | latest |
| react / react-dom | 19.3.1 | latest |
| tailwindcss / @tailwindcss/postcss | 4.3.5 | latest |
| axios | 1.22.0 | latest; keep updated — axios has frequent advisories |
| swiper | 14.5.0 | latest (was vulnerable 11.x) |
| @react-pdf/renderer | 4.9.2 | latest; loaded client-only |
| @tanstack/react-query | 5.108.7 | latest |
| lucide-react | 1.91.0 | latest (all icons used still exist — verified) |
| react-day-picker | 10.0.3 | latest; shadcn `calendar.jsx` class names verified against v10 |
| **hugeicons-react** | 0.4.0 | ⚠️ **Deprecated** by its author ("use `@hugeicons/react`"). No known vulnerability. Migration is a follow-up (icons are visually identical, but every import changes). |
| **aos** | 2.3.4 | ⚠️ Unmaintained since 2018. No known vulnerability. Consider CSS/`motion` replacement later. |
| **react-infinite-logo-slider** | 1.1.4 | ⚠️ Small, rarely updated package. No known vulnerability. |
| react-parallax-tilt, react-to-print, qrcode, qrcode.react, sonner, cmdk, gsap, date-fns, clsx, tailwind-merge, class-variance-authority, next-themes, @radix-ui/* | latest | OK |
| typescript (dev) | 6.0.x | Required peer of `eslint-config-next` (`<6.1`). TS 7 is out but not yet supported by the Next lint config. |

Removed (no longer needed): `react-router-dom`, `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`,
`eslint-plugin-react-refresh`, `@eslint/js`, `globals`, `@types/*`.

## 3. Code-level security review

| # | Area | Finding | Status |
| --- | --- | --- | --- |
| S1 | Headers | No security headers were set (static hosting). | **Fixed** — `next.config.mjs` sets `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`; `X-Powered-By` disabled. |
| S2 | External links | `target="_blank"` links without `rel="noopener"` (nav PDFs, downloads, course list). | **Fixed** — `rel="noopener noreferrer"` added everywhere. |
| S3 | Legacy hash redirect | New client redirect from `/#/path` could be abused as an open redirect (`/#//evil.com`). | **Mitigated** — only same-origin paths starting with a single `/` are followed. |
| S4 | JSON-LD | Structured data includes API strings (event names). | `<` is escaped before injecting, so `</script>` cannot break out. |
| S5 | Secrets | `.env` was ignored but `.env.local`/`.env.production` were not. | **Fixed** — `.gitignore` covers all env files; `.env.example` documents the public variables only. |
| S6 | Public env vars | `NEXT_PUBLIC_*` values (API URL, Razorpay **key id**) are shipped to the browser — same as before with `VITE_*`. | OK — these are public by design. Never put the Razorpay **secret** in a `NEXT_PUBLIC_` variable. |
| S7 | Razorpay | Payment is verified server-side by the backend (`/api/events/verifyPayment`); the checkout script is now loaded only on paid event pages (was on every page). | OK / improved. |
| S8 | Auth token | axios reads `localStorage.token` (legacy; this public site never sets it). Tokens in localStorage are readable by any XSS. | ⚠️ Open — remove if the backend doesn't need it. |
| S9 | Contact form | Posts to `https://tssrcouncil.com/sendEmail.php` with no CAPTCHA / rate limit on the client. | ⚠️ Open — make sure the PHP endpoint rate-limits and validates input. |
| S10 | Event staff page | `/event-verification/event/:id` protects attendance marking with a password checked by the backend. | OK; page is `noindex` and disallowed in `robots.txt`. Backend must enforce auth on `updateEventRecord` (not verifiable from the frontend). |
| S11 | CSP | No Content-Security-Policy yet. | ⚠️ Follow-up — needs an allow-list for Razorpay, Google Maps iframe, freepik/wikimedia images and the API origin. |

## 4. How to keep it clean

```bash
npm audit            # must report 0 high/critical before merging
npm outdated         # review monthly
```

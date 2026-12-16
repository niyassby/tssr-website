# TSSR Council — Website Audit (Adviciya), reviewed

Source: *TSSR Council — Complete Website Audit Report* (SEO · AEO · GEO · UI/UX · Navigation · Content ·
Trust / E-E-A-T), prepared by **Adviciya** for tssrcouncil.com, dated **September 2026** (PDF, 9 pages,
the last one blank).

This file summarises the audit and records, for each finding, where it stands in the Next.js migration
branch (`feature/nextjs-migration`). Sections 1–8 describe the audit's findings; **§9 has the current
status of every issue after the fixes**.

The audit was made against the **live site** (the old Vite/React SPA). Status legend:

| Status | Meaning |
| --- | --- |
| ✅ Fixed | Resolved on `feature/nextjs-migration` (O/B IDs refer to `BUGS_AND_ISSUES.md`) |
| 🟡 Partly | Technical part done; content or a decision is still needed |
| ⚠️ Open | Still present; needs content or a decision from TSSR |
| 📝 Content / business | Needs a decision or copy from TSSR, not a code fix |
| ❔ Not reproduced | Could not be reproduced on the new build |

---

## 1. Executive summary (audit)

The audit's main finding is a **trust problem**: the site gives three different, unconnected explanations
of TSSR's legal authority, and none can be verified from what is published.

| Where | What it says | File in this repo |
| --- | --- | --- |
| Home → About TSCC section | "an Autonomous Body & a National Development Authority", "not depend[ent] on any government body", yet also "govt. authorized self-governing organisation… registered under State Government"; introduces TSCC as a "division" | `src/components/sections/home/AboutTscc.jsx` |
| About Us page | No mention of TSCC. "statutory body established or registered under the Government of India (Reg No. 111/04/VOL.16/20 - ITA 1882)"; "issues certificates by the order of the Supreme Court (AIR 1993 SC 2018)" | `src/components/sections/about/AboutUsSection.jsx` |
| Franchise / ATC page | "certified, approved, recognised & licensed under the Act of Central Govt of India"; authority from "the constitution of India… Central Government Act Article 19(1)c, 29 & 30" | `src/components/sections/franchise/FrDiscription.jsx` |

**Status: ⚠️ Open / 📝 Content.** The copy is unchanged: only TSSR can say which statement is legally
correct. TSSR must agree on **one** legal-status statement, with verifiable registration details, and use
it on all three pages. (About Us now mentions TSCC — see §9 #6.)

## 2. Target audiences (audit)

| Audience | Looking for | Key pages | Current CTA | Likely doubts |
| --- | --- | --- | --- | --- |
| Training centres / institutes | Franchise, State Franchise, ATC Registration, Accreditation | Franchise, State Franchise, Services menu | "Download Franchise", "Get a Solution" (footer) | Which of the four applies to me? What is TSSR's real legal basis? |
| Students | Course info, admission, hall ticket, results, certificate verification | Courses, Examination, Certificate Verification | "Get Admission", "Verify Certificate" | Is the certificate genuinely recognised? Which nearby centre is authorised (only 4 are named)? |
| Employers / third parties | Verifying a candidate's certificate | Certificate Verification (inside Services) | None dedicated | Is TSSR itself a legitimate, checkable certifying body? |
| Existing study centres | Managing students / results | Study Centre Login (top-right) | Login button | — |

## 3. Page inventory (audit)

Home, About Us, Courses, Academic Calendar (PDF), Student Affidavit (PDF), Download Hall Ticket, Check
Result, Franchise, State Franchise, Accreditations, Certificate Verification, Authorized Study Centres,
ATC Registration, Gallery, Downloads, Sample Mark List (PDF), Sample Certificate (PDF), Events, Contact Us,
Study Centre Login (external portal).

This matches `src/lib/constants/navigation.js` on the migration branch.

## 4. Navigation

**Current menu (audit, matches the code):**
Home › TSSR, TSCC | About Us | Courses › Academic Calendar, TSSR Courses, Student Affidavit |
Examination › Download Hall Ticket, Check Result | Services › 11 items | Contact Us | Study Centre Login.

**Findings**
- Certificate Verification is hidden inside the 11-item Services menu, though it is the most important
  trust action. (Note: the home hero does have a "Verify Certificate" button.)
- Franchise, State Franchise, ATC Registration and Accreditations are four separate pages; how they
  relate is never explained.
- The Home › TSSR / TSCC split is not reflected on About Us, which never mentions TSCC.

**Recommended menu (audit)**
1. Home
2. About TSSR — merge About Us, the home About section and TSCC into one page with one legal statement
3. Courses — Browse Courses, Academic Calendar, Student Affidavit
4. For Training Centres — Franchise, State Franchise, ATC Registration, Accreditations, Authorised Study Centres
5. For Students — Hall Ticket, Result, Certificate Verification (promoted), Downloads
6. Gallery & Events
7. Contact Us
8. Study Centre Login (unchanged)

**Status: ✅ Fixed (menu grouped by audience).** Header and mobile menu are now
Home ▾ (TSSR, TSCC) · About Us · Courses ▾ · **Students** ▾ · **Training Centres** ▾ · Gallery & Events ▾ ·
Contact Us, with short labels so the header fits on 1024 px screens. Footer columns are "Students" and
"Training Centres". Every previous menu link is still present. The audit's other idea, merging About Us,
the home About section and TSCC into one page, depends on the single legal statement (#1).

| Menu | Links |
| --- | --- |
| Courses | TSSR Courses, Academic Calendar (PDF), Student Affidavit (PDF), FAQs |
| Students | Download Hall Ticket, Check Result, Certificate Verification, Sample Mark List (PDF), Sample Certificate (PDF), Downloads |
| Training Centres | Franchise, State Franchise, ATC Registration, Accreditations, Authorized Study Centres, Downloads |
| Gallery & Events | Gallery, Events |

## 5. Homepage

**5-second test: fails.** The hero headline "We Build Your Best Qualities" does not say what TSSR is.

| Section | Problem (audit) | Recommended | Priority | Status on migration branch |
| --- | --- | --- | --- | --- |
| Hero | Vague headline; no CTA for training centres | Say what the organisation does; add a third CTA for centres | Critical | 🟡 "Get Franchise" button added → `/franchise`; headline unchanged (TSSR's brand copy) |
| Hero | "Get Admission" button does nothing | Give it a target | — | ✅ Fixed (O3) → `/contact`, on home and TSCC heroes |
| "Our Services" cards | Spelling: "discplines", "goverment" | Proofread | High | ✅ Fixed ("disciplines", "government", "accredited"; also "trainining" on About Us, "Adiministration" in the footer) |
| Featured Courses | Titles and descriptions mismatched (Paramedical card describes chiropractic; Management card describes computer skills) | Fix each card | High | ✅ Fixed (draft copy) |
| Featured Courses | "Readmore" buttons do nothing | Link to a course page or PDF | — | ✅ Fixed (O3) — opens the course list PDF |
| "Certificate" card | Placeholder text "mutfuncto" | Replace with real copy | Critical | ✅ Fixed (O2, draft copy) |
| Footer | Social icons do nothing | Add real profile URLs | — | ✅ Fixed (O4) — Facebook, Instagram, WhatsApp; X hidden until a URL exists |
| Footer | "Download Result" goes to a 404 page | — | — | ✅ Fixed (B2) → `/check-result` |
| Footer | "Certificate Verification" goes to the wrong page | — | — | ✅ Fixed (B1) → `/certificate-verification` |
| Header | Twitter (X) and WhatsApp icons do nothing | Add real URLs | — | ✅ Fixed (O4) — WhatsApp links to the customer-care number; X hidden until a URL exists |

## 6. Course architecture

**Duplicate content:** the Courses page is titled "Archives: Courses" and repeats the six home-page course
cards word for word, with the same mismatched descriptions and the same dead "Readmore" buttons. There is
no catalogue, filter or search, although the site claims 1400+ courses.

**Recommendations (audit)**
- Rename the heading, e.g. "TSSR Courses — 1400+ Skill & Vocational Programmes".
- Build category browsing/search for the claimed courses, or reduce the claim to what is published.
- Fix each card's title/description before adding more courses.

**Status: 🟡 Partly.** Heading is now "TSSR Courses" with a course subtitle, card texts are fixed and the
page has `Course` structured data. A real catalogue (categories, search) needs the full course data from
TSSR; until then the cards are shared with the home page and "Browse All Categories" opens the course PDF.

## 7. Franchise & State Franchise

- Hero: "Authorised Training center" / "Get Franchise for starting a course at low investment…".
- "How it works" in 3 steps with vague titles ("Normal Discussion Room → Find Great Solution Courses →
  Grow Education Leader"). **✅ Fixed** — now "Initial Discussion → Choose the Right Courses → Grow as an
  Education Leader".
- "Download Franchise" button is not clickable. **✅ Fixed (B5)** — opens the franchise application PDF.
- State Franchise mixes states, a union territory and a city in one list (master list #15). **✅ Fixed** — Delhi and Telangana;
  the page moved to `/state-franchise` (old URL redirects).
- No fees, eligibility or required documents stated (master list #16). **📝 Content.**

## 8. Contact information & footer

- Phone (+91 9400867461), address (TSSR Bhavan, Thamarassery, Calicut, Kerala) and social links are
  consistent across pages — NAP consistency is good.
- Contact email is a free Gmail address (`tssrcouncil@gmail.com`) instead of a domain address such as
  `contact@tssrcouncil.com`. **📝 Content** — change once the mailbox exists; the address is set in
  `src/lib/constants/site.js` (used by the footer, FAQ and privacy pages) and also hard-coded in
  `ContactView.jsx`, `AboutInfo.jsx` and `app/contact/page.jsx`.
- Footer now also links Privacy Policy, Franchise Terms & Conditions and Refund Policy (audit #12).

## 9. Master list — every issue, with status after the fixes (December 2026)

"(draft copy)" means the text was written during the fix and TSSR Council should confirm it.

| # | Issue (audit) | Priority | Status on `feature/nextjs-migration` |
| --- | --- | --- | --- |
| 1 | Three different legal-authority narratives | Critical | ⚠️ Open / 📝 Content — only TSSR can say which legal statement is correct; copy unchanged |
| 2 | No robots.txt / sitemap.xml | Critical | ✅ `app/robots.js`, `app/sitemap.js` (now also lists `/faqs`, `/privacy-policy`) |
| 3 | One generic title tag, no meta description | Critical | ✅ Per-page title, description, canonical, Open Graph |
| 4 | Client-rendered SPA | Critical | ✅ Real URLs, server-rendered HTML |
| 5 | Placeholder "mutfuncto" text | Critical | ✅ Replaced (draft copy) |
| 6 | TSSR / TSCC naming duality; About Us never mentions TSCC | Critical | 🟡 About Us now explains that TSCC is a division of TSSR Council and links to `/tscc` (wording from TSSR's own FAQ PDF). The home-page "Autonomous Body" wording is part of #1 |
| 7 | Certificate Verification buried in Services | Critical | ✅ Now in the new "Students" menu and footer column (and the home hero button) |
| 8 | Franchise / State Franchise / ATC / Accreditation relationship never explained | Critical | ⚠️ Open / 📝 Content — TSSR must describe how they differ |
| 9 | Home hero has no CTA for training centres | Critical | ✅ "Get Franchise" button → `/franchise` (headline unchanged: brand copy is TSSR's decision) |
| 10 | Broken images on the Study Centres page | Critical | ✅ Not reproduced: every image on every page loads on the new build (checked all 19 pages) |
| 11 | Accreditation logos without verification links, numbers, dates | Critical | ⚠️ Open / 📝 Content — needs certificate numbers, dates and verification URLs |
| 12 | No Terms / Privacy / Refund policy visible | Critical | ✅ Footer now links Privacy Policy (new `/privacy-policy`, draft copy), Franchise Terms & Conditions and Refund Policy (existing PDFs) |
| 13 | Courses page duplicates home cards; titled "Archives: Courses" | High | 🟡 Heading now "TSSR Courses" with a course subtitle; a real catalogue needs the course data (cards are still shared with the home page) |
| 14 | Course card titles/descriptions mismatched | High | ✅ Paramedical and Management descriptions rewritten to match their titles (draft copy) |
| 15 | State Franchise mixes states, a UT and a city | High | ✅ "New Delhi" → "Delhi", "Hyderabad" → "Telangana" (please confirm Telangana is the intended state franchise) |
| 16 | No fees, eligibility, documents for franchise / ATC | High | ⚠️ Open / 📝 Content |
| 17 | No structured data (Organization, WebSite, ContactPoint, Course) | High | ✅ `EducationalOrganization` (with contact point), `WebSite`, `BreadcrumbList`, `Event`, plus new `Course` list on `/course` and `FAQPage` on `/faqs` |
| 18 | Vague 3-step franchise titles | High | ✅ "Initial Discussion → Choose the Right Courses → Grow as an Education Leader" |
| 19 | Contact email is Gmail | Medium | ⚠️ Open / 📝 Content — needs a domain mailbox; then change `siteConfig.email` and the 3 other places listed in §8 |
| 20 | "Services" menu has 11 ungrouped items | Medium | ✅ Replaced by audience menus: Students, Training Centres, Gallery & Events (§4) |
| 21 | No breadcrumbs | Medium | 🟡 Breadcrumb structured data for search engines; a visible breadcrumb would change every page header |
| 22 | No FAQ content | Medium | ✅ New `/faqs` page from TSSR's FAQ PDF, in the Courses menu and footer, with `FAQPage` structured data |
| 23 | "Readmore" link text generic for screen readers | Low | ✅ Each link has an `aria-label` naming the course; it now opens the course list PDF |

**Summary:** of 23 issues, **16 fixed**, **3 partly fixed**, **4 open**. All open ones need content or a
decision from TSSR Council. The extra problems shown in the PDF's screenshots (Download Result 404,
footer Certificate Verification link, Download Franchise button, "Get Admission", "Readmore", social
icons, X/WhatsApp in the header) are fixed; the X icon is hidden until there is an account URL.

## 10. What still needs TSSR Council

Everything left needs content or a decision; the code side is ready.

1. **Content to supply**
   - one legal-status statement with registration numbers that can be checked (#1);
   - how Franchise / State Franchise / ATC Registration / Accreditation differ (#8);
   - accreditation certificate numbers, dates and verification URLs (#11);
   - franchise fees, eligibility and required documents (#16);
   - a domain email address (#19); the X (Twitter) profile URL, if any; the Franchise Proposal PDF (O5);
   - the real figure for "50k Testing Centres" vs "1000+ ATCs" (O7).
2. **Draft copy to confirm:** home "Certificate" card (#5), Paramedical and Management course
   descriptions (#14), franchise step titles (#18), Telangana in the State Franchise list (#15),
   the WhatsApp number (customer-care number), and the Privacy Policy page (#12).
3. **Design decisions:** home hero headline (#9), visible breadcrumbs (#21),
   a real course catalogue (§6, #13).

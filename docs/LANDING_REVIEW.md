# Landing site review: markyos.com (staging), 5 Dec 2026

Report only. No code, content, CMS data or config was changed. Checked on staging (read-only) and on a local copy (forms tested there, data deleted). Branch reviewed: `release/staging-v1` at `e9ec858`. Screenshots: `docs/review-screens/` (38 PNGs: home, pricing, blog, contact and help in both languages at 360, 768, 1024 and 1440).

## 1. Executive summary

**Overall health: good foundations, a weak sales path.** Every route answers (46 pairs, 98 URLs, all 200). The contact form, newsletter and waitlist, page views, help search, CMS articles and drafts, redirects and the revalidate webhook all work end to end. `npm run check` and `next build` pass. No secrets are in the client bundles, drafts are not public, and the CMS has no public sign-up.

The damage is in the path from interest to a paid account. Freelancers are signed up as Studio. Prices are kept in a file rather than read from billing. Custom domains are sold before they work. The legal pages are still placeholders. The **brief's context is out of date**: the CMS is now the platform's Django `content` app (not Payload), and the live prices are Free, Freelancer $12, Studio $29, Company $19 per brand (open question Q1).

**Several "known issues" are refuted:** no Project Pass or Stripe appears anywhere; the waitlist returns 202 and stores the row; every `.env.example` key is read; the token-sync script is gone.

**Top 10, ranked by impact on sign-ups, trust and security**

| # | ID | Problem | Severity |
|---|---|---|---|
| 1 | UX-1 / INT-1 | Every Freelancer button sends `type=studio`, so freelancers start a $29 Studio trial instead of the $12 plan; `/start` has no Freelancer card | Critical |
| 2 | COPY-1 / COPY-2 | Custom domains are sold as included (Studio "before handoff", Company, "Publish on your link or domain"), but they are switched off for customers | Critical (false claim) |
| 3 | COPY-3 / CODE-1 | Every price and limit is typed in `content/pricing/plans.json`, not read from `/billing/plans/`. They match today, but nothing keeps them in step, and `check:pricing` tests a dead path | Critical (risk of a wrong price) |
| 4 | COPY-5 | Terms and Privacy still say "the full text is being written before launch", while paid plans are sold through PayPal in production: no refund, VAT or governing-law text | High (trust, legal) |
| 5 | SEO-1 | Every canonical, hreflang, sitemap URL and JSON-LD points at `markyos.com`, which 308-redirects to `www.markyos.com` | High |
| 6 | SEC-1 | The contact limit resets when the User-Agent changes; each message sends an email, so the inbox and Brevo quota (300/day, shared with staging) can be drained | High |
| 7 | UX-3 / UI-1 | Six article links (3 pages × 2 languages) return 404; `/help`, `/guides` and `/whats-new` are empty dead ends linked from the footer | High |
| 8 | UX-2 / UI-3 / INT-4 | Visitors state who they are three times (hero, `/start`, the app's type step); `plan=` is never passed, so pricing intent is lost | High |
| 9 | INT-5 | With no `CONTENT_API_URL`, CI builds and local `next start` read the **production** API | High |
| 10 | UX-5 / COPY-6 / COPY-7 | Launch-phase contradictions: "Live at launch, February 2027" and "Beta pricing locked for 12 months" on a public site, and trial limits that the backend doesn't apply | High |

Also notable:
- **Performance:** mobile Lighthouse performance is 65 (Arabic home) to 84. LCP is 4.2–5.0 s because the hero waits for its entrance animation, and the blog takes 8.2 s on a raw ~400 KB PNG.
- **Font:** Arabic renders in Thmanya Sans, not IBM Plex Sans Arabic. This needs a decision (UI-4).
- **Accessibility:** focus isn't trapped in the mobile menu, the focus ring is 2.76:1, and some tap targets are under 44px.
- **SEC-2 and SEC-3:** anonymous writes to signups and page views have weak limits.

## 2. Integration matrix

| Feature | Frontend | Backend | Connected end to end | Status | Gap |
|---|---|---|---|---|---|
| Contact form | `/contact` ContactForm → `POST /api/contact` (`src/app/api/contact/route.ts`) | `POST content/public/contact/`, needs the signed `X-Content-Key`; stores a `ContactMessage` and emails `CONTACT_INBOX` | Yes. 202, row id 1 stored, console email to the inbox with Reply-To set | Fully integrated | Rate limit can be bypassed (SEC-1). The 503 fallback shows a hard-coded Gmail inbox (CODE-7) |
| Newsletter (resources) | SignupForm → `POST /api/waitlist` with topic `newsletter` | `POST content/public/signups/` → `WebsiteSignup` (get_or_create) | Yes. UI showed "You're subscribed", rows 8 and 11 stored, a duplicate submission stored nothing new | Fully integrated | Backend accepts unsigned writes (SEC-2). No double opt-in |
| Waitlist (moodboards, beta studio/company) | same route, topic `moodboards` or `type` | same endpoint | Yes. Row 9 stored. Beta types are not shown while the phase is `public` | Fully integrated | The old "501, stores nothing" claim is **refuted** |
| Page views | `Analytics.tsx` (consent `mk-consent=all`) → `POST /api/track` → signed `content/public/pageviews/` | `PageviewIngestView`, key checked, 404 when unsigned | Yes. Rows 1627–1629 stored | Integrated, with a bug | Arabic views are stored with an empty locale (INT-3). Anyone can inflate the counts (SEC-3) |
| Revalidate webhook | `POST /api/revalidate`, checks the hashed key in constant time, 404 when unsigned | `notify_site()` runs on commit after publish or unpublish (`services.py:276,320,332`), plus help center workflow | Partly. A signed call returned 200 `{"revalidated":["/ar/blog","/en/blog"]}`. Unsigned → 404. Bad path → 400 | Fully integrated (handler) | Publish → webhook not exercised, because that needs a CMS edit |
| Help search | HelpSearch → `GET /api/help/search` → signed `help/public/search/` | helpcenter `_SearchView`, VisitorThrottle | Yes. 13 results for "brand". Backend down → 502 and a localized unavailable state | Fully integrated | — |
| Help search click / feedback | `/api/help/search/click`, `/api/help/feedback` (httpOnly `mk_help` cookie scoped to the route) | `HelpSearchQuery` id 10 (clicked), `HelpFeedback` id 13 | Yes. 204 and 201 | Fully integrated | — |
| CMS articles (blog, guides, compare, what's new) | ISR every 1 h, tag `content` (`djangoClient.ts:57`) | `content/public/<kind>/` returns the published snapshot only | Yes. Drafts are not public: unpublished `brand-decay-…` → API 404, page 404, not in the sitemap | Fully integrated | A slug that was never built returns a bare framework 500 while the backend is down (CODE-6) |
| CMS draft preview | `/[lang]/preview/[token]`, force-dynamic, `no-store`, `noindex` | signed token, 7-day max_age | Yes. A garbage token → 404 with noindex and private, no-store headers | Fully integrated | — |
| CMS redirects | `proxy.ts` → `content/public/redirects/` (cached 60 s, local paths only) | `PublicRedirectListView` | Yes. Read at runtime | Fully integrated | — |
| Help center pages | `/help/**`, ISR 1 h, tag `content` | helpcenter public views | Yes. 200 in both languages | Fully integrated | — |
| Pricing figures | `/pricing` and the home page read **`content/pricing/plans.json`**. Only `launchOfferOn()` reads `/billing/plans/` (`pricing/page.tsx:82`) | `/billing/plans/` (catalog: Freelancer 1200, Studio 2900, Company 1900 per brand, yearly 10×) | **No.** Figures are a second, hard-coded copy | Frontend only (figures) | CODE-1. Rendered figures match today ($12/$29/$19, yearly $120/$290/$190). Add-on scope differs (INT-2) |
| Auth links | Header and pricing → site `/start?type=` → app `/signup?type=&lang=`. `/login` and `/signup` redirect to the app. `/admin` → app `/admin/cms` | The app reads `?type=` (`use-signup-form.ts:36`) and ignores `plan` | Partly | Broken for Freelancer | INT-1. No `plan=` is ever sent (INT-4) |
| Launch offer bar | `currentLaunchOffer()` always returns `null` (`current-pricing.ts:363`) | `launchOffer` in `/billing/plans/` | No | Frontend only (dead) | E-list |

## 3. Issue log

Severity: Critical = broken feature, data not saved, wrong price, false claim, or security gap.

### 3a. Integration, code and security

| ID | Page/Feature | Type | Issue | Severity | Language | Viewport | Evidence | Root cause | Recommendation | Effort |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-1 | Pricing (Freelancer card), `/start` | Integration | The Freelancer "Try 14 days free" button links to `/start?type=studio`. The app then preselects **Studio**, so a freelancer signs up as the wrong account type. `/start` has no Freelancer card at all. | High | Both | All | Rendered `/en/pricing`: 7 CTAs `href="/en/start?type=studio"`, 0 freelancer. `src/lib/pricing/v5.ts:174-175`. `src/components/public/v5/StartChooser.tsx` (studio and company only). App `use-signup-form.ts:36-37` accepts `freelancer` | `ctaFor` collapses every non-company plan to studio | Map freelancer → `type=freelancer`. Add a Freelancer card to `/start`, or decide that freelancers sign up as studio and say so | S |
| INT-2 | Pricing, "When you need more" | Integration | Add-ons (`extraMember` $8, `moreBrands` $10) are shown on the **Freelancers** tab, and the line says "Add-ons are billed monthly, on paid plans only". The backend sells them to Studio only: `freelancer.addons = {}`. | Medium | Both | All | `content/pricing/plans.json` `addOns.*.tabs: ["freelancers","studios"]`. `/billing/plans/` response `"freelancer":{…"addons":{}}`. `catalog.py:96-126` | Add-on scope comes from local JSON, not the API | Read add-ons from `/billing/plans/types.<type>.addons`, or say "Studio add-ons" on that tab | S |
| INT-3 | Page-view analytics | Bug | Arabic page views are stored with an empty locale. Arabic URLs have no `/ar` segment in the browser, so `locale` is undefined. | Medium | AR | All | Row 1628 `/pricing` locale `''`, row 1629 `/about` `en`. `src/components/public/Analytics.tsx:44-49` | Locale is taken from the first path segment only | Use `document.documentElement.lang` or default to `ar` | S |
| INT-4 | Auth handoff | Integration | The site never sends `plan=` and the app ignores it, so paid-plan intent is lost between pricing and signup. The brief expects `/start?type=&plan=`. | Medium | Both | All | No `plan=` in any rendered href. `check-pricing.mjs` forbids `?plan=`. The app reads only `type` and `lang` | Product decision (start free and trial), never written down | Record the decision in OPEN-DECISIONS, or pass `plan` and have the app open the trial on it | S/M |
| INT-5 | Build / CI / local `next start` | Config | With no `CONTENT_API_URL`, a production-mode server (CI build, CI `next start`, local `next start`) falls back to **`https://api.markyos.com`**, so it reads, and would write contact, signup and page-view data to, production. CI sets no `CONTENT_API_URL`, while check-help scripts assume "CI builds without a backend". | High | — | — | `src/lib/content/connection.ts:4-8` (fallback for non-dev, non-preview), `appUrls.ts:9` (local → prod app), `.github/workflows/checks.yml:31-40` (no CONTENT_API_URL), `scripts/check-help.mjs:20` | The fallback picks production for any unknown environment | Throw when `CONTENT_API_URL` is unset outside production on Vercel, or make CI point at staging or a stub | S |
| CODE-1 | Pricing source of truth | Code quality / rule | Prices and limits live in `content/pricing/plans.json` (12/29/19, add-ons, trial 14, launch 30%). This breaks "prices come only from `/billing/plans/`". `check:pricing` reports "both locales render from /billing/plans/", but it tests the `PricedBlock`/`current-pricing.ts` path, which no page uses any more. | High | Both | All | `content/pricing/plans.json`. `src/components/public/pricing/data.ts:1`. `src/lib/pages/registry.ts:7`. `scripts/check-pricing.mjs:55-62` ("v5 mode… held back until checkout sells v5.2"; v5.2 checkout has since shipped). `content/pages/*/pricing.ts` is empty | v5.2 was built ahead of billing, and the stopgap stayed | Feed v5 cards from `getPlans()`. Keep only the copy in JSON. Make check:pricing fail on numbers in plans.json | M |
| CODE-2 | Dead pricing and offer path | Dead code | `PricedBlock` (the only `getPlans()` consumer), most of `content/current-pricing.ts` (366 lines), `OfferBlock`/`Countdown`/the AnnouncementBar offer branch (`currentLaunchOffer` always returns `null`) and the teaser builders are no longer reached by any page. | Medium | — | — | `content/current-pricing.ts:363-366`. Only legal pages are left in `content/pages/*`. `PricedBlock.tsx:28` | v5 replaced the block system | Delete after CODE-1, or wire the offer bar to `launchOffer` | M |
| CODE-3 | Help components | Duplicate | Two Help UIs. `components/features/help/*` (HelpBrowser, SearchBox, ArticleList, CategoryTiles, useHelpSearch) plus `editorial/HelpIndex.tsx` are reached only by `ArticleIndex` with `collection==="help"`, which no route renders. `/help` uses `components/public/help/*`. | Low | — | — | `editorial/ArticleIndex.tsx:24-25`, `app/[lang]/help/page.tsx:6` | Help center replaced the CMS "help" collection | Delete the old set and the `help` CMS collection branch | S |
| CODE-4 | Comments and docs | Stale | Stale doc comments: duplicated JSDoc blocks (`djangoClient.ts:36-43`, `billing/plans.ts:57-63`); Analytics says "no cookie, so there is no banner" while it is consent-gated; contact comment still mentions waitlist 501; docs still describe token-sync and `markyosmvp`. | Low | — | — | `Analytics.tsx:12-13`, `docs/STACK-DECISIONS.md:28,463`, `HANDOFF.md:12,134`, `content/mocks.ts:667` | Drift | Clean up in one pass | S |
| CODE-5 | Arabic a11y labels | i18n | English `aria-label`s render on Arabic pages: "Main", "Breadcrumb", "English today". | Low | AR | All | `navbar/Header.tsx:64`, `MobileNav.tsx:158`, `editorial/ArticleView.tsx:55`, `pages/PageView.tsx:22`, `platform/arabic/page.tsx:33` | Literals outside the copy files | Move to copy | S |
| CODE-6 | CMS outage, uncached slug | Error handling | While the backend is down, a CMS URL not already cached returns HTTP 500 with Next's bare `__next_error__` document, not the bilingual `error.tsx`. Cached and built pages kept serving 200. | Medium | Both | All | `curl /en/blog/never-built-slug` → 500 with `<html id="__next_error__">`; log `[cms] get blog/never-built-slug unavailable: fetch failed`. `django.ts:72-80` rethrows at runtime | The throw happens in metadata or the page before any boundary. There is no `global-error.tsx` | Catch it in `generateMetadata` and return 503 with the localized error view. Add `app/global-error.tsx` | S |
| CODE-7 | Contact fallback / defaults | Hard-coded | `CONTACT_INBOX` falls back to `markyos.web@gmail.com` in both site and backend, and the 503 body hands that address to the browser. Both `.env.local` and the backend `.env` leave it unset. | Low | Both | — | `src/lib/contact.ts:145`. `contact/route.ts:66` (503 body `"inbox":"markyos.web@gmail.com"` seen). Backend `config/settings/base.py:653` | Placeholder default | Set `CONTACT_INBOX` per environment (hello@ domain address). Drop the hard-coded fallback | S |
| SEC-1 | Contact rate limit | Security | The 5/hour contact limit is keyed on the site's visitor hash (IP + **User-Agent**). Changing the UA resets it, and each message sends one email: an inbox and Brevo quota (300/day) can be exhausted. | High | — | — | 6 posts with one UA → `202 202 202 202 202 429`, then a new UA → `202` (ContactMessage ids 2–7). `src/lib/visitor.ts:30-37,51-57`. Backend `content/site.py:25-37`, `base.py:273` | Rate-limit identity includes a client-controlled header | Key on IP only (hash IP alone for the limit), and add a global per-day cap on contact emails in `services.email_contact` | S |
| SEC-2 | Signup endpoint | Security | `content/public/signups/` accepts **unsigned** anonymous writes directly on the API (bypassing the site's validation and honeypot) at 30/min per IP. The list can be filled with arbitrary addresses. There is no double opt-in. | Medium | — | — | Direct `curl` without key → `202`, row 10 stored. `apps/content/views.py:616-634` (no `signed()` check, unlike ContactView `:649`). `base.py:271` | Signing is enforced for contact only | Require `signed(request)` like contact. Lower to about 5/hour per visitor. Consider confirm-by-email before marketing use | S |
| SEC-3 | Page-view ingest | Security | `/api/track` is open: any client can POST unlimited views, which the site signs and forwards. All views share one backend bucket (`content_ingest` 600/min keyed on the site server IP), so a flood both fakes traffic and drops real views. Only a UA bot regex filters. | Medium | — | — | `src/app/api/track/route.ts:52-101` (no limit). `views.py:171-186` (ScopedRateThrottle, not VisitorThrottle) | No per-visitor limit on ingest | Send `X-Visitor` and use VisitorThrottle on ingest, or dedupe per visitor+path per minute | S |
| SEC-4 | Security headers | Security | Headers present: nosniff, Referrer-Policy, XFO DENY, `frame-ancestors 'none'`, Permissions-Policy. Missing: no CSP beyond frame-ancestors, no HSTS in config (Vercel adds HSTS on its domains). | Low | — | — | `next.config.ts:18-24`. Response headers on `/en/start` | Deferred (comment says inline scripts need an audit) | Add a CSP in report-only mode first | M |
| SEC-5 | Django admin exposure | Security | `api.markyos.com/admin/` (Django admin login) is public. The site's `/admin` correctly 307s to app `/admin/cms`, and the CMS APIs return 401 anonymously. There is no public CMS signup: access is only through `is_admin`, `is_content_manager` or a `ContentRole`. | Low | — | — | `/admin/login/` → 200. `content/articles/`, `content/signups/` → 401. `apps/content/access.py:23-33` | Default Django admin URL | Restrict by IP, move the path, or require 2FA for staff | S |

Confirmed or refuted, from brief B:
- **Retired "Project Pass" or Stripe on pricing: refuted.** Rendered AR and EN pricing, home and solutions pages contain neither. The only "project pass" match is the phrase "brand project **passes** the same stops" (`content/en/home.json:21`). Copy says PayPal.
- **Waitlist returns 501 and stores nothing: refuted.** It returns 202 and the row is stored (8, 9, 11). It returns 503 `storage_unavailable` only when the backend is down.
- **Stale token-sync path: mostly fixed.** No sync script exists, and `browser-lib.mjs` no longer points at `markyosmvp`. Only docs remain (CODE-4).
- **Unused R2 or Better Auth vars in `.env.example`: refuted.** Every `.env.example` key is read in code.
- **Plans vs catalog: match on figures.** Free; Freelancer $12; Studio $29 (5 seats = owner + 4 editors); Company $19 per brand; yearly 10×; trial 14 days. The figures come from `plans.json`, not the API (CODE-1). Add-on scope differs (INT-2).

### 3b. UI, RTL, accessibility, performance and SEO (live staging)

Severity: Critical / High / Medium / Low. Effort: S (under a day), M (a few days), L (crosses systems). Evidence paths: PNGs are in `landing-frontend/docs/review-screens/`, JSON files are next to this report, and code paths are in `landing-frontend/`.

| ID | Page/Feature | Type | Issue | Severity | Language | Viewport | Evidence | Root cause | Recommendation | Effort |
|---|---|---|---|---|---|---|---|---|---|---|
| SEO-1 | Whole site (production) | SEO | Production canonical, hreflang, og:url, sitemap `<loc>`, robots `Host:` and JSON-LD all use the apex `https://markyos.com`, but the apex 308-redirects to `https://www.markyos.com`. Every canonical points at a redirect, and the sitemap lists URLs that redirect. | High | Both | All | `curl -I https://markyos.com/` → 308 `location: https://www.markyos.com/`; `www.markyos.com` home: `<link rel="canonical" href="https://markyos.com"/>`, hreflang `https://markyos.com/en`; `markyos.com/robots.txt` has `Host: https://markyos.com` | The Vercel domain setting (www is primary) disagrees with the site URL the app builds from (`src/lib/seo.ts` pageUrl / site URL env) | Pick one host. Either make the apex primary in Vercel (www → apex) or set the production site URL to `https://www.markyos.com`. Then re-check the canonical, sitemap and robots output | S |
| UI-1 | CMS articles | Broken links | 3 internal links in article bodies go to pages that don't exist (404), in both languages: `/blog/rebrand-or-refresh`, `/guides/brand-handoff-checklist`, `/guides/brand-project-scope` | High | Both | All | `links.json`; sources `/blog/visual-identity-components`, `/blog/pricing-brand-identity-projects` (+ `/en/…`) | Article copy links to posts and guides that were never published (the guides list is empty) | Publish the targets or remove the links in the CMS. Add a CI or cron link check that crawls the sitemap and fails on internal 404s | S |
| RTL-1 | CMS article H1 (`/blog/rtl-design-mistakes`) | RTL | An Arabic heading that starts with a Latin word lays out left-to-right: «RTL ليس قلباً للصفحة: أخطاء الاتجاه…» shows as "ليس قلباً للصفحة: أخطاء RTL / الاتجاه…". The block sits on the left edge and the reading order is broken. This is on the article about RTL mistakes | Medium | AR | All (tested 360–1440) | `ar-blog-rtl-h1-1440.png`; `shots.json` "LATINFIRST H1" | `unicode-bidi: plaintext` on `[dir=rtl] h1…p…li` (`tailwind/components/bidi.js` ~L40) takes the direction from the first strong character, which here is Latin "RTL" | For text whose language is known (CMS title, excerpt, body in the AR locale), set `dir="rtl"` on the element, or leave h1 and CMS fields out of the plaintext rule. Keep plaintext only for strings that may be in either language. Audit the other CMS titles that start with Latin (Frontify, ChatGPT…) | S |
| UI-2 | Help Center, Guides, What's new | Dead end | `/help` has no categories or articles on staging (the API returns empty lists). `/guides` and `/whats-new` are placeholder pages. All three are linked from the footer, and `/help` is in the sitemap | Medium | Both | All | `ar-help-360.png`, `en-help-1440.png`; `GET api-staging…/help/public/home/?locale=ar` → `{"categories":[]…}` | Content not published on staging | Publish Help Center content before launch, or hide these footer links until each section has content | M |
| UI-3 | Home and feature CTAs → `/start?type=…` | Funnel | The main CTA "أصمّم هويات لعملائي / I design brands for clients" goes to `/start?type=studio`, and that page asks the same "what do you do with brands?" question again. The `type` param is ignored, so the visitor chooses twice | Medium | Both | All | Visit `/start?type=studio`: same 2-choice screen, links to `app-staging…/signup?type=studio&lang=ar` | `src/app/[lang]/start/page.tsx` doesn't read `searchParams.type` | When `type` is set, preselect it or link/redirect straight to the matching app signup URL | S |
| UI-4 | Typography (all pages) | Consistency | Arabic renders in **Thmanya Sans**, not IBM Plex Sans Arabic. Computed `font-family: thmanya, "thmanya Fallback", "IBM Plex Sans Arabic", …`. `document.fonts` only loads thmanya 400/500/700, and Plex is never fetched. The app switched its Arabic to Plex on 2026-11-19, so the site and the app now use different Arabic faces | Medium (decision) | AR (and Arabic inside EN pages) | All | `crawl.json` bodyFont; `src/app/fonts.ts:13-20,49-56`; `docs/design-brief.md:23,69-72` ("Keep … Thmanya Sans for Arabic"); `markyos-frontend/docs/MARKYOS_UI.md:328` | Deliberate in the site's brief, which conflicts with the review's requirement that Arabic be IBM Plex Sans Arabic | Owner decides: either switch the site to Plex (reorder `--font-arabic`, preload Plex, drop the Thmanya preloads) to match the app, or record that the site keeps Thmanya. Today the brief and this review's requirement disagree | S |
| A11Y-1 | Mobile menu (`MobileNav.tsx`) | Keyboard | With the full-screen menu open, Tab leaves the sheet and moves through the hidden page behind it (body scroll is locked, so the focused items can't be seen). Esc closes the menu but leaves focus on a link in the now-hidden sheet instead of the toggle | Medium | Both | 360 | `nav2.mjs` run: `IN:…ابدأ مجاناً | OUT:أصمّم هويات…` (32 OUT steps); after Esc, `activeElement` = sheet link | No focus containment, and focus isn't restored on close | Make the sheet a modal disclosure: contain focus (or `inert` on `main`/`footer` while open) and on Esc/close move focus back to `.mk-nav-toggle` | S |
| A11Y-2 | Focus ring (site-wide) | Contrast | The blue focus outline `#0033FF` on the page background `#09090B` is **2.76:1**, below the 3:1 non-text contrast minimum (SC 1.4.11). The grey ring on Log in / language link is 6.2:1 | Medium | Both | All | `nav2.mjs`: `blue focus vs bg 2.76` | `--accent` is used as the focus colour on a near-black canvas | Use a lighter focus token (e.g. the `--mk-blue-edge`/#33B5FF family, at least 3:1) or add an outer white/blue double ring | S |
| A11Y-3 | Horizontally scrollable tables | Keyboard | Tables inside `overflow-x-auto` (home problem/compare/brain tables, `.mk-v5-swipe`, pricing table, article `.mk-prose-table`, brand-brain) can't be scrolled with the keyboard: axe `scrollable-region-focusable` (serious) | Medium | Both | 360 (and 768 where they scroll) | `a11y.json` `/@360` (3), `/en@360` (4), `/pricing@360`, `/blog/rtl-design-mistakes@360` | Scroll wrapper has no `tabindex`, role or label | Add `tabindex="0" role="region" aria-label="…"` to `.mk-table-shell` / `.mk-prose-table` wrappers (with a visible focus ring) | S |
| A11Y-4 | Touch targets | Mobile | Still below 44 px: language switch 48×30; footer links 148×36; mobile-menu rows 38 px (one 30); inline text CTAs ("كل المزايا" 65×28, "المقارنات كاملة" 78×16, "كل التفاصيل والحدود" 120×18). Note that 44 px is AAA (2.5.5) or the brief's own §10 rule; WCAG 2.1 AA itself has no target-size criterion | Medium | Both | 360 touch | `a11y.json` `small` lists; `src/components/navbar/LangSwitch.tsx`, `src/components/public/Footer.tsx` | Padding sized for desktop; `mk-tap` doesn't reach 44 | Grow the hit areas on `(pointer: coarse)`: `min-block-size: 44px` on footer and menu links and the language switch; pad inline text links | S |
| PERF-1 | Home, pricing (hero) | Performance | Mobile LCP 4.2–5.0 s. On home, the LCP element is the hero subtitle that runs an entrance animation (`data-enter`, opacity/blur/transform), so LCP waits for the animation. AR home TBT 560 ms (EN 10 ms, needs a repeat run) | Medium | Both | Mobile | `lh-home.json`, `lh-en-home.json`, `lh-pricing.json` | Above-the-fold text starts at opacity 0 / blurred; render-blocking CSS (3 chunks) | Render the hero h1 and subtitle visible on first paint (animate only below-the-fold reveals, or animate transform only, from opacity 1). Look at inlining critical CSS | M |
| PERF-2 | CMS article hero image | Performance | Blog LCP 8.2 s. The hero is an original PNG (1600×900, about 400 KB) served straight from `api-staging…/media/content/…png`, not resized and not WebP/AVIF | Medium | Both | Mobile | `lh-blog.json`: modern-image-formats 357 KB, uses-responsive-images 319 KB, unsized-images | `next/image` with `unoptimized` or a remote loader that passes the original; CMS stores PNG | Allow-list the API media host in `images.remotePatterns` and let `next/image` optimise, or have the CMS save WebP derivatives (as the app's moodboard thumbs do) and send `sizes` | S–M |
| UI-5 | Headings | Consistency | Display h1 differs from page to page: home 66 px/500; pricing, contact and brand-brain 66 px/700; blog, start and help 44 px/500. The brief says display is 700 | Low | Both | 1440 | `styles.mjs` output | Hero components set their own size and weight | Use one `mk-display` token for page heroes, and a documented smaller one for utility pages | S |
| UI-6 | Form fields | Consistency | Help search is an underline field (radius 0, transparent, 40 px). The contact form uses boxed filled fields (radius 10, 43–44 px). The app's rule is underline fields | Low | Both | All | `styles.mjs`; `ar-contact-360.png`, `ar-help-360.png` | Two field styles in the site kit | Pick one field style shared with the app (underline per the app's field rule) | S |
| UI-7 | Buttons | Consistency | Most buttons have a 10 px radius, but brand-brain secondary buttons are 14 px, and small buttons use a 13 px label (14 px elsewhere) | Low | Both | 1440 | `styles.mjs` (`/platform/brand-brain` r=14px; pricing/help 32h fs=13px) | Local overrides | Use the button radius and size tokens only | S |
| UI-8 | Cookie banner | Layout | At 360 the banner covers about a fifth of the screen, including the first contact fields, until it's dismissed | Low | Both | 360 | `ar-contact-360.png` | Fixed banner with long copy | Make it more compact on phones (one line + buttons) | S |
| UI-9 | Unknown URLs | 404 | An unknown `/en/...` URL gets the global 404 with `lang="ar" dir="rtl"`: a bilingual page with no header or footer, no description and no hreflang. Unknown slugs inside a section (e.g. `/en/blog/x`) get the proper localised 404 | Low | EN | All | `crawl.json` `/en/this-does-not-exist` lang=ar | `src/app/global-not-found.tsx` can't see the locale | Read the locale from the path in global-not-found (or route `/en/*` misses through `[lang]/not-found.tsx`) | S |
| UI-10 | `/ar/` | Redirect | Two hops: 308 → 301 → `/` | Low | AR | — | `links.mjs`: `/ar/ 308→301→200` | trailingSlash redirect runs before the proxy's `/ar` rule | Handle `/ar/` in one redirect | S |
| RTL-2 | Header | i18n | On Arabic pages the nav landmarks are labelled in English (`aria-label="Main"`, twice), and the logo link is `aria-label="Markyos"` rather than «ماركيوس» | Low | AR | All | `src/components/navbar/Header.tsx:54,64`; `MobileNav.tsx:158` | Hard-coded strings | Localise the aria-labels from the dictionary | S |
| RTL-3 | Language switcher | i18n | It keeps the same page (checked on pricing, blog, platform, help search, contact) but drops the query: `/help/search?q=x` → `/en/help/search`, `/contact?topic=support` → `/en/contact` | Low | Both | All | `kbd.mjs` output | `LangSwitch` builds the href from the pathname only | Carry the search params (and the hash where it matters) across | S |
| A11Y-5 | Home "stages" and brain table | Contrast | Inactive scroll-stage text is 4.2:1 at 18 px regular (EN home, 1440). The brain-table cells measured 2.08:1, but only during their reveal animation (after it they read fine, see `en-home-brain-table-1440.png`) | Low | Both | All | `a11y.json` `/en@1440` color-contrast | The dimmed-inactive design state | Raise inactive stage text to at least 4.5:1 (e.g. `--text-muted`) | S |
| A11Y-6 | Pricing | Structure | Heading order h1 → h3 (plan cards are h3 with no h2 above them) | Low | Both | All | axe `heading-order` on `article[aria-label="المجانية"] > h3` | Missing section heading | Add a (visually hidden) h2 such as "Plans" or make the plan names h2 | S |
| A11Y-7 | Home brain table / Contact | Structure | Empty `<th scope=col>` in the brain table; on contact, a duplicate landmark without a unique name (`.pb-8`) | Low | Both | All | axe `empty-table-header`, `landmark-unique` | — | Give the corner header an sr-only label; name or remove the extra landmark | S |
| PERF-3 | Fonts and CSS | Performance | Line Awesome `la-solid-900`/`la-brands-400` woff2 have no `font-display` (invisible icons while loading); 3 render-blocking CSS chunks; 14 KiB legacy JS polyfills | Low | Both | Mobile | `lh-blog.json` font-display, render-blocking-insight, legacy-javascript | Third-party CSS `@font-face`; browserslist | Override the `@font-face` with `font-display: swap` (or subset the icons to SVG); tighten browserslist | S |
| SEO-2 | `/help` | SEO | In sitemap.xml but served `noindex, follow`, which is a contradictory signal (and the page is empty, UI-2) | Medium | Both | — | `sitemap.xml`; `crawl.json` `/help` robots | `getHelpSitemap()` always emits the Help home | Only list `/help` when it is indexable (has categories) | S |
| SEO-3 | Titles | SEO | Separators and the brand name aren't consistent: " · ماركيوس" on most pages; "— Markyos" (Latin) on Arabic `/blog`, `/compare`, `/guides`, `/whats-new`; "— ماركيوس" on help. The 404 and hub-unavailable pages show an old default title («منصة واحدة للعلامة التجارية…», "At home in both languages") that doesn't match the home title | Low | Both | — | `crawl.json` titles | CMS index pages and the layout default use a different template | Use one `title.template` per locale (`%s · ماركيوس` / `%s · Markyos`) and update the default | S |
| SEO-4 | Meta descriptions | SEO | Too short or repeated: `/contact` 25 chars, `/blog` 29, `/guides` 28 (copies the H1), `/help/search` 28, `/whats-new` 38, `/security` 42. Too long: `/en/about` 263, `/about` 208 | Low | Both | — | `crawl.json` D: values | Copy | Aim for 110–160 characters, unique per page | S |
| SEO-5 | Articles | SEO | `og:type` is `website` on blog/compare articles (should be `article`, with `article:published_time`). JSON-LD is only on home (Organization+WebSite), articles (BlogPosting/Article) and legal pages (BreadcrumbList). Pricing, solutions and features have none | Low | Both | — | `crawl.json` og/ld | `pageMetadata` doesn't vary the og type | Set `og:type=article` on editorial pages; add BreadcrumbList site-wide and SoftwareApplication/Offer on pricing (from the API) | S |
| SEO-6 | Icons | SEO | `/favicon.ico`, `/apple-touch-icon.png` and the manifest return 404; only an SVG icon is declared (iOS home-screen and some crawlers ask for the PNG/ICO) | Low | Both | — | `links.mjs` 404s | Only `app/icon.svg` exists | Add `app/favicon.ico` and `app/apple-icon.png` (from the brand mark) | S |
| SEO-7 | 404 metadata | SEO | Localised 404s keep the home page's canonical (`/` or `/en`) and og:url. They are `noindex`, so the impact is small | Low | Both | — | `crawl.json` `/blog/rebrand-or-refresh` canonical `~/` | Layout metadata inherited | Leave out the canonical and og:url on not-found | S |

**Checked and fine:** `<html lang/dir>` is right on every routed page (ar/rtl, en/ltr). Every page has exactly one h1. All images have an alt attribute. Hreflang is on every page in both directions (`en`, `ar`, `x-default` → Arabic) and agrees with the sitemap's `xhtml:link`. The language switcher keeps the same page. The skip link works. There's a visible focus outline on every stop. Desktop dropdowns open with Enter, Tab moves into the panel, and Esc closes it and returns focus to the trigger. No page-level horizontal scroll at 360/768/1024/1440 on the shot pages, except `/en/pricing` at 360 (scrollWidth 366, caused by the hidden mobile-menu sheet's "Coming soon" chip spilling 6 px; low, but it lets the page pan sideways). Contact form: every field is labelled, required fields carry `required`, autocomplete is set, and the honeypot is `aria-hidden` with `tabindex=-1`. Blank submit (with the network blocked) shows "Enter your name / email / Write your message", sets `aria-invalid`, focuses the first bad field, and sends nothing. Staging is `X-Robots-Tag: noindex, nofollow` plus `robots.txt Disallow: /`. Production (`www.markyos.com`) has no robots meta or header and its robots.txt allows crawling, so it is indexable apart from SEO-1. CSP `frame-ancestors 'none'`, HSTS, nosniff and a referrer policy are all set. Mixed Latin in Arabic paragraphs (ChatGPT, Frontify, file names) mostly lays out correctly through `.mk-bidi` / plaintext (`ar-home-chatgpt-line-1440.png`, `ar-compare-1440.png`), apart from RTL-1. The site uses no `<bdi>` or `dir="auto"`; it relies on CSS `unicode-bidi`.

### 3c. UX, conversion and copy

Severity: **Critical** means a wrong price, a false claim about a feature that isn't live, or a broken sign-up path. **High** means serious friction or a legal or trust risk. **Medium** means an inconsistency. **Low** is cosmetic.

Effort: **S** is under a day, **M** is a few days, **L** is cross-system work.

"All" in the Viewport column means server-rendered HTML that applies to every width. I did no visual pass at specific widths.

| ID | Page/Feature | Type | Issue | Severity | Language | Viewport | Evidence | Root cause | Recommendation | Effort |
|---|---|---|---|---|---|---|---|---|---|---|
| COPY-1 | `/pricing`, Studio card + comparison table; Company card + Companies comparison | False claim | Custom domains are sold as included on Studio ("Custom domain before handoff") and on Company ("Custom domain", "Password and custom domain"). No "Coming soon" chip. Custom domains are switched off for customers. | **Critical** | Both | All | `https://staging.markyos.com/en/pricing`: "Custom domain before handoffTry 14 days free"; `/pricing`: «نطاق خاص قبل التسليم». `content/en/pricing.json:61,98,175,223`; `content/ar/pricing.json:61,98,175,223`. In contrast, `src/lib/status.ts` marks `domains` as `coming`. | The pricing bullets and comparison rows are plain strings from deck v5.2, not feature ids, so `status.ts` (the "honesty layer") can't chip them. `check:pricing` doesn't look at claims. | Remove the bullets and rows, or render them through `chipFor("domains")` so they read "Coming soon". Also add a check that fails when "domain"/«نطاق» appears outside a chipped feature. | S |
| COPY-2 | `/platform/guideline-sites` | False claim | "Publish on your link or domain, or behind a password." states custom domains as available. | **Critical** | Both | All | `/en/platform/guideline-sites`; Arabic `/platform/guideline-sites`: «انشره على رابطك أو نطاقك، أو بكلمة مرور.» `content/en/platform.json:641`, `content/ar/platform.json:640`. | Same as COPY-1. This is also the earlier review's L03, only partly fixed. | Change it to "Publish on your Markyos link, or behind a password", and add a chipped "Custom domain" line. | S |
| COPY-3 | `/pricing`, home pricing section, solution pages, platform "On the plans" lines | Price source | Every figure on the v5 pages comes from a typed file, `content/pricing/plans.json`, and not from `/billing/plans/`. That covers prices 12/29/19, add-ons 8/10/8, limits, the 14-day trial, the launch offer of 30% for 3 months and "yearly = 10 months". The figures happen to match the API today. The live API is used only to switch the launch-offer strip on or off. | **Critical** (under the brief's rule that any hard-coded price is Critical; today's values are correct) | Both | All | `content/pricing/plans.json:27,44,79,100-102`; `src/components/public/pricing/data.ts:1` (`import plansJson`); `src/app/[lang]/pricing/page.tsx:23` ("Every figure comes from content/pricing/plans.json"); `src/lib/pricing/v5.ts`. Live API: studio 2900, freelancer 1200, company 1900, add-ons 1000/800/800, `launchOffer: null`. | v5.2 was built against a JSON copy of the deck. `check-pricing.mjs` only bans `$12`-style literals in copy (`"monthly": 12` gets through), and its "reads from /billing/plans/" assertions cover the legacy `current-pricing.ts` path, which no longer renders `/pricing`. | Have `src/lib/pricing/v5.ts` read prices, add-ons, brand and editor limits and the launch offer from `getPlans()`, and keep only the AI limits (which the API doesn't expose) in JSON. Alternatively, add a build check that compares `plans.json` with the live or backend catalog. | M |
| UX-1 | Home freelancer card, `/pricing` Freelancer card, `/solutions/freelancers` | Broken sign-up path | Every freelancer call to action sends `type=studio`. In the app, the visitor arrives with **Studio** preselected and starts a Studio trial at $29 instead of the Freelancer plan at $12. The `/start` chooser offers no freelancer card, and its studio card even says «استوديو، أو وكالة، أو مستقل» ("a studio, agency or freelancer"). The pricing page meanwhile says "Your new workspace starts on the plan that fits you: Freelancer, Studio or Company." | **Critical** | Both | All | `/en`: "Start as a freelancer" goes to `/en/start?type=studio`. `/en/solutions/freelancers`: "Start your first project free" goes to `/en/start?type=studio`. `content/en/home.json:96`, `content/ar/home.json:96`; `src/lib/pricing/v5.ts:172-176` (`hrefFor` returns studio for `free`/`freelancer`); `content/en/company.json:369-380` (only 2 cards); app `markyos-frontend/src/constants/accountTypes.ts` (studio/freelancer/company). | The site still models two account types, while the backend and app have three. | Send `type=freelancer` from every freelancer call to action and from the Freelancer pricing card, add a freelancer card to `/start` (or forward `?type=` straight to the app), and add `freelancer` to `check-pricing`'s type assertions. | S |
| UX-2 | Hero or pricing, then `/start`, then the app's `/signup` | Friction | The visitor states who they are three times. The `/start` page ignores the type it was given beyond highlighting a card, and the app reopens on the type step with the choice preselected and waiting for Continue. | High | Both | All | `src/app/[lang]/start/page.tsx` (`?type` only preselects); `StartChooser.tsx:27-35`; app `use-signup-form.ts:56` (`step` always starts at `"type"`). | `/start` was designed as screen 1 of a 3-screen flow, and the app later added its own type step. | When `?type` is present, link the call to action straight to `APP_URL/signup?type=…&lang=…` (no `/start` step), and have the app open on the details step when a valid type arrives. | S |
| UX-3 | Blog articles to guides and blog | Broken links | Four articles link to pages that return 404: `/blog/rebrand-or-refresh`, `/guides/brand-handoff-checklist`, `/guides/brand-project-scope` and their `/en/` versions. | High | Both | All | Linked from `/blog/pricing-brand-identity-projects` and `/blog/visual-identity-components` (both languages), e.g. «قالب «نطاق عمل مشروع الهوية» ←» and "The complete brand handoff checklist →". All six URLs return 404. | Article body links point at content that hasn't been published. | Unlink them, or publish the guides, and add a CMS link checker to `check:live`. | S |
| UX-4 | `/guides`, `/whats-new`, `/help` | Dead ends | Pages in the footer and on Resources are empty, with no next step. `/guides` says "The guides are being written." `/whats-new` says "No updates yet." `/help` shows only a search box (the staging API returns empty `categories`), while Contact says "Try the help centre first." | High | Both | All | `/en/guides`, `/en/whats-new`, `/en/help`; `GET /help/public/home/?locale=en` returns `{"categories":[],...}`. | The content hasn't been published on staging. Empty states have no call to action. | Hide empty sections from the nav, footer and Resources until they have content, or give each empty state a link (to Blog, Contact or Start free). Check whether production has help articles. | S |
| UX-5 | `/roadmap` | Launch-phase contradiction | The heading says "Live at launch, February 2027" while the site is in the `public` phase selling paid plans, and the page's own intro says "has no dates here". The Arabic heading is «متاح عند الإطلاق» with no date, so the two languages say different things. There is also a doubled "Coming soonComing soon" (heading plus chip). | High | Both (different wording) | All | `/en/roadmap`; `content/en/company.json:13`; Arabic `/roadmap`. | The roadmap copy predates the switch to public. | Rename it "Live now" / «متاح الآن», drop the date, and remove the duplicate chip on the section heading. | S |
| UX-6 | Home | CTA hierarchy | There's no single primary call to action. The hero has two equal solid buttons (an intentional audience split) next to a solid "Start free" in the header, and the page has 12 solid buttons in total. Pricing has 9. | Medium | Both | All | Count of `mk-btn … mk-solid` in the HTML of `/en` and `/` is 12 each, `/en/pricing` is 9. | Every section repeats the audience split. | Keep the hero split. Make the lower repeats outline or link buttons, and let one end-of-page call to action be the solid one. | S |
| UX-7 | Home hero | 5-second clarity | It mostly passes (see §1a below). The H1 "Studios build it. Companies live it." / «الاستوديو يبنيها، والشركة تُحْيِيها» uses "it" without saying what "it" is. The 45-word subtitle introduces Brand Brain before saying what the product does, and freelancers aren't named above the fold. | Medium | Both | All | `/en` hero; `/` hero. | Copy deck v5. | Shorten the subtitle to one line saying what it is and who it's for, and move Brand Brain to the next section. Consider naming freelancers in the eyebrow line. | S |
| UX-8 | `/en/<unknown>` | Wrong-language 404 | An unknown English URL shows the **Arabic** 404 (`<html lang="ar" dir="rtl">`, «هذه الصفحة غير موجودة…»). An unknown blog or help slug returns the `__next_error__` shell. | Medium | EN | All | `/en/platform/zz` returns 404 with `lang="ar"`; `/en/blog/zz` returns the `__next_error__` HTML. | `global-not-found.tsx` doesn't detect the `/en` prefix. | Pick the not-found locale from the path. | S |
| UX-9 | `/pricing` Enterprise card, `/contact` | Label vs destination | The "Join the waitlist" button opens the contact form (`/contact?topic=sales`). The contact topic is called "Sales and Enterprise" while Enterprise is "Coming soon". | Low | Both | All | `content/en/pricing.json` (enterprise.button); `src/lib/pricing/v5.ts:173`. | n/a | Label it "Talk to sales" / «تحدّث إلى المبيعات», or keep "waitlist" and point it at the waitlist form. | S |
| UX-10 | `/about` | Missing content | The team list shows a line with no name: "· Partner, engineering and platform." / «· شريك، الهندسة والمنصة.» | Medium | Both | All | `/en/about`; `content/en/company.json:131` (`" · Partner, engineering and platform."`). | The name was deliberately left blank in the copy. | Add the name, or remove the line. | S |
| COPY-4 | Asset library and brand voice pages (`mvp` features shown as available) | Possible false claim (unverified) | "Drop in the identity folder, and Markyos sorts the logos, fonts and colours on its own… Drop in the folder or zip" (Brand Kit Intake, `mvp`) and "Term base … CSV import" (`mvp`) are shown with no chip. I found no zip/folder intake or term-base CSV import in the app or backend. Other `mvp` items such as "auto-compose" and "question library" also lose their chip in the `public` phase. | High (Critical if confirmed not built) | Both | All | `/en/platform/asset-library`, `/en/platform/brand-voice`; `src/lib/status.ts` (`brand-kit-intake`, `voice-profile` = `mvp`); a grep of `markyos-frontend/src` and `markyos-backend/apps` found no zip extraction and no non-admin CSV import. | `status.ts` still reflects roadmap Rev 3.2. `public` mode assumes every `mvp` item has shipped. | Check every `mvp` row with the owner. Move whatever isn't built to `coming`, and the rest to `current`. | M |
| COPY-5 | Terms, privacy | Legal | Both legal pages still say "The full text is being written and reviewed before launch." Paid plans are sold through PayPal and production is live. There is no refund policy, VAT treatment or governing law. The Arabic terms are longer than the English (they mention a lawyer and list what the full text will cover). This is the earlier review's L08, still open. | High | Both | All | `/en/terms`, `/en/privacy`; `/terms` «النص القانوني الكامل لهذه الصفحة قيد الإعداد مع محامٍ قبل الإطلاق». | The legal text isn't written yet. | Publish full terms and privacy before selling more widely, and align the two languages. | M (legal) |
| COPY-6 | `/pricing` #billing | Commitment from the beta era | "Beta pricing: locked for 12 months after launch for everyone who joined the beta." / «سعر البرنامج التجريبي: ثابت 12 شهراً…». The site is public, there's no beta cohort in billing, and checkout can't honour it. | High | Both | All | `content/en/pricing.json:294`, `content/ar/pricing.json:294`. | Text carried over from deck v5.2. | Remove it, or confirm the commitment exists in billing (Q5). | S |
| COPY-7 | `/pricing` trial section vs backend | Wrong limits | The site has a "During the 14 day trial" table with reduced limits (Freelancer 3+2 analyses and 15 writing; Studio 5+3 and 25; Company 250 quick checks and 125 Ask). The backend gives **the full paid plan** during the trial (`apps/ai/limits.py`, `tier_of`: "The trial is the type's paid plan (pricing v5.2)"). The site also says "First analysis on every new project: Included", but the backend caps first analyses at 1, 3 or 10 a month (Free, Freelancer, Studio). | Medium | Both | All | `/en/pricing#limits`; `content/pricing/plans.json` `trialLimits`; `markyos-backend/apps/ai/limits.py:70-105,140-145`. | Two separate tables of limits. The AI limits aren't in `/billing/plans/`. | Pick one source: expose the AI and trial limits in `/billing/plans/` and render from that, or align the JSON with `limits.py`. Mention the first-analysis cap. | M |
| COPY-8 | Solution pages | Typed limits | Some limits are typed into the copy instead of tokens: "for 10 active brands and 5 members" and "three active brands". | Low | Both | All | `content/en/solutions.json:94,172` (prices are tokens, these limits aren't). | n/a | Use `{plans.studio.limits.activeBrands}` and similar tokens. | S |
| COPY-9 | Arabic terms | Grammar | «ندفع اليوم عبر PayPal» means "**we** pay today via PayPal". It should be «الدفع اليوم عبر PayPal» or «تدفع اليوم عبر PayPal». | Medium | AR | All | `/terms`; `content/ar/company.json:415`. | Mistranslation. | Fix the wording. | S |
| COPY-10 | Arabic `/pricing` | Term clash | The Free card says «نماذج استكشاف بلا حدود» ("unlimited discovery forms"). Everywhere else the feature is «استبيان الاكتشاف», and «النماذج» is the site's word for mockups («صانع النماذج»). The same page says «باقة واحدة لكل طريقة عمل» while every other place says «خطة». | Medium | AR | All | `/pricing` lines «نماذج استكشاف بلا حدود», «باقة واحدة…»; `content/ar/pricing.json`. | The deck was translated piecemeal. | Use «استبيانات اكتشاف بلا حدود» and «خطة واحدة لكل طريقة عمل». | S |
| COPY-11 | Site vs app | Terminology drift | The site's feature names differ from the app's. **EN:** "Tone checker" vs app "Tone check"; "AI brief analysis" vs app "Brief analysis". **AR:** «مدقّق النبرة» vs app «فحص النبرة»; «التحليل الذكي» vs app «تحليل الموجز»; «مركز الأصول» vs app «مكتبة الأصول» (the site's own page title for that page is also «مكتبة أصول العلامة التجارية»); site nav «استبيان القيادة» vs the app's report «توافق القيادة». | Medium | Both | All | Site nav on every page. App: `features/compliance/tone-copy.ts`, `features/briefs/components/shared/report-document.tsx:35`, `features/discovery/components/answers/alignment-panel.tsx:85`. | There's no shared glossary, and no copy guide exists. | Write a two-language glossary (one name for each feature) that both repos use. The decision is in Q6. | M |
| COPY-12 | Page `<title>`s | Inconsistency | Mixed separators ("·" and "—"). Some Arabic titles use "— Markyos" (`/blog`, `/compare`, `/guides`, `/whats-new`) and others «· ماركيوس». English titles mix Title Case ("Pricing and Plans", "Security and Privacy", "Platform · Every Markyos Feature", "Help Center") with sentence case ("Privacy policy", "Start free"). The help page uses "Help Center" while the footer and nav use "Help centre". | Low | Both | n/a | See the title list in `html/*.html`; `content/en/company.json:213,395`. | Titles are built in several places. | One title pattern, sentence case and one spelling ("Help centre"). For the Arabic wordmark, apply the MARKYOS_UI §7 rule ("tab title = Markyos") or decide that the site uses «ماركيوس» (Q7). | S |
| COPY-13 | Arabic blog | Leftover English | The author byline on every Arabic article is in Latin script: "Abdullah Saeedan", even though the About page uses «عبدالله سعيدان». | Low | AR | All | `/blog/rtl-design-mistakes` and 4 other articles: "Abdullah Saeedanاستراتيجي علامات تجارية…". | The CMS author name field holds only one language. | Show the Arabic author name on Arabic pages. | S |
| COPY-14 | Privacy, security | Accuracy | The privacy page says "our AI provider", singular. The Brand Brain page describes several agents, and the backend uses OpenAI with Claude as backup. PayPal isn't named as a processor in the privacy summary; the security page says only "our payment provider". | Medium | Both | All | `content/en/company.json:99,406`; `/en/platform/brand-brain` ("AI agents, each chosen for its task"). | n/a | Name the processors (PayPal, the AI providers, Railway) in the full privacy text. | S |
| COPY-15 | `/pricing`, home FAQ | Future claim | "More ways to pay: coming soon, including Mada cards." / «بطاقات مدى قريباً». This is an undated promise about a payment method nobody has committed to on the PayPal-only stack. | Low | Both | All | `/en/pricing#billing`; home FAQ «كيف أدفع؟». | Deck v5.2. | Keep it only if Mada is actually planned (Q8). | S |
| COPY-16 | `docs/OPEN-DECISIONS.md` §9 | Out-of-date doc | §9 still describes the v4.3 11-plan catalog, Stripe, the partner reward, the $190 prepaid year and `CURRENT_PRICES`. All of that has been superseded by v5.2, PayPal-only billing and the reward being off. None of it renders on the site. | Low | n/a | n/a | `docs/OPEN-DECISIONS.md:499-553`. | The doc wasn't updated. | Rewrite §9 to describe the v5.2 state, or close it. | S |

### 1a. Five-second test (from the server-rendered text, not visual)

- **/en:** the eyebrow reads "The brand hub, in Arabic and English", then the H1 "Studios build it. Companies live it.", then the two audience buttons, then "Try it free for 14 days. No card needed."
  - **What it is:** a brand hub. Passes, though it's abstract.
  - **Who it's for:** studios and companies. Passes for those two. Freelancers aren't named until the third section.
  - **Why use it:** one place, bilingual, AI. The reason is buried in a 45-word subtitle.
  - **Verdict:** mostly clear (UX-7).
- **/ (Arabic):** the same structure: «مركز العلامة التجارية، بالعربية والإنجليزية» / «الاستوديو يبنيها، والشركة تُحْيِيها». The Arabic reads natively, and the punctuation (« »، ؟) is correct throughout. I found no Latin commas, question marks or straight quotes in Arabic text.
- **Leftover language.** Arabic pages contain no stray English UI strings. The only Latin text is brand or tool names (Figma, PDF, PayPal, ChatGPT, Chrome) and the byline in COPY-13. English pages contain no Arabic apart from the language switch.
- **Retired names.** No Stripe, "Project Pass" or partner reward appears anywhere on the site.
- **Exclamation marks.** The only one is «أهلاً بيك!» inside the tone-checker demo, where it's a deliberately bad example.
- **Arabic letter-spacing.** Handled in the source: `tailwind/components/type.js:77` and `base.js:114` reset tracking under `[dir=rtl]` and `:lang(ar)`, and `.mk-plan-amount` and the v5 H1 have RTL resets. I didn't check this visually.

### Prices, plan names and limits vs `/billing/plans/` (staging, 5 Dec)

| Item | API | Site | Match |
|---|---|---|---|
| Freelancer | 1200 c/mo, 3 brands, 0 editors | $12, 3 active brands, 1 seat | ✓ (but from JSON, COPY-3) |
| Studio | 2900, 10 brands, 4 editors | $29, 10 active brands, 5 members (the owner plus 4) | ✓ |
| Company | 1900 per brand, 5 editors | $19 per brand, 5 editors | ✓ |
| Add-ons | brands +5 for 1000; seats 800; Company editors 800 | +5 brands $10, extra member $8, extra editor $8 | ✓ |
| Yearly | 10× monthly, `yearlyOnSale: true` | "two months free" | ✓ |
| Launch offer | `null` | strip hidden ✓; the FAQ filtered ✓ | ✓ |
| Free / Company Free | 1 brand, 0 editors / Company 1 editor | 1 active brand / 1 editor, 25 viewers | ✓ (viewers aren't in the API) |
| Enterprise | n/a | Coming soon card (Companies tab) | OK |

Plan names are consistent: Free, Freelancer, Studio, Company Free, Company, Enterprise. In Arabic they are المجانية، مستقل، استوديو، شركة.

---

## 4. Lighthouse (mobile)

| Page | Perf | A11y | Best practices | SEO | Top opportunities |
|---|---|---|---|---|---|
| `/` (AR home) | 65 | 97 | 100 | 66* | LCP 5.0 s (element: hero subtitle `p.mk-v5-sub[data-enter]`, held back by the entrance animation); TBT 560 ms; render-blocking CSS (est. 890 ms); unused JS 27 KiB; legacy JS 14 KiB; color-contrast |
| `/en` (EN home) | 82 | 97 | 100 | 66* | LCP 4.9 s (same hero subtitle); render-blocking CSS (440 ms); TBT 10 ms. AR vs EN TBT gap needs a repeat run |
| `/pricing` (AR) | 84 | 99 | 100 | 66* | LCP 4.2 s (h1 `#pricing-h1`); render-blocking CSS (900 ms); heading-order |
| `/blog/rtl-design-mistakes` (CMS) | 74 | 100 | 100 | 69* | LCP **8.2 s**: the hero image is a raw 1600×900 PNG from `api-staging…/media/content/1ff0f7fd….png` (next-gen formats saves 348 KiB, properly sized saves 319 KiB; flagged as unsized); total 1,165 KiB |

\* SEO is held down only by `is-crawlable`: staging sends `noindex` on purpose. CLS is 0 on all four. Line Awesome icon fonts fail `font-display`. `vercel.live` preconnect is the Vercel toolbar, which only loads on staging.

Staging is `noindex` on purpose, which is why the SEO scores are low; production is indexable.

## 5. Dead code and env cleanup

- `scripts/check-review-fixes.mjs`: referenced nowhere.
- `scripts/generate-social-previews.mjs`: referenced nowhere. Keep it only if it is the manual OG generator; otherwise document or delete it.
- `scripts/copy/*.py` (deck → JSON generator): out of sync, and "never regenerate site from deck". Delete it or mark it historical.
- `PricedBlock`, `OfferBlock`, `Countdown`, the AnnouncementBar offer branch, and most of `content/current-pricing.ts`: see CODE-2.
- `components/features/help/*` and `editorial/HelpIndex.tsx`, plus the `help` collection in `django.ts:111`: see CODE-3.
- `content/pages/{ar,en}/pricing.ts`: empty arrays kept "because check:pricing reads it".
- CI `checks.yml:31-37`: `PAYLOAD_SECRET` and `DATABASE_URI` are dead (Payload is gone).
- `.env.local`: `PAYLOAD_SECRET` is no longer read.
- Duplicate `VisitorThrottle` in the backend: `apps/content/site.py:25` and `apps/helpcenter/views.py:424`.
- Env vars read but not documented in `.env.example`: `VERCEL_ENV`/`VERCEL` (platform), `MARKYOS_DEPLOY_ENV` (set in `next.config.ts`), and script-only `BASE_URL`, `PLAYWRIGHT_CHANNEL`, `PLAYWRIGHT_EXECUTABLE_PATH`.
- `.env.example`: `NEXT_PUBLIC_LAUNCH_PHASE` is documented as "public from 15 Feb 2027" but set to `public` now. That is a product decision to confirm.
- `.env.example` vars not read anywhere: none.
- Secrets in the client bundle: none. A grep of `.next/static` for the `CONTENT_SITE_KEY` value, the `PAYLOAD_SECRET` value, `X-Content-Key`, `CONTENT_API_URL` and the API origin found 0 hits. `CONTACT_INBOX` appears only as an env name that is undefined in the browser.

## 6. Quick wins vs larger changes, and fix order

**Quick wins (under a day each), in order:**
1. **UX-1 / INT-1:** send freelancers `type=freelancer`, and add a Freelancer card to `/start`.
2. **COPY-1 / COPY-2:** remove or mark "Coming soon" every custom-domain claim until domains are switched on.
3. **COPY-9:** «ندفع» → «تدفع»; **COPY-6:** remove "Beta pricing locked"; **UX-5:** remove "Live at launch, February 2027"; **UX-10:** fix the nameless team line.
4. **UI-1 / UX-3:** fix or remove the six dead article links. **UX-4 / SEO-2:** hide `/help`, `/guides` and `/whats-new` from the footer and sitemap until they have content.
5. **SEC-1:** key the contact limit on IP only (and cap per day). **INT-5:** fail the build when `CONTENT_API_URL` is missing instead of falling back to production.
6. **SEO-1:** pick one host (apex or www) and set `NEXT_PUBLIC_SITE_URL` and the Vercel redirect to match.
7. Small accessibility and copy fixes: A11Y-2 (focus ring contrast), A11Y-4 (tap targets), RTL-2 and CODE-5 (English aria-labels on Arabic pages), COPY-11 (feature names matching the app).

**Larger changes:**
1. **COPY-3 / CODE-1:** render pricing from `/billing/plans/` (with a build-time snapshot as the fallback), and make `check:pricing` test the real page.
2. **COPY-5:** write the legal pages (needs legal input).
3. **UX-2 / INT-4:** one "who are you" step: carry `type` and `plan` from the site into the app's sign-up and skip the repeat question.
4. **PERF-1 / PERF-2:** don't gate LCP on the entrance animation; serve CMS images resized (WebP/AVIF).
5. **A11Y-1 / A11Y-3:** focus trap and return in the mobile menu; keyboard-scrollable tables.
6. **SEC-2 / SEC-3:** sign or tighten the anonymous signup and page-view endpoints.
7. **CODE-2 / CODE-3:** delete the dead pricing and help code.

## 7. Open questions (product or content decisions)

| # | Question |
|---|---|
| Q1 | **Price mismatch.** The owner's brief says **Freelancer $19, Company $99**. `catalog.py` (pricing v5.2, "owner's decision, 1 Dec 2026"), the staging API and the site all say **Freelancer $12, Company $19 per brand** (Studio $29 in all of them). $19 / $99 are the pre-v5.2 prices in `billing.py`, quoted in the 25 Nov review. Which is current? I didn't change anything. |
| Q2 | Should prices come only from `/billing/plans/` (the stated rule)? If so, the v5 `plans.json` has to be replaced for money and brand/editor limits (COPY-3). The AI and trial limits aren't in the API at all: should the backend expose them? |
| Q3 | Should a pricing-card click carry plan intent (`type=freelancer`, `billing=yearly`) into the app so checkout can follow the trial? `check:pricing` currently forbids `plan=`. |
| Q4 | Freelancer is its own account type in the app. Should `/start` show three cards (studio, freelancer, company)? |
| Q5 | Is "Beta pricing locked for 12 months" a real commitment? If so, who qualifies, and does billing know about it? |
| Q6 | Which feature names are canonical: site or app ("Tone checker" or "Tone check"; «مدقّق النبرة» or «فحص النبرة»; «التحليل الذكي» or «تحليل الموجز»; «مركز الأصول» or «مكتبة الأصول»)? Should a glossary or «دليل نصوص الواجهة» be written to settle this? |
| Q7 | Browser tab titles on Arabic pages: the wordmark "Markyos" (as MARKYOS_UI §7 says for the app) or «ماركيوس»? |
| Q8 | Are Mada cards and "more ways to pay" actually planned? Are prices really "before VAT", and is VAT charged anywhere (PayPal or the receipts)? |
| Q9 | For each `mvp` row in `status.ts`, is it built today? Brand Kit Intake (zip), auto-compose, term-base CSV import, question library, stakeholder workshop, handoff. Public mode shows them all as available (COPY-4). |
| Q10 | Should the empty Guides, What's new and Help sections stay in the nav and footer until they have content? |
| Q11 | The partner's name on /about: add it or remove the line? |

---

Also: **UI-4.** Should the site's Arabic font be Thmanya Sans (as the site's own design brief keeps it) or IBM Plex Sans Arabic (as the app has used since 19 Nov)?

## 8. Site map

All 46 route pairs found from the nav, the footer, sitemap.xml and the crawl. Main CTA = first filled button in `<main>`; where a page has none, the header "Start free" is the CTA. Status is AR / EN.

| Route (ar) | Route (en) | Component file | Content source | Status | Main CTA → target |
|---|---|---|---|---|---|
| / | /en | src/app/[lang]/page.tsx | Repo copy (components/public/home-v5, v5/copy) | 200 / 200 | AR: أصمّم هويات لعملائي → /start?type=studio; EN: I design brands for clients → /en/start?type=studio |
| /about | /en/about | src/app/[lang]/about/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مجاناً → /start; EN: Start free → /en/start |
| /blog | /en/blog | src/app/[lang]/blog/page.tsx | Django CMS list | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /blog/arabic-latin-font-pairing | /en/blog/arabic-latin-font-pairing | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /blog/bilingual-brand-naming | /en/blog/bilingual-brand-naming | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /blog/pricing-brand-identity-projects | /en/blog/pricing-brand-identity-projects | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /blog/rebrand-or-refresh | /en/blog/rebrand-or-refresh | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 404 / 404 | AR: إلى الرئيسية → /; EN: Go home → /en |
| /blog/rtl-design-mistakes | /en/blog/rtl-design-mistakes | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /blog/visual-identity-components | /en/blog/visual-identity-components | src/app/[lang]/blog/[slug]/page.tsx | Django CMS (content API) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /compare | /en/compare | src/app/[lang]/compare/page.tsx | Django CMS list | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /compare/frontify | /en/compare/frontify | src/app/[lang]/compare/[slug]/page.tsx | Django CMS | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /contact | /en/contact | src/app/[lang]/contact/page.tsx | Repo copy; form → /api/contact (email) | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /cookies | /en/cookies | src/app/[lang]/[...slug]/page.tsx | Repo registry content/pages/*/legal.ts | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /guides | /en/guides | src/app/[lang]/guides/page.tsx | Django CMS list | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /guides/brand-handoff-checklist | /en/guides/brand-handoff-checklist | src/app/[lang]/guides/[slug]/page.tsx | Django CMS (not published) | 404 / 404 | AR: إلى الرئيسية → /; EN: Go home → /en |
| /guides/brand-project-scope | /en/guides/brand-project-scope | src/app/[lang]/guides/[slug]/page.tsx | Django CMS (not published) | 404 / 404 | AR: إلى الرئيسية → /; EN: Go home → /en |
| /help | /en/help | src/app/[lang]/help/page.tsx | Django help API (0 categories on staging) | 200 / 200 | AR: تواصل مع الدعم → /contact?topic=support; EN: Contact support → /en/contact?topic=support |
| /help/search | /en/help/search | src/app/[lang]/help/search/page.tsx | Django help API (0 categories on staging) | 200 / 200 | AR: تواصل مع الدعم → /contact?topic=support; EN: Contact support → /en/contact?topic=support |
| /hub-unavailable | /en/hub-unavailable | src/app/[lang]/hub-unavailable/page.tsx | Repo copy | 200 / 200 | AR: إلى الرئيسية → /; EN: Go home → /en |
| /platform | /en/platform | src/app/[lang]/platform/page.tsx | Repo copy | 200 / 200 | AR: استبيان الاكتشاف → /platform/discovery-forms; EN: Discovery forms → /en/platform/discovery-forms |
| /platform/arabic | /en/platform/arabic | src/app/[lang]/platform/arabic/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مجاناً → /start; EN: Start free → /en/start |
| /platform/asset-library | /en/platform/asset-library | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مجاناً → /start?type=studio; EN: Start free → /en/start?type=studio |
| /platform/brand-brain | /en/platform/brand-brain | src/app/[lang]/platform/brand-brain/page.tsx | Repo copy | 200 / 200 | AR: جرّب أول تحليل مجاناً → /start?type=studio; EN: Try your first analysis free → /en/start?type=studio |
| /platform/brand-voice | /en/platform/brand-voice | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: جهّز صوت علامتك مجاناً → /start?type=company; EN: Set up your brand voice free → /en/start?type=company |
| /platform/brief-analysis | /en/platform/brief-analysis | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: جرّب أول تحليل مجاناً → /start?type=studio; EN: Try your first analysis free → /en/start?type=studio |
| /platform/discovery-forms | /en/platform/discovery-forms | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: أرسل أول استبيان مجاناً → /start?type=studio; EN: Send your first brief free → /en/start?type=studio |
| /platform/guideline-sites | /en/platform/guideline-sites | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابنِ أول دليل مجاناً → /start?type=studio; EN: Build your first guide free → /en/start?type=studio |
| /platform/handoff | /en/platform/handoff | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مشروعك الأول مجاناً → /start?type=studio; EN: Start your first project free → /en/start?type=studio |
| /platform/leadership-alignment | /en/platform/leadership-alignment | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابدأ استبيان القيادة مجاناً → /start?type=company; EN: Start the leadership questionnaire free → /en/start?type=company |
| /platform/mockups | /en/platform/mockups | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: جرّب أول نموذج مجاناً → /start?type=studio; EN: Try your first mockup free → /en/start?type=studio |
| /platform/moodboards | /en/platform/moodboards | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: أخبرني حين تصل → #notify; EN: Tell me when it's ready → #notify |
| /platform/strategy-hub | /en/platform/strategy-hub | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مجاناً → /start?type=studio; EN: Start free → /en/start?type=studio |
| /platform/studio-board | /en/platform/studio-board | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مشروعك الأول مجاناً → /start?type=studio; EN: Start your first project free → /en/start?type=studio |
| /platform/team-and-sharing | /en/platform/team-and-sharing | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: جهّز علامتك مجاناً → /start?type=company; EN: Set up your brand free → /en/start?type=company |
| /platform/tone-checker | /en/platform/tone-checker | src/app/[lang]/platform/[feature]/page.tsx | Repo copy | 200 / 200 | AR: جرّب أول مراجعة مجاناً → /start?type=company; EN: Try your first check free → /en/start?type=company |
| /pricing | /en/pricing | src/app/[lang]/pricing/page.tsx | Backend /billing/plans/ (lib/billing/plans.ts) + repo copy | 200 / 200 | AR: ابدأ مجاناً → /start?type=studio; EN: Start free → /en/start?type=studio |
| /privacy | /en/privacy | src/app/[lang]/[...slug]/page.tsx | Repo registry content/pages/*/legal.ts | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /resources | /en/resources | src/app/[lang]/resources/page.tsx | Repo copy | 200 / 200 | AR: المدونة → /blog; EN: Blog → /en/blog |
| /roadmap | /en/roadmap | src/app/[lang]/roadmap/page.tsx | Repo copy | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /security | /en/security | src/app/[lang]/security/page.tsx | Repo copy | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /solutions | /en/solutions | src/app/[lang]/solutions/page.tsx | Repo copy | 200 / 200 | AR: الاستوديوهات والوكالات → /solutions/studios; EN: Studios and agencies → /en/solutions/studios |
| /solutions/companies | /en/solutions/companies | src/app/[lang]/solutions/companies/page.tsx | Repo copy | 200 / 200 | AR: جهّز علامتك مجاناً → /start?type=company; EN: Set up your brand free → /en/start?type=company |
| /solutions/freelancers | /en/solutions/freelancers | src/app/[lang]/solutions/freelancers/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مشروعك الأول مجاناً → /start?type=studio; EN: Start your first project free → /en/start?type=studio |
| /solutions/studios | /en/solutions/studios | src/app/[lang]/solutions/studios/page.tsx | Repo copy | 200 / 200 | AR: ابدأ مشروعك الأول مجاناً → /start?type=studio; EN: Start your first project free → /en/start?type=studio |
| /start | /en/start | src/app/[lang]/start/page.tsx | Repo copy; links to app signup | 200 / 200 | AR: أصمّم هويات لعملائي. → https://app-staging.markyos.com/signup?type=studio&lang=ar; EN: I design brands for clients. → https://app-staging.markyos.com/signup?type=studio&lang=en |
| /terms | /en/terms | src/app/[lang]/[...slug]/page.tsx | Repo registry content/pages/*/legal.ts | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /whats-new | /en/whats-new | src/app/[lang]/whats-new/page.tsx | Django CMS list | 200 / 200 | AR: (header: Start free → /start); EN: (header: Start free → /en/start) |
| /preview/[token] | /en/preview/[token] | src/app/[lang]/preview/[token]/page.tsx | Django CMS draft preview | not tested (needs a token) | — |
| (unknown URL) e.g. /this-does-not-exist | /en/this-does-not-exist | src/app/global-not-found.tsx | Repo | 404 / 404 | إلى الرئيسية → / (same bilingual page for both) |

**Redirects (all terminate, no loops):** `/ar` → 301 `/`; `/ar/pricing` → 301 `/pricing`; `/ar/` → 308 → 301 → `/` (two hops); `/en/` and `/pricing/` → 308 to the no-slash URL; `/login`, `/signup`, `/en/login` → 307 to `app-staging.markyos.com` (the unprefixed ones drop `lang`). App targets `app-staging…/signup?type=studio|company&lang=ar|en` and `/login?lang=…` all return 200.

**Broken links (4xx):** 6 URLs, all linked from the **body of CMS articles**, in both languages:
- `/blog/rebrand-or-refresh` and `/en/…` (404), linked from `/blog/visual-identity-components` (AR and EN)
- `/guides/brand-handoff-checklist` and `/en/…` (404), linked from `/blog/visual-identity-components`
- `/guides/brand-project-scope` and `/en/…` (404), linked from `/blog/pricing-brand-identity-projects`

Also 404: `/favicon.ico`, `/apple-touch-icon.png`, `/manifest.webmanifest` (the site only declares `/icon.svg`).

**Dead ends (200, but nothing to read):** `/help` and `/en/help` (the staging help API returns `{"categories":[],"popular":[],…}`, so the page is just a search box and a "Contact support" link); `/guides` ("الأدلة قيد الكتابة" / guides being written); `/whats-new` ("لا توجد تحديثات بعد" / no updates yet). All three are linked from the footer.

**Pages in sitemap.xml:** 72 URLs (36 pairs). Left out on purpose because they are noindex: privacy, terms, cookies, start, guides, whats-new, help/search, hub-unavailable. `/help` is **in** the sitemap even though it is `noindex` (see SEO-2).

## 9. Sign-up path, step by step

Arabic is served at the root: `/ar/...` redirects with a 301 to `/...`. English is under `/en`.

### Arabic

| Step | Page | Call to action (label) | Exact href | Result |
|---|---|---|---|---|
| 1 | `/` hero | «أصمّم هويات لعملائي» | `/start?type=studio` | 200 |
| 1 | `/` hero | «أدير علامة شركتي» | `/start?type=company` | 200 |
| 1 | `/` header (on every page) | «ابدأ مجاناً» | `/start` | 200 |
| 1 | `/` header | «تسجيل الدخول» | `https://app-staging.markyos.com/login?lang=ar` | 200 |
| 1 | `/` "three ways" cards | «ابدأ مستقلاً» (freelancer) | **`/start?type=studio`** | 200, but the wrong account type (UX-1) |
| 1 | `/` pricing teaser, Freelancer card | «جرّب 14 يوماً مجاناً» | **`/start?type=studio`** | the wrong account type (UX-1) |
| 1 | `/` pricing teaser | «كل التفاصيل والحدود» | `/pricing` | 200 |
| 2 | `/pricing`, Freelancers tab (the default) | Free «ابدأ مجاناً» / Freelancer and Studio «جرّب 14 يوماً مجاناً» | all `/start?type=studio` | the Freelancer card has the wrong type (UX-1) |
| 2 | `/pricing`, Companies tab | Company Free and Company | `/start?type=company` (from `src/lib/pricing/v5.ts:172-176`) | could not check in the browser, because the tab renders on the client |
| 2 | `/pricing`, Enterprise | "Join the waitlist" | `/contact?topic=sales` | the label and the destination don't match (UX-9) |
| 2 | `/pricing`, closing section | «أصمّم هويات لعملائي» / «أدير علامة شركتي» | `/start?type=studio` / `/start?type=company` | 200 |
| 3 | `/start` | card «أصمّم هويات لعملائي. استوديو، أو وكالة، أو مستقل.» | `https://app-staging.markyos.com/signup?type=studio&lang=ar` | 200 |
| 3 | `/start` | card «أدير علامة شركتي.» | `https://app-staging.markyos.com/signup?type=company&lang=ar` | 200 |
| 4 | app `/signup` | `type` preselects the radio card, `lang` sets the language (`use-signup-form.ts:36-46`) | n/a | still on the "type" step: the visitor has to confirm and press Continue |

### English

| Step | Page | Call to action | Exact href |
|---|---|---|---|
| 1 | `/en` hero | "I design brands for clients" / "I run my company's brand" | `/en/start?type=studio` / `/en/start?type=company` |
| 1 | `/en` header | "Start free" / "Log in" | `/en/start` / `https://app-staging.markyos.com/login?lang=en` |
| 1 | `/en` freelancer card | "Start as a freelancer" | **`/en/start?type=studio`** |
| 2 | `/en/pricing` | Free "Start free", Freelancer and Studio "Try 14 days free" | `/en/start?type=studio` (all of them) |
| 2 | `/en/pricing`, closing section | the two audience buttons | `/en/start?type=studio` / `/en/start?type=company` |
| 3 | `/en/start` | the studio and company cards | `https://app-staging.markyos.com/signup?type=studio&lang=en` / `...?type=company&lang=en` |

### Parameters

- **`type`**: carried through. The only values ever sent are `studio` and `company`. The backend and the app also have `freelancer`, but the site never sends it (see UX-1).
- **`lang`**: correct in both languages. The `/start` cards add it, and the Log in links carry it.
- **`plan`**: never sent, on purpose. `scripts/check-pricing.mjs` fails the build if a sign-up link carries `plan=`, because "sign-up must not imply a paid purchase". The visitor's choice of plan and of monthly or yearly billing is therefore lost at sign-up (open question Q3).
- **Clicks to reach the form.** It takes three "who are you?" choices: the hero or pricing button, then the `/start` card, then the app's type step with Continue. See UX-2.
- **Launch-phase consistency.** All calls to action are in the `public` phase, and no waitlist variant appears. Several texts still speak of a future launch or a beta, though: UX-5, COPY-6, COPY-7.

---

## 10. Test data created

All of it was in the worktree copy of `db.sqlite3`, which was deleted with the worktree. Nothing remains in any real database. Emails went to the console backend only.

| Model | id | Values |
|---|---|---|
| content.ContactMessage | 1 | review-test@example.com, "Review Test", topic other |
| content.ContactMessage | 2–6 | review-test@example.com, "Review Rate 1…5" (rate-limit test) |
| content.ContactMessage | 7 | review-test@example.com, "Review Rate 7" (new UA) |
| content.WebsiteSignup | 8 | review-test@example.com, newsletter, en |
| content.WebsiteSignup | 9 | review-test@example.com, moodboards, ar |
| content.WebsiteSignup | 10 | review-test-direct@example.com, newsletter, en (direct unsigned API call) |
| content.WebsiteSignup | 11 | review-test-ui@example.com, newsletter, en (browser UI) |
| content.Pageview | 1627–1629 | `/review-test-landrev` en, `/pricing` (locale blank), `/about` en |
| helpcenter.HelpFeedback | 13 | article c5cfd326…, helpful=true, en |
| helpcenter.HelpSearchQuery | 10 | "brand", en, 13 results, clicked c5cfd326… |

## 11. Not tested, and why

**Code and integration:**
- **Publish → webhook → page refresh:** this needs a CMS publish, which would change CMS data. Only the signed webhook itself was tested.
- **PayPal checkout and the app signup submit:** out of scope. No accounts were created.
- **Production and staging behaviour:** not contacted, by instruction. Vercel's real `x-forwarded-for` handling affects SEC-1 and SEC-3.
- **Rate limits on Postgres or Redis cache:** throttles were tested only with the local cache backend.
- **First visit with the backend down on a fresh deploy:** the build is designed to render without figures, but this was not rebuilt with the backend down.
- **A full unused-export scan (knip or ts-prune):** not installed. The dead-code list comes from reference greps and route tracing, so verify it before deleting.

**Live site:**
- **Form submission** (contact, waitlist/newsletter, help feedback): the brief says not to submit on staging. Delivery and storage (earlier L04/L05) were not retested. Only the blank-form client validation was checked, with requests blocked.
- **`/preview/[token]`**: needs a CMS preview token.
- **Help category and article templates** (`/help/[slug]`, `/help/[slug]/[article]`): no published content on staging, so nothing to render.
- **Guides detail template**: no published guides.
- **Real devices and screen readers** (VoiceOver/TalkBack): emulation only. Contrast inside images and video wasn't measured.
- **Full-page screenshots** show the footer area blank, because the footer reveals when scrolled into view. A viewport shot at the bottom confirms it renders (`ar-contact-footer-360.png`). This is a screenshot artefact, not a bug.
- **Lighthouse** is one run per page with simulated throttling, so expect ±10 points. The AR vs EN home TBT gap needs repeat runs.
- **Production** was read only (headers, robots, sitemap, home HTML) to compare with staging. No page-by-page production crawl.
- **Pricing values** were not checked against `/billing/plans/` (out of scope; see the website-pricing check).

**Copy and UX:**
- **Visual and viewport behaviour.** I did no browser rendering or screenshots, and no check at specific widths. All findings are from the server-rendered HTML and the source, so I can't confirm Arabic tracking, hierarchy or mobile layout visually.
- **Pricing tabs and toggle on the client.** The Studios and Companies tabs and the monthly/yearly switch render on the client. I took the Company and Enterprise card copy and hrefs from source (`content/*/pricing.json`, `src/lib/pricing/v5.ts`), not from the rendered page.
- **App sign-up beyond the first screen.** I loaded `https://app-staging.markyos.com/signup?type=…&lang=…` (200) and read the code, but didn't complete it. Whether the trial actually starts on the chosen type after registration is unverified.
- **Forms.** Newsletter, contact and help feedback were not submitted, as instructed.
- **Production.** markyos.com was not checked.
- **Whether features are built.** For COPY-4 / Q9 I grepped, but couldn't exercise the app. "Not found" in a grep is not proof that a feature doesn't exist.
- **Help Center.** Staging has no published articles, so article pages and search results couldn't be reviewed.
- **The copy guide.** «دليل نصوص الواجهة» doesn't exist, so a strict terminology check against it couldn't be done.

## 12. Earlier review (25 Nov), status now

**From the code review:**
| ID | Status | Evidence |
|---|---|---|
| L01, L02, L06 (home, pricing and audience 500s) | **Fixed** | All 200. Pricing figures no longer depend on the API. Pages still served 200 with the backend stopped |
| L03 (custom domains) | Partly addressed, re-check | Feature shipped but inert without `VERCEL_TOKEN`. The Studio card still says "Custom domain before handoff". Content truth belongs to another reviewer |
| L04 (waitlist 503) | **Fixed** | 202 and stored |
| L05 (contact 503 not_configured) | **Fixed** | Now stored in the CMS, then emailed. 503 only when the platform is unreachable |
| L07 (editorial 500s) | **Mostly fixed** | Built and cached pages survive an outage. An uncached slug still returns a bare 500 (CODE-6) |
| L08 (legal text unfinished) | Not checked here | Content scope |
| L09 (blank contact submit silent) | **Fixed** | Blank submit: 3 `aria-invalid` fields, focus on `name`, a localized status line, in AR and EN |
| L10 (OG images 404) | **Fixed** | `/brand/og-ar.png` and `/brand/og-en.png` return 200 |
| L11 (generic 404) | **Fixed** | `global-not-found.tsx` with `experimental.globalNotFound` |
| L12 (invalid email feedback) | **Fixed in code** (same path as L09) | `ContactForm.tsx:99-102` |
| L13, L14, L16 | Not re-checked | Visual, copy and performance scope |
| L15 (`/en/start` 404) | **Fixed** | `/en/start` is a page (200). `/en/signup|register|login` redirect |
| L17 (markyosmvp fallback, token-sync docs) | **Script fixed, docs open** | CODE-4 |

**From the live site:**
| Earlier ID | Status now | Note |
|---|---|---|
| L01 Home 500 | **Fixed** | `/`, `/en` 200 |
| L02 Pricing 500 | **Fixed** | `/pricing`, `/en/pricing` 200, plans render |
| L06 Audience pages 500 | **Fixed** | all 3 solutions pages 200 in both languages |
| L07 Editorial/help 500 | **Fixed (rendering)** | Blog, compare, guides, help and what's-new pages all 200. Content gaps remain (UI-2, UI-1) |
| L10 OG images 404 | **Fixed** | `/brand/og-ar.png`, `/brand/og-en.png` 200; articles use CMS images (200) |
| L09 Blank contact silent | **Fixed** | errors shown, `aria-invalid`, first field focused, no request sent |
| L12 Invalid email generic | **Fixed in code** | per-field `emailFormat` message and `aria-describedby` (`useContactMessage.ts:111-119`, `ContactForm.tsx:101`). The server-side error path wasn't exercised |
| L15 `/en/start` 404 | **Fixed** | 200 |
| L16 Font loading | **Fixed** | Thmanya now WOFF2 at 3 weights (400/500/700) and Plex not preloaded (`fonts.ts`). 4 font preloads in total |
| L11 Generic white English 404 | **Partly fixed** | Now a branded, bilingual dark 404 with recovery links, but `lang=ar` on `/en/*` and no chrome (UI-9) |
| L13 Small touch targets | **Partly fixed** | Language switch 29.7 → 30 px, footer 35.7 → 36 px, menu toggle now 44 px on coarse pointers. Still under 44 (A11Y-4) |
| L08 Privacy/terms unfinished | **Open** | Both still say "The full text is being written and reviewed before launch" |
| L03 Custom-domain claim | **Changed, verify** | Pricing still lists "Custom domain before handoff" (Studio) and guideline-sites says "Publish on your link or domain". The feature is now built (in production 2026-12-05) but stays inactive until `VERCEL_TOKEN` is set. Keep the claim only once that's done |
| L04 / L05 Waitlist and contact delivery | **Not retested** | No submissions allowed |
| L14 Arabic CTA wording | **Open (copy, out of scope)** | e.g. «ابدأ مشروعك الأول مجاناً», «ابدأ استبيان القيادة مجاناً» are still more than 3 words |
| L17 Tooling references | Not checked | — |

**From the copy review:**
| Earlier ID | Status on staging, 5 Dec |
|---|---|
| L01 / L02 / L06 / L07: home, pricing, audience and editorial pages returning 500 | **Fixed.** All 72 sitemap URLs plus `/start`, `/cookies`, `/guides`, `/whats-new` and `/help` return 200 in both languages. |
| L03: false custom-domain claim | **Partly fixed.** `status.ts` now marks `domains` as `coming`, and the old `/solutions/brand-hub` and `/company-rollout` pages are gone. It's back in v5 pricing and on guideline-sites (COPY-1, COPY-2). |
| L10: OG images 404 | **Fixed.** `/brand/og-ar.png` and `/brand/og-en.png` return 200. |
| L11: generic English 404 with no lang or dir | **Partly fixed.** It's now a branded Arabic 404 with `lang`/`dir`, but `/en/*` also gets the Arabic version (UX-8). |
| L15: `/en/start` returning 404 | **Fixed.** `/en/start` is now a real chooser page (200). |
| Earlier §4: prices to verify | **Verified.** The rendered prices match the staging API today, though they come from a JSON copy (COPY-3). |
| Earlier §4: Project Pass, Stripe, partner reward | **Fixed on the site.** None appears in the rendered pages. They remain only in `OPEN-DECISIONS.md` §9 (COPY-16). |
| L14: Arabic call-to-action forms | **Not an issue against MARKYOS_UI** (buttons verb-first, imperative). The rule that flagged it came from the missing copy guide. |
| L08: legal text unfinished | **Still open** (COPY-5). |
| L04 / L05 / L09 / L12: form storage and validation | **Not re-tested.** The task forbade submitting forms. |
| L13 / L16: touch targets, fonts | Out of scope for this report (visual and performance). |

---

## Appendix: app issue from the screenshot (not the landing site)

**Brief Analysis → Routes cards: English labels on an Arabic report, and squeezed titles.**
- **Cause 1, two language sources:** the section labels ("Pros", "Risks", "Fit 4/5") follow the interface language (`markyos-frontend/src/features/briefs/components/report/report-view.tsx` → `section-body.tsx:374-389`). The "Add to Strategy" button and the content follow the report's language (`src/features/briefs/hooks/to-strategy/use-add-to-strategy.ts:22`).
- **Fix for cause 1:** let the report's own language drive its labels and direction.
- **Cause 2, layout:** each card header puts the title beside a group (the Fit badge plus the add button) that never shrinks and never wraps (`section-body.tsx:37-41`).
- **Fix for cause 2:** let the header wrap, or put the actions under the title.
- **Severity:** High (Arabic users see a mixed-language report). **Effort:** S.


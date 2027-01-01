# Marketing site file map

Surveyed at `b6711a3` on `experiment/light-interface`. This checkout already has a light palette, cobalt actions and layered shadows. The platform app is a separate project.

## Shared files

- `src/app/[lang]/layout.tsx` loads `src/app/tailwind.css` and Line Awesome for both languages. `tailwind.config.js` registers the fallback values in `tailwind/base-tokens.js`, then the `--mk-*` and theme values in `tailwind/tokens.js`, then `tailwind/base.js` and `tailwind/components/index.js`. Thmanyah comes from `src/app/fonts.ts`.
- The header is in `src/components/navbar/Header.tsx`, with `nav/Nav.tsx`, `nav/MegaPanel.tsx`, `nav/ListPanel.tsx` and `MobileNav.tsx` alongside it. The offer bar is `src/components/public/AnnouncementBar.tsx`.
- The footer and animated lockup are in `src/components/public/Footer.tsx` and `src/components/public/FooterLogo.tsx`.

## Routes

Route files below are relative to `src/app/[lang]/`. Arabic uses the unprefixed URL and English uses `/en`. The catch-all loads `src/lib/pages/registry.ts` and renders `src/components/public/pages/PageView.tsx` through `blocks/index.tsx`. The locale indexes in `content/pages/{ar,en}/index.ts` replace matching entries with the bilingual documents from `content/pages/feature-guides/index.ts`.

| URL | Route file | Active source |
| --- | --- | --- |
| `/` | `page.tsx` | `content/home.ts` and `src/components/public/home/story/Story*.tsx` |
| `/platform` | `[...slug]/page.tsx` | `content/pages/feature-guides/platform.ts` |
| `/platform/nabeeh` | `platform/nabeeh/page.tsx` | `content/pages/feature-guides/nabeeh.ts` and `PageView` |
| `/solutions` | `[...slug]/page.tsx` | `content/pages/{ar,en}/solutions-audience.ts` |
| `/solutions/studios` | `[...slug]/page.tsx` | `content/pages/feature-guides/studios.ts` |
| `/solutions/freelancers` | `[...slug]/page.tsx` | `content/pages/feature-guides/freelancers.ts` |
| `/solutions/companies` | `[...slug]/page.tsx` | `content/pages/feature-guides/companies.ts` |
| `/pricing` | `pricing/page.tsx` | `src/components/public/pricing/PricingExperience.tsx`, `content/current-pricing.ts` and `src/lib/billing/plans.ts` |
| `/about` | `[...slug]/page.tsx` | `content/pages/{ar,en}/resources.ts` |
| `/contact` | `[...slug]/page.tsx` | `content/pages/{ar,en}/resources.ts` and `src/components/features/contact/components/ContactForm.tsx` |

## Theme samples

- Discovery and Assets use `content/pages/feature-guides/discovery.ts` and `assets.ts`. Their previews share `src/components/public/pages/blocks/ProductScene.tsx` and `src/components/ui/brand/ProductScene.module.css`.
- Blog routes are `blog/page.tsx` and `blog/[slug]/page.tsx`. Published articles come through `src/lib/content/django.ts`.
- The colour tool has `tools/colors/page.tsx` and `tools/colors/colors.css`. Its five local variables already refer to site tokens.

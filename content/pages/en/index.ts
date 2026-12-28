import { featureGuides } from "../feature-guides/index";
import type { PageDoc } from "../types";
import { audiencePages } from "./solutions-audience";
import { featurePages } from "./features";
import { platformPages } from "./platform";
import { pricingPages } from "./pricing";
import { resourcePages } from "./resources";
import { legalPages } from "./legal";

/*
 * The English page set.
 *
 * Twenty-four pages, one for each in `../ar`. Arabic leads and English
 * follows it: the same blocks in the same order, with the same items, links,
 * chips, mocks and figures. `npm run check:parity` fails the build when the
 * two drift, and `node scripts/check-page-parity.mjs --report` lists every
 * gap. A change goes to the Arabic file first and comes here after.
 * `src/lib/pages/registry.ts` works out which locales a path has from these
 * two lists, so adding a page here is the whole job.
 *
 * ── Every path here must exist in ../ar ──────────────────────────────────
 *
 * Arabic owns the path list. An English page at a path the Arabic set does
 * not have would have no canonical, no breadcrumb parent and no pair, so
 * the registry throws on it in development rather than letting it ship.
 *
 * ── Same structure, English voice ────────────────────────────────────────
 *
 * The structure is shared, the sentences are not: the English says the thing
 * in English, and where the Arabic leans on rhyme the English leans on
 * rhythm. What it may not do is add, drop or reorder a block, an item, a
 * link or a figure.
 *
 * ── What is deliberately not in this list ────────────────────────────────
 *
 * The same four things the Arabic set leaves out, for the same reasons:
 * the homepage (`src/app/[lang]/page.tsx`, its own sections and its own copy
 * contract), the editorial sections (/blog, /guides, /help, /compare and
 * /whats-new read from the CMS), `/start` (the product app owns it, and
 * `next.config.ts` redirects there), and 404 (`src/app/[lang]/not-found.tsx`).
 */

const guides = featureGuides("en");
export const pages: PageDoc[] = [
  ...audiencePages,
  ...featurePages,
  ...platformPages,
  ...pricingPages,
  ...resourcePages,
  ...legalPages,
].map((page) => guides.get(page.path) ?? page);

import type { PageDoc } from "../types";
import { platformHub } from "../v6";
import { COMMON, CTA, HOME, LINK, PLATFORM } from "./_shared";
import { FEATURES } from "./features";

/*
 * Platform · Built in Arabic · Security, copy v6 (9 Dec 2026).
 *
 * v6's English-only line on /platform/arabic ("English today. Arabic when
 * you're ready.") is left out: the two editions are checked block for block
 * by check:parity, and the Arabic page has no counterpart for it.
 */

const columns = [
  { name: "Discover and think", slugs: ["discovery-forms", "ai-analysis", "strategy-hub", "moodboards"] },
  {
    name: "Build and deliver",
    slugs: ["asset-library", "guideline-site", "mockup-builder", "studio-board", "handoff"],
  },
  { name: "Run", slugs: ["brand-voice", "tone-checker", "leadership-alignment", "viewers-sharing"] },
];

const platform = platformHub(
  {
    eyebrow: "Every asset. Every instruction. Both directions.",
    title: "Create. Deliver. Run.",
    lead: "Everything a brand needs, in one platform, and every part feeds the next. At its heart: Nabeeh.",
    seo: "Platform · Markyos",
    description:
      "Everything a brand needs in one platform: discover and think, build and deliver, and run. At its heart: Nabeeh.",
    columns: columns.map((col) => ({
      name: col.name,
      items: col.slugs.map((slug) => {
        const f = FEATURES.find((x) => x.slug === slug)!;
        return { name: f.short, line: f.title, slug, ...(f.feature ? { feature: f.feature } : {}) };
      }),
    })),
    principles: ["Arabic isn't a translation", "The AI suggests. People decide.", "One version of everything"],
    buttons: [CTA.studio, CTA.company],
  },
  COMMON,
);

const arabic: PageDoc = {
  path: "/platform/arabic",
  shortTitle: "Built in Arabic",
  title: "Built in Arabic · Markyos",
  description: "Markyos didn't learn Arabic later. It was built on it, alongside English, as equals.",
  breadcrumbs: [HOME, PLATFORM],
  priority: 0.8,
  blocks: [
    {
      kind: "hero",
      title: "Both directions. One brand.",
      lead: "Markyos didn't learn Arabic later. It was built on it, alongside English, as equals.",
      buttons: [CTA.startFree],
      mock: "guidelines",
    },
    {
      kind: "cards",
      cols: 4,
      items: [
        { title: "The whole interface mirrors.", icon: "exchange" },
        { title: "An Arabic logo and a Latin one, each in its own slot.", icon: "shapes" },
        { title: "Written in both languages, not translated.", icon: "languages" },
        { title: "Terms that stay put across both languages.", icon: "book" },
      ],
    },
    {
      kind: "cta",
      title: "Finally, a platform that doesn't treat Arabic as a guest.",
      buttons: [CTA.startFree],
      links: [LINK.contact],
    },
  ],
};

const security: PageDoc = {
  path: "/security",
  shortTitle: "Security",
  title: "Security · Markyos",
  description: "How we protect your files and your words, and what we never do with them.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "Your brand is yours. So are your words.",
      lead: "How we protect your files and your words, and what we never do with them.",
    },
    {
      kind: "cards",
      cols: 3,
      items: [
        { title: "Nothing is public until you publish.", icon: "lock" },
        {
          title: "Permissions live on the server",
          body: "Viewers can't edit, and a studio sees only what it was invited to.",
          icon: "shieldAlt",
        },
        {
          title: "Your words aren't kept",
          body: "And the AI runs only when you ask.",
          icon: "key",
        },
      ],
    },
    {
      kind: "callout",
      title: "To report a vulnerability",
      body: ["Write to us and pick the security topic. We read every report."],
      cta: CTA.security,
    },
    {
      kind: "cta",
      title: COMMON.finalTitle,
      buttons: [CTA.startFree],
      links: [LINK.privacy],
    },
  ],
};

export const platformPages: PageDoc[] = [platform, arabic, security];

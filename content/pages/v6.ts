import type { Cta } from "../types";
import type { Breadcrumb, CardItem, PageBlock, PageDoc, TermItem } from "./types";
import type { MockName } from "@/components/public/mock/registry";
import type { FeatureId } from "@/lib/status";
import type { IconName } from "@/components/ui";

/*
 * The page shapes of copy v6 (9 Dec 2026).
 *
 * v6 gives every kind of page one fixed shape: an audience page is a hero,
 * four features, a Nabeeh line, a price line and three questions; a feature
 * page is a headline, a line, a button, three steps, a Nabeeh line and a
 * plans line. These builders are those shapes, and the Arabic and English
 * files only supply the words. So the two editions cannot drift in structure:
 * the same function lays out both.
 *
 * Every page ends on the site's last call, «ابنِ الهوية. سلّمها. وأبقِها
 * حيّة.», unless v6 writes the page its own.
 */

/** The words every page shares, written once per locale. */
export type Common = {
  home: Breadcrumb;
  solutions: Breadcrumb;
  platform: Breadcrumb;
  company: Breadcrumb;
  startFree: Cta;
  contact: Cta;
  /** «ابنِ الهوية. سلّمها. وأبقِها حيّة.» */
  finalTitle: string;
  nabeehWith: string;
  nabeehHere: string;
  priceLabel: string;
  plansLabel: string;
  compare: Cta;
  questions: string;
  details: string;
};

function lastCall(c: Common, title?: string, button?: Cta): PageBlock {
  return { kind: "cta", title: title ?? c.finalTitle, buttons: [button ?? c.startFree], links: [c.contact] };
}

/* ── Audience pages ───────────────────────────────────────────────────── */

export type AudienceText = {
  path: string;
  short: string;
  seo: string;
  description: string;
  title: string;
  lead: string;
  button: Cta;
  mock: MockName;
  features: { title: string; body: string; icon: IconName; href: string }[];
  nabeeh: string;
  price: string;
  faq: { q: string; a: string }[];
};

export function audiencePage(t: AudienceText, c: Common): PageDoc {
  return {
    path: t.path,
    shortTitle: t.short,
    title: t.seo,
    description: t.description,
    breadcrumbs: [c.home, c.solutions],
    priority: 0.9,
    blocks: [
      { kind: "hero", eyebrow: t.short, title: t.title, lead: t.lead, buttons: [t.button], mock: t.mock },
      {
        kind: "cards",
        cols: 4,
        items: t.features.map<CardItem>((f) => ({
          title: f.title,
          body: f.body,
          icon: f.icon,
          cta: { label: c.details, href: f.href },
        })),
      },
      {
        kind: "terms",
        cols: 2,
        items: [
          { term: c.nabeehWith, body: t.nabeeh },
          { term: c.priceLabel, body: t.price, cta: c.compare },
        ],
      },
      { kind: "faq", title: c.questions, items: t.faq },
      lastCall(c),
    ],
  };
}

export type HubText = {
  title: string;
  lead: string;
  seo: string;
  description: string;
  cards: { title: string; body: string; cta: Cta; icon: IconName }[];
  under: string;
};

export function solutionsHub(t: HubText, c: Common): PageDoc {
  return {
    path: "/solutions",
    shortTitle: c.solutions.label,
    title: t.seo,
    description: t.description,
    breadcrumbs: [c.home],
    priority: 0.9,
    blocks: [
      { kind: "hero", title: t.title, lead: t.lead },
      { kind: "cards", cols: 3, items: t.cards.map((card) => ({ ...card })) },
      { kind: "callout", body: [t.under] },
      lastCall(c),
    ],
  };
}

/* ── Feature pages ────────────────────────────────────────────────────── */

export type FeatureText = {
  slug: string;
  short: string;
  description: string;
  title: string;
  lead: string;
  button: Cta;
  mock?: MockName;
  feature?: FeatureId;
  /** Three steps, or for viewers and sharing, what is inside. */
  steps?: string[];
  nabeeh?: string;
  plans?: string;
  /** A line v6 adds to one page, such as the handoff's partner reward. */
  extra?: TermItem;
};

export function featurePage(t: FeatureText, c: Common): PageDoc {
  const terms: TermItem[] = [];
  if (t.nabeeh) terms.push({ term: c.nabeehHere, body: t.nabeeh });
  if (t.plans) terms.push({ term: c.plansLabel, body: t.plans });
  if (t.extra) terms.push(t.extra);

  const blocks: PageBlock[] = [
    {
      kind: "hero",
      eyebrow: t.short,
      title: t.title,
      lead: t.lead,
      buttons: [t.button],
      ...(t.mock ? { mock: t.mock } : {}),
      ...(t.feature ? { feature: t.feature } : {}),
    },
  ];
  if (t.steps?.length) blocks.push({ kind: "steps", items: t.steps.map((body) => ({ body })) });
  if (terms.length) blocks.push({ kind: "terms", cols: terms.length > 2 ? 3 : 2, items: terms });
  if (t.steps?.length) blocks.push(lastCall(c, undefined, t.button));

  return {
    path: `/platform/${t.slug}`,
    shortTitle: t.short,
    title: `${t.short} · ${c.home.label === "Home" ? "Markyos" : "ماركيوس"}`,
    description: t.description,
    breadcrumbs: [c.home, c.platform],
    priority: 0.8,
    blocks,
  };
}

/* ── Platform hub ─────────────────────────────────────────────────────── */

export type PlatformText = {
  eyebrow: string;
  title: string;
  lead: string;
  seo: string;
  description: string;
  columns: { name: string; items: { name: string; line: string; slug: string; feature?: FeatureId }[] }[];
  principles: string[];
  buttons: [Cta, Cta];
};

export function platformHub(t: PlatformText, c: Common): PageDoc {
  return {
    path: "/platform",
    shortTitle: c.platform.label,
    title: t.seo,
    description: t.description,
    breadcrumbs: [c.home],
    priority: 0.9,
    blocks: [
      { kind: "hero", eyebrow: t.eyebrow, title: t.title, lead: t.lead, buttons: t.buttons, mock: "brandHub" },
      ...t.columns.map<PageBlock>((col) => ({
        kind: "terms",
        title: col.name,
        cols: 2,
        items: col.items.map((item) => ({
          term: item.name,
          body: item.line,
          cta: { label: c.details, href: `/platform/${item.slug}` },
          ...(item.feature ? { feature: item.feature } : {}),
        })),
      })),
      { kind: "cards", cols: 3, items: t.principles.map((title) => ({ title })) },
      lastCall(c),
    ],
  };
}

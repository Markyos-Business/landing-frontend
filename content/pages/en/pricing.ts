import { currentPricingPage } from "../../current-pricing.ts";
import type { PageDoc } from "../types";
import { CTA, HOME, LINK } from "./_shared";

/** Pricing copy, shared with the homepage; the figures are the backend's /billing/plans/ at render. */

const pricing = currentPricingPage("en");

/* ── Roadmap, copy v6 (9 Dec 2026). Same blocks as the Arabic file. ──── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "Roadmap",
  title: "Roadmap · Markyos",
  description: "What we're building has no dates here, because we'd rather be honest than promise.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "What's built. What's next.",
      lead: "What we're building has no dates here, because we'd rather be honest than promise.",
    },
    {
      kind: "terms",
      title: "Live at launch",
      cols: 3,
      items: [
        { term: "Forms and analysis" },
        { term: "Strategy and the assistant" },
        { term: "Asset library" },
        { term: "Guideline site" },
        { term: "Mockup builder" },
        { term: "Handoff" },
        { term: "Studio board" },
        { term: "Voice and tone checker" },
        { term: "Leadership alignment" },
        { term: "Ask the Brand" },
        { term: "AI Connector" },
      ],
    },
    {
      kind: "terms",
      title: "Coming soon",
      cols: 3,
      items: [
        { term: "Moodboards", feature: "moodboard" },
        { term: "Art direction", feature: "art-direction" },
        { term: "Department playbooks", feature: "department-playbooks" },
        { term: "Chrome extension", feature: "chrome-extension" },
        { term: "Old PDF guide conversion", feature: "pdf-import" },
        { term: "Brand health", feature: "brand-health" },
        { term: "Enterprise plan", feature: "sso" },
      ],
    },
    {
      kind: "callout",
      title: "What we won't build, on purpose",
      body: ["A CRM, a design tool, AI-drawn logos."],
      cta: CTA.suggestFeature,
    },
    { kind: "cta", title: "Build it. Hand it over. Keep it alive.", buttons: [CTA.startFree], links: [LINK.contact] },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

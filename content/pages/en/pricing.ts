import { currentPricingPage } from "../../current-pricing.ts";
import { roadmapItems } from "../roadmap";
import type { PageDoc } from "../types";
import { HOME } from "./_shared";

const pricing = currentPricingPage("en");

/* ── Roadmap (Section 33) — English v7 ────────────────────────────────── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "Roadmap",
  title: "Roadmap · Markyos",
  description: "Explore the Markyos product roadmap for brand management. See what’s available now, what we’re working on and what’s planned after the private beta.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "roadmap",
      title: "Product roadmap",
      lead: "What's ready, what we're working on, and what comes next.",
      plannedNote: "We order plans by what our users need, so we don't attach dates.",
      items: roadmapItems("en"),
      cta: { label: "Suggest an improvement", href: "/contact?topic=feature" },
    },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

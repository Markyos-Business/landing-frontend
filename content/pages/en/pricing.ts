import { currentPricingPage } from "../../current-pricing.ts";
import type { PageDoc } from "../types";
import { HOME } from "./_shared";

const pricing = currentPricingPage("en");

/* ── Roadmap (Section 33) — English v7 ────────────────────────────────── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "Roadmap",
  title: "Roadmap · Markyos",
  description: "What is available in Markyos during private beta, and what is planned next.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "Roadmap",
      lead: "What is available today, and what we are building next based on feedback from private beta teams.",
    },
    {
      kind: "terms",
      title: "Available during private beta",
      cols: 1,
      items: [
        {
          term: "Client handoff and MCP read access",
          body: "Our team assists with client handoff. Compatible AI tools can read approved brand information through MCP on paid plans.",
        },
      ],
    },
    {
      kind: "terms",
      title: "What's planned?",
      cols: 1,
      items: [
        {
          term: "Self-service transfers and approved AI edits",
          body: "We're planning self service transfers and edits through connected AI tools that require your approval. Priorities may change as we learn from beta teams.",
        },
      ],
    },
    {
      kind: "cta",
      title: "Have an idea that would help your team?",
      buttons: [{ label: "Suggest an improvement", href: "/contact?topic=feature" }],
    },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

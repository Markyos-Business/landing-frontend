import { currentPricingPage } from "../../current-pricing.ts";
import { roadmapItems } from "../roadmap";
import type { PageDoc } from "../types";
import { HOME } from "./_shared";

const pricing = currentPricingPage("ar");

/* ── خطط التطوير (Section 33) — Arabic v7 ─────────────────────────────── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "خطط التطوير",
  title: "خطط التطوير · ماركيوس",
  description: "تعرّف على المتاح الآن في ماركيوس لإدارة البراند، وما نعمل عليه، وما نخطط له بعد التجربة الخاصة.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "roadmap",
      title: "خطط التطوير",
      lead: "ما صار متاحاً، وما نعمل عليه، وما يأتي بعده.",
      plannedNote: "نرتّب الخطط حسب ما يحتاجه مستخدمونا، لذلك لا نكتب لها مواعيد.",
      items: roadmapItems("ar"),
      cta: { label: "اقترح تحسيناً", href: "/contact?topic=feature" },
    },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

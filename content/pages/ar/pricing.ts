import { currentPricingPage } from "../../current-pricing.ts";
import type { PageDoc } from "../types";
import { HOME } from "./_shared";

const pricing = currentPricingPage("ar");

/* ── خطط التطوير (Section 33) — Arabic v7 ─────────────────────────────── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "خطط التطوير",
  title: "خطط التطوير · ماركيوس",
  description: "ما المتاح اليوم في ماركيوس خلال النسخة التجريبية الخاصة، وما الذي نعمل عليه قريباً.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "خطط التطوير",
      lead: "ما المتاح اليوم، وما نعمل عليه استناداً إلى ملاحظات الفرق في التجربة الخاصة.",
    },
    {
      kind: "terms",
      title: "ما المتاح اليوم؟",
      cols: 1,
      items: [
        {
          term: "التسليم والربط عبر MCP",
          body: "خلال التجربة الخاصة نساعد في تسليم العلامة للعميل. تقدر الأدوات المتوافقة قراءة معلومات العلامة عبر MCP ضمن الباقات المدفوعة.",
        },
      ],
    },
    {
      kind: "terms",
      title: "ما الذي نعمل عليه؟",
      cols: 1,
      items: [
        {
          term: "نقل الملكية المباشر وتعديلات MCP بموافقتك",
          body: "نخطط لإتاحة نقل الملكية مباشرة، والسماح لأدوات الذكاء الاصطناعي باقتراح تعديلات تحفظها بعد موافقتك. قد تتغيّر الأولويات مع ملاحظات المستخدمين.",
        },
      ],
    },
    {
      kind: "cta",
      title: "عندك اقتراح يفيد فريقك؟",
      buttons: [{ label: "اقترح تحسيناً", href: "/contact?topic=feature" }],
    },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

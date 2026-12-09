import { currentPricingPage } from "../../current-pricing.ts";
import type { PageDoc } from "../types";
import { CTA, HOME, LINK } from "./_shared";

/** Pricing copy, shared with the homepage; the figures are the backend's /billing/plans/ at render. */

const pricing = currentPricingPage("ar");

/* ── خريطة الطريق, copy v6 (9 Dec 2026) ───────────────────────────────── */

const roadmap: PageDoc = {
  path: "/roadmap",
  shortTitle: "خريطة الطريق",
  title: "خريطة الطريق · ماركيوس",
  description: "ما نبنيه في ماركيوس الآن وما يأتي بعده. نكتبه دون مواعيد، لأننا نفضّل أن نَصدقك على أن نَعِدك.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "ما بنيناه. وما نبنيه.",
      lead: "ما نبنيه نكتبه دون مواعيد، لأننا نفضّل أن نَصدقك على أن نَعِدك.",
    },
    {
      kind: "terms",
      title: "متاح عند الإطلاق",
      cols: 3,
      items: [
        { term: "الاستبيان والتحليل" },
        { term: "الاستراتيجية والمساعد" },
        { term: "مركز الأصول" },
        { term: "موقع الدليل" },
        { term: "صانع الموك اب" },
        { term: "التسليم" },
        { term: "لوحة الاستوديو" },
        { term: "الصوت ومدقّق النبرة" },
        { term: "استبيان القيادة" },
        { term: "«اسأل علامتك»" },
        { term: "موصّل الذكاء الاصطناعي" },
      ],
    },
    {
      kind: "terms",
      title: "قريباً",
      cols: 3,
      items: [
        { term: "لوحات الإلهام", feature: "moodboard" },
        { term: "التوجيه الفني", feature: "art-direction" },
        { term: "أدلّة الأقسام", feature: "department-playbooks" },
        { term: "إضافة Chrome", feature: "chrome-extension" },
        { term: "تحويل دليل PDF قديم", feature: "pdf-import" },
        { term: "صحة العلامة", feature: "brand-health" },
        { term: "خطة المؤسسات", feature: "sso" },
      ],
    },
    {
      kind: "callout",
      title: "ما لن نبنيه، عن قصد",
      body: ["نظام مبيعات، وأداة تصميم، وشعارات بالذكاء الاصطناعي."],
      cta: CTA.suggestFeature,
    },
    { kind: "cta", title: "ابنِ الهوية. سلّمها. وأبقِها حيّة.", buttons: [CTA.startFree], links: [LINK.contact] },
  ],
};

export const pricingPages: PageDoc[] = [pricing, roadmap];

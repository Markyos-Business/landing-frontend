import type { PageDoc } from "../types";
import { platformHub } from "../v6";
import { COMMON, CTA, HOME, LINK, PLATFORM } from "./_shared";
import { FEATURES } from "./features";

/*
 * المنصة · بُنيت بالعربية · الأمان, copy v6 (9 Dec 2026).
 *
 * The security page still claims only what the server enforces, which v6
 * cuts to three promises. The vulnerability address is "[البريد]" in v6, so
 * the page points at the contact form's security topic until one exists.
 */

const columns = [
  { name: "اكتشف وفكّر", slugs: ["discovery-forms", "ai-analysis", "strategy-hub", "moodboards"] },
  {
    name: "ابنِ وسلّم",
    slugs: ["asset-library", "guideline-site", "mockup-builder", "studio-board", "handoff"],
  },
  { name: "أدِر", slugs: ["brand-voice", "tone-checker", "leadership-alignment", "viewers-sharing"] },
];

const platform = platformHub(
  {
    eyebrow: "كل الأصول. كل الإرشادات. بالاتجاهين.",
    title: "اصنع. سلّم. أدِر.",
    lead: "كل ما تحتاجه العلامة في منصة واحدة، وكل جزء فيها يغذّي الذي بعده. وفي قلبها نبيه.",
    seo: "المنصة · ماركيوس",
    description:
      "كل ما تحتاجه العلامة في منصة واحدة: اكتشف وفكّر، ابنِ وسلّم، وأدِر. وفي قلبها نبيه.",
    columns: columns.map((col) => ({
      name: col.name,
      items: col.slugs.map((slug) => {
        const f = FEATURES.find((x) => x.slug === slug)!;
        return { name: f.short, line: f.title, slug, ...(f.feature ? { feature: f.feature } : {}) };
      }),
    })),
    principles: ["العربية ليست ترجمة", "الذكاء يقترح، والإنسان يقرر", "نسخة واحدة من كل شيء"],
    buttons: [CTA.studio, CTA.company],
  },
  COMMON,
);

const arabic: PageDoc = {
  path: "/platform/arabic",
  shortTitle: "بُنيت بالعربية",
  title: "بُنيت بالعربية · ماركيوس",
  description: "ماركيوس لم يتعلّم العربية لاحقاً. بُني عليها، ومعها الإنجليزية، على قدم المساواة.",
  breadcrumbs: [HOME, PLATFORM],
  priority: 0.8,
  blocks: [
    {
      kind: "hero",
      title: "في الاتجاهين، باتجاهٍ واحد.",
      lead: "ماركيوس لم يتعلّم العربية لاحقاً. بُني عليها، ومعها الإنجليزية، على قدم المساواة.",
      buttons: [CTA.startFree],
      mock: "guidelines",
    },
    {
      kind: "cards",
      cols: 4,
      items: [
        { title: "الواجهة كلها تنعكس.", icon: "exchange" },
        { title: "شعار عربي وشعار لاتيني، لكل منهما خانته.", icon: "shapes" },
        { title: "نصوص مكتوبة باللغتين، لا مترجمة.", icon: "languages" },
        { title: "مصطلحات لا تتغيّر بين اللغتين.", icon: "book" },
      ],
    },
    {
      kind: "cta",
      title: "أخيراً، منصة لا تعامل العربية كضيفة.",
      buttons: [CTA.startFree],
      links: [LINK.contact],
    },
  ],
};

const security: PageDoc = {
  path: "/security",
  shortTitle: "الأمان",
  title: "الأمان · ماركيوس",
  description: "كيف نحمي ملفاتك ونصوصك في ماركيوس، ومن يستطيع الوصول إليها، وما لا نفعله بها أبداً.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "علامتك لك. وكلماتك كذلك.",
      lead: "كيف نحمي ملفاتك ونصوصك، وما لا نفعله بهما.",
    },
    {
      kind: "cards",
      cols: 3,
      items: [
        { title: "لا شيء عام حتى تنشره.", icon: "lock" },
        {
          title: "الصلاحيات على الخادم",
          body: "المشاهد لا يعدّل، والاستوديو يرى ما دُعي إليه فقط.",
          icon: "shieldAlt",
        },
        {
          title: "نصوصك لا تُحفظ",
          body: "والذكاء لا يعمل إلا حين تطلبه.",
          icon: "key",
        },
      ],
    },
    {
      kind: "callout",
      title: "للإبلاغ عن ثغرة",
      body: ["راسلنا واختر موضوع «الأمان». نقرأ كل بلاغ."],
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

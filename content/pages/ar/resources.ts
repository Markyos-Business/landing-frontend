import type { PageDoc } from "../types";
import { COMMON, CTA, HOME, LINK } from "./_shared";

/*
 * الموارد · من نحن · تواصل معنا, copy v6 (9 Dec 2026).
 *
 * The blog, the guides, the Help Center and the comparisons are editorial
 * content with their own routes (src/lib/content/adapter.ts is the
 * boundary). /resources points at them, with each hub's v6 headline as its
 * line.
 *
 * The about story is v6's placeholder until Abdullah rewrites it in his own
 * voice, as the copy file asks.
 */

const resources: PageDoc = {
  path: "/resources",
  shortTitle: "الموارد",
  title: "الموارد · ماركيوس",
  description: "مقالات، وأدلة، وقوالب مجانية للعلامات التجارية، بالعربية والإنجليزية. ما تعلّمناه من بناء الهويات وتسليمها، لتستخدمه في مشروعك القادم.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "تعلّم كيف تُبنى العلامات، وكيف تبقى.",
      lead: "مقالات، وأدلة، وقوالب مجانية. بالعربية والإنجليزية.",
    },
    {
      kind: "cards",
      cols: 3,
      items: [
        {
          title: "المدونة",
          icon: "book",
          body: "ما تعلّمناه من بناء العلامات.",
          cta: { label: "اقرأ المدونة", href: "/blog" },
        },
        {
          title: "الأدلة والقوالب",
          icon: "fileAlt",
          body: "خذها مجاناً. واستخدمها غداً.",
          cta: { label: "تصفّح الأدلة", href: "/guides" },
        },
        {
          title: "مركز المساعدة",
          icon: "help",
          body: "كيف نساعدك؟",
          cta: { label: "افتح مركز المساعدة", href: "/help" },
        },
        {
          title: "المقارنات",
          icon: "exchange",
          body: "مقارنات صريحة. ما نفعله أفضل، وما تفعله أدواتك أفضل.",
          cta: { label: "اقرأ المقارنات", href: "/compare" },
        },
        {
          title: "الجديد",
          icon: "history",
          body: "كل تحديث بسطر: ما تغيّر، ولماذا يهمّك.",
          cta: LINK.whatsNew,
        },
      ],
    },
    {
      kind: "signup",
      title: "رسالة واحدة في الشهر. وفكرة واحدة تستحق.",
      placeholder: "بريدك الإلكتروني",
      submit: "اشترك",
      topic: "newsletter",
    },
  ],
};

const about: PageDoc = {
  path: "/about",
  shortTitle: "من نحن",
  title: "من نحن · ماركيوس",
  description: "مصمّم علامات منذ 2019 بنى ماركيوس لأن الهوية كانت تخرج في ملف ثم تتوه، وكانت العربية دائماً الجزء الأضعف. هذه قصة المنصة ومن يقف خلفها.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "بُني من داخل المشكلة.",
      lead: "منذ 2019 وأنا أصمّم العلامات. وفي كل مرة كانت العلامة تخرج في ملف، ثم تتوه خلال عام. فبنيت المكان الذي تمنّيته في كل مشروع.",
    },
    {
      kind: "cards",
      cols: 4,
      items: [
        { title: "العلامة مكان، لا ملف", icon: "folderOpen" },
        { title: "العربية لغة أولى، لا ترجمة", icon: "languages" },
        { title: "الذكاء يقترح، والإنسان يقرر", icon: "magic" },
        { title: "حين ينجح العميل، يكسب الاستوديو", icon: "users" },
      ],
    },
    {
      kind: "cta",
      title: "اترك بصمتك، واجعلها تدوم.",
      buttons: [CTA.startFree],
      links: [COMMON.contact],
    },
  ],
};

const contact: PageDoc = {
  path: "/contact",
  shortTitle: "تواصل معنا",
  title: "تواصل معنا · ماركيوس",
  description: "تواصل مع فريق ماركيوس: المبيعات والمؤسسات، والدعم، وشراكات الاستوديوهات، والصحافة.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "hero",
      title: "تحدّث معنا.",
      lead: "فريق صغير، يقرأ كل رسالة.",
    },
    {
      kind: "contact",
      submit: "أرسل",
    },
  ],
};

export const resourcePages: PageDoc[] = [resources, about, contact];

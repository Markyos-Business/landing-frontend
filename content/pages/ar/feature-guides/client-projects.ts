import { featurePage } from "./page";
import { screens } from "./screens";

export const clientProjects = featurePage({
  path: "/solutions/client-projects",
  shortTitle: "مشاريع العملاء",
  title: "إدارة مشاريع الهوية البصرية · ماركيوس",
  description:
    "تابع كل عميل من الاستبيان حتى التسليم في لوحة واحدة، واعرف الخطوة التالية لكل مشروع.",
  opener: "projects",
  headline: "كل عميل، وخطوته التالية.",
  lead: "لوحة واحدة من الاستبيان حتى التسليم. تفتحها وتعرف بماذا تبدأ يومك.",
  screen: screens["project-board"],
  benefits: {
    title: "لا مشروع منسي",
    items: [
      {
        title: "مراحل واضحة",
        body: "ثماني خطوات، من الاكتشاف إلى التسليم.",
        icon: "layers",
      },
      {
        title: "الخطوة التالية",
        body: "زر واحد يأخذك إلى ما ينتظرك.",
        icon: "check",
      },
      {
        title: "آخر حركة",
        body: "ترى كم مضى على كل مشروع دون تقدّم.",
        icon: "history",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: "أول يوم مع عميل جديد",
    lead: "جهّز مساحة العميل حتى يبدأ المصمّم من موجز واضح.",
    items: [
      {
        title: "أنشئ المشروع",
        body: "باسم البراند.",
        screen: screens["project-eight-steps"],
      },
      {
        title: "أرسل الاستبيان",
        body: "في اليوم نفسه، والعميل متحمس.",
        screen: screens["discovery-status-table"],
      },
      {
        title: "ادعُ المصمّم",
        body: "فيبدأ من قرار مكتوب.",
        screen: screens["project-brand-summary"],
      },
    ],
  },
  details: {
    layout: "directory",
    title: "كل ما يخص العميل في صفحة",
    items: [
      {
        title: "ملامح البراند",
        body: "التموضع والنبرة والجمهور والألوان، حتى الآن.",
      },
      {
        title: "المسودات",
        body: "عدد ما ينتظر قرارك.",
      },
      {
        title: "الفريق",
        body: "من يعمل على المشروع، ودوره.",
      },
      {
        title: "رابط العميل",
        body: "ترسله مرة ثانية دون بحث.",
      },
      {
        title: "ستة أعمدة",
        body: "من الاستكشاف حتى الدليل المنشور.",
      },
      {
        title: "الأرشيف",
        body: "المشروع المؤرشف لا يُحسب من حدّك.",
      },
    ],
  },
  example: {
    title: "«وين وصلنا؟»",
    items: [
      {
        title: "قبل",
        body: "سؤال كل صباح في مجموعة الواتساب.",
      },
      {
        title: "مع ماركيوس",
        body: "تفتح اللوحة، والجواب أمامك.",
      },
    ],
  },
  faq: [
    {
      q: "هل يغني عن أداة المهام؟",
      a: "لا. يتابع مراحل البراند، وليس المهام اليومية والفواتير.",
    },
    {
      q: "هل ألتزم بالخطوات كلها؟",
      a: "لا. ابدأ من الهوية إن وصلك العميل بشعار جاهز.",
    },
    {
      q: "هل يرى عميل مشاريع غيره؟",
      a: "لا. يفتح ما شاركته معه فقط.",
    },
  ],
  closing: "ابدأ بمشروع واحد.",
});

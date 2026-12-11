import type { PageDoc } from "../types";
import { audiencePage, solutionsHub } from "../v6";
import { COMMON, CTA } from "./_shared";

/*
 * The solutions hub and the three audience pages, copy v6 (9 Dec 2026).
 *
 * v6 gives each audience the same shape: a hero, four features, a Nabeeh
 * line, a price line and three questions. The shape is `audiencePage` in
 * ../v6.ts; this file is only the words, verbatim from the v6 Arabic file.
 */

const hub = solutionsHub(
  {
    title: "اختر طريقك.",
    lead: "ماركيوس واحد، وثلاثة طرق للدخول.",
    seo: "الحلول · ماركيوس",
    description: "لكل من يصنع العلامات أو يديرها: الاستوديوهات، والمستقلون، والشركات. اختر طريقتك في العمل، وانظر ما يقدّمه لك ماركيوس.",
    cards: [
      {
        title: "الاستوديوهات",
        body: "من السؤال الأول، إلى التسليم الأخير.",
        icon: "users",
        cta: { label: "للاستوديوهات", href: "/solutions/studios" },
      },
      {
        title: "المستقلون",
        body: "اعمل وحدك. واظهر بحجم فريق.",
        icon: "user",
        cta: { label: "للمستقلين", href: "/solutions/freelancers" },
      },
      {
        title: "الشركات",
        body: "على الهوية، في الوقت، وباللغتين.",
        icon: "building",
        cta: { label: "للشركات", href: "/solutions/companies" },
      },
    ],
    under:
      "علامتك أم علامة عميلك؟ لعميلك فأنت استوديو، ولشركتك فأنت شركة. والحساب الواحد يجمع الاثنين.",
  },
  COMMON,
);

const studios = audiencePage(
  {
    path: "/solutions/studios",
    short: "الاستوديوهات والوكالات",
    seo: "ماركيوس للاستوديوهات · من السؤال الأول إلى التسليم الأخير",
    description: "كل مشاريع عملائك في لوحة واحدة، من الاستبيان إلى مركز حيّ يملكه العميل.",
    title: "من السؤال الأول، إلى التسليم الأخير.",
    lead: "كل مشاريع عملائك في لوحة واحدة، من الاستبيان إلى مركز حيّ يملكه العميل.",
    button: CTA.firstProject,
    mock: "projects",
    features: [
      {
        title: "لوحة الاستوديو",
        body: "كل مشروع، وكل مرحلة، بنظرة واحدة.",
        icon: "grid",
        href: "/platform/studio-board",
      },
      {
        title: "الاستبيان والتحليل",
        body: "تعرف التناقضات قبل أن تصمّم.",
        icon: "form",
        href: "/platform/discovery-forms",
      },
      {
        title: "موقع الدليل",
        body: "أيام من التنسيق، في بضع نقرات.",
        icon: "book",
        href: "/platform/guideline-site",
      },
      {
        title: "التسليم",
        body: "عميلك يملك علامته، وأنت تبقى بدورك.",
        icon: "key",
        href: "/platform/handoff",
      },
    ],
    nabeeh: "يقرأ كل استبيان قبلك، ويكتب أول المسودات. وعملاؤك لا يرونه.",
    price: "الاستوديو {price:studio} شهرياً لعشر علامات وخمسة أعضاء. والمسلّمة لا تُحتسب.",
    faq: [
      { q: "هل يحلّ محل نظام المبيعات؟", a: "لا. العروض والفواتير تبقى في أدواتك." },
      { q: "والهوية جاهزة قبل أن نبدأ؟", a: "ابدأ من استلام الملفات مباشرة." },
      { q: "هل يرى عميلي المراجع؟", a: "يرى ما تشاركه فقط." },
    ],
  },
  COMMON,
);

const freelancers = audiencePage(
  {
    path: "/solutions/freelancers",
    short: "المستقلون",
    seo: "ماركيوس للمستقلين · اعمل وحدك واظهر بحجم فريق",
    description: "قراءة استراتيجية لكل عميل، ودليل دون ساعات تنسيق، وتسليم يتحدث عنه عميلك.",
    title: "اعمل وحدك. واظهر بحجم فريق.",
    lead: "قراءة استراتيجية لكل عميل، ودليل دون ساعات تنسيق، وتسليم يتحدث عنه عميلك.",
    button: CTA.firstProject,
    mock: "drafts",
    features: [
      {
        title: "التحليل الذكي",
        body: "استراتيجي بجانبك في كل مشروع.",
        icon: "magic",
        href: "/platform/ai-analysis",
      },
      {
        title: "موقع الدليل",
        body: "الساعات التي لا يدفع أحد ثمنها، اختفت.",
        icon: "book",
        href: "/platform/guideline-site",
      },
      {
        title: "التسليم",
        body: "اللحظة التي يتذكرها العميل، ومنها تأتي الإحالة.",
        icon: "key",
        href: "/platform/handoff",
      },
      {
        title: "صانع الموك اب",
        body: "يرى عميلك هويته قبل أن يوافق.",
        icon: "image",
        href: "/platform/mockup-builder",
      },
    ],
    nabeeh:
      "مدرّبك الخاص. يلتقط ما فاتك، ويقول لك ماذا تسأل في المكالمة القادمة. وعميلك لا يراه أبداً.",
    price: "علامتك الأولى مجانية. وخطة المستقل {price:freelancer} شهرياً لثلاث علامات نشطة.",
    faq: [
      { q: "مشروع كامل مجاناً، فعلاً؟", a: "نعم، من الاستبيان حتى التسليم، مع شارة صغيرة." },
      { q: "هل يحتاج عميلي حساباً؟", a: "فقط حين يتسلّم المركز." },
      { q: "وإن صار لي فريق؟", a: "انتقل إلى الاستوديو، ومشاريعك معك." },
    ],
  },
  COMMON,
);

const companies = audiencePage(
  {
    path: "/solutions/companies",
    short: "الشركات",
    seo: "ماركيوس للشركات · على الهوية، في الوقت، وباللغتين",
    description:
      "مركز واحد لملفات علامتك ودليلها وصوتها، يستخدمه كل موظف. فتتوقف عن أن تكون من يُسأل عن كل شيء.",
    title: "على الهوية، في الوقت، وباللغتين.",
    lead: "مركز واحد لملفات علامتك ودليلها وصوتها، يستخدمه كل موظف. فتتوقف عن أن تكون من يُسأل عن كل شيء.",
    button: CTA.setupBrand,
    mock: "tone",
    features: [
      {
        title: "مركز الأصول",
        body: "نسخة واحدة صحيحة من كل ملف.",
        icon: "folderOpen",
        href: "/platform/asset-library",
      },
      {
        title: "فحص النبرة",
        body: "اعرف خلال ثوانٍ إن كان النص يشبهك.",
        icon: "check",
        href: "/platform/tone-checker",
      },
      {
        title: "الفريق كله",
        body: "خمسة يعدّلونها، ويستخدمها الجميع.",
        icon: "users",
        href: "/platform/viewers-sharing",
      },
      {
        title: "صوت العلامة",
        body: "العربية والإنجليزية تقولان الشيء نفسه.",
        icon: "comments",
        href: "/platform/brand-voice",
      },
    ],
    nabeeh: "يراجع كل نص قبل النشر، ويجيب فريقك بدلاً منك.",
    price: "تدفع للعلامة، لا للأشخاص. {price:company} شهرياً لكل علامة، و5 محرّرين، ومشاهدون بلا حد.",
    faq: [
      {
        q: "هل ندفع عن كل موظف؟",
        a: "لا. 5 محرّرين لكل علامة، والمحرّر الإضافي {price:company-editor}، والمشاهدون بلا حد.",
      },
      { q: "ماذا يحدث لنصوصنا حين نراجعها؟", a: "لا تُحفظ، إلا إن اخترتم." },
      { q: "هل نحتاج استوديو؟", a: "لا. تبدؤون وحدكم، وتدعون الاستوديو إن أردتم." },
    ],
  },
  COMMON,
);

export const audiencePages: PageDoc[] = [hub, studios, freelancers, companies];

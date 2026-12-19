import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, SOLUTIONS } from "./_shared";

/*
 * الحلول وصفحات الجمهور (Sections 05–08) — Arabic v7.
 */

const hub = v7CapturePage({
  path: "/solutions",
  shortTitle: "الحلول",
  title: "الحلول · ماركيوس",
  description:
    "ما الذي تعمل عليه اليوم؟ حلول للمستقلين والاستوديوهات والشركات لبناء العلامة وإدارتها في مكان واحد.",
  breadcrumbs: [HOME],
  priority: 0.9,
  sections: [
    {
      title: "ما الذي تعمل عليه اليوم؟",
      body: "إذا كنت تصمّم لعميل، ابدأ بأسئلة الاكتشاف. وإذا كنت تدير استوديو، تابع إجابات العملاء ومراحل المشاريع من لوحة واحدة.",
      captureId: "S04",
      cta: { label: "حلول المستقلين", href: "/solutions/freelancers" },
      secondaryCta: { label: "حلول الاستوديوهات", href: "/solutions/studios" },
    },
    {
      title: "عندك علامة وفريق؟",
      body: "اجمع الملفات المعتمدة، واتفقوا على طريقة الحديث مع العملاء، ثم جرّبوا القواعد على رسالة حقيقية.",
      captureId: "S05",
      cta: { label: "حلول الشركات", href: "/solutions/companies" },
    },
  ],
});

const freelancers = v7CapturePage({
  path: "/solutions/freelancers",
  shortTitle: "المستقلون",
  title: "للمستقلين · ماركيوس",
  description: "حوّل إجابات عميلك إلى اتجاه واضح للتصميم، ووفّر وقت تنسيق دليل الهوية.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  sections: [
    {
      title: "ادخل اجتماعك بأسئلة أدق",
      body: "أرسل استبياناً قبل المكالمة. إذا وصف العميل منتجه بأنه فاخر وحدّد الطلاب جمهوراً له، اسأله عن السعر الذي يناسبهم قبل اختيار اتجاه التصميم.",
      captureId: "S10",
      cta: { label: "ابدأ مشروعك الأول", href: "/start?type=freelancer" },
    },
    {
      title: "وفّر وقت تنسيق الدليل",
      body: "اختر ترتيب الأقسام وشكل عرض الألوان والخطوط. استعرض الدليل كما سيراه عميلك قبل إرسال الرابط.",
      captureId: "S11",
      cta: { label: "صمّم دليل الهوية", href: "/solutions/guideline-sites" },
    },
  ],
  closing: {
    title: "متى تحتاج باقة المستقل؟",
    body: "ابدأ بعلامة نشطة واحدة مجاناً. وإذا تزامنت مشاريعك، تتيح لك باقة المستقل العمل على ثلاث علامات نشطة.",
    cta: { label: "جرّب 14 يوماً دون بطاقة", href: "/start?type=freelancer" },
    secondaryCta: { label: "قارن الباقات", href: "/pricing" },
  },
});

const studios = v7CapturePage({
  path: "/solutions/studios",
  shortTitle: "الاستوديوهات والوكالات",
  title: "للاستوديوهات والوكالات · ماركيوس",
  description: "نظّم مشاريع الفريق واحتفظ بسبب كل قرار وسلّم عميلك مرجعاً يقدر يستخدمه.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  sections: [
    {
      title: "أي مشروع يحتاج متابعتك اليوم؟",
      body: "شاهد مرحلة كل مشروع وآخر تحديث. تابع العميل الذي لم يكمل الاستبيان، واترك للمصمم رابط المشروع الجاهز للعمل.",
      captureId: "S04",
      cta: { label: "افتح مساحة الاستوديو", href: "/start?type=studio" },
    },
    {
      title: "احتفظ بسبب كل قرار",
      body: "راجعوا ما قاله العميل بجانب مسودة التموضع. عندما ينضم مصمّم جديد، يجد الاتجاه الذي اتفقتم عليه وأساسه.",
      captureId: "S09",
      cta: { label: "استكشف التحليل", href: "/solutions/discovery" },
    },
    {
      title: "سلّم العميل مرجعاً يقدر يستخدمه",
      body: "راجع الدليل والملفات مع عميلك. خلال التجربة الخاصة، يساعدكم فريق ماركيوس في نقل الملكية. باقة الاستوديو تشمل خمسة أعضاء وعشر علامات نشطة.",
      captureId: "S12",
      cta: { label: "كيف يتم التسليم؟", href: "/solutions/client-handoff" },
    },
  ],
});

const companies = v7CapturePage({
  path: "/solutions/companies",
  shortTitle: "الشركات",
  title: "للشركات · ماركيوس",
  description: "ساعد فريقك على استخدام العلامة كل يوم، من الملفات المعتمدة إلى فحص النبرة.",
  breadcrumbs: [HOME, SOLUTIONS],
  priority: 0.9,
  sections: [
    {
      title: "خلّ فريقك يلقى الإجابة حتى وأنت مشغول",
      body: "أي شعار نرسل للمطبعة؟ كيف نكتب اسم المنتج بالإنجليزية؟ اجمع الملفات والمصطلحات المعتمدة في مرجع يفتحه الفريق وقت الحاجة.",
      captureId: "S05",
      cta: { label: "جهّز علامتك مجاناً", href: "/start?type=company" },
    },
    {
      title: "ابدأ من حيث وصلت",
      body: "عندك استراتيجية؟ أضف قراراتها الأساسية. ما زالت قيد النقاش؟ اجمع إجابات المسؤولين واعرف أين تختلف توقعاتهم قبل اعتماد الصياغة.",
      captureId: "S13",
      cta: { label: "راجع توافق الفريق", href: "/solutions/leadership-alignment" },
    },
    {
      title: "جرّب النبرة على رسالة اليوم",
      body: "الصق ردّاً حقيقياً بعد إزالة بيانات العميل. راجع ملاحظات نبيه وعدّل النص قبل إرساله. تشمل المجانية 25 فحصاً سريعاً في الشهر.",
      captureId: "S06",
      cta: { label: "افحص أول نص", href: "/solutions/tone-checker" },
    },
  ],
});

export const audiencePages: PageDoc[] = [hub, studios, freelancers, companies];

import { featurePage } from "./page";
import { screens } from "./screens";

export const freelancers = featurePage({
  path: "/solutions/freelancers",
  shortTitle: "للمستقلين",
  title: "أدوات مصمّم الهوية المستقل · ماركيوس",
  description:
    "استبيان وتحليل ودليل هوية جاهز للتسليم، في مكان واحد. ابدأ ببراند واحد مجاناً.",
  opener: "interview",
  exampleFirst: true,
  headline: "جهّز أسئلة المكالمة من موجز العميل",
  lead: "يقرأ نبيه إجابات الاستبيان ويحدّد ما ينقصها وأين تتعارض، لتبدأ المكالمة بأسئلة محددة.",
  screen: screens["discovery-analysis-results"],
  benefits: {
    title: "وقتك للتصميم",
    items: [
      {
        title: "أسئلة أدق",
        body: "استبيان جاهز يفتحه العميل دون حساب.",
        icon: "form",
      },
      {
        title: "اتجاه أوضح",
        body: "تعرف التناقض قبل أن ترسم أول شعار.",
        icon: "bullseye",
      },
      {
        title: "دليل دون تنسيق يدوي",
        body: "يُبنى من الشعار والألوان والخطوط التي رفعتها.",
        icon: "book",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: "مشروعك في ثلاث مراحل",
    lead: "من أول رابط ترسله لعميلك حتى اليوم الذي تسلّمه فيه الدليل.",
    items: [
      {
        title: "قبل المكالمة",
        body: "اختر قالباً، وأرسل الرابط.",
        screen: screens["discovery-templates"],
      },
      {
        title: "قبل التصميم",
        body: "اقرأ التحليل، واكتب التموضع.",
        screen: screens["analysis-contradiction"],
      },
      {
        title: "يوم التسليم",
        body: "انشر الدليل، وأرسل رابطاً واحداً.",
        screen: screens["guide-password"],
      },
    ],
  },
  example: {
    title: "يوم التسليم",
    items: [
      {
        title: "قبل",
        body: "مجلد مضغوط، وملف PDF، ثم رسالة بعد شهر: «وين الشعار؟»",
      },
      {
        title: "مع ماركيوس",
        body: "دليل برابط، وملفات بأسمائها، يرجع إليها العميل متى شاء.",
      },
    ],
  },
  faq: [
    {
      q: "هل المجانية تكفيني؟",
      a: "تكفي لبراند نشط واحد. باقة المستقل تشمل ثلاثة، بـ{price:freelancer} شهرياً.",
    },
    {
      q: "هل يصمّم ماركيوس بدلاً مني؟",
      a: "لا. التصميم في أدواتك، وماركيوس يجهّز ما قبله وما بعده.",
    },
    {
      q: "هل أسلّم دليلاً باسمي؟",
      a: "نعم. الباقات المدفوعة بلا شارة ماركيوس.",
    },
  ],
  closing: "جرّبه على عميلك القادم.",
});

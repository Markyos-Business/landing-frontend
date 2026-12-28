import { featurePage } from "./page";

export const freelancers = featurePage((t, screens) => ({
  path: "/solutions/freelancers",
  shortTitle: t("للمستقلين", "For freelancers"),
  title: t(
    "أدوات مصمّم الهوية المستقل · ماركيوس",
    "Tools for freelance brand designers · Markyos",
  ),
  description: t(
    "استبيان وتحليل ودليل هوية جاهز للتسليم، في مكان واحد. ابدأ ببراند واحد مجاناً.",
    "A questionnaire, brief analysis and guidelines ready for handoff in one place. Start free with one brand.",
  ),
  opener: "interview",
  exampleFirst: true,
  headline: t(
    "جهّز أسئلة المكالمة من موجز العميل",
    "Turn the client brief into questions for your call",
  ),
  lead: t(
    "يقرأ نبيه إجابات الاستبيان ويحدّد ما ينقصها وأين تتعارض، لتبدأ المكالمة بأسئلة محددة.",
    "Nabeeh finds gaps and contradictions in the answers so you can open the call with specific questions.",
  ),
  screen: screens["discovery-analysis-results"],
  benefits: {
    title: t("وقتك للتصميم", "More time for design"),
    items: [
      {
        title: t("أسئلة أدق", "Sharper questions"),
        body: t(
          "استبيان جاهز يفتحه العميل دون حساب.",
          "A ready questionnaire clients can open without an account.",
        ),
        icon: "form",
      },
      {
        title: t("اتجاه أوضح", "Clearer direction"),
        body: t(
          "تعرف التناقض قبل أن ترسم أول شعار.",
          "Spot contradictions before sketching the first logo.",
        ),
        icon: "bullseye",
      },
      {
        title: t("دليل دون تنسيق يدوي", "Guidelines without manual formatting"),
        body: t(
          "يُبنى من الشعار والألوان والخطوط التي رفعتها.",
          "Built from the logo, colors and fonts you upload.",
        ),
        icon: "book",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: t("مشروعك في ثلاث مراحل", "Your project in three stages"),
    lead: t(
      "من أول رابط ترسله لعميلك حتى اليوم الذي تسلّمه فيه الدليل.",
      "From the first link you send to the day you deliver the guidelines.",
    ),
    items: [
      {
        title: t("قبل المكالمة", "Before the call"),
        body: t(
          "اختر قالباً، وأرسل الرابط.",
          "Choose a template and send the link.",
        ),
        screen: screens["discovery-templates"],
      },
      {
        title: t("قبل التصميم", "Before designing"),
        body: t(
          "اقرأ التحليل، واكتب التموضع.",
          "Read the analysis and write the positioning.",
        ),
        screen: screens["analysis-contradiction"],
      },
      {
        title: t("يوم التسليم", "Handoff day"),
        body: t(
          "انشر الدليل، وأرسل رابطاً واحداً.",
          "Publish the guidelines and send one link.",
        ),
        screen: screens["guide-password"],
      },
    ],
  },
  example: {
    title: t("يوم التسليم", "Handoff day"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "مجلد مضغوط، وملف PDF، ثم رسالة بعد شهر: «وين الشعار؟»",
          "A ZIP, a PDF and a message a month later. “Where’s the logo?”",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "دليل برابط، وملفات بأسمائها، يرجع إليها العميل متى شاء.",
          "One guide link and clearly named files the client can return to anytime.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل المجانية تكفيني؟", "Is Free enough for me?"),
      a: t(
        "تكفي لبراند نشط واحد. باقة المستقل تشمل ثلاثة، بـ{price:freelancer} شهرياً.",
        "It covers one active brand. Freelancer includes three for {price:freelancer} per month.",
      ),
    },
    {
      q: t("هل يصمّم ماركيوس بدلاً مني؟", "Does Markyos do the design for me?"),
      a: t(
        "لا. التصميم في أدواتك، وماركيوس يجهّز ما قبله وما بعده.",
        "No. Design in your own tools. Markyos handles the work before and after.",
      ),
    },
    {
      q: t("هل أسلّم دليلاً باسمي؟", "Can I deliver guidelines under my name?"),
      a: t(
        "نعم. الباقات المدفوعة بلا شارة ماركيوس.",
        "Yes. Paid plans remove the Markyos badge.",
      ),
    },
  ],
  closing: t("جرّبه على عميلك القادم.", "Try it with your next client."),
}));

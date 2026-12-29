import { featurePage } from "./page";

export const platform = featurePage((t, screens) => ({
  path: "/platform",
  shortTitle: t("المنصة", "Platform"),
  title: t(
    "المنصة · ماركيوس لإدارة البراند",
    "The Markyos brand management platform",
  ),
  description: t(
    "الاستراتيجية والهوية والدليل ومساعدك نبيه في منصة واحدة، بالعربية والإنجليزية.",
    "Strategy, identity, guidelines and Nabeeh in one platform, in Arabic and English.",
  ),
  opener: "sync",
  headline: t("مرجع واحد لقرارات البراند", "One source for brand decisions"),
  lead: t(
    "حدّث الألوان والشعارات في ماركيوس ليجد فريقك النسخة المعتمدة في الدليل وصفحات الأقسام.",
    "Update colors and logos in Markyos so your team finds approved versions in the guidelines and department pages.",
  ),
  screen: screens["project-eight-steps"],
  benefits: {
    title: t("ابنِ، ثم شارك، ثم طبّق", "Build, share and apply"),
    items: [
      {
        title: t("ابنِ", "Build"),
        body: t(
          "الاستراتيجية، والهوية البصرية، والملفات.",
          "Your strategy, visual identity and files.",
        ),
        icon: "layers",
      },
      {
        title: t("شارك", "Share"),
        body: t(
          "دليل هوية برابط، وصفحة لكل قسم.",
          "One link to the guidelines and a page for each department.",
        ),
        icon: "users",
      },
      {
        title: t("طبّق", "Apply"),
        body: t(
          "المساعد نبيه، وفحص النبرة، والربط مع ChatGPT وClaude.",
          "Use Nabeeh, check your tone and connect ChatGPT and Claude.",
        ),
        icon: "magic",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: t("تغيير واحد يصل إلى كل مكان", "One change reaches everyone"),
    lead: t(
      "تابع لون البراند من لحظة تعديله حتى يطلبه أحد أفراد الفريق.",
      "Follow a brand color from the moment you edit it to the moment a teammate asks for it.",
    ),
    items: [
      {
        tag: t("الهوية البصرية", "Visual identity"),
        title: t("تغيّر اللون في الهوية", "Change the color"),
        body: t("مرة واحدة، في المصدر.", "Once, at the source."),
        screen: screens["identity-colors"],
      },
      {
        tag: t("موقع دليل الهوية", "Guideline site"),
        title: t("تنشر الدليل", "Publish the guide"),
        body: t(
          "فيقرأ الزائر القيمة الجديدة من الرابط نفسه.",
          "Visitors see the new value at the same link.",
        ),
        screen: screens["guide-visitor-view"],
      },
      {
        tag: t("المساعد نبيه", "Nabeeh"),
        title: t("يسأل زميلك", "A teammate asks"),
        body: t(
          "فيجيبه المساعد نبيه باللون الجديد.",
          "Nabeeh answers with the updated color.",
        ),
        screen: screens["nabeeh-panel"],
      },
    ],
  },
  example: {
    title: t("تغيّر الشعار", "The logo changes"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "ترسله لعشرة أشخاص، ويبقى القديم عند بعضهم.",
          "You send it to ten people. Some still have the old one.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "تحدّثه في الهوية وتنشر، ويجده الجميع في الدليل.",
          "Update the identity and publish. Everyone finds it in the guide.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("من أين أبدأ؟", "Where do I start?"),
      a: t(
        "من الشعار والألوان. أو من الاستبيان إن كان المشروع جديداً.",
        "With your logo and colors, or a questionnaire for a new project.",
      ),
    },
    {
      q: t("هل أستخدم كل الأدوات؟", "Do I need every tool?"),
      a: t(
        "لا. ابدأ بما تحتاجه، وأضف الباقي لاحقاً.",
        "No. Start with what you need and add the rest later.",
      ),
    },
    {
      q: t("هل تعمل المنصة بالعربية؟", "Does Markyos support Arabic?"),
      a: t(
        "نعم. الواجهة والدليل والاستبيان بالعربية والإنجليزية.",
        "Yes. The interface, guidelines and questionnaire support Arabic and English.",
      ),
    },
  ],
  closing: t("اجمع براندك اليوم.", "Bring your brand together today."),
}));

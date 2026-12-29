import { featurePage } from "./page";

export const clientHandoff = featurePage((t, screens) => ({
  path: "/solutions/client-handoff",
  shortTitle: t("تسليم البراند", "Brand handoff"),
  title: t(
    "تسليم الهوية البصرية للعميل · ماركيوس",
    "Visual identity handoff for clients · Markyos",
  ),
  description: t(
    "سلّم دليل الهوية والملفات والاستراتيجية معاً، في مكان واحد يملكه العميل.",
    "Deliver the guidelines, files and strategy together in a space your client owns.",
  ),
  opener: "handoff",
  exampleFirst: true,
  headline: t(
    "سلّم البراند في مساحة واحدة",
    "Hand over the brand in one place",
  ),
  lead: t(
    "شارك الدليل والملفات والاستراتيجية مع عميلك ليجد أحدث نسخة حتى بعد انتهاء المشروع.",
    "Share the guidelines, files and strategy so your client can always find the latest version, even after the project ends.",
  ),
  screen: screens["kit-logos"],
  benefits: {
    title: t("ما يصل إلى العميل", "What your client receives"),
    items: [
      {
        title: t("دليل يُفتح", "A guide they can open"),
        body: t(
          "يرسله للمطبعة والوكالة كما هو.",
          "Ready to share with the printer or agency.",
        ),
        icon: "globe",
      },
      {
        title: t("ملفات بأسمائها", "Named files"),
        body: t(
          "يجد الشعار دون أن يراسلك.",
          "They can find the logo without messaging you.",
        ),
        icon: "folderOpen",
      },
      {
        title: t("سبب القرارات", "The reasons behind decisions"),
        body: t(
          "الاستراتيجية والنبرة معه حين تأتي الحملة التالية.",
          "They have the strategy and voice ready for the next campaign.",
        ),
        icon: "book",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t("أسبوع التسليم", "Handoff week"),
    lead: t(
      "راجع الدليل مع العميل واحتفظ بالنسخة التي اتفقتما عليها.",
      "Review the guidelines together and save the version you agreed on.",
    ),
    items: [
      {
        title: t("شارك الدليل", "Share the guidelines"),
        body: t(
          "بكلمة مرور حتى الاعتماد.",
          "Protect them with a password until approval.",
        ),
        screen: screens["guide-password"],
      },
      {
        title: t("استلم الملاحظات", "Collect feedback"),
        body: t(
          "يكتبها العميل من الدليل نفسه.",
          "Clients leave comments directly in the guide.",
        ),
        screen: screens["handoff-client-notes"],
      },
      {
        title: t("احفظ نسخة التسليم", "Save a handoff copy"),
        body: t(
          "حتى يعرف الطرفان كيف كانت الهوية يومها.",
          "You can both see how the identity looked on delivery day.",
        ),
        screen: screens["handoff-version-history"],
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t("ماذا يبقى مع العميل", "What stays with the client"),
    items: [
      {
        title: t("المكتبة", "The library"),
        body: t("كل ملف باسمه ونوعه.", "Every file by name and type."),
      },
      {
        title: t("الدليل", "The guidelines"),
        body: t(
          "رابط يعمل بعد انتهاء المشروع.",
          "A link that keeps working after the project ends.",
        ),
      },
      {
        title: t("الاستراتيجية", "The strategy"),
        body: t("يقرؤها ويحدّثها.", "They can read it and keep it current."),
      },
      {
        title: t("النبرة والمصطلحات", "Voice and glossary"),
        body: t(
          "يكتب فريقه بالأسلوب نفسه.",
          "Their team can write in the same style.",
        ),
      },
      {
        title: t("باقة مجانية", "A free plan"),
        body: t(
          "محرّر واحد و25 مشاهداً يبدأ بهم.",
          "Start with one editor and 25 viewers.",
        ),
      },
      {
        title: t("ومكان فارغ لك", "A free slot for you"),
        body: t(
          "يخرج المشروع من عدد مشاريعك النشطة.",
          "The project no longer counts toward your active limit.",
        ),
      },
    ],
  },
  example: {
    title: t("بعد شهرين", "Two months later"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«ممكن ترسل الشعار مرة ثانية؟»",
          "“Could you send the logo again?”",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "يفتح العميل مكتبته ويأخذه.",
          "Your client opens the library and gets it.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "هل يدفع العميل ليستلم؟",
        "Does my client pay to receive the brand?",
      ),
      a: t(
        "لا. يبدأ على باقة الشركة المجانية.",
        "No. They start on the free company plan.",
      ),
    },
    {
      q: t("كيف تنتقل الملكية؟", "How does ownership transfer?"),
      a: t(
        "خلال التجربة الخاصة، يتم النقل بمساعدة فريق ماركيوس.",
        "During the private trial, the Markyos team helps with the transfer.",
      ),
    },
    {
      q: t(
        "هل يعدّل العميل الدليل بعدها؟",
        "Can clients edit the guide afterward?",
      ),
      a: t("نعم. يصبح مالكه.", "Yes. They own it."),
    },
  ],
  closing: t("اجعل آخر يوم أسهل يوم.", "Make the last day the easiest."),
}));

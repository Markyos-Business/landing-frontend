import { featurePage } from "./page";

export const companies = featurePage((t, screens) => ({
  path: "/solutions/companies",
  shortTitle: t("للشركات", "For companies"),
  title: t(
    "مركز البراند للشركات · ماركيوس",
    "A brand hub for companies · Markyos",
  ),
  description: t(
    "مكان واحد لشعار شركتك ونبرتها وملفاتها، يفتحه كل موظف. ابدأ مجاناً بمحرّر واحد و25 مشاهداً.",
    "Give every employee one place for your logo, voice and files. Start free with one editor and 25 viewers.",
  ),
  opener: "ask",
  headline: t(
    "يجد فريقك الجواب دون أن يسألك.",
    "Your team finds answers without asking you.",
  ),
  lead: t(
    "الشعار المعتمد، واسم المنتج، وطريقة الرد على العميل. في مكان واحد يفتحه كل موظف.",
    "The approved logo, product names and how to reply to customers. All in one place every employee can open.",
  ),
  screen: screens["project-brand-summary"],
  benefits: {
    title: t("ما الذي يتغيّر في يومكم؟", "What changes in your day?"),
    items: [
      {
        title: t("الملف الصحيح من أول مرة", "The right file the first time"),
        body: t(
          "كل ملف باسمه وحالته، فلا يستخدم أحد شعاراً قديماً.",
          "Names and approval status help everyone avoid outdated logos.",
        ),
        icon: "folderOpen",
      },
      {
        title: t("جواب فوري", "Immediate answers"),
        body: t(
          "يكتب الموظف سؤاله في «اسأل براندك»، ويصله الجواب بمصدره.",
          "Employees ask a question in Ask your brand and get an answer with its source.",
        ),
        icon: "commentDots",
      },
      {
        title: t("رسالة تشبهكم", "Messages that sound like you"),
        body: t(
          "يلصق النص قبل الإرسال، ويعرف ما يحتاج تعديلاً ولماذا.",
          "Paste a message before sending it to see what needs editing and why.",
        ),
        icon: "penSquare",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t(
      "من القيادة إلى خدمة العملاء",
      "From leadership to customer service",
    ),
    lead: t(
      "كيف يصل قرار الإدارة إلى الموظف الذي يرد على العميل؟",
      "How does a leadership decision reach the person replying to a customer?",
    ),
    items: [
      {
        tag: t("توافق القيادة", "Leadership alignment"),
        title: t("اتفقوا", "Agree"),
        body: t(
          "يجيب كل مسؤول عن الأسئلة نفسها، وترون أين تختلفون.",
          "Leaders answer the same questions so you can see where they disagree.",
        ),
        screen: screens["leadership-report"],
      },
      {
        tag: t("مركز الاستراتيجية", "Strategy hub"),
        title: t("اكتبوا", "Document"),
        body: t(
          "تضعون القرار في الاستراتيجية، ومعه النبرة والمصطلحات.",
          "Record your decision in the strategy alongside your voice and terms.",
        ),
        screen: screens["voice-scale-examples"],
      },
      {
        tag: t("صفحات الأقسام", "Department pages"),
        title: t("شاركوا", "Share"),
        body: t(
          "لكل قسم صفحة فيها ما يخصه فقط.",
          "Each department gets a page with just what it needs.",
        ),
        screen: screens["departments-cards"],
      },
    ],
  },
  example: {
    title: t("موظف جديد في المبيعات", "A new sales hire"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "يسأل ثلاثة زملاء عن العرض، ويصله ملفان مختلفان.",
          "They ask three colleagues for the deck and get two different files.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "يفتح صفحة قسمه، ويجد الوصف والشعار والعرض المعتمد.",
          "Their department page has the approved description, logo and deck.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "عندنا دليل PDF. هل نبدأ من جديد؟",
        "We already have a PDF. Do we start over?",
      ),
      a: t(
        "لا. ارفعوا الشعار والألوان والخطوط، واستوردوا الاستراتيجية من ملف Word أو PDF.",
        "No. Upload your logo, colors and fonts, then import your strategy from Word or PDF.",
      ),
    },
    {
      q: t("ما الذي نحصل عليه مجاناً؟", "What’s included for free?"),
      a: t(
        "محرّر واحد، و25 مشاهداً، و25 فحصاً سريعاً للنبرة كل شهر.",
        "One editor, 25 viewers and 25 quick tone checks a month.",
      ),
    },
    {
      q: t("كم تكلّف الباقة المدفوعة؟", "How much is the paid plan?"),
      a: t(
        "{price:company} شهرياً لكل براند، تشمل 5 محرّرين ومشاهدين بلا حد.",
        "{price:company} per brand per month, including 5 editors and unlimited viewers.",
      ),
    },
  ],
  closing: t(
    "ضع براندك بين يدي فريقك.",
    "Put your brand in your team’s hands.",
  ),
}));

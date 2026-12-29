import { featurePage } from "./page";

export const arabic = featurePage((t, screens) => ({
  path: "/platform/arabic",
  shortTitle: t("العربية والإنجليزية", "Arabic and English"),
  title: t(
    "براند ثنائي اللغة: عربي وإنجليزي · ماركيوس",
    "Bilingual branding in Arabic and English · Markyos",
  ),
  description: t(
    "منصة براند مبنية للعربية والإنجليزية: خط لكل لغة، ودليل يغيّر اتجاهه، ومدقق للنص العربي.",
    "Choose a font for each language, publish guidelines that switch direction and check Arabic copy in Markyos.",
  ),
  opener: "language",
  headline: t("هوية واحدة بلغتين", "One identity in two languages"),
  lead: t(
    "اختر الخط المناسب لكل لغة وراجع النصّين معاً. يتغيّر اتجاه الدليل تلقائياً حسب لغة القارئ.",
    "Choose a font for each language and review both versions together. Your guidelines switch direction to match the reader’s language.",
  ),
  screen: screens["identity-type-lab"],
  benefits: {
    title: t("العربية من أول شاشة", "Arabic from the first screen"),
    items: [
      {
        title: t("شعار وخط لكل لغة", "A logo and font for each language"),
        body: t("تضبط كل واحد بمقاييسه.", "Set their proportions separately."),
        icon: "font",
      },
      {
        title: t("كل حقل باللغتين", "Bilingual fields"),
        body: t(
          "وترى أي لغة ما زالت ناقصة.",
          "See which translations are missing.",
        ),
        icon: "languages",
      },
      {
        title: t("دليل باتجاهين", "Guidelines in both directions"),
        body: t(
          "ينقلب الترتيب، ولا ينقلب الشعار.",
          "The layout flips. Your logo stays the same.",
        ),
        icon: "book",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: t("اكتب بلغتك أولاً", "Start in your own language"),
    lead: t(
      "راجع المعنى وطريقة الكتابة في كل لغة قبل النشر.",
      "Review the meaning and phrasing in each language before publishing.",
    ),
    items: [
      {
        title: t("اكتب", "Write"),
        body: t("بالعربية أو الإنجليزية.", "Start in Arabic or English."),
        screen: screens["arabic-bilingual-question"],
      },
      {
        illustration: {
          icon: "languages",
          title: t("مراجعة النسخة العربية", "Review Arabic copy"),
          display: "comparison",
          fields: [
            ["English", "Start your day right"],
            [t("العربية", "Arabic"), "صباحك يبدأ من هنا."],
          ],
        },
        title: t("أكمل", "Complete the other version"),
        body: t(
          "يقترح المساعد نبيه النص باللغة الأخرى، وتراجعه.",
          "Nabeeh suggests copy in the other language for you to review.",
        ),
      },
      {
        title: t("دقّق", "Proofread"),
        body: t(
          "فاصلة إنجليزية أو تطويل زائد؟ يصلحها مدقق النصوص.",
          "The checker catches English commas and extra spacing in Arabic words.",
        ),
        screen: screens["arabic-text-check"],
      },
    ],
  },
  details: {
    title: t("في كل زاوية من المنصة", "Across the platform"),
    items: [
      {
        title: t("الاستبيان", "Questionnaire"),
        body: t(
          "يختار العميل لغته، ويجيب بها.",
          "Clients choose their language and answer in it.",
        ),
      },
      {
        title: t("المصطلحات", "Glossary"),
        body: t(
          "المقابل المعتمد بالعربية والإنجليزية.",
          "Approved terms in both languages.",
        ),
      },
      {
        title: t("وصلات الحروف", "Connected letters"),
        body: t(
          "تباعد العربية ثابت على صفر، فلا تنكسر.",
          "Arabic letter spacing stays at zero so letters stay joined.",
        ),
      },
      {
        title: t("الأرقام", "Numerals"),
        body: t(
          "ينبّهك المدقق إلى نوعين من الأرقام في نص واحد.",
          "The checker flags mixed numeral styles.",
        ),
      },
      {
        title: t("لغتان في سطر", "Two languages on one line"),
        body: t(
          "يراجع ترتيب الكلام حين تجتمعان.",
          "Check word order when the scripts meet.",
        ),
      },
      {
        title: t("لغة الدليل الأولى", "Default language"),
        body: t(
          "تختارها، مهما كانت لغة واجهتك.",
          "Set it independently of your interface language.",
        ),
      },
    ],
  },
  example: {
    title: "Start your day right",
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«ابدأ يومك بشكل صحيح». ترجمة.",
          "“Start your day the right way.” A literal translation.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "«صباحك يبدأ من هنا». جملة تُقال.",
          "“Your morning starts here.” A line you’d actually say.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "هل تُنشر الترجمة تلقائياً؟",
        "Do translations go live automatically?",
      ),
      a: t(
        "لا. تصل مسودة، وتراجعها قبل النشر.",
        "No. Review the draft before you publish it.",
      ),
    },
    {
      q: t("هل أعمل بلغة واحدة؟", "Can I work in one language?"),
      a: t(
        "نعم. وتضيف الثانية متى شئت.",
        "Yes. Add the other whenever you like.",
      ),
    },
    {
      q: t(
        "هل يُرسل النص إلى مكان آخر عند التدقيق؟",
        "Does the checker send my text elsewhere?",
      ),
      a: t(
        "لا. يعمل مدقق النصوص على جهازك.",
        "No. The text checker runs on your device.",
      ),
    },
  ],
  closing: t("اكتب بلغتك.", "Write in your language."),
}));

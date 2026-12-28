import { featurePage } from "./page";

export const brandVoice = featurePage((t, screens) => ({
  path: "/solutions/brand-voice",
  shortTitle: t("نبرة البراند والمصطلحات", "Brand voice and glossary"),
  title: t(
    "نبرة البراند وقاموس المصطلحات · ماركيوس",
    "Brand voice and terminology · Markyos",
  ),
  description: t(
    "اكتب نبرة براندك بأمثلة، وحدّد مصطلحاته بالعربية والإنجليزية. متاحة في كل الباقات.",
    "Define your voice with examples and choose your terms in Arabic and English. Available on every plan.",
  ),
  opener: "voice",
  exampleFirst: true,
  headline: t(
    "حدّد نبرة البراند بالأمثلة",
    "Define your brand voice with examples",
  ),
  lead: t(
    "اكتب كيف ترحّب بالعميل وكيف تعتذر له. يرجع فريقك إلى هذه الأمثلة عند كتابة أي رد.",
    "Show how you welcome customers and how you apologize. Your team can use those examples when writing a reply.",
  ),
  screen: screens["voice-scale-examples"],
  benefits: {
    title: t(
      "نبرة يفهمها من يقرؤها أول مرة",
      "A voice that’s clear on the first read",
    ),
    items: [
      {
        title: t("سمات بأمثلة", "Traits with examples"),
        body: t(
          "مع كل سمة جملة تشبهكم، وجملة لا تشبهكم.",
          "Pair each trait with a line that sounds like you and one that doesn’t.",
        ),
        icon: "comments",
      },
      {
        title: t("فصحى أم لهجة", "Standard or spoken Arabic"),
        body: t("حدّد أين تستخدم كل واحدة.", "Decide where each belongs."),
        icon: "languages",
      },
      {
        title: t("قاموس", "Glossary"),
        body: t(
          "«ضيوفنا» أم «زبائننا»؟ تتفقون مرة واحدة.",
          "“Guests” or “customers”? Agree once.",
        ),
        icon: "book",
      },
    ],
  },
  steps: {
    layout: "steps",
    title: t("اكتبها في نصف ساعة", "Write it in half an hour"),
    lead: t(
      "ابدأ بما تعرفه عن جمهورك، وانتهِ بأمثلة يستطيع فريقك استخدامها.",
      "Start with what you know about your audience. Finish with examples your team can use.",
    ),
    items: [
      {
        illustration: {
          icon: "book",
          title: t("من استراتيجية مقهى نجد", "From Najd Roastery’s strategy"),
          fields: [
            [
              t("الجمهور", "Audience"),
              t("موظفون في طريقهم للعمل", "People on their way to work"),
            ],
            [
              t("وعد البراند", "Brand promise"),
              t("قهوتك جاهزة قبل الدوام", "Your coffee is ready before work"),
            ],
          ],
        },
        title: t("ابدأ من الاستراتيجية", "Start with strategy"),
        body: t(
          "يقرؤها المساعد نبيه، ويقترح السمات والمصطلحات.",
          "Nabeeh reads it and suggests traits and terms.",
        ),
      },
      {
        illustration: {
          icon: "penSquare",
          title: t("مسودة النبرة", "Voice draft"),
          display: "comparison",
          fields: [
            [t("نقول", "We say"), t("قهوتك جاهزة.", "Your coffee is ready.")],
            [
              t("نتجنّب", "We avoid"),
              t(
                "نودّ إفادتكم بجاهزية طلبكم.",
                "We wish to inform you that your order is ready.",
              ),
            ],
          ],
        },
        title: t("عدّل ما لا يشبهك", "Edit what doesn’t sound like you"),
        body: t("كل اقتراح مسودة.", "Every suggestion is a draft."),
      },
      {
        title: t("ثبّت المصطلحات", "Set your terms"),
        body: t(
          "اسم الشركة، والمنتجات، وكيف تنادي العميل.",
          "Your company name, products and how you address customers.",
        ),
        screen: screens["voice-glossary"],
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t("تصل إلى كل من يكتب", "Where writers find your voice"),
    items: [
      {
        title: t("في الاستراتيجية", "Strategy"),
        body: t(
          "تعدّلونها حين يتغيّر الاتفاق.",
          "Update it when the team agrees on a change.",
        ),
      },
      {
        title: t("عند المساعد نبيه", "Nabeeh"),
        body: t(
          "يقرؤها قبل أن يقترح نصاً.",
          "Reads it before suggesting copy.",
        ),
      },
      {
        title: t("في فحص النبرة", "Tone checker"),
        body: t(
          "يُقارن كل نص بالسمات.",
          "Compares each text with your traits.",
        ),
      },
      {
        title: t("في ChatGPT وClaude", "ChatGPT and Claude"),
        body: t("حين تربطهما ببراندك.", "Once you connect them to your brand."),
      },
      {
        title: t("ما لا نقوله", "What we avoid"),
        body: t(
          "كلمات تتجنّبونها، بجانب البديل.",
          "Words to avoid alongside alternatives.",
        ),
      },
      {
        title: t("لكل قناة", "By channel"),
        body: t(
          "تخصيص النبرة لكل قناة، في باقة الشركة.",
          "Customize the tone for each channel on Company.",
        ),
      },
    ],
  },
  example: {
    title: t("رسالة «طلبك جاهز»", "A pickup notification"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«عزيزي العميل، نفيدكم بأن طلبكم أصبح جاهزاً.»",
          "“Dear customer, we wish to inform you that your order is ready.”",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "«طلبك جاهز، نشوفك بعد شوي.»",
          "“Your order’s ready. See you soon.”",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("كم سمة نحتاج؟", "How many traits do we need?"),
      a: t(
        "ثلاث. الأكثر يصعب تذكّره أثناء الكتابة.",
        "Three. More than that gets hard to remember as you write.",
      ),
    },
    {
      q: t(
        "هل نترجم النبرة إلى الإنجليزية؟",
        "Should we translate the voice into English?",
      ),
      a: t(
        "اكتب أمثلة لكل لغة كما يتكلم أهلها.",
        "Write examples for each language the way people speak it.",
      ),
    },
    {
      q: t(
        "ما الفرق عن فحص النبرة؟",
        "How does this differ from the tone checker?",
      ),
      a: t(
        "هنا تكتب القاعدة. وفي فحص النبرة تختبر نصاً عليها.",
        "Here you write the rule. The checker tests your copy against it.",
      ),
    },
  ],
  closing: t(
    "ابدأ بجملة تقولها كل يوم.",
    "Start with a sentence you say every day.",
  ),
}));

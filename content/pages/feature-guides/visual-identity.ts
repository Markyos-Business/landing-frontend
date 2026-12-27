import { featurePage } from "./page";

export const visualIdentity = featurePage((t, screens) => ({
  path: "/platform/visual-identity",
  shortTitle: t("الهوية البصرية", "Visual identity"),
  title: t(
    "إدارة الهوية البصرية بالعربية والإنجليزية · ماركيوس",
    "Manage visual identity in Arabic and English · Markyos",
  ),
  description: t(
    "الشعار والألوان والخطوط بقواعدها في مصدر واحد، يقرأ منه دليل الهوية. متاحة في كل الباقات.",
    "Keep logos, colors, fonts and rules in one place that feeds your guidelines. Available on every plan.",
  ),
  opener: "identity",
  headline: t(
    "هويتك البصرية، مرتّبة وجاهزة للاستخدام.",
    "Your visual identity, organized and ready to use.",
  ),
  lead: t(
    "الشعار بكل نسخه، والألوان بقيمها، والخطوط باللغتين. يأخذ منها المصمّم والمطبعة ما يحتاجان.",
    "Every logo version, color value and font in both languages. Designers and printers can find what they need.",
  ),
  screen: screens["identity-logo-slots"],
  benefits: {
    title: t("جهّزها مرة", "Set it up once"),
    items: [
      {
        title: t("الشعار", "Logos"),
        body: t(
          "خانة للعربي، وخانة للاتيني، وخانة للرمز. ولكل منها هامش آمن وأصغر حجم.",
          "Separate slots for Arabic, Latin and the symbol, each with clear space and minimum size.",
        ),
        icon: "bezier",
      },
      {
        title: t("الألوان", "Colors"),
        body: t(
          "أضف اللون مرة، وانسخه HEX أو RGB أو CMYK.",
          "Add a color once. Copy it as HEX, RGB or CMYK.",
        ),
        icon: "palette",
      },
      {
        title: t("الخطوط", "Fonts"),
        body: t(
          "خط لكل لغة، بالأوزان التي تستخدمها فقط.",
          "A typeface for each language with just the weights you use.",
        ),
        icon: "font",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t("تأكّد قبل أن تعتمد", "Check before approving"),
    lead: t(
      "راجع الخطوط والألوان على تصميم حقيقي قبل مشاركته مع فريقك.",
      "Review fonts and colors on a real design before sharing it with the team.",
    ),
    items: [
      {
        title: t("قارن الخطين", "Compare typefaces"),
        body: t(
          "اضبط العربي والإنجليزي على جملة حقيقية، حتى يتساوى حضورهما.",
          "Adjust Arabic and English on a real sentence until they carry equal weight.",
        ),
        screen: screens["identity-type-lab"],
      },
      {
        title: t("افحص التباين", "Check contrast"),
        body: t(
          "يخبرك ماركيوس أي نص لا يُقرأ على خلفيته.",
          "Markyos flags text that’s hard to read against its background.",
        ),
        screen: screens["identity-colors"],
      },
      {
        title: t("افحص التصميم", "Check a design"),
        body: t(
          "ارفع المنشور، ويريك اللون الذي خرج عن الهوية.",
          "Upload a post and see which color falls outside your palette.",
        ),
        screen: screens["identity-color-check"],
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t("تفاصيل يسألك عنها الجميع", "The details everyone asks about"),
    items: [
      {
        title: t("النسخة الفاتحة", "Light version"),
        body: t(
          "حتى لا يختفي الشعار على خلفية داكنة.",
          "Keep your logo visible on dark backgrounds.",
        ),
      },
      {
        title: t("أصغر حجم", "Minimum size"),
        body: t(
          "للشاشة وللطباعة، حتى يبقى الرمز واضحاً.",
          "Keep the symbol clear on screen and in print.",
        ),
      },
      {
        title: t("دور كل لون", "Color roles"),
        body: t(
          "«للأزرار فقط» أوضح من «لون ثانوي».",
          "“Buttons only” is clearer than “secondary color.”",
        ),
      },
      {
        title: t("الأنماط والأيقونات", "Patterns and icons"),
        body: t(
          "لكل نوع مكانه، بجانب الرسوم والعناصر المساندة.",
          "Give each a place alongside illustrations and supporting elements.",
        ),
      },
      {
        title: t("استيراد الخطوط", "Import fonts"),
        body: t(
          "ملفاتك، أو مباشرة من Google Fonts.",
          "Upload your files or use Google Fonts.",
        ),
      },
      {
        title: t("حفظ إصدار", "Save a version"),
        body: t(
          "احتفظ بالهوية كما هي قبل أي تغيير كبير.",
          "Keep a snapshot before making a major change.",
        ),
      },
    ],
  },
  example: {
    title: t(
      "تتصل المطبعة وتسأل عن لون الأكواب",
      "The printer asks which color to use for cups",
    ),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "لون مأخوذ من صورة قديمة، وكمية بلون خاطئ.",
          "A color sampled from an old photo leads to a whole batch in the wrong shade.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "ينسخ الموظف قيمة CMYK، ويرسلها في الحال.",
          "A teammate copies the CMYK value and sends it straight away.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل يصمّم ماركيوس الشعار؟", "Does Markyos design logos?"),
      a: t(
        "لا. ترفع ما صمّمته، وماركيوس يرتّبه ويجهّز دليله.",
        "No. Upload your design and Markyos organizes it and prepares the guidelines.",
      ),
    },
    {
      q: t(
        "عندي شعار ولونان فقط. هل أبدأ؟",
        "Can I start with just a logo and two colors?",
      ),
      a: t("نعم. ابدأ بهما، وأضف الباقي لاحقاً.", "Yes. Add the rest later."),
    },
    {
      q: t("هل أنقل الألوان إلى Figma؟", "Can I move colors into Figma?"),
      a: t(
        "نعم. تصدّر ملف Design Tokens وتستورده هناك.",
        "Yes. Export a Design Tokens file and import it into Figma.",
      ),
    },
  ],
  closing: t("ابدأ بالشعار.", "Start with your logo."),
}));

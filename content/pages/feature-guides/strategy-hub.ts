import { featurePage } from "./page";

export const strategyHub = featurePage((t, screens) => ({
  path: "/platform/strategy-hub",
  shortTitle: t("مركز الاستراتيجية", "Strategy hub"),
  title: t(
    "استراتيجية البراند: اكتبها قسماً قسماً · ماركيوس",
    "Write your brand strategy section by section · Markyos",
  ),
  description: t(
    "اكتب جمهورك وتموضعك ونبرتك في أقسام واضحة، بالعربية والإنجليزية. متاح في كل الباقات.",
    "Define your audience, positioning and voice in clear sections in Arabic and English. Available on every plan.",
  ),
  opener: "audience",
  exampleFirst: true,
  headline: t("استراتيجية توجّه عمل فريقك", "A strategy your team can use"),
  lead: t(
    "حدّد جمهورك ووعد البراند ونبرته. ثم ارجع إليها عند كتابة إعلان أو التخطيط لحملة.",
    "Define your audience, brand promise and voice. Refer back to them when writing an ad or planning a campaign.",
  ),
  screen: screens["strategy-purpose"],
  benefits: {
    title: t(
      "أسئلة واضحة بدل صفحة فارغة",
      "Clear questions to get you started",
    ),
    items: [
      {
        title: t("سؤال لكل قسم", "One question per section"),
        body: t(
          "من نخدم أولاً؟ لماذا يختاروننا؟ أجب، ويصبح القسم مكتوباً.",
          "Who do we serve first? Why choose us? Your answers form the section.",
        ),
        icon: "form",
      },
      {
        title: t("مسودة تبدأ منها", "A starting draft"),
        body: t(
          "يقترح المساعد نبيه من إجابات العميل، وأنت تعدّل.",
          "Nabeeh draws on client answers. You edit the draft.",
        ),
        icon: "penSquare",
      },
      {
        title: t("لغتان", "Two languages"),
        body: t(
          "اكتب بواحدة، واطلب اقتراحاً للأخرى.",
          "Write in one and request a draft in the other.",
        ),
        icon: "languages",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: t("من جملة عامة إلى قرار", "From a broad statement to a decision"),
    lead: t(
      "كيف يختار مقهى نجد جمهوره ويشرح اختياره للفريق؟",
      "How does Najd Roastery choose its audience and explain the choice to the team?",
    ),
    items: [
      {
        title: t("حدّد شخصاً", "Picture one person"),
        body: t(
          "«موظف مكتب يمرّ قبل الدوام» أوضح من «من 22 إلى 40 سنة».",
          "“An office worker stopping by before work” is clearer than “ages 22 to 40.”",
        ),
        screen: screens["strategy-personas"],
      },
      {
        title: t("قارن الاتجاهات", "Compare directions"),
        body: t(
          "اكتب ما يكسبه البراند في كل اتجاه، وما يخسره.",
          "Write down what the brand gains and loses with each choice.",
        ),
        screen: screens["strategy-options"],
      },
      {
        title: t("شارك القرار", "Share the decision"),
        body: t(
          "رابط للقراءة فقط، للإدارة أو العميل.",
          "Give leadership or clients a link with viewing access.",
        ),
        screen: screens["strategy-read-mode"],
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t(
      "أحد عشر قسماً، تكتب منها ما يلزمك",
      "Eleven sections. Use the ones you need.",
    ),
    items: [
      {
        title: t("الغاية والرؤية", "Purpose and vision"),
        body: t(
          "لماذا أنتم هنا، وإلى أين تتجهون.",
          "Why you’re here and where you’re going.",
        ),
      },
      {
        title: t("القيم", "Values"),
        body: t("ما الذي لا تتنازلون عنه.", "What you won’t compromise on."),
      },
      {
        title: t("المنافسون", "Competitors"),
        body: t(
          "من البديل، وأين الفراغ.",
          "Who else is an option and what’s missing.",
        ),
      },
      {
        title: t("الأهداف", "Goals"),
        body: t(
          "رقم وموعد يعرف منهما الفريق أنه نجح.",
          "A number and a deadline the team can measure success against.",
        ),
      },
      {
        title: t("الشخصية والنبرة", "Personality and voice"),
        body: t("كيف تتكلمون مع الناس.", "How you speak to people."),
      },
      {
        title: t("قاموس المصطلحات", "Glossary"),
        body: t(
          "ماذا تسمّون الأشياء، باللغتين.",
          "What you call things in both languages.",
        ),
      },
    ],
  },
  example: {
    title: t("تموضع مقهى نجد", "Najd Roastery’s positioning"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«أفضل قهوة في الرياض». يصلح لأي مقهى.",
          "“The best coffee in Riyadh.” Any café could say it.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "«مقهى حي يومي، تحميصه محلي وخدمته سريعة». يعرف منه المصمّم ماذا يفعل.",
          "“An everyday neighborhood café with local roasts and quick service.” The designer knows where to start.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "هل أكمل كل الأقسام قبل التصميم؟",
        "Do I need every section before designing?",
      ),
      a: t(
        "لا. ابدأ بالجمهور والتموضع.",
        "No. Start with audience and positioning.",
      ),
    },
    {
      q: t("هل يكتبها المساعد نبيه بدلاً مني؟", "Will Nabeeh write it for me?"),
      a: t(
        "يقترح ويسأل ويكتب مسودات. والقرار لك.",
        "Nabeeh asks questions, makes suggestions and drafts copy. You decide.",
      ),
    },
    {
      q: t(
        "عندي استراتيجية في ملف.",
        "What if I already have a strategy document?",
      ),
      a: t(
        "في حسابات الشركات، تستورد ملف Word أو PDF وتراجعه قسماً قسماً.",
        "Company accounts can import Word or PDF files and review each section.",
      ),
    },
  ],
  closing: t(
    "ابدأ بسؤال: لماذا يختاركم الناس؟",
    "Why do people choose you? Start there.",
  ),
}));

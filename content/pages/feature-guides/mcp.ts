import { zarookColors, zarookFoam } from "../../zarook";
import { featurePage } from "./page";

export const mcp = featurePage((t, screens) => ({
  path: "/platform/mcp",
  shortTitle: t("الربط مع ChatGPT وClaude", "Connect ChatGPT and Claude"),
  title: t(
    "اربط ChatGPT وClaude ببراندك عبر MCP · ماركيوس",
    "Connect ChatGPT and Claude to your brand with MCP · Markyos",
  ),
  description: t(
    "تقرأ أداة الذكاء الاصطناعي نبرتك ومصطلحاتك من ماركيوس قبل أن تكتب، وما تقترحه ينتظر موافقتك. في الباقات المدفوعة.",
    "Let your AI tool read your voice and glossary in Markyos before writing. Changes it suggests wait for your approval. On paid plans.",
  ),
  opener: "prompt",
  headline: t("اربط أدوات الذكاء ببراندك", "Connect AI tools to your brand"),
  lead: t(
    "يقرأ ChatGPT وClaude نبرة براندك ومصطلحاته من ماركيوس عبر MCP، دون نسخ الدليل في كل محادثة.",
    "ChatGPT and Claude read your brand voice and terms from Markyos through MCP. Skip pasting the guide into every conversation.",
  ),
  screen: screens["mcp-connect"],
  benefits: {
    title: t("مرجع واحد لأدواتك", "One source for your tools"),
    items: [
      {
        title: t("اتصال واحد لكل أداة", "One connection per tool"),
        body: t(
          "اختر البراند الذي تريد أن تقرأ منه الأداة.",
          "Choose the brand each tool can read.",
        ),
        icon: "key",
      },
      {
        title: t("المعلومات المعتمدة", "Approved information"),
        body: t(
          "جرّب اختيار المصطلحات أو النبرة أو الجمهور في المخطط وشاهد مثالاً من دليل زاروك.",
          "Select terms, voice or audience in the diagram to see an example from Zarook’s guide.",
        ),
        icon: "sync",
      },
      {
        title: t("تقترح وأنت تقرر", "It suggests, you decide"),
        body: t(
          "تستطيع الأداة أن تقترح تعديلاً على الاستراتيجية، فينتظر في المسودات حتى توافق عليه. وأداة المشاهد تقرأ فقط.",
          "A tool can suggest a Strategy change, which waits in Drafts until you approve it. A viewer’s tool only reads.",
        ),
        icon: "lock",
      },
    ],
  },
  steps: {
    layout: "steps",
    title: t("إعداد الربط عبر MCP", "Set up MCP"),
    lead: t(
      "الربط متاح في الباقات المدفوعة. اختبر الاتصال بسؤال تعرف إجابته.",
      "Available on paid plans. Test the connection with a question you know the answer to.",
    ),
    items: [
      {
        illustration: {
          icon: "copy",
          title: t("إعدادات البراند", "Brand settings"),
          fields: [
            [t("البراند", "Brand"), t("زاروك", "Zarook")],
            [t("عنوان الربط", "Connection address"), "MCP Endpoint"],
          ],
        },
        title: t("انسخ عنوان الربط", "Copy the address"),
        body: t(
          "افتح إعدادات البراند في ماركيوس وانسخ عنوان MCP.",
          "Open your brand settings in Markyos and copy the MCP address.",
        ),
      },
      {
        illustration: {
          icon: "lock",
          title: t("صلاحيات الربط", "Connection permissions"),
          fields: [
            [t("الأداة", "Tool"), "ChatGPT"],
            [t("نوع الوصول", "Access type"), t("قراءة واقتراح", "Read and suggest")],
          ],
        },
        title: t("اسمح بالربط", "Allow the connection"),
        body: t(
          "ألصق العنوان في إعدادات الأداة، واختر البراند ثم اضغط «اسمح».",
          "Paste the address into your tool’s settings, choose the brand and select Allow.",
        ),
      },
      {
        illustration: {
          icon: "palette",
          title: t("ألوان زاروك", "Zarook colors"),
          display: "swatches",
          fields: [
            [t("بن", "Coffee"), zarookColors[0].hex],
            [t("صباح", "Morning"), zarookColors[1].hex],
            [t("رمادي السطح", "Surface Gray"), "#EFEFF1"],
            [t("رغوة", "Foam"), zarookFoam],
          ],
        },
        title: t("تحقّق من الإجابة", "Check the answer"),
        body: t(
          "«ما ألوان البراند وقيمها؟»",
          "“What are our brand colors and their values?”",
        ),
      },
    ],
  },
  details: {
    layout: "directory",
    title: t("جرّبه مع كل من يكتب", "Try it with everyone who writes"),
    items: [
      {
        title: t("كاتب المحتوى", "Content writer"),
        body: t(
          "«اقرأ نبرتنا، وراجع هذا المنشور.»",
          "“Read our voice guidelines and review this post.”",
        ),
      },
      {
        title: t("المصمّم", "Designer"),
        body: t(
          "«جهّز ألوان البراند لشريحة عرض.»",
          "“Prepare our brand colors for a slide.”",
        ),
      },
      {
        title: t("خدمة العملاء", "Customer service"),
        body: t(
          "«اكتب رداً على هذه الشكوى بمصطلحاتنا.»",
          "“Reply to this complaint using our terminology.”",
        ),
      },
      {
        title: t("الموارد البشرية", "Human resources"),
        body: t(
          "«لخّص جمهورنا في ثلاث نقاط.»",
          "“Summarize our audience in three points.”",
        ),
      },
      {
        title: t("المطوّر", "Developer"),
        body: t(
          "«اكتب نص صفحة الخطأ بنبرتنا.»",
          "“Write our error page in our voice.”",
        ),
      },
      {
        title: t("وأنت", "You"),
        body: t(
          "ترى كل أداة متصلة، وتفصلها متى شئت.",
          "See every connected tool and disconnect it anytime.",
        ),
      },
    ],
  },
  example: {
    title: t(
      "«اكتب إعلاناً عن تحميص اليوم»",
      "“Write an ad for today’s roast”",
    ),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«لا تفوّت أقوى عرض على ألذ قهوة!»",
          "“Don’t miss our biggest deal on the best coffee!”",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "«محمصة هذا الصباح في الرياض. مرّ علينا قبل الدوام.»",
          "“Roasted this morning in Riyadh. Stop by before work.”",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("ما هو MCP؟", "What is MCP?"),
      a: t(
        "طريقة موحّدة تسمح لأداة ذكاء اصطناعي بقراءة معلومات من نظام آخر بإذنك.",
        "A standard that lets an AI tool read information from another system with your permission.",
      ),
    },
    {
      q: t(
        "هل يُحسب من رسائل المساعد نبيه؟",
        "Does it use my Nabeeh messages?",
      ),
      a: t(
        "القراءة عبر الربط لا تُحسب من أي حد. أما ملء الاستراتيجية من مستند فيستخدم رسالة واحدة من رسائل نبيه.",
        "Reading through the connection doesn’t count against any limit. Filling Strategy from a document uses one Nabeeh message.",
      ),
    },
    {
      q: t(
        "أداتي لا تدعم تسجيل الدخول.",
        "My tool doesn’t support sign in. What can I do?",
      ),
      a: t(
        "أنشئ رابطاً سرياً لها، وعامله ككلمة مرور.",
        "Create a secret link for it and treat it like a password.",
      ),
    },
  ],
  closing: t("اربط أداتك.", "Connect your tool."),
}));

import { featurePage } from "./page";

export const nabeeh = featurePage((t, screens) => ({
  path: "/platform/nabeeh",
  shortTitle: t("المساعد نبيه", "Nabeeh"),
  title: t(
    "المساعد نبيه، خبير البراند بالذكاء الاصطناعي · ماركيوس",
    "Nabeeh, your AI brand specialist · Markyos",
  ),
  description: t(
    "المساعد نبيه يقرأ استراتيجيتك وهويتك وكلام عميلك، ويجيب عن أسئلة فريقك منها مع ذكر المصدر.",
    "Nabeeh reads your strategy, identity and client feedback to answer team questions and cite the source.",
  ),
  headline: t(
    "مساعدك نبيه يعرف براندك قبل أن تسأله.",
    "Nabeeh knows your brand before you ask.",
  ),
  lead: t(
    "مساعد ذكاء اصطناعي داخل ماركيوس. يقرأ استراتيجيتك وهويتك وكلام عميلك، ويجيب منها ويذكر المصدر.",
    "An AI assistant inside Markyos. Nabeeh reads your strategy, identity and client feedback, then answers with sources.",
  ),
  chat: true,
  benefits: {
    title: t("ثلاثة أشياء يفعلها لك", "Three ways Nabeeh helps"),
    items: [
      {
        title: t("يجيب", "Answers"),
        body: t(
          "عن لون أو مصطلح أو قرار. وإن لم يجد الجواب، يقول ذلك.",
          "Ask about a color, term or decision. If the answer is missing, Nabeeh says so.",
        ),
        icon: "commentDots",
      },
      {
        title: t("ينتبه", "Spots contradictions"),
        body: t(
          "يضع أمامك الإجابات المتناقضة قبل أن تبدأ التصميم.",
          "See conflicting responses before you start designing.",
        ),
        icon: "scan",
      },
      {
        title: t("يكتب مسودة", "Writes drafts"),
        body: t(
          "لتموضع أو نبرة أو نص بالإنجليزية. تقبلها أو ترفضها.",
          "Review positioning, tone or English copy and choose what to keep.",
        ),
        icon: "penSquare",
      },
    ],
  },
  steps: {
    layout: "preview",
    title: t(
      "من إجابة متناقضة إلى قرار",
      "From conflicting answers to a decision",
    ),
    items: [
      {
        title: t("يلاحظ", "Spots the conflict"),
        body: t(
          "كتب العميل «خدمة سريعة»، وقال في المكالمة «جلسات هادئة».",
          "The client wrote “quick service” but asked for “quiet seating” on the call.",
        ),
        screen: screens["analysis-contradiction"],
      },
      {
        title: t("يقترح سؤالاً", "Suggests a question"),
        body: t(
          "«لو نجحت فترة واحدة فقط، أيهما تختار؟»",
          "“If only one time of day could succeed, which would you choose?”",
        ),
        screen: screens["nabeeh-panel"],
      },
      {
        title: t("يكتب المسودة", "Writes the draft"),
        body: t(
          "اختار العميل الصباح، فيصلك تموضع جديد ومعه مصدره.",
          "The client chooses mornings. You get new positioning with its source.",
        ),
        screen: screens["nabeeh-draft-review"],
      },
    ],
  },
  details: {
    layout: "nabeehHub",
    title: t("يعمل معك في كل مكان", "Where Nabeeh works with you"),
    items: [
      {
        title: t("تحليل الموجز", "Brief analysis"),
        body: t(
          "يقرأ إجابات العميل، ويكتب تقريراً من عشرة أقسام.",
          "Reads client answers and writes a report in ten sections.",
        ),
      },
      {
        title: t("صياغة النبرة", "Brand voice"),
        body: t(
          "يقترح السمات والمصطلحات من استراتيجيتك.",
          "Suggests traits and terms from your strategy.",
        ),
      },
      {
        title: t("اللغة الناقصة", "Missing translations"),
        body: t(
          "يكتب النسخة العربية من الإنجليزية، أو العكس.",
          "Drafts Arabic from English or the reverse.",
        ),
      },
      {
        title: t("ملفاتك", "Your files"),
        body: t(
          "أرفق PDF أو Word، واسأله عنه.",
          "Attach a PDF or Word document and ask about it.",
        ),
      },
      {
        title: t("أسئلة جاهزة", "Suggested questions"),
        body: t(
          "يقترح عليك ما يناسب الصفحة المفتوحة.",
          "Get suggestions for the page you’re on.",
        ),
      },
      {
        title: t("ما لا يفعله", "What Nabeeh leaves to you"),
        body: t(
          "لا ينشر، ولا يرسل، ولا يصمّم الشعار.",
          "Publishing, sending messages and designing your logo.",
        ),
      },
    ],
  },
  example: {
    title: t("حين تبدأ محادثة جديدة", "Starting a new conversation"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "في أداة عامة، تشرح البراند من البداية كل مرة.",
          "With a general tool, you explain the brand from scratch every time.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "المساعد نبيه يبدأ من براندك، ويحفظ المقترح مسودة في مشروعك.",
          "Nabeeh starts with your brand and saves the suggestion as a draft in your project.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "هل يغيّر شيئاً دون موافقتي؟",
        "Can Nabeeh change anything without my approval?",
      ),
      a: t(
        "لا. كل ما يكتبه مسودة، والقرار لك.",
        "No. Every suggestion is a draft. You decide.",
      ),
    },
    {
      q: t("هل يرى عميلي محادثاتي معه؟", "Can clients see my conversations?"),
      a: t(
        "لا. محادثاتك خاصة بك، وتُحذف بعد 90 يوماً من آخر رسالة.",
        "No. Your chats are private and get deleted 90 days after the last message.",
      ),
    },
    {
      q: t("هل المساعد نبيه هو ChatGPT؟", "Is Nabeeh ChatGPT?"),
      a: t(
        "لا. يعمل داخل ماركيوس من محتوى مشروعك. ويمكنك ربط ChatGPT أو Claude على حدة.",
        "No. Nabeeh works from your project inside Markyos. Connect ChatGPT or Claude separately if you like.",
      ),
    },
    {
      q: t("كم رسالة أستخدم؟", "How many messages can I use?"),
      a: t(
        "40 شهرياً للمستقل، و150 للاستوديو، و50 لكل براند في باقة الشركة.",
        "40 per month on Freelancer, 150 on Studio and 50 per brand on Company.",
      ),
    },
  ],
  closing: t("اسأله أول سؤال.", "Ask your first question."),
}));

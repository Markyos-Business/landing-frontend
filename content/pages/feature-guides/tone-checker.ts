import { featurePage } from "./page";

export const toneChecker = featurePage((t, screens) => ({
  path: "/solutions/tone-checker",
  shortTitle: t("فحص النبرة", "Tone checker"),
  title: t(
    "فحص نبرة البراند بالعربية والإنجليزية · ماركيوس",
    "Check brand voice in Arabic and English · Markyos",
  ),
  description: t(
    "الصق النص قبل إرساله، واعرف هل يشبه نبرة شركتك وما الذي يحتاج تعديلاً. 25 فحصاً مجانياً كل شهر.",
    "Paste your copy before sending to see if it sounds like your brand and what needs editing. Get 25 free checks every month.",
  ),
  opener: "reply",
  headline: t("راجع نبرة النص قبل إرساله", "Check your tone before sending"),
  lead: t(
    "يقارن نبيه رسالتك بنبرة البراند ويوضّح أي عبارة تحتاج إلى تعديل ولماذا.",
    "Nabeeh compares the message with your brand voice and explains which phrases need editing and why.",
  ),
  screen: screens["tone-check-input"],
  benefits: {
    title: t("قبل أن تضغط «إرسال»", "Before you hit send"),
    items: [
      {
        title: t("ملاحظة وسببها", "Feedback with reasons"),
        body: t(
          "ترى الجملة، وما الذي أبعدها عن نبرتكم.",
          "See the sentence and what makes it sound off.",
        ),
        icon: "commentDots",
      },
      {
        title: t("صياغة بديلة", "Alternative wording"),
        body: t(
          "اطلب نسخة بنبرتكم، بالعربية أو الإنجليزية.",
          "Request a version in your voice in Arabic or English.",
        ),
        icon: "penSquare",
      },
      {
        title: t("حسب القناة", "By channel"),
        body: t(
          "منشور إنستغرام غير الرد على شكوى.",
          "An Instagram post needs a different tone from a complaint reply.",
        ),
        icon: "layers",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t("ثلاث خطوات", "Three steps"),
    lead: t(
      "راجع ردّك على عميل تأخّر طلبه قبل أن ترسله.",
      "Review a reply to a customer whose order is late.",
    ),
    items: [
      {
        illustration: {
          icon: "penSquare",
          title: t("مسودة الرد", "Draft reply"),
          fields: [
            [
              t("النص", "Text"),
              t(
                "نعتذر عن التأخير. طلبك بيوصلك قريب.",
                "Sorry for the delay. Your order will arrive soon.",
              ),
            ],
            [t("اللغة", "Language"), t("العربية", "English")],
          ],
        },
        title: t("الصق النص", "Paste the text"),
        body: t(
          "حتى 4,000 حرف، بالعربية أو الإنجليزية.",
          "Up to 4,000 characters in Arabic or English.",
        ),
      },
      {
        illustration: {
          icon: "comments",
          title: t("قناة التواصل", "Communication channel"),
          fields: [
            [t("القناة", "Channel"), t("رد على عميل", "Customer reply")],
            [t("النبرة", "Tone"), t("مباشرة ومطمئنة", "Direct and reassuring")],
          ],
        },
        title: t("اختر القناة", "Choose the channel"),
        body: t(
          "بريد، أو منشور، أو رد على عميل.",
          "Email, social post or customer reply.",
        ),
      },
      {
        title: t("عدّل", "Edit"),
        body: t(
          "خذ ما يناسبك من الملاحظات، ثم أرسل.",
          "Use the feedback that fits, then send.",
        ),
        screen: screens["tone-check-result"],
      },
    ],
  },
  details: {
    title: t("أربع طرق للعمل على النص", "Four ways to work on copy"),
    items: [
      {
        title: t("فحص سريع", "Quick check"),
        body: t(
          "لرد أو رسالة قبل الإرسال.",
          "For a reply or message before sending.",
        ),
      },
      {
        title: t("فحص معمّق", "Detailed check"),
        body: t(
          "لإعلان أو صفحة، سمة بعد سمة.",
          "Review an ad or page one trait at a time.",
        ),
      },
      {
        title: t("إعادة صياغة", "Rewrite"),
        body: t(
          "المعنى نفسه، بنبرة شركتك.",
          "The same meaning in your company’s voice.",
        ),
      },
      {
        title: t("ترجمة", "Translate"),
        body: t(
          "بالنبرة نفسها، وليست حرفية.",
          "Carry the tone across languages without a literal translation.",
        ),
      },
      {
        title: t("للتسويق وخدمة العملاء", "For marketing and customer service"),
        body: t(
          "وللموارد البشرية أيضاً، في إعلان الوظيفة.",
          "And HR when writing a job post.",
        ),
      },
      {
        title: t("ما لا يفحصه", "What it doesn’t check"),
        body: t(
          "السعر والموعد. صحة المعلومة عليك.",
          "Prices and dates. You verify the facts.",
        ),
      },
    ],
  },
  example: {
    title: t("رد على طلب متأخر", "Replying about a late order"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«نفيدكم بأن طلبكم قيد المعالجة وسيتم التواصل معكم في أقرب وقت.»",
          "“Your order is being processed. We will contact you at the earliest opportunity.”",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "«حقك علينا يا سارة. طلبك يوصلك اليوم قبل الساعة 6.»",
          "“We’re sorry, Sarah. Your order will be with you before 6 today.”",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل يحفظ ماركيوس النص؟", "Does Markyos save the text?"),
      a: t(
        "لا. لا يُحفظ النص بعد الفحص.",
        "No. The text isn’t stored after the check.",
      ),
    },
    {
      q: t("لم نكتب نبرتنا بعد.", "What if we haven’t defined our voice?"),
      a: t(
        "ابدأوا بثلاث سمات، ومع كل سمة مثال لما تقولونه ومثال لما لا تقولونه.",
        "Start with three traits. For each one, add an example of what you say and what you avoid.",
      ),
    },
    {
      q: t("لمن هذه الأداة؟", "Who can use this?"),
      a: t(
        "لحسابات الشركات: 25 فحصاً سريعاً مجاناً كل شهر، و1,000 في المدفوعة.",
        "Company accounts get 25 free quick checks each month and 1,000 on the paid plan.",
      ),
    },
  ],
  closing: t(
    "جرّبه على آخر رسالة أرسلتها.",
    "Try it on the last message you sent.",
  ),
}));

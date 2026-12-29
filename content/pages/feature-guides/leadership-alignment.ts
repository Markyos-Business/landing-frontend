import { featurePage } from "./page";

export const leadershipAlignment = featurePage((t, screens) => ({
  path: "/solutions/leadership-alignment",
  shortTitle: t("توافق القيادة", "Leadership alignment"),
  title: t(
    "استبيان توافق القيادة على البراند · ماركيوس",
    "Brand alignment survey for leadership teams · Markyos",
  ),
  description: t(
    "اسأل كل مسؤول الأسئلة نفسها، واعرف أين تتفقون وأين تختلفون. التقرير الأول مجاني.",
    "Ask every leader the same questions and see where views align or diverge. Your first report is free.",
  ),
  opener: "alignment",
  exampleFirst: true,
  headline: t("هل تصفون الشركة نفسها؟", "Are you describing the same company?"),
  lead: t(
    "يجيب كل مسؤول وحده عن 13 سؤالاً. ثم ترون أين تتفقون، وأين تختلفون.",
    "Each leader answers 13 questions independently. Then you see where you agree and where you differ.",
  ),
  screen: screens["leadership-report"],
  benefits: {
    title: t("قبل أن تكتبوا الاستراتيجية", "Before you write the strategy"),
    items: [
      {
        title: t("ربع ساعة", "Fifteen minutes"),
        body: t(
          "هذا كل ما يحتاجه كل مسؤول، من رابط ودون حساب.",
          "That’s all each leader needs. Open a link without an account.",
        ),
        icon: "history",
      },
      {
        title: t("الخلاف على الورق", "Disagreements in writing"),
        body: t(
          "من يرى البراند فاخراً، ومن يبيعه على أنه الأوفر.",
          "See who sees a premium brand and who sells it as the cheapest option.",
        ),
        icon: "comments",
      },
      {
        title: t("جدول اجتماع جاهز", "A meeting agenda"),
        body: t(
          "ابدأوا من نقطة الاختلاف، واتركوا ما اتفقتم عليه.",
          "Start with disagreements and skip what’s settled.",
        ),
        icon: "form",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t("من الاستبيان إلى القرار", "From survey to decision"),
    lead: t(
      "اعرف كيف يصف كل مسؤول عميلكم الأول، ثم وثّقوا ما اتفقتم عليه.",
      "See how each leader describes your primary customer and record what you agree on.",
    ),
    items: [
      {
        title: t("أرسل", "Send"),
        body: t(
          "القالب جاهز، وتعدّل أسئلته كما تريد.",
          "Start with the template and edit any question.",
        ),
        screen: screens["leadership-links"],
      },
      {
        illustration: {
          icon: "comments",
          title: t("من عميلنا الأول؟", "Who is our primary customer?"),
          display: "comparison",
          fields: [
            [
              t("الإدارة", "Leadership"),
              t("الشركات الكبيرة", "Large companies"),
            ],
            [t("المبيعات", "Sales"), t("المتاجر الصغيرة", "Small stores")],
          ],
        },
        title: t("اقرأ التقرير", "Read the report"),
        body: t(
          "اتفاق، واختلاف، وأسئلة لم يجب عنها أحد.",
          "Find agreement, differences and unanswered questions.",
        ),
      },
      {
        illustration: {
          icon: "book",
          title: t("مركز الاستراتيجية", "Strategy hub"),
          fields: [
            [
              t("القرار", "Decision"),
              t("نبدأ بالمتاجر الصغيرة.", "We’ll start with small stores."),
            ],
            [t("المصدر", "Source"), t("اجتماع القيادة", "Leadership meeting")],
          ],
        },
        title: t("اكتب القرار", "Record the decision"),
        body: t(
          "في الاستراتيجية، ليرجع إليه الجميع.",
          "Save it in the strategy for everyone to reference.",
        ),
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t("ماذا تعرفون من الإجابات؟", "What the answers reveal"),
    items: [
      {
        title: t("لماذا نحن موجودون", "Why we exist"),
        body: t(
          "هل السبب واحد عند الجميع؟",
          "Does everyone give the same reason?",
        ),
      },
      {
        title: t("من نخدم", "Who we serve"),
        body: t("من العميل الأول فعلاً؟", "Who really comes first?"),
      },
      {
        title: t("كيف نبدو", "How we look"),
        body: t(
          "الصورة اليوم، والصورة المطلوبة.",
          "Today’s perception and the one you want.",
        ),
      },
      {
        title: t("ما يجب أن يبقى", "What to keep"),
        body: t(
          "ما لا تريدون خسارته عند التغيير.",
          "What you don’t want to lose as you change.",
        ),
      },
      {
        title: t("متابعة", "Progress"),
        body: t(
          "تعرفون من أجاب، ومن توقف في المنتصف.",
          "See who finished and who stopped halfway.",
        ),
      },
      {
        title: t("إعادة القياس", "Measure again"),
        body: t(
          "كرّروه بعد ستة أشهر، وقارنوا.",
          "Repeat after six months and compare.",
        ),
      },
    ],
  },
  example: {
    title: t("من عميلنا الأول؟", "Who is our primary customer?"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "المدير: الشركات الكبيرة. المبيعات: المتاجر الصغيرة. ولا أحد يعرف أنهما اختلفا.",
          "Leadership says large companies. Sales says small stores. Neither realizes they disagree.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "الإجابتان أمامكم، والاجتماع يبدأ منهما.",
          "See both answers and start the meeting there.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("من ندعو؟", "Who should we invite?"),
      a: t(
        "شخصاً من الإدارة والتسويق والمبيعات وخدمة العملاء.",
        "Someone from leadership, marketing, sales and customer service.",
      ),
    },
    {
      q: t("هل هو مجاني؟", "Is it free?"),
      a: t(
        "التقرير الأول لكل براند مجاني، حتى في الباقة المجانية.",
        "The first report for each brand is free, even on Free.",
      ),
    },
    {
      q: t(
        "عندنا استراتيجية. هل نحتاجه؟",
        "We have a strategy. Do we need this?",
      ),
      a: t(
        "نعم، إن شككتم أن الفريق لا يفهمها بالطريقة نفسها.",
        "Yes, if you suspect people interpret it differently.",
      ),
    },
  ],
  closing: t("اعرفوا أين تختلفون.", "See where you disagree."),
}));

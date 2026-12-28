import { featurePage } from "./page";

export const studios = featurePage((t, screens) => ({
  path: "/solutions/studios",
  shortTitle: t("للاستوديوهات", "For studios"),
  title: t(
    "إدارة مشاريع الهوية للاستوديوهات · ماركيوس",
    "Manage brand identity projects for studios · Markyos",
  ),
  description: t(
    "كل عملائك في لوحة واحدة، من الاستبيان حتى تسليم الدليل. 10 براندات نشطة و5 أعضاء.",
    "All your clients on one board from questionnaire to handoff. Includes 10 active brands and 5 members.",
  ),
  opener: "studio",
  headline: t(
    "تابع مشاريع الاستوديو من لوحة واحدة",
    "Track studio projects on one board",
  ),
  lead: t(
    "اختر عميلاً لترى مرحلة مشروعه والخطوة التالية، من استبيان الاكتشاف إلى تسليم الدليل.",
    "Choose a client to see the project stage and next step, from discovery questionnaire to guideline handoff.",
  ),
  screen: screens["project-board"],
  benefits: {
    title: t("مشاريع أكثر، وأسئلة أقل", "More projects, fewer questions"),
    items: [
      {
        title: t("لوحة لكل العملاء", "One board for all clients"),
        body: t(
          "ترى من لم يجب عن الاستبيان، وأي دليل ينتظر المراجعة.",
          "See who hasn’t replied and which guide needs review.",
        ),
        icon: "grid",
      },
      {
        title: t("سبب كل قرار", "Context for every decision"),
        body: t(
          "ينضم المصمّم في المنتصف، فيقرأ كلام العميل بجانب القرار.",
          "A designer joining midway can read the client’s words alongside the decision.",
        ),
        icon: "book",
      },
      {
        title: t("مكان يتحرر", "Room for another project"),
        body: t(
          "تسلّم المشروع، فيخرج من عدد مشاريعك النشطة.",
          "Handed off projects no longer count toward your active limit.",
        ),
        icon: "folderOpen",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: t("من التموضع إلى التسليم", "From positioning to handoff"),
    lead: t(
      "تابع موجز العميل ومسودات الفريق وملاحظات التسليم في المشروع نفسه.",
      "Keep the client brief, team drafts and handoff notes in the same project.",
    ),
    items: [
      {
        tag: t("استبيان الاكتشاف", "Discovery questionnaire"),
        title: t("اسأل", "Ask"),
        body: t(
          "يجيب العميل من رابط، وتضيف ملاحظات المكالمة.",
          "Clients reply through a link. Add your call notes.",
        ),
        screen: screens["discovery-status-table"],
      },
      {
        tag: t("مسودات المساعد", "Nabeeh drafts"),
        title: t("قرّر", "Decide"),
        body: t(
          "تراجع المسودة ومصدرها، ثم تعتمدها.",
          "Review the draft and its source before approval.",
        ),
        screen: screens["nabeeh-draft-review"],
      },
      {
        tag: t("ملاحظات العميل", "Client feedback"),
        title: t("سلّم", "Deliver"),
        body: t(
          "يرسل العميل ملاحظاته من الدليل نفسه.",
          "Clients send feedback from the guidelines.",
        ),
        screen: screens["handoff-client-notes"],
      },
    ],
  },
  example: {
    title: t("صباح الأحد", "Sunday morning"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "«وين وصلنا مع مقهى نجد؟» في مجموعة الواتساب.",
          "“How far along are we with Najd Roastery?” in the WhatsApp group.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "تفتح اللوحة: التموضع معتمد، والمصمّم بدأ.",
          "Open the board. Positioning is approved and the designer has started.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "هل يرى العميل محادثاتنا مع المساعد نبيه؟",
        "Can clients see our chats with Nabeeh?",
      ),
      a: t("لا. يرى فقط ما تشاركه معه.", "No. They see only what you share."),
    },
    {
      q: t(
        "كيف تنتقل ملكية البراند للعميل؟",
        "How does ownership transfer to the client?",
      ),
      a: t(
        "خلال التجربة الخاصة، يساعدكم فريق ماركيوس في النقل.",
        "During the private trial, the Markyos team helps you transfer ownership.",
      ),
    },
    {
      q: t("ماذا تشمل الباقة؟", "What’s included?"),
      a: t(
        "10 براندات نشطة، و5 أعضاء، و100 جيجابايت، بـ{price:studio} شهرياً.",
        "10 active brands, 5 members and 100 GB for {price:studio} per month.",
      ),
    },
  ],
  closing: t("افتح أول مشروع اليوم.", "Open your first project today."),
}));

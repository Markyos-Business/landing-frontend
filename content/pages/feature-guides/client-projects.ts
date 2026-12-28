import { featurePage } from "./page";

export const clientProjects = featurePage((t, screens) => ({
  path: "/solutions/client-projects",
  shortTitle: t("مشاريع العملاء", "Client projects"),
  title: t(
    "إدارة مشاريع الهوية البصرية · ماركيوس",
    "Manage visual identity projects · Markyos",
  ),
  description: t(
    "تابع كل عميل من الاستبيان حتى التسليم في لوحة واحدة، واعرف الخطوة التالية لكل مشروع.",
    "Track every client from questionnaire to handoff on one board and see what each project needs next.",
  ),
  opener: "projects",
  headline: t("كل عميل، وخطوته التالية.", "Every client and their next step"),
  lead: t(
    "لوحة واحدة من الاستبيان حتى التسليم. تفتحها وتعرف بماذا تبدأ يومك.",
    "One board from questionnaire to handoff. Open it and know where to start your day.",
  ),
  screen: screens["project-board"],
  benefits: {
    title: t("لا مشروع منسي", "Keep every project in sight"),
    items: [
      {
        title: t("مراحل واضحة", "Clear stages"),
        body: t(
          "ثماني خطوات، من الاكتشاف إلى التسليم.",
          "Eight steps from discovery to handoff.",
        ),
        icon: "layers",
      },
      {
        title: t("الخطوة التالية", "Next action"),
        body: t(
          "زر واحد يأخذك إلى ما ينتظرك.",
          "One button takes you to the work that’s waiting.",
        ),
        icon: "check",
      },
      {
        title: t("آخر حركة", "Last activity"),
        body: t(
          "ترى كم مضى على كل مشروع دون تقدّم.",
          "See how long each project has been standing still.",
        ),
        icon: "history",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: t("أول يوم مع عميل جديد", "Day one with a new client"),
    lead: t(
      "جهّز مساحة العميل حتى يبدأ المصمّم من موجز واضح.",
      "Set up a client space so the designer starts with a clear brief.",
    ),
    items: [
      {
        title: t("أنشئ المشروع", "Create the project"),
        body: t("باسم البراند.", "Name it after the brand."),
        screen: screens["project-eight-steps"],
      },
      {
        title: t("أرسل الاستبيان", "Send the questionnaire"),
        body: t(
          "في اليوم نفسه، والعميل متحمس.",
          "Do it the same day, while your client is excited.",
        ),
        screen: screens["discovery-status-table"],
      },
      {
        title: t("ادعُ المصمّم", "Invite the designer"),
        body: t(
          "فيبدأ من قرار مكتوب.",
          "They can start from a decision in writing.",
        ),
        screen: screens["project-brand-summary"],
      },
    ],
  },
  details: {
    layout: "directory",
    title: t("كل ما يخص العميل في صفحة", "One page for each client"),
    items: [
      {
        title: t("ملامح البراند", "Brand overview"),
        body: t(
          "التموضع والنبرة والجمهور والألوان، حتى الآن.",
          "Positioning, voice, audience and colors so far.",
        ),
      },
      {
        title: t("المسودات", "Drafts"),
        body: t(
          "عدد ما ينتظر قرارك.",
          "How many decisions are waiting for you.",
        ),
      },
      {
        title: t("الفريق", "Team"),
        body: t(
          "من يعمل على المشروع، ودوره.",
          "Who’s working on the project and in what role.",
        ),
      },
      {
        title: t("رابط العميل", "Client link"),
        body: t("ترسله مرة ثانية دون بحث.", "Send it again without searching."),
      },
      {
        title: t("ستة أعمدة", "Six columns"),
        body: t(
          "من الاستكشاف حتى الدليل المنشور.",
          "From discovery to published guidelines.",
        ),
      },
      {
        title: t("الأرشيف", "Archive"),
        body: t(
          "المشروع المؤرشف لا يُحسب من حدّك.",
          "Archived projects don’t count toward your limit.",
        ),
      },
    ],
  },
  example: {
    title: t("«وين وصلنا؟»", "“Where are we?”"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "سؤال كل صباح في مجموعة الواتساب.",
          "Someone asks in the WhatsApp group every morning.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "تفتح اللوحة، والجواب أمامك.",
          "Open the board and the answer is right there.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل يغني عن أداة المهام؟", "Does this replace a task manager?"),
      a: t(
        "لا. يتابع مراحل البراند، وليس المهام اليومية والفواتير.",
        "No. It tracks brand milestones. Keep using your tools for tasks and invoices.",
      ),
    },
    {
      q: t("هل ألتزم بالخطوات كلها؟", "Do I have to follow every step?"),
      a: t(
        "لا. ابدأ من الهوية إن وصلك العميل بشعار جاهز.",
        "No. Start with visual identity if your client already has a logo.",
      ),
    },
    {
      q: t("هل يرى عميل مشاريع غيره؟", "Can clients see other projects?"),
      a: t(
        "لا. يفتح ما شاركته معه فقط.",
        "No. They can only open what you share with them.",
      ),
    },
  ],
  closing: t("ابدأ بمشروع واحد.", "Start with one project."),
}));

import { featurePage } from "./page";

export const companyRollout = featurePage((t, screens) => ({
  path: "/solutions/company-rollout",
  shortTitle: t("الفريق والأقسام", "Team and departments"),
  title: t(
    "شارك هوية الشركة مع كل قسم · ماركيوس",
    "Share your brand with every department · Markyos",
  ),
  description: t(
    "صفحة لكل قسم فيها ما يخصه من البراند، وصلاحيات واضحة لمن يعدّل ومن يطّلع.",
    "Give each department a page with relevant brand material and clear permissions for viewing and editing.",
  ),
  opener: "departments",
  headline: t(
    "لكل قسم ما يخصه من البراند.",
    "The right brand resources for each department",
  ),
  lead: t(
    "المبيعات تجد العرض، والموارد البشرية تجد إعلان الوظيفة. وأنت تقرر من يعدّل.",
    "Sales gets the pitch deck. HR gets the job post. You decide who can edit.",
  ),
  screen: screens["departments-cards"],
  benefits: {
    title: t("شارك دون أن تفقد السيطرة", "Share with control"),
    items: [
      {
        title: t("صفحة للقسم", "Department pages"),
        body: t(
          "فيها ما يحتاجه من الاستراتيجية والهوية.",
          "Only the strategy and identity each team needs.",
        ),
        icon: "grid",
      },
      {
        title: t("أدوار واضحة", "Clear roles"),
        body: t(
          "مالك يعتمد، ومحرّر يقترح، ومشاهد يقرأ.",
          "Owners approve, editors suggest and viewers read.",
        ),
        icon: "users",
      },
      {
        title: t("شركاء من الخارج", "External partners"),
        body: t(
          "رابط للمطبعة، ودعوة للاستوديو.",
          "A link for the printer and an invitation for the studio.",
        ),
        icon: "globe",
      },
    ],
  },
  steps: {
    layout: "explore",
    title: t("أضف فريقك في دقائق", "Add your team in minutes"),
    lead: t(
      "حدّد ما يحتاج كل عضو أن يراه وما يحق له تعديله.",
      "Decide what each person needs to see and what they can edit.",
    ),
    items: [
      {
        title: t("ادعُ", "Invite"),
        body: t(
          "اكتب البريد، واختر الدور.",
          "Enter an email and choose a role.",
        ),
        screen: screens["team-invite"],
      },
      {
        illustration: {
          icon: "users",
          title: t("صفحة القسم", "Department page"),
          fields: [
            [t("القسم", "Department"), t("المبيعات", "Sales")],
            [
              t("المحتوى", "Content"),
              t(
                "عرض الشركة ووصف المنتجات",
                "Company deck and product descriptions",
              ),
            ],
          ],
        },
        title: t("وزّع", "Assign"),
        body: t(
          "أضف القسم، واربطه بما يخصه.",
          "Add a department and link its resources.",
        ),
      },
      {
        title: t("اعتمد", "Approve"),
        body: t(
          "يقترح المحرّر، والقرار لك.",
          "Editors suggest changes. You decide.",
        ),
        screen: screens["team-approvals"],
      },
    ],
  },
  details: {
    layout: "directory",
    title: t("صفحات تبدأ بها", "Pages to start with"),
    items: [
      {
        title: t("المبيعات", "Sales"),
        body: t(
          "كيف نقدّم الشركة في أول دقيقة.",
          "How to introduce the company in the first minute.",
        ),
      },
      {
        title: t("خدمة العملاء", "Customer service"),
        body: t(
          "ردود على التأخير والاسترجاع والشكوى.",
          "Replies about delays, returns and complaints.",
        ),
      },
      {
        title: t("الموارد البشرية", "Human resources"),
        body: t("كيف نكتب إعلان وظيفة.", "How to write a job post."),
      },
      {
        title: t("الفروع", "Branches"),
        body: t(
          "ما يُعلّق على الواجهة، وما لا يُعلّق.",
          "What belongs on the storefront and what to leave off.",
        ),
      },
      {
        title: t("الشراكات", "Partnerships"),
        body: t("شعارنا بجانب شعار الشريك.", "Our logo alongside a partner’s."),
      },
      {
        title: t("المشتريات", "Procurement"),
        body: t(
          "أي ملف يذهب إلى المطبعة.",
          "Which file to send to the printer.",
        ),
      },
    ],
  },
  example: {
    title: t("تغيّرت الاستراتيجية", "The strategy changes"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "تعدّل خمسة ملفات لخمسة أقسام.",
          "You update five files for five departments.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "تعدّل الأصل، وتتحدّث صفحات الأقسام معه.",
          "Edit the source and department pages update with it.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل ندفع عن كل موظف؟", "Do we pay for every employee?"),
      a: t(
        "لا. المشاهدون بلا حد في باقة الشركة.",
        "No. Company includes unlimited viewers.",
      ),
    },
    {
      q: t("كم محرّراً نحصل عليه؟", "How many editors do we get?"),
      a: t(
        "خمسة في باقة الشركة، والإضافي {price:company-editor} شهرياً.",
        "Five on Company. Each extra editor costs {price:company-editor} per month.",
      ),
    },
    {
      q: t("هل يقدر المشاهد أن يغيّر شيئاً؟", "Can a viewer change anything?"),
      a: t(
        "لا. يقرأ ويترك ملاحظاته.",
        "No. Viewers can read and leave feedback.",
      ),
    },
  ],
  closing: t(
    "ابدأوا بالقسم الذي يسأل أكثر.",
    "Start with the team that asks the most questions.",
  ),
}));

import { featurePage } from "./page";

export const brandHub = featurePage((t, screens) => ({
  path: "/solutions/brand-hub",
  shortTitle: t("اسأل براندك", "Ask your brand"),
  title: t(
    "مركز البراند، يسأله فريقك ويجيبه · ماركيوس",
    "A brand hub that answers your team’s questions · Markyos",
  ),
  description: t(
    "في «اسأل براندك» يكتب الموظف سؤاله عن البراند، ويصله الجواب بمصدره. لحسابات الشركات.",
    "Employees can ask a brand question and get an answer with a source. Available for company accounts.",
  ),
  opener: "ask",
  headline: t(
    "سؤال عن البراند؟ اسأل البراند.",
    "A brand question? Ask your brand.",
  ),
  lead: t(
    "يكتب الموظف سؤاله، ويصله الجواب مما اعتمدتموه، ومعه المصدر.",
    "Employees get answers drawn from the material you’ve approved, with a link to the source.",
  ),
  screen: screens["project-brand-summary"],
  benefits: {
    title: t("أجب مرة، ويستفيد الجميع", "Answer once for everyone"),
    items: [
      {
        title: t("جواب بمصدر", "Cited answers"),
        body: t(
          "من الاستراتيجية أو الهوية أو المصطلحات.",
          "From your strategy, identity or glossary.",
        ),
        icon: "book",
      },
      {
        title: t("لا يخترع", "No guessing"),
        body: t(
          "إن لم يكن الجواب مكتوباً، يقول ذلك.",
          "If the answer isn’t documented, it says so.",
        ),
        icon: "lock",
      },
      {
        title: t("قائمة الناقص", "Unanswered questions"),
        body: t(
          "كل سؤال بلا جواب يُسجّل، لتكتبوا جوابه مرة.",
          "Each gap is logged so you can answer it once.",
        ),
        icon: "form",
      },
    ],
  },
  steps: {
    layout: "steps",
    title: t("رعاية الفعاليات، مثلاً", "Take event sponsorship"),
    lead: t(
      "ماذا يحدث حين يطرح أكثر من موظف السؤال نفسه؟",
      "What happens when several employees ask the same question?",
    ),
    items: [
      {
        illustration: {
          icon: "commentDots",
          title: t("سؤال الفريق", "Team question"),
          fields: [
            [
              t("الموضوع", "Topic"),
              t("رعاية فعالية رياضية", "Sponsoring a sporting event"),
            ],
            [
              t("الحالة", "Status"),
              t("بانتظار قرار الرعاية", "Awaiting a sponsorship decision"),
            ],
          ],
        },
        title: t("يسأل ثلاثة موظفين", "Three employees ask"),
        body: t(
          "«هل نرعى فعالية رياضية؟» ولا جواب.",
          "“Do we sponsor sporting events?” There’s no answer yet.",
        ),
      },
      {
        illustration: {
          icon: "penSquare",
          title: t("سياسة الرعاية", "Sponsorship policy"),
          fields: [
            [
              t("نهتمّ", "Our focus"),
              t("بالقهوة وفعاليات الحي", "Coffee and neighborhood events"),
            ],
            [
              t("النطاق", "Scope"),
              t("شراكات مقهى نجد", "Najd Roastery partnerships"),
            ],
          ],
        },
        title: t("تكتبون سطرين", "You add two lines"),
        body: t(
          "نرعى ما يخص القهوة والحي.",
          "We sponsor events about coffee and our neighborhood.",
        ),
      },
      {
        title: t("يجد الرابع الجواب", "The fourth person gets an answer"),
        body: t(
          "دون اجتماع ودون دليل جديد.",
          "No meeting or new guide needed.",
        ),
        screen: screens["strategy-read-mode"],
      },
    ],
  },
  details: {
    layout: "accordion",
    title: t("أسئلة يجيب عنها براندك", "Questions your brand can answer"),
    items: [
      {
        title: t("ما لون الأزرار؟", "What color are our buttons?"),
        body: t("من الهوية البصرية.", "From visual identity."),
      },
      {
        title: t("كيف ننادي العميل؟", "What do we call customers?"),
        body: t("من قاموس المصطلحات.", "From the glossary."),
      },
      {
        title: t("من نخاطب في الإعلان؟", "Who should our ad speak to?"),
        body: t("من الجمهور المستهدف.", "From the target audience."),
      },
      {
        title: t("هل نقول «الأفضل»؟", "Can we say “the best”?"),
        body: t("من الشخصية والنبرة.", "From personality and tone."),
      },
      {
        title: t("أي شعار للمطبعة؟", "Which logo goes to the printer?"),
        body: t("من مكتبة الأصول.", "From the asset library."),
      },
      {
        title: t("ما يخص المبيعات؟", "What does sales need?"),
        body: t("من صفحة القسم.", "From the department page."),
      },
    ],
  },
  example: {
    title: t("أول أسبوع لموظف جديد", "A new hire’s first week"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "يسأل من بجانبه، ويخجل من السؤال الثاني.",
          "They ask a colleague and hesitate to ask a second question.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "يسأل البراند كما يشاء، ويفتح المصدر بنفسه.",
          "They can ask as often as they like and open the source themselves.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "ما الفرق بينه وبين المساعد نبيه؟",
        "How is this different from Nabeeh?",
      ),
      a: t(
        "«اسأل براندك» يجيب كل موظف. والمساعد نبيه لمن يعمل على البراند، ويكتب له مسودات.",
        "Ask your brand answers questions for every employee. Nabeeh helps the people building the brand write drafts.",
      ),
    },
    {
      q: t("كم سؤالاً شهرياً؟", "How many questions per month?"),
      a: t(
        "20 في المجانية، و500 لكل براند في باقة الشركة.",
        "20 on Free and 500 per brand on Company.",
      ),
    },
    {
      q: t("ما الذي نحتاجه لنبدأ؟", "What do we need to start?"),
      a: t(
        "الشعار والألوان وفقرة عن الجمهور.",
        "Your logo, colors and a paragraph about your audience.",
      ),
    },
  ],
  closing: t(
    "ابدأوا بأكثر سؤال يتكرر.",
    "Start with the question you hear most.",
  ),
}));

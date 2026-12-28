import { featurePage } from "./page";

export const discovery = featurePage((t, screens) => ({
  path: "/solutions/discovery",
  shortTitle: t("الاكتشاف وتحليل الموجز", "Discovery and brief analysis"),
  title: t(
    "استبيان تصميم هوية بصرية وتحليل البريف · ماركيوس",
    "Brand identity questionnaire and brief analysis · Markyos",
  ),
  description: t(
    "أرسل استبيان الهوية للعميل برابط، واعرف التناقضات والأسئلة الناقصة قبل أن تبدأ التصميم.",
    "Send your client a questionnaire link and spot contradictions and missing answers before you design.",
  ),
  opener: "brief",
  headline: t("اعرف ما لم يقله العميل.", "Find what the client left unsaid."),
  lead: t(
    "أرسل استبياناً برابط. يقرأ المساعد نبيه الإجابات والمكالمات، ويريك ما تناقض وما نقص.",
    "Send a questionnaire link. Nabeeh reads the answers and call notes, then points out gaps and contradictions.",
  ),
  screen: screens["discovery-question-editor"],
  benefits: {
    title: t("بداية صحيحة لكل مشروع", "A clear start for every project"),
    items: [
      {
        title: t("أسئلة جاهزة", "Ready questions"),
        body: t(
          "خمسة قوالب: براند جديد، وإعادة بناء، وتسمية، وغيرها.",
          "Five templates including a new brand, a rebrand and naming.",
        ),
        icon: "form",
      },
      {
        title: t("سهل على العميل", "Easy for clients"),
        body: t(
          "يفتح الرابط دون حساب، ويكمل متى شاء.",
          "Open the link without an account and finish anytime.",
        ),
        icon: "phone",
      },
      {
        title: t("تحليل من عشرة أقسام", "Ten sections of analysis"),
        body: t(
          "منها الجمهور والتناقضات والفجوات.",
          "Including audience, contradictions and gaps.",
        ),
        icon: "scan",
      },
    ],
  },
  steps: {
    layout: "journey",
    title: t("من الرابط إلى أول اجتماع", "From first link to first meeting"),
    lead: t(
      "اجمع ما كتبه العميل وما قاله في المكالمة قبل أن تقابله.",
      "Bring together what the client wrote and what they said on the call.",
    ),
    items: [
      {
        title: t("أرسل", "Send"),
        body: t(
          "وتابع من أجاب، ومن توقف في المنتصف.",
          "See who answered and who stopped halfway.",
        ),
        screen: screens["discovery-status-table"],
      },
      {
        title: t("أضف المكالمة", "Add the call"),
        body: t(
          "الصق ملاحظاتك، ويقرؤها التحليل مع الإجابات.",
          "Paste your notes to analyze them alongside the answers.",
        ),
        screen: screens["discovery-call-notes"],
      },
      {
        title: t("اقرأ التحليل", "Read the analysis"),
        body: t(
          "وادخل الاجتماع بثلاثة أسئلة محددة.",
          "Walk into the meeting with three specific questions.",
        ),
        screen: screens["discovery-analysis-results"],
      },
    ],
  },
  details: {
    title: t("استبيان يشبه عملك", "A questionnaire that fits your work"),
    items: [
      {
        title: t("مكتبة أسئلة", "Question library"),
        body: t(
          "عن الجمهور والمنافسين والشخصية والتسمية.",
          "Audience, competitors, personality and naming.",
        ),
      },
      {
        title: t("أنواع الإجابة", "Answer formats"),
        body: t(
          "نص، أو اختيار، أو مقياس من 1 إلى 5.",
          "Text, multiple choice or a scale from 1 to 5.",
        ),
      },
      {
        title: t("شعارك ولونك", "Your logo and color"),
        body: t(
          "على الاستبيان، مع ترحيب باللغتين.",
          "On the questionnaire with a bilingual welcome.",
        ),
      },
      {
        title: t("حفظ تلقائي", "Autosave"),
        body: t(
          "يتوقف العميل، ويكمل من الرابط نفسه.",
          "Clients can return to the same link to finish.",
        ),
      },
      {
        title: t("موعد وتذكير", "Deadlines and reminders"),
        body: t("لمن لم يجب بعد.", "For anyone who hasn’t responded yet."),
      },
      {
        title: t("تصدير PDF", "PDF export"),
        body: t("للإجابات وللتقرير.", "For responses and the report."),
      },
    ],
  },
  example: {
    title: t("مقهى يريد كل شيء", "A café that wants it all"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "خدمة سريعة في الاستبيان، وجلسات هادئة في المكالمة. وتكتشف ذلك بعد عرض الشعار.",
          "Quick service in the questionnaire, quiet seating on the call. You notice after presenting the logo.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "ترى الجملتين جنباً إلى جنب قبل أن تفتح برنامج التصميم.",
          "Read both statements side by side before opening your design software.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل يحتاج العميل حساباً؟", "Does the client need an account?"),
      a: t("لا. يجيب من الرابط.", "No. They answer through the link."),
    },
    {
      q: t("عندي مكالمة فقط، دون استبيان.", "What if I only have a call?"),
      a: t(
        "الصق ملاحظاتك أو نص المكالمة، ويعمل التحليل منها.",
        "Paste your notes or transcript and run the analysis on that.",
      ),
    },
    {
      q: t("هل يرى العميل التحليل؟", "Can the client see the analysis?"),
      a: t("فقط إذا شاركته معه.", "Only if you share it."),
    },
  ],
  closing: t("أرسل أول استبيان اليوم.", "Send your first questionnaire today."),
}));

export type RoadmapItem = {
  id: string;
  status: "current" | "done" | "planned";
  category: "new" | "improved" | "fixed";
  title: string;
  summary: string;
  details: string[];
};

export function roadmapItems(locale: "ar" | "en"): RoadmapItem[] {
  const t = (ar: string, en: string) => (locale === "ar" ? ar : en);
  return [
    {
      id: "workspace",
      status: "done",
      category: "new",
      title: t(
        "مساحة عمل تجمع ملفات البراند ودليله",
        "One workspace for brand files and guidelines",
      ),
      summary: t(
        "احفظ ملفات الهوية في مكان واحد، وانشر الدليل برابط لفريقك.",
        "Keep identity files in one place and publish the guide as a link for your team.",
      ),
      details: [
        t(
          "الشعارات والخطوط في مكتبة المشروع، وترجع إليها عند تحديث الدليل.",
          "Find your logos and fonts in the project library whenever you update the guide.",
        ),
        t(
          "الرابط نفسه يعرض آخر نسخة منشورة.",
          "The same link always shows the latest published version.",
        ),
      ],
    },
    {
      id: "tone-check",
      status: "done",
      category: "new",
      title: t("فحص النبرة للشركات", "Tone check for companies"),
      summary: t(
        "الصق النص قبل الإرسال، واعرف ما يبعده عن نبرة شركتك.",
        "Paste a text before you send it and see what sounds unlike your company.",
      ),
      details: [
        t("بالعربية والإنجليزية.", "Check text in Arabic and English."),
        t(
          "اطلب صياغة بديلة حين تحتاجها.",
          "Ask for an alternative when you need one.",
        ),
      ],
    },
    {
      id: "departments",
      status: "done",
      category: "new",
      title: t("صفحة لكل قسم في الشركة", "A page for each department"),
      summary: t(
        "يفتح كل قسم صفحته، ويجد الملفات والقواعد التي يحتاجها.",
        "Each department opens its own page with the files and guidance it needs.",
      ),
      details: [
        t(
          "المبيعات تجد وصف المنتج والشعار، والدعم يجد أمثلة الردود.",
          "Sales gets the product description and logo. Support gets sample replies.",
        ),
        t(
          "كل الصفحات ترجع إلى مكتبة البراند نفسها.",
          "All pages draw from the same brand library.",
        ),
      ],
    },
    {
      id: "ai-tools",
      status: "done",
      category: "new",
      title: t("الربط مع ChatGPT وClaude", "Connect ChatGPT and Claude"),
      summary: t(
        "تقرأ أداتك نبرة البراند ومصطلحاته قبل أن تكتب.",
        "Your AI tool reads the brand's voice and terms before it writes. Paid plans.",
      ),
      details: [
        t(
          "الربط عبر MCP، وفي الباقات المدفوعة.",
          "The connection uses MCP and is available on paid plans.",
        ),
      ],
    },
    {
      id: "ai-edits",
      status: "done",
      category: "improved",
      title: t(
        "تعديلات تقترحها أداتك وتعتمدها أنت",
        "Edits your AI tool suggests and you approve",
      ),
      summary: t(
        "يقترح ChatGPT أو Claude تعديلاً على الاستراتيجية، فيصل إلى المسودات وينتظر قرارك.",
        "ChatGPT or Claude suggests a Strategy edit. It lands in Drafts and waits for you.",
      ),
      details: [
        t(
          "ترى النص قبل التعديل وبعده.",
          "Compare the original text with the suggested edit.",
        ),
        t(
          "لا يتغيّر البراند قبل موافقتك.",
          "Nothing changes in your brand without your approval.",
        ),
      ],
    },
    {
      id: "strategy-draft",
      status: "current",
      category: "new",
      title: t(
        "من إجابات العميل إلى مسودة استراتيجية",
        "From client answers to a strategy draft",
      ),
      summary: t(
        "أرسل استبياناً برابط. يحلّل المساعد نبيه الإجابات، وتعتمد أنت ما يناسب المشروع.",
        "Send a form as a link. Nabeeh analyses the answers, and you approve what fits.",
      ),
      details: [
        t(
          "ترى مصدر كل اقتراح قبل اعتماده.",
          "See the source of each suggestion before you approve it.",
        ),
        t(
          "عدّل المسودة أو تجاهلها. لا يدخل البراند شيء دون موافقتك.",
          "Edit the draft or discard it. Nothing is added to your brand without your approval.",
        ),
      ],
    },
    {
      id: "handoff",
      status: "current",
      category: "improved",
      title: t("تسليم البراند للعميل", "Handing a brand over to a client"),
      summary: t(
        "يساعدك فريق ماركيوس في النقل الآن. ونعمل على أن تنقله بنفسك من داخل المشروع.",
        "Our team helps with the transfer today. We're working on letting you do it inside the project.",
      ),
      details: [
        t(
          "تبقى الملفات والدليل والاستراتيجية معاً بعد النقل.",
          "The files, guide and strategy stay together after the transfer.",
        ),
        t(
          "هدفنا أن يكون النقل الذاتي جاهزاً مع الإطلاق العام.",
          "We aim to have self-service transfers ready for the public launch.",
        ),
      ],
    },
    {
      id: "custom-domain",
      status: "current",
      category: "new",
      title: t("دليلك على نطاقك", "Your guide on your own domain"),
      summary: t(
        "نعمل على فتح الدليل من عنوان يخص شركتك بدلاً من رابط ماركيوس.",
        "We're working on opening the guide at your company's address.",
      ),
      details: [],
    },
    {
      id: "beta-fixes",
      status: "current",
      category: "fixed",
      title: t("إصلاحات من التجربة الخاصة", "Fixes from the private beta"),
      summary: t(
        "نبدأ بما يوقف الفرق أثناء إعداد البراند ومشاركته.",
        "We start with whatever stops teams while they set up or share a brand.",
      ),
      details: [
        t(
          "نعيد تجربة كل مشكلة تصلنا، ونتحقق من إصلاحها بالعربية والإنجليزية.",
          "We reproduce each reported issue and verify the fix in Arabic and English.",
        ),
      ],
    },
    {
      id: "file-status",
      status: "planned",
      category: "improved",
      title: t("حالة واضحة لكل ملف", "A clear status for every file"),
      summary: t(
        "يعرف الفريق أي نسخة معتمدة، وأيها ما زال قيد المراجعة.",
        "See which version is approved and which is still in review.",
      ),
      details: [],
    },
    {
      id: "pdf-import",
      status: "planned",
      category: "new",
      title: t("تحويل دليل PDF قديم", "Convert an existing PDF guide"),
      summary: t(
        "ترفع دليلك الحالي، فيقترح المساعد نبيه أقسامه لتراجعها.",
        "Upload your current guide and review the sections Nabeeh suggests.",
      ),
      details: [
        t(
          "يظهر مصدر كل اقتراح من الملف.",
          "See where each suggestion came from in the file.",
        ),
        t("تختار أنت ما يُنشر.", "You choose what gets published."),
      ],
    },
    {
      id: "publishing",
      status: "planned",
      category: "improved",
      title: t(
        "مراجعة التعديلات قبل النشر",
        "Review changes before publishing",
      ),
      summary: t(
        "يتضح من يقترح التعديل، ومن يراجعه، ومن يعتمده.",
        "See who suggested a change, who reviews it and who approves it.",
      ),
      details: [
        t(
          "ويعرف الفريق أي الملفات يُنزَّل أكثر.",
          "Your team can also see which files get downloaded most often.",
        ),
      ],
    },
  ];
}

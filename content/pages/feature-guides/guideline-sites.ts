import { featurePage } from "./page";

export const guidelineSites = featurePage((t, screens) => ({
  path: "/solutions/guideline-sites",
  shortTitle: t("موقع دليل الهوية", "Guideline sites"),
  title: t(
    "دليل هوية بصرية تفاعلي برابط (Brand Guidelines) · ماركيوس",
    "Interactive brand guidelines in one link · Markyos",
  ),
  description: t(
    "حوّل دليل الهوية من ملف PDF إلى موقع بالعربية والإنجليزية. تعدّل وتنشر، ويبقى الرابط نفسه.",
    "Turn a PDF brand guide into a bilingual website. Edit and publish without changing the link.",
  ),
  opener: "guidelines",
  headline: t("دليل هوية يُفتح من رابط.", "Brand guidelines in one link"),
  lead: t(
    "موقع بالعربية والإنجليزية فيه الشعار والألوان والخطوط وقواعدها. تعدّله متى شئت، والرابط لا يتغيّر.",
    "Share your logo, colors, fonts and rules on a site in Arabic and English. Edit whenever you like and keep the same link.",
  ),
  screen: screens["guide-visitor-view"],
  benefits: {
    title: t("لماذا موقع؟", "Why a website?"),
    items: [
      {
        title: t("دائماً آخر نسخة", "Always current"),
        body: t(
          "تعدّل وتنشر، فيرى الجميع الجديد.",
          "Publish a change and everyone sees it.",
        ),
        icon: "sync",
      },
      {
        title: t("باللغتين", "Two languages"),
        body: t(
          "يختار القارئ لغته، فيتغيّر الاتجاه معها.",
          "The layout follows the language readers choose.",
        ),
        icon: "languages",
      },
      {
        title: t("على الجوال", "Mobile access"),
        body: t(
          "يفتحه المورّد من هاتفه، ويجد ما يريد.",
          "Suppliers can find what they need on their phones.",
        ),
        icon: "phone",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: t("من الهوية إلى موقع منشور", "From identity to published site"),
    lead: t(
      "اختر كيف يظهر الدليل لعميلك، ومن يستطيع فتحه.",
      "Choose how the guide looks and who can open it.",
    ),
    items: [
      {
        title: t("اختر نمطاً", "Choose a style"),
        body: t(
          "ثمانية أنماط و16 قسماً. خذ ما يناسب البراند.",
          "Pick what suits the brand from eight styles and 16 sections.",
        ),
        screen: screens["guide-style-cards"],
      },
      {
        title: t("عدّل على الصفحة", "Edit on the page"),
        body: t(
          "اضغط على النص واكتب. لا تحتاج كوداً.",
          "Click the text and type. No code required.",
        ),
        screen: screens["guide-editor-canvas"],
      },
      {
        title: t("انشر", "Publish"),
        body: t(
          "رابط مفتوح، أو محمي بكلمة مرور.",
          "Share a public link or protect it with a password.",
        ),
        screen: screens["guide-password"],
      },
    ],
  },
  details: {
    title: t("كل ما يحتاجه من يفتح الدليل", "What readers will find"),
    items: [
      {
        title: t("الشعار في مكانه", "Logo placement"),
        body: t(
          "على خلفية فاتحة وداكنة، مع الهامش الآمن مرسوماً.",
          "Light and dark backgrounds with clear space marked.",
        ),
      },
      {
        title: t("استخدامات خاطئة", "Incorrect uses"),
        body: t(
          "أمثلة على شعارك نفسه: لا تمدّه، ولا تغيّر لونه.",
          "Show what stretching or recoloring does to your actual logo.",
        ),
      },
      {
        title: t("عيّنات الخطوط", "Type samples"),
        body: t(
          "عربية وإنجليزية، بأحجامها.",
          "Arabic and English at the intended sizes.",
        ),
      },
      {
        title: t("أمثلة النبرة", "Voice examples"),
        body: t("ما نقوله، وما نتجنّبه.", "What we say and what we avoid."),
      },
      {
        title: t("ملاحظات العميل", "Client feedback"),
        body: t(
          "يرسلها من الدليل، وتصلك بجانب المشروع.",
          "Comments from the guide arrive alongside the project.",
        ),
      },
      {
        title: t("معاينة قبل النشر", "Preview before publishing"),
        body: t(
          "على الحاسوب والجهاز اللوحي والجوال.",
          "On desktop, tablet and phone.",
        ),
      },
    ],
  },
  example: {
    title: t("لون جديد لموسم رمضان", "A new color for Ramadan"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "تصدّر PDF جديداً، وترسله لعشرة أشخاص.",
          "Export another PDF and send it to ten people.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "تضيف اللون وتنشر. الرابط عندهم من قبل.",
          "Add the color and publish. They already have the link.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t("هل يحتاج العميل حساباً؟", "Do clients need an account?"),
      a: t(
        "لا. يفتح الرابط، ويكتب كلمة المرور إن وضعتها.",
        "No. They open the link and enter a password if you set one.",
      ),
    },
    {
      q: t(
        "هل يتحوّل ملف PDF إلى موقع تلقائياً؟",
        "Can I turn a PDF into a site automatically?",
      ),
      a: t(
        "ليس الآن. ترفع الشعار والألوان والخطوط، ويُبنى الدليل منها.",
        "Not yet. Upload your logo, colors and fonts to build the guide.",
      ),
    },
    {
      q: t("ما المتاح في المجانية؟", "What’s included on Free?"),
      a: t(
        "نمطان مع شارة ماركيوس. المدفوعة تشمل الأنماط كلها بلا شارة.",
        "Two styles with a Markyos badge. Paid plans include all styles without the badge.",
      ),
    },
  ],
  closing: t(
    "سلّم رابطاً يرجعون إليه.",
    "Give clients a link they can return to.",
  ),
}));

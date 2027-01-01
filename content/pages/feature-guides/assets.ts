import { featurePage } from "./page";

export const assets = featurePage((t, screens) => ({
  path: "/platform/assets",
  shortTitle: t("مكتبة الأصول", "Asset library"),
  title: t(
    "مكتبة أصول البراند: الشعار والخطوط والصور · ماركيوس",
    "Brand assets, logos, fonts and images · Markyos",
  ),
  description: t(
    "كل ملفات البراند في مكان واحد، باسمها وحالتها. يعرف الفريق أي نسخة يستخدم.",
    "Keep brand files in one place with clear names and approval status so your team knows which version to use.",
  ),
  opener: "assets",
  headline: t("مكتبة واحدة لأصول البراند", "One library for your brand assets"),
  lead: t(
    "نظّم الشعارات والخطوط والصور، وحدّد النسخة المعتمدة لكل استخدام.",
    "Organize logos, fonts and images. Mark the approved version for each use.",
  ),
  screen: screens["assets-logo-files"],
  benefits: {
    title: t("انتهى «الشعار النهائي 2»", "No more “Final logo 2”"),
    items: [
      {
        title: t("نسخة معتمدة", "Approved versions"),
        body: t(
          "علامة «معتمد» تعني: استخدمه دون أن تسأل.",
          "An approved file is ready to use without asking.",
        ),
        icon: "check",
      },
      {
        title: t("بحث سريع", "Quick search"),
        body: t(
          "بالاسم أو الوسم أو النوع أو الحالة.",
          "Search by name, tag, type or status.",
        ),
        icon: "scan",
      },
      {
        title: t("وصول لمن يحتاج", "The right access"),
        body: t(
          "المشاهد يطّلع، والمحرّر يعدّل.",
          "Viewers can browse. Editors can make changes.",
        ),
        icon: "key",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: t("رتّبها في جلسة واحدة", "Organize it in one sitting"),
    lead: t(
      "ابدأ بالملفات التي يحتاجها فريقك باستمرار.",
      "Start with the files your team needs most.",
    ),
    items: [
      {
        title: t("ارفع", "Upload"),
        body: t(
          "ابدأ بما يُطلب منك كل أسبوع: الشعار، ثم الخطوط.",
          "Start with what people ask for every week. First the logo, then the fonts.",
        ),
        screen: screens["kit-fonts-tokens"],
      },
      {
        title: t("سمِّ", "Name each file"),
        body: t(
          "«شعار زاروك عربي للخلفية الفاتحة» يغني عن سؤال.",
          "“Zarook Arabic logo for light backgrounds” answers the question up front.",
        ),
        screen: screens["assets-list"],
      },
      {
        title: t("ادعُ الفريق", "Invite the team"),
        body: t(
          "ويأخذ كل شخص ملفه بنفسه.",
          "Everyone can find their own files.",
        ),
        screen: screens["team-members"],
      },
    ],
  },
  details: {
    layout: "directory",
    title: t("كل ملف يعرّف بنفسه", "Each file tells you what you need"),
    items: [
      {
        title: t("معاينة", "Preview"),
        body: t(
          "ترى الملف قبل أن تنزّله.",
          "See the file before downloading it.",
        ),
      },
      {
        title: t("الحالة", "Status"),
        body: t("معتمد، أو قيد العمل.", "Approved or in progress."),
      },
      {
        title: t("الوسوم", "Tags"),
        body: t(
          "مثل: أكياس، أو واجهة، أو خلفية داكنة.",
          "Bags, storefronts or dark backgrounds.",
        ),
      },
      {
        title: t("الترتيب بالأحدث", "Newest first"),
        body: t("تعرف آخر ما أُضيف.", "See the latest additions."),
      },
      {
        title: t("استبدال الملف", "Replace a file"),
        body: t(
          "تحدّث النسخة، فتجدها أقسام الدليل المرتبطة.",
          "Linked sections in the guidelines pick up the new version.",
        ),
      },
      {
        title: t("مكان لكل شعار", "A place for every logo"),
        body: t(
          "العربي واللاتيني والرمز، دون نسخ مكررة.",
          "Keep Arabic, Latin and symbol versions without duplicates.",
        ),
      },
    ],
  },
  example: {
    title: t("يومان على افتتاح الفرع", "Two days before opening a new branch"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t(
          "ثلاثة مورّدين، وثلاث نسخ مختلفة من الشعار.",
          "Three suppliers use three different logos.",
        ),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t(
          "مكتبة واحدة، والشعار نفسه على اللافتة والمنشور والقائمة.",
          "One library keeps the same logo on the sign, social post and menu.",
        ),
      },
    ],
  },
  faq: [
    {
      q: t(
        "ما الفرق عن مجلد مشترك؟",
        "How is this different from a shared folder?",
      ),
      a: t(
        "المجلد يحفظ الملف. المكتبة تبيّن أي نسخة معتمدة، وتربطها بالدليل.",
        "A folder stores files. The library shows which version is approved and links it to your guidelines.",
      ),
    },
    {
      q: t(
        "هل تتحدّث الملفات التي نزّلها الفريق؟",
        "Do downloaded copies update too?",
      ),
      a: t(
        "لا. النسخة الجديدة في المكتبة، فأخبر فريقك حين يتغيّر الشعار.",
        "No. The new version lives in the library. Let your team know when the logo changes.",
      ),
    },
    {
      q: t("كم المساحة؟", "How much storage is included?"),
      a: t(
        "من 2 جيجابايت في المجانية إلى 100 في باقة الاستوديو.",
        "From 2 GB on Free to 100 GB on Studio.",
      ),
    },
  ],
  closing: t(
    "ابدأ بالملف الذي يسألك عنه الجميع.",
    "Start with the file everyone asks for.",
  ),
}));

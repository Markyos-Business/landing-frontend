import { featurePage } from "./page";

export const mockupBuilder = featurePage((t, screens) => ({
  path: "/platform/mockup-builder",
  shortTitle: t("الموك اب", "Mockup builder"),
  title: t(
    "موك اب هوية بصرية من ملفاتك · ماركيوس",
    "Brand mockups from your files · Markyos",
  ),
  description: t(
    "شاهد هويتك على بطاقة ولافتة ومنشور دون قوالب PSD. النماذج الجاهزة بلا حد شهري.",
    "Preview your identity on cards, signs and posts without PSD templates. Ready mockups have no monthly limit.",
  ),
  opener: "mockup",
  headline: t(
    "عاين الهوية قبل الطباعة",
    "Preview your identity before printing",
  ),
  lead: t(
    "جرّب شعارك وألوانك على كوب أو بطاقة عمل أو لافتة. ثم نزّل الصورة لعرضها على العميل.",
    "Try your logo and colors on a cup, business card or sign. Download the image for your client presentation.",
  ),
  screen: screens["mockup-business-card"],
  benefits: {
    title: t("دون قوالب PSD", "Skip the PSD templates"),
    items: [
      {
        title: t("نماذج جاهزة", "Ready mockups"),
        body: t(
          "خمسة نماذج، بالعربية أو الإنجليزية، تنزّلها PNG.",
          "Five templates in Arabic or English, downloadable as PNGs.",
        ),
        icon: "grid",
      },
      {
        title: t("مشاهد واقعية", "Realistic scenes"),
        body: t(
          "يرسم الذكاء الاصطناعي المكان، ويبقى شعارك كما هو.",
          "AI draws the surroundings and keeps your logo intact.",
        ),
        icon: "layers",
      },
      {
        title: t("نص حقيقي", "Real text"),
        body: t(
          "اكتب الاسم والمسمى، وتأكد أنهما يتسعان.",
          "Enter the name and job title to check the fit.",
        ),
        icon: "font",
      },
    ],
  },
  steps: {
    layout: "gallery",
    title: t("من الهوية إلى العرض", "From identity to presentation"),
    lead: t(
      "جرّب هوية مقهى نجد على بطاقة عمل باللغتين.",
      "Try Najd Roastery’s identity on a bilingual business card.",
    ),
    items: [
      {
        illustration: {
          icon: "layers",
          title: t("بطاقة عمل", "Business card"),
          fields: [
            [t("الاسم", "Name"), t("مقهى نجد", "Najd Roastery")],
            [t("المدينة", "City"), t("الرياض", "Riyadh")],
          ],
        },
        title: t("اختر النموذج", "Choose a mockup"),
        body: t("واكتب البيانات الحقيقية.", "Fill it with real details."),
      },
      {
        illustration: {
          icon: "languages",
          title: t("معاينة الاسم", "Name preview"),
          display: "comparison",
          fields: [
            [t("العربية", "Arabic"), "مقهى نجد"],
            ["English", "NAJD ROASTERY"],
          ],
        },
        title: t("قارن اللغتين", "Compare both languages"),
        body: t(
          "وتأكد من توازن الاسمين.",
          "Check the balance between the two names.",
        ),
      },
      {
        title: t("نزّل الصورة", "Download the image"),
        body: t("وضعها في عرض العميل.", "Add it to the client presentation."),
        screen: screens["mockup-gallery"],
      },
    ],
  },
  details: {
    layout: "directory",
    title: t("كل نموذج يجيب عن سؤال", "Each mockup answers a question"),
    items: [
      {
        title: t("وجه البطاقة", "Card front"),
        body: t(
          "هل الشعار واضح في مساحة صغيرة؟",
          "Is the logo clear in a small space?",
        ),
      },
      {
        title: t("ظهر البطاقة", "Card back"),
        body: t(
          "هل يتوازن الاسمان العربي والإنجليزي؟",
          "Do the Arabic and English names balance?",
        ),
      },
      {
        title: t("المنشور", "Social post"),
        body: t(
          "هل يُقرأ العنوان على الهاتف؟",
          "Is the headline readable on a phone?",
        ),
      },
      {
        title: t("اللافتة", "Sign"),
        body: t(
          "هل يُعرف البراند من بعيد؟",
          "Can you recognize the brand from a distance?",
        ),
      },
      {
        title: t("الورقة الرسمية", "Letterhead"),
        body: t("هل بقيت مساحة للكتابة؟", "Is there room to write?"),
      },
      {
        title: t("أربعة مشاهد", "Four scenes"),
        body: t(
          "مكتب، وواجهة متجر، وهاتف، وورقة على طاولة.",
          "A desk, a storefront, a phone and a sheet on a table.",
        ),
      },
    ],
  },
  example: {
    title: t("عرض الهوية على العميل", "Presenting the identity"),
    items: [
      {
        title: t("قبل", "Before"),
        body: t("«كيف سيبدو على المحل؟»", "“How will it look on the store?”"),
      },
      {
        title: t("مع ماركيوس", "With Markyos"),
        body: t("«متى نبدأ؟»", "“When can we start?”"),
      },
    ],
  },
  faq: [
    {
      q: t("هل يغيّر الذكاء الاصطناعي شعاري؟", "Does AI change my logo?"),
      a: t("لا. يرسم ما حوله فقط.", "No. It only draws the surroundings."),
    },
    {
      q: t("كم مشهداً أحصل عليه؟", "How many scenes do I get?"),
      a: t(
        "3 شهرياً في المجانية، و15 للمستقل، و40 للاستوديو، و30 لكل براند في باقة الشركة.",
        "3 per month on Free, 15 on Freelancer, 40 on Studio and 30 per brand on Company.",
      ),
    },
    {
      q: t(
        "هل أرسل الموك اب للمطبعة؟",
        "Should I send the mockup to the printer?",
      ),
      a: t(
        "لا. للمطبعة ملف التصميم الأصلي.",
        "No. Send the original design file.",
      ),
    },
  ],
  closing: t("جرّب شعارك على لافتة.", "Try your logo on a sign."),
}));

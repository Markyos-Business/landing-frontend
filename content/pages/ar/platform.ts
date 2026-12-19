import type { PageDoc } from "../types";
import { v7CapturePage } from "../v7";
import { HOME, PLATFORM } from "./_shared";

/*
 * المنصة · العربية والإنجليزية · الأمان (Sections 18, 20, 40) — Arabic v7.
 */

const platform = v7CapturePage({
  path: "/platform",
  shortTitle: "المنصة",
  title: "المنصة · ماركيوس",
  description: "ابنِ العلامة وأدرها من مكان واحد، بأصل واحد لكل استخدام ومعك نبيه في كل مرحلة.",
  breadcrumbs: [HOME],
  priority: 0.9,
  sections: [
    {
      title: "ابنِ العلامة وأدرها من مكان واحد",
      body: "اجمع إجابات العميل وحدّد الاستراتيجية، ثم اربط دليل الهوية بالملفات المعتمدة. يساعدك نبيه في كل مرحلة على مراجعة قراراتك.",
      captureId: "S02",
      cta: { label: "أصمّم لعملائي", href: "/start?type=studio" },
      secondaryCta: { label: "أدير علامة شركتي", href: "/start?type=company" },
    },
    {
      title: "أصل واحد لكل استخدام",
      body: "احتفظ بالملف في المكتبة واربطه بالدليل وصفحات الأقسام. عندما تتغيّر النسخة المعتمدة، حدّث الأصل في مكانه.",
      captureId: "S07",
      cta: { label: "استعرض مكتبة الأصول", href: "/platform/assets" },
    },
    {
      title: "اعرف كيف تطبّق القاعدة",
      body: "اطلب من نبيه مراجعة مسودة أو اسأله كيف تصف العلامة لجمهور جديد. راجع اقتراحه على ضوء الاستراتيجية.",
      captureId: "S03",
      cta: { label: "تعرّف على نبيه", href: "/platform/nabeeh" },
    },
  ],
});

const arabic = v7CapturePage({
  path: "/platform/arabic",
  shortTitle: "العربية والإنجليزية",
  title: "العربية والإنجليزية · ماركيوس",
  description: "ابدأ باللغة التي يستخدمها فريقك، بنفس الوعد وبتعبير يناسب كل جمهور، دون أن يتغير التصميم.",
  breadcrumbs: [HOME, PLATFORM],
  priority: 0.8,
  sections: [
    {
      title: "ابدأ باللغة التي يستخدمها فريقك",
      body: "اكتب بالعربية من اليمين أو بالإنجليزية من اليسار. استعرض الدليل باللغتين لترى كيف تظهر العناوين والأمثلة عند تبديل اللغة.",
      captureId: "S08",
      cta: { label: "استعرض الدليل باللغتين", href: "/start" },
    },
    {
      title: "نفس الوعد، بتعبير يناسب كل جمهور",
      body: "تقدر تقول «طلبك في الطريق» وتكتب “Your order is on its way.” احفظوا المصطلحات المشتركة واتركوا للفريق مساحة لاختيار التعبير الأنسب.",
      captureId: "S22",
      cta: { label: "اضبط صوت العلامة", href: "/solutions/brand-voice" },
    },
  ],
});

const security: PageDoc = {
  path: "/security",
  shortTitle: "الأمان",
  title: "الأمان · ماركيوس",
  description: "راجع من يستطيع الوصول إلى علامتك وتحقق من الأعضاء وصلاحياتهم قبل مشاركة الملفات.",
  breadcrumbs: [HOME],
  priority: 0.6,
  blocks: [
    {
      kind: "hero",
      title: "راجع من يستطيع الوصول إلى علامتك",
      lead: "تحقق من الأعضاء وصلاحياتهم قبل مشاركة الملفات. إذا لاحظت وصولاً غير متوقع، تواصل معنا دون إرفاق بيانات دخولك.",
      buttons: [{ label: "أبلغ عن مشكلة أمنية", href: "/contact?topic=security" }],
    },
    {
      kind: "terms",
      title: "ما يضمنه النظام",
      cols: 3,
      items: [
        { term: "لا شيء عاماً إلا بنشرِك", body: "المساحة خاصة، والدليل خاص حتى تنشره." },
        { term: "التحكم في الصلاحيات", body: "حدّد من يعدّل ومن يطّلع فقط، وراجع الأعضاء متى شئت." },
        { term: "ربط MCP للقراءة فقط", body: "الأدوات المتصلة تقرأ المسموح به فقط، وأي تعديل تحفظه بنفسك." },
      ],
    },
  ],
};

export const platformPages: PageDoc[] = [platform, arabic, security];

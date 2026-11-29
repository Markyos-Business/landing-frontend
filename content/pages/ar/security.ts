import type { PageDoc } from "../types";
import { CTA, HOME, LINK } from "./_shared";

// The Arabic /security page. (/platform and /platform/arabic moved to their own v5 routes.)
const security: PageDoc = {
  path: "/security",
  shortTitle: "الأمان والخصوصية",
  title: "الأمان والخصوصية · ماركيوس",
  description:
    "كيف يحمي ماركيوس ملفات علامتك ومحتواك: صلاحيات على الخادم، وروابط قابلة للإلغاء، ونصوص لا تُحفظ، وذكاء اصطناعي لا يملك أن ينفّذ شيئاً.",
  breadcrumbs: [HOME],
  priority: 0.7,
  blocks: [
    {
      kind: "hero",
      title: "علامتك ملكك. ونصوصك كذلك.",
      lead: "ماركيوس يحمل أثمن ما لدى الشركة: هويتها وكلماتها. هنا نشرح بوضوح كيف نحميهما، وما الذي لا نفعله بهما.",
      links: [CTA.security],
    },
    {
      kind: "terms",
      title: "ملفاتك",
      cols: 1,
      items: [
        {
          term: "مخزّنة بأمان",
          // The source names Cloudflare R2 and a managed Postgres, and leaves
          // the hosting region as [CONFIRM]. The region is therefore not
          // claimed here at all — see the file header.
          body: "الملفات على Cloudflare R2، والبيانات في قاعدة بيانات Postgres مُدارة.",
        },
        {
          term: "لا شيء عام حتى تنشره",
          body: "مساحة عملك خاصة. والمركز المنشور نسخة ثابتة تختار أنت متى تنشرها.",
        },
        {
          term: "روابط تملك إلغاءها",
          body: "روابط المشاركة وروابط الشركاء محدودة بما تختاره، ويمكن أن تنتهي في موعد، أو تُلغى متى شئت.",
        },
        {
          term: "حماية بكلمة مرور",
          body: "للمركز المنشور، في الخطط المدفوعة.",
        },
        {
          term: "مراجع الاستكشاف تبقى خاصة",
          body: "صور لوحة الإلهام لا تظهر في أي صفحة عامة أو رابط مشاركة.",
        },
      ],
    },
    {
      kind: "terms",
      title: "من يرى ماذا",
      cols: 1,
      items: [
        {
          term: "الصلاحيات تُفرض على الخادم",
          body: "المالك، والمحرّر، والمشاهد، والضيف. المشاهد لا يستطيع تعديل أي شيء في العلامة، مهما حاول.",
        },
        {
          term: "العملاء ضيوف بحدود",
          body: "يجيبون عن الاستبيان ويراجعون ما تشاركه معهم فقط.",
        },
        {
          term: "المتعاونون من الخارج",
          body: "الاستوديو المدعو يرى العلامات التي دُعي إليها فقط، ويفقد الوصول لحظة انتهاء التعاون.",
        },
      ],
    },
    {
      kind: "terms",
      title: "نصوصك والذكاء الاصطناعي",
      cols: 1,
      items: [
        {
          term: "مدقّق النبرة لا يحفظ نصّك",
          body: "نحفظ الدرجة والملاحظات ومواضعها، لا النص. إلا إن اخترت «احفظ في السجل»، فيُحفظ 30 يوماً ثم يُحذف.",
        },
        {
          term: "الذكاء الاصطناعي يعمل حين تطلبه فقط",
          body: "لا يُرسل شيء من محتواك إلى مزوّد الذكاء الاصطناعي إلا عند تشغيل إجراء ذكي بنفسك.",
        },
        {
          term: "الذكاء الاصطناعي لا يملك أن ينفّذ",
          body: "لا ينشر، ولا يرسل، ولا يحذف، ولا يشارك. كل ما يستطيعه كتابة تقرير أو مسودة تنتظر موافقتك.",
        },
        {
          term: "الإجابات نص يُقرأ، لا أوامر",
          body: "ما يكتبه العملاء في الاستبيانات يُعامل كبيانات، فلا يستطيع أحد توجيه الذكاء الاصطناعي من داخل إجابة.",
        },
      ],
    },
    {
      kind: "terms",
      title: "الحساب والدفع",
      cols: 2,
      items: [
        { term: "الدفع عبر PayPal", body: "لا نرى بيانات بطاقتك ولا نحفظها." },
        {
          term: "حماية تسجيل الدخول",
          body: "كلمات المرور مشفّرة، ومحاولات الدخول المتكررة محدودة.",
        },
      ],
    },
    {
      kind: "callout",
      title: "للمؤسسات",
      body: [
        "تسجيل دخول موحّد (SSO وSAML)، وإدارة المستخدمين (SCIM)، وسجلات تدقيق، وتصدير للامتثال، للفرق الأكبر.",
      ],
      feature: "sso",
    },
    {
      kind: "prose",
      title: "الإبلاغ عن ثغرة",
      body: [
        "وجدت مشكلة أمنية؟ تواصل معنا عبر صفحة التواصل واختر موضوع «الأمان». نقرأ كل بلاغ، ونقدّر كل إبلاغ مسؤول.",
      ],
      links: [CTA.security, LINK.privacy, LINK.terms],
    },
    /*
     * /security was one of four pages that ended on a paragraph.
     *
     * It is a marketing page — it exists to answer "can I trust you with my
     * client's files" — and it answered it and then stopped, with no way
     * forward but the browser's back button. The ask is `startFree` rather
     * than the two-door fork: somebody who read this far has already decided
     * which door they are, and what they want to know is whether they can
     * begin without handing anything over.
     */
    {
      kind: "cta",
      title: "أمان لا يطلب منك ثقة عمياء.",
      lead: "ابدأ مجاناً، واقرأ كل سطر عن بياناتك قبل أن ترفع ملفاً واحداً.",
      buttons: [CTA.startFree],
      links: [LINK.privacy],
    },
  ],
};

export const securityPages: PageDoc[] = [security];
